import { describe, expect, it } from 'vitest';
import { createFrameStats } from '../../src/quality/frameStats';
import { ScaleController } from '../../src/quality/scaleController';
import { PIXEL_CAP, pickTier, scaleBounds } from '../../src/quality/tiers';

/** Runs `seconds` of simulated frames. `frame` gives ms for the current render factor and time. */
function run(c: ScaleController, seconds: number, frame: (factor: number, t: number) => number) {
  const changes: { t: number; factor: number }[] = [];
  let drops = 0;
  let t = 0;
  while (t < seconds * 1000) {
    const ms = frame(c.factor, t);
    t += ms;
    const v = c.push(ms);
    if (v === 'changed') changes.push({ t: t / 1000, factor: c.factor });
    if (v === 'drop-tier') drops++;
  }
  return { changes, drops };
}
const vsync = (gpuMs: number, hz = 60) => Math.max(1, Math.ceil(gpuMs / (1000 / hz) - 1e-6)) * (1000 / hz);
/** GPU cost follows pixel count, shown on a display of the given rate. */
const gpu = (msAtFull: number, hz = 60) => (f: number) => vsync(msAtFull * f * f, hz);
/** After the first probe, a re-test must be shallow and short: the player sees it for nothing. */
function expectShallowDips(changes: { t: number; factor: number }[]) {
  const after = changes.filter((c) => c.t > 10);
  let start = -1;
  for (const c of after) {
    expect(c.factor).toBeGreaterThanOrEqual(0.69);
    if (c.factor < 1 && start < 0) start = c.t;
    if (c.factor === 1) { expect(c.t - start).toBeLessThan(2); start = -1; }
  }
  expect(start).toBe(-1);
}
const late = (changes: { t: number }[], after: number) => changes.filter((c) => c.t > after).length;

describe('ScaleController', () => {
  const min = 0.45;

  it('leaves a steady 60 alone', () => {
    const c = new ScaleController(min);
    const r = run(c, 120, () => 16.7);
    expect(r.changes).toEqual([]);
    expect(c.factor).toBe(1);
  });

  it('returns to full resolution on a steady 40 that resolution cannot fix', () => {
    const c = new ScaleController(min);
    const r = run(c, 180, () => 25);
    expect(c.factor).toBe(1);
    // Only the backed-off re-tests: three of them, each one step down and back.
    expect(late(r.changes, 10)).toBeLessThanOrEqual(6);
    expectShallowDips(r.changes);
    expect(r.drops).toBe(0);
  });

  it('lowers a fill-bound 40 fps until it holds 60, then stays', () => {
    const c = new ScaleController(min);
    const r = run(c, 600, (f) => Math.max(16.7, 25 * f * f));
    expect(25 * c.factor * c.factor).toBeLessThanOrEqual(20);
    expect(c.factor).toBeGreaterThan(0.7);
    expect(r.changes[0]!.t).toBeLessThan(3);
    // Only rare, ever more spaced trials after settling.
    expect(late(r.changes, 300)).toBeLessThanOrEqual(8);
  });

  it('does not oscillate under vsync', () => {
    const c = new ScaleController(min);
    const r = run(c, 900, gpu(21));
    expect(gpu(21)(c.factor)).toBeCloseTo(16.67, 1);
    // Trials of a higher step back off to at most one every two minutes.
    expect(late(r.changes, 600)).toBeLessThanOrEqual(6);
  });

  it('does not collapse on a display capped at 30', () => {
    const c = new ScaleController(min);
    const r = run(c, 180, gpu(8, 30));
    expect(c.factor).toBe(1);
    // Only the backed-off re-tests: three of them, each one step down and back.
    expect(late(r.changes, 10)).toBeLessThanOrEqual(6);
    expectShallowDips(r.changes);
    expect(r.drops).toBe(0);
  });

  it('recovers when Low Power Mode starts and stops mid-game', () => {
    const c = new ScaleController(min);
    run(c, 20, gpu(10));
    run(c, 20, gpu(10, 30));
    expect(c.factor).toBe(1);
    const r = run(c, 40, gpu(10));
    expect(c.factor).toBe(1);
    expect(r.changes).toEqual([]);
  });

  it('keeps full resolution on a 120 Hz display', () => {
    const c = new ScaleController(min);
    expect(run(c, 60, gpu(6, 120)).changes).toEqual([]);
    expect(run(c, 60, gpu(12, 120)).changes).toEqual([]);
  });

  it('ignores isolated spikes and hitches', () => {
    const c = new ScaleController(min);
    let n = 0;
    const r = run(c, 120, () => (++n % 40 === 0 ? 70 : n % 200 === 0 ? 900 : 16.7));
    expect(r.changes).toEqual([]);
  });

  it('ignores a tab switch', () => {
    const c = new ScaleController(min);
    run(c, 10, () => 16.7);
    expect(c.push(30_000)).toBe('none');
    expect(run(c, 10, () => 16.7).changes).toEqual([]);
  });

  it('climbs back after a load spike passes', () => {
    const c = new ScaleController(min);
    run(c, 10, gpu(24));
    expect(c.factor).toBeLessThan(1);
    run(c, 60, gpu(8));
    expect(c.factor).toBe(1);
  });

  it('asks for a lower tier only after staying at the floor', () => {
    const c = new ScaleController(0.6);
    const r = run(c, 30, (f) => 200 * f * f);
    expect(c.factor).toBeCloseTo(0.6, 5);
    expect(r.drops).toBeGreaterThan(0);
    const reachedFloor = r.changes.find((x) => x.factor <= 0.6001)!.t;
    const d = new ScaleController(0.6);
    expect(run(d, reachedFloor + 3, (f) => 200 * f * f).drops).toBe(0);
  });
});

describe('tiers', () => {
  it('picks from cheap signals', () => {
    expect(pickTier({ renderer: 'Google SwiftShader' })).toBe('low');
    expect(pickTier({ renderer: 'Mali-G52', cores: 8, memory: 4 })).toBe('low');
    expect(pickTier({ renderer: 'Adreno (TM) 750', cores: 8, memory: 8 })).toBe('high');
    expect(pickTier({ renderer: 'Adreno (TM) 619', cores: 8, memory: 6, touch: true })).toBe('medium');
    expect(pickTier({ renderer: 'Apple GPU', cores: 6, dpr: 3, screen: 390, touch: true })).toBe('medium');
    expect(pickTier({ renderer: 'Apple GPU', cores: 6, dpr: 2, screen: 375, touch: true })).toBe('medium');
  });

  it('caps backing pixels per tier and keeps the floor', () => {
    for (const tier of ['low', 'medium', 'high'] as const) {
      const b = scaleBounds(tier, 844, 390, 3);
      expect(b.max * b.max * 844 * 390).toBeLessThanOrEqual(PIXEL_CAP[tier] * 1.0001);
      expect(b.floor).toBe(0.6);
    }
    expect(scaleBounds('high', 844, 390, 2).max).toBe(2);
    expect(scaleBounds('low', 2560, 1440, 1).max).toBe(0.6);
  });
});

describe('frame stats', () => {
  it('reports average and 1% low', () => {
    const s = createFrameStats(200);
    for (let i = 0; i < 100; i++) s.push(i < 95 ? 10 : 50);
    const r = s.read();
    expect(r.ms).toBeCloseTo(12, 5);
    expect(r.low).toBeCloseTo(20, 5);
  });
});

describe('review regressions: tiers and controller', () => {
  it('does not drop an iPhone to low because WebKit reports 4 cores', () => {
    expect(pickTier({ renderer: 'Apple GPU', cores: 4, dpr: 3, screen: 390, touch: true })).toBe('medium');
    expect(pickTier({ renderer: 'Apple GPU', cores: 4, dpr: 2, screen: 375, touch: true })).toBe('medium');
  });

  /** 8 s limited by the CPU at 33 ms, then by the GPU. */
  const cpuThenGpu = (gpuMs: number) => (f: number, t: number) => (t < 8000 ? 1000 / 30 : vsync(gpuMs * f * f));

  it.each([20, 30, 33, 40, 60])('A/B: re-probes a limit accepted while the CPU was busy (then %i ms of GPU)', (ms) => {
    const c = new ScaleController(0.45);
    run(c, 90, cpuThenGpu(ms));
    expect(c.cap).toBe(0);
    expect(gpu(ms)(c.factor)).toBeCloseTo(16.67, 1);
  });

  it('C: recovers when GPU load rose during the probe and then settled', () => {
    const c = new ScaleController(0.45);
    run(c, 90, (f, t) => vsync((t < 7000 ? 25 + t / 200 : 30) * f * f));
    expect(gpu(30)(c.factor)).toBeCloseTo(16.67, 1);
  });

  it('re-probes a real 30 Hz display ever more rarely and settles at full scale', () => {
    const c = new ScaleController(0.45);
    const r = run(c, 900, gpu(8, 30));
    expect(c.factor).toBe(1);
    expect(r.drops).toBe(0);
    // At most one step down and back per two minutes.
    expect(late(r.changes, 600)).toBeLessThanOrEqual(6);
    expectShallowDips(r.changes);
  });

  it('acts on a device slower than 4 fps instead of calling every frame a hitch', () => {
    const c = new ScaleController(0.6);
    const r = run(c, 40, (f) => 500 * f * f + 100);
    expect(c.factor).toBeLessThan(1);
    expect(r.drops).toBeGreaterThan(0);
  });
});

describe('sharpness before tier', () => {
  it('leaves High before the picture gets blurry on the client iPhone, only in auto mode', async () => {
    const { scaleBounds } = await import('../../src/quality/tiers');
    const auto = scaleBounds('high', 750, 312, 3, true);
    expect(auto.floor).toBeCloseTo(1.6, 2);
    expect(auto.max).toBeGreaterThan(2.5);
    expect(scaleBounds('medium', 750, 312, 3, true).floor).toBeCloseTo(1.25, 2);
    expect(scaleBounds('high', 750, 312, 3).floor).toBeCloseTo(0.6, 2);
  });
  it('keeps a range to scale in on a big screen', async () => {
    const { scaleBounds } = await import('../../src/quality/tiers');
    const b = scaleBounds('high', 2560, 1300, 1, true);
    expect(b.floor).toBeLessThan(b.max * 0.95);
  });
});
