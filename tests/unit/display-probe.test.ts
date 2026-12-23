import { describe, expect, it } from 'vitest';
import { DisplayProbe } from '../../src/quality/displayProbe';
import { ScaleController } from '../../src/quality/scaleController';

/** Runs probe and controller together, as createQuality does. `cost` = ms to draw at a given factor. */
function run(seconds: number, displayMs: (t: number) => number, cost: (factor: number) => number) {
  const probe = new DisplayProbe();
  const scale = new ScaleController(0.4);
  let drops = 0, skipped = 0, min = 1;
  for (let t = 0; t < seconds * 1000;) {
    const vs = displayMs(t);
    const ms = Math.ceil((probe.active ? 3 : cost(scale.factor)) / vs) * vs + 0.1;
    if (probe.active) skipped++;
    t += ms;
    const answered = probe.push(ms);
    if (answered) scale.setDisplay(probe.displayMs);
    if (probe.active || answered) continue;
    if (scale.push(ms) === 'drop-tier') { drops++; scale.reset(); }
    min = Math.min(min, scale.factor);
  }
  return { probe, scale, drops, skipped, min };
}
const at60 = () => 1000 / 60, at30 = () => 1000 / 30;

describe('display probe', () => {
  it('keeps full quality on a phone held at 30 Hz', () => {
    const r = run(120, at30, () => 12);
    expect(r.probe.capped).toBe(true);
    expect(r).toMatchObject({ drops: 0, min: 1, skipped: 7 });
  });
  it('still lowers the scale on a phone that is really slow', () => {
    const r = run(60, at60, (f) => 30 * f * f);
    expect(r.probe.capped).toBe(false);
    expect(r.scale.factor).toBeLessThan(0.8);
  });
  it('still drops a tier when even the smallest picture is too slow', () => {
    expect(run(40, at60, () => 45).drops).toBeGreaterThan(0);
  });
  it('lowers the scale when a capped phone cannot hold 30 either', () => {
    const r = run(60, at30, (f) => 50 * f * f);
    expect(r.probe.capped).toBe(true);
    expect(r.scale.factor).toBeLessThan(0.85);
  });
  it('notices when the limit is lifted', () => {
    const r = run(60, (t) => (t < 20_000 ? 1000 / 30 : 1000 / 60), () => 12);
    expect(r.probe.capped).toBe(false);
    expect(r.scale.factor).toBe(1);
  });
  it('never interrupts a smooth game', () => {
    expect(run(120, at60, () => 12).skipped).toBe(0);
  });
  it('asks rarely when the phone is slow', () => {
    expect(run(300, at60, () => 45).skipped).toBeLessThanOrEqual(35);
  });
});
