/**
 * Measures a rendered frame against the visual rules in BRIEF.md. These are hints
 * for a human eye, not a pass or fail.
 *
 * Definitions (sRGB 8-bit input, HUD hidden):
 * - luma: Rec.709 weights on the sRGB values, 0..255.
 * - loud: OKLCH hue 15..70 deg (orange-red), chroma >= 0.09, lightness >= 0.35.
 *   #D9481C is L .60, C .19, h 37. The pale highlight #B5A98A (C .045) is not loud.
 * - strong: chroma >= 0.09 and lightness >= 0.25, any hue.
 * - black: luma <= 8. The lifted blacks of the grade (#0B1214, luma 17) sit above.
 */
import sharp from 'sharp';

export const LIMITS = {
  loudMin: 0.10, loudMax: 0.15,
  blackLuma: 8, blackShareMax: 0.02,
  darkContrastMin: 2.0,
  depthSeparationMin: 8,
  keyMin: 0.15,
  clutterMax: 0.25,
  calls: 150, triangles: 300_000,
};
export const ANALYSIS_WIDTH = 844;
/** Shadow detail: block size in pixels, window and stride in blocks, and the luma that still counts as shadow. */
const DARK = { block: 4, window: 9, stride: 4, ceiling: 64 };

const LINEAR = Float64Array.from({ length: 256 }, (_, i) => {
  const c = i / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
});

export function oklch(r, g, b) {
  const R = LINEAR[r], G = LINEAR[g], B = LINEAR[b];
  const l = Math.cbrt(0.4122214708 * R + 0.5363325363 * G + 0.0514459929 * B);
  const m = Math.cbrt(0.2119034982 * R + 0.6806995451 * G + 0.1073969566 * B);
  const s = Math.cbrt(0.0883024619 * R + 0.2817188376 * G + 0.6299787005 * B);
  const L = 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s;
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const bb = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  const h = (Math.atan2(bb, a) * 180) / Math.PI;
  return { L, C: Math.hypot(a, bb), h: h < 0 ? h + 360 : h };
}

const round = (v, d = 4) => Math.round(v * 10 ** d) / 10 ** d;

/** All inputs are `{ data, width, height }` with 3 bytes per pixel. */
export function loudStats({ data, width, height }) {
  let loud = 0, strong = 0, sx = 0, sy = 0;
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i += 3) {
      const r = data[i], g = data[i + 1], b = data[i + 2];
      if (Math.max(r, g, b) - Math.min(r, g, b) < 20) continue; // grey: skip the maths
      const c = oklch(r, g, b);
      if (c.C < 0.09) continue;
      if (c.L >= 0.25) strong++;
      if (c.L >= 0.35 && c.h >= 15 && c.h <= 70) { loud++; sx += x + 0.5; sy += y + 0.5; }
    }
  }
  const n = width * height;
  return {
    loudShare: round(loud / n),
    strongShare: round(strong / n),
    loudCentroid: loud ? [round(sx / loud / width, 3), round(sy / loud / height, 3)] : null,
  };
}

export function lumaPlane({ data, width, height }) {
  const out = new Float32Array(width * height);
  for (let i = 0; i < out.length; i++) {
    out[i] = 0.2126 * data[i * 3] + 0.7152 * data[i * 3 + 1] + 0.0722 * data[i * 3 + 2];
  }
  return out;
}

/** Block means and the variance inside each block (grain shows up there). */
function blocks(plane, width, height, size) {
  const w = Math.floor(width / size), h = Math.floor(height / size), n = size * size;
  const mean = new Float32Array(w * h), variance = new Float32Array(w * h);
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      let s = 0, ss = 0;
      for (let v = 0; v < size; v++) {
        for (let u = 0; u < size; u++) {
          const p = plane[(y * size + v) * width + x * size + u];
          s += p; ss += p * p;
        }
      }
      mean[y * w + x] = s / n;
      variance[y * w + x] = Math.max(0, (ss - (s * s) / n) / (n - 1));
    }
  }
  return { mean, variance, width: w, height: h };
}

/**
 * Black share, and the detail left in the shadows.
 *
 * Contrast: the frame is averaged 4x4, then looked at through overlapping 36px
 * windows (at 844 wide). The darkest 20% of windows are measured over every block
 * still in shadow. The part of the spread that grain alone would cause, estimated
 * from the variation inside the blocks, is subtracted, so a flat shadow reads near
 * zero however grainy. `darkContrast` is null when the frame has no shadow.
 */
export function darkStats(img) {
  const luma = lumaPlane(img);
  let black = 0;
  for (const v of luma) if (v <= LIMITS.blackLuma) black++;

  const { mean, variance, width, height } = blocks(luma, img.width, img.height, DARK.block);
  const sorted = Float32Array.from(mean).sort();
  const limit = sorted[Math.max(0, Math.ceil(sorted.length * 0.2) - 1)];

  const windows = [];
  const need = (DARK.window * DARK.window) / 2;
  for (let y = 0; y + DARK.window <= height; y += DARK.stride) {
    for (let x = 0; x + DARK.window <= width; x += DARK.stride) {
      let n = 0, s = 0, ss = 0;
      const inside = [];
      for (let v = y; v < y + DARK.window; v++) {
        for (let u = x; u < x + DARK.window; u++) {
          const i = v * width + u, p = mean[i];
          if (p > DARK.ceiling) continue;
          n++; s += p; ss += p * p;
          inside.push(variance[i]);
        }
      }
      if (n < need) continue;
      inside.sort((a, b) => a - b);
      const grain = inside[n >> 1] / (DARK.block * DARK.block);
      windows.push({ level: s / n, signal: (ss - (s * s) / n) / (n - 1) - grain });
    }
  }
  windows.sort((a, b) => a.level - b.level);
  const darkest = windows.slice(0, Math.ceil(windows.length * 0.2));
  let signal = 0;
  for (const w of darkest) signal += w.signal;
  return {
    blackShare: round(black / luma.length),
    darkest20Luma: round(limit, 1),
    darkContrast: darkest.length ? round(Math.sqrt(Math.max(0, signal / darkest.length)), 2) : null,
  };
}

/** Screen bands: background is the top 40%, midground 40..70%, foreground the bottom 30%. */
export function depthBands(img) {
  const luma = lumaPlane(img);
  const mean = (from, to) => {
    const a = Math.round(img.height * from) * img.width, b = Math.round(img.height * to) * img.width;
    let s = 0;
    for (let i = a; i < b; i++) s += luma[i];
    return s / Math.max(1, b - a);
  };
  const background = mean(0, 0.4), midground = mean(0.4, 0.7), foreground = mean(0.7, 1);
  return {
    foreground: round(foreground, 1), midground: round(midground, 1), background: round(background, 1),
    separation: round(Math.min(Math.abs(background - midground), Math.abs(midground - foreground)), 1),
    foregroundDarkest: foreground <= midground && foreground <= background,
  };
}

/**
 * Where warm COLOUR sits in the frame, not where the light comes from: a red hull
 * on the left reads "left" under a sun from the right. Weight is max(0, R - B).
 */
export function keyDirection({ data, width, height }) {
  let left = 0, right = 0, total = 0, mx = 0, my = 0;
  for (let y = 0, i = 0; y < height; y++) {
    for (let x = 0; x < width; x++, i += 3) {
      const warm = Math.max(0, data[i] - data[i + 2]) / 255;
      if (!warm) continue;
      if (x + 0.5 < width / 2) left += warm; else right += warm;
      total += warm;
      mx += warm * ((x + 0.5) / width - 0.5);
      my += warm * ((y + 0.5) / height - 0.5);
    }
  }
  const lr = total ? (right - left) / total : 0;
  const present = total / (width * height) > 0.002;
  return {
    leftWarm: round((left * 2) / (width * height)),
    rightWarm: round((right * 2) / (width * height)),
    difference: round(lr, 3),
    side: !present || Math.abs(lr) < LIMITS.keyMin ? 'unclear' : lr > 0 ? 'right' : 'left',
    /** Direction of the warm mass from the centre: 0 = right, 90 = up. */
    gradientDeg: present ? Math.round(((Math.atan2(-my, mx) * 180) / Math.PI + 360) % 360) : null,
  };
}

/** Sobel edges on the 160px image: share of pixels on a clear edge. */
export function edgeClutter(img) {
  const p = lumaPlane(img), { width: w, height: h } = img;
  let edges = 0, sum = 0;
  for (let y = 1; y < h - 1; y++) {
    for (let x = 1; x < w - 1; x++) {
      const i = y * w + x;
      const gx = p[i - w + 1] + 2 * p[i + 1] + p[i + w + 1] - p[i - w - 1] - 2 * p[i - 1] - p[i + w - 1];
      const gy = p[i + w - 1] + 2 * p[i + w] + p[i + w + 1] - p[i - w - 1] - 2 * p[i - w] - p[i - w + 1];
      const m = Math.hypot(gx, gy) / 4;
      sum += m;
      if (m > 24) edges++;
    }
  }
  const n = Math.max(1, (w - 2) * (h - 2));
  return { edgeShare: round(edges / n), edgeMean: round(sum / n, 2) };
}

export function flagsFor(m, stats) {
  const flags = [];
  const pct = (v) => `${(v * 100).toFixed(1)}%`;
  if (m.loud.loudShare > LIMITS.loudMax) flags.push(`loud ${pct(m.loud.loudShare)} over 15%`);
  if (m.dark.blackShare > LIMITS.blackShareMax) flags.push(`crushed: ${pct(m.dark.blackShare)} pure black`);
  if (m.dark.darkContrast !== null && m.dark.darkContrast < LIMITS.darkContrastMin) flags.push(`flat shadows: contrast ${m.dark.darkContrast}`);
  if (m.depth.separation < LIMITS.depthSeparationMin) flags.push(`depth bands close: ${m.depth.separation}`);
  if (m.key.side === 'unclear') flags.push('warm colour has no clear side');
  if (m.clutter.edgeShare > LIMITS.clutterMax) flags.push(`busy at 160px: ${pct(m.clutter.edgeShare)} edges`);
  if (stats?.calls > LIMITS.calls) flags.push(`${stats.calls} draw calls`);
  if (stats?.triangles > LIMITS.triangles) flags.push(`${stats.triangles} triangles`);
  return flags;
}

export async function loadRgb(input, width) {
  const { data, info } = await sharp(input)
    .resize({ width, withoutEnlargement: true })
    .removeAlpha().toColourspace('srgb')
    .raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height };
}

/** Metrics for one screenshot (path or buffer). */
export async function analyseImage(input) {
  const img = await loadRgb(input, ANALYSIS_WIDTH);
  return {
    loud: loudStats(img),
    dark: darkStats(img),
    depth: depthBands(img),
    key: keyDirection(img),
    clutter: edgeClutter(await loadRgb(input, 160)),
  };
}

/** How different two same-sized screenshots are. */
export async function imageDiff(a, b) {
  const [x, y] = await Promise.all([loadRgb(a, ANALYSIS_WIDTH), loadRgb(b, ANALYSIS_WIDTH)]);
  if (x.width !== y.width || x.height !== y.height) return null;
  let sum = 0, changed = 0;
  for (let i = 0; i < x.data.length; i += 3) {
    let worst = 0;
    for (let c = 0; c < 3; c++) {
      const d = Math.abs(x.data[i + c] - y.data[i + c]);
      sum += d;
      if (d > worst) worst = d;
    }
    if (worst > 8) changed++;
  }
  return { meanDiff: round(sum / x.data.length, 3), changedShare: round(changed / (x.data.length / 3)) };
}
