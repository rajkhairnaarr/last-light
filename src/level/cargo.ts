import * as THREE from 'three';
import { type Colliders, Geo } from './geo';
import { type P3, letters, tarped } from './props';

/**
 * The ship's cargo and deck fittings. Looks only: everything sits inside the collider it stands for.
 * All of it goes into the painted-steel mesh, so none of it costs a draw call.
 */
export const HULL_NAVY: P3 = [0.070, 0.135, 0.240], STEEL: P3 = [0.215, 0.280, 0.375], PALE: P3 = [0.46, 0.52, 0.60], BLACK: P3 = [0.014, 0.019, 0.028];
export const GILT: P3 = [0.66, 0.41, 0.10], SPAR: P3 = [0.115, 0.160, 0.235], PLATE: P3 = [0.105, 0.140, 0.200];
const LINE: P3 = [0.30, 0.34, 0.40], CANVAS: P3 = [0.085, 0.180, 0.290], CAST: P3 = [0.165, 0.215, 0.290];

/** Box with every edge cut back by `c`: the cut catches the light and the eye reads machined steel. 44 triangles. */
export function chamfer(sx: number, sy: number, sz: number, c = 0.035): THREE.BufferGeometry {
  const h = [sx / 2, sy / 2, sz / 2], pos: number[] = [], face: number[] = [];
  const va = new THREE.Vector3(), vb = new THREE.Vector3(), vc = new THREE.Vector3(), n = new THREE.Vector3();
  const tri = (p: number[][], f: number[][]) => {
    va.fromArray(p[0]); vb.fromArray(p[1]); vc.fromArray(p[2]);
    n.subVectors(vc, vb).cross(va.clone().sub(vb));
    const order = n.dot(va.add(vb).add(vc)) >= 0 ? [0, 1, 2] : [0, 2, 1]; // convex and centred: out is away from the middle
    for (const i of order) { pos.push(...p[i]); face.push(...f[i]); }
  };
  const quad = (p: number[][], f: number[][]) => { tri([p[0], p[1], p[2]], [f[0], f[1], f[2]]); tri([p[0], p[2], p[3]], [f[0], f[2], f[3]]); };
  /** The point of the corner (s) that lies on the face of axis a. */
  const at = (a: number, s: number[]) => [0, 1, 2].map((k) => s[k] * (k === a ? h[k] : h[k] - c));
  const BEVEL = [0, 0, 99, 99];
  for (let a = 0; a < 3; a++) {
    const u = a === 0 ? 2 : 0, v = a === 1 ? 2 : 1;
    for (const s of [-1, 1]) {
      const pts = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => { const q = [0, 0, 0]; q[a] = s; q[u] = i; q[v] = j; return at(a, q); });
      quad(pts, pts.map((p) => [p[u], p[v], h[u], h[v]]));
    }
  }
  for (let a = 0; a < 3; a++) {
    const b = (a + 1) % 3, d = (a + 2) % 3;
    for (const sb of [-1, 1]) for (const sd of [-1, 1]) {
      const q = (i: number) => { const s = [0, 0, 0]; s[a] = i; s[b] = sb; s[d] = sd; return s; };
      quad([at(b, q(-1)), at(b, q(1)), at(d, q(1)), at(d, q(-1))], [BEVEL, BEVEL, BEVEL, BEVEL]);
    }
  }
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) tri([at(0, [x, y, z]), at(1, [x, y, z]), at(2, [x, y, z])], [BEVEL, BEVEL, BEVEL]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aFace', new THREE.Float32BufferAttribute(face, 4));
  g.computeVertexNormals();
  return g;
}
/** Chamfered box by centre-bottom. */
function slab(g: Geo, x: number, y: number, z: number, sx: number, sy: number, sz: number, tone: P3, c = 0.03, ry = 0, ground?: number): void {
  g.add(chamfer(sx, sy, sz, c), tone, { x, y: y + sy / 2, z, ry }, ground);
}
/** A detail laid on a face: two triangles where a box would spend twelve. `n` is the way it looks: 'x', '-x', 'y', 'z' or '-z'. */
function skin(g: Geo, n: 'x' | '-x' | 'y' | 'z' | '-z', x: number, y: number, z: number, w: number, h: number, tone: P3): void {
  const q = new THREE.PlaneGeometry(w, h);
  if (n === 'y') q.rotateX(-Math.PI / 2); else if (n === '-z') q.rotateY(Math.PI); else if (n !== 'z') q.rotateY(n === 'x' ? Math.PI / 2 : -Math.PI / 2);
  g.add(q, tone, { x, y, z });
}
/** A flat plate lying on the deck, with seams and puddles from the steel surface. */
export function plate(g: Geo, x: number, y: number, z: number, sx: number, sz: number, tone: P3 = PLATE): void {
  const q = new THREE.PlaneGeometry(sx, sz).rotateX(-Math.PI / 2), p = q.getAttribute('position'), f = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) f.set([p.getX(i), p.getZ(i), sx / 2, sz / 2], i * 4);
  q.setAttribute('aFace', new THREE.BufferAttribute(f, 4));
  g.add(q, tone, { x, y, z });
}
function place(g: Geo, b: Geo, x: number, y: number, z: number, ry: number): void {
  const m = b.merged()!; m.rotateY(ry); m.translate(x, y, z); g.raw(m);
}

/** One steel transit case, standing on local height y. `lid` false leaves off what another case covers. */
function unit(b: Geo, y: number, sx: number, h: number, sz: number, body: P3, strapped: boolean, lid = true): void {
  const hx = sx / 2, hz = sz / 2, K = 0.2, KH = 0.17, field = body.map((v) => v * 0.5) as P3;
  slab(b, 0, y + 0.02, 0, sx - 0.11, h - 0.04, sz - 0.11, body, 0.06, 0, y);
  // Corner castings, with the dark slot a crane hooks into, and the rails between them.
  for (const a of [-1, 1]) for (const c of [-1, 1]) for (const yy of [0, h - KH]) {
    if (yy && !lid) continue;
    b.box(a * (hx - K / 2), y + yy, c * (hz - K / 2), K, KH, K, CAST, 0, false);
    skin(b, c > 0 ? 'z' : '-z', a * (hx - K / 2), y + yy + 0.085, c * (hz + 0.002), 0.09, 0.065, BLACK);
    skin(b, a > 0 ? 'x' : '-x', a * (hx + 0.002), y + yy + 0.085, c * (hz - K / 2), 0.09, 0.065, BLACK);
  }
  for (const yy of [0.02, h - 0.10]) {
    for (const c of [-1, 1]) b.box(0, y + yy, c * (hz - 0.05), sx - K * 1.6, 0.08, 0.07, STEEL, 0, false);
    for (const a of [-1, 1]) b.box(a * (hx - 0.05), y + yy, 0, 0.07, 0.08, sz - K * 1.6, STEEL, 0, false);
  }
  // Two upright ribs a side, and the dark seam of the lid with its latches.
  for (const c of [-1, 1]) {
    const n = c > 0 ? 'z' : '-z';
    skin(b, n, 0, y + h * 0.40, c * (hz - 0.051), sx * 0.62, h * 0.42, field);
    for (const o of [-0.19, 0.19]) skin(b, n, o * sx, y + h / 2, c * (hz - 0.035), 0.085, h - 0.18, STEEL);
    skin(b, n, 0, y + h * 0.70, c * (hz - 0.048), sx - 0.12, 0.03, BLACK);
    skin(b, n, 0, y + h * 0.70, c * (hz - 0.025), 0.17, 0.15, PALE);
    skin(b, n, 0, y + h * 0.70, c * (hz - 0.018), 0.06, 0.09, GILT);
  }
  for (const a of [-1, 1]) {
    const n = a > 0 ? 'x' : '-x';
    skin(b, n, a * (hx - 0.048), y + h * 0.70, 0, sz - 0.12, 0.03, BLACK);
    skin(b, n, a * (hx - 0.051), y + h * 0.40, 0, sz * 0.62, h * 0.42, field);
    // Grab handle.
    skin(b, n, a * (hx - 0.012), y + h * 0.45, 0, sz * 0.34, 0.06, PALE);
  }
  // Ratchet straps over the top and down to the foot.
  if (strapped) for (const o of [-0.34, 0.34]) {
    skin(b, 'y', o * sx, y + h + 0.004, 0, 0.085, sz + 0.012, BLACK);
    for (const c of [-1, 1]) skin(b, c > 0 ? 'z' : '-z', o * sx, y + h / 2, c * (hz + 0.005), 0.085, h - 0.02, BLACK);
    skin(b, 'z', o * sx, y + h * 0.32, hz + 0.012, 0.11, 0.13, PALE);
  }
}

/** Stands where a wooden crate stood, on the same collider. Tall ones are two cases stacked. */
export function steelCase(g: Geo, col: Colliders, x: number, z: number, y: number, sx: number, h: number, sz: number, ry: number, body: P3 = HULL_NAVY): void {
  const b = new Geo();
  if (h > 1.5) { unit(b, 0, sx, h / 2, sz, body, false, false); unit(b, h / 2, sx, h / 2, sz, STEEL.map((v) => v * 0.62) as P3, true); }
  else unit(b, 0, sx, h, sz, body, true);
  place(g, b, x, y, z, ry);
  col.box(x, y, z, sx, h, sz, 'metal', ry);
}

/** A case under a lashed tarpaulin. */
export function tarpCase(g: Geo, col: Colliders, x: number, z: number, y: number, sx: number, h: number, sz: number, ry: number, seed: number): void {
  tarped(g, x, y, z, sx * 0.93, h * 0.955, sz * 0.93, ry, seed, CANVAS, PALE);
  const b = new Geo();
  // Pallet under it, and the eyes the lashings are made fast to.
  slab(b, 0, 0, 0, sx + 0.02, 0.07, sz + 0.02, STEEL, 0.02);
  for (const a of [-1, 1]) for (const c of [-1, 1]) b.box(a * (sx / 2 - 0.07), 0.06, c * (sz / 2 - 0.07), 0.12, 0.09, 0.12, PALE, 0, false);
  place(g, b, x, y, z, ry);
  col.box(x, y, z, sx, h, sz, 'wood', ry);
}

/** Corrugated wall: from x0 to x1 at depth z (local), facing +z or -z. */
function corrugated(x0: number, x1: number, y0: number, y1: number, z: number, out: number, period: number): THREE.BufferGeometry {
  const n = Math.max(1, Math.round((x1 - x0) / period)), w = (x1 - x0) / n, pts: [number, number][] = [[x0, z]];
  for (let i = 0; i < n; i++) {
    const a = x0 + i * w;
    pts.push([a + w * 0.34, z], [a + w * 0.5, z - out * 0.075], [a + w * 0.84, z - out * 0.075], [a + w, z]);
  }
  const pos: number[] = [], face: number[] = [], col: number[] = [], FOLD = [1.25, 1.9, 0.52, 0.72];
  for (let i = 0; i + 1 < pts.length; i++) {
    const [ax, az] = pts[i], [bx, bz] = pts[i + 1];
    const q = [[ax, y0, az], [bx, y0, bz], [bx, y1, bz], [ax, y1, az]];
    for (const k of out > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) { pos.push(...q[k]); face.push(q[k][0], q[k][1], 99, 99); col.push(FOLD[i % 4], FOLD[i % 4], FOLD[i % 4]); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aFace', new THREE.Float32BufferAttribute(face, 4));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.computeVertexNormals();
  return g;
}

/**
 * Shipping container, 6.1 x 2.55 x 2.4: corrugated steel in a welded frame, castings, locked doors.
 * Centre-bottom, length along x before rotation; the doors are at the local -x end if `flip`, else +x.
 */
export function container(g: Geo, x: number, y: number, z: number, ry: number, body: P3, mark = ''): void {
  const L = 6.1, W = 2.4, H = 2.55, hx = L / 2, hz = W / 2, b = new Geo();
  const frame = body.map((v) => v * 1.9 + 0.035) as P3, dim = body.map((v) => v * 0.55) as P3;
  b.box(0, 0.06, 0, L - 0.2, H - 0.12, W - 0.24, dim); // the dark inside of each fold
  for (const s of [-1, 1]) {
    b.add(corrugated(-hx + 0.16, hx - 0.16, 0.19, H - 0.15, s * (hz - 0.035), s, 0.44), body, undefined, 0);
    for (const a of [-1, 1]) slab(b, a * (hx - 0.09), 0.18, s * (hz - 0.085), 0.16, H - 0.34, 0.15, frame, 0.03, 0, 0);
    slab(b, 0, 0, s * (hz - 0.075), L - 0.36, 0.2, 0.13, frame, 0.03);
    slab(b, 0, H - 0.16, s * (hz - 0.075), L - 0.36, 0.15, 0.13, frame, 0.03);
  }
  for (const a of [-1, 1]) {
    for (const yy of [0, H - 0.16]) b.box(a * (hx - 0.07), yy, 0, 0.11, 0.155, W - 0.36, frame, 0, false);
    for (const s of [-1, 1]) for (const yy of [0, H - 0.19]) {
      b.box(a * (hx - 0.11), yy, s * (hz - 0.11), 0.22, 0.19, 0.22, STEEL, 0, false);
      skin(b, s > 0 ? 'z' : '-z', a * (hx - 0.11), yy + 0.095, s * (hz + 0.002), 0.11, 0.075, BLACK);
      skin(b, a > 0 ? 'x' : '-x', a * (hx + 0.002), yy + 0.095, s * (hz - 0.11), 0.11, 0.075, BLACK);
    }
  }
  // Roof: pressed ridges.
  b.box(0, H - 0.09, 0, L - 0.14, 0.07, W - 0.14, body, 0, false);
  for (let i = 0; i < 7; i++) b.box(-2.4 + i * 0.8, H - 0.03, 0, 0.24, 0.022, W - 0.4, frame, 0, false);
  // Closed end.
  const end = corrugated(-hz + 0.17, hz - 0.17, 0.19, H - 0.15, hx - 0.05, 1, 0.4).rotateY(-Math.PI / 2);
  b.add(end, body, undefined, 0);
  // Doors: two leaves, four locking bars with their cams, handles and hinges.
  for (const s of [-1, 1]) {
    slab(b, hx - 0.085, 0.17, s * 0.515, 0.07, H - 0.34, 1.0, body, 0.025, 0, 0);
    for (const o of [0.27, 0.74]) {
      const at = s * o;
      b.bar([hx - 0.022, 0.1, at], [hx - 0.022, H - 0.1, at], 0.024, PALE, 6);
      for (const yy of [0.2, H - 0.26]) b.box(hx - 0.035, yy, at, 0.05, 0.09, 0.11, STEEL, 0, false);
      b.box(hx - 0.012, 1.05 + (o > 0.5 ? 0.12 : 0), at + s * 0.12, 0.022, 0.055, 0.32, PALE, 0, false);
    }
    for (const yy of [0.35, 1.25, 2.1]) skin(b, 'x', hx - 0.02, yy, s * 1.0, 0.09, 0.14, STEEL);
  }
  if (mark) for (const s of [-1, 1]) {
    // Stencilled on a plate across the folds.
    b.box(s * 1.45, 1.42, s * (hz - 0.022), 1.75, 0.66, 0.03, frame, 0, false);
    letters(b, mark, new THREE.Vector3(s * 0.79 + (s > 0 ? 0 : -0.02), 1.52, s * (hz - 0.002)), new THREE.Vector3(s, 0, 0), new THREE.Vector3(0, 1, 0), 0.46, PALE);
    b.box(s * 1.45, 1.30, s * (hz - 0.014), 1.75, 0.05, 0.028, GILT, 0, false);
  }
  place(g, b, x, y, z, ry);
}

/** The cargo hatch: a ribbed coaming, four lift-off steel covers clamped down on it. Top at 1.12, as its collider. */
export function hatch(g: Geo, x: number, y: number, z: number): void {
  const b = new Geo(), W = 3.8, L = 6.6, n = 4, gap = 0.05, pl = (L - gap * (n - 1)) / n;
  slab(b, 0, 0, 0, 3.52, 0.76, 6.34, HULL_NAVY, 0.05, 0, 0);
  b.box(0, 0.74, 0, 3.58, 0.14, 6.42, BLACK, 0, false); // the seal, in shadow
  slab(b, 0, 0, 0, 3.66, 0.09, 6.48, STEEL, 0.03);
  slab(b, 0, 0.66, 0, 3.66, 0.10, 6.48, STEEL, 0.03);
  // Brackets up the sides, and the clamps that hold the covers.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const at = -2.65 + i * 1.06;
      b.add(new THREE.BoxGeometry(0.09, 0.62, 0.11), STEEL, { x: s * 1.79, y: 0.38, z: at, rz: s * 0.10 }, 0);
      b.box(s * 1.885, 0.66, at + 0.53 * (i < 5 ? 1 : 0), 0.04, 0.30, 0.11, PALE, 0, false);
    }
    for (let i = 0; i < 3; i++) slab(b, -1.15 + i * 1.15, 0.09, s * 3.19, 0.10, 0.58, 0.10, STEEL, 0.025, 0, 0);
    b.box(s * 1.765, 0.19, 0, 0.012, 0.055, 6.2, GILT, 0, false);
  }
  for (let i = 0; i < n; i++) {
    const at = -L / 2 + pl / 2 + i * (pl + gap);
    slab(b, 0, 0.82, at, W, 0.285, pl, STEEL.map((v) => v * 0.72) as P3, 0.055);
    // Pressed field with two stiffeners, and a lifting eye in each corner.
    plate(b, 0, 1.108, at, W - 0.42, pl - 0.34, PLATE);
    for (const s of [-1, 1]) {
      b.box(s * 0.62, 1.102, at, 0.13, 0.016, pl - 0.42, STEEL, 0, false);
      for (const c of [-1, 1]) { skin(b, 'y', s * (W / 2 - 0.16), 1.112, at + c * (pl / 2 - 0.15), 0.15, 0.15, PALE); skin(b, 'y', s * (W / 2 - 0.16), 1.116, at + c * (pl / 2 - 0.15), 0.08, 0.08, BLACK); }
    }
  }
  place(g, b, x, y, z, 0);
}

/** Twin mooring bollards on a bed plate. `along` is the line through the two, along z. */
export function bollard(g: Geo, x: number, y: number, z: number): void {
  slab(g, x, y, z - 0.3, 0.36, 0.07, 0.96, STEEL, 0.025);
  const profile = [[0.17, 0], [0.17, 0.05], [0.125, 0.11], [0.115, 0.40], [0.17, 0.48], [0.17, 0.55], [0.12, 0.60], [0.001, 0.61]].map(([r, h]) => new THREE.Vector2(r, h));
  for (const o of [0, -0.6]) {
    g.add(new THREE.LatheGeometry(profile, 10), STEEL, { x, y: y + 0.01, z: z + o }, y);
  }
  // A line turned up on it in a figure of eight.
  for (let i = 0; i < 2; i++) for (const [o, s] of [[0, 1], [-0.6, -1]] as const) g.add(new THREE.TorusGeometry(0.15, 0.036, 3, 9).rotateX(Math.PI / 2 + s * 0.16), LINE, { x, y: y + 0.19 + i * 0.065, z: z + o });
}

/** Mushroom vent. */
export function vent(g: Geo, x: number, y: number, z: number): void {
  const at = (p: number[][]) => p.map(([r, h]) => new THREE.Vector2(r, h));
  g.add(new THREE.LatheGeometry(at([[0.27, 0], [0.27, 0.07], [0.2, 0.11], [0.2, 0.86]]), 12), HULL_NAVY, { x, y, z }, y);
  g.add(new THREE.LatheGeometry(at([[0.2, 0.86], [0.37, 0.93], [0.37, 1.0], [0.28, 1.08], [0.12, 1.12], [0.001, 1.125]]), 12), STEEL, { x, y, z });
  g.add(new THREE.TorusGeometry(0.37, 0.022, 4, 12).rotateX(Math.PI / 2), PALE, { x, y: y + 0.965, z });
  g.add(new THREE.CylinderGeometry(0.36, 0.21, 0.05, 12, 1, true), BLACK, { x, y: y + 0.90, z });
}

/** Rope flaked down in a flat spiral, two turns deep, with its end led away. */
export function ropeCoil(g: Geo, x: number, y: number, z: number, r: number, tone: P3 = LINE): void {
  const pts: THREE.Vector3[] = [];
  const turn = (from: number, to: number, turns: number, h: number) => {
    const n = Math.round(turns * 7);
    for (let i = 0; i < n; i++) { const t = i / n, a = t * turns * Math.PI * 2, q = from + (to - from) * t; pts.push(new THREE.Vector3(x + Math.cos(a) * q, y + h, z + Math.sin(a) * q)); }
  };
  turn(r * 0.45, r * 1.05, 2.0, 0.045); turn(r, r * 0.6, 1.0, 0.12);
  pts.push(new THREE.Vector3(x + r * 1.3, y + 0.10, z + r * 0.2), new THREE.Vector3(x + r * 2.0, y + 0.045, z + r * 0.85));
  g.add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), Math.round(pts.length * 1.5), 0.048, 3), tone);
}

/** Stud-link chain: each link long, turned a quarter from the last, hanging in a shallow sag. */
export function chain(g: Geo, a: P3, b: P3, sag: number, tone: P3 = STEEL): void {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), along = B.clone().sub(A), n = Math.ceil(along.length() / 0.21);
  const at = (t: number) => A.clone().addScaledVector(along, t).setY(A.y + along.y * t - sag * Math.sin(t * Math.PI));
  const q = new THREE.Quaternion(), e = new THREE.Euler(), m = new THREE.Matrix4(), X = new THREE.Vector3(1, 0, 0);
  for (let i = 0; i < n; i++) {
    const p = at((i + 0.5) / n), d = at((i + 1) / n).sub(at(i / n)).normalize();
    const link = new THREE.TorusGeometry(0.09, 0.033, 3, 6).scale(1.65, 1, 1).rotateX(i % 2 ? Math.PI / 2 : 0.25);
    q.setFromUnitVectors(X, d);
    link.applyMatrix4(m.makeRotationFromEuler(e.setFromQuaternion(q)).setPosition(p));
    g.add(link, tone);
  }
}

/** A yard crossing the mast at (0, y, z): tapered, collared, slung from above, with a block at each end. */
export function yard(g: Geo, y: number, z: number, half: number, r: number, mast: number): void {
  g.cyl(0, y - 0.16, z, mast + 0.075, 0.32, STEEL, 9);
  for (const s of [-1, 1]) {
    g.bar([0, y, z], [s * half, y, z], r * 1.15, SPAR, 7, r * 0.55);
    g.bar([s * half * 0.93, y, z], [s * (half + 0.02), y, z], r * 0.85, PALE, 7);
    g.bar([s * half * 0.45, y, z], [s * half * 0.52, y, z], r * 1.15, STEEL, 7);
    // Lift to the mast, and a sheave block hung under the end.
    g.bar([s * half * 0.93, y + r, z], [0, y + half * 0.55, z], 0.018, BLACK, 3);
    g.bar([s * half * 0.9, y, z], [s * half * 0.9, y - 0.34, z], 0.016, BLACK, 3);
    slab(g, s * half * 0.9, y - 0.56, z, 0.14, 0.24, 0.10, STEEL, 0.035);
  }
}

/** Steel bands round a tapering mast standing at (0, *, z). */
export function bands(g: Geo, z: number, y0: number, y1: number, r0: number, r1: number, at: number[]): void {
  for (const y of at) g.cyl(0, y, z, r0 + ((r1 - r0) * (y - y0)) / (y1 - y0) + 0.035, 0.12, STEEL, 9);
}
