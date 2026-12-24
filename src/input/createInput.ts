import type { GameContext, InputState, System } from '../core/types';
import { createGyroMapper, gyroStatus } from './gyro';
import { ICONS, SWORD_ICON } from './icons';
import { createInsetProbe } from './insets';
import { createInputState } from './inputState';

import { bindKeyboardMouse } from './keyboardMouse';
import { BUTTON_IDS, layoutControls, type ButtonId } from './layout';
import { createRotateOverlay } from './rotateOverlay';
import { STICK_RADIUS } from './joystick';
import { createTouchRouter } from './touchRouter';
import './controls.css';

/** Seconds of play with the controls drawn in full. */
const SETTLE = 9;

export function createInput(ctx: Omit<GameContext, 'input'>): { state: InputState; system: System } {
  const coarse = window.matchMedia?.('(pointer: coarse)').matches ?? navigator.maxTouchPoints > 0;
  const state = createInputState(coarse ? 'touch' : 'mouse');
  const router = createTouchRouter(state, () => ctx.settings.values);
  const shot = ctx.params.shot !== null;

  /* ---------- DOM ---------- */
  const root = document.createElement('div');
  root.className = 'ctl-root';
  const stickEl = document.createElement('div');
  stickEl.className = 'ctl-stick idle';
  stickEl.innerHTML = '<div class="ctl-knob"></div><div class="ctl-run"><svg viewBox="0 0 32 32"><path d="M8 17l8-8 8 8M8 25l8-8 8 8"/></svg></div>';
  const knob = stickEl.firstElementChild as HTMLElement;
  root.appendChild(stickEl);
  const els = {} as Record<ButtonId, HTMLElement>;
  for (const id of BUTTON_IDS) {
    const el = document.createElement('div');
    el.className = `ctl-btn ctl-${id}`;
    el.dataset.button = id;
    el.innerHTML = ICONS[id];
    root.appendChild(el);
    els[id] = el;
  }
  ctx.ui.appendChild(root);

  const probe = createInsetProbe(ctx.ui);

  let settled = 0;
  let portrait = false;
  let scale = 1;
  /** The fire button shows the sword. */
  let sword = false;
  let restX = 0;
  let restY = 0;

  function refresh(): void {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const insets = probe.read();
    const s = ctx.settings.values;
    // The weapon system is built after this one: known from the first refresh on.
    const blade = !!ctx.weapons?.blade;
    if (blade !== sword) {
      sword = blade;
      els.fire.innerHTML = blade ? SWORD_ICON : ICONS.fire;
    }
    const { buttons, stick: rest } = layoutControls(w, h, insets, s, blade);
    for (const id of BUTTON_IDS) {
      if (!buttons.some((b) => b.id === id)) els[id].remove();
      else if (!els[id].isConnected) root.appendChild(els[id]);
    }
    scale = rest.r / STICK_RADIUS;
    router.setLayout(w, buttons, scale);
    for (const b of buttons) {
      const el = els[b.id];
      el.style.width = `${b.w}px`;
      el.style.height = `${b.h}px`;
      el.style.transform = `translate(${b.x - b.w / 2}px, ${b.y - b.h / 2}px)`;
    }
    root.style.setProperty('--ctl-opacity', String(s.buttonOpacity));
    restX = rest.x;
    restY = rest.y;
    const nowPortrait = state.device === 'touch' && h > w;
    if (nowPortrait !== portrait) {
      portrait = nowPortrait;
      if (portrait) pause();
    }
    root.hidden = !(shot || ctx.params.forceTouch || state.device === 'touch');
    rotate.show(portrait && !shot);
    paint();
  }

  /** Writes classes and the stick position; cheap enough for every pointer event. */
  function paint(): void {
    for (const id of BUTTON_IDS) {
      els[id].classList.toggle('down', router.pressed(id));
      if (id === 'aim' || id === 'crouch') els[id].classList.toggle('on', state.held(id));
    }
    const s = router.stick;
    const active = router.pressed('stick');
    stickEl.style.transform = `translate(${active ? s.originX : restX}px, ${active ? s.originY : restY}px) scale(${scale})`;
    knob.style.transform = `translate(${s.knobX / scale}px, ${s.knobY / scale}px)`;
    stickEl.classList.toggle('idle', !active);
    stickEl.classList.toggle('sprint', state.sprint);
  }

  /* ---------- pause ---------- */
  const rotate = createRotateOverlay(ctx.ui);
  function releaseAll(): void {
    router.reset();
    desktop.reset();
    paint();
  }
  function pause(): void {
    if (shot) return;
    releaseAll();
    // The title and results screens have nothing to pause: pausing would cover the results.
    if (ctx.state.phase === 'menu' || ctx.state.phase === 'loading' || ctx.state.phase === 'won') return;
    ctx.state.setPaused(true);
  }

  function setDevice(device: 'touch' | 'mouse'): void {
    if (state.device === device) return;
    router.reset();
    desktop.reset();
    state.device = device;
    refresh();
  }

  const desktop = bindKeyboardMouse(ctx, state, {
    used: () => setDevice('mouse'),
    pause() {
      if (ctx.state.phase === 'menu') return;
      if (ctx.state.paused) {
        if (!portrait) ctx.state.setPaused(false);
      } else {
        pause();
        desktop.unlock();
      }
    },
  });

  /* ---------- pointers ---------- */
  const listeners: (() => void)[] = [];
  const on = (target: EventTarget, type: string, fn: (e: never) => void, options?: AddEventListenerOptions) => {
    target.addEventListener(type, fn as EventListener, options);
    listeners.push(() => target.removeEventListener(type, fn as EventListener, options));
  };
  const isGame = (t: EventTarget | null) => t === root || t === ctx.canvas || t === ctx.ui || t === document.body;

  on(window, 'pointerdown', (e: PointerEvent) => {
    if (e.pointerType === 'mouse') {
      if (e.target === root) {
        setDevice('mouse');
        desktop.lock();
      }
      return;
    }
    if (!isGame(e.target)) return;
    setDevice('touch');
    // Nothing to steer in the closing scene, and the hidden pause button must not take the tap that skips it.
    if (ctx.state.paused || shot || ctx.state.phase === 'extraction') return;
    try { (e.target as Element).setPointerCapture(e.pointerId); } catch { /* already gone */ }
    router.down(e.pointerId, e.clientX, e.clientY, e.timeStamp);
    if (router.pressed('pause') && state.consume('pause')) return pause();
    paint();
  });
  on(window, 'pointermove', (e: PointerEvent) => {
    if (e.pointerType === 'mouse' || router.owner(e.pointerId) === null) return;
    const samples = e.getCoalescedEvents?.();
    if (samples && samples.length) for (const c of samples) router.move(e.pointerId, c.clientX, c.clientY, c.timeStamp);
    else router.move(e.pointerId, e.clientX, e.clientY, e.timeStamp);
    paint();
  });
  const lift = (e: PointerEvent) => {
    if (router.owner(e.pointerId) === null) return;
    router.up(e.pointerId, e.timeStamp);
    paint();
  };
  const drop = (e: PointerEvent) => {
    if (router.owner(e.pointerId) === null) return;
    router.cancel(e.pointerId, e.timeStamp);
    paint();
  };
  on(window, 'pointerup', lift);
  on(window, 'pointercancel', drop);
  on(window, 'lostpointercapture', drop);

  /* ---------- browser gestures ---------- */
  const prevent = (e: Event) => e.preventDefault();
  const passive = { passive: false };
  on(document, 'touchstart', (e: TouchEvent) => { if (isGame(e.target)) e.preventDefault(); }, passive);
  on(document, 'touchmove', (e: TouchEvent) => { if (isGame(e.target) || e.touches.length > 1) e.preventDefault(); }, passive);
  on(document, 'touchend', (e: TouchEvent) => { if (isGame(e.target) && e.cancelable) e.preventDefault(); }, passive);
  for (const type of ['gesturestart', 'gesturechange', 'gestureend', 'dblclick', 'contextmenu', 'selectstart', 'dragstart']) {
    on(document, type, prevent, passive);
  }

  on(window, 'blur', () => pause());
  on(document, 'visibilitychange', () => { if (document.hidden) pause(); });
  on(window, 'resize', () => { releaseIfRotated(); refresh(); });
  let landscape = window.innerWidth >= window.innerHeight;
  function releaseIfRotated(): void {
    const now = window.innerWidth >= window.innerHeight;
    // Fingers held through a rotation may never report lifting.
    if (now !== landscape) releaseAll();
    landscape = now;
  }

  /* ---------- gyro ---------- */
  const gyro = createGyroMapper();
  const turn = { x: 0, y: 0 };
  let gyroOn = false;
  function tilt(e: DeviceOrientationEvent): void {
    if (e.alpha === null || e.beta === null || e.gamma === null) return;
    gyroStatus.samples++;
    turn.x = turn.y = 0;
    // Follows the aim sensitivity, 1:1 at its default.
    gyro.sample(e.alpha, e.beta, e.gamma, e.timeStamp, ctx.settings.values.aimSensitivity / 0.6, turn);
    // Fine aiming only, so carrying the phone about never moves the view.
    if (ctx.state.phase !== 'playing' || ctx.state.paused || !state.held('aim')) return;
    state.look.x += turn.x;
    state.look.y += turn.y;
  }
  function bindGyro(): void {
    // Gyro only helps aiming, and a sword is not aimed.
    const want = ctx.settings.values.gyro && !shot && !ctx.weapons?.blade;
    if (want === gyroOn) return;
    gyroOn = want;
    gyro.reset();
    if (want) window.addEventListener('deviceorientation', tilt);
    else window.removeEventListener('deviceorientation', tilt);
  }
  bindGyro();

  listeners.push(
    ctx.events.on('state', (e) => {
      // Nothing keeps firing or walking once play stops.
      if (e.paused || e.phase !== 'playing') releaseAll();
    }),
    ctx.settings.onChange((key) => {
      if (key === 'gyro') bindGyro();
      refresh();
    }),
    () => window.removeEventListener('deviceorientation', tilt),
  );

  const system: System = {
    name: 'input',
    runsWhenPaused: true,
    init() {
      bindGyro();
      refresh();
    },
    update(dt) {
      // The rings are for finding the controls. Once a run is under way only the signs stay, for the view.
      settled = ctx.state.phase === 'playing' ? settled + dt : 0;
      root.classList.toggle('settled', settled > SETTLE && !ctx.state.paused && !shot);
      // Toggles can be cleared by the game (jump, sprint, keyboard).
      if (root.hidden) return;
      els.aim.classList.toggle('on', state.held('aim'));
      els.crouch.classList.toggle('on', state.held('crouch'));
    },
    dispose() {
      for (const off of listeners) off();
      desktop.dispose();
      rotate.dispose();
      root.remove();
      probe.remove();
    },
  };
  return { state, system };
}
