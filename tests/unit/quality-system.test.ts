import { afterEach, describe, expect, it, vi } from 'vitest';
import { createEventBus } from '../../src/core/EventBus';
import { createQuality } from '../../src/quality/createQuality';

afterEach(() => vi.unstubAllGlobals());

/** The real system on a simulated 844x390 3x phone with a clock under test control. */
function setup() {
  let now = 1000;
  vi.stubGlobal('performance', { now: () => now });
  vi.stubGlobal('window', { innerWidth: 844, innerHeight: 390, devicePixelRatio: 3, screen: { width: 390, height: 844 } });
  vi.stubGlobal('navigator', { hardwareConcurrency: 8, maxTouchPoints: 5 });
  vi.stubGlobal('document', { hidden: false, addEventListener() {}, removeEventListener() {} });
  let onSetting: (key: string) => void = () => {};
  const values = { quality: 'auto' };
  const events = createEventBus();
  const gl = { getExtension: () => null, getParameter: () => 'Adreno (TM) 750', RENDERER: 0 };
  const quality = createQuality({
    renderer: { getContext: () => gl }, events,
    params: { quality: null, shot: null },
    settings: { values, set: (key: 'quality', value: string) => { values[key] = value; onSetting(key); }, onChange: (fn: (key: string) => void) => { onSetting = fn; return () => {}; } },
    state: { paused: false, phase: 'playing' },
  } as never);
  const seen: { tier: string; pixelScale: number }[] = [];
  events.on('quality', (e) => seen.push({ ...e }));
  quality.system.init!();
  const frame = (ms: number) => { now += ms; quality.system.update!(0); };
  const pick = (tier: string) => { values.quality = tier; onSetting('quality'); };
  return { quality, seen, frame, pick, values };
}

describe('quality system', () => {
  it('keeps the current scale across an automatic tier drop, then climbs', () => {
    const { quality, seen, frame } = setup();
    expect(quality.state.tier).toBe('high');
    let before = quality.state.pixelScale;
    for (let i = 0; i < 2000 && quality.state.tier === 'high'; i++) {
      before = quality.state.pixelScale;
      frame(200 * before * before);
    }
    expect(quality.state.tier).toBe('medium');
    expect(before).toBeCloseTo(1.6, 2);
    expect(quality.state.pixelScale).toBe(before);
    expect(seen.at(-1)).toEqual({ tier: 'medium', pixelScale: before });
    for (let i = 0; i < 1000; i++) frame(16.7);
    expect(quality.state.pixelScale).toBeGreaterThan(before);
  });

  it('starts a tier picked by the player at full scale', () => {
    const { quality, frame, pick } = setup();
    for (let i = 0; i < 200; i++) frame(40 * quality.state.pixelScale ** 2);
    pick('medium');
    expect(quality.state.pixelScale).toBeCloseTo(Math.sqrt(1.5e6 / (844 * 390)), 3);
  });

  it('gives up a picked High that cannot stay sharp, and says so in the setting', () => {
    const { quality, frame, pick, values } = setup();
    pick('high');
    let softest = 9, seconds = 0;
    for (let i = 0; i < 6000; i++) {
      const s = quality.state.pixelScale, ms = Math.max(16.7, (quality.state.tier === 'high' ? 15 : 5) * s * s);
      if (quality.state.tier === 'high') seconds += ms / 1000;
      softest = Math.min(softest, s);
      frame(ms);
    }
    expect(softest).toBeGreaterThanOrEqual(1.59);
    expect(quality.state.tier).toBe('medium');
    expect(values.quality).toBe('auto');
    expect(seconds).toBeLessThan(20);
  });

  it('passes a run of very long frames to the controller', () => {
    const { quality, frame } = setup();
    const full = quality.state.pixelScale;
    for (let i = 0; i < 60; i++) frame(400);
    expect(quality.state.pixelScale).toBeLessThan(full);
  });
});
