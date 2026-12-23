import * as THREE from 'three';
import { MeshBVH } from 'three-mesh-bvh';
import type { CapsuleMove, Collider, CollisionWorld, RayHit, Surface } from '../core/types';

/** Highest ledge walked up without jumping. */
export const STEP_HEIGHT = 0.35;
/** How far the feet stick to ground that drops away. */
const SNAP = 0.35;
/** cos(45.5 deg): anything steeper is a wall or a slide. */
const WALKABLE = 0.7009;
const SUBSTEP = 0.12;
const SKIN = 1e-4;
/** Overlap tolerated by the headroom check. */
const FIT = 0.004;
const SURFACES: Surface[] = ['metal', 'rock', 'wood', 'concrete', 'water', 'flesh', 'glass'];
/** Ground probe offsets as fractions of the radius: centre first, then a ring. */
const PROBES: number[] = [0, 0];
for (let i = 0; i < 8; i++) PROBES.push(Math.cos((i * Math.PI) / 4) * 0.7, Math.sin((i * Math.PI) / 4) * 0.7);

/**
 * Static world in one BVH. three-mesh-bvh builds the tree; it is then flattened
 * into typed arrays with skip links so that queries never allocate.
 */
export function createCollisionWorld(): CollisionWorld {
  // Per triangle, in tree order.
  let tri = new Float32Array(0); // 9 per triangle
  let nrm = new Float32Array(0); // 3 per triangle
  let surf = new Uint8Array(0);
  let ghost = new Uint8Array(0); // playerOnly
  // Per node, depth first. A miss jumps to skip[n].
  let box = new Float32Array(0);
  let first = new Int32Array(0);
  let count = new Int32Array(0); // 0 on inner nodes
  let skip = new Int32Array(0);
  let nodes = 0;
  let found = new Int32Array(0);

  function build(colliders: readonly Collider[]): void {
    const pos: number[] = [];
    const meta: number[] = [];
    const v = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()];
    const e1 = new THREE.Vector3();
    const e2 = new THREE.Vector3();
    for (const c of colliders) {
      const p = c.geometry.getAttribute('position');
      const index = c.geometry.getIndex();
      const n = index ? index.count : p.count;
      const code = SURFACES.indexOf(c.surface) | (c.playerOnly ? 16 : 0);
      for (let i = 0; i + 2 < n; i += 3) {
        for (let k = 0; k < 3; k++) v[k].fromBufferAttribute(p, index ? index.getX(i + k) : i + k);
        if (e1.subVectors(v[1], v[0]).cross(e2.subVectors(v[2], v[0])).lengthSq() < 1e-12) continue;
        for (let k = 0; k < 3; k++) pos.push(v[k].x, v[k].y, v[k].z);
        meta.push(code);
      }
    }
    const total = meta.length;
    nodes = 0;
    tri = new Float32Array(total * 9);
    nrm = new Float32Array(total * 3);
    surf = new Uint8Array(total);
    ghost = new Uint8Array(total);
    found = new Int32Array(total);
    if (!total) return;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    geometry.setIndex(Array.from({ length: total * 3 }, (_, i) => i));
    const bvh = new MeshBVH(geometry, { indirect: false, targetLeafSize: 6 });
    const order = geometry.getIndex()!;
    for (let t = 0; t < total; t++) {
      const src = Math.floor(order.getX(t * 3) / 3);
      for (let k = 0; k < 9; k++) tri[t * 9 + k] = pos[src * 9 + k];
      surf[t] = meta[src] & 15;
      ghost[t] = meta[src] >> 4;
      v[0].fromArray(tri, t * 9);
      v[1].fromArray(tri, t * 9 + 3);
      v[2].fromArray(tri, t * 9 + 6);
      e1.subVectors(v[1], v[0]).cross(e2.subVectors(v[2], v[0])).normalize().toArray(nrm, t * 3);
    }

    const bounds: number[] = [];
    const starts: number[] = [];
    const sizes: number[] = [];
    const skips: number[] = [];
    const open: { node: number; depth: number }[] = [];
    bvh.traverse((depth, isLeaf, data, offset, size) => {
      const node = starts.length;
      while (open.length && open[open.length - 1].depth >= depth) skips[open.pop()!.node] = node;
      const b = data as unknown as Float32Array;
      for (let k = 0; k < 6; k++) bounds.push(b[k]);
      starts.push(isLeaf ? (offset as number) : 0);
      sizes.push(isLeaf ? (size as number) : 0);
      skips.push(0);
      open.push({ node, depth });
    });
    nodes = starts.length;
    while (open.length) skips[open.pop()!.node] = nodes;
    box = new Float32Array(bounds);
    first = Int32Array.from(starts);
    count = Int32Array.from(sizes);
    skip = Int32Array.from(skips);
  }

  /* ---------- rays ---------- */
  let hitT = 0;
  let hitTri = -1;

  /** Closest hit (or any hit). `ground` keeps only walkable triangles, playerOnly included. */
  function cast(ox: number, oy: number, oz: number, dx: number, dy: number, dz: number, max: number, ground: boolean, any: boolean): boolean {
    hitT = max;
    hitTri = -1;
    const ix = 1 / (dx || 1e-12);
    const iy = 1 / (dy || 1e-12);
    const iz = 1 / (dz || 1e-12);
    let n = 0;
    while (n < nodes) {
      const b = n * 6;
      let t1 = (box[b] - ox) * ix;
      let t2 = (box[b + 3] - ox) * ix;
      let near = Math.min(t1, t2);
      let far = Math.max(t1, t2);
      t1 = (box[b + 1] - oy) * iy;
      t2 = (box[b + 4] - oy) * iy;
      near = Math.max(near, Math.min(t1, t2));
      far = Math.min(far, Math.max(t1, t2));
      t1 = (box[b + 2] - oz) * iz;
      t2 = (box[b + 5] - oz) * iz;
      near = Math.max(near, Math.min(t1, t2));
      far = Math.min(far, Math.max(t1, t2));
      if (far < Math.max(near, 0) - 1e-6 || near > hitT) {
        n = skip[n];
        continue;
      }
      for (let t = first[n], end = t + count[n]; t < end; t++) {
        if (ground) {
          if (Math.abs(nrm[t * 3 + 1]) < WALKABLE) continue;
        } else if (ghost[t]) continue;
        // Moller-Trumbore, both faces.
        const a = t * 9;
        const e1x = tri[a + 3] - tri[a], e1y = tri[a + 4] - tri[a + 1], e1z = tri[a + 5] - tri[a + 2];
        const e2x = tri[a + 6] - tri[a], e2y = tri[a + 7] - tri[a + 1], e2z = tri[a + 8] - tri[a + 2];
        const px = dy * e2z - dz * e2y, py = dz * e2x - dx * e2z, pz = dx * e2y - dy * e2x;
        const det = e1x * px + e1y * py + e1z * pz;
        if (det > -1e-10 && det < 1e-10) continue;
        const inv = 1 / det;
        const sx = ox - tri[a], sy = oy - tri[a + 1], sz = oz - tri[a + 2];
        const u = (sx * px + sy * py + sz * pz) * inv;
        if (u < -1e-6 || u > 1 + 1e-6) continue;
        const qx = sy * e1z - sz * e1y, qy = sz * e1x - sx * e1z, qz = sx * e1y - sy * e1x;
        const w = (dx * qx + dy * qy + dz * qz) * inv;
        if (w < -1e-6 || u + w > 1 + 1e-6) continue;
        const d = (e2x * qx + e2y * qy + e2z * qz) * inv;
        if (d < 0 || d > hitT) continue;
        hitT = d;
        hitTri = t;
        if (any) return true;
      }
      n++;
    }
    return hitTri >= 0;
  }

  function raycast(origin: THREE.Vector3, dir: THREE.Vector3, maxDistance: number, out: RayHit): boolean {
    out.hit = cast(origin.x, origin.y, origin.z, dir.x, dir.y, dir.z, maxDistance, false, false);
    if (!out.hit) return false;
    out.distance = hitT;
    out.point.copy(dir).multiplyScalar(hitT).add(origin);
    out.normal.fromArray(nrm, hitTri * 3);
    if (out.normal.dot(dir) > 0) out.normal.negate();
    out.surface = SURFACES[surf[hitTri]];
    return true;
  }

  function lineOfSight(a: THREE.Vector3, b: THREE.Vector3): boolean {
    const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z;
    const len = Math.hypot(dx, dy, dz);
    if (len < 1e-6) return true;
    return !cast(a.x, a.y, a.z, dx / len, dy / len, dz / len, len - 1e-4, false, true);
  }

  /* ---------- capsule ---------- */
  function overlap(minX: number, minY: number, minZ: number, maxX: number, maxY: number, maxZ: number): number {
    let total = 0;
    let n = 0;
    while (n < nodes) {
      const b = n * 6;
      if (box[b] > maxX || box[b + 3] < minX || box[b + 1] > maxY || box[b + 4] < minY || box[b + 2] > maxZ || box[b + 5] < minZ) {
        n = skip[n];
        continue;
      }
      for (let t = first[n], end = t + count[n]; t < end; t++) found[total++] = t;
      n++;
    }
    return total;
  }

  const triangle = new THREE.Triangle();
  const onSeg = new THREE.Vector3();
  const onTri = new THREE.Vector3();
  const point = new THREE.Vector3();
  const near = new THREE.Vector3();
  const delta = new THREE.Vector3();
  let best = 0;

  function consider(segX: number, segY: number, segZ: number, x: number, y: number, z: number): void {
    const d = (segX - x) ** 2 + (segY - y) ** 2 + (segZ - z) ** 2;
    if (d < best) {
      best = d;
      onSeg.set(segX, segY, segZ);
      onTri.set(x, y, z);
    }
  }

  /** Closest pair between the vertical segment (x, y0..y1, z) and `triangle`. Returns distance squared. */
  function segmentTriangle(x: number, y0: number, y1: number, z: number): number {
    best = Infinity;
    triangle.closestPointToPoint(point.set(x, y0, z), near);
    consider(x, y0, z, near.x, near.y, near.z);
    triangle.closestPointToPoint(point.set(x, y1, z), near);
    consider(x, y1, z, near.x, near.y, near.z);
    const len = y1 - y0;
    for (let k = 0; k < 3; k++) {
      const a = k === 0 ? triangle.a : k === 1 ? triangle.b : triangle.c;
      const b = k === 0 ? triangle.b : k === 1 ? triangle.c : triangle.a;
      const ex = b.x - a.x, ey = b.y - a.y, ez = b.z - a.z;
      const rx = x - a.x, ry = y0 - a.y, rz = z - a.z;
      const ee = ex * ex + ey * ey + ez * ez;
      const er = ex * rx + ey * ry + ez * rz;
      let s = 0; // along the segment, in metres
      const denom = ee - ey * ey;
      if (len > 0 && denom > 1e-10) s = THREE.MathUtils.clamp((ey * er - ry * ee) / denom, 0, len);
      let u = (er + ey * s) / ee; // along the edge
      if (u < 0 || u > 1) {
        u = u < 0 ? 0 : 1;
        s = THREE.MathUtils.clamp(a.y + ey * u - y0, 0, len);
      }
      consider(x, y0 + s, z, a.x + ex * u, a.y + ey * u, a.z + ez * u);
    }
    // The segment may pierce the face, which none of the above catches.
    const e1x = triangle.b.x - triangle.a.x, e1z = triangle.b.z - triangle.a.z;
    const e2x = triangle.c.x - triangle.a.x, e2z = triangle.c.z - triangle.a.z;
    const det = e1x * e2z - e1z * e2x;
    if (len > 0 && Math.abs(det) > 1e-10) {
      const px = x - triangle.a.x, pz = z - triangle.a.z;
      const u = (px * e2z - pz * e2x) / det;
      const w = (e1x * pz - e1z * px) / det;
      if (u >= 0 && w >= 0 && u + w <= 1) {
        const y = triangle.a.y + u * (triangle.b.y - triangle.a.y) + w * (triangle.c.y - triangle.a.y);
        if (y >= y0 && y <= y1) consider(x, y, z, x, y, z);
      }
    }
    return best;
  }

  /** Walkable face the last resolve() set the body down on, or -1. */
  let support = -1;

  /**
   * Deepest overlap with the body above step height, where the ground probes have no say.
   * Leaves the horizontal direction out of it in `wall` (zero if it is straight overhead).
   */
  const wall = new THREE.Vector2();
  function blocked(body: CapsuleMove, x: number, y: number, z: number): number {
    const r = body.radius;
    const y0 = y + STEP_HEIGHT + r;
    const y1 = Math.max(y0, y + body.height - r);
    const total = overlap(x - r, y0 - r, z - r, x + r, y1 + r, z + r);
    let worst = 0;
    wall.set(0, 0);
    for (let i = 0; i < total; i++) {
      load(found[i]);
      const d2 = segmentTriangle(x, y0, y1, z);
      if (d2 >= (r - FIT) * (r - FIT)) continue;
      const pen = r - Math.sqrt(d2);
      if (pen <= worst) continue;
      worst = pen;
      wall.set(onSeg.x - onTri.x, onSeg.z - onTri.z);
      if (wall.lengthSq() > 1e-8) wall.normalize();
      else wall.set(0, 0);
    }
    return worst;
  }

  function load(t: number): void {
    triangle.a.fromArray(tri, t * 9);
    triangle.b.fromArray(tri, t * 9 + 3);
    triangle.c.fromArray(tri, t * 9 + 6);
  }

  /** Pushes the body out of everything it touches. Returns the deepest overlap still left. */
  function resolve(body: CapsuleMove, grounded: boolean, prevX: number, prevY: number, prevZ: number): number {
    const r = body.radius;
    const p = body.position;
    const vel = body.velocity;
    // Grounded bodies ignore anything below step height: the ground probes carry them over it.
    const lift = grounded ? STEP_HEIGHT : 0;
    let worst = 0;
    support = -1;
    for (let iter = 0; iter < 6; iter++) {
      worst = 0;
      const total = overlap(p.x - r, p.y + lift, p.z - r, p.x + r, p.y + Math.max(body.height, lift + 2 * r), p.z + r);
      for (let i = 0; i < total; i++) {
        const t = found[i];
        load(t);
        const y0 = p.y + lift + r;
        const d2 = segmentTriangle(p.x, y0, Math.max(y0, p.y + body.height - r), p.z);
        if (d2 >= (r - SKIN) * (r - SKIN)) continue;
        const d = Math.sqrt(d2);
        const pen = r - d;
        if (d > 1e-5) delta.subVectors(onSeg, onTri).divideScalar(d);
        else {
          // Dead centre: leave by the side we came from.
          delta.fromArray(nrm, t * 3);
          const side = delta.x * (prevX - triangle.a.x) + delta.y * (prevY + body.height * 0.5 - triangle.a.y) + delta.z * (prevZ - triangle.a.z);
          if (side < 0) delta.negate();
        }
        const flat = Math.hypot(delta.x, delta.z);
        // Grounded bodies are only ever pushed sideways or up. What is straight
        // overhead is left to the headroom check in moveCapsule().
        if (grounded && delta.y < WALKABLE && flat <= 0.2) continue;
        worst = Math.max(worst, pen);
        if (delta.y >= WALKABLE) {
          p.y += pen / delta.y;
          if (vel.y <= 0 && Math.abs(nrm[t * 3 + 1]) >= WALKABLE) support = t;
          if (vel.y < 0) vel.y = 0;
        } else if (grounded) {
          // Walls only ever push sideways, so nobody is squeezed up a ledge or a
          // steep face, or down into the floor by the edge of a ceiling.
          const nx = delta.x / flat, nz = delta.z / flat;
          p.x += (nx * pen) / flat;
          p.z += (nz * pen) / flat;
          const into = vel.x * nx + vel.z * nz;
          if (into < 0) {
            vel.x -= nx * into;
            vel.z -= nz * into;
          }
        } else {
          p.addScaledVector(delta, pen);
          const into = vel.dot(delta);
          if (into < 0) {
            const vy = vel.y;
            vel.addScaledVector(delta, -into);
            if (delta.y > -0.2) vel.y = Math.min(vel.y, Math.max(vy, 0));
          }
          if (delta.y < -0.2 && vel.y > 0) vel.y = 0;
        }
      }
      if (worst === 0) break;
    }
    return worst;
  }

  /**
   * Stands the body on walkable ground: steps up, snaps down, lands. `touched` is
   * a walkable face the rounded bottom came down on: on a slope it rests
   * r * (1 / cos - 1) above the plane under its centre, so that counts as landed.
   */
  function ground(body: CapsuleMove, was: boolean, touched: number): void {
    const p = body.position;
    if (body.velocity.y > 0) {
      body.grounded = false;
      return;
    }
    const stick = was || touched >= 0;
    const from = p.y + STEP_HEIGHT + 0.02;
    const reach = STEP_HEIGHT + 0.02 + (stick ? SNAP : 0.005);
    let top = -Infinity;
    let hit = -1;
    for (let i = 0; i < PROBES.length; i += 2) {
      const dx = PROBES[i] * body.radius;
      const dz = PROBES[i + 1] * body.radius;
      if (!cast(p.x + dx, from, p.z + dz, 0, -1, 0, reach, true, false)) continue;
      const y = from - hitT;
      const t = hitTri * 3;
      // Height of the same plane under the centre, so a slope does not float the body.
      const h = Math.min(y, y + (nrm[t] * dx + nrm[t + 2] * dz) / nrm[t + 1]);
      if (h > top && h <= p.y + STEP_HEIGHT + 0.001) {
        top = h;
        hit = hitTri;
      }
    }
    if (hit < 0 || (!stick && top < p.y - 0.005)) {
      // Resting on an edge the probes slip past: stay where the contact put us.
      if (touched < 0) {
        body.grounded = false;
        return;
      }
      top = p.y;
      hit = touched;
    }
    p.y = top;
    body.velocity.y = 0;
    body.grounded = true;
    body.groundNormal.fromArray(nrm, hit * 3);
    if (body.groundNormal.y < 0) body.groundNormal.negate();
    body.groundSurface = SURFACES[surf[hit]];
  }

  /**
   * The ground probes may have lifted the body into something overhead. If so,
   * the move is refused like a wall: slide along it if that fits, else stay.
   */
  function headroom(body: CapsuleMove, was: boolean, x: number, y: number, z: number): void {
    const p = body.position;
    const after = blocked(body, p.x, p.y, p.z);
    if (after === 0) return;
    const nx = wall.x, nz = wall.y;
    // A body that started out overlapping may still move, as long as it gets no worse.
    const limit = blocked(body, x, y, z) + 1e-4;
    if (after <= limit) return;
    const v = body.velocity;
    let mx = p.x - x;
    let mz = p.z - z;
    const into = mx * nx + mz * nz;
    if (into < 0) {
      mx -= nx * into;
      mz -= nz * into;
    }
    if (was && (nx !== 0 || nz !== 0)) {
      p.set(x + mx, y, z + mz);
      ground(body, true, -1);
      if (body.grounded && blocked(body, p.x, p.y, p.z) <= limit) {
        const vn = v.x * nx + v.z * nz;
        if (vn < 0) {
          v.x -= nx * vn;
          v.z -= nz * vn;
        }
        return;
      }
    }
    // Landing keeps its height; walking goes back to where it was.
    p.set(x, was ? y : p.y, z);
    v.x = v.z = 0;
    ground(body, was, -1);
  }

  function moveCapsule(body: CapsuleMove, dt: number): void {
    const p = body.position;
    const v = body.velocity;
    const travel = Math.max(Math.hypot(v.x, v.z), Math.abs(v.y)) * dt;
    const steps = Math.min(64, Math.max(1, Math.ceil(travel / SUBSTEP)));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const was = body.grounded && v.y <= 1e-4;
      if (was) v.y = 0;
      else body.grounded = false;
      const x = p.x, y = p.y, z = p.z;
      p.addScaledVector(v, h);
      if (resolve(body, was, x, y, z) > 0.05) {
        // Wedged: better to stop than to be squeezed through.
        p.set(x, y, z);
        support = -1;
      }
      ground(body, was, was ? -1 : support);
      if (body.grounded) headroom(body, was, x, y, z);
    }
  }

  return { build, raycast, lineOfSight, moveCapsule };
}
