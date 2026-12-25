import * as THREE from 'three';
import type { GameContext, System } from '../core/types';
import { BOAT } from '../level/boat';
import { createPickups } from './pickups';

export const LEAVE = { time: 13, skipAfter: 1.2, back: 2.4 } as const;
/** How near the boat counts as aboard: walking up the plank, or landing on it. */
const ABOARD = 3.4;

/** The way out: down the channel, then west between the headland and the second slab, under the giant's arm. */
const WAY = new THREE.CatmullRomCurve3([[8.6, -57.3], [3, -73], [-12, -89], [-38, -104], [-74, -122], [-118, -146], [-172, -196], [-215, -270]].map(([x, z]) => new THREE.Vector3(x, 0, z)));
const WAY_LENGTH = WAY.getLength();
/** Where the closing scene ends: high over the bow, looking out past the hand to the giant and the sun. */
const REVEAL = new THREE.Vector3(12, 32, -36), BEYOND = new THREE.Vector3(-49, 35, -114);

/** Supplies, boarding, the closing scene and the records. The waves themselves are stepped with the enemies. */
export function createRunSystem(ctx: GameContext): System {
  const on = ctx.params.room !== 'test' && !ctx.params.shot;
  const pickups = on ? createPickups(ctx) : null;
  const hold = new THREE.Vector3(), look = new THREE.Vector3(), want = new THREE.Vector3(), at = new THREE.Vector3(), ahead = new THREE.Vector3(), boat = { x: BOAT.x, z: BOAT.z, yaw: BOAT.yaw };
  let t = 0, dry = 0, forced = -1, skip = false;
  const smooth = THREE.MathUtils.smoothstep;

  /** Backs off the rocks while turning, then out of the canyon by its western mouth, into the sunset. */
  function sail(time: number): void {
    const b = smooth(time, 0, LEAVE.back + 0.6), s = Math.max(0, time - LEAVE.back);
    const run = Math.min(s < 4 ? 0.9 * s * s : 14.4 + 7.2 * (s - 4), WAY_LENGTH);
    WAY.getPointAt(run / WAY_LENGTH, at);
    WAY.getTangentAt(run / WAY_LENGTH, ahead);
    boat.x = THREE.MathUtils.lerp(BOAT.x, at.x, b);
    boat.z = THREE.MathUtils.lerp(BOAT.z, at.z, b);
    boat.yaw = THREE.MathUtils.lerp(BOAT.yaw, Math.atan2(-ahead.z, ahead.x), b);
    ctx.level.boat?.move(boat);
  }

  function camera(dt: number): void {
    // Follows low in the wake, then rises to show what the last lines speak of: the open hand, the god, and the boat small below them.
    const chase = smooth(t, 0.5, 3), stay = smooth(t, 3.2, 8);
    want.set(boat.x - ahead.x * 12 - ahead.z * 1.6, 3.4 + chase, boat.z - ahead.z * 12 + ahead.x * 1.6).lerp(REVEAL, stay);
    if (t <= dt * 1.5) hold.copy(want);
    else hold.lerp(want, 1 - Math.exp(-2.6 * dt));
    // Never quite still: a slow drift toward the light.
    if (stay >= 1) hold.addScaledVector(ahead, 0.012);
    look.set(boat.x + ahead.x * 6, 2.6, boat.z + ahead.z * 6).lerp(BEYOND, stay);
    const c = ctx.camera;
    c.position.copy(hold);
    c.up.set(0, 1, 0);
    c.lookAt(look);
    const fov = 52 + 6 * stay;
    if (Math.abs(c.fov - fov) > 0.01) { c.fov = fov; c.updateProjectionMatrix(); }
  }

  function board(): void {
    const { run, save } = ctx;
    t = 0;
    skip = false;
    run.stage = 'idle';
    const best = save.data.bestTime;
    ctx.enemies.clear();
    pickups?.clear();
    save.clearRun();
    save.update({ bestTime: best === null ? run.time : Math.min(best, run.time), totalKills: save.data.totalKills + run.kills, completions: save.data.completions + 1 });
    ctx.state.setPhase('extraction');
  }
  /** Guns only: never without a round to fire. */
  function keepArmed(dt: number): void {
    dry = ctx.weapons.list.every((w) => w.magazine + w.reserve === 0) ? dry + dt : 0;
    if (dry > 2) { ctx.weapons.addAmmo(0.25); dry = 0; }
    // An empty gun with nothing left for it: the other one comes up.
    const { list, current } = ctx.weapons, empty = (i: number) => list[i].magazine + list[i].reserve === 0;
    if (empty(current) && !empty(1 - current)) {
      ctx.weapons.current = 1 - current;
      forced = current;
    } else if (forced >= 0 && !empty(forced)) {
      // And goes away again once there is ammunition, unless the player has chosen since.
      if (current !== forced) ctx.weapons.current = forced;
      forced = -1;
    }
  }
  const tap = () => { if (ctx.state.phase === 'extraction' && !ctx.state.paused && t > LEAVE.skipAfter) skip = true; };

  const offs = pickups ? [
    ctx.events.on('wave', (e) => { if (e.status === 'start') pickups.stock(e.index); }),
    ctx.events.on('enemy:hit', (e) => {
      if (!e.killed || ctx.run.roam) return;
      const a = ctx.enemies.targets.find((o) => o.id === e.id);
      if (a) pickups.killed(want.copy(a.chest).setY(a.chest.y - 1.1));
    }),
    ctx.events.on('player:respawn', () => pickups.clear()),
    ctx.events.on('state', (e) => { if (e.phase === 'menu') pickups.clear(); }),
  ] : [];

  return {
    name: 'run',
    init() {
      if (on && ctx.state.phase !== 'menu' && !ctx.params.menu) ctx.beginRun?.();
      window.addEventListener('pointerdown', tap);
      window.addEventListener('keydown', tap);
    },
    fixedUpdate(dt) {
      if (!on || ctx.state.phase !== 'playing' || !ctx.player.alive) return;
      if (!ctx.weapons.blade) keepArmed(dt);
      if (ctx.run.stage !== 'escape') return;
      const p = ctx.player.position, e = ctx.level.extraction.position;
      const c = Math.cos(BOAT.yaw), s = Math.sin(BOAT.yaw), dx = p.x - BOAT.x, dz = p.z - BOAT.z;
      const along = Math.abs(dx * c - dz * s), side = Math.abs(dx * s + dz * c);
      const onBoat = along < 4.6 && side < 2.1 && p.y > 0.2 && p.y < 5.5;
      const byPlank = Math.hypot(p.x - e.x, p.z - e.z) < ABOARD - 1.2 && p.y < e.y + 2.5;
      if (onBoat || byPlank) board();
    },
    update(dt) {
      pickups?.update(dt);
      if (ctx.state.phase === 'extraction') {
        t += dt;
        sail(t);
        camera(dt);
        if (skip || t >= LEAVE.time) ctx.state.setPhase('won');
      } else if (ctx.state.phase === 'won') {
        // The boat sails on behind the results until it is gone in the haze.
        t += dt;
        if (t < 40) sail(t);
        camera(dt);
      }
    },
    dispose() {
      offs.forEach((off) => off());
      window.removeEventListener('pointerdown', tap);
      window.removeEventListener('keydown', tap);
      pickups?.dispose();
    },
  };
}
