import * as THREE from 'three';
import type { Area, GameContext, PatrolRoute, SpawnPoint } from '../core/types';
import { RULES, inView } from './rules';

/** TEMPORARY: groups of enemies as the player moves through the level. Batch 3's waves replace this file. */
export interface DirectorHost {
  readonly aliveCount: number;
  spawn(at: SpawnPoint, options?: { route?: PatrolRoute; alerted?: boolean }): number;
  /** Quietly removes calm, unseen enemies far from the player. Returns how many. */
  retireFar(distance: number, wanted: number): number;
}

export const DIRECTOR = { minDistance: 15, quiet: 12, settle: 1, repeat: 30 } as const;

export function createTempDirector(ctx: GameContext, host: DirectorHost, random: () => number) {
  const eye = new THREE.Vector3(), probe = new THREE.Vector3();
  let group: Area | null = null, area: Area | null = null, since = 0, cleared = -1, clock = 0, nextLook = 0;
  const spawnedAt = new Map<Area, number>();

  function areaOf(p: THREE.Vector3): Area {
    const level = ctx.level;
    // In the air height says nothing about where they are: go by what is underneath.
    const tall = ctx.player.grounded === false ? 0 : 9;
    let best: Area = level.playerSpawn.area, d = Infinity;
    for (const list of [level.coverPoints, level.enemySpawns, level.checkpoints, level.pickupPoints]) {
      for (const q of list) {
        const e = (q.position.x - p.x) ** 2 + (q.position.z - p.z) ** 2 + (q.position.y - p.y) ** 2 * tall;
        if (e < d) { d = e; best = q.area; }
      }
    }
    return best;
  }

  /** Could the player see a body standing here right now? */
  function exposed(p: THREE.Vector3): { los: boolean; seen: boolean } {
    const player = ctx.player;
    eye.copy(player.position).y += 1.65;
    let los = false, seen = false;
    for (const h of [0.4, 1.1, 1.7]) {
      probe.copy(p).y += h;
      if (!ctx.collision.lineOfSight(eye, probe)) continue;
      los = true;
      seen ||= inView(player.eye, player.yaw, player.pitch, ctx.camera.fov, ctx.camera.aspect, probe, 1.1);
    }
    return { los, seen };
  }

  function bring(where: Area): boolean {
    const level = ctx.level, player = ctx.player.position;
    const own = level.enemySpawns.filter((s) => s.area === where);
    if (!own.length) return false;
    const want = 3 + Math.floor(random() * 2);
    let room = RULES.maxActive - host.aliveCount;
    if (room < want) room += host.retireFar(24, want - room);
    if (room <= 0) return false;
    const centre = own.reduce((c, s) => c.add(s.position), new THREE.Vector3()).divideScalar(own.length);
    const routes = level.patrolRoutes.filter((r) => r.area === where);
    // The area's own spawns first, then its patrol points, then neighbours.
    const pool: Array<{ at: SpawnPoint; rank: number }> = [];
    const offer = (at: SpawnPoint, base: number) => {
      if (at.position.distanceTo(player) < DIRECTOR.minDistance) return;
      const v = exposed(at.position);
      if (!v.seen) pool.push({ at, rank: base + (v.los ? 1 : 0) + random() * 0.5 });
    };
    for (const s of own) offer(s, 0);
    for (const r of routes) for (const position of r.points) offer({ position, yaw: 0, area: where }, 2);
    for (const s of level.enemySpawns) if (s.area !== where && s.position.distanceTo(centre) < 24) offer(s, 4);
    pool.sort((a, b) => a.rank - b.rank);
    const taken: THREE.Vector3[] = [];
    for (const { at } of pool) {
      if (taken.length >= Math.min(want, room)) break;
      if (taken.some((p) => p.distanceTo(at.position) < 2.5)) continue;
      if (host.spawn(at, { route: routes.length ? routes[taken.length % routes.length] : undefined }) < 0) break;
      taken.push(at.position);
    }
    return taken.length > 0;
  }

  return {
    areaOf,
    reset(): void {
      group = area = null;
      since = nextLook = 0;
      cleared = -1;
      clock = 0;
      spawnedAt.clear();
    },
    step(dt: number): void {
      clock += dt;
      if (host.aliveCount > 0) cleared = -1;
      else if (cleared < 0) cleared = clock;
      if (clock < nextLook) return;
      nextLook = clock + 0.5;
      const now = areaOf(ctx.player.position);
      if (now !== area) { area = now; since = clock; }
      if (clock - since < DIRECTOR.settle) return;
      const moved = now !== group && !(host.aliveCount > 0 && clock - (spawnedAt.get(now) ?? -999) < DIRECTOR.repeat);
      const quiet = group !== null && cleared >= 0 && clock - cleared >= DIRECTOR.quiet;
      if ((moved || quiet) && bring(now)) {
        group = now;
        spawnedAt.set(now, clock);
        cleared = -1;
      }
    },
  };
}
