import { describe, expect, it } from 'vitest';
import { DEFAULT_LOOK } from '../../src/core/look';
import { COLORS, SLIDERS, fromHex, parseLook, serializeLook, toHex } from '../../src/debug/lookValues';

describe('look values', () => {
  it('has a control for every look parameter', () => {
    expect([...SLIDERS, ...COLORS].map((s) => s.key).sort()).toEqual(Object.keys(DEFAULT_LOOK).sort());
  });

  it('keeps every default inside its slider range and on a step', () => {
    for (const s of SLIDERS) {
      const v = DEFAULT_LOOK[s.key];
      expect(v).toBeGreaterThanOrEqual(s.min);
      expect(v).toBeLessThanOrEqual(s.max);
      expect(Math.abs((v - s.min) / s.step - Math.round((v - s.min) / s.step))).toBeLessThan(1e-6);
    }
  });

  it('round-trips through copy and paste', () => {
    const look = { ...DEFAULT_LOOK, exposure: 1.37, sunAzimuth: -20, hazeColor: 0x00ff01 };
    expect(parseLook(serializeLook(look))).toEqual(look);
    expect(serializeLook(look)).toContain('"hazeColor": "#00ff01"');
  });

  it('converts colours both ways', () => {
    expect(toHex(0x0b1214)).toBe('#0b1214');
    expect(fromHex('#D9481C')).toBe(0xd9481c);
    expect(fromHex(0x24343f)).toBe(0x24343f);
    expect(fromHex('red')).toBeNull();
    expect(fromHex(-1)).toBeNull();
  });

  it('clamps numbers, skips junk and tolerates chat text around the JSON', () => {
    expect(parseLook('here: {“exposure”: 99, "grain": "lots", "shadowTint": "nope", "extra": 1, "haze": 0.5} thanks'))
      .toEqual({ exposure: 3, haze: 0.5 });
  });

  it('rejects text with nothing usable', () => {
    expect(() => parseLook('hello')).toThrow('Not readable');
    expect(() => parseLook('{"foo": 1}')).toThrow('No look values');
    expect(() => parseLook('null')).toThrow();
  });
});
