import * as THREE from 'three';
import { GIANT_HAND } from '../level/giant';
import { ATMO_GLSL, atmoFlash, atmoUniforms } from './atmosphere';
import { rockRelief } from './relief';

/**
 * The end of the world, and the one thing against it. On the horizon a drowned city burns under lightning;
 * through the storm a single shaft of gold falls into the god's open hand. Five draws, no lights, no shadows.
 */

/** Where the city stands: middle of the ring, nearest and furthest tower, and the arc from the north toward the west, in radians. */
const CITY = { x: -40, z: -120, near: 340, far: 620, from: 0.16, to: 2.15, towers: 100 };
/** The shaft: from the break in the clouds to the palm. */
export const SHAFT = { top: new THREE.Vector3(-44, 205, -160), foot: new THREE.Vector3(GIANT_HAND.x, 8, GIANT_HAND.z + 3) };
const FIRES = [0.3, 0.47, 0.72, 0.86, 1.32, 1.5, 1.72, 1.95];
const SUN = 0.61;

/** The eye the city was composed for, and its frame: metres ahead of it and to the right. */
const EYE = new THREE.Vector3(-172, 0, -60), AHEAD = new THREE.Vector3(-0.993, 0, 0.118), RIGHT = new THREE.Vector3(-0.118, 0, -0.993);
const FACE_EYE = Math.atan2(-AHEAD.x, -AHEAD.z);
const at = (ahead: number, right: number, y = 0) => new THREE.Vector3(EYE.x + AHEAD.x * ahead + RIGHT.x * right, y, EYE.z + AHEAD.z * ahead + RIGHT.z * right);

const FACADE = 0, SLAB = 1, METAL = 2;
type Plan = [number, number][];
/** Footprints, wound so that every wall faces out. */
const rect = (w: number, d: number, x = 0): Plan => [[x - w / 2, d / 2], [x + w / 2, d / 2], [x + w / 2, -d / 2], [x - w / 2, -d / 2]];
const oct = (w: number, d: number): Plan => {
  const c = Math.min(w, d) * 0.29, x = w / 2, z = d / 2;
  return [[-x + c, z], [x - c, z], [x, z - c], [x, -z + c], [x - c, -z], [-x + c, -z], [-x, -z + c], [-x, z - c]];
};
/** A place where the skin is gone: which wall, from where to where along it (0..1), from what height to what. */
interface Hole { side: number; from: number; to: number; y0: number; y1: number }
interface Shell { jag?: number; cols?: number; holes?: Hole[]; burn?: number; seat?: number; style?: number }
/** `along` is set for a fire in a wall: its sill runs that way, `size` wide. Without it, a fire behind a broken top. */
interface Flame { at: THREE.Vector3; size: number; along?: THREE.Vector3 }

/**
 * Ruined towers: walls with ragged tops and bites out of them, bare floors and columns where the skin is gone.
 * `aF`: metres round the wall, metres up, width of a bay, the tower's number. `aB`: how hard it burns, at what height, what it is, facade style.
 */
function builder(rnd: () => number) {
  const pos: number[] = [], af: number[] = [], ab: number[] = [], index: number[] = [], flames: Flame[] = [];
  const frame = new THREE.Matrix4(), v = new THREE.Vector3(), q = new THREE.Quaternion(), tip = new THREE.Quaternion(), one = new THREE.Vector3(1, 1, 1);
  let id = 0, burn = 0, seat = 0, style = 0, bay = 3;
  const vert = (x: number, y: number, z: number, u: number, kind: number) => {
    v.set(x, y, z).applyMatrix4(frame);
    pos.push(v.x, v.y, v.z); af.push(u, y, bay, id); ab.push(burn, seat, kind, style);
    return pos.length / 3 - 1;
  };
  const quad = (a: number, b: number, c: number, d: number) => index.push(a, b, c, a, c, d);
  /** Stand the next pieces here: `yaw` 0 faces the eye, `lean` tips toward the right of its view. */
  const stand = (p: THREE.Vector3, yaw: number, lean = 0, nod = 0) => {
    q.setFromAxisAngle(AHEAD, lean).multiply(tip.setFromAxisAngle(RIGHT, nod)).multiply(tip.setFromAxisAngle(v.set(0, 1, 0), FACE_EYE + yaw));
    frame.compose(p, q, one);
    id = rnd();
  };
  const set = (b: number, s: number, st: number) => { burn = b; seat = s; style = st; bay = [2.6, 4.5, 2.2, 3.4][st]; };
  const flame = (x: number, y: number, z: number, size: number, along?: THREE.Vector3) => flames.push({ at: new THREE.Vector3(x, y, z).applyMatrix4(frame), size, along: along?.transformDirection(frame) });

  /** One floor: a thin plate with a torn outline. */
  const slab = (plan: Plan, y: number, thick: number, torn: number) => {
    const r = plan.map(() => 1 + 0.02 - torn * rnd() ** 2), n = plan.length;
    const lo = plan.map(([x, z], i) => vert(x * r[i], y, z * r[i], x, SLAB)), hi = plan.map(([x, z], i) => vert(x * r[i], y + thick, z * r[i], x, SLAB));
    for (let i = 0; i < n; i++) { const j = (i + 1) % n; quad(lo[i], lo[j], hi[j], hi[i]); }
    for (let i = 2; i < n; i++) index.push(lo[0], lo[i], lo[i - 1], hi[0], hi[i - 1], hi[i]);
  };
  /** A square bar from one point to another, thinner at the far end if asked. */
  const bar = (a: number[], b: number[], r: number, kind = METAL, r1 = r) => {
    const A = new THREE.Vector3(...a), d = new THREE.Vector3(...b).sub(A).normalize();
    const s = new THREE.Vector3(d.y, d.z, d.x).cross(d).normalize(), t = d.clone().cross(s);
    const ring = (p: number[], w: number) => [[1, 0], [0, 1], [-1, 0], [0, -1]].map(([i, j]) => vert(p[0] + (s.x * i + t.x * j) * w, p[1] + (s.y * i + t.y * j) * w, p[2] + (s.z * i + t.z * j) * w, p[0], kind));
    const lo = ring(a, r), hi = ring(b, r1);
    for (let i = 0; i < 4; i++) { const j = (i + 1) % 4; quad(lo[i], lo[j], hi[j], hi[i]); }
  };
  /** Walls from y0 to y1. A jagged top leaves the floors standing above the walls. */
  const shell = (plan: Plan, y0: number, y1: number, { jag = 0, cols = 1, holes = [], burn: b = 0, seat: s = 0, style: st = 0 }: Shell) => {
    set(b, s, st);
    let u = 0;
    plan.forEach(([x, z], side) => {
      const [nx, nz] = plan[(side + 1) % plan.length], len = Math.hypot(nx - x, nz - z), n = Math.max(1, Math.round((cols * len) / 20));
      const nOut = [-(nz - z) / len, (nx - x) / len];
      for (let c = 0; c < n; c++) {
        const k0 = c / n, k1 = (c + 1) / n, mid = (k0 + k1) / 2, top0 = y1 - jag * rnd(), top1 = y1 - jag * rnd();
        const cut = holes.filter((h) => h.side === side && mid > h.from && mid < h.to).sort((a, b) => a.y0 - b.y0);
        const px = (k: number) => x + (nx - x) * k, pz = (k: number) => z + (nz - z) * k;
        const piece = (a0: number, a1: number, b0: number, b1: number) => quad(
          vert(px(k0), a0, pz(k0), u + len * k0, FACADE), vert(px(k1), a1, pz(k1), u + len * k1, FACADE),
          vert(px(k1), b1, pz(k1), u + len * k1, FACADE), vert(px(k0), b0, pz(k0), u + len * k0, FACADE));
        let a0 = y0, a1 = y0;
        for (const h of cut) {
          const b0 = h.y0 + (rnd() - 0.5) * 7, b1 = h.y0 + (rnd() - 0.5) * 7;
          piece(a0, a1, b0, b1);
          a0 = h.y1 + (rnd() - 0.5) * 9; a1 = h.y1 + (rnd() - 0.5) * 9;
        }
        piece(a0, a1, Math.max(top0, a0), Math.max(top1, a1));
      }
      // Fire out of the windows: each stands on a floor edge and is a few bays wide.
      if (b > 0) {
        const sill = (k: number, y: number) => {
          const wide = Math.min(len * 0.5, bay * (2 + rnd() * 2)), m = Math.min(1 - wide / len / 2, Math.max(wide / len / 2, k));
          flame(x + (nx - x) * m + nOut[0] * 0.5, Math.round(y / 4) * 4 + 0.7, z + (nz - z) * m + nOut[1] * 0.5, wide, new THREE.Vector3(nx - x, 0, nz - z));
        };
        for (const h of holes) if (h.side === side) for (let k = 0; k < 2; k++) sill(h.from + (h.to - h.from) * rnd(), h.y0 + (k ? 8 : 0));
        if (rnd() < 0.5 * b && s < y1 - jag) sill(rnd(), s + (rnd() - 0.5) * 16);
      }
      u += len;
    });
    for (const h of holes) {
      for (let y = Math.ceil((h.y0 - 4) / 4) * 4; y < h.y1 + 4; y += 4) slab(plan, y, 0.7, 0.16);
      const [x, z] = plan[h.side], [nx, nz] = plan[(h.side + 1) % plan.length];
      for (let k = h.from + 0.06; k < h.to; k += 0.13 + rnd() * 0.1) {
        const cx = (x + (nx - x) * k) * 0.93, cz = (z + (nz - z) * k) * 0.93;
        bar([cx, h.y0 - 5, cz], [cx + (rnd() - 0.5) * 2, h.y1 + 5, cz], 0.5, METAL);
      }
    }
    if (!jag) { slab(plan, y1 - 0.4, 1.2, 0); return; }
    for (let y = Math.ceil((y1 - jag) / 4) * 4, k = 0; y < y1 - 2; y += 4, k++) slab(plan, y, 0.7, 0.12 + 0.75 * Math.min(1, (k * 4) / jag));
    plan.forEach(([x, z], i) => { if (plan.length < 6 || i % 2 === 0) bar([x * 0.92, y1 - jag, z * 0.92], [x * 0.92 + (rnd() - 0.5) * 2, y1 + rnd() * 9 - 3, z * 0.92], 0.55, SLAB, 0.3); });
    if (b > 0 && Math.abs(y1 - s) < 30) for (let k = 0; k < 4; k++) {
      const [x, z] = plan[(rnd() * plan.length) | 0];
      flame(x * (0.2 + 0.6 * rnd()), y1 - jag * 0.8 - 2 + 4 * ((rnd() * jag * 0.18) | 0), z * (0.2 + 0.6 * rnd()), 11 + rnd() * 9);
    }
  };
  /** A mast that has been bent over. */
  const antenna = (x: number, y: number, z: number, h: number) => {
    const bend = (rnd() - 0.5) * h * 0.7;
    bar([x, y, z], [x, y + h * 0.6, z], 0.8, METAL, 0.45);
    bar([x, y + h * 0.6, z], [x + bend, y + h * 0.88, z], 0.45, METAL, 0.3);
    bar([x - 2, y + h * 0.4, z], [x + 2, y + h * 0.4, z], 0.3);
  };
  /** Open steelwork between two points: chords and zigzag braces. */
  const lattice = (a: number[], b: number[], w: number, bays: number) => {
    const p = (k: number, i: number) => [a[0] + (b[0] - a[0]) * k + (i === 1 ? w : i === 2 ? -w : 0), a[1] + (b[1] - a[1]) * k + (i === 0 ? w : -w * 0.6), a[2] + (b[2] - a[2]) * k];
    for (let i = 0; i < 3; i++) bar(p(0, i), p(1, i), 0.45);
    for (let k = 0; k < bays; k++) { bar(p(k / bays, k % 2), p((k + 1) / bays, (k + 1) % 2), 0.28); bar(p(k / bays, 0), p((k + 1) / bays, 2), 0.28); }
  };
  const geometry = () => {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('aF', new THREE.Float32BufferAttribute(af, 4));
    g.setAttribute('aB', new THREE.Float32BufferAttribute(ab, 4));
    g.setIndex(index);
    return g;
  };
  return { stand, set, shell, slab, bar, antenna, lattice, geometry, flames };
}
type Builder = ReturnType<typeof builder>;

/** The towers close enough to read, placed by hand for the eye. */
function downtown(b: Builder, rnd: () => number): void {
  // The landmark: three setbacks and a torn crown, burning from a wound in its side.
  b.stand(at(292, 26), 0.42);
  b.shell(oct(44, 40), -14, 58, { cols: 3, style: 0, burn: 0.55, seat: 20, holes: [{ side: 0, from: 0, to: 0.7, y0: 14, y1: 28 }] });
  b.slab(oct(48, 44), 57, 2, 0);
  b.shell(oct(33, 30), 58, 114, { cols: 3, style: 0, burn: 1, seat: 82, holes: [{ side: 0, from: 0.3, to: 1, y0: 74, y1: 94 }, { side: 4, from: 0, to: 0.7, y0: 76, y1: 96 }] });
  b.slab(oct(37, 34), 113, 2, 0);
  for (const x of [-12, -4, 4, 12]) b.bar([x, 58, 15.5], [x, 120, 15.5], 0.8, SLAB, 0.5);
  b.shell(oct(23, 22), 114, 166, { jag: 24, cols: 3, style: 0, burn: 0.45, seat: 140 });
  b.antenna(3, 150, 0, 40);
  // The one that fell against it.
  b.stand(at(278, -34), 0.3, 0.29);
  b.shell(rect(23, 21), -14, 112, { jag: 16, cols: 4, style: 2, burn: 0.9, seat: 98, holes: [{ side: 0, from: 0.4, to: 1, y0: 46, y1: 62 }] });
  // Snapped off, its head hanging from the break.
  const snapped = at(222, -72);
  b.stand(snapped, -0.45);
  b.shell(rect(28, 24), -14, 76, { jag: 18, cols: 5, style: 1, burn: 1, seat: 62, holes: [{ side: 0, from: 0.1, to: 0.5, y0: 26, y1: 38 }] });
  b.stand(snapped.clone().addScaledVector(RIGHT, 5).addScaledVector(AHEAD, -6).setY(67), -0.15, 2.72);
  b.shell(rect(23, 19, -5), 0, 38, { cols: 4, style: 1, jag: 14 });
  for (let y = 0; y < 12; y += 4) b.slab(rect(23, 19, -5), -y, 0.7, 0.5);
  for (let x = -15; x < 8; x += 4) b.bar([x, 2, 8], [x * 1.3, -10 - rnd() * 12, 8], 0.3, METAL, 0.2);
  b.bar([-4, 30, 0], [-6, 50, 0], 0.6, METAL, 0.3);
  b.stand(snapped, -0.45);
  for (let i = 0; i < 7; i++) b.bar([6 + i * 1.3, 60 + rnd() * 8, 13 - i], [15 + rnd() * 8, 56 + rnd() * 14, 14 - i], 0.45, METAL, 0.3);
  // A long slab, gutted: the fire nearest to the eye.
  b.stand(at(232, 50), 0.22);
  b.shell(rect(44, 16), -14, 54, { jag: 20, cols: 7, style: 1, burn: 1, seat: 24, holes: [{ side: 0, from: 0.14, to: 0.4, y0: 16, y1: 34 }, { side: 0, from: 0.68, to: 0.86, y0: 8, y1: 20 }, { side: 2, from: 0.6, to: 0.9, y0: 18, y1: 34 }] });
  // Art deco, stepped back to a needle.
  b.stand(at(285, 98), -0.55);
  [[30, -14, 46], [23, 46, 70], [16, 70, 90], [10, 90, 104]].forEach(([w, y0, y1], i) => {
    b.shell(rect(w, w * 0.85), y0, y1, { cols: 2, style: 3, burn: i === 1 ? 0.8 : 0, seat: 58, jag: i === 3 ? 7 : 0 });
    for (const x of [-0.5, 0.5]) b.bar([x * w, y0 < 0 ? 0 : y0, w * 0.43], [x * w, y1 + 4, w * 0.43], 0.9, SLAB, 0.4);
  });
  b.antenna(0, 100, 0, 30);
  // Twins and the bridge between them.
  b.stand(at(370, 140), 0.1);
  b.shell(rect(19, 19, -18), -14, 126, { cols: 2, style: 2, jag: 4 });
  b.shell(rect(19, 19, 18), -14, 112, { jag: 24, cols: 3, style: 2, burn: 0.9, seat: 90 });
  b.set(0, 0, 2);
  b.slab(rect(20, 7), 68, 6, 0);
  b.antenna(-18, 124, 0, 28);
  // Round shouldered, far left.
  b.stand(at(330, -118), 0.2, -0.04);
  b.shell(oct(32, 30), -14, 108, { jag: 15, cols: 3, style: 1, burn: 0.7, seat: 36, holes: [{ side: 1, from: 0, to: 1, y0: 68, y1: 82 }] });
  b.antenna(-4, 94, 0, 34);
  // Black, near, and broken open: the edges of the frame.
  b.stand(at(178, -108), 0.5, 0.05);
  b.shell(rect(26, 22), -14, 92, { jag: 30, cols: 5, style: 3, holes: [{ side: 0, from: 0.55, to: 1, y0: 40, y1: 56 }, { side: 2, from: 0, to: 0.45, y0: 40, y1: 56 }] });
  b.stand(at(196, 122), -0.35, -0.07);
  b.shell(oct(28, 26), -14, 68, { jag: 26, cols: 4, style: 0, burn: 0.5, seat: 12 });
  // The quarter behind: tall ghosts in the wet air.
  ([[430, -215, 92], [470, -150, 128], [425, -55, 74], [520, -20, 172], [450, 75, 104], [500, 122, 150], [440, 210, 96], [540, 250, 134], [560, -95, 120]] as const).forEach(([ahead, right, h], i) => {
    b.stand(at(ahead, right), rnd() - 0.5, i === 2 ? -0.2 : 0);
    const o: Shell = { cols: 2, style: i % 4, burn: i % 3 === 1 ? 0.8 : 0, seat: h * 0.4 };
    b.shell(i % 2 ? oct(30, 28) : rect(30, 24), -14, h * 0.66, { ...o, jag: i % 4 === 2 ? 14 : 0 });
    if (i % 4 !== 2) b.shell(rect(19, 17, (rnd() - 0.5) * 8), h * 0.66, h, { ...o, jag: i % 2 ? 16 : 0 });
    if (i % 2 === 0) b.antenna(0, h - 8, 0, 26);
  });

  // The crane: mast still up, jib folded down into the sea.
  b.stand(at(204, -8), 0);
  b.set(0, 0, 0);
  b.lattice([0, -6, 0], [3, 50, 0], 1.7, 9);
  b.lattice([3, 50, 0], [32, 17, 4], 1.4, 8);
  b.lattice([3, 50, 0], [-11, 54, -2], 1.2, 3);
  b.bar([3, 50, 0], [3, 60, 0], 0.5);
  b.bar([3, 60, 0], [-11, 54, -2], 0.22);
  b.bar([3, 60, 0], [17, 34, 2], 0.22);
  b.bar([22, 29, 3], [22, 12, 3], 0.18);

  // The bridge: two pylons, a deck that ends in mid air and its last span in the water.
  b.stand(at(168, -48), 0);
  b.set(0, 0, 0);
  const deck = (x0: number, y0: number, x1: number, y1: number) => { b.bar([x0, y0, 0], [x1, y1, 0], 1.3, SLAB); b.bar([x0, y0 + 1.6, 4], [x1, y1 + 1.6, 4], 0.25); };
  deck(-60, 11, 8, 11); deck(8, 11, 26, 9); deck(31, 6, 56, -3);
  for (const x of [-30, 14]) {
    for (const z of [-4, 4]) b.bar([x, -8, z * 1.4], [x, 36, z * 0.6], 1.3, SLAB, 0.8);
    for (const y of [24, 34]) b.bar([x, y, -4], [x, y, 4], 0.7, SLAB);
  }
  const cable = (pts: number[][]) => pts.slice(1).forEach((p, i) => { b.bar([pts[i][0], pts[i][1], 0], [p[0], p[1], 0], 0.28); if (p[1] > 16) b.bar([p[0], p[1], 0], [p[0], 11, 0], 0.13); });
  cable([[-60, 16], [-45, 23], [-30, 36], [-19, 22], [-8, 16], [3, 22], [14, 36], [20, 24], [24, 11], [26, -2]]);
}

/** The ring of the city behind: plainer, and paler with every metre. */
function skyline(b: Builder, rnd: () => number): void {
  const p = new THREE.Vector3();
  for (let i = 0; i < CITY.towers; i++) {
    const a = CITY.from + (CITY.to - CITY.from) * ((i + rnd()) / CITY.towers), r = CITY.near + (CITY.far - CITY.near) * rnd() ** 0.8;
    p.set(CITY.x - Math.sin(a) * r, 0, CITY.z - Math.cos(a) * r);
    // Low where the sun stands, so it burns on the skyline and not behind it.
    const low = THREE.MathUtils.smoothstep(Math.abs(a - SUN), 0.05, 0.2), h = (26 + 105 * rnd() ** 2.2) * (0.42 + 0.58 * low);
    const w = 13 + rnd() * 14, d = 13 + rnd() * 14, burn = Math.max(0, 1 - Math.min(...FIRES.map((f) => Math.abs(f - a))) / 0.08);
    const lean = (rnd() - 0.5) * (rnd() < 0.2 ? 0.45 : 0.06), style = (rnd() * 4) | 0, kind = rnd(), jag = rnd() < 0.55 ? 6 + h * 0.18 * rnd() : 0;
    // Keep clear of the ground the near towers stand on.
    const ex = p.x - EYE.x, ez = p.z - EYE.z, ahead = ex * AHEAD.x + ez * AHEAD.z, right = ex * RIGHT.x + ez * RIGHT.z;
    if (ahead > 60 && ahead < 410 && Math.abs(right) < 0.66 * ahead) continue;
    b.stand(p, rnd() * 1.6 - 0.8, lean);
    const o: Shell = { jag, cols: jag ? 2 : 1, style, burn, seat: h * (0.25 + 0.6 * rnd()) };
    if (kind < 0.3 && h > 55) {
      b.shell(rect(w * 1.3, d * 1.3), -14, h * 0.45, { ...o, jag: 0 });
      b.shell(rect(w, d), h * 0.45, h * 0.75, { ...o, jag: 0 });
      b.shell(rect(w * 0.6, d * 0.6), h * 0.75, h, o);
    } else b.shell(kind < 0.5 ? oct(w * 1.15, d * 1.15) : rect(w, d), -14, h, o);
    if (rnd() < 0.3) b.antenna(0, h - jag * 0.6, 0, 14 + rnd() * 20);
  }
}

const CITY_VERT = /* glsl */ `
  attribute vec4 aF, aB; varying vec3 vW, vAir; varying vec4 vF, vB;
  ${ATMO_GLSL}
  void main() {
    vF = aF; vB = aB; vW = position; vAir = atmoHazeG(normalize(position - cameraPosition), 0.85);
    gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
  }`;

const CITY_FRAG = /* glsl */ `
  varying vec3 vW, vAir; varying vec4 vF, vB; uniform float uTime; uniform sampler2D uNoise; uniform vec3 uSunDir;
  float hash(vec2 p) { return fract(sin(dot(p, vec2(12.99, 78.23))) * 43758.5); }
  /* 1 between lo and hi, edges one pixel wide. */
  float band(float f, float lo, float hi, float w) { return clamp((f - lo) / w + 0.5, 0.0, 1.0) * clamp((hi - f) / w + 0.5, 0.0, 1.0); }
  vec3 blaze(float g) { return mix(vec3(0.85, 0.10, 0.0), vec3(1.7, 0.50, 0.012), smoothstep(0.15, 0.9, g)) * g + vec3(1.2, 0.95, 0.22) * smoothstep(1.0, 2.0, g); }
  void main() {
    vec3 V = normalize(cameraPosition - vW), N = normalize(cross(dFdx(vW), dFdy(vW)));
    float u = vF.x, v = vF.y, bay = vF.z, seed = vF.w, burn = vB.x, dy = v - vB.y;
    int kind = int(vB.z + 0.5), style = int(vB.w + 0.5);
    // Cold light from high in the north, so two walls of a tower never match.
    float key = max(dot(N, normalize(vec3(0.35, 0.45, -0.82))), 0.0);
    vec3 wall = vec3(0.0035, 0.0085, 0.026) * (0.45 + 2.4 * key), c = wall, em = vec3(0.0);
    float big = texture2D(uNoise, vec2(u * 0.0065 + seed * 7.0, v * 0.0085 + seed)).a;
    float flick = texture2D(uNoise, vec2(u * 0.035 + seed, v * 0.03 - uTime * 0.14)).a;
    float lick = smoothstep(0.32, 0.68, texture2D(uNoise, vec2(u * 0.11 - seed, v * 0.07 - uTime * 0.45)).a);
    float reach = dy > 0.0 ? 20.0 : 11.0, heat = burn * exp(-dy * dy / (reach * reach));
    float wet = texture2D(uNoise, vec2(u * 0.05 + seed, v * 0.004)).a;
    float spec = pow(max(dot(reflect(-V, N), normalize(vec3(uSunDir.x, 0.4, uSunDir.z))), 0.0), 5.0);
    // Whole storeys and whole bays stay dead, so no row of lights runs across a tower.
    float alive = step(0.34, hash(vec2(floor(v / 4.0), seed * 57.0))) * step(0.36, hash(vec2(floor(u / (bay * 2.0) + 0.37 * floor(v / 12.0)), seed * 31.0)));
    float dim = 0.05 + 0.95 * alive;
    if (kind == 0 && !gl_FrontFacing) {
      // Inside, seen through a bite: black floors, lit where it burns.
      c = vec3(0.002, 0.004, 0.011);
      em = blaze(heat * lick * (0.2 + 0.9 * flick) * (1.0 - 0.8 * fract(v / 4.0))) * dim;
    } else if (kind == 0) {
      vec2 q = vec2(u / bay, v / 4.0), cell = floor(q), f = fract(q), w = fwidth(q) + 1e-4;
      vec4 b = style == 0 ? vec4(0.24, 0.80, 0.06, 0.97) : style == 1 ? vec4(0.03, 0.97, 0.36, 0.92) : style == 2 ? vec4(0.07, 0.93, 0.10, 0.93) : vec4(0.24, 0.76, 0.26, 0.82);
      float far = smoothstep(0.28, 0.75, max(w.x, w.y)), avg = (b.y - b.x) * (b.w - b.z);
      // The room behind: shifted against the frame as the eye moves, which gives the reveal its depth.
      vec3 T = normalize(cross(vec3(0.0, 1.0, 0.0), N));
      vec2 rf = f - vec2(dot(V, T), V.y) / max(dot(V, N), 0.3) * 1.1 / vec2(bay, 4.0);
      float glass = mix(band(f.x, b.x, b.y, w.x) * band(f.y, b.z, b.w, w.y), avg, far);
      float room = band(rf.x, b.x, b.y, w.x) * band(rf.y, b.z, b.w, w.y);
      float h = hash(cell + seed * 91.0);
      vec3 pane = vec3(0.0015, 0.0035, 0.011) + vAir * (0.04 + 0.42 * smoothstep(0.40, 0.72, texture2D(uNoise, vec2(u * 0.014 + v * 0.004, v * 0.011 + seed)).a)) * step(0.16, h) * (0.6 + 0.6 * h);
      wall *= style == 0 ? 1.9 : style == 1 ? 1.7 : style == 2 ? 1.0 : 1.35;
      // Fins and floor bands catch the light on their edges.
      if (style == 0) wall *= 1.0 + 0.9 * (1.0 - far) * band(f.x, 0.0, 0.11, w.x);
      if (style == 1) wall *= 1.0 + 0.9 * (1.0 - far) * band(f.y, 0.24, 0.34, w.y);
      c = mix(wall, pane, glass);
      c = mix(c, wall * 2.6, glass * (1.0 - room) * (1.0 - far) * 0.7);
      // Great stretches of skin torn off: only the floor edges are left.
      float torn = smoothstep(0.585, 0.605, big + 0.10 * (hash(floor(q / vec2(2.0, 1.0)) + seed) - 0.5));
      c = mix(c, mix(vec3(0.001, 0.0025, 0.008), wall * 2.4, mix(band(f.y, 0.0, 0.14, w.y), 0.14, far)), torn);
      float soot = smoothstep(0.0, 6.0, dy) * exp(-max(dy, 0.0) / 34.0) * burn * smoothstep(0.36, 0.60, texture2D(uNoise, vec2(u * 0.06, v * 0.006 + seed)).a);
      c *= 1.0 - 0.85 * soot;
      c += vec3(0.05, 0.095, 0.19) * spec * smoothstep(0.35, 0.75, wet) * (1.0 - torn) + vAir * 0.10 * pow(1.0 - abs(dot(N, V)), 3.0);
      // Rooms alight: hottest at the floor, licking upward.
      float own = heat * (0.05 + 1.6 * hash(floor((cell + vec2(floor(seed * 7.0), 0.0)) / vec2(2.0, 1.0)) + seed * 13.0));
      float glow = (0.10 + 1.35 * pow(clamp(1.0 - rf.y, 0.0, 1.0), 2.2)) * (0.15 + 1.5 * lick) * (0.45 + hash(cell + seed * 5.0));
      float lit = smoothstep(0.46, 0.62, own) * mix(room, avg * 0.8, far);
      // Where it is fiercest there is no frame left, only a ragged mouth of fire.
      float mouth = smoothstep(0.80, 1.00, heat * (flick * 1.9 + 0.05)) * (1.0 - 0.6 * mix(band(f.y, 0.0, 0.12, w.y), 0.12, far));
      float burning = max(lit * alive, mouth * (0.25 + 0.75 * alive));
      c *= 1.0 - burning;
      em = blaze(glow) * burning * (0.55 + 0.9 * smoothstep(0.3, 0.7, big + flick - 0.5));
    } else if (kind == 1) {
      c = wall * 1.5;
      // Floors are lit from the fire below them.
      float patchy = smoothstep(0.38, 0.66, texture2D(uNoise, vec2((vW.x + vW.z) * 0.021, v * 0.05 - uTime * 0.05)).a);
      em = blaze(heat * patchy * (0.25 + 1.1 * lick) * (V.y < 0.0 && abs(N.y) > 0.5 ? 0.85 : 0.3)) * dim;
    } else c = wall * 0.5 + vec3(0.05, 0.095, 0.19) * spec * 0.6;
    // Firelight spilling over the walls around and above.
    float spill = burn * exp(-pow((dy - 6.0) / 17.0, 2.0)) * smoothstep(0.34, 0.72, flick);
    em += vec3(0.55, 0.095, 0.0) * spill * spill * (kind == 0 && gl_FrontFacing ? 0.55 : 0.25);
    // Layer upon layer of wet air, thickest at the water.
    float d = distance(vW, cameraPosition);
    float air = clamp(0.05 + 0.80 * smoothstep(170.0, 640.0, d) + 0.30 * exp(-max(vW.y, 0.0) / 11.0) * smoothstep(100.0, 320.0, d), 0.0, 0.90);
    gl_FragColor = vec4(mix(c, vAir * 0.9, air) + em * (1.0 - 0.55 * air), 1.0);
  }`;

/**
 * Flames, the glow they throw on the air, their streaks on the sea, the towers' dark image in it and the embers: one draw.
 * Premultiplied, so light adds (alpha 0) and the dark water covers. `b`: which, its number. `t`: the way a sill runs.
 */
const FIRE_VERT = /* glsl */ `
  attribute vec4 a; attribute vec2 b; attribute vec3 t; varying vec2 vP; varying float vK, vS, vL; uniform float uTime;
  void main() {
    vec3 at = a.xyz, w;
    vec2 to = normalize(cameraPosition.xz - at.xz + vec2(1e-4));
    vec3 side = vec3(-to.y, 0.0, to.x), near = vec3(to.x, 0.0, to.y), wind = vec3(0.118, 0.0, 0.993);
    float far = length(cameraPosition.xz - at.xz), x = position.x, y = position.y;
    vP = vec2(x * 2.0, y); vK = b.x; vS = b.y; vL = 0.0;
    if (b.x < 0.5) w = at + near * 1.5 + side * (x * a.w * (0.6 + 0.8 * b.y) + y * y * a.w * 0.45) + vec3(0.0, (y - 0.08) * a.w * (1.5 + 1.1 * fract(b.y * 7.0)), 0.0);
    else if (b.x < 1.5) w = at - near * 26.0 + side * x * a.w * 2.6 + vec3(0.0, (y - 0.4) * a.w * 2.0, 0.0);
    else if (b.x < 2.5) {
      vL = y * far * (0.45 + 0.3 * fract(b.y * 5.0));
      w = vec3(at.x, 0.4, at.z) + near * vL + side * x * a.w * 2.0;
    } else if (b.x < 3.5) {
      float k = fract(uTime * (0.035 + 0.045 * b.y) + b.y * 17.0);
      vL = k;
      w = at + vec3(sin(k * 9.0 + b.y * 40.0) * 6.0, k * (34.0 + 40.0 * b.y), 0.0) + side * k * 22.0 + side * x * a.w + vec3(0.0, y * a.w * 1.6, 0.0);
    } else if (b.x < 4.5) w = at + t * x * a.w + wind * y * y * a.w * 0.22 + vec3(0.0, y * (6.5 + 4.5 * b.y), 0.0);
    else {
      vL = y * 100.0;
      w = vec3(at.x, 0.2, at.z) + near * (vL - 4.0) + side * x * a.w;
    }
    gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  }`;

const FIRE_FRAG = /* glsl */ `
  varying vec2 vP; varying float vK, vS, vL; uniform float uTime; uniform sampler2D uNoise;
  void main() {
    float x = vP.x, y = vP.y, cover = 0.0; vec3 c;
    if (vK < 0.5) {
      float n = texture2D(uNoise, vec2(x * 0.17 + vS, y * 0.26 - uTime * 0.36)).a, n2 = texture2D(uNoise, vec2(x * 0.42 - vS, y * 0.6 - uTime * 0.7)).a;
      float n3 = texture2D(uNoise, vec2(x * 0.9 + vS * 3.0 + (n - 0.5) * 0.4, y * 0.9 - uTime * 1.25)).a;
      float bent = x + (n - 0.5) * 2.6 * y + (n2 - 0.5) * 0.8, wide = 0.75 * sqrt(clamp(y * 6.0 + 0.5, 0.0, 1.0)) * (1.0 - y * 0.75);
      float body = 1.0 - abs(bent) / max(wide, 0.01) + (n2 - 0.5) * 3.0 * (0.25 + y) + (n3 - 0.5) * 4.0 * (0.15 + y) - y * 0.3;
      float e = smoothstep(0.05, 0.40, body) * smoothstep(1.0, 0.6, y) * smoothstep(1.0, 0.7, abs(x));
      c = mix(vec3(1.0, 0.13, 0.0), vec3(2.4, 0.95, 0.07), smoothstep(0.4, 1.4, body - y * 0.6)) * e * 0.8;
    } else if (vK < 1.5) {
      vec2 p = vec2(x, (y - 0.4) * 2.0);
      float r = dot(p, p), n = texture2D(uNoise, vec2(x * 0.22 + vS, y * 0.3 - uTime * 0.03)).a;
      c = vec3(0.34, 0.060, 0.0) * exp(-r * 3.5) * smoothstep(1.0, 0.5, r) * (0.3 + 1.4 * n) * smoothstep(0.0, 0.2, y);
    } else if (vK < 2.5) {
      float n = texture2D(uNoise, vec2(vS, vL * 0.012 - uTime * 0.02)).a, n2 = texture2D(uNoise, vec2(vS + 0.4, vL * 0.047 + uTime * 0.05)).a;
      float off = x + clamp((n2 - 0.5) * 1.8 + (n - 0.5) * 0.9, -0.55, 0.55);
      float e = smoothstep(0.45, 0.0, abs(off)) * smoothstep(1.0, 0.6, abs(x)) * smoothstep(0.36, 0.66, n2 * 0.75 + n * 0.25) * smoothstep(0.0, 0.22, y) * smoothstep(1.0, 0.35, y);
      c = vec3(2.6, 0.64, 0.008) * e * (0.5 + 0.8 * fract(vS * 11.0));
    } else if (vK < 3.5) {
      float e = smoothstep(1.0, 0.0, abs(x)) * smoothstep(1.0, 0.0, abs(y * 2.0 - 1.0));
      c = vec3(3.0, 1.1, 0.08) * e * (1.0 - vL) * (0.6 + 0.4 * sin(uTime * 7.0 + vS * 60.0));
    } else if (vK < 4.5) {
      // Flat on its sill, then torn into narrow tongues of unequal height.
      float n = texture2D(uNoise, vec2(x * 0.42 + vS * 7.0, y * 0.22 - uTime * 0.34)).a, n2 = texture2D(uNoise, vec2(x * 1.3 - vS * 3.0 + (n - 0.5) * 0.8, y * 0.7 - uTime * 0.9)).a;
      float bent = x - y * y * 0.22 + (n - 0.5) * 1.3 * y;
      float tall = smoothstep(0.38, 0.64, texture2D(uNoise, vec2(bent * 1.25 + vS * 13.0, y * 0.12 - uTime * 0.2)).a);
      float body = 0.16 + 0.80 * tall - y + (n2 - 0.5) * (0.7 + 2.2 * y);
      float e = smoothstep(0.0, 0.30, body) * smoothstep(1.0, 0.4, abs(bent) + (n2 - 0.5) * 0.7) * smoothstep(1.0, 0.8, y) * smoothstep(0.0, 0.11, y);
      c = mix(vec3(0.95, 0.12, 0.0), vec3(2.0, 0.66, 0.02), smoothstep(0.2, 0.8, body)) * e * 0.9;
    } else {
      float n = texture2D(uNoise, vec2(x * 0.2 + vS, vL * 0.02 + uTime * 0.03)).a;
      cover = smoothstep(1.0, 0.25, abs(x + (n - 0.5) * 0.9)) * smoothstep(1.0, 0.75, abs(x)) * smoothstep(1.0, 0.3, y) * smoothstep(0.0, 0.05, y) * clamp(0.75 + 1.6 * n, 0.0, 1.0) * 0.92;
      c = vec3(0.004, 0.010, 0.032) * cover;
    }
    gl_FragColor = vec4(c, cover);
  }`;

/** Cards that share one quad, standing on its lower edge; each name is a per card attribute. */
function cards(count: number, attrs: Record<string, [number[], number]>): THREE.InstancedBufferGeometry {
  const quad = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0), g = new THREE.InstancedBufferGeometry();
  g.index = quad.index;
  g.setAttribute('position', quad.getAttribute('position'));
  for (const [name, [data, size]] of Object.entries(attrs)) g.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(data), size));
  g.instanceCount = count;
  return g;
}

function fires(flames: Flame[], rnd: () => number): THREE.Mesh {
  const a: number[] = [], b: number[] = [], t: number[] = [];
  const add = (p: THREE.Vector3, size: number, kind: number, along?: THREE.Vector3) => { a.push(p.x, p.y, p.z, size); b.push(kind, rnd()); t.push(along?.x ?? 0, along?.y ?? 0, along?.z ?? 0); };
  // The sea holds each near tower's dark shape; it goes in first, so the light lies on it.
  const feet: [number, number, number][] = [[272, 26, 52], [262, -34, 30], [210, -72, 36], [222, 50, 54], [268, 98, 38], [352, 140, 62], [315, -118, 40], [166, -108, 36], [183, 122, 34], [165, -48, 70]];
  for (const [ahead, right, wide] of feet) add(at(ahead, right), wide * 1.25, 5);
  // The big seats of the fire: each throws a glow on the air behind and a streak on the water.
  const seats: [number, number, number, number][] = [[232, 45, 26, 34], [222, -74, 66, 30], [292, 26, 86, 34], [286, -8, 104, 24], [285, 100, 58, 22], [370, 158, 92, 26], [330, -118, 40, 24], [196, 122, 14, 18]];
  for (const [ahead, right, y, size] of seats) add(at(ahead, right, y), size, 1);
  for (const f of FIRES) add(new THREE.Vector3(CITY.x - Math.sin(f) * 470, 34, CITY.z - Math.cos(f) * 470), 40, 1);
  for (const [ahead, right, , size] of seats) for (let k = 0; k < 4; k++) add(at(ahead - 18 - 16 * rnd(), right + (rnd() - 0.5) * 36), size * (0.06 + 0.13 * rnd()), 2);
  for (const f of flames) add(f.at, f.size, f.along ? 4 : 0, f.along);
  for (let i = 0; i < 260; i++) {
    const f = flames[(rnd() * flames.length) | 0];
    add(f.at, 0.35 + rnd() * 0.45, 3);
  }
  const m = new THREE.Mesh(cards(b.length / 2, { a: [a, 4], b: [b, 2], t: [t, 3] }), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, forceSinglePass: true,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    uniforms: { ...atmoUniforms, uNoise: { value: rockRelief() } }, vertexShader: FIRE_VERT, fragmentShader: FIRE_FRAG,
  }));
  m.name = 'city-fire'; m.renderOrder = 11.5; m.frustumCulled = false; m.matrixAutoUpdate = false;
  return m;
}

/** Where the heavy columns rise, how high and how thick: behind the near towers, and one far round the ring. */
const PLUMES: [THREE.Vector3, number, number][] = [
  [new THREE.Vector3(CITY.x - Math.sin(0.47) * 500, 10, CITY.z - Math.cos(0.47) * 500), 280, 1.2],
  [at(420, 185, 40), 250, 1.1], [at(345, -130, 40), 240, 1], [at(325, 22, 80), 220, 1], [at(265, 72, 40), 215, 0.8],
];

/** Smoke: heaps of soft billows that climb, swell and drift, and close into one dark ceiling. */
function smoke(rnd: () => number): THREE.Mesh {
  const a: number[] = [], b: number[] = [], n = 20;
  for (const [p, h, thick] of PLUMES) for (let i = 0; i < n; i++) {
    a.push(p.x, p.y, p.z, h);
    b.push((i + rnd() * 0.7) / n, thick * (0.75 + 0.5 * rnd()), rnd(), rnd());
  }
  // The ceiling they run into: broad heaps that stay up there, with no fire under them (thickness below zero).
  for (let i = 0; i < 24; i++) {
    a.push(...at(345 + 80 * rnd(), -240 + 20 * i + 18 * rnd(), 175 + 45 * rnd()).toArray(), 24);
    b.push(0.45 + 0.3 * rnd(), -(1 + 0.4 * rnd()), rnd(), rnd());
  }
  const m = new THREE.Mesh(cards(a.length / 4, { a: [a, 4], b: [b, 4] }), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, forceSinglePass: true,
    uniforms: { ...atmoUniforms, uNoise: { value: rockRelief() } },
    vertexShader: /* glsl */ `
      attribute vec4 a, b; uniform float uTime; varying vec2 vP, vQ; varying float vT, vS, vF; varying vec3 vAir;
      ${ATMO_GLSL}
      void main() {
        float k = fract(b.x + uTime * 0.004), r = (10.0 + 12.0 * k + 62.0 * k * k * k) * abs(b.y);
        vec2 to = normalize(cameraPosition.xz - a.xz);
        vec3 side = vec3(-to.y, 0.0, to.x), wind = vec3(0.118, 0.0, 0.993);
        vec3 w = a.xyz + vec3(0.0, k * a.w, 0.0) + wind * (70.0 * k * k) + side * ((b.z - 0.5) * r * (0.6 + 1.8 * k) + 7.0 * sin(k * 9.0 + a.x)) + vec3(0.0, (b.w - 0.5) * r * 0.6, 0.0);
        vP = vec2(position.x * 2.0, position.y * 2.0 - 1.0);
        float turn = b.w * 6.2832 + (b.z - 0.5) * uTime * 0.02;
        vQ = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * vP;
        vT = k; vS = b.z * 7.0 + b.w; vF = step(0.0, b.y);
        vAir = atmoHazeG(normalize(w - cameraPosition), 0.85);
        w += side * vP.x * r * 1.25 + vec3(0.0, vP.y * r, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vP, vQ; varying float vT, vS, vF; varying vec3 vAir; uniform float uTime; uniform sampler2D uNoise;
      void main() {
        vec2 warp = vec2(texture2D(uNoise, vQ * 0.17 + vS).a, texture2D(uNoise, vQ.yx * 0.17 - vS).a) - 0.5;
        vec2 q = vQ * 0.24 + warp * 0.30 + vS * 1.7 + vec2(0.0, -uTime * 0.006);
        float n = texture2D(uNoise, q).a - 0.5, m = texture2D(uNoise, q * 2.6 + warp * 0.2).a - 0.5;
        float r = length(vP + warp * 0.35);
        float a = smoothstep(-0.05, 0.75, 1.0 - r + n * 1.7 + m * 0.9) * smoothstep(1.0, 0.55, length(vP)) * smoothstep(0.0, 0.07, vT) * smoothstep(1.0, 0.72, vT) * (0.95 - 0.2 * vT);
        if (a < 0.01) discard;
        // Each heap: a black belly and a crown that still has some sky on it.
        float crown = smoothstep(-0.35, 0.85, vP.y + m * 2.8 + n * 1.2);
        vec3 c = mix(vec3(0.0022, 0.0045, 0.015), vec3(0.034, 0.062, 0.145), crown * crown);
        c = mix(c, vAir * 0.75, 0.05 + 0.18 * vT);
        // Fire from underneath, in the lowest third only.
        float under = clamp(0.35 - vP.y * 0.8 + m * 2.4, 0.0, 1.0);
        c += vec3(1.05, 0.22, 0.003) * smoothstep(0.34, 0.02, vT) * under * under * vF;
        gl_FragColor = vec4(c, a);
      }`,
  }));
  m.name = 'smoke'; m.renderOrder = 11; m.frustumCulled = false; m.matrixAutoUpdate = false;
  return m;
}

function card(name: string, order: number, additive: boolean, uniforms: Record<string, THREE.IUniform>, vertexShader: string, fragmentShader: string): THREE.Mesh {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 1).translate(0, 0.5, 0), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, forceSinglePass: true,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { ...atmoUniforms, uNoise: { value: rockRelief() }, ...uniforms }, vertexShader, fragmentShader,
  }));
  m.name = name; m.renderOrder = order; m.frustumCulled = false;
  return m;
}

export function createApocalypse(): { group: THREE.Group; update(dt: number): void } {
  let seed = 77;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const group = new THREE.Group();
  group.name = 'apocalypse';

  const b = builder(rnd);
  downtown(b, rnd);
  skyline(b, rnd);
  const towers = new THREE.Mesh(b.geometry(), new THREE.ShaderMaterial({
    fog: false, side: THREE.DoubleSide, uniforms: { ...atmoUniforms, uNoise: { value: rockRelief() } }, vertexShader: CITY_VERT, fragmentShader: CITY_FRAG,
  }));
  towers.name = 'dead-city'; towers.frustumCulled = false; towers.matrixAutoUpdate = false;
  group.add(towers, fires(b.flames, rnd));

  group.add(smoke(rnd));

  // Lightning over the city, one stroke at a time with a slow fade: no strobe.
  const bolt = { uAt: { value: new THREE.Vector4() }, uPow: { value: 0 } };
  const strike = card('lightning', 10, true, bolt, /* glsl */ `
    uniform vec4 uAt; varying vec2 vP;
    void main() {
      vec2 to = normalize(cameraPosition.xz - uAt.xz); vP = position.xy;
      gl_Position = projectionMatrix * viewMatrix * vec4(uAt.xyz + vec3(-to.y, 0.0, to.x) * position.x * 150.0 + vec3(0.0, position.y * 300.0, 0.0), 1.0);
    }`, /* glsl */ `
    varying vec2 vP; uniform vec4 uAt; uniform float uPow; uniform sampler2D uNoise;
    void main() {
      float y = vP.y, s = uAt.w, path = (texture2D(uNoise, vec2(s, y * 0.35)).a - 0.5) * 0.9 + (texture2D(uNoise, vec2(s + 0.3, y * 1.6)).a - 0.5) * 0.22;
      float fork = path + (0.62 - y) * (0.5 + s * 0.4) + (texture2D(uNoise, vec2(s + 0.6, y * 1.4)).a - 0.5) * 0.25;
      float d = abs(vP.x - path), e = abs(vP.x - fork) + (y > 0.62 || y < 0.24 ? 9.0 : 0.0);
      float core = smoothstep(0.011, 0.0, d) + 0.5 * smoothstep(0.007, 0.0, e), glow = exp(-d * 9.0) * 0.20 + exp(-dot(vec2(vP.x, y - 0.85), vec2(vP.x, (y - 0.85) * 1.6)) * 5.0) * 0.34;
      gl_FragColor = vec4(vec3(0.55, 0.74, 1.25) * (core * 3.0 + glow) * uPow * smoothstep(1.0, 0.6, abs(vP.x)) * smoothstep(1.0, 0.8, y) * smoothstep(0.0, 0.03, y), 1.0);
    }`);
  strike.visible = false;
  group.add(strike);

  // Hope: the only light in the world that comes from above.
  group.add(card('shaft', 12.4, true, { uTop: { value: SHAFT.top }, uFoot: { value: SHAFT.foot } }, /* glsl */ `
    uniform vec3 uTop, uFoot; varying vec2 vP; varying float vNear;
    void main() {
      vec3 c = mix(uFoot, uTop, position.y), axis = normalize(uTop - uFoot), side = normalize(cross(axis, c - cameraPosition) + vec3(1e-4));
      vP = position.xy; vNear = smoothstep(6.0, 45.0, length(cross(axis, cameraPosition - uFoot)));
      // Drawn a little nearer than it is, or it would cut through the fingers.
      vec3 w = c + side * position.x * mix(27.0, 11.0, position.y) - cameraPosition;
      gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + w * max(1.0 - 20.0 / length(w), 0.3), 1.0);
    }`, /* glsl */ `
    varying vec2 vP; varying float vNear; uniform float uTime; uniform sampler2D uNoise;
    void main() {
      float x = vP.x, y = vP.y, n = texture2D(uNoise, vec2(x * 0.16 + 0.2 + uTime * 0.0022, 0.3)).a, m = texture2D(uNoise, vec2(x * 0.42 - uTime * 0.004, 0.7)).a;
      float wide = 1.0 - x * x; wide *= wide;
      float a = wide * (0.30 + 0.75 * n + 0.45 * (m - 0.5)) + 0.35 * exp(-x * x * 16.0);
      a *= smoothstep(1.0, 0.62, y) * smoothstep(0.0, 0.12, y) * (0.75 + 0.35 * exp(-y * 5.0));
      gl_FragColor = vec4(mix(vec3(1.0, 0.44, 0.10), vec3(1.0, 0.66, 0.28), wide) * a * 0.95 * (0.2 + 0.8 * vNear), 1.0);
    }`));

  let wait = 3, age = 9;
  /** A stroke now, at this angle: for filming. */
  group.userData.strike = (a: number, s: number) => { age = 0; wait = 9; bolt.uAt.value.set(CITY.x - Math.sin(a) * 640, 0, CITY.z - Math.cos(a) * 640, s); };
  return {
    group,
    update(dt) {
      if (dt <= 0) return;
      age += dt;
      if ((wait -= dt) <= 0) {
        wait = 6 + Math.random() * 8; age = 0;
        const a = CITY.from + 0.15 + (CITY.to - CITY.from - 0.3) * Math.random();
        bolt.uAt.value.set(CITY.x - Math.sin(a) * 640, 0, CITY.z - Math.cos(a) * 640, Math.random());
      }
      const power = age < 0.07 ? age / 0.07 : Math.exp(-(age - 0.07) * 3.6);
      strike.visible = power > 0.015;
      bolt.uPow.value = power;
      atmoFlash.value = strike.visible ? power : 0;
    },
  };
}
