import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { LevelData } from '../core/types';

/** Grid spacing. Below 2 x CLEARANCE, so no wall can pass between two linked nodes. */
export const CELL = 0.45;
/** Free radius a node needs: a body is about 0.3 wide. */
export const CLEARANCE = 0.38;
const HEIGHTS = [0.72, 1.1, 1.45];
const LAYERS = 3;
/** Largest height change between neighbouring nodes. */
const STEP = 0.36;
/** How far a body's height may differ from the cell it stands in. */
const REACH = 0.5;
const DIRS = [1, 0, -1, 0, 0, 1, 0, -1, 1, 1, -1, 1, -1, -1, 1, -1];
export const MAX_WAYPOINTS = 96;

export interface Path { readonly pts: Float32Array; n: number; i: number }
export const createPath = (): Path => ({ pts: new Float32Array(MAX_WAYPOINTS * 3), n: 0, i: 0 });

/** Work units one line-of-sight ray is charged as. One unit is about one expanded node. */
export const RAY = 12;

/** Extra cost factor for a node, >= 0. Used to keep flankers out of view. A ray it casts is added to Nav.extra. */
export type NodeCost = (x: number, y: number, z: number) => number;

/**
 * Walkable graph sampled from the level's collision shapes. Built in slices: call
 * build(ms) until it returns true. Queries never allocate.
 */
export class Nav {
  ready = false;
  private x0 = 0;
  private z0 = 0;
  private nx = 0;
  private nz = 0;
  private h = new Float32Array(0);
  private links = new Int8Array(0);
  private live = new Uint8Array(0);
  private bvh!: MeshBVH;
  private top = 0;
  private cursor = 0;
  private started = false;
  /* A* scratch */
  private g = new Float32Array(0);
  private parent = new Int32Array(0);
  private stamp = new Uint32Array(0);
  private closed = new Uint32Array(0);
  private costAt = new Float32Array(0);
  private costStamp = new Uint32Array(0);
  private heap = new Int32Array(0);
  private keys = new Float32Array(0);
  private heapSize = 0;
  private trail = new Int32Array(0);
  private run = 0;
  /* the search in progress */
  private goalNode = -1;
  private cost: NodeCost | undefined;
  private len = 0;
  private cursorAt = 0;
  private probeAt = 0;
  private reach = 0;
  private readonly here = new THREE.Vector3();
  /** Points the last walkable() looked at. */
  private walked = 0;
  /** Work a node cost function did beyond the node itself. */
  extra = 0;
  nodeCount = 0;

  constructor(private readonly level: LevelData) {}

  /** Does up to `budgetMs` of work. True once the graph is complete. */
  build(budgetMs = Infinity): boolean {
    if (this.ready) return true;
    const end = budgetMs === Infinity ? Infinity : performance.now() + budgetMs;
    if (!this.started) this.start();
    const total = this.nx * this.nz;
    while (this.cursor < total) {
      this.column(this.cursor++);
      if ((this.cursor & 63) === 0 && performance.now() >= end) return false;
    }
    this.connect();
    this.ready = true;
    return true;
  }

  private start(): void {
    this.started = true;
    const level = this.level;
    const points = [level.playerSpawn.position, level.extraction.position,
      ...[...level.checkpoints, ...level.enemySpawns, ...level.coverPoints].map((s) => s.position),
      ...level.patrolRoutes.flatMap((r) => r.points)];
    const box = new THREE.Box3().setFromPoints(points).expandByScalar(7);
    this.x0 = box.min.x;
    this.z0 = box.min.z;
    this.nx = Math.ceil((box.max.x - box.min.x) / CELL) + 1;
    this.nz = Math.ceil((box.max.z - box.min.z) / CELL) + 1;
    this.top = box.max.y + 3;
    const parts = level.colliders.filter((c) => c.surface !== 'water').map((c) => {
      const g = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone();
      for (const k of Object.keys(g.attributes)) if (k !== 'position') g.deleteAttribute(k);
      return g;
    });
    const merged = mergeGeometries(parts)!;
    this.bvh = new MeshBVH(merged);
    parts.forEach((p) => p.dispose());
    const size = this.nx * this.nz * LAYERS;
    this.h = new Float32Array(size).fill(NaN);
    this.links = new Int8Array(size * 8).fill(-1);
    this.live = new Uint8Array(size);
  }

  private readonly ray = new THREE.Ray(new THREE.Vector3(), new THREE.Vector3(0, -1, 0));
  private readonly probe = new THREE.Vector3();
  private readonly near = { point: new THREE.Vector3(), distance: 0, faceIndex: 0 };

  private column(c: number): void {
    const x = this.x0 + (c % this.nx) * CELL, z = this.z0 + Math.floor(c / this.nx) * CELL;
    this.ray.origin.set(x + 1e-3, this.top, z + 7e-4);
    const hits = this.bvh.raycast(this.ray, THREE.DoubleSide);
    hits.sort((a, b) => a.distance - b.distance);
    let k = 0, last = Infinity;
    for (const hit of hits) {
      const y = hit.point.y;
      if (hit.face!.normal.y < 0.75 || y < 0.05 || last - y < 0.3) continue;
      if (!this.fits(x, y, z)) continue;
      this.h[c * LAYERS + k] = y;
      last = y;
      if (++k === LAYERS) break;
    }
  }

  private fits(x: number, y: number, z: number): boolean {
    for (const up of HEIGHTS) {
      if (this.bvh.closestPointToPoint(this.probe.set(x, y + up, z), this.near, 0, CLEARANCE)) {
        if (this.near.distance < CLEARANCE) return false;
      }
    }
    return true;
  }

  private layerNear(c: number, y: number, reach: number): number {
    let best = -1, d = reach;
    for (let k = 0; k < LAYERS; k++) {
      const e = Math.abs(this.h[c * LAYERS + k] - y);
      if (e <= d) { d = e; best = k; }
    }
    return best;
  }

  private connect(): void {
    const { nx, nz } = this;
    for (let c = 0; c < nx * nz; c++) {
      const i = c % nx, j = Math.floor(c / nx);
      for (let k = 0; k < LAYERS; k++) {
        const n = c * LAYERS + k, y = this.h[n];
        if (Number.isNaN(y)) continue;
        for (let d = 0; d < 8; d++) {
          const a = i + DIRS[d * 2], b = j + DIRS[d * 2 + 1];
          if (a < 0 || b < 0 || a >= nx || b >= nz) continue;
          const layer = this.layerNear(b * nx + a, y, STEP);
          if (layer < 0) continue;
          // No cutting corners: both sides of a diagonal must be open.
          if (d >= 4 && (this.layerNear(j * nx + a, y, STEP) < 0 || this.layerNear(b * nx + i, y, STEP) < 0)) continue;
          this.links[n * 8 + d] = layer;
        }
      }
    }
    // Keep only what the player can reach on foot: nothing inside solids or on rooftops.
    const size = nx * nz * LAYERS;
    this.g = new Float32Array(size);
    this.parent = new Int32Array(size);
    this.stamp = new Uint32Array(size);
    this.closed = new Uint32Array(size);
    this.costAt = new Float32Array(size);
    this.costStamp = new Uint32Array(size);
    this.heap = new Int32Array(size * 4);
    this.keys = new Float32Array(size * 4);
    this.trail = new Int32Array(size);
    const seed = this.anyNear(this.level.playerSpawn.position, 8, 0);
    if (seed < 0) return;
    const queue = this.trail;
    let head = 0, tail = 0;
    queue[tail++] = seed;
    this.live[seed] = 1;
    while (head < tail) {
      const n = queue[head++];
      for (let d = 0; d < 8; d++) {
        const m = this.next(n, d);
        if (m < 0 || this.live[m]) continue;
        this.live[m] = 1;
        queue[tail++] = m;
      }
    }
    this.nodeCount = tail;
  }

  private next(n: number, d: number): number {
    const layer = this.links[n * 8 + d];
    if (layer < 0) return -1;
    const c = Math.floor(n / LAYERS) + DIRS[d * 2] + DIRS[d * 2 + 1] * this.nx;
    return c * LAYERS + layer;
  }

  nodeX(n: number): number { return this.x0 + (Math.floor(n / LAYERS) % this.nx) * CELL; }
  nodeZ(n: number): number { return this.z0 + Math.floor(Math.floor(n / LAYERS) / this.nx) * CELL; }
  nodeY(n: number): number { return this.h[n]; }

  /** The node of the cell that (x, z) falls in at about height y, or -1. */
  at(x: number, y: number, z: number): number {
    const i = Math.round((x - this.x0) / CELL), j = Math.round((z - this.z0) / CELL);
    if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) return -1;
    const c = j * this.nx + i;
    const k = this.layerNear(c, y, REACH);
    if (k < 0) return -1;
    const n = c * LAYERS + k;
    return this.live[n] ? n : -1;
  }

  /** Smooth ground height under a body standing at about y. */
  height(x: number, y: number, z: number): number {
    const u = (x - this.x0) / CELL, v = (z - this.z0) / CELL;
    const i = Math.floor(u), j = Math.floor(v), fu = u - i, fv = v - j;
    let sum = 0, weight = 0;
    for (let q = 0; q < 4; q++) {
      const a = i + (q & 1), b = j + (q >> 1);
      if (a < 0 || b < 0 || a >= this.nx || b >= this.nz) continue;
      const c = b * this.nx + a, k = this.layerNear(c, y, REACH);
      if (k < 0 || !this.live[c * LAYERS + k]) continue;
      const w = ((q & 1) ? fu : 1 - fu) * ((q >> 1) ? fv : 1 - fv) + 1e-4;
      sum += this.h[c * LAYERS + k] * w;
      weight += w;
    }
    return weight > 0 ? sum / weight : y;
  }

  private anyNear(p: THREE.Vector3, rings: number, live: number): number {
    const ci = Math.round((p.x - this.x0) / CELL), cj = Math.round((p.z - this.z0) / CELL);
    let best = -1, d = Infinity;
    for (let r = 0; r <= rings; r++) {
      for (let a = -r; a <= r; a++) for (let b = -r; b <= r; b++) {
        if (Math.max(Math.abs(a), Math.abs(b)) !== r) continue;
        const i = ci + a, j = cj + b;
        if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) continue;
        const c = j * this.nx + i, k = this.layerNear(c, p.y, 1.2);
        if (k < 0) continue;
        const n = c * LAYERS + k;
        if (live && !this.live[n]) continue;
        const e = (this.nodeX(n) - p.x) ** 2 + (this.nodeZ(n) - p.z) ** 2 + (this.h[n] - p.y) ** 2;
        if (e < d) { d = e; best = n; }
      }
      // One ring further than the first hit is enough to have the closest.
      if (best >= 0 && r * CELL > Math.sqrt(d)) break;
    }
    return best;
  }

  /** The walkable node in the cell at (x, z) whose floor is closest to y, however far that is, or -1. */
  floor(x: number, z: number, y: number): number {
    const i = Math.round((x - this.x0) / CELL), j = Math.round((z - this.z0) / CELL);
    if (i < 0 || j < 0 || i >= this.nx || j >= this.nz) return -1;
    const c = j * this.nx + i, k = this.layerNear(c, y, 30);
    return k >= 0 && this.live[c * LAYERS + k] ? c * LAYERS + k : -1;
  }

  /** Closest walkable node within about 3 m, or -1. */
  nearest(p: THREE.Vector3): number { return this.anyNear(p, 7, 1); }

  /** True when a body can walk the straight line without leaving the graph. Writes nothing. */
  walkable(ax: number, ay: number, az: number, bx: number, by: number, bz: number, margin = 0.14): boolean {
    const dx = bx - ax, dz = bz - az, len = Math.hypot(dx, dz);
    this.walked = 0;
    if (len < 1e-4) return Math.abs(by - ay) < REACH;
    const steps = Math.ceil(len / 0.18);
    const sx = (-dz / len) * margin, sz = (dx / len) * margin;
    let y = ay;
    for (let s = 1; s <= steps; s++) {
      this.walked = s;
      const x = ax + (dx * s) / steps, z = az + (dz * s) / steps;
      const n = this.at(x, y, z);
      if (n < 0) return false;
      if (s < steps && (this.at(x + sx, y, z + sz) < 0 || this.at(x - sx, y, z - sz) < 0)) return false;
      y = this.h[n];
    }
    return Math.abs(y - by) < REACH;
  }

  private push(n: number, key: number): void {
    let i = this.heapSize++;
    while (i > 0) {
      const up = (i - 1) >> 1;
      if (this.keys[up] <= key) break;
      this.heap[i] = this.heap[up];
      this.keys[i] = this.keys[up];
      i = up;
    }
    this.heap[i] = n;
    this.keys[i] = key;
  }

  private pop(): number {
    const top = this.heap[0];
    const size = --this.heapSize;
    const n = this.heap[size], key = this.keys[size];
    let i = 0;
    for (;;) {
      let c = i * 2 + 1;
      if (c >= size) break;
      if (c + 1 < size && this.keys[c + 1] < this.keys[c]) c++;
      if (this.keys[c] >= key) break;
      this.heap[i] = this.heap[c];
      this.keys[i] = this.keys[c];
      i = c;
    }
    this.heap[i] = n;
    this.keys[i] = key;
    return top;
  }

  /** How the search in progress stands after search(). */
  result: 'running' | 'found' | 'failed' = 'failed';

  /** A* with path smoothing. Writes waypoints (start excluded) into `out`. False when there is no way. */
  find(from: THREE.Vector3, to: THREE.Vector3, out: Path, cost?: NodeCost): boolean {
    out.n = out.i = 0;
    if (!this.begin(from, to, cost)) return false;
    this.search(Infinity);
    if (this.result !== 'found') return false;
    this.smooth(out, Infinity);
    return out.n > 0;
  }

  /**
   * The same search in pieces: begin(), search() until result is no longer 'running', then smooth()
   * until smoothed. One at a time: a new begin() (or find()) discards the one in progress.
   */
  begin(from: THREE.Vector3, to: THREE.Vector3, cost?: NodeCost): boolean {
    this.result = 'failed';
    if (!this.ready) return false;
    const a = this.nearest(from), b = this.nearest(to);
    if (a < 0 || b < 0) return false;
    const run = ++this.run;
    this.goalNode = b;
    this.cost = cost;
    this.heapSize = 0;
    this.stamp[a] = run;
    this.g[a] = 0;
    this.parent[a] = -1;
    this.push(a, 0);
    this.len = 0;
    this.here.set(from.x, this.h[a], from.z);
    this.result = 'running';
    return true;
  }

  /** Expands nodes while there is budget for it. Returns the budget left, never below zero. */
  search(left: number): number {
    const run = this.run, b = this.goalNode, cost = this.cost;
    const bx = this.nodeX(b), bz = this.nodeZ(b);
    // The most one node can take: itself, and a ray for each neighbour.
    // A node with a cost to work out takes about twice as long as a plain one.
    const node = cost ? 2 : 1, most = node + (cost ? 8 * RAY : 0);
    while (this.result === 'running' && left >= most) {
      if (!this.heapSize) { this.result = 'failed'; break; }
      this.extra = 0;
      const n = this.pop();
      if (n === this.goalNode) { this.result = 'found'; return left; }
      if (this.closed[n] === run) { left--; continue; }
      this.closed[n] = run;
      for (let d = 0; d < 8; d++) {
        const m = this.next(n, d);
        if (m < 0 || this.closed[m] === run) continue;
        let step = (d < 4 ? CELL : CELL * 1.4142);
        if (cost) {
          if (this.costStamp[m] !== run) {
            this.costStamp[m] = run;
            this.costAt[m] = cost(this.nodeX(m), this.h[m], this.nodeZ(m));
          }
          step *= 1 + this.costAt[m];
        }
        const g = this.g[n] + step;
        if (this.stamp[m] === run && g >= this.g[m]) continue;
        this.stamp[m] = run;
        this.g[m] = g;
        this.parent[m] = n;
        if (this.heapSize < this.heap.length) {
          // The distance left on an eight-way grid: much tighter than a straight line, so far fewer nodes.
          const ex = Math.abs(this.nodeX(m) - bx), ez = Math.abs(this.nodeZ(m) - bz);
          this.push(m, g + (Math.max(ex, ez) + 0.4142 * Math.min(ex, ez)) * 1.02);
        }
      }
      left -= node + this.extra;
    }
    return left;
  }

  /** True once smooth() has written the whole path. */
  smoothed = false;

  /** Pulls the string from the start through the nodes of a found path. Returns the budget left. */
  smooth(out: Path, left: number): number {
    const b = this.goalNode;
    if (!this.len) {
      out.n = out.i = 0;
      for (let n = b; n >= 0; n = this.parent[n]) this.trail[this.len++] = n;
      this.cursorAt = this.len - 1;
      this.reach = this.cost ? 5 : 40;
      this.probeAt = Math.max(0, this.cursorAt - this.reach);
      this.smoothed = false;
      left -= Math.min(left, this.len >> 2);
    }
    const here = this.here;
    // trail runs goal -> start.
    while (this.cursorAt > 0 && out.n < MAX_WAYPOINTS) {
      const i = this.cursorAt;
      let j = this.probeAt;
      while (j < i - 1) {
        const n = this.trail[j], x = this.nodeX(n), z = this.nodeZ(n);
        const price = 1 + Math.ceil(Math.hypot(x - here.x, z - here.z) / 0.18);
        if (left < price) { this.probeAt = j; return left; }
        const clear = this.walkable(here.x, here.y, here.z, x, this.h[n], z);
        // Charged for what it walked: most lines that fail, fail early.
        left -= 1 + this.walked;
        if (clear) break;
        j++;
      }
      const n = this.trail[j];
      here.set(this.nodeX(n), this.h[n], this.nodeZ(n));
      out.pts[out.n * 3] = here.x;
      out.pts[out.n * 3 + 1] = here.y;
      out.pts[out.n * 3 + 2] = here.z;
      out.n++;
      this.cursorAt = j;
      this.probeAt = Math.max(0, j - this.reach);
    }
    if (this.len === 1) {
      out.pts[0] = this.nodeX(b); out.pts[1] = this.h[b]; out.pts[2] = this.nodeZ(b);
      out.n = 1;
    }
    this.smoothed = true;
    return left;
  }
}
