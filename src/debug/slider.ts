/**
 * A slider that waits for intent. The native range input sets its value the moment
 * a finger lands, so scrolling the panel changed the grade. This one changes nothing
 * until the drag is clearly horizontal, or a finger lifts without having moved.
 */
import type { SliderSpec } from './lookValues';

/** CSS pixels a finger may wander before the gesture is read. */
const SLOP = 10;
/** Sideways travel must beat vertical travel by this much to count as horizontal. */
const HORIZONTAL_BIAS = 1.2;
export const THUMB = 16;

export type Intent = 'undecided' | 'drag' | 'scroll';

export function readIntent(dx: number, dy: number): Intent {
  if (Math.hypot(dx, dy) < SLOP) return 'undecided';
  return Math.abs(dx) > Math.abs(dy) * HORIZONTAL_BIAS ? 'drag' : 'scroll';
}

/** Value under `x`, on a step, inside the range. */
export function valueAt(spec: SliderSpec, x: number, left: number, width: number): number {
  const t = Math.min(1, Math.max(0, (x - left - THUMB / 2) / Math.max(1, width - THUMB)));
  return snap(spec, spec.min + t * (spec.max - spec.min));
}

export function snap(spec: SliderSpec, v: number): number {
  const stepped = spec.min + Math.round((v - spec.min) / spec.step) * spec.step;
  return Math.min(spec.max, Math.max(spec.min, Math.round(stepped * 1000) / 1000));
}

export interface Slider {
  readonly element: HTMLElement;
  /** Redraws from the current value. */
  show(value: number, text: string): void;
}

export function createSlider(
  spec: SliderSpec,
  get: () => number,
  set: (v: number) => void,
  /** True while a tap should be ignored, e.g. one that only stops a scroll. */
  tapBlocked: () => boolean,
): Slider {
  const element = document.createElement('div');
  element.className = 'dbg-slider';
  element.tabIndex = 0;
  element.setAttribute('role', 'slider');
  element.setAttribute('aria-valuemin', String(spec.min));
  element.setAttribute('aria-valuemax', String(spec.max));
  const track = document.createElement('div');
  track.className = 'dbg-track';
  const fill = document.createElement('div');
  fill.className = 'dbg-fill';
  const thumb = document.createElement('div');
  thumb.className = 'dbg-thumb';
  track.append(fill);
  element.append(track, thumb);

  let id: number | null = null;
  let intent: Intent = 'undecided';
  let x0 = 0;
  let y0 = 0;
  let start = 0;
  const apply = (clientX: number) => {
    const r = element.getBoundingClientRect();
    set(valueAt(spec, clientX, r.left, r.width));
  };

  element.addEventListener('pointerdown', (e) => {
    if (id !== null || e.button !== 0) return;
    id = e.pointerId;
    intent = 'undecided';
    x0 = e.clientX;
    y0 = e.clientY;
    start = get();
  });
  element.addEventListener('pointermove', (e) => {
    if (e.pointerId !== id) return;
    if (intent === 'undecided') {
      intent = readIntent(e.clientX - x0, e.clientY - y0);
      if (intent === 'drag') element.setPointerCapture(e.pointerId);
    }
    if (intent === 'drag') apply(e.clientX);
  });
  element.addEventListener('pointerup', (e) => {
    if (e.pointerId !== id) return;
    id = null;
    if (intent === 'undecided' && !tapBlocked()) apply(e.clientX);
  });
  // The browser took the gesture over to scroll: put back whatever was there.
  element.addEventListener('pointercancel', (e) => {
    if (e.pointerId !== id) return;
    id = null;
    if (intent === 'drag') set(start);
  });
  element.addEventListener('keydown', (e) => {
    const big = (spec.max - spec.min) / 10;
    const to: Record<string, number> = {
      ArrowLeft: get() - spec.step, ArrowDown: get() - spec.step,
      ArrowRight: get() + spec.step, ArrowUp: get() + spec.step,
      PageDown: get() - big, PageUp: get() + big, Home: spec.min, End: spec.max,
    };
    const next = to[e.key];
    if (next === undefined) return;
    e.preventDefault();
    set(snap(spec, next));
  });

  return {
    element,
    show(value, text) {
      const t = (value - spec.min) / (spec.max - spec.min);
      const at = Math.min(1, Math.max(0, t));
      thumb.style.left = `calc(${at * 100}% - ${at * THUMB}px)`;
      fill.style.width = `${at * 100}%`;
      element.setAttribute('aria-valuenow', String(value));
      element.setAttribute('aria-valuetext', text);
    },
  };
}
