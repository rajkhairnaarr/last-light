import * as THREE from 'three';
import type { Area, GameContext } from '../core/types';
import { HEAVY_HEALTH } from './waveData';
import { type WaveHost, createSpawnSearch } from './waves';

export const ROAM = {
  /** How many wander at once, and every n-th one is armoured. */
  active: 4, heavyEvery: 5, health: 100,
  /** Seconds until a destroyed one is replaced. */
  replaceMin: 4, replaceMax: 8,
  /** Seconds after the player's last shot until they lose interest. */
  calm: 12,
  areas: ['foredeck', 'bridge', 'dock', 'shore'] as readonly Area[],
} as const;

/** Free roam: a few robots on patrol and nothing to do about them. No waves, no messages, nothing saved. */
export function createRoam(ctx: GameContext, host: WaveHost, random: () => number) {
  const run = ctx.run;
  const spots = createSpawnSearch(ctx, random);
  /** When the next ones are due, soonest first. */
  const due: number[] = [];
  let clock = 0, sent = 0;

  const centres = () => ROAM.areas.map((area) => {
    const own = ctx.level.enemySpawns.filter((s) => s.area === area), at = new THREE.Vector3();
    for (const s of own) at.addScaledVector(s.position, 1 / own.length);
    return { area, at };
  });

  /** Areas by how few stand in them now. */
  function emptiest(): Area[] {
    const list = centres().map((c) => ({ ...c, count: random() * 0.5 }));
    for (const t of ctx.enemies.targets) {
      if (!t.alive) continue;
      let near = list[0];
      for (const c of list) if (c.at.distanceToSquared(t.chest) < near.at.distanceToSquared(t.chest)) near = c;
      near.count++;
    }
    return list.sort((a, b) => a.count - b.count).map((c) => c.area);
  }

  function bring(): boolean {
    // The first four are there from the start, one to an area. A replacement is never seen arriving.
    const first = sent < ROAM.active;
    for (const area of first ? [ROAM.areas[sent]] : emptiest()) {
      const spot = spots.place(area, clock, first);
      if (!spot) continue;
      const heavy = sent % ROAM.heavyEvery === ROAM.heavyEvery - 1;
      const id = host.spawn(spot.at, {
        route: spot.routes.length ? spot.routes[sent % spot.routes.length] : undefined,
        heavy, health: heavy ? HEAVY_HEALTH : ROAM.health,
      });
      if (id < 0) return false;
      spots.used(spot.at.position, clock);
      sent++;
      return true;
    }
    return false;
  }

  return {
    start(): void {
      run.stage = 'roam';
      run.kills = run.deaths = run.time = run.left = 0;
      run.title = run.line = '';
      clock = sent = 0;
      spots.reset();
      due.length = 0;
      for (let i = 0; i < ROAM.active; i++) due.push(0);
      host.tune(1, 2, 1);
    },
    killed(): void {
      due.push(clock + ROAM.replaceMin + random() * (ROAM.replaceMax - ROAM.replaceMin));
      due.sort((a, b) => a - b);
    },
    step(dt: number): void {
      if (run.stage !== 'roam') return;
      clock += dt;
      // The reserve is always full. Magazines still run out and reload.
      ctx.weapons?.addAmmo(1);
      if (!due.length || due[0] > clock || host.aliveCount >= ROAM.active) return;
      if (bring()) due.shift();
      else {
        due[0] = clock + 0.5;
        due.sort((a, b) => a - b);
      }
    },
  };
}
