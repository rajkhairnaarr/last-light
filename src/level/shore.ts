import * as THREE from 'three';
import { type Colliders, Geo, keepTriangles } from './geo';
import { hash2, lerp, noise2, ridge2, smooth } from './noise';

/** Skerry that carries the lighthouse, out toward the sun. */
export const LIGHT_ROCK = { x: -44, z: -120, top: 14 };

/** Waterline x at a given z. */
const COAST: [number, number][] = [[-64, 24], [-58, 17], [-52, 14.6], [-46, 14.8], [-40, 14.2], [-33, 16.2], [-26, 17.6], [-20, 15.2], [-14, 14.6], [-8, 16.5], [0, 20]];
export function coastX(z: number): number {
  if (z <= COAST[0][0]) return COAST[0][1];
  for (let i = 0; i + 1 < COAST.length; i++) {
    const [a, xa] = COAST[i], [b, xb] = COAST[i + 1];
    if (z <= b) return lerp(xa, xb, smooth(a, b, z));
  }
  return COAST[COAST.length - 1][1];
}

/** Tide pools: x, z, radius. Ankle deep, level, walkable. */
export const POOLS: [number, number, number][] = [[19.6, -25.4, 1.25], [25.2, -27.0, 1.9], [27.6, -16.8, 1.25], [31.3, -29.0, 1.5], [18.6, -51.0, 1.2], [21.6, -41.8, 1.7], [28.4, -44.2, 1.3], [38.9, -10.9, 1.9]];
const levels: number[] = [];
const poolLevel = (i: number): number => (levels[i] ??= Math.min(...[0, 1, 2, 3, 4, 5].map((k) => rawHeight(POOLS[i][0] + Math.cos(k * 1.047) * POOLS[i][2] * 0.9, POOLS[i][1] + Math.sin(k * 1.047) * POOLS[i][2] * 0.9))));
/** Ground height of the shoreline. The one source for mesh, collider and prop placement. */
export function shoreHeight(x: number, z: number): number {
  let h = rawHeight(x, z);
  for (let i = 0; i < POOLS.length; i++) {
    const [px, pz, r] = POOLS[i], d = Math.hypot(x - px, z - pz);
    if (d < r * 1.7) h = lerp(h, poolLevel(i), smooth(r * 1.7, r * 0.95, d));
  }
  return h;
}
function rawHeight(x: number, z: number): number {
  const d = x - coastX(z);
  let h = d < 0 ? d * 0.55 : 0.95 * Math.tanh(d / 2.6) + 0.06 * d;
  h += (noise2(x / 6.5, z / 6.5, 41) - 0.5) * 0.7 * smooth(0, 4, d);
  h += (ridge2(x / 3.1 + z / 9, z / 4.2, 42) - 0.5) * 0.26 * smooth(-1, 3, d);
  // A low rise before the arch: whoever stands on it is cut out against the glow.
  h += 1.15 * Math.exp(-((x - 28) ** 2 + (z + 33.4) ** 2) / 15);
  // Rises to the cliff foot.
  h += 0.35 * Math.max(0, x - 35.5) ** 1.35;
  // Level with the dock edge, and with the plank landing from the ship.
  const dock = smooth(-12.5, -6.2, z) * smooth(15.5, 18, x);
  h = lerp(h, 1.6, dock);
  if (z > -6) h -= (z + 6) * 0.9 * (1 - smooth(34, 38, x));
  const pad = 1 - smooth(1.6, 4.6, Math.hypot(x - 17.6, z + 17));
  return lerp(h, 1.5, pad);
}

/** Displaced boulder standing at (x, z). Returns geometry with UVs in metres. */
export function rockGeometry(x: number, y: number, z: number, sx: number, sy: number, sz: number, seed: number, detail: number, tone = 0.2, flat = false): THREE.BufferGeometry {
  const g = new THREE.IcosahedronGeometry(1, detail);
  const p = g.getAttribute('position') as THREE.BufferAttribute;
  const uv = new Float32Array(p.count * 2), col = new Float32Array(p.count * 3), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i).normalize();
    // Broken facets: clip the sphere by a few planes, then roughen.
    let r = 1.12;
    for (let k = 0; k < 9; k++) {
      const a = hash2(k, seed, 3) * 6.283, e = (hash2(k, seed, 4) - 0.35) * 1.5;
      const nx = Math.cos(a) * Math.cos(e), ny = Math.sin(e), nz = Math.sin(a) * Math.cos(e);
      const c = v.x * nx + v.y * ny + v.z * nz;
      if (c > 0.05) r = Math.min(r, (0.72 + 0.25 * hash2(k, seed, 5)) / c);
    }
    r *= 0.94 + 0.13 * noise2(v.x * 3 + seed, v.y * 4 + v.z * 3, seed);
    // Split faces and knocked corners, for the eye only: the coarse collision shape is left alone.
    if (detail > 1) r *= 1 - 0.10 * ridge2(v.x * 2.3 + v.z * 1.1 + seed, v.y * 2.1 - v.z * 0.8, seed + 5) ** 3 - 0.045 * ridge2(v.x * 5.1 + seed, v.y * 4.7 + v.z * 3.9, seed + 6) ** 2;
    // Rocks one can climb get a level top.
    if (flat && v.y * r > 0.74) r = (0.74 + (v.y * r - 0.74) * 0.12) / v.y;
    const px = v.x * r * sx, py = v.y * r * sy, pz = v.z * r * sz;
    p.setXYZ(i, x + px, y + py, z + pz);
    // Seen from above and the side alike: slanted planar metres, no stretched caps.
    uv.set([px * 0.8 + pz * 0.6 + x, (y + py) + (pz * 0.8 - px * 0.6) * 0.75 + z], i * 2);
    const t = tone * 1.25 * (0.62 + 0.38 * smooth(-0.35, 0.45, v.y)), w = hash2(seed, 7, 2) * 0.1;
    col.set([t * (0.98 + w), t, t * (1.0 - w)], i * 3);
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(Array.from({ length: p.count }, (_, i) => i));
  g.computeVertexNormals();
  if (detail > 1) smoothNormals(g);
  return g;
}

/** Rocks that hang in the air, places to fly to: x, height of the level top, z, radius. Outside the frame of the hero views, or small and far in them. */
export const FLOATERS: [number, number, number, number][] = [[-3.6, 9.5, 30, 2.1], [3.4, 16, 21.5, 2.3], [4.2, 13.6, -7.4, 2.0], [22.4, 12.6, 16.6, 2.5], [29.2, 17, 13, 2.3], [22, 14.4, -11, 2.6]];
/** Level grassy top, a keel of rock below. */
function floater([x, top, z, r]: [number, number, number, number], seed: number, detail: number): THREE.BufferGeometry {
  const sy = r * 0.62, y = top - sy * 0.76, g = rockGeometry(x, y, z, r, sy, r, seed, detail, 0.2, true), p = g.getAttribute('position'), c = g.getAttribute('color'), n = g.getAttribute('normal');
  for (let i = 0; i < p.count; i++) {
    const down = Math.min(Math.max((y - p.getY(i)) / sy, 0), 1), k = 1 - 0.62 * down ** 1.4;
    const green = smooth(0.55, 0.9, n.getY(i)) * smooth(top - 0.5 * sy, top - 0.15 * sy, p.getY(i));
    p.setXYZ(i, x + (p.getX(i) - x) * k, p.getY(i) - down * down * sy * 1.3, z + (p.getZ(i) - z) * k);
    c.setXYZ(i, c.getX(i) * (1 - green) + 0.15 * green, c.getY(i) * (1 - green) + 0.18 * green, c.getZ(i) * (1 - green) + 0.07 * green);
  }
  return g;
}

/** Averages normals of coincident vertices, keeping creases above ~50 degrees. */
function smoothNormals(g: THREE.BufferGeometry): void {
  const p = g.getAttribute('position'), n = g.getAttribute('normal') as THREE.BufferAttribute, map = new Map<string, number[]>();
  for (let i = 0; i < p.count; i++) {
    const k = `${Math.round(p.getX(i) * 200)},${Math.round(p.getY(i) * 200)},${Math.round(p.getZ(i) * 200)}`;
    const l = map.get(k); if (l) l.push(i); else map.set(k, [i]);
  }
  const src = Float32Array.from(n.array as Float32Array);
  for (const l of map.values()) for (const i of l) {
    let x = 0, y = 0, z = 0;
    for (const j of l) if (src[i * 3] * src[j * 3] + src[i * 3 + 1] * src[j * 3 + 1] + src[i * 3 + 2] * src[j * 3 + 2] > 0.62) { x += src[j * 3]; y += src[j * 3 + 1]; z += src[j * 3 + 2]; }
    const len = Math.hypot(x, y, z) || 1;
    n.setXYZ(i, x / len, y / len, z / len);
  }
}

/** Cover rocks: x, z, half sizes. Tall ones hide a standing man. */
export const BOULDERS: [number, number, number, number, number, 'tall' | 'low'][] = [
  [23.0, -13.5, 1.5, 1.15, 1.2, 'low'], [32.2, -16.0, 1.7, 2.4, 1.5, 'tall'], [20.8, -21.5, 1.4, 1.2, 1.1, 'low'],
  [26.0, -21.5, 1.3, 1.2, 1.3, 'low'], [30.8, -21.2, 1.7, 2.6, 1.6, 'tall'], [22.2, -28.5, 1.5, 1.2, 1.2, 'low'],
  [24.6, -33.2, 1.4, 1.3, 1.1, 'low'], [18.6, -31.2, 1.1, 2.3, 1.2, 'tall'], [23.6, -45.5, 1.5, 1.25, 1.2, 'low'],
  [29.8, -47.5, 1.9, 2.6, 1.7, 'tall'], [23.4, -50.4, 1.2, 1.15, 1.1, 'low'], [25.4, -53.0, 1.7, 2.3, 1.4, 'tall'],
  // The lookout: one jump up from the tall rock beside it, and all of the canyon in front.
  [34.8, -14.6, 1.5, 3.3, 1.5, 'tall'],
];

/** Drops what is buried in the ground or deep under water. */
const unearth = (g: THREE.BufferGeometry): THREE.BufferGeometry => keepTriangles(g, (a, b, c) => {
  const sunk = (p: THREE.Vector3) => p.y < shoreHeight(p.x, p.z) - 0.3 || p.y < -1.3;
  return !(sunk(a) && sunk(b) && sunk(c));
});

export function buildShore(stone: Geo, rock: Geo, ground: Geo, col: Colliders): void {
  // Ground.
  const x0 = 10, x1 = 46, z0 = -66, z1 = 24, step = 0.75;
  const nx = Math.round((x1 - x0) / step), nz = Math.round((z1 - z0) / step);
  // Not under the dock, not out at sea.
  ground.raw(keepTriangles(terrain(x0, z0, nx, nz, step, true), (a, b, c) => Math.max(a.y, b.y, c.y) > -1.3
    && !([a, b, c].every((p) => p.x > 15.6 && p.x < 35 && p.z > -5 && p.z < 19.4))));
  const c = terrain(14, -62, 24, 60, 1, false);
  col.add(c, 'rock');

  let seed = 100;
  for (const [x, z, sx, sy, sz, kind] of BOULDERS) {
    const y = shoreHeight(x, z) + (kind === 'tall' ? sy * 0.35 : 0);
    stone.raw(unearth(rockGeometry(x, y, z, sx, sy, sz, seed, 4, 0.19, true)));
    col.add(rockGeometry(x, y, z, sx * 0.97, sy, sz * 0.97, seed, 3, 0.2, true), 'rock');
    seed++;
  }
  stone.cast(false);
  FLOATERS.forEach((f, i) => { stone.raw(floater(f, 700 + i, 4)); col.add(floater(f, 700 + i, 3), 'rock'); });
  // Talus at the cliff foot and teeth in the shallows. Outside the walkable area.
  stone.cast(false);
  for (let i = 0; i < 34; i++) {
    const z = -62 + i * 2.6 + hash2(i, 1, 8) * 1.5, s = 1.2 + hash2(i, 2, 8) * 2.4, x = 38.6 + hash2(i, 3, 8) * 3;
    stone.raw(unearth(rockGeometry(x, shoreHeight(Math.min(x, 40), Math.min(z, -6)) * 0.5 + 0.6, z, s * 1.2, s, s, 200 + i, s > 2.4 ? 3 : 2, 0.17)));
  }
  for (let i = 0; i < 26; i++) {
    const z = -63 + i * 2.1, s = 0.4 + hash2(i, 5, 8) ** 2 * 1.5, x = coastX(z) - 0.8 - hash2(i, 6, 8) * 3;
    if (Math.abs(z + 17) < 2.5 || (z < -44) || z > -9) continue;
    stone.raw(unearth(rockGeometry(x, -0.1, z, s * 1.3, s, s, 300 + i, 2, 0.13)));
  }
  // Loose stones in drifts: ankle high, only for the eye.
  for (let i = 0; i < 210; i++) {
    const k = Math.floor(i / 9), cx = 18 + hash2(k, 1, 9) * 17, cz = -57 + hash2(k, 2, 9) * 48;
    const x = cx + (hash2(i, 3, 9) - 0.5) * 4.5, z = cz + (hash2(i, 4, 9) - 0.5) * 4.5, s = 0.07 + 0.24 * hash2(i, 5, 9) ** 3;
    if (x < coastX(z) - 0.5 || x > 38 || Math.hypot(x - 17.6, z + 17) < 3.4) continue;
    stone.raw(rockGeometry(x, shoreHeight(x, z) + s * 0.25, z, s * 1.35, s * 0.8, s, 500 + i, s > 0.14 ? 1 : 0, 0.14 + 0.12 * hash2(i, 6, 9)));
  }
  arch(rock, col);
  rock.cast(false);
  // The lighthouse stands on this one: see spectacle.ts.
  const L = LIGHT_ROCK;
  rock.raw(sweep([[L.x, -4, L.z, 11], [L.x + 0.6, 4, L.z, 8.6], [L.x - 0.3, 10, L.z, 6.6], [L.x, L.top - 1, L.z, 5.2], [L.x, L.top, L.z, 0.1]], 405, 22, 20, 0.2));
  // Needles offshore: depth markers between the ship and the mouth.
  for (const [x, z, r, h, s] of [[7, -110, 6, 36, 401], [-14, -152, 9, 27, 402], [21, -86, 4.5, 15, 403], [13, -150, 9, 48, 404]] as const) needle(rock, x, z, r, h, s);
}

function terrain(x0: number, z0: number, nx: number, nz: number, step: number, fine: boolean): THREE.BufferGeometry {
  const g = new THREE.PlaneGeometry(nx * step, nz * step, nx, nz).rotateX(-Math.PI / 2).translate(x0 + (nx * step) / 2, 0, z0 + (nz * step) / 2);
  const p = g.getAttribute('position'), lay = new Float32Array(p.count * 3), col = new Float32Array(p.count * 3);
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), z = p.getZ(i), h = shoreHeight(x, z);
    p.setY(i, h + (fine ? (ridge2(x / 1.3 + z / 5, z / 1.7, 43) - 0.5) * 0.07 : 0));
    let pool = 0, churn = 0;
    POOLS.forEach(([px, pz, r], k) => { const f = 1 - Math.hypot(x - px, z - pz) / (2 * r); if (f > pool) { pool = f; churn = k === POOLS.length - 1 ? 1 : 0; } });
    // Rocks shade the sand they stand in and collect pebbles.
    let near = 9;
    for (const [bx, bz, sx, , sz] of BOULDERS) near = Math.min(near, Math.hypot((x - bx) / sx, (z - bz) / sz) * Math.min(sx, sz) - Math.min(sx, sz));
    for (const [bx, bz, r] of [[17.4, -37.7, 2.9], [34.2, -38, 4.2]]) near = Math.min(near, Math.hypot(x - bx, z - bz) - r);
    const band = 0.72 * Math.exp(-(((h - 0.72) / 0.16) ** 2)) + 0.6 * Math.exp(-(((h - 1.55) / 0.08) ** 2)) * noise2(x / 4, z / 7, 47);
    lay.set([pool, Math.max(band, 0.62 * Math.exp(-Math.max(near, 0) * 1.1), 0.8 * smooth(35, 38, x), 0.55 * Math.exp(-(((pool - 0.36) / 0.09) ** 2))), churn * smooth(0.1, 0.4, pool)], i * 3);
    const t = (0.80 + 0.32 * noise2(x / 5, z / 5, 45)) * (1 - 0.5 * Math.exp(-Math.max(near, 0) * 1.6)), w = noise2(x / 9, z / 9, 46) * 0.06;
    col.set([t * (0.46 + w), t * 0.375, t * (0.275 - w * 0.5)], i * 3);
  }
  g.deleteAttribute('uv');
  g.setAttribute('aGround', new THREE.BufferAttribute(lay, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

/** Swept rock around a curve with changing radius. */
function sweep(pts: [number, number, number, number][], seed: number, segs: number, sides: number, tone: number): THREE.BufferGeometry {
  const curve = new THREE.CatmullRomCurve3(pts.map(([x, y, z]) => new THREE.Vector3(x, y, z)));
  const pos: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
  const T = new THREE.Vector3(), N = new THREE.Vector3(), B = new THREE.Vector3(0, 0, 1), P = new THREE.Vector3();
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, f = t * (pts.length - 1), k = Math.min(pts.length - 2, Math.floor(f));
    const r = lerp(pts[k][3], pts[k + 1][3], smooth(0, 1, f - k));
    curve.getPoint(t, P); curve.getTangent(t, T);
    N.crossVectors(B, T).normalize();
    for (let j = 0; j <= sides; j++) {
      const a = (j % sides) / sides * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      // World-anchored relief: vertical streaks regardless of the sweep direction.
      const wx = P.x + N.x * c * r, wy = P.y + N.y * c * r, wz = P.z + s * r;
      const d = (ridge2((wx + wz * 1.3) / 3.4 + wy * 0.05, wy / 11, seed) - 0.5) * 0.62 + (ridge2((wx - wz) / 1.3, wy / 4.5, seed + 1) - 0.5) * 0.26 + (noise2(wx / 5, wy / 5 + wz / 5, seed + 2) - 0.5) * 0.5;
      // Beds step in and out, as on the walls.
      const yb = wy / 2.3 + (wx + wz) * 0.06 + noise2(wx / 6, wy / 7, seed + 4) * 1.4, fb = yb - Math.floor(yb);
      const step = (hash2(Math.floor(yb), 8, seed) - 0.5) * 0.10 + 0.07 * (smooth(0.1, 0.85, fb) - smooth(0.85, 1, fb));
      const q = r * (1 + d * 0.5 + step) * (1 + 0.16 * Math.abs(c) ** 6);
      pos.push(P.x + N.x * c * q, P.y + N.y * c * q, P.z + s * q * 0.9);
      uv.push((j / sides) * r * 6.28 + wx * 0.1, wy);
      const bedN = Math.floor(wy / 2.3 + (wx + wz) * 0.06 + noise2(wx / 6, wy / 7, seed + 4) * 1.4), w = (hash2(bedN, 6, seed) - 0.4) * 0.16;
      const tt = tone * 1.7 * (0.78 + 0.4 * hash2(bedN, 5, seed)) * (0.8 + 0.4 * noise2(wx / 3, wy / 6, seed + 3));
      col.push(tt * (1.02 + w), tt, tt * (0.96 - w));
    }
  }
  const w = sides + 1;
  for (let i = 0; i < segs; i++) for (let j = 0; j < sides; j++) { const a = i * w + j, b = a + 1, c = a + w, d = c + 1; idx.push(a, b, c, b, d, c); }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** The landmark: a sea arch over the path to the boat. Clear opening about 8 m wide and 9 m high. */
function arch(rock: Geo, col: Colliders): void {
  const z = -38;
  rock.raw(sweep([[17.2, -2, z + 0.5, 3.0], [17.6, 3, z + 0.3, 2.5], [18.4, 8.5, z, 2.2], [21.4, 13.6, z - 0.2, 2.5], [26.4, 15.0, z - 0.4, 2.9], [31.2, 12.6, z - 0.4, 3.3], [33.8, 6.5, z, 3.6], [34.8, -2, z + 0.4, 4.4]], 61, 56, 28, 0.2));
  col.cyl(17.4, -1, z + 0.3, 2.75, 10, 'rock', 9);
  col.cyl(34.2, -1, z, 4.0, 10, 'rock', 9);
  col.box(25.8, 10.5, z, 17, 5, 4.6, 'rock');
}

function needle(rock: Geo, x: number, z: number, r: number, h: number, seed: number): void {
  rock.raw(sweep([[x, -3, z, r * 1.3], [x + r * 0.16, h * 0.22, z, r * 1.0], [x - r * 0.05, h * 0.5, z, r * 0.86], [x - r * 0.18, h * 0.76, z, r * 0.62], [x + r * 0.05, h * 0.93, z, r * 0.42], [x + r * 0.12, h, z, 0.05]], seed, 34, 18, 0.17));
}
