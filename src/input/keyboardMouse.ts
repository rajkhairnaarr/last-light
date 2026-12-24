import type { GameContext } from '../core/types';
import type { InputModel } from './inputState';

const MOUSE_RADIANS = 0.0022;

export interface KeyboardMouseHooks {
  /** A key or the mouse was used. */
  used(): void;
  pause(): void;
}

export function bindKeyboardMouse(ctx: Omit<GameContext, 'input'>, state: InputModel, hooks: KeyboardMouseHooks) {
  const keys = new Set<string>();
  const buttons = new Set<number>();
  let locked = false;
  /** Pointer lock refused (sandboxed iframe): hold and drag to look instead. */
  let dragLook = false;
  let lastWheel = 0;
  let sprintKeys = false;
  /** Aim or crouch was pressed mid-sprint: no sprint until the keys are pressed again. */
  let sprintBlocked = false;
  const listeners: (() => void)[] = [];
  const on = <K extends keyof WindowEventMap>(target: Window | Document, type: K | string, fn: (e: WindowEventMap[K]) => void, options?: AddEventListenerOptions) => {
    target.addEventListener(type, fn as EventListener, options);
    listeners.push(() => target.removeEventListener(type, fn as EventListener, options));
  };

  function movement(): void {
    const x = (keys.has('KeyD') || keys.has('ArrowRight') ? 1 : 0) - (keys.has('KeyA') || keys.has('ArrowLeft') ? 1 : 0);
    const y = (keys.has('KeyW') || keys.has('ArrowUp') ? 1 : 0) - (keys.has('KeyS') || keys.has('ArrowDown') ? 1 : 0);
    const len = Math.hypot(x, y) || 1;
    state.move.set(x / len, y / len);
    const wanted = y > 0 && (keys.has('ShiftLeft') || keys.has('ShiftRight'));
    if (!wanted) sprintBlocked = false;
    else if (!sprintKeys) {
      state.clearToggle('crouch');
      state.clearToggle('aim');
    }
    sprintKeys = wanted;
    state.sprint = wanted && !sprintBlocked;
  }

  /** Aim or crouch pressed during a sprint ends it. */
  function breakSprint(): void {
    if (!sprintKeys) return;
    sprintBlocked = true;
    state.sprint = false;
  }

  const tapAction = (a: 'reload' | 'swap' | 'debug') => {
    state.press(a);
    state.release(a);
  };

  on<'keydown'>(window, 'keydown', (e) => {
    if (e.target instanceof HTMLInputElement || e.target instanceof HTMLSelectElement) return;
    // Space and the arrows work a focused menu button, not the player.
    if (e.target instanceof HTMLButtonElement && e.code !== 'Escape' && e.code !== 'KeyP') return;
    if (e.code === 'Space' || e.code.startsWith('Arrow') || (e.ctrlKey && locked)) e.preventDefault();
    if (e.repeat) return;
    hooks.used();
    if (e.code === 'Escape' || e.code === 'KeyP') return hooks.pause();
    if (e.code === 'KeyG') return tapAction('debug');
    if (ctx.state.paused) return;
    keys.add(e.code);
    // Held, not tapped: holding jump flies.
    if (e.code === 'Space') state.press('jump');
    else if (e.code === 'KeyR') tapAction('reload');
    else if (e.code === 'KeyQ') tapAction('swap');
    else if (e.code === 'KeyC' || e.code === 'ControlLeft' || e.code === 'ControlRight') {
      state.toggle('crouch');
      if (state.held('crouch')) breakSprint();
    }
    movement();
  });
  on<'keyup'>(window, 'keyup', (e) => {
    if (!keys.delete(e.code)) return;
    if (e.code === 'Space') state.release('jump');
    movement();
  });

  function lock(): void {
    if (dragLook || locked) return;
    try {
      const r = ctx.canvas.requestPointerLock() as unknown as Promise<void> | undefined;
      r?.catch?.(() => { dragLook = true; });
    } catch {
      dragLook = true;
    }
  }
  on(document, 'pointerlockerror', () => { dragLook = true; });
  on(document, 'pointerlockchange', () => {
    const had = locked;
    locked = document.pointerLockElement === ctx.canvas;
    // The browser eats Esc while locked, so losing the lock is the pause.
    if (had && !locked && !ctx.state.paused) hooks.pause();
  });

  const action = (button: number) => (button === 0 ? 'fire' : button === 2 && !ctx.weapons?.blade ? 'aim' : null);
  on<'mousedown'>(window, 'mousedown', (e) => {
    // Touch also produces mouse events in some browsers: those are prevented at touchstart.
    if (e.target !== ctx.canvas && !locked) return;
    hooks.used();
    if (ctx.state.paused) return;
    if (!locked && !dragLook) return lock(); // the click that locks does not shoot
    const a = action(e.button);
    if (a && !buttons.has(e.button)) {
      buttons.add(e.button);
      state.press(a);
      if (a === 'aim') breakSprint();
    }
    e.preventDefault();
  });
  on<'mouseup'>(window, 'mouseup', (e) => {
    const a = action(e.button);
    if (a && buttons.delete(e.button)) state.release(a);
  });
  on<'mousemove'>(window, 'mousemove', (e) => {
    if (ctx.state.paused || !(locked || (dragLook && buttons.size > 0))) return;
    const s = ctx.settings.values;
    const k = MOUSE_RADIANS * s.sensitivity * (state.held('aim') ? s.aimSensitivity : 1);
    state.look.x += e.movementX * k;
    state.look.y -= e.movementY * k;
  });
  on<'wheel'>(window, 'wheel', (e) => {
    if (ctx.state.paused || e.target !== ctx.canvas || Math.abs(e.deltaY) < 1 || e.timeStamp - lastWheel < 200) return;
    lastWheel = e.timeStamp;
    tapAction('swap');
  }, { passive: true });

  return {
    lock,
    reset() {
      keys.clear();
      buttons.clear();
      sprintKeys = sprintBlocked = false;
    },
    unlock() {
      if (locked) document.exitPointerLock();
    },
    dispose() {
      for (const off of listeners) off();
    },
  };
}
