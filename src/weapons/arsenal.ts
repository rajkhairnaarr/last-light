import type { WeaponView } from '../core/types';
import type { WeaponDef } from './data';

export type WeaponState = 'idle' | 'firing' | 'reloading' | 'swapping' | 'empty';

/** What the player wants during one step. Edges are true once per press. */
export interface Intent {
  trigger: boolean;
  pressed: boolean;
  reload: boolean;
  swap: boolean;
  /** Auto-fire is on a target: fire as fast as the weapon allows, with nothing left over once it stops. */
  auto?: boolean;
}

export interface ArsenalEvents {
  /** `index` counts shots in this burst, for the recoil pattern. */
  shot(weapon: number, index: number): void;
  empty(weapon: number): void;
  reload(weapon: number, duration: number): void;
  swap(weapon: number): void;
}

/** A dry gun starts reloading by itself after this long. */
export const DRY_RELOAD_DELAY = 0.35;
/** A press that lands this shortly before the gun is ready still fires. One press, one shot. */
export const TAP_BUFFER = 0.1;
/** A burst is over after this long without a shot. */
const BURST_GAP = 0.12;
const EPS = 1e-6;

/** Magazines, timers and the state machine. No scene, no input device: easy to test. */
export function createArsenal(defs: readonly WeaponDef[], events: ArsenalEvents) {
  const list: WeaponView[] = defs.map((d) => ({ id: d.id, name: d.name, magazine: d.magazine, magazineSize: d.magazine, reserve: d.reserve }));
  let current = 0;
  let cooldown = 0;
  /** An automatic burst is running, so fractions of a step carry over. */
  let carrying = false;
  let sinceShot = 10;
  let burst = 0;
  let reloadTime = -1;
  /** Swap: -1 none, 0 holstering, 1 drawing. */
  let swapPhase = -1;
  let swapTime = 0;
  let swapTo = 0;
  let dryTime = 0;
  let clicked = false;
  let buffered = 0;

  function cancelReload(): void {
    reloadTime = -1;
  }

  function startReload(): boolean {
    const w = list[current];
    if (reloadTime >= 0 || swapPhase >= 0 || w.magazine >= w.magazineSize || w.reserve <= 0) return false;
    reloadTime = 0;
    carrying = false;
    buffered = 0;
    events.reload(current, defs[current].reload);
    return true;
  }

  function startSwap(to: number): void {
    cancelReload();
    swapPhase = 0;
    swapTime = 0;
    swapTo = to;
    carrying = false;
    clicked = false;
    dryTime = 0;
    buffered = 0;
    events.swap(to);
  }

  function requestSwap(): void {
    // A second press while still putting away changes your mind.
    if (swapPhase === 0) {
      swapTo = (swapTo + 1) % defs.length;
      events.swap(swapTo);
    } else startSwap((current + 1) % defs.length);
  }

  function step(dt: number, intent: Intent): void {
    if (intent.swap) requestSwap();

    sinceShot += dt;
    if (sinceShot > defs[current].interval + BURST_GAP) burst = 0;
    cooldown -= dt;
    if (!carrying && cooldown < 0) cooldown = 0;
    if (!intent.trigger) clicked = false;
    // Evaluated at least once however long the frame, then kept for a moment.
    const tapped = intent.pressed || buffered > 0;
    buffered = intent.pressed ? TAP_BUFFER - dt : buffered - dt;

    if (swapPhase >= 0) {
      swapTime += dt;
      if (swapPhase === 0 && swapTime >= defs[current].holster - EPS) {
        swapTime -= defs[current].holster;
        swapPhase = 1;
        current = swapTo;
        cooldown = 0;
        burst = 0;
      }
      if (swapPhase === 1 && swapTime >= defs[current].draw - EPS) swapPhase = -1;
      carrying = false;
      return;
    }

    const def = defs[current];
    const w = list[current];
    if (reloadTime >= 0) {
      reloadTime += dt;
      if (reloadTime >= def.reload - EPS) {
        const n = Math.min(w.magazineSize - w.magazine, w.reserve);
        w.magazine += n;
        w.reserve -= n;
        reloadTime = -1;
        cooldown = 0;
      }
      carrying = false;
      return;
    }
    if (intent.reload) startReload();
    if (reloadTime >= 0) return;

    const wants = tapped || intent.auto || (def.auto && intent.trigger);
    let fired = false;
    while (wants && cooldown <= EPS) {
      if (w.magazine <= 0) {
        if (!clicked || intent.pressed) {
          clicked = true;
          events.empty(current);
          startReload();
        }
        buffered = 0;
        break;
      }
      w.magazine--;
      cooldown += def.interval;
      sinceShot = 0;
      buffered = 0;
      fired = true;
      events.shot(current, burst++);
      // A tap or a semi-automatic weapon: one shot per press.
      if (!def.auto || !intent.trigger) break;
    }
    carrying = def.auto && intent.trigger && w.magazine > 0 && (fired || carrying);

    // Never leave a dry gun in the player's hands, running or not.
    if (w.magazine <= 0 && w.reserve > 0) {
      dryTime += dt;
      if (dryTime >= DRY_RELOAD_DELAY && !intent.trigger) startReload();
    } else dryTime = 0;
  }

  return {
    list,
    step,
    get current() { return current; },
    /** Immediate, for menus and tests. */
    set current(i: number) {
      current = Math.max(0, Math.min(defs.length - 1, Math.floor(i)));
      swapPhase = -1;
      cancelReload();
      carrying = false;
      cooldown = 0;
      burst = 0;
    },
    get state(): WeaponState {
      if (swapPhase >= 0) return 'swapping';
      if (reloadTime >= 0) return 'reloading';
      if (list[current].magazine <= 0) return 'empty';
      return cooldown > EPS ? 'firing' : 'idle';
    },
    get reloading() { return reloadTime >= 0; },
    get reloadProgress() { return reloadTime < 0 ? 0 : Math.min(1, reloadTime / defs[current].reload); },
    get swapping() { return swapPhase >= 0; },
    /** 0 in hand .. 1 put away. */
    get holstered() {
      if (swapPhase < 0) return 0;
      return swapPhase === 0 ? Math.min(1, swapTime / defs[current].holster) : Math.max(0, 1 - swapTime / defs[current].draw);
    },
    cancelReload,
    /** Leaving play: no reload, swap or burst survives. Ammo is kept. */
    halt(): void {
      cancelReload();
      if (swapPhase === 0) current = swapTo;
      swapPhase = -1;
      carrying = false;
      cooldown = 0;
      burst = 0;
      dryTime = 0;
      clicked = false;
      buffered = 0;
    },
    addAmmo(fraction: number): void {
      list.forEach((w, i) => {
        w.reserve = Math.min(defs[i].reserve, w.reserve + Math.ceil(defs[i].reserve * Math.max(0, fraction)));
      });
    },
    reset(): void {
      this.halt();
      current = 0;
      sinceShot = 10;
      list.forEach((w, i) => {
        w.magazine = defs[i].magazine;
        w.reserve = defs[i].reserve;
      });
    },
  };
}
export type Arsenal = ReturnType<typeof createArsenal>;
