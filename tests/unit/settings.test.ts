import { describe, expect, it, vi } from 'vitest';
import { createSettingsStore, DEFAULT_SETTINGS, sanitizeSettings, SETTINGS_KEY } from '../../src/game/settingsStore';

const memory = (initial: Record<string, string> = {}) => {
  const data = new Map(Object.entries(initial));
  const store = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) };
  return { data, source: () => store };
};

describe('settings validation', () => {
  it('clamps numbers and rejects the wrong types', () => {
    const s = sanitizeSettings({
      sensitivity: 99, aimSensitivity: -1, fov: 200, volume: 5, brightness: 0, buttonScale: 9, buttonOpacity: 0,
      quality: 'ultra', leftHanded: 'yes', gyro: 1, autoFire: true, junk: 3,
    });
    expect(s).toMatchObject({
      sensitivity: 3, aimSensitivity: 0.1, fov: 80, volume: 1, brightness: 0.7, buttonScale: 1.5, buttonOpacity: 0.2,
      quality: 'auto', leftHanded: false, gyro: false, autoFire: true,
    });
    expect('junk' in s).toBe(false);
    expect(sanitizeSettings({ fov: NaN, volume: '1' })).toMatchObject({ fov: 62, volume: 0.8 });
  });
  it('keeps only real button offsets', () => {
    const raw = JSON.parse('{"buttonOffsets":{"fire":{"x":0.1,"y":9},"stick":{"x":-0.2,"y":0},"aim":{"x":"1","y":0},"nope":{"x":0,"y":0},"__proto__":{"x":1,"y":1}}}');
    expect(sanitizeSettings(raw).buttonOffsets).toEqual({ fire: { x: 0.1, y: 1 }, stick: { x: -0.2, y: 0 } });
    expect(sanitizeSettings({ buttonOffsets: [1] }).buttonOffsets).toEqual({});
  });
  it('fills in an older, partial save', () => {
    const { source } = memory({ [SETTINGS_KEY]: '{"fov":70}' });
    expect(createSettingsStore(source).values).toEqual({ ...DEFAULT_SETTINGS, fov: 70 });
    expect(DEFAULT_SETTINGS.showFps).toBe(false);
  });
  it('survives corrupt data', () => {
    for (const raw of ['{', 'null', '42', '"x"', '[]']) {
      expect(createSettingsStore(memory({ [SETTINGS_KEY]: raw }).source).values).toEqual(DEFAULT_SETTINGS);
    }
  });
  it('works with blocked or missing storage', () => {
    const throwing = () => { throw new Error('SecurityError'); };
    const refusing = () => ({ getItem: throwing, setItem: throwing });
    for (const source of [throwing, refusing, () => null]) {
      const s = createSettingsStore(source as never);
      s.set('fov', 70);
      expect(s.values.fov).toBe(70);
      s.reset();
      expect(s.values.fov).toBe(62);
    }
  });
  it('persists, clamps on set, and notifies on set and reset', () => {
    const { data, source } = memory();
    const s = createSettingsStore(source);
    const fn = vi.fn();
    const off = s.onChange(fn);
    s.set('fov', 500);
    s.set('fov', 80);
    expect(fn.mock.calls).toEqual([['fov']]);
    expect(createSettingsStore(source).values.fov).toBe(80);
    fn.mockClear();
    s.reset();
    expect(fn.mock.calls.map((c) => c[0]).sort()).toEqual(Object.keys(DEFAULT_SETTINGS).sort());
    expect(JSON.parse(data.get(SETTINGS_KEY)!).fov).toBe(62);
    off();
    fn.mockClear();
    s.set('fov', 55);
    expect(fn).not.toHaveBeenCalled();
  });
});
