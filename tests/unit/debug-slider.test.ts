import { describe, expect, it } from 'vitest';
import { SLIDERS } from '../../src/debug/lookValues';
import { THUMB, readIntent, valueAt } from '../../src/debug/slider';

const exposure = SLIDERS.find((s) => s.key === 'exposure')!;

describe('slider intent', () => {
  it('waits, then tells a drag from a scroll', () => {
    expect(readIntent(6, 5)).toBe('undecided');
    expect(readIntent(12, 3)).toBe('drag');
    expect(readIntent(-14, 6)).toBe('drag');
    expect(readIntent(3, -12)).toBe('scroll');
    expect(readIntent(10, 10)).toBe('scroll');
  });

  it('maps the track to the range, on steps, clamped', () => {
    expect(valueAt(exposure, 0, 100, 200)).toBe(exposure.min);
    expect(valueAt(exposure, 900, 100, 200)).toBe(exposure.max);
    expect(valueAt(exposure, 200, 100, 200)).toBe(1.6);
    expect(valueAt(exposure, 100 + THUMB / 2, 100, 200)).toBe(exposure.min);
  });
});
