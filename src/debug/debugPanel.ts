/**
 * Live look panel. G key or three-finger tap. Writes straight into ctx.look, so it
 * also works while the game is paused. Never shown in ?shot.
 */
import type { GameContext, LookParams, System } from '../core/types';
import { COLORS, SLIDERS, formatValue, fromHex, parseLook, serializeLook, toHex } from './lookValues';
import { PANEL_CSS } from './panelStyle';
import { createSlider } from './slider';

/** Both the input system and our own listener may report one press. */
const DOUBLE_REPORT_MS = 250;
/** A tap this soon after the list moved was meant to stop it. */
const TAP_AFTER_SCROLL_MS = 150;
const CONTAINED = [
  'pointerdown', 'pointermove', 'touchstart', 'touchmove', 'touchend', 'touchcancel',
  'mousedown', 'mousemove', 'mouseup', 'click', 'dblclick', 'wheel', 'contextmenu',
] as const;

function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

function button(label: string, title: string, onClick: () => void): HTMLButtonElement {
  const b = el('button', '', label);
  b.type = 'button';
  b.title = title;
  b.setAttribute('aria-label', title);
  b.addEventListener('click', onClick);
  return b;
}

const isTextEntry = (t: EventTarget | null) =>
  t instanceof HTMLTextAreaElement || (t instanceof HTMLInputElement && t.type === 'text');

export function createDebugPanel(ctx: GameContext): System {
  if (ctx.params.shot !== null) return { name: 'debug-panel', runsWhenPaused: true };

  /** What Reset returns to: the look the level opened with, which may differ from the shared default. */
  const opening: Readonly<LookParams> = { ...ctx.look };
  let pending = false;
  let lastToggle = -Infinity;
  let open = false;
  const refreshers: (() => void)[] = [];
  const refresh = () => { for (const fn of refreshers) fn(); };

  const style = el('style');
  style.textContent = PANEL_CSS;
  const root = el('div', 'dbg right');
  root.hidden = true;
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', 'Look panel');

  /* header: drag it, or press the arrows, to change sides */
  const head = el('div', 'dbg-head');
  const setSide = (side: 'left' | 'right') => {
    root.classList.toggle('left', side === 'left');
    root.classList.toggle('right', side === 'right');
  };
  head.append(
    el('span', 'dbg-title', 'LOOK'),
    button('⇄', 'Move to the other side', () => setSide(root.classList.contains('left') ? 'right' : 'left')),
    button('✕', 'Close', () => setOpen(false)),
  );
  let dragId: number | null = null;
  head.addEventListener('pointerdown', (e) => {
    if (e.target instanceof HTMLButtonElement) return;
    dragId = e.pointerId;
    head.setPointerCapture(e.pointerId);
  });
  head.addEventListener('pointermove', (e) => {
    if (e.pointerId === dragId) setSide(e.clientX < window.innerWidth / 2 ? 'left' : 'right');
  });
  const endDrag = (e: PointerEvent) => { if (e.pointerId === dragId) dragId = null; };
  head.addEventListener('pointerup', endDrag);
  head.addEventListener('pointercancel', endDrag);
  // Stops a quick drag from turning into a fling, which would swallow the next tap.
  head.addEventListener('touchmove', (e) => e.preventDefault(), { passive: false });

  const body = el('div', 'dbg-body');
  let scrolledAt = -Infinity;
  body.addEventListener('scroll', () => { scrolledAt = performance.now(); }, { passive: true });
  const tapBlocked = () => performance.now() - scrolledAt < TAP_AFTER_SCROLL_MS;
  for (const spec of SLIDERS) {
    const row = el('div', 'dbg-row');
    const label = el('span', '', spec.label);
    label.id = `dbg-${spec.key}-label`;
    const value = el('output');
    const reset = button('↺', `Reset ${spec.label}`, () => { ctx.look[spec.key] = opening[spec.key]; refresh(); });
    const slider = createSlider(spec, () => ctx.look[spec.key], (v) => { ctx.look[spec.key] = v; show(); }, tapBlocked);
    slider.element.id = `dbg-${spec.key}`;
    slider.element.setAttribute('aria-labelledby', label.id);
    const show = () => {
      const text = formatValue(spec, ctx.look[spec.key]);
      value.textContent = text;
      slider.show(ctx.look[spec.key], text);
      reset.disabled = ctx.look[spec.key] === opening[spec.key];
    };
    refreshers.push(show);
    row.append(label, value, reset, slider.element);
    body.append(row);
  }
  for (const { key, label: text } of COLORS) {
    const row = el('div', 'dbg-row color');
    const label = el('label', '', text);
    label.htmlFor = `dbg-${key}`;
    const value = el('output');
    const input = el('input');
    input.type = 'color';
    input.id = `dbg-${key}`;
    const reset = button('↺', `Reset ${text}`, () => { ctx.look[key] = opening[key]; refresh(); });
    const show = () => {
      value.textContent = toHex(ctx.look[key]);
      reset.disabled = ctx.look[key] === opening[key];
    };
    input.addEventListener('input', () => {
      const n = fromHex(input.value);
      if (n !== null) ctx.look[key] = n;
      show();
    });
    refreshers.push(() => { input.value = toHex(ctx.look[key]); show(); });
    row.append(label, value, input, reset);
    body.append(row);
  }

  /* footer: copy, paste, reset all */
  const foot = el('div', 'dbg-foot');
  const box = el('textarea', 'dbg-box');
  box.hidden = true;
  box.spellcheck = false;
  box.setAttribute('aria-label', 'Look values as JSON');
  const note = el('div', 'dbg-note');
  note.setAttribute('role', 'status');
  const apply = button('Apply pasted', 'Apply pasted values', () => {
    try {
      Object.assign(ctx.look, parseLook(box.value));
      refresh();
      showBox(false);
      note.textContent = 'Values applied';
    } catch (e) {
      note.textContent = e instanceof Error ? e.message : String(e);
    }
  });
  apply.hidden = true;
  const showBox = (visible: boolean, text = '', pasting = false) => {
    box.hidden = !visible;
    apply.hidden = !(visible && pasting);
    box.value = text;
  };
  const copy = button('Copy values', 'Copy values', () => {
    const json = serializeLook(ctx.look);
    const fallback = () => {
      showBox(true, json);
      box.focus();
      // Select backwards so the box rests on the first line, not the last.
      box.setSelectionRange(0, box.value.length, 'backward');
      box.scrollTop = 0;
      note.textContent = 'Clipboard blocked: copy the text above';
    };
    // Missing or forbidden in sandboxed iframes and on plain http.
    try {
      navigator.clipboard.writeText(json).then(() => { showBox(false); note.textContent = 'Copied'; }, fallback);
    } catch {
      fallback();
    }
  });
  const paste = button('Paste', 'Paste values', () => {
    if (!box.hidden && !apply.hidden) { showBox(false); note.textContent = ''; return; }
    showBox(true, '', true);
    box.focus();
    note.textContent = 'Paste the values above, then apply';
  });
  const resetAll = button('Reset all', 'Reset all values', () => {
    Object.assign(ctx.look, opening);
    refresh();
    showBox(false);
    note.textContent = '';
  });
  foot.append(box, apply, note, copy, paste, resetAll);
  root.append(head, body, foot);

  function setOpen(next: boolean): void {
    open = next;
    root.hidden = !next;
    if (next) {
      refresh();
      ctx.input.reset(); // let go of anything held by the fingers that opened us
      if (document.pointerLockElement) document.exitPointerLock?.();
    } else {
      showBox(false);
      note.textContent = '';
      (document.activeElement as HTMLElement | null)?.blur?.();
    }
  }

  // Keep the panel's own gestures and keys away from the game.
  for (const type of CONTAINED) root.addEventListener(type, (e) => e.stopPropagation(), { passive: true });
  // A release is only held back if the press started here, or the game would see a stuck button.
  const own = new Set<number>();
  root.addEventListener('pointerdown', (e) => own.add(e.pointerId), true);
  for (const type of ['pointerup', 'pointercancel'] as const) {
    root.addEventListener(type, (e) => { if (own.delete(e.pointerId)) e.stopPropagation(); });
  }

  const isToggleKey = (e: KeyboardEvent) =>
    e.code === 'KeyG' && !e.repeat && !e.ctrlKey && !e.metaKey && !e.altKey && !isTextEntry(e.target);
  const onKey = (e: KeyboardEvent) => { if (isToggleKey(e)) pending = true; };
  root.addEventListener('keydown', (e) => { onKey(e); e.stopPropagation(); });
  window.addEventListener('keydown', onKey);

  return {
    name: 'debug-panel',
    runsWhenPaused: true,
    init() {
      ctx.ui.append(style, root);
    },
    update() {
      const fromInput = ctx.input.consume('debug');
      if (!fromInput && !pending) return;
      pending = false;
      const now = performance.now();
      if (now - lastToggle < DOUBLE_REPORT_MS) return;
      lastToggle = now;
      setOpen(!open);
    },
    dispose() {
      window.removeEventListener('keydown', onKey);
      root.remove();
      style.remove();
    },
  };
}
