import * as THREE from 'three';
import type { GameContext } from '../../core/types';
import { CLOSING } from '../../game/waveData';
import { bearing } from './createHud';

const NOTE_TIME = 4.2;

/** The wave line, the messages in the middle, the marker to the fight or the boat, and the lines over the closing scene. */
export function createRunHud(ctx: GameContext, hud: HTMLElement) {
  const wave = document.createElement('div');
  wave.className = 'hud-wave';
  const marker = document.createElement('div');
  marker.className = 'hud-marker';
  marker.innerHTML = '<i></i><b></b><span></span>';
  const got = document.createElement('div');
  got.className = 'hud-got';
  hud.append(wave, marker, got);
  // Outside the HUD: it stays for the death view and the closing scene.
  const note = document.createElement('div');
  note.className = 'hud-note';
  note.innerHTML = '<h2></h2><p></p>';
  ctx.ui.appendChild(note);
  const heading = note.firstElementChild as HTMLElement, text = note.lastElementChild as HTMLElement;
  const arrow = marker.firstElementChild as HTMLElement, distance = marker.lastElementChild as HTMLElement;
  const at = new THREE.Vector3(), v = new THREE.Vector3();
  let shown = -1, left = 0, gotLeft = 0, line = '', meters = -1, scene = 0, closing = -1, held = 0, waveLeft = 0;
  /** Where the words of the message are, so the marker can keep out of them. */
  const words = { left: 0, right: 0, bottom: 0 };
  const range = document.createRange();

  function measure(): void {
    words.left = Infinity;
    words.right = words.bottom = 0;
    for (const el of [heading, text]) {
      range.selectNodeContents(el);
      const r = range.getBoundingClientRect();
      if (!r.width) continue;
      words.left = Math.min(words.left, r.left);
      words.right = Math.max(words.right, r.right);
      words.bottom = Math.max(words.bottom, r.bottom);
    }
  }

  function show(title: string, body: string, time: number): void {
    heading.textContent = title;
    heading.hidden = !title;
    text.textContent = body;
    note.classList.add('on');
    left = time;
    measure();
  }
  function hush(): void {
    left = gotLeft = 0;
    note.classList.remove('on');
    got.classList.remove('on');
  }
  const offs = [
    ctx.events.on('pickup', (e) => {
      got.textContent = e.kind === 'health' ? '+ Health' : '+ Ammo';
      got.className = `hud-got on ${e.kind}`;
      gotLeft = 1.4;
    }),
    ctx.events.on('state', (e) => {
      if (e.phase === 'dead' && !e.paused) show('You fell', ctx.run.stage === 'escape' ? 'Back to the last checkpoint' : `Back to wave ${ctx.run.wave + 1}`, 2.4);
      if (e.phase === 'menu' || e.phase === 'won') { hush(); shown = ctx.run.noteId; }
      if (e.phase === 'extraction' && !e.paused && closing < 0) scene = 0;
      if (e.phase !== 'extraction') closing = -1;
      note.hidden = e.paused;
    }),
    // Back on your feet, or a restart: what was said before no longer counts.
    ctx.events.on('player:respawn', hush),
  ];

  /** Where to go: the boat, or the nearest robot, or where they will come from. */
  function objective(): boolean {
    const run = ctx.run;
    if (run.stage === 'escape' || run.stage === 'ready' || run.stage === 'clear') { at.copy(run.area); return run.stage === 'escape'; }
    if (run.stage !== 'fight') return false;
    let best = Infinity;
    const eye = ctx.player.eye, next = ctx.weapons.aimed;
    if (next?.alive) { at.copy(next.head); at.y += 0.45; return true; }
    for (const t of ctx.enemies.targets) {
      if (!t.alive) continue;
      const d = t.chest.distanceTo(eye);
      if (d < best) { best = d; at.copy(t.head); at.y += 0.45; }
    }
    if (best === Infinity) at.copy(run.area);
    return true;
  }

  function mark(dt: number): void {
    const on = objective();
    marker.hidden = !on;
    if (!on) return;
    const camera = ctx.camera, w = window.innerWidth, h = window.innerHeight;
    // The renderer has not run since the player moved: right after a respawn its matrix is where you died.
    camera.updateMatrixWorld();
    v.copy(at).applyMatrix4(camera.matrixWorldInverse);
    const ahead = v.z < -0.1;
    v.copy(at).project(camera);
    const inside = ahead && Math.abs(v.x) < 0.86 && v.y > -0.72 && v.y < 0.8;
    const d = Math.round(at.distanceTo(ctx.player.eye));
    let x = (v.x * 0.5 + 0.5) * w, y = (0.5 - v.y * 0.5) * h;
    if (!inside) {
      // On an ellipse round the middle, clear of both thumbs.
      const b = bearing(ctx.player.yaw, at.x - ctx.player.position.x, at.z - ctx.player.position.z);
      const up = ahead ? THREE.MathUtils.clamp(v.y, -1, 1) : 0;
      x = w / 2 + Math.sin(b) * w * 0.3;
      y = h / 2 - (Math.abs(b) < 0.6 ? up : Math.cos(b)) * h * 0.3;
      arrow.style.rotate = `${Math.round((Math.atan2(x - w / 2, h / 2 - y) * 180) / Math.PI)}deg`;
    }
    // Under a message rather than through it (the arrow reaches 27 px up).
    if (left > 0 && x > words.left - 34 && x < words.right + 34 && y < words.bottom + 30) y = words.bottom + 30;
    // A robot close by and in view needs no pointing at.
    const lock = !!ctx.weapons.aimed?.alive && ctx.run.stage === 'fight';
    held = !lock && inside && d < 16 && ctx.run.stage === 'fight' ? Math.max(0, held - 4 * dt) : Math.min(1, held + 4 * dt);
    marker.style.opacity = String(Math.round(held * 10) / 10);
    marker.style.transform = `translate(${Math.round(x)}px, ${Math.round(y)}px)`;
    marker.classList.toggle('off', !inside);
    marker.classList.toggle('lock', lock);
    marker.classList.toggle('boat', ctx.run.stage === 'escape');
    const far = ctx.run.stage === 'escape' ? d : -1;
    if (far !== meters) { meters = far; distance.textContent = far < 0 ? '' : `${far} m`; }
  }

  return {
    update(dt: number): void {
      const run = ctx.run, phase = ctx.state.phase;
      if (phase === 'playing' && run.noteId !== shown) {
        shown = run.noteId;
        if (run.title || run.line) show(run.title, run.line, run.title ? NOTE_TIME : 3.2);
      }
      if (phase === 'extraction') {
        scene += dt;
        const n = scene < 1 ? -1 : scene < 5.8 ? 0 : 1;
        if (n >= 0 && n !== closing) { closing = n; show('', CLOSING[n === 0 ? 0 : 1], n === 0 ? 4 : 5.5); }
      }
      if (left > 0 && (left -= dt) <= 0) note.classList.remove('on');
      if (gotLeft > 0 && (gotLeft -= dt) <= 0) got.classList.remove('on');
      const next = run.stage === 'idle' || run.stage === 'ready' || run.stage === 'roam' ? '' : run.stage === 'escape' ? 'Reach the boat'
        : run.stage === 'clear' ? `Wave ${run.wave + 1} clear` : `Wave ${run.wave + 1} / ${run.waves}  ·  ${run.left} left`;
      // Said when it changes, then out of the picture. The boat stays: it is the one thing left to do.
      waveLeft -= dt;
      if (next !== line) { line = next; wave.textContent = next; wave.hidden = !next; waveLeft = 3; }
      wave.classList.toggle('said', waveLeft <= 0 && run.stage !== 'escape');
      if (phase === 'playing') mark(dt);
      else marker.hidden = true;
    },
    dispose(): void { offs.forEach((off) => off()); note.remove(); },
  };
}
