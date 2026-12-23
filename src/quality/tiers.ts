import type { QualityTier } from '../core/types';

/** Backing-store pixel cap per tier. */
export const PIXEL_CAP: Record<QualityTier, number> = { low: 0.6e6, medium: 1.1e6, high: 1.8e6 };
/** Never fewer backing pixels per CSS pixel than this. */
export const FLOOR_SCALE = 0.6;
/**
 * In auto mode a tier gives way to the next lower one before its picture gets softer than this:
 * a sharp Medium looks better than a blurry High. (An iPhone held High at 60 fps only at 1.04.)
 */
export const SHARP_FLOOR: Record<QualityTier, number> = { high: 1.6, medium: 1.25, low: FLOOR_SCALE };

export interface Signals {
  cores?: number;
  /** navigator.deviceMemory in GB. Chromium only. */
  memory?: number;
  renderer?: string;
  /** Short screen side in CSS pixels. */
  screen?: number;
  dpr?: number;
  touch?: boolean;
}

const WEAK = /swiftshader|llvmpipe|software|mali-[34t]\d*|mali-g(31|5[12])\b|adreno \(tm\) [345]\d\d|powervr|videocore|intel.*(hd|uhd) graphics/i;
const STRONG = /adreno \(tm\) (7[3-9]\d|8\d\d)|mali-g(71[0-9]|[789]\d\d)|immortalis|xclipse|apple m\d|nvidia|geforce|radeon (rx|pro)/i;

/** A first guess from cheap signals. Auto scaling corrects it from real frame times. */
export function pickTier(s: Signals): QualityTier {
  const gpu = s.renderer ?? '';
  if (WEAK.test(gpu)) return 'low';
  // Apple comes before the core count: WebKit reports 4 cores on 6-core iPhones.
  if (/apple m\d/i.test(gpu)) return 'high';
  // iOS reports only "Apple GPU": judge by the screen. 3x phones of 390 pt and up are recent.
  if (/apple/i.test(gpu)) return (s.dpr ?? 2) >= 3 && (s.screen ?? 390) >= 390 ? 'high' : 'medium';
  if ((s.memory ?? 8) <= 3 || (s.cores ?? 8) <= 4) return 'low';
  if (STRONG.test(gpu)) return 'high';
  if (!s.touch && (s.cores ?? 0) >= 8 && (s.memory ?? 8) >= 8) return 'high';
  return 'medium';
}

export interface Bounds { max: number; floor: number }

/** Pixel-scale range for a viewport in a tier. */
export function scaleBounds(tier: QualityTier, width: number, height: number, dpr: number, mayDrop = false): Bounds {
  const capped = Math.sqrt(PIXEL_CAP[tier] / Math.max(1, width * height));
  const max = Math.max(Math.min(dpr, FLOOR_SCALE), Math.min(dpr, capped));
  // Big desktop windows never reach the sharp floor: leave them half of their range.
  const wanted = mayDrop ? Math.min(SHARP_FLOOR[tier], Math.max(FLOOR_SCALE, max * 0.7)) : FLOOR_SCALE;
  return { max, floor: Math.min(max, dpr, wanted) };
}
