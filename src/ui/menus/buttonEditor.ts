import type { GameContext } from '../../core/types';
import { ICONS, SWORD_ICON } from '../../input/icons';
import { buttonIds, layoutControls, type Insets } from '../../input/layout';
import { clampSpot, isClear, type Bounds, type Box, type Spot } from './editorRules';
import { button, el } from './widgets';

const NAMES: Record<string, string> = {
  fire: 'Fire', aim: 'Aim', reload: 'Reload', crouch: 'Crouch', jump: 'Jump', swap: 'Swap weapon', pause: 'Pause', stick: 'Movement stick',
};
const ARROWS: Record<string, [number, number]> = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };

interface Drag { index: number; dx: number; dy: number; fromX: number; fromY: number }

/** Drag every control where it suits the thumbs. What is on screen is the real layout. */
export function createButtonEditor(ctx: GameContext, readInsets: () => Insets, done: () => void) {
  const root = el('div', 'menu-screen menu-editor');
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-label', 'Edit button positions');
  const bar = el('div', 'menu-toolbar menu-panel');
  const reset = button('Reset', () => { ctx.settings.set('buttonOffsets', {}); place(); });
  const finish = button('Done', done, 'primary');
  bar.append(el('span', 'menu-hint', 'Drag to move'), reset, finish);
  root.append(bar);

  const blade = !!ctx.weapons?.blade;
  const names = blade ? { ...NAMES, fire: 'Attack' } : NAMES;
  const ids = [...buttonIds(blade), 'stick'];
  const spots: Spot[] = ids.map((id) => ({ id, x: 0, y: 0, w: 0, h: 0 }));
  const handles = ids.map((id, index) => {
    const h = el('button', `menu-handle menu-handle-${id}`);
    h.type = 'button';
    h.dataset.handle = id;
    h.setAttribute('aria-label', `${names[id]}. Arrow keys move it.`);
    h.innerHTML = id === 'stick' ? '<i></i>' : blade && id === 'fire' ? SWORD_ICON : ICONS[id as keyof typeof ICONS];
    root.append(h);
    // Without this a flick leaves the browser swallowing the next tap, on Done.
    h.addEventListener('touchstart', (e) => e.preventDefault(), { passive: false });
    h.addEventListener('pointerdown', (e) => grab(e, index));
    h.addEventListener('pointermove', (e) => move(e));
    h.addEventListener('pointerup', (e) => drop(e.pointerId, true));
    h.addEventListener('pointercancel', (e) => drop(e.pointerId, false));
    h.addEventListener('lostpointercapture', (e) => drop(e.pointerId, false));
    h.addEventListener('keydown', (e) => nudge(e, index));
    return h;
  });

  const drags = new Map<number, Drag>();
  const bounds: Bounds = { width: 1, height: 1, safe: { top: 0, right: 0, bottom: 0, left: 0 }, leftHanded: false };
  let toolbar: Box | undefined;

  function draw(i: number): void {
    const s = spots[i];
    handles[i].style.width = `${s.w}px`;
    handles[i].style.height = `${s.h}px`;
    handles[i].style.transform = `translate(${s.x - s.w / 2}px, ${s.y - s.h / 2}px)`;
  }

  /** Where everything sits with the given offsets. */
  function positions(offsets: GameContext['settings']['values']['buttonOffsets']): Spot[] {
    const settings = { ...ctx.settings.values, buttonOffsets: offsets };
    const { buttons, stick: rest } = layoutControls(bounds.width, bounds.height, bounds.safe, settings, blade);
    const list: Spot[] = buttons;
    list.push({ id: 'stick', x: rest.x, y: rest.y, w: rest.r * 2, h: rest.r * 2 });
    return list;
  }

  function place(): void {
    cancel();
    bounds.width = window.innerWidth;
    bounds.height = window.innerHeight;
    bounds.safe = readInsets();
    bounds.leftHanded = ctx.settings.values.leftHanded;
    for (const p of positions(ctx.settings.values.buttonOffsets)) {
      const i = ids.indexOf(p.id);
      Object.assign(spots[i], p);
      draw(i);
    }
    const r = bar.getBoundingClientRect();
    toolbar = r.width ? { x: r.x + r.width / 2, y: r.y + r.height / 2, w: r.width, h: r.height } : undefined;
  }

  function commit(i: number): void {
    const s = spots[i];
    const home = positions({});
    const sign = bounds.leftHanded ? -1 : 1;
    const offsets = { ...ctx.settings.values.buttonOffsets };
    // What is on screen is what is saved: forget offsets of controls that were sent home.
    for (let j = 0; j < spots.length; j++) {
      if (j !== i && spots[j].x === home[j].x && spots[j].y === home[j].y) delete offsets[spots[j].id];
    }
    offsets[s.id] = { x: (sign * (s.x - home[i].x)) / bounds.width, y: (s.y - home[i].y) / bounds.height };
    ctx.settings.set('buttonOffsets', offsets);
  }

  function grab(e: PointerEvent, index: number): void {
    if (e.button > 0) return;
    for (const d of drags.values()) if (d.index === index) return;
    e.preventDefault();
    try { handles[index].setPointerCapture(e.pointerId); } catch { /* already gone */ }
    const s = spots[index];
    drags.set(e.pointerId, { index, dx: s.x - e.clientX, dy: s.y - e.clientY, fromX: s.x, fromY: s.y });
    handles[index].classList.add('held');
  }

  function move(e: PointerEvent): void {
    const d = drags.get(e.pointerId);
    if (!d) return;
    const s = spots[d.index];
    const at = clampSpot(s, e.clientX + d.dx, e.clientY + d.dy, bounds);
    s.x = at.x;
    s.y = at.y;
    draw(d.index);
    handles[d.index].classList.toggle('bad', !isClear(s, spots, toolbar));
  }

  function drop(pointerId: number, keep: boolean): void {
    const d = drags.get(pointerId);
    if (!d) return;
    drags.delete(pointerId);
    const s = spots[d.index];
    handles[d.index].classList.remove('held', 'bad');
    if (keep && (s.x !== d.fromX || s.y !== d.fromY) && isClear(s, spots, toolbar)) commit(d.index);
    else {
      s.x = d.fromX;
      s.y = d.fromY;
      draw(d.index);
      // Another finger may have put something where this one came from.
      if (!isClear(s, spots, toolbar)) place();
    }
  }

  function cancel(): void {
    for (const id of [...drags.keys()]) drop(id, false);
  }

  function nudge(e: KeyboardEvent, index: number): void {
    const arrow = ARROWS[e.code];
    if (!arrow) return;
    e.preventDefault();
    const s = spots[index];
    const step = e.shiftKey ? 24 : 8;
    const { x, y } = s;
    Object.assign(s, clampSpot(s, x + arrow[0] * step, y + arrow[1] * step, bounds));
    if ((s.x !== x || s.y !== y) && isClear(s, spots, toolbar)) {
      draw(index);
      commit(index);
    } else {
      s.x = x;
      s.y = y;
    }
  }

  return { el: root, focus: finish, place, cancel };
}
