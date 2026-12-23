import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { beforeAll, describe, expect, it } from 'vitest';
import { DEFAULT_LOOK } from '../../src/core/look';
import type { GameContext, HeroViewId, LevelData } from '../../src/core/types';
import { createLevel } from '../../src/level/createLevel';
import { JUMP_LINES } from '../../src/level/layout';

let level: LevelData, all: MeshBVH, ground: MeshBVH;
const DOWN = new THREE.Vector3(0, -1, 0);

const merge = (pick: (c: LevelData['colliders'][number]) => boolean) => new MeshBVH(mergeGeometries(level.colliders.filter(pick).map((c) => {
  const g = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone();
  for (const k of Object.keys(g.attributes)) if (k !== 'position') g.deleteAttribute(k);
  return g;
}))!);

beforeAll(() => {
  const ctx = { look: { ...DEFAULT_LOOK }, scene: new THREE.Scene(), quality: { tier: 'medium' } } as unknown as GameContext;
  level = createLevel(ctx);
  all = merge((c) => c.surface !== 'water');
  ground = merge((c) => c.surface !== 'water' && !c.playerOnly);
}, 60000);

const ray = new THREE.Ray(new THREE.Vector3(), DOWN);
/** Walkable height below (x, y, z), or null. Slopes above 40 degrees do not count. */
function groundAt(x: number, y: number, z: number, reach: number): number | null {
  ray.origin.set(x, y, z);
  const h = ground.raycastFirst(ray, THREE.DoubleSide);
  if (!h || h.distance > reach) return null;
  return Math.abs(h.face!.normal.y) < Math.cos((40 * Math.PI) / 180) ? null : h.point.y;
}
/** True when a standing player (radius 0.35, 1.75 m) fits with feet at p. Allows for what the feet stand on. */
const probe = new THREE.Vector3(), hitInfo = { point: new THREE.Vector3(), distance: 0, faceIndex: 0 };
function fits(x: number, y: number, z: number, bvh: MeshBVH, r = 0.33, heights = [0.72, 1.05, 1.4]): boolean {
  for (const h of heights) if (bvh.closestPointToPoint(probe.set(x, y + h, z), hitInfo, 0, r)?.distance! < r) return false;
  return true;
}

describe('level data', () => {
  it('has unique ids and the required counts', () => {
    const ids = level.heroViews.map((h) => h.id);
    const want: HeroViewId[] = ['spawn', 'foredeck-entrance', 'foredeck-fight', 'dock-entrance', 'dock-fight', 'shore-entrance', 'shore-fight', 'extraction'];
    expect(new Set(ids).size).toBe(ids.length);
    expect([...ids].sort()).toEqual([...want].sort());
    expect(level.checkpoints).toHaveLength(5);
    expect(level.enemySpawns.length).toBeGreaterThanOrEqual(10);
    expect(level.coverPoints.length).toBeGreaterThanOrEqual(24);
    expect(level.patrolRoutes.length).toBeGreaterThanOrEqual(5);
    expect(level.pickupPoints.length).toBeGreaterThanOrEqual(8);
    for (const c of level.coverPoints) expect(c.facing.length()).toBeCloseTo(1, 5);
  });

  const points = (): [string, THREE.Vector3][] => [
    ['playerSpawn', level.playerSpawn.position], ['extraction', level.extraction.position],
    ...level.checkpoints.map((s, i) => [`checkpoint ${i}`, s.position] as [string, THREE.Vector3]),
    ...level.enemySpawns.map((s, i) => [`enemySpawn ${i}`, s.position] as [string, THREE.Vector3]),
    ...level.coverPoints.map((s, i) => [`cover ${i} ${s.area}`, s.position] as [string, THREE.Vector3]),
    ...level.pickupPoints.map((s, i) => [`pickup ${i}`, s.position] as [string, THREE.Vector3]),
    ...level.patrolRoutes.flatMap((r, i) => r.points.map((p, k) => [`patrol ${i}.${k}`, p] as [string, THREE.Vector3])),
    ...level.heroViews.map((h) => [`hero ${h.id}`, new THREE.Vector3(h.position[0], h.position[1] - 1.65, h.position[2])] as [string, THREE.Vector3]),
  ];

  it('puts every point on walkable ground with room for a body', () => {
    const bad: string[] = [];
    for (const [name, p] of points()) {
      const y = groundAt(p.x, p.y + 0.8, p.z, 1.6);
      if (y === null) bad.push(`${name}: no ground at ${p.toArray().map((n) => n.toFixed(2))}`);
      else if (Math.abs(y - p.y) > 0.2) bad.push(`${name}: ground ${y.toFixed(2)}, point ${p.y.toFixed(2)}`);
      else if (!fits(p.x, y, p.z, all)) bad.push(`${name}: blocked at ${p.toArray().map((n) => n.toFixed(2))}`);
    }
    expect(bad).toEqual([]);
  });

  it('gives every cover point something solid in front, at the right height', () => {
    const bad: string[] = [], r = new THREE.Ray();
    level.coverPoints.forEach((c, i) => {
      r.origin.copy(c.position).y += c.crouch ? 0.6 : 1.4;
      r.direction.copy(c.facing);
      const h = ground.raycastFirst(r, THREE.DoubleSide);
      if (!h || h.distance > 1.7) bad.push(`cover ${i} ${c.area} ${c.position.toArray().map((n) => n.toFixed(1))}: ${h ? h.distance.toFixed(2) : 'nothing'}`);
    });
    expect(bad).toEqual([]);
  });

  /** Flood fill from the spawn on a 0.35 m grid with player clearance. Stairs and ramps count, jumps do not. */
  const walk = (closed: (x: number, y: number, z: number) => boolean = () => false, heights?: number[]) => {
    const S = 0.35, seen = new Map<string, number>(), key = (i: number, j: number, y: number) => `${i},${j},${Math.round(y / 1.2)}`;
    const s = level.playerSpawn.position, queue: [number, number, number][] = [[Math.round(s.x / S), Math.round(s.z / S), s.y]];
    seen.set(key(...queue[0]), s.y);
    let lost = 0;
    while (queue.length) {
      const [i, j, y] = queue.pop()!;
      if (y < -0.4) lost++;
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        const x = (i + a) * S, z = (j + b) * S, h = groundAt(x, y + 0.7, z, 1.2);
        if (h === null || Math.abs(h - y) > 0.36 || closed(x, h, z)) continue;
        const k = key(i + a, j + b, h);
        if (seen.has(k) || !fits(x, h, z, all, 0.33, heights)) continue;
        seen.set(k, h);
        queue.push([i + a, j + b, h]);
      }
    }
    const reach = (p: THREE.Vector3) => {
      const i = Math.round(p.x / S), j = Math.round(p.z / S);
      for (let a = -2; a <= 2; a++) for (let b = -2; b <= 2; b++) for (const dy of [0, 0.5, -0.5]) { const h = seen.get(key(i + a, j + b, p.y + dy)); if (h !== undefined && Math.abs(h - p.y) < 0.7) return true; }
      return false;
    };
    return { reach, lost, size: seen.size, cells: seen };
  };

  it('leaves 2.1 m of headroom over every stair and ramp', () => {
    // Walk bent double, or spots too low to stand in would drop out before they are measured.
    const w = walk(undefined, [0.72]), up = new THREE.Ray(new THREE.Vector3(), new THREE.Vector3(0, 1, 0)), bad: string[] = [];
    let ramps = 0;
    for (const [k, y] of w.cells) {
      if (y < 0) continue; // Under the sea, which throws the player back up.
      const [i, j] = k.split(',').map(Number);
      ray.origin.set(i * 0.35, y + 0.5, j * 0.35);
      if (Math.abs(ground.raycastFirst(ray, THREE.DoubleSide)!.face!.normal.y) > 0.995) continue;
      ramps++;
      up.origin.set(i * 0.35, y + 0.3, j * 0.35);
      const h = ground.raycastFirst(up, THREE.DoubleSide);
      if (h && h.distance < 1.8) bad.push(`${(i * 0.35).toFixed(1)},${y.toFixed(1)},${(j * 0.35).toFixed(1)}: ${(h.distance + 0.3).toFixed(2)}`);
    }
    expect(ramps).toBeGreaterThan(50);
    expect(bad).toEqual([]);
  }, 60000);

  it('connects everything on foot, and solid ground ends at the water', () => {
    const w = walk();
    const cut = points().filter(([, p]) => !w.reach(p)).map(([n]) => n);
    expect(cut).toEqual([]);
    // Edges are open: stepping off means a splash and a bounce, see player.test.ts.
    for (const [k, y] of w.cells) {
      if (y < 0) continue;
      const [i, j] = k.split(',').map(Number);
      expect(i * 0.35 > -6.6 && i * 0.35 < 37.5 && j * 0.35 > -62 && j * 0.35 < 34.5, k).toBe(true);
    }
  }, 60000);

  it('has two ways between the main areas', () => {
    const at = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
    const fore = at(-2.8, 3.2, -19), dock = at(23, 1.6, 8), shore = at(25, 1.8, -25), roof = at(0, 6.2, 11);
    const gate = (x: number, z: number) => (px: number, _y: number, pz: number) => Math.abs(px - x) < 0.6 && Math.abs(pz - z) < 1.2;
    for (const [name, closed, targets] of [
      ['dock gangway shut', gate(10, 7), [fore, dock, shore]],
      ['shore gangway shut', gate(10, -17), [fore, dock, shore]],
      ['starboard side deck shut', (x: number, y: number, z: number) => x > 4 && y < 5 && Math.abs(z - 4) < 0.6, [fore, dock, shore]],
      ['port side deck shut', (x: number, y: number, z: number) => x < -4 && y < 5 && Math.abs(z - 4) < 0.6, [fore, dock, shore]],
      ['aft stair shut', (x: number, y: number, z: number) => y > 4 && y < 5 && z > 11, [roof]],
      ['fore stair shut', (_x: number, y: number, z: number) => y > 4 && y < 5 && z < 0, [roof]],
    ] as [string, (x: number, y: number, z: number) => boolean, THREE.Vector3[]][]) {
      const w = walk(closed);
      for (const t of targets) expect(w.reach(t), `${name}: ${t.toArray()}`).toBe(true);
    }
  }, 120000);

  it('has a line of jumps in every area, each step within a double jump, with room to stand', () => {
    const bad: string[] = [];
    for (const [area, line] of Object.entries(JUMP_LINES)) {
      let last: number[] | null = null;
      for (const [x, y, z] of line) {
        const h = groundAt(x, y + 0.7, z, 1.4);
        if (h === null || Math.abs(h - y) > 0.35) bad.push(`${area} ${x},${y},${z}: ground ${h?.toFixed(2)}`);
        else if (!fits(x, h, z, all)) bad.push(`${area} ${x},${y},${z}: blocked`);
        // About 2.2 m per jump and 3.8 m for both, 7 m across.
        if (last && (y - last[1] > 3.5 || Math.hypot(x - last[0], z - last[2]) > 7.6)) bad.push(`${area} ${x},${y},${z}: too far`);
        last = [x, h ?? y, z];
      }
    }
    expect(bad).toEqual([]);
  });

});
