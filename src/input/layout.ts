import type { Settings } from '../core/types';
import { STICK_RADIUS } from './joystick';

export type ButtonId = 'fire' | 'aim' | 'reload' | 'crouch' | 'jump' | 'swap' | 'pause';
export interface ButtonRect { id: ButtonId; /** Centre. */ x: number; y: number; w: number; h: number }
export interface Insets { top: number; right: number; bottom: number; left: number }

/** Centre distances from the right and bottom edges (pause: from the top), and size, at scale 1. */
const BASE: Record<ButtonId, [number, number, number, number]> = {
  fire: [130, 100, 88, 88],
  aim: [130, 214, 58, 58],
  jump: [44, 128, 60, 60],
  crouch: [48, 44, 54, 54],
  reload: [228, 46, 54, 54],
  swap: [236, 130, 80, 50],
  pause: [38, 34, 48, 48],
};
export const BUTTON_IDS = Object.keys(BASE) as ButtonId[];
const MIN_SIZE = 48;
/** With the sword there is nothing to aim, reload or swap, and the attack button is the bigger for it. */
const GUN_ONLY: readonly ButtonId[] = ['aim', 'reload', 'swap'];
const BLADE_FIRE = 1.15;
export const buttonIds = (blade: boolean): ButtonId[] => (blade ? BUTTON_IDS.filter((id) => !GUN_ONLY.includes(id)) : BUTTON_IDS);

/**
 * The button scale actually used: the setting, capped so that the cluster stays
 * clear of the stick's 40% of the screen and of the top edge.
 */
export function layoutScale(width: number, height: number, safe: Insets, requested: number): number {
  const [swapX, , swapW] = BASE.swap;
  const [, aimY, , aimH] = BASE.aim;
  const across = (width * 0.6 - safe.right - 2) / (swapX + swapW / 2);
  const up = (height - safe.top - safe.bottom) / (aimY + aimH / 2);
  return Math.max(0.7, Math.min(1.5, requested, across, up));
}

export type LayoutSettings = Pick<Settings, 'buttonScale' | 'buttonOffsets' | 'leftHanded'>;

/** Free space kept between controls, in CSS pixels. */
export const BUTTON_GAP = 8;

/** Clearance between two buttons: circles for round ones, boxes when either is the weapon pill. */
export function clearance(a: Omit<ButtonRect, 'id'>, b: Omit<ButtonRect, 'id'>): number {
  if (a.w === a.h && b.w === b.h) return Math.hypot(a.x - b.x, a.y - b.y) - (a.w + b.w) / 2;
  const dx = Math.max(0, Math.abs(a.x - b.x) - (a.w + b.w) / 2);
  const dy = Math.max(0, Math.abs(a.y - b.y) - (a.h + b.h) / 2);
  return Math.hypot(dx, dy);
}

/** Left-handed, the cluster sits against the left inset instead of the right one. */
const edgeFor = (safe: Insets, leftHanded: boolean): Insets => (leftHanded ? { ...safe, right: safe.left } : safe);

export interface Circle { x: number; y: number; r: number }
export interface Controls { buttons: ButtonRect[]; stick: Circle }

/**
 * Where the buttons and the resting stick go. Saved offsets are fractions of the
 * screen in the right-handed frame, so a moved control mirrors with the hand.
 * Nothing returned overlaps: a layout saved on another screen or at another size
 * may collide here, and then the moved control goes back to its default place.
 */
export function layoutControls(width: number, height: number, safe: Insets, settings: LayoutSettings, blade = false): Controls {
  const edge = edgeFor(safe, settings.leftHanded);
  const scale = layoutScale(width, height, edge, settings.buttonScale);
  const mirror = settings.leftHanded ? -1 : 1;
  const place = (id: ButtonId, custom: boolean): ButtonRect => {
    const [fromRight, fromEdge, bw, bh] = BASE[id];
    const big = blade && id === 'fire' ? BLADE_FIRE : 1;
    const w = Math.max(MIN_SIZE, bw * big * scale);
    const h = Math.max(MIN_SIZE, bh * big * scale);
    let x = settings.leftHanded ? safe.left + fromRight * scale : width - safe.right - fromRight * scale;
    let y = id === 'pause' ? safe.top + fromEdge * scale : height - safe.bottom - fromEdge * scale;
    const off = custom ? settings.buttonOffsets[id] : undefined;
    if (off) {
      x += mirror * off.x * width;
      y += off.y * height;
    }
    x = Math.min(width - safe.right - w / 2, Math.max(safe.left + w / 2, x));
    y = Math.min(height - safe.bottom - h / 2, Math.max(safe.top + h / 2, y));
    return { id, x, y, w, h };
  };
  const placeStick = (custom: boolean): Circle => {
    const r = STICK_RADIUS * scale;
    let x = settings.leftHanded ? width - safe.right - 118 : safe.left + 118;
    let y = height - safe.bottom - 92;
    const off = custom ? settings.buttonOffsets.stick : undefined;
    if (off) {
      x += mirror * off.x * width;
      y += off.y * height;
    }
    // The stick stays in its own 40% of the screen.
    const min = settings.leftHanded ? width * 0.6 : safe.left + r;
    const max = settings.leftHanded ? width - safe.right - r : width * 0.4;
    x = Math.min(max, Math.max(min, x));
    y = Math.min(height - safe.bottom - r, Math.max(safe.top + r, y));
    return { x, y, r };
  };
  const ids = buttonIds(blade);
  const list = ids.map((id) => place(id, true));
  let stick = placeStick(true);
  const onStick = (b: ButtonRect) => clearance(b, { x: stick.x, y: stick.y, w: stick.r * 2, h: stick.r * 2 }) < 0;
  const moved = new Set<ButtonId>(ids.filter((id) => settings.buttonOffsets[id]));
  let stickMoved = !!settings.buttonOffsets.stick;
  for (let again = true; again;) {
    again = false;
    for (let i = 0; i < list.length; i++) {
      const id = list[i].id;
      if (!moved.has(id) || !(onStick(list[i]) || list.some((other, j) => j !== i && clearance(list[i], other) < 0))) continue;
      list[i] = place(id, false);
      moved.delete(id);
      again = true;
    }
    if (stickMoved && list.some((b) => !moved.has(b.id) && onStick(b))) {
      stick = placeStick(false);
      stickMoved = false;
      again = true;
    }
  }
  return { buttons: list, stick };
}

export const layoutButtons = (width: number, height: number, safe: Insets, settings: LayoutSettings): ButtonRect[] =>
  layoutControls(width, height, safe, settings).buttons;

/** Where the movement stick rests (its centre) and its radius on screen. */
export const stickRest = (width: number, height: number, safe: Insets, settings: LayoutSettings): Circle =>
  layoutControls(width, height, safe, settings).stick;

/** The button under a finger, with a little forgiveness. */
export function buttonAt(buttons: readonly ButtonRect[], x: number, y: number): ButtonId | null {
  let found: ButtonId | null = null;
  let best = 5; // pixels of slop: less than the 8px gap, so never ambiguous by much
  for (const b of buttons) {
    let d: number;
    if (b.w === b.h) d = Math.hypot(x - b.x, y - b.y) - b.w / 2;
    else d = Math.max(Math.abs(x - b.x) - b.w / 2, Math.abs(y - b.y) - b.h / 2);
    if (d <= best) {
      best = d;
      found = b.id;
    }
  }
  return found;
}
