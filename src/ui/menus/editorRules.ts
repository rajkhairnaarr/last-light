import { BUTTON_GAP, clearance, type Insets } from '../../input/layout';

export interface Spot { id: string; x: number; y: number; w: number; h: number }
export interface Box { x: number; y: number; w: number; h: number }
export interface Bounds { width: number; height: number; safe: Insets; leftHanded: boolean }

/** Keeps a control inside the safe area. The stick also stays on its own side. */
export function clampSpot(item: Spot, x: number, y: number, b: Bounds): { x: number; y: number } {
  let minX = b.safe.left + item.w / 2;
  let maxX = b.width - b.safe.right - item.w / 2;
  if (item.id === 'stick') {
    if (b.leftHanded) minX = Math.max(minX, b.width * 0.6);
    else maxX = Math.min(maxX, b.width * 0.4);
  }
  return {
    x: Math.min(maxX, Math.max(minX, x)),
    y: Math.min(b.height - b.safe.bottom - item.h / 2, Math.max(b.safe.top + item.h / 2, y)),
  };
}

/** True when `item` keeps the gap to every other control and stays off the blocked box (the toolbar). */
export function isClear(item: Spot, others: readonly Spot[], blocked?: Box): boolean {
  if (blocked && Math.abs(item.x - blocked.x) < (item.w + blocked.w) / 2 && Math.abs(item.y - blocked.y) < (item.h + blocked.h) / 2) return false;
  // A hair under the gap, so the default layout is never rejected for rounding.
  return others.every((o) => o.id === item.id || clearance(item, o) >= BUTTON_GAP - 0.5);
}
