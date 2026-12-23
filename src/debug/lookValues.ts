import type { LookParams } from '../core/types';

export type NumberKey = 'exposure' | 'contrast' | 'saturation' | 'haze' | 'grain' | 'halation' | 'vignette' | 'sunAzimuth' | 'sunElevation';
export type ColorKey = 'shadowTint' | 'highlightTint' | 'hazeColor';

export interface SliderSpec { key: NumberKey; label: string; min: number; max: number; step: number }

export const SLIDERS: readonly SliderSpec[] = [
  { key: 'exposure', label: 'Exposure', min: 0.2, max: 3, step: 0.01 },
  { key: 'contrast', label: 'Contrast', min: 0.5, max: 1.8, step: 0.01 },
  { key: 'saturation', label: 'Saturation', min: 0, max: 2, step: 0.01 },
  { key: 'haze', label: 'Haze', min: 0, max: 2, step: 0.01 },
  { key: 'grain', label: 'Grain', min: 0, max: 1, step: 0.01 },
  { key: 'halation', label: 'Halation', min: 0, max: 1.5, step: 0.01 },
  { key: 'vignette', label: 'Vignette', min: 0, max: 1, step: 0.01 },
  { key: 'sunAzimuth', label: 'Sun azimuth', min: -180, max: 180, step: 1 },
  { key: 'sunElevation', label: 'Sun elevation', min: 0, max: 60, step: 0.5 },
];
export const COLORS: readonly { key: ColorKey; label: string }[] = [
  { key: 'shadowTint', label: 'Shadow tint' },
  { key: 'highlightTint', label: 'Highlight tint' },
  { key: 'hazeColor', label: 'Haze colour' },
];

export const toHex = (n: number): string => `#${(n & 0xffffff).toString(16).padStart(6, '0')}`;

export function fromHex(value: unknown): number | null {
  if (typeof value === 'number') return Number.isInteger(value) && value >= 0 && value <= 0xffffff ? value : null;
  if (typeof value !== 'string') return null;
  const m = /^\s*(?:#|0x)?([0-9a-f]{6})\s*$/i.exec(value);
  return m ? parseInt(m[1]!, 16) : null;
}

export function formatValue(spec: SliderSpec, v: number): string {
  return v.toFixed(spec.step >= 1 ? 0 : spec.step >= 0.5 ? 1 : 2);
}

export function serializeLook(look: Readonly<LookParams>): string {
  const out: Record<string, number | string> = {};
  for (const s of SLIDERS) out[s.key] = Math.round(look[s.key] * 1000) / 1000;
  for (const c of COLORS) out[c.key] = toHex(look[c.key]);
  return JSON.stringify(out, null, 2);
}

/**
 * Reads pasted values. Unknown keys and unreadable values are skipped, numbers are
 * held inside the slider range. Throws if nothing at all can be used.
 */
export function parseLook(text: string): Partial<LookParams> {
  let raw: unknown;
  try {
    // Forgive surrounding chat text and curly quotes, which phones like to add.
    const body = text.replace(/[“”]/g, '"');
    raw = JSON.parse(body.slice(body.indexOf('{'), body.lastIndexOf('}') + 1));
  } catch {
    throw new Error('Not readable JSON');
  }
  const src = (raw ?? {}) as Record<string, unknown>;
  const out: Partial<LookParams> = {};
  for (const s of SLIDERS) {
    const v = src[s.key];
    if (typeof v === 'number' && Number.isFinite(v)) out[s.key] = Math.min(s.max, Math.max(s.min, v));
  }
  for (const c of COLORS) {
    const v = fromHex(src[c.key]);
    if (v !== null) out[c.key] = v;
  }
  if (Object.keys(out).length === 0) throw new Error('No look values found');
  return out;
}
