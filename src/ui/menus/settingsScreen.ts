import type { GameContext, Settings } from '../../core/types';
import { LIMITS } from '../../game/settingsStore';
import { gyroStatus, requestGyroPermission } from '../../input/gyro';
import { layoutScale, type Insets } from '../../input/layout';
import { unavailable } from './device';
import { button, el, segmented, slider, toggle, type Row } from './widgets';

const percent = (v: number) => `${Math.round(v * 100)}%`;
/** A sensor that says nothing for this long is not going to. */
const SILENT_AFTER = 2;

export function createSettingsScreen(ctx: GameContext, o: {
  insets(): Insets; back(): void; editButtons(): void; confirmReset(run: () => void): void;
}) {
  const root = el('div', 'menu-screen menu-settings');
  const panel = el('div', 'menu-panel');
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'Settings');
  const head = el('div', 'menu-head');
  const back = button('Back', o.back, 'back');
  head.append(el('h2', '', 'Settings'), back);
  const scroll = el('div', 'menu-scroll');
  panel.append(head, scroll);
  root.append(panel);

  // With the sword nothing is aimed or fired.
  const blade = !!ctx.weapons?.blade;
  const s = () => ctx.settings.values;
  const set = <K extends keyof Settings>(key: K, value: Settings[K]) => ctx.settings.set(key, value);
  const number = (key: keyof typeof LIMITS, label: string, step: number, format: (v: number) => string, hint = '') =>
    slider({ key, label, hint, step, format, min: LIMITS[key][0], max: LIMITS[key][1], get: () => s()[key], set: (v) => set(key, v) });
  const flag = (key: 'leftHanded' | 'aimAssist' | 'autoFire' | 'vibration' | 'showFps' | 'gyro', label: string, hint = '') =>
    toggle({ key, label, hint, get: () => s()[key], set: (v) => set(key, v) });

  /* gyro asks for permission from the tap itself */
  let refused = false;
  let silent = false;
  let waited = 0;
  let seen = 0;
  const gyro = toggle({
    key: 'gyro', label: 'Gyro aiming', hint: 'Tilt the phone for fine aim while you aim',
    get: () => s().gyro,
    set(on) {
      refused = silent = false;
      waited = 0;
      seen = gyroStatus.samples;
      if (!on) return set('gyro', false);
      void requestGyroPermission().then((ok) => {
        refused = !ok;
        set('gyro', ok);
        sync();
      });
    },
  });
  const vibration = toggle({
    key: 'vibration', label: 'Vibration', get: () => s().vibration,
    set(on) {
      set('vibration', on);
      if (on) try { navigator.vibrate?.(30); } catch { /* blocked in some frames */ }
    },
  });
  const scaleMax = () => {
    const insets = o.insets();
    const safe = s().leftHanded ? { ...insets, right: insets.left } : insets;
    const max = layoutScale(window.innerWidth, window.innerHeight, safe, LIMITS.buttonScale[1]);
    return Math.floor(max * 20 + 1e-6) / 20;
  };
  const buttonSize = slider({
    key: 'buttonScale', label: 'Button size', step: 0.05, format: percent,
    min: LIMITS.buttonScale[0], max: LIMITS.buttonScale[1],
    bounds: () => [LIMITS.buttonScale[0], Math.max(LIMITS.buttonScale[0], scaleMax())],
    get: () => s().buttonScale, set: (v) => set('buttonScale', v),
  });
  const quality = segmented<Settings['quality']>({
    key: 'quality', label: 'Quality', options: [['auto', 'Auto'], ['low', 'Low'], ['medium', 'Medium'], ['high', 'High']],
    get: () => s().quality, set: (v) => set('quality', v),
  });
  const edit = button('Edit button positions', o.editButtons, 'wide');
  const editHint = el('p', 'menu-hint');
  const reset = button('Reset all settings', () => o.confirmReset(() => ctx.settings.reset()), 'wide quiet');

  const rows = {
    sensitivity: number('sensitivity', 'Look sensitivity', 0.05, percent),
    aimSensitivity: number('aimSensitivity', 'Aim sensitivity', 0.05, percent),
    aimAssist: flag('aimAssist', 'Aim assist', 'Gentle help near a target'),
    autoFire: blade ? flag('autoFire', 'Auto-attack', 'Cuts when a robot is under the crosshair, within reach')
      : flag('autoFire', 'Auto-fire', 'Fires when the sight is on an enemy'),
    gyro,
    fov: number('fov', 'Field of view', 1, (v) => `${v}\u00b0`),
    brightness: number('brightness', 'Brightness', 0.05, percent),
    quality,
    showFps: flag('showFps', 'Show frame rate'),
    volume: number('volume', 'Volume', 0.05, percent),
    vibration,
    buttonSize,
    buttonOpacity: number('buttonOpacity', 'Button opacity', 0.05, percent),
    leftHanded: flag('leftHanded', 'Left-handed', 'Stick on the right, buttons on the left'),
  } satisfies Record<string, Row>;

  const section = (title: string, ...items: (Row | HTMLElement)[]) => {
    const box = el('section');
    box.append(el('h3', '', title), ...items.map((i) => (i instanceof HTMLElement ? i : i.el)));
    scroll.append(box);
  };
  if (blade) section('Looking', rows.sensitivity, rows.aimAssist, rows.autoFire);
  else section('Aiming', rows.sensitivity, rows.aimSensitivity, rows.aimAssist, rows.autoFire, rows.gyro);
  section('Picture', rows.fov, rows.brightness, rows.quality, rows.showFps);
  section('Sound and feel', rows.volume, rows.vibration);
  section('Touch controls', rows.buttonSize, rows.buttonOpacity, rows.leftHanded, edit, editHint);
  scroll.append(reset);

  function sync(): void {
    // Sit on the side away from the buttons, so their size and opacity can be seen.
    panel.classList.toggle('lefty', s().leftHanded);
    const why = unavailable({
      touch: ctx.input.device === 'touch' || ctx.params.forceTouch,
      hasOrientation: 'DeviceOrientationEvent' in window,
      secure: window.isSecureContext,
      hasVibrate: typeof navigator.vibrate === 'function',
      forcedQuality: ctx.params.quality,
    });
    for (const key of ['sensitivity', 'aimSensitivity', 'autoFire', 'fov', 'brightness', 'showFps', 'volume'] as const) rows[key].sync();
    rows.aimAssist.sync(why.aimAssist);
    rows.gyro.sync(why.gyro, refused ? 'Motion access was refused. Allow it in browser settings.'
      : silent ? 'No motion data from this device' : undefined);
    rows.vibration.sync(why.vibration);
    rows.quality.sync(why.quality, s().quality === 'auto' ? `Now running ${ctx.quality.tier}` : undefined);
    const fixed = scaleMax() <= LIMITS.buttonScale[0];
    const capped = scaleMax() < LIMITS.buttonScale[1] ? `This screen fits up to ${percent(scaleMax())}` : undefined;
    rows.buttonSize.sync(why.touchControls ?? (fixed ? 'This screen has room for one size only' : null), capped);
    rows.buttonOpacity.sync(why.touchControls);
    rows.leftHanded.sync(why.touchControls);
    edit.disabled = !!why.touchControls;
    editHint.textContent = why.touchControls ?? '';
    editHint.hidden = !why.touchControls;
  }

  return {
    el: root,
    focus: back,
    edit,
    sync,
    top() { scroll.scrollTop = 0; },
    /** Watches for a sensor that was switched on but never speaks. */
    update(dt: number) {
      if (blade || !s().gyro || silent || gyroStatus.samples !== seen) return;
      waited += dt;
      if (waited < SILENT_AFTER) return;
      silent = true;
      sync();
    },
  };
}
