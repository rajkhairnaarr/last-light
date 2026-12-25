import * as THREE from 'three';
import { beforeAll, describe, expect, it } from 'vitest';
import { createEventBus } from '../../src/core/EventBus';
import { DEFAULT_LOOK } from '../../src/core/look';
import type { GameContext, LevelData, RayHit, TargetHit } from '../../src/core/types';
import { createRayHit } from '../../src/enemies/agent';
import { scoreCover } from '../../src/enemies/cover';
import { Bodies, createBodyPoints, createBodyPose } from '../../src/enemies/body';
import type { Path } from '../../src/enemies/nav';
import { SEARCH_BUDGET } from '../../src/enemies/search';
import { startFlank } from '../../src/enemies/brain';
import { createEnemies } from '../../src/enemies/createEnemies';
import { goTo, moveAgent, reachable, stepFeet, vantage } from '../../src/enemies/move';
import { Nav, createPath } from '../../src/enemies/nav';
import { WAVES } from '../../src/game/waveData';
import { RULES, Tokens, hitChance, inView } from '../../src/enemies/rules';
import { Colliders } from '../../src/level/geo';
import { createLevel } from '../../src/level/createLevel';
import { createCollisionWorld } from '../../src/physics/createCollisionWorld';

const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
/** Same seed, same fight. */
const seeded = (seed = 7) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

/** A 30 x 30 m floor at y = 1 with whatever `build` adds to it. */
function room(build: (c: Colliders) => void = () => {}, extra: Partial<LevelData> = {}): LevelData {
  const col = new Colliders();
  col.span(-15, 0.5, -15, 15, 1, 15, 'concrete');
  build(col);
  const at = (x: number, z: number) => ({ position: V(x, 1, z), yaw: 0, area: 'dock' as const });
  return {
    root: new THREE.Group(), colliders: col.list, playerSpawn: at(0, 10), checkpoints: [], enemySpawns: [at(-12, -12), at(12, -12), at(0, -12)],
    coverPoints: [], patrolRoutes: [], pickupPoints: [], extraction: { position: V(12, 1, 12), radius: 2 }, heroViews: [], ...extra,
  };
}

function game(level: LevelData, seed = 7) {
  const events = createEventBus();
  const collision = createCollisionWorld();
  collision.build(level.colliders);
  const player = {
    position: level.playerSpawn.position.clone(), velocity: V(0, 0, 0), eye: V(0, 0, 0), yaw: level.playerSpawn.yaw, pitch: 0,
    crouching: false, alive: true, aim: 0, recoil: new THREE.Vector2(), hurts: [] as number[],
    hurt(amount: number) { this.hurts.push(amount); },
  };
  player.eye.copy(player.position).y += 1.65;
  const camera = new THREE.PerspectiveCamera(70, 2.16);
  const ctx = {
    level, collision, events, player, camera, look: DEFAULT_LOOK, params: { room: 'test', shot: null },
    state: { phase: 'playing' }, scene: new THREE.Scene(),
  } as unknown as GameContext;
  const enemies = createEnemies(ctx, seeded(seed));
  // As the game does from the menu on.
  enemies.world.nav.build();
  let time = 0;
  const log: Array<{ type: 'fire' | 'warn'; t: number; id?: number; onScreen?: boolean }> = [];
  events.on('weapon:fire', (e) => {
    if (!e.byPlayer) log.push({ type: 'fire', t: time, onScreen: inView(player.eye, player.yaw, player.pitch, 70, 2.16, e.origin, 1) });
  });
  events.on('enemy:warn', (e) => log.push({ type: 'warn', t: time, id: e.id }));
  const run = (seconds: number, each?: (t: number) => void) => {
    for (let i = 0; i < seconds * 60; i++) {
      time += 1 / 60;
      player.eye.copy(player.position).y += player.crouching ? 1 : 1.65;
      enemies.system.fixedUpdate!(1 / 60);
      each?.(time);
    }
  };
  return { ctx, enemies, api: enemies.api, world: enemies.world, events, player, collision, run, log };
}

const spawnAt = (g: ReturnType<typeof game>, x: number, z: number, yaw = Math.PI, alerted = true) =>
  g.api.spawn({ position: V(x, 1, z), yaw, area: 'dock' }, { alerted });

/** Distance from p to the nearest collider along eight flat directions. */
function clearance(collision: ReturnType<typeof createCollisionWorld>, p: THREE.Vector3, hit: RayHit): number {
  let d = 9;
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    if (collision.raycast(p, V(Math.cos(a), 0, Math.sin(a)), 9, hit)) d = Math.min(d, hit.distance);
  }
  return d;
}

/** Follows the waypoints and returns the worst clearance at waist height. */
function walkPath(collision: ReturnType<typeof createCollisionWorld>, nav: Nav, from: THREE.Vector3, pts: Float32Array, n: number): number {
  const a = from.clone(), b = V(0, 0, 0), p = V(0, 0, 0), hit = createRayHit();
  let worst = 9, ground = from.y;
  for (let i = 0; i < n; i++) {
    b.fromArray(pts, i * 3);
    const steps = Math.ceil(a.distanceTo(b) / 0.15);
    for (let s = 0; s <= steps; s++) {
      p.lerpVectors(a, b, s / steps);
      ground = nav.height(p.x, ground, p.z);
      p.y = ground + 1;
      worst = Math.min(worst, clearance(collision, p, hit));
    }
    a.copy(b);
  }
  return worst;
}

describe('enemy navigation', () => {
  // A wall across the room with one 1.6 m gap, and a sealed box.
  const level = room((c) => {
    c.span(-15, 1, -0.1, 4, 4, 0.1, 'metal');
    c.span(5.6, 1, -0.1, 15, 4, 0.1, 'metal');
    c.wall([[-9, 5], [-5, 5], [-5, 9], [-9, 9], [-9, 5]], 1, 3, 'metal', true, 0.06);
  });
  const nav = new Nav(level);
  const collision = createCollisionWorld();
  beforeAll(() => { nav.build(); collision.build(level.colliders.map((c) => ({ ...c, playerOnly: false }))); });

  it('goes through the gap, never through the wall', () => {
    const path = createPath();
    expect(nav.find(V(-8, 1, 8 - 12), V(-8, 1, 12), path)).toBe(true);
    expect(walkPath(collision, nav, V(-8, 1, -4), path.pts, path.n)).toBeGreaterThan(0.25);
    let through = false;
    for (let i = 0; i < path.n; i++) through ||= Math.abs(path.pts[i * 3 + 2]) < 2 && path.pts[i * 3] > 3.5 && path.pts[i * 3] < 6;
    expect(through).toBe(true);
  });

  it('has no nodes inside a fenced box, even behind player-only rails', () => {
    expect(nav.at(-7, 1, 7)).toBe(-1);
    expect(nav.at(-12, 1, 7)).toBeGreaterThanOrEqual(0);
    expect(nav.walkable(-12, 1, 7, -7, 1, 7)).toBe(false);
  });
});

describe('enemy navigation on the real level', () => {
  let level: LevelData, nav: Nav, ms = 0;
  const all = createCollisionWorld();
  beforeAll(() => {
    const ctx = { look: { ...DEFAULT_LOOK }, scene: new THREE.Scene(), quality: { tier: 'medium' } } as unknown as GameContext;
    level = createLevel(ctx);
    nav = new Nav(level);
    const t = performance.now();
    while (!nav.build(4));
    ms = performance.now() - t;
    all.build(level.colliders.filter((c) => c.surface !== 'water').map((c) => ({ ...c, playerOnly: false })));
  }, 60000);

  it('reaches every spawn, cover and patrol point', () => {
    console.log(`nav: ${nav.nodeCount} nodes in ${ms.toFixed(0)} ms of slices`);
    const path = createPath(), bad: string[] = [];
    const points = [...level.enemySpawns, ...level.coverPoints].map((s) => s.position).concat(level.patrolRoutes.flatMap((r) => r.points));
    for (const p of points) {
      const n = nav.nearest(p);
      if (n < 0 || Math.hypot(nav.nodeX(n) - p.x, nav.nodeZ(n) - p.z) > 0.8 || !nav.find(level.playerSpawn.position, p, path)) bad.push(p.toArray().map((v) => v.toFixed(1)).join(','));
    }
    expect(bad).toEqual([]);
  });

  it('never leads through a wall, a prop or into the sea', () => {
    const path = createPath(), random = seeded(3), hit = createRayHit(), down = V(0, -1, 0), p = V(0, 0, 0);
    const points = [...level.enemySpawns, ...level.coverPoints].map((s) => s.position);
    let worst = 9, wet = 0;
    for (let k = 0; k < 120; k++) {
      const a = points[Math.floor(random() * points.length)], b = points[Math.floor(random() * points.length)];
      const from = V(nav.nodeX(nav.nearest(a)), nav.nodeY(nav.nearest(a)), nav.nodeZ(nav.nearest(a)));
      expect(nav.find(from, b, path)).toBe(true);
      worst = Math.min(worst, walkPath(all, nav, from, path.pts, path.n));
      const q = from.clone();
      for (let i = 0; i < path.n; i++) {
        const r = V(0, 0, 0).fromArray(path.pts, i * 3);
        for (let s = 0; s <= 10; s++) {
          p.lerpVectors(q, r, s / 10);
          p.y = Math.max(q.y, r.y) + 1.2;
          if (!all.raycast(p, down, 8, hit) || hit.point.y < 0.05) wet++;
        }
        q.copy(r);
      }
    }
    expect(wet).toBe(0);
    expect(worst).toBeGreaterThan(0.12);
  }, 60000);

  it('brings groups only out of sight and 15 m away, and keeps them moving and on the graph', () => {
    const g = game(level, 11);
    (g.ctx.params as { room: string }).room = 'level';
    g.world.nav.build();
    g.enemies.waves.fresh();
    const spots: Record<string, [number, number, number]> = { foredeck: [5.2, 3.2, -4], dock: [17.5, 1.6, 7], shore: [24, 1.7, -10], bridge: [5.4, 3.2, 4] };
    const seen = new Set<number>(), near: number[] = [], still = new Map<number, number>();
    let most = 0, stuck = 0, off = 0;
    for (const [, at] of Object.entries(spots)) {
      g.player.position.fromArray(at);
      g.player.yaw = 0.3;
      g.run(45, () => {
        most = Math.max(most, g.api.aliveCount);
        for (const a of g.world.agents) {
          if (!a.alive) continue;
          const p = a.pose.position;
          if (!seen.has(a.id)) { seen.add(a.id); near.push(p.distanceTo(g.player.position)); }
          if (g.world.nav.at(p.x, p.y, p.z) < 0) off++;
          // Stuck: wants to walk and goes nowhere.
          const n = a.moving && a.pose.stagger === 0 && a.velocity.length() < 0.15 ? (still.get(a.id) ?? 0) + 1 : 0;
          still.set(a.id, n);
          if (n > 120) stuck++;
        }
      });
      // Clear the floor, then the next area.
      for (const a of g.world.agents) if (a.alive) g.api.damage(a.id, 500, false, a.points.chest, V(1, 0, 0));
      // Newcomers in this second are measured from where the player stands now, not from the next place.
      g.run(1, () => { for (const a of g.world.agents) if (a.alive && !seen.has(a.id)) { seen.add(a.id); near.push(a.pose.position.distanceTo(g.player.position)); } });
    }
    expect(seen.size).toBeGreaterThanOrEqual(9);
    expect(Math.min(...near)).toBeGreaterThanOrEqual(15);
    expect(most).toBeLessThanOrEqual(RULES.maxActive);
    expect(off).toBe(0);
    expect(stuck).toBe(0);
    expect(g.player.hurts.every((h) => h >= RULES.damageMin && h <= Math.round(RULES.damageMax * (0.75 + 0.25 * Math.max(...WAVES.map((w) => w.danger)))))).toBe(true);
  }, 120000);
});

describe('cover choice', () => {
  const point = (x: number, z: number, fz: number) => ({ position: V(x, 1, z), facing: V(0, 0, fz), crouch: true, area: 'dock' as const });
  const self = V(0, 1, -5), threat = V(0, 1, 10);

  it('wants to be protected, near, free and really hidden', () => {
    const good = scoreCover(point(0, -3, 1), self, threat, false, () => true);
    expect(scoreCover(point(0, -3, -1), self, threat, false, () => true)).toBe(-Infinity);
    expect(scoreCover(point(0, -3, 1), self, threat, true, () => true)).toBe(-Infinity);
    expect(scoreCover(point(0, 8, 1), self, threat, false, () => true)).toBe(-Infinity);
    expect(good).toBeGreaterThan(scoreCover(point(12, -6, 1), self, threat, false, () => true));
    expect(good).toBeGreaterThan(scoreCover(point(0, -3, 1), self, threat, false, () => false));
  });

  it('two enemies never claim the same point, and crouch cover is used crouched', () => {
    const level = room((c) => { for (const x of [-6, 0, 6]) c.box(x, 1, -2, 2, 1.1, 0.6, 'wood'); },
      { coverPoints: [point(-6, -2.8, 1), point(0, -2.8, 1), point(6, -2.8, 1)] });
    const g = game(level);
    for (const x of [-7, 0, 7]) spawnAt(g, x, -12);
    let crouched = 0, clash = 0;
    g.run(12, () => {
      const c = g.world.agents.filter((a) => a.alive && a.cover >= 0).map((a) => a.cover);
      if (new Set(c).size !== c.length) clash++;
      if (g.world.agents.some((a) => a.alive && a.crouchCover && a.pose.crouch > 0.9)) crouched++;
    });
    expect(clash).toBe(0);
    expect(crouched).toBeGreaterThan(30);
  });
});

describe('fair shooting', () => {
  it('hands out at most two attack tokens', () => {
    const t = new Tokens(2);
    expect([t.acquire(1), t.acquire(2), t.acquire(3), t.acquire(1), t.count]).toEqual([true, true, false, true, 2]);
    t.release(1);
    expect(t.acquire(3)).toBe(true);
  });

  it('is kinder far away, to a runner, at first sight and while the player looks elsewhere', () => {
    const base = hitChance(10, 0, 5, false);
    for (const worse of [hitChance(30, 0, 5, false), hitChance(10, 6, 5, false), hitChance(10, 0, 0, false), hitChance(10, 0, 5, true)]) expect(worse).toBeLessThan(base);
  });

  it('five enemies: two shoot at once, after a reaction time, first burst wide, in damage range', () => {
    const g = game(room());
    for (let i = 0; i < 5; i++) spawnAt(g, -8 + i * 4, -8);
    let most = 0, firstSight = -1, firstHurt = -1, firstShot = -1;
    g.run(20, (t) => {
      most = Math.max(most, g.world.agents.filter((a) => a.burst > 0).length, g.world.shooters.count);
      if (firstSight < 0 && g.world.agents.some((a) => a.visible)) firstSight = t;
      if (firstShot < 0 && g.log.some((e) => e.type === 'fire')) firstShot = t;
      if (firstHurt < 0 && g.player.hurts.length) firstHurt = t;
    });
    expect(most).toBe(2);
    expect(firstShot - firstSight).toBeGreaterThanOrEqual(RULES.reactionMin - 0.02);
    // Three rounds at least are wide before anything can hit.
    expect(firstHurt - firstShot).toBeGreaterThan(3 * RULES.shotGap);
    expect(g.player.hurts.length).toBeGreaterThan(0);
    expect(g.player.hurts.every((h) => h >= 6 && h <= 9)).toBe(true);
  });

  it('warns at least 0.7 s before firing from off-screen', () => {
    const g = game(room());
    g.player.yaw = Math.PI; // back turned
    for (let i = 0; i < 3; i++) spawnAt(g, -4 + i * 4, -6);
    g.run(20, () => { g.player.yaw = Math.PI; });
    const shots = g.log.filter((e) => e.type === 'fire'), warns = g.log.filter((e) => e.type === 'warn');
    expect(shots.length).toBeGreaterThan(5);
    expect(warns.length).toBeGreaterThan(0);
    for (const s of shots) {
      expect(s.onScreen).toBe(false);
      expect(warns.some((w) => s.t - w.t >= 0.7 && s.t - w.t <= 6)).toBe(true);
    }
  });

  it('cannot see or hurt through a wall, and keeps no knowledge of a hidden player', () => {
    const level = room((c) => c.span(-15, 1, -0.2, 15, 4, 0.2, 'metal'));
    const g = game(level);
    spawnAt(g, 0, -6, Math.PI, false);
    g.run(5);
    expect(g.world.agents[0].known).toBe(false);
    // Even forced to shoot at what it cannot see.
    const a = g.world.agents[0];
    g.run(8, () => { a.visible = true; a.meter = 1; a.burst = 4; a.missing = false; a.pose.aim = 1; });
    expect(g.player.hurts).toEqual([]);
  });

  it('hears a shot and goes to where it came from, roughly', () => {
    const level = room((c) => c.span(-15, 1, -0.2, 10, 4, 0.2, 'metal'));
    const g = game(level);
    spawnAt(g, -8, -6, 0, false);
    g.run(1);
    g.events.emit('weapon:fire', { weapon: 'rifle', origin: V(-8, 2.6, 8), dir: V(0, 0, -1), end: V(-8, 2.6, 0), byPlayer: true });
    const a = g.world.agents[0];
    expect(a.lastKnown.distanceTo(V(-8, 2.6, 8))).toBeLessThan(4);
    g.run(1);
    expect(a.state).not.toBe('patrol');
  });
});

describe('targets', () => {
  const hit: TargetHit = { id: 0, distance: 0, point: V(0, 0, 0), normal: V(0, 0, 0), headshot: false };

  it('finds head, chest and legs, and nothing beside them', () => {
    const g = game(room());
    const id = spawnAt(g, 0, 0, Math.PI, false);
    g.run(0.5);
    const v = g.api.targets.find((t) => t.alive)!;
    const from = V(0, 2.4, 8), shoot = (p: THREE.Vector3) => g.api.raycast(from, p.clone().sub(from).normalize(), 50, hit);
    expect(shoot(v.head)).toBe(true);
    expect([hit.id, hit.headshot]).toEqual([id, true]);
    expect(shoot(v.chest)).toBe(true);
    expect(hit.headshot).toBe(false);
    expect(hit.normal.z).toBeGreaterThan(0);
    expect(shoot(g.world.agents[0].pose.position.clone().add(V(0, 0.4, 0)))).toBe(true);
    expect(shoot(v.chest.clone().add(V(1, 0, 0)))).toBe(false);
    expect(shoot(v.head.clone().add(V(0, 0.45, 0)))).toBe(false);
    expect(v.head.y - v.chest.y).toBeGreaterThan(0.2);
  });

  it('flinches, dies, falls away from the shot, fades after 6 s, and the pool never grows', () => {
    const g = game(room());
    const events: boolean[] = [];
    g.events.on('enemy:hit', (e) => events.push(e.killed));
    const ids = Array.from({ length: RULES.maxActive + 1 }, (_, i) => spawnAt(g, -9 + i * 2, -8, Math.PI, false));
    expect(ids.filter((i) => i > 0)).toHaveLength(RULES.maxActive);
    expect(ids[RULES.maxActive]).toBe(-1);
    g.run(0.5);
    const a = g.world.agents[0];
    g.api.damage(a.id, 26, false, a.points.chest, V(0, 0, -1));
    expect([a.health, a.pose.flinch > 0]).toEqual([74, true]);
    const z = a.pose.position.z;
    g.api.damage(a.id, 90, false, a.points.chest, V(0, 0, -1));
    g.run(1);
    expect(events).toEqual([false, true]);
    expect(g.api.aliveCount).toBe(RULES.maxActive - 1);
    expect(a.points.head.z).toBeLessThan(z - 0.8);
    expect(a.points.head.y).toBeLessThan(1.6);
    g.run(4.5);
    expect(a.pose.fade).toBe(1);
    g.run(2);
    expect(a.active).toBe(false);
    g.api.clear();
    expect(g.api.aliveCount).toBe(0);
  });

  it('stops all firing when play stops', () => {
    const g = game(room());
    for (let i = 0; i < 3; i++) spawnAt(g, -4 + i * 4, -6);
    for (let i = 0; i < 600 && !g.world.shooters.count; i++) g.run(1 / 60);
    expect(g.world.shooters.count).toBeGreaterThan(0);
    g.events.emit('state', { phase: 'dead', paused: false });
    expect(g.world.shooters.count).toBe(0);
    expect(g.world.agents.every((a) => a.burst === 0)).toBe(true);
  });
});

describe('a player up high', () => {
  /** A container 2.55 m high in the middle of the room, the player standing on it. */
  const up = () => {
    const level = room((c) => c.span(-3, 1, -1.2, 3, 3.55, 1.2, 'metal'));
    const g = game(level);
    g.player.position.set(0, 3.55, 0);
    g.player.yaw = 0;
    (g.player as { grounded?: boolean }).grounded = true;
    return g;
  };

  it('stays a target: they aim up and hit, from somewhere that can see', () => {
    const g = up();
    for (const x of [-4, 0, 4]) spawnAt(g, x, -12);
    let pitch = 0, spinning = 0;
    const still = new Map<number, number>();
    g.run(25, () => {
      for (const a of g.world.agents) {
        if (!a.alive) continue;
        pitch = Math.max(pitch, a.pose.aimPitch);
        const n = a.moving && a.velocity.length() < 0.15 ? (still.get(a.id) ?? 0) + 1 : 0;
        still.set(a.id, n);
        if (n > 120) spinning++;
      }
    });
    expect(spinning).toBe(0);
    expect(pitch).toBeGreaterThan(0.05);
    expect(g.player.hurts.length).toBeGreaterThan(3);
  });

  it('walk out from under it instead of freezing there', () => {
    const g = up();
    spawnAt(g, 0, -2.2, Math.PI);
    g.run(20);
    const a = g.world.agents[0];
    expect(Math.hypot(a.pose.position.x, a.pose.position.z)).toBeGreaterThan(3.5);
    expect(g.player.hurts.length).toBeGreaterThan(0);
  });

  it('paths to a spot with a line of sight when no path leads to them', () => {
    const g = up();
    spawnAt(g, 0, -12, Math.PI, false);
    g.run(0.2);
    const a = g.world.agents[0], out = V(0, 0, 0);
    expect(reachable(g.world, g.player.position)).toBe(false);
    expect(vantage(g.world, a, g.player.position, out)).toBe(true);
    expect(g.collision.lineOfSight(out.clone().add(V(0, 1.3, 0)), V(0, 4.7, 0))).toBe(true);
    goTo(g.world, a, g.player.position, 3);
    answer(g);
    expect(a.moving).toBe(true);
  });

  it('take only cover that really hides them from that height', () => {
    const low = { position: V(0, 1, -6), facing: V(0, 0, 1), crouch: true, area: 'dock' as const };
    const roof = V(0, 6, 6);
    expect(scoreCover(low, V(0, 1, -10), roof, false, () => false)).toBe(-Infinity);
    expect(scoreCover(low, V(0, 1, -10), roof, false, () => true)).toBeGreaterThan(0);
  });

  it('miss more in mid-air', () => {
    expect(hitChance(12, 0, 4, false, true)).toBeLessThan(hitChance(12, 0, 4, false) * 0.5);
  });

  it('on the real level, containers and roofs: nobody stuck, nobody blind', () => {
    const ctx0 = { look: { ...DEFAULT_LOOK }, scene: new THREE.Scene(), quality: { tier: 'medium' } } as unknown as GameContext;
    const level = createLevel(ctx0);
    const perches: Array<[string, THREE.Vector3, Array<[number, number, number]>, number?]> = [
      ['foredeck container', V(4.9, 5.75, -9.6), [[0, 3.2, -25], [-2.8, 3.2, -19], [2, 3.2, -30]]],
      // Real places to stand: (0, 9.1, 3) is inside the block that sits on this roof, where no player can be.
      ['bridge roof', V(0, 9.1, 0), [[0, 3.2, -25], [-2.8, 3.2, -18], [2.8, 3.2, -28]]],
      ['bridge roof, the side', V(-2.9, 9.1, 3), [[0, 3.2, -25], [-2.8, 3.2, -18], [2.8, 3.2, -28]]],
      // A nook between two tall blocks, seen only from the sides: the way round takes longer.
      ['bridge roof, the back', V(0, 9.1, 7), [[0, 3.2, -25], [-2.8, 3.2, -18], [2.8, 3.2, -28]], 60],
      ['top of the bridge', V(0.9, 10.96, 2), [[0, 3.2, -25], [-2.8, 3.2, -18], [2.8, 3.2, -28]]],
      ['dock container', V(18.1, 4.15, 13.4), [[29, 1.6, 7], [23, 1.6, -4], [30, 1.6, 17]]],
      ['hut roof', V(28, 5.5, 5), [[20, 1.6, 10], [23, 1.6, -4], [19, 1.6, 16]]],
    ];
    for (const [name, perch, starts, seconds = 30] of perches) {
      const g = game(level, 5);
      g.player.position.copy(perch);
      g.world.nav.build();
      for (const [x, y, z] of starts) g.api.spawn({ position: V(x, y, z), yaw: 0, area: 'dock' }, { alerted: true });
      let stuck = 0, off = 0, fired = 0;
      const still = new Map<number, number>();
      g.events.on('weapon:fire', (e) => { if (!e.byPlayer) fired++; });
      g.run(seconds, () => {
        g.player.yaw = Math.atan2(g.player.position.x - 10, g.player.position.z + 25);
        for (const a of g.world.agents) {
          if (!a.alive) continue;
          const p = a.pose.position;
          if (g.world.nav.at(p.x, p.y, p.z) < 0) off++;
          const n = a.moving && a.pose.stagger === 0 && a.velocity.length() < 0.15 ? (still.get(a.id) ?? 0) + 1 : 0;
          still.set(a.id, n);
          if (n > 120) {
            stuck++;
            if (n === 121) console.log('stuck', a.state, p.toArray(), a.goal.toArray(), a.path.n, a.path.i, a.speed, a.stuck, g.world.clock);
          }
        }
      });
      console.log(`${name}: ${fired} shots, ${g.player.hurts.length} hits in ${seconds} s`);
      expect([name, stuck, off]).toEqual([name, 0, 0]);
      expect(fired, name).toBeGreaterThan(5);
    }
  }, 120000);
});

describe('machines', () => {
  it('armoured ones walk at the player, never run, take no cover and stop to fire', () => {
    const cover = { position: V(5, 1, -6), facing: V(0, 0, 1), crouch: true, area: 'dock' as const };
    const g = game(room(undefined, { coverPoints: [cover] }));
    g.api.spawn({ position: V(0, 1, -13), yaw: Math.PI, area: 'dock' }, { alerted: true, heavy: true });
    const a = g.world.agents[0], states = new Set<string>();
    let fastest = 0, closer = 0, last = Infinity;
    g.run(20, () => {
      states.add(a.state);
      fastest = Math.max(fastest, a.velocity.length());
      const d = a.pose.position.distanceTo(g.player.position);
      if (d > last + 0.01) closer++;
      last = d;
    });
    expect(fastest).toBeLessThanOrEqual(RULES.heavyPace + 0.05);
    expect([...states].filter((s) => s === 'cover' || s === 'peek' || s === 'flank')).toEqual([]);
    expect(closer).toBe(0);
    expect(last).toBeLessThan(9);
    expect(g.log.some((e) => e.type === 'fire')).toBe(true);
  });

  it('hunt brings in robots that know nothing', () => {
    const g = game(room((c) => c.span(-8, 1, -0.2, 8, 4, 0.2, 'metal')));
    spawnAt(g, -3, -12, 0, false);
    spawnAt(g, 3, -12, 0, false);
    g.run(1);
    expect(g.world.agents.filter((a) => a.alive && a.known)).toEqual([]);
    g.api.hunt!();
    g.run(16);
    for (const a of g.world.agents) if (a.alive) expect(a.pose.position.z).toBeGreaterThan(0);
  });

  it('moves one that is off the graph and unseen to a spawn point, but not one in view', () => {
    // One spawn point out of view behind the player, the rest in front.
    const at = (x: number, z: number) => ({ position: V(x, 1, z), yaw: 0, area: 'dock' as const });
    const g = game(room(undefined, { enemySpawns: [at(0, -12), at(10, 14)] }));
    spawnAt(g, 0, -6, Math.PI, false);
    const a = g.world.agents[0];
    // Behind the player, who looks along -z from z = 10: then in front.
    for (const [z, moved] of [[14, true], [0, false]] as const) {
      g.player.alive = false;
      a.pose.position.set(0, 5, z);
      g.run(9);
      expect(a.pose.position.y).toBe(5);
      g.run(2);
      expect(a.pose.position.y < 2).toBe(moved);
    }
  });
});

/** Lets the search queue finish every order, as a few steps of the game would. */
const answer = (g: ReturnType<typeof game>) => g.world.search.step(g.world, 1e9);

describe('gait', () => {
  /** Walks one enemy in a straight line and measures where the planted feet are, along the way it goes. */
  function walk(speed: number) {
    const g = game(room());
    spawnAt(g, 0, 11, 0, false);
    const a = g.world.agents[0];
    goTo(g.world, a, V(0, 1, -11), speed);
    answer(g);
    expect(a.moving).toBe(true);
    let sum = 0, n = 0, most = 0, slid = 0, airborne = 0, frames = 0;
    const last = [V(0, 0, 0), V(0, 0, 0)], planted = [false, false];
    for (let i = 0; i < 60 * (18 / speed); i++) {
      a.wantYaw = 0;
      moveAgent(g.world, a, 1 / 60);
      if (i < 45) continue;
      frames++;
      if (a.foot[0].t < 1 && a.foot[1].t < 1) airborne++;
      a.foot.forEach((f, k) => {
        if (f.t >= 1) {
          const along = -(f.at.z - a.pose.position.z);
          sum += along;
          n++;
          most = Math.max(most, Math.abs(along));
          if (planted[k]) slid = Math.max(slid, f.at.distanceTo(last[k]));
          last[k].copy(f.at);
        }
        planted[k] = f.t >= 1;
      });
    }
    return { mean: sum / n, most, slid, airborne: airborne / frames };
  }

  it.each([1.5, 2.9, 4.3])('at %s m/s the planted feet sit evenly around the hips and do not slide', (speed) => {
    const r = walk(speed);
    console.log(`gait ${speed} m/s: mean ${r.mean.toFixed(3)} m, furthest ${r.most.toFixed(2)} m, both feet up ${(r.airborne * 100).toFixed(0)}%`);
    expect(Math.abs(r.mean)).toBeLessThan(0.07);
    expect(r.most).toBeLessThan(0.55);
    expect(r.slid).toBeLessThan(1e-6);
    expect(r.airborne).toBeLessThan(0.3);
  });

  it('steps sideways back into line without waiting for the clock', () => {
    const g = game(room());
    spawnAt(g, 0, 0, 0, false);
    const a = g.world.agents[0];
    a.foot[0].at.x -= 0.6;
    for (let i = 0; i < 40; i++) stepFeet(g.world, a, 0, 1 / 60);
    expect(Math.abs(a.foot[0].at.x - a.pose.position.x)).toBeLessThan(0.25);
  });
});

describe('review fixes', () => {
  /** Four enemies around a player on a box, for a minute. Damage a second. */
  function dps(move: 'still' | 'moving' | 'air') {
    const g = game(room((c) => c.span(-2, 1, -1.5, 2, 3.55, 1.5, 'metal')), 3);
    g.player.position.set(0, 3.55, 0);
    Object.assign(g.player, { grounded: move !== 'air' });
    if (move === 'moving') g.player.velocity.set(4, 0, 0);
    for (const [x, z] of [[-9, -9], [9, -9], [-9, 9], [9, 9]]) spawnAt(g, x, z, Math.atan2(x, z));
    g.run(60);
    return g.player.hurts.reduce((s, h) => s + h, 0) / 60;
  }

  it('hurts a player up high at most about 5 a second, less while moving or in the air, never nothing', () => {
    const still = dps('still'), moving = dps('moving'), air = dps('air');
    console.log(`elevated dps: still ${still.toFixed(1)}, moving ${moving.toFixed(1)}, airborne ${air.toFixed(1)}`);
    expect(still).toBeLessThanOrEqual(5.2);
    expect(moving).toBeLessThan(3.6);
    expect(air).toBeLessThan(2.6);
    expect(moving).toBeLessThan(still);
    expect(air).toBeLessThan(still);
    expect(air).toBeGreaterThan(0.2);
  });

  it('takes a moment at every new sight, not only the first', () => {
    const g = game(room());
    spawnAt(g, 0, -6);
    const a = g.world.agents[0];
    g.run(3);
    expect(a.visible).toBe(true);
    for (let k = 0; k < 4; k++) {
      // Gone for half a second.
      g.player.alive = false;
      g.run(0.5);
      g.player.alive = true;
      let waited = -1;
      for (let i = 0; i < 30 && waited < 0; i++) g.run(1 / 60, () => { if (waited < 0 && a.visible) waited = a.reactAt - g.world.clock; });
      expect(waited).toBeGreaterThan(0.24);
      expect(waited).toBeLessThanOrEqual(0.36);
      g.run(1);
    }
  });

  it('starts a new life knowing nothing, and a dead enemy that knew nothing shouts nothing', () => {
    const g = game(room());
    spawnAt(g, 0, -6);
    g.run(2);
    g.api.clear();
    const id = spawnAt(g, -8, -8, 0, false), other = spawnAt(g, 8, -8, 0, false);
    const [a, b] = g.world.agents;
    expect([a.id, b.id]).toEqual([id, other]);
    expect(a.lastKnown.distanceTo(a.pose.position)).toBeLessThan(1e-6);
    g.api.damage(id, 500, false, a.points.chest, V(1, 0, 0));
    expect(b.alertAt).toBe(-1);
  });

  it('does not freeze the game when asked to spawn before the graph is built: -1, then yes', () => {
    const g = game(room());
    const fresh = createEnemies(g.ctx);
    const at = { position: V(0, 1, 0), yaw: 0, area: 'dock' as const };
    expect(fresh.api.spawn(at)).toBe(-1);
    expect(fresh.api.navReady).toBe(false);
    for (let i = 0; i < 600 && !fresh.api.navReady; i++) fresh.system.update!(1 / 60);
    expect(fresh.api.spawn(at)).toBeGreaterThan(0);
  });

  it('keeps flank searches short', () => {
    const ctx0 = { look: { ...DEFAULT_LOOK }, scene: new THREE.Scene(), quality: { tier: 'medium' } } as unknown as GameContext;
    const level = createLevel(ctx0);
    const g = game(level, 9);
    g.player.position.set(5.2, 3.2, -4);
    for (const [x, z] of [[-1.6, -30.6], [1.8, -31], [-4.6, -19.4], [4.6, -23]]) g.api.spawn({ position: V(x, 3.2, z), yaw: Math.PI, area: 'foredeck' }, { alerted: true });
    g.run(5);
    // Warm-up first, then the timed ones.
    const times: number[] = [];
    let flanks = 0;
    for (let k = 0; k < 44; k++) {
      const a = g.world.agents[k % 4];
      a.known = true;
      a.lastKnown.copy(g.player.position);
      g.world.flankers.clear();
      const t = performance.now();
      const ok = startFlank(g.world, a);
      answer(g);
      const ms = performance.now() - t;
      if (k >= 4) { times.push(ms); if (ok) flanks++; }
      g.run(0.3);
    }
    times.sort((a, b) => a - b);
    console.log(`flank search: ${flanks}/40 found, median ${times[20].toFixed(2)} ms, 95th ${times[37].toFixed(2)} ms, max ${times[39].toFixed(2)} ms`);
    expect(flanks).toBeGreaterThan(10);
    // The median: the tail is the machine when every test file runs at once.
    expect(times[20]).toBeLessThan(3);
  }, 60000);
});

describe('a flying player', () => {
  let level: LevelData;
  beforeAll(() => {
    const ctx0 = { look: { ...DEFAULT_LOOK }, scene: new THREE.Scene(), quality: { tier: 'medium' } } as unknown as GameContext;
    level = createLevel(ctx0);
  }, 60000);

  const areas: Array<[string, number, number, Array<[number, number, number]>]> = [
    ['foredeck', 0, -18, [[-1.6, 3.2, -30.6], [1.8, 3.2, -31], [-4.6, 3.2, -19.4], [4.6, 3.2, -23]]],
    ['dock', 23, 6, [[34.2, 1.6, 17.6], [29.3, 1.6, 6.8], [34, 1.6, -4.6], [19, 1.6, 16.6]]],
    ['shore', 26, -32, [[32, 1.7, -31.5], [18, 1.5, -55], [30, 1.7, -52], [34.4, 2, -20]]],
    ['bridge', 9, 4, [[-4.6, 3.2, -19.4], [4.6, 3.2, -23], [29.3, 1.6, 6.8], [19, 1.6, 16.6]]],
  ];

  function arena(starts: Array<[number, number, number]>, at: THREE.Vector3) {
    const g = game(level, 5);
    g.player.position.copy(at);
    Object.assign(g.player, { grounded: false });
    for (const [x, y, z] of starts) g.api.spawn({ position: V(x, y, z), yaw: 0, area: 'dock' }, { alerted: true });
    return g;
  }

  /** Runs the fight, watching for anyone off the floor or running on the spot, and timing each step. */
  function watch(g: ReturnType<typeof game>, seconds: number, each: (t: number) => void) {
    const still = new Map<number, number>(), times: number[] = [];
    const r = { stuck: 0, off: 0, pitch: 0, worst: 0 };
    let last = performance.now();
    g.run(seconds, (t) => {
      times.push(performance.now() - last);
      each(t);
      for (const a of g.world.agents) {
        if (!a.alive) continue;
        const p = a.pose.position;
        if (g.world.nav.at(p.x, p.y, p.z) < 0) r.off++;
        const n = a.moving && a.pose.stagger === 0 && a.velocity.length() < 0.15 ? (still.get(a.id) ?? 0) + 1 : 0;
        still.set(a.id, n);
        if (n > 120) r.stuck++;
        r.pitch = Math.max(r.pitch, a.pose.aimPitch);
      }
      last = performance.now();
    });
    times.sort((a, b) => a - b);
    r.worst = times[Math.floor(times.length * 0.999)];
    return r;
  }

  it.each([6, 12, 20])('hovering %i m up in each area: still shot at, gently, and nobody runs on the spot', (height) => {
    for (const [name, x, z, starts] of areas) {
      const g = arena(starts, V(x, height, z));
      let shots = 0;
      g.events.on('weapon:fire', (e) => { if (!e.byPlayer) shots++; });
      const r = watch(g, 60, () => { g.player.yaw += 0.01; });
      const dps = g.player.hurts.reduce((s, h) => s + h, 0) / 60;
      console.log(`${name} at ${height} m: ${shots} shots, ${dps.toFixed(2)} dps, pitch ${((r.pitch * 180) / Math.PI).toFixed(0)} deg, step 99.9% ${r.worst.toFixed(2)} ms`);
      expect([name, r.stuck, r.off]).toEqual([name, 0, 0]);
      expect(shots, name).toBeGreaterThan(20);
      expect(dps, name).toBeGreaterThan(0);
      expect(dps, name).toBeLessThanOrEqual(5);
      expect(r.pitch, name).toBeGreaterThan(height > 6 ? 0.35 : 0.1);
    }
  }, 120000);

  it('flying across each area at 8 m/s: they keep up, never break, and hurt little', () => {
    for (const [name, x, z, starts] of areas) {
      const g = arena(starts, V(x, 12, z));
      let t = 0;
      const r = watch(g, 30, () => {
        t += 1 / 60;
        // Back and forth 24 m, climbing and gliding.
        const s = Math.sin((t * 8) / 12);
        g.player.velocity.set(0, 0, 8 * Math.cos((t * 8) / 12));
        g.player.position.set(x, 12 + 7 * Math.sin(t * 0.5), z + 12 * s);
      });
      const dps = g.player.hurts.reduce((q, h) => q + h, 0) / 30;
      console.log(`${name} crossing: ${g.player.hurts.length} hits, ${dps.toFixed(2)} dps, step 99.9% ${r.worst.toFixed(2)} ms`);
      expect([name, r.stuck, r.off]).toEqual([name, 0, 0]);
      expect(dps, name).toBeLessThanOrEqual(5);
    }
  }, 120000);

  it('is lost like anybody else once out of sight', () => {
    const g = game(room((c) => c.span(-15, 1, -0.2, 10, 30, 0.2, 'metal')));
    spawnAt(g, 0, -10, Math.PI, false);
    g.player.position.set(0, 8, -4);
    Object.assign(g.player, { grounded: false });
    g.run(4);
    const a = g.world.agents[0];
    expect(a.visible).toBe(true);
    const seen = a.lastKnown.clone();
    g.player.position.set(0, 8, 8);
    g.run(3);
    expect(a.visible).toBe(false);
    expect(a.lastKnown.distanceTo(seen)).toBeLessThan(0.01);
    g.run(30);
    expect([a.known, a.state === 'patrol' || a.state === 'return']).toEqual([false, true]);
  });

  it('gets sheltered from: under a roof rather than out in the open', () => {
    const g = game(room((c) => c.span(-8, 3.4, -8, -3, 3.6, -3, 'metal')));
    g.player.position.set(6, 14, 4);
    spawnAt(g, -2, -5, Math.PI, true);
    let under = 0;
    g.run(20, () => {
      const p = g.world.agents[0].pose.position;
      if (p.x > -8 && p.x < -3 && p.z > -8 && p.z < -3) under++;
    });
    expect(under).toBeGreaterThan(60);
    expect(g.player.hurts.length).toBeGreaterThan(0);
  });

  it('keeps the rifle in both hands when aimed steeply up', () => {
    const bodies = new Bodies(1), pose = createBodyPose(), out = createBodyPoints();
    pose.feet[0].set(-0.15, 0, 0);
    pose.feet[1].set(0.15, 0, 0);
    pose.aim = 1;
    for (const pitch of [0, 0.7, 1.45]) {
      pose.aimPitch = pitch;
      bodies.begin();
      bodies.pose(pose, out);
      bodies.end();
      const rise = out.muzzle.y - out.neck.y;
      expect(rise).toBeGreaterThan(Math.sin(pitch) * 0.7 - 0.1);
      expect(out.head.y).toBeGreaterThan(out.chest.y + 0.2);
      // Bones 7..10 are the arms, three texels each, y in the second column: none may stretch much past its length.
      const { data } = ((bodies.group.children[0] as THREE.Mesh).userData.bones as THREE.DataTexture).image as unknown as { data: Float32Array };
      for (let i = 7; i < 11; i++) expect(Math.hypot(data[i * 12 + 1], data[i * 12 + 5], data[i * 12 + 9]), `arm ${i} at ${pitch}`).toBeLessThan(1.1);
    }
    bodies.dispose();
  });
});

it('gives up on a taken spot even when told to go there over and over', () => {
  const g = game(room());
  spawnAt(g, 0, 0, 0, false);
  spawnAt(g, 0, -1.5, 0, false);
  const [a, b] = g.world.agents, goal = b.pose.position.clone();
  for (let i = 0; i < 300; i++) {
    g.world.clock += 1 / 60;
    if (i % 30 === 0 && a.gaveUpAt < 0) goTo(g.world, a, goal, 2);
    answer(g);
    moveAgent(g.world, a, 1 / 60);
  }
  expect(a.moving).toBe(false);
});

describe('search queue', () => {
  let level: LevelData;
  beforeAll(() => {
    const ctx0 = { look: { ...DEFAULT_LOOK }, scene: new THREE.Scene(), quality: { tier: 'medium' } } as unknown as GameContext;
    level = createLevel(ctx0);
  }, 60000);

  const waypoints = (p: Path) => Array.from(p.pts.slice(0, p.n * 3));

  it('finds the same paths in pieces as all at once, never going over its budget', () => {
    const g = game(level);
    const nav = g.world.nav;
    const spots = [...level.coverPoints.map((c) => c.position), ...level.enemySpawns.map((e) => e.position)];
    const whole = createPath(), pieces = createPath();
    let compared = 0;
    for (let i = 0; i < spots.length; i += 2) {
      const from = spots[i], to = spots[(i * 7 + 11) % spots.length];
      const ok = nav.find(from, to, whole);
      if (!nav.begin(from, to)) continue;
      pieces.n = 0;
      let turns = 0;
      while (nav.result === 'running') { expect(nav.search(64)).toBeGreaterThanOrEqual(0); turns++; }
      expect(nav.result === 'found').toBe(ok);
      if (!ok) continue;
      do { expect(nav.smooth(pieces, 260)).toBeGreaterThanOrEqual(0); turns++; } while (!nav.smoothed);
      expect(waypoints(pieces)).toEqual(waypoints(whole));
      expect(turns).toBeGreaterThan(1);
      compared++;
    }
    expect(compared).toBeGreaterThan(20);
  });

  /** Five enemies spread over the level, their first orders out of the way. */
  function five() {
    const g = game(level, 4);
    for (const [x, y, z] of [[34.2, 1.6, 17.6], [29.3, 1.6, 6.8], [32, 1.7, -31.5], [-1.6, 3.2, -30.6], [4.6, 3.2, -23]]) g.api.spawn({ position: V(x, y, z), yaw: 0, area: 'dock' });
    return g;
  }

  it('answers five enemies asking at once within a quarter second, one at a time', () => {
    const g = five();
    const goals = [V(19, 1.6, 16.6), V(-4.6, 3.2, -19.4), V(19, 1.6, -4), V(18, 1.5, -55), V(29.3, 1.6, 6.8)];
    g.world.agents.slice(0, 5).forEach((a, i) => g.world.search.ask(a, 'go', goals[i]));
    let steps = 0;
    while (g.world.agents.some((a) => a.want.kind !== null)) {
      g.world.search.step(g.world);
      expect(g.world.search.used).toBeLessThanOrEqual(SEARCH_BUDGET);
      expect(++steps).toBeLessThan(120);
    }
    console.log(`five long paths at once: ${steps} steps (${((steps / 60) * 1000).toFixed(0)} ms)`);
    expect(steps).toBeLessThanOrEqual(15);
    expect(g.world.agents.slice(0, 5).every((a) => a.moving)).toBe(true);
  });

  it('drops an order on death, on clear and when the goal changes', () => {
    const g = five();
    const [a, b] = g.world.agents, search = g.world.search;
    const far = V(18, 1.5, -55);
    search.ask(a, 'go', far);
    search.step(g.world, 200);
    expect(search.inFlight).toBe(a);
    g.api.damage(a.id, 500, false, a.points.chest, V(1, 0, 0));
    expect(a.want.kind).toBe(null);
    search.step(g.world, 200);
    expect(search.inFlight).not.toBe(a);
    search.step(g.world, 1e9);

    // A new goal in mid-search: only the new one is delivered.
    search.ask(b, 'go', far);
    search.step(g.world, 200);
    search.ask(b, 'go', V(19, 1.6, 16.6));
    search.step(g.world, 1e9);
    const end = V(0, 0, 0).fromArray(b.path.pts, (b.path.n - 1) * 3);
    expect(end.distanceTo(V(19, 1.6, 16.6))).toBeLessThan(1);

    search.ask(b, 'go', far);
    search.step(g.world, 200);
    g.api.clear();
    search.step(g.world, 200);
    expect([search.inFlight, search.used]).toEqual([null, 0]);
  });

  it('keeps walking its old path while it waits for a new one', () => {
    const g = five();
    const a = g.world.agents[0];
    goTo(g.world, a, V(19, 1.6, 16.6), 2.9);
    g.run(1);
    expect(a.moving).toBe(true);
    goTo(g.world, a, V(18, 1.5, -55), 2.9);
    const before = a.pose.position.clone();
    for (let i = 0; i < 6; i++) moveAgent(g.world, a, 1 / 60);
    expect(a.pose.position.distanceTo(before)).toBeGreaterThan(0.2);
  });

  it('keeps every step inside the budget through a three minute fight with a flyer crossing', () => {
    const g = game(level, 9);
    (g.ctx.params as { room: string }).room = 'level';
    const stops: Array<[number, number, number]> = [[0, 3.2, -18], [23, 1.6, 6], [26, 1.7, -32], [5.4, 3.2, 4]];
    const ms: number[] = [], units: number[] = [], waits: number[] = [], asked = new Map<number, number>();
    let t = 0, worstWait = 0;
    const step = g.enemies.system.fixedUpdate!;
    for (let i = 0; i < 180 * 60; i++) {
      t += 1 / 60;
      const [x, y, z] = stops[Math.floor(t / 22) % stops.length];
      // On foot for a while, then up and across at 8 m/s.
      const flying = t % 22 > 8, s = (t * 8) / 12;
      g.player.position.set(x, flying ? 12 + 7 * Math.sin(t * 0.5) : y, flying ? z + 12 * Math.sin(s) : z);
      g.player.velocity.set(0, 0, flying ? 8 * Math.cos(s) : 0);
      Object.assign(g.player, { grounded: !flying, alive: true });
      const at = performance.now();
      step(1 / 60);
      ms.push(performance.now() - at);
      units.push(g.world.search.used);
      for (const a of g.world.agents) {
        const since = asked.get(a.id);
        if (a.alive && a.want.kind !== null) { if (since === undefined) asked.set(a.id, i); }
        else if (since !== undefined) { waits.push((i - since) / 60); asked.delete(a.id); }
      }
      if (i % 420 === 0) g.api.spawn(level.enemySpawns[(i / 420) % level.enemySpawns.length], { alerted: true });
      if (i % 1500 === 900) { const a = g.world.agents.find((o) => o.alive); if (a) g.api.damage(a.id, 500, false, a.points.chest, V(1, 0, 0)); }
    }
    const spread = (v: number[]) => { const q = [...v].sort((a, b) => a - b); return { median: q[q.length >> 1], p99: q[Math.floor(q.length * 0.99)], worst: q[q.length - 1] }; };
    const u = spread(units), m = spread(ms), w = spread(waits);
    worstWait = w.worst;
    const busySteps = units.filter((v) => v > 0);
    console.log(`fight units per step: median ${u.median}, p99 ${u.p99}, worst ${u.worst} of ${SEARCH_BUDGET}; steps with search work ${busySteps.length}, their median ${spread(busySteps).median}`);
    console.log(`fight ms per step: median ${m.median.toFixed(3)}, p99 ${m.p99.toFixed(2)}, worst ${m.worst.toFixed(2)}`);
    console.log(`fight waits: ${g.world.search.orders} orders, ${waits.length} not answered in the step they asked: of those median ${w.median.toFixed(3)} s, p99 ${w.p99.toFixed(2)} s, worst ${worstWait.toFixed(2)} s`);
    expect(u.worst).toBeLessThanOrEqual(SEARCH_BUDGET);
    expect(g.world.search.orders).toBeGreaterThan(40);
    expect(w.p99).toBeLessThan(0.3);
  }, 120000);
});
