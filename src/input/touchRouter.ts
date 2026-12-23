import type { Settings } from '../core/types';
import type { InputModel } from './inputState';
import { createStick, endStick, moveStick, startStick, STICK_RADIUS } from './joystick';
import { buttonAt, type ButtonId, type ButtonRect } from './layout';

/** Radians per CSS pixel at sensitivity 1. */
export const LOOK_PER_PIXEL = 0.0055;
/** `spare` is a second thumb on the stick side, waiting its turn. */
type Owner = ButtonId | 'stick' | 'look' | 'spare';

interface Finger {
  owner: Owner;
  x: number;
  y: number;
  startX: number;
  startY: number;
  time: number;
}

export type RouterSettings = Pick<Settings, 'sensitivity' | 'aimSensitivity' | 'leftHanded'>;

/**
 * Decides which control each finger belongs to when it lands, and keeps it there
 * until it lifts. No DOM, so it can be tested directly.
 */
export function createTouchRouter(state: InputModel, settings: () => RouterSettings) {
  const fingers = new Map<number, Finger>();
  const stick = createStick();
  let buttons: readonly ButtonRect[] = [];
  let width = 1;
  let scale = 1;
  /** Aim or crouch was pressed mid-sprint: no sprint until the stick is pushed out again. */
  let sprintBlocked = false;

  // Three-finger tap for the debug panel.
  let tapStart = 0;
  let tapCount = 0;
  let tapClean = false;

  const inStickZone = (x: number) => (settings().leftHanded ? x > width * 0.6 : x < width * 0.4);

  function steer(x: number, y: number): void {
    const was = stick.sprint;
    moveStick(stick, x, y, STICK_RADIUS * scale);
    state.move.set(stick.x, stick.y);
    if (!stick.sprint) sprintBlocked = false;
    // Only the start of a sprint drops aim and crouch; holding one does not.
    else if (!was) {
      state.clearToggle('crouch');
      state.clearToggle('aim');
    }
    state.sprint = stick.sprint && !sprintBlocked;
  }

  /** A waiting thumb takes over the stick from where it first landed. */
  function handOver(): void {
    let next: Finger | null = null;
    for (const f of fingers.values()) if (f.owner === 'spare') next = f;
    if (!next) return;
    next.owner = 'stick';
    startStick(stick, next.startX, next.startY);
    sprintBlocked = false;
    steer(next.x, next.y);
  }

  function release(finger: Finger): void {
    const o = finger.owner;
    if (o === 'stick') {
      endStick(stick);
      state.move.set(0, 0);
      state.sprint = false;
    } else if (o === 'fire' || o === 'reload' || o === 'jump' || o === 'swap') state.release(o);
  }

  function down(id: number, x: number, y: number, time: number): Owner | null {
    const old = fingers.get(id);
    if (old) {
      release(old);
      fingers.delete(id);
    }
    if (fingers.size === 0) {
      tapStart = time;
      tapCount = 0;
      tapClean = true;
    }
    tapCount++;
    if (time - tapStart > 250) tapClean = false;

    const button = buttonAt(buttons, x, y);
    let owner: Owner;
    if (button) {
      owner = button;
      tapClean = false;
      if (button === 'aim' || button === 'crouch') {
        state.toggle(button);
        // The tap wins over a sprint.
        if (stick.sprint && state.held(button)) {
          sprintBlocked = true;
          state.sprint = false;
        }
      } else state.press(button);
    } else if (inStickZone(x)) {
      // The debug tap never includes a movement thumb.
      tapClean = false;
      let taken = false;
      for (const f of fingers.values()) if (f.owner === 'stick') taken = true;
      owner = taken ? 'spare' : 'stick';
      if (!taken) {
        startStick(stick, x, y);
        sprintBlocked = false;
      }
    } else owner = 'look';
    fingers.set(id, { owner, x, y, startX: x, startY: y, time });
    return owner;
  }

  /** `time` is in milliseconds; call once per coalesced sample. */
  function move(id: number, x: number, y: number, time: number): void {
    const f = fingers.get(id);
    if (!f) return;
    const dx = x - f.x;
    const dy = y - f.y;
    const dt = Math.max(4, time - f.time);
    f.x = x;
    f.y = y;
    f.time = time;
    if (Math.hypot(x - f.startX, y - f.startY) > 12) tapClean = false;
    const s = settings();
    if (f.owner === 'stick') steer(x, y);
    else if (f.owner === 'look' || f.owner === 'fire' || f.owner === 'aim' || f.owner === 'jump') {
      // Mild acceleration: up to 1.6x on a fast flick.
      const gain = 1 + Math.min(0.6, Math.max(0, Math.hypot(dx, dy) / dt - 0.35) * 0.5);
      const k = LOOK_PER_PIXEL * gain * s.sensitivity * (state.held('aim') ? s.aimSensitivity : 1);
      state.look.x += dx * k;
      state.look.y -= dy * k;
    }
  }

  /** Lift, cancel or lost capture. Safe to call twice. */
  function up(id: number, time: number): void {
    const f = fingers.get(id);
    if (!f) return;
    fingers.delete(id);
    release(f);
    if (f.owner === 'stick') handOver();
    if (fingers.size === 0) {
      if (tapClean && tapCount === 3 && time - tapStart < 500) {
        state.press('debug');
        state.release('debug');
      }
      tapClean = false;
    }
  }

  /** The browser took a finger away: never counts as a tap. */
  function cancel(id: number, time: number): void {
    tapClean = false;
    up(id, time);
  }

  function reset(): void {
    fingers.clear();
    tapClean = false;
    sprintBlocked = false;
    endStick(stick);
    state.reset();
  }

  return {
    stick, down, move, up, cancel, reset,
    setLayout(w: number, list: readonly ButtonRect[], effectiveScale = 1) {
      width = w;
      buttons = list;
      scale = effectiveScale;
    },
    owner: (id: number): Owner | null => fingers.get(id)?.owner ?? null,
    /** True while any finger is on this control. */
    pressed(owner: Owner): boolean {
      for (const f of fingers.values()) if (f.owner === owner) return true;
      return false;
    },
    get count() { return fingers.size; },
  };
}
export type TouchRouter = ReturnType<typeof createTouchRouter>;
