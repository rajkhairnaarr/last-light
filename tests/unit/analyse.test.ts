import sharp from 'sharp';
import { describe, expect, it } from 'vitest';
// @ts-expect-error -- plain JS tool without type declarations
import * as A from '../../tools/visual/analyse.mjs';

type Rgb = [number, number, number];
interface Img { data: Buffer; width: number; height: number }

const W = 200, H = 100;
const make = (pixel: (x: number, y: number) => Rgb, width = W, height = H): Img => {
  const data = Buffer.alloc(width * height * 3);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) data.set(pixel(x, y), (y * width + x) * 3);
  }
  return { data, width, height };
};
const ORANGE: Rgb = [0xd9, 0x48, 0x1c];
const SLATE: Rgb = [0x24, 0x34, 0x3f];
const flat = (c: Rgb) => make(() => c);

describe('loud pixels', () => {
  it('measures 20% orange and finds its centre', () => {
    const r = A.loudStats(make((x) => (x >= 160 ? ORANGE : SLATE)));
    expect(r.loudShare).toBeCloseTo(0.2, 4);
    expect(r.strongShare).toBeCloseTo(0.2, 4);
    expect(r.loudCentroid[0]).toBeCloseTo(0.9, 3);
    expect(r.loudCentroid[1]).toBeCloseTo(0.5, 3);
  });

  it('counts saturated blue as strong but not loud, and the grade greys as neither', () => {
    expect(A.loudStats(flat([20, 60, 230]))).toMatchObject({ loudShare: 0, strongShare: 1 });
    for (const c of [SLATE, [0x4a, 0x6e, 0x80], [0xb5, 0xa9, 0x8a]] as Rgb[]) {
      expect(A.loudStats(flat(c))).toMatchObject({ loudShare: 0, strongShare: 0, loudCentroid: null });
    }
  });
});

/** Reproducible noise. */
const random = (seed: number) => () => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

/**
 * A frame as a screenshot gives it: bright upper half, shadow below, grain of
 * +-`grain` levels per screen pixel. `shadow` is drawn in CSS pixels.
 */
async function frame(dpr: number, grain: number, shadow: (x: number, y: number) => number) {
  const rand = random(7 + grain);
  const width = 844 * dpr, height = 390 * dpr;
  const img = make((x, y) => {
    const base = y < height / 2 ? 150 : shadow(x / dpr, y / dpr);
    const v = Math.max(0, Math.min(255, Math.round(base + (rand() * 2 - 1) * grain)));
    return [v, v, v];
  }, width, height);
  const png = await sharp(img.data, { raw: { width, height, channels: 3 } }).png({ compressionLevel: 1 }).toBuffer();
  return (await A.analyseImage(png)).dark;
}

const flatShadow = () => 28;
/** Smooth rock: soft bumps of amplitude 8 about 48px across. */
const rock = (x: number, y: number) => 28 + 8 * Math.sin((x * Math.PI) / 24) * Math.sin((y * Math.PI) / 30);
const checker = (x: number, y: number) => ((Math.floor(x / 32) + Math.floor(y / 32)) & 1 ? 38 : 22);

describe('dark areas', () => {
  it('reports pure black as crushed and flat', () => {
    const r = A.darkStats(flat([0, 0, 0]));
    expect(r.blackShare).toBe(1);
    expect(r.darkContrast).toBe(0);
  });

  it('has no shadow figure, and no flag, for a frame without shadow', () => {
    expect(A.darkStats(flat([150, 150, 150])).darkContrast).toBeNull();
  });

  it('is not fooled by a bright edge next to a flat shadow', () => {
    const plain = make((x) => (x < 100 ? [20, 20, 20] : [180, 180, 180]), 400, 200);
    expect(A.darkStats(plain).darkContrast).toBeLessThan(0.1);
  });

  for (const dpr of [1, 2]) {
    it(`scores textured shadow above flat shadow whatever the grain, dpr ${dpr}`, async () => {
      for (const grain of [0, 5, 10, 20]) {
        const plain = (await frame(dpr, grain, flatShadow)).darkContrast;
        const soft = (await frame(dpr, grain, rock)).darkContrast;
        const hard = (await frame(dpr, grain, checker)).darkContrast;
        console.log(`dpr ${dpr} grain ${grain}: flat ${plain}, rock ${soft}, checker ${hard}`);
        expect(plain).toBeLessThan(A.LIMITS.darkContrastMin * 0.6);
        expect(soft).toBeGreaterThan(A.LIMITS.darkContrastMin * 1.3);
        expect(hard).toBeGreaterThan(A.LIMITS.darkContrastMin * 1.3);
      }
    }, 120_000);
  }
});

describe('depth, key and clutter', () => {
  it('separates three bands', () => {
    const r = A.depthBands(make((_x, y) => (y < 40 ? [150, 150, 150] : y < 70 ? [90, 90, 90] : [30, 30, 30])));
    expect([r.background, r.midground, r.foreground]).toEqual([150, 90, 30]);
    expect(r.separation).toBe(60);
    expect(r.foregroundDarkest).toBe(true);
  });

  it('sees a left-lit gradient, its mirror, and no key on grey', () => {
    const lit = (from: (x: number) => number) => make((x) => {
      const k = from(x);
      return [Math.round(30 + 200 * k), Math.round(40 + 60 * k), 50];
    });
    const left = A.keyDirection(lit((x) => 1 - x / W));
    expect(left.side).toBe('left');
    expect(left.difference).toBeLessThan(-0.3);
    expect(left.gradientDeg).toBeGreaterThan(170);
    expect(left.gradientDeg).toBeLessThan(190);
    expect(A.keyDirection(lit((x) => x / W)).side).toBe('right');
    expect(A.keyDirection(flat([90, 90, 90]))).toMatchObject({ side: 'unclear', gradientDeg: null });
  });

  it('counts edges', () => {
    expect(A.edgeClutter(flat(SLATE)).edgeShare).toBe(0);
    const busy = make((x, y) => ((((x >> 1) + (y >> 1)) & 1) ? [255, 255, 255] : [0, 0, 0]));
    expect(A.edgeClutter(busy).edgeShare).toBeGreaterThan(0.5);
  });
});

describe('whole image', () => {
  it('analyses a PNG and raises the flags that apply', async () => {
    const png = await sharp(make((x) => (x < 40 ? ORANGE : [0, 0, 0])).data, { raw: { width: W, height: H, channels: 3 } })
      .png().toBuffer();
    const m = await A.analyseImage(png);
    expect(m.loud.loudShare).toBeCloseTo(0.2, 2);
    const flags: string[] = A.flagsFor(m, { calls: 151, triangles: 300_001 });
    expect(flags.join('\n')).toMatch(/over 15%[\s\S]*crushed[\s\S]*151 draw calls[\s\S]*300001 triangles/);
    expect((await A.imageDiff(png, png)).changedShare).toBe(0);
  });
});
