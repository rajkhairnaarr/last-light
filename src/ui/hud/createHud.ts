import type { GameContext, WeaponsApi } from '../../core/types';
import { createRunHud } from './runHud';
import './hud.css';

const ARCS = 4;
const HIT_TIME = 0.16;
const KILL_TIME = 0.35;
const HURT_TIME = 1.1;
const WARN_TIME = 1.2;

interface Arc { el: SVGSVGElement; x: number; z: number; left: number; life: number; angle: number; opacity: number }

/** Screen bearing of a world point, radians clockwise from straight ahead. */
export function bearing(yaw: number, dx: number, dz: number): number {
  const ahead = -Math.sin(yaw) * dx - Math.cos(yaw) * dz;
  const right = Math.cos(yaw) * dx - Math.sin(yaw) * dz;
  return Math.atan2(right, ahead);
}

/** Crosshair, ammo (guns only), health, hit marker and direction arcs, in plain DOM over the canvas. */
export function createHud(ctx: GameContext, weapons: WeaponsApi) {
  const root = document.createElement('div');
  root.className = weapons.blade ? 'hud blade' : 'hud';
  root.hidden = true;
  root.setAttribute('aria-hidden', 'true');
  root.innerHTML = `
    <div class="hud-centre">
      <div class="hud-cross"><i></i><i></i><i></i><i></i><b></b></div>
      <svg class="hud-hit" viewBox="-20 -20 40 40">
        <path d="M-12-12L-6-6M12-12L6-6M-12 12L-6 6M12 12L6 6"/>
        <path class="head" d="M0-17L4-13L0-9L-4-13Z"/>
      </svg>
    </div>
    <div class="hud-status">
      <div class="hud-health" hidden><i></i></div>
    </div>
    <div class="hud-gun">
      <div class="hud-ammo"><span class="hud-name"></span><span class="hud-mag"></span><span class="hud-reserve"></span></div>
      <div class="hud-reload idle"><i></i></div>
    </div>`;
  const q = <T extends Element>(s: string) => root.querySelector(s) as unknown as T;
  const centre = q<HTMLElement>('.hud-centre');
  const cross = q<HTMLElement>('.hud-cross');
  const hit = q<SVGSVGElement>('.hud-hit');
  const health = q<HTMLElement>('.hud-health');
  const healthFill = health.firstElementChild as HTMLElement;
  const reload = q<HTMLElement>('.hud-reload');
  const reloadFill = reload.firstElementChild as HTMLElement;
  const ammo = q<HTMLElement>('.hud-ammo');
  const mag = q<HTMLElement>('.hud-mag');
  const reserve = q<HTMLElement>('.hud-reserve');
  const name = q<HTMLElement>('.hud-name');
  const corner = q<HTMLElement>('.hud-gun');
  // A sword holds no rounds.
  const blade = !!weapons.blade;
  if (blade) corner.remove();
  /** The pause button may have grown or moved: keep the ammo to the left of it. */
  let stale = true;
  const moved = () => { stale = true; };
  window.addEventListener('resize', moved);

  function clearOfPause(): void {
    stale = false;
    corner.style.right = '';
    const pause = ctx.ui.querySelector('.ctl-pause')?.getBoundingClientRect();
    if (!pause || pause.width === 0 || pause.left < window.innerWidth / 2 || pause.top > 60) return;
    const needed = window.innerWidth - pause.left + 10;
    if (needed > window.innerWidth - corner.getBoundingClientRect().right) corner.style.right = `${Math.ceil(needed)}px`;
  }

  function arcs(kind: 'hurt' | 'warn'): Arc[] {
    return Array.from({ length: ARCS }, () => {
      const el = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      el.setAttribute('class', `hud-arc ${kind}`);
      el.setAttribute('viewBox', '-110 -110 220 220');
      // 50 degrees of a circle, centred on straight ahead.
      const r = kind === 'hurt' ? 88 : 102;
      el.innerHTML = `<path d="M${-r * 0.4226} ${-r * 0.9063}A${r} ${r} 0 0 1 ${r * 0.4226} ${-r * 0.9063}"/>`;
      centre.appendChild(el);
      return { el, x: 0, z: 0, left: 0, life: 1, angle: 999, opacity: 0 };
    });
  }
  const hurts = arcs('hurt');
  const warns = arcs('warn');
  ctx.ui.appendChild(root);
  const runHud = ctx.run ? createRunHud(ctx, root) : null;

  /** The arc already pointing that way, or the most faded one. */
  function point(pool: Arc[], x: number, z: number, life: number): void {
    let best = pool[0];
    for (const a of pool) {
      if (a.left > 0 && Math.hypot(a.x - x, a.z - z) < 2) { best = a; break; }
      if (a.left < best.left) best = a;
    }
    best.x = x;
    best.z = z;
    best.left = best.life = life;
  }

  let hitLeft = 0;
  let gap = -1;
  let fade = -1;
  let shownMag = -1;
  let shownReserve = -1;
  let shownWeapon = -1;
  let shownHealth = -1;
  let healthLeft = 0;
  let shownReload = -1;

  function refresh(): void {
    const playing = (ctx.state.phase === 'playing' || ctx.state.phase === 'dead') && !ctx.state.paused;
    root.hidden = !playing;
    cross.hidden = ctx.state.phase !== 'playing';
  }

  function clear(): void {
    hitLeft = 0;
    hit.classList.remove('on');
    for (const pool of [hurts, warns]) {
      for (const a of pool) {
        a.left = 0;
        a.opacity = 0;
        a.el.style.opacity = '0';
      }
    }
  }

  const offs = [
    ctx.settings.onChange(moved),
    () => window.removeEventListener('resize', moved),
    ctx.events.on('state', (e) => {
      refresh();
      if (e.paused || e.phase !== 'playing') clear();
    }),
    ctx.events.on('enemy:hit', (e) => {
      // A kill is not painted over by a later body hit of the same burst.
      if (hitLeft > HIT_TIME && !e.killed) return;
      hitLeft = e.killed ? KILL_TIME : HIT_TIME;
      hit.classList.toggle('kill', e.killed);
      hit.classList.toggle('headshot', e.headshot);
      hit.classList.add('on');
    }),
    ctx.events.on('player:damage', (e) => point(hurts, e.from.x, e.from.z, HURT_TIME)),
    // In free roam nothing can hurt: no warning either.
    ctx.events.on('enemy:warn', (e) => ctx.run?.roam || point(warns, e.position.x, e.position.z, WARN_TIME)),
  ];

  function updateArcs(pool: Arc[], dt: number, offScreenOnly: number): void {
    const player = ctx.player;
    for (const a of pool) {
      if (a.left <= 0 && a.opacity === 0) continue;
      a.left = Math.max(0, a.left - dt);
      const angle = bearing(player.yaw, a.x - player.position.x, a.z - player.position.z);
      let opacity = Math.round(Math.min(1, (a.left / a.life) * 2) * 20) / 20;
      if (Math.abs(angle) < offScreenOnly) opacity = 0;
      const degrees = Math.round((angle * 180) / Math.PI);
      if (degrees !== a.angle) {
        a.angle = degrees;
        a.el.style.rotate = `${degrees}deg`;
      }
      if (opacity !== a.opacity) {
        a.opacity = opacity;
        a.el.style.opacity = String(opacity);
      }
    }
  }

  function updateAmmo(): void {
    const index = weapons.current;
    const weapon = weapons.list[index];
    if (index !== shownWeapon) {
      shownWeapon = index;
      name.textContent = weapon.name;
      shownMag = -1;
    }
    if (weapon.magazine !== shownMag) {
      shownMag = weapon.magazine;
      mag.textContent = String(shownMag);
      ammo.classList.toggle('low', shownMag <= weapon.magazineSize * 0.25);
    }
    if (weapon.reserve !== shownReserve) {
      shownReserve = weapon.reserve;
      reserve.textContent = `/ ${shownReserve}`;
    }
    const progress = weapons.reloading ? Math.round(weapons.reloadProgress * 45) / 45 : -1;
    if (progress !== shownReload) {
      shownReload = progress;
      reload.classList.toggle('idle', progress < 0);
      reloadFill.style.scale = `${Math.max(0, progress)} 1`;
    }
  }

  function update(dt: number): void {
    const player = ctx.player;
    runHud?.update(dt);
    const camera = ctx.camera;
    if (stale && !blade && !root.hidden) clearOfPause();

    const half = Math.tan((camera.fov * Math.PI) / 360);
    const pixels = Math.round((Math.tan(weapons.spread) / half) * (window.innerHeight / 2)) + 3;
    if (pixels !== gap) {
      gap = pixels;
      cross.style.setProperty('--hud-gap', `${pixels}px`);
    }
    const opacity = player.sprinting ? 0 : Math.round((1 - player.aim) * 10) / 10;
    if (opacity !== fade) {
      fade = opacity;
      cross.style.opacity = String(opacity);
    }

    if (hitLeft > 0 && (hitLeft -= dt) <= 0) hit.classList.remove('on');

    if (!blade) updateAmmo();
    const hp = Math.ceil(player.health);
    // Seen when it changes, then out of the way. Low, it stays.
    healthLeft -= dt;
    if (hp !== shownHealth) {
      healthLeft = 2.5;
      shownHealth = hp;
      health.hidden = hp >= player.maxHealth;
      health.classList.toggle('low', hp <= 35);
      healthFill.style.scale = `${hp / player.maxHealth} 1`;
    }
    health.classList.toggle('said', healthLeft <= 0 && hp > 35);

    updateArcs(hurts, dt, 0);
    // A warning is for what cannot be seen.
    updateArcs(warns, dt, Math.atan(half * camera.aspect));
  }

  return {
    update,
    clear,
    dispose(): void {
      for (const off of offs) off();
      runHud?.dispose();
      root.remove();
    },
  };
}
