import * as THREE from 'three';
import type { GameContext, System } from '../core/types';
import { BOAT } from '../level/boat';
import { createPickups } from './pickups';

export const LEAVE = { time: 13, skipAfter: 1.2, back: 2.4 } as const;
/** How near the boat counts as aboard: walking up the plank, or landing on it. */
const ABOARD = 3.4;

/** Supplies, boarding, the closing scene and the records. The waves themselves are stepped with the enemies. */
export function createRunSystem(ctx: GameContext): System {
  const on = ctx.params.room !== 'test' && !ctx.params.shot;
  const pickups = on ? createPickups(ctx) : null;
  const hold = new THREE.Vector3(), look = new THREE.Vector3(), want = new THREE.Vector3(), boat = { x: BOAT.x, z: BOAT.z, yaw: BOAT.yaw };
  let t = 0, dry = 0, forced = -1, skip = false;
  const smooth = THREE.MathUtils.smoothstep;

  /** Backs off the rocks while turning, then out down the middle of the channel. */
  function sail(time: number): void {
    const b = smooth(time, 0, LEAVE.back + 0.6), s = Math.max(0, time - LEAVE.back);
    const run = s < 4 ? 1.3 * s * s : 20.8 + 10.4 * (s - 4);
    const bend = smooth(run, 0, 34);
    boat.x = BOAT.x - 5 * b - 9 * bend;
    boat.z = BOAT.z + 1.2 * b - run;
    boat.yaw = THREE.MathUtils.lerp(BOAT.yaw, Math.PI / 2 + 0.3 * smooth(run, 0, 10) * (1 - smooth(run, 18, 36)), b);
    ctx.level.boat?.move(boat);
  }

  function camera(dt: number): void {
    // Follows low over the water, then lets the boat go on alone toward the light.
    const chase = smooth(t, 0.5, 3.5), stay = smooth(t, 6.5, 12);
    want.set(boat.x + 3.2 - 2.4 * chase, 3.4 + 1.2 * chase + 5 * stay, Math.min(boat.z + 11 + 9 * stay, -44));
    if (t <= dt * 1.5) hold.copy(want);
    else hold.lerp(want, 1 - Math.exp(-(2.6 - 1.7 * stay) * dt));
    look.set(boat.x - 1.5 * chase, 2.6 + 3.5 * stay, boat.z - 6 - 16 * stay);
    const c = ctx.camera;
    c.position.copy(hold);
    c.up.set(0, 1, 0);
    c.lookAt(look);
    const fov = 52;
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
  const tap = () => { if (ctx.state.phase === 'extraction' && !ctx.state.paused && t > LEAVE.skipAfter) skip = true; };

  const offs = pickups ? [
    ctx.events.on('wave', (e) => { if (e.status === 'start') pickups.stock(e.index); }),
    ctx.events.on('enemy:hit', (e) => {
      if (!e.killed) return;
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
      // Never left without a round to fire.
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
