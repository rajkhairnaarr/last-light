import * as THREE from 'three';
import type { Halo, Sway } from '../render/motion';
import { Geo } from './geo';
import { hash2, noise2 } from './noise';

/** Small things with a story. Every builder adds to a mesh that exists already, so clutter costs no draw calls. */
export type P3 = [number, number, number];
export const ROPE: P3 = [0.56, 0.43, 0.26], NET: P3 = [0.12, 0.25, 0.23], TARP: P3 = [0.15, 0.27, 0.29], BUOY: P3 = [0.62, 0.17, 0.08], OCHRE: P3 = [0.72, 0.47, 0.17], WHITE: P3 = [0.78, 0.74, 0.66], IRON: P3 = [0.07, 0.075, 0.08];
/** Codes in aFace.zw: 97 net, 98 cloth. See createSolidMaterial. */
const CLOTH = 98, MESH = 97;

/** Adds `aSway` to everything the sub-geometry holds. */
export function swaying(g: THREE.BufferGeometry, f: (x: number, y: number, z: number) => Sway): THREE.BufferGeometry {
  const p = g.getAttribute('position'), s = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) s.set(f(p.getX(i), p.getY(i), p.getZ(i)), i * 4);
  g.setAttribute('aSway', new THREE.BufferAttribute(s, 4));
  return g;
}
/** Hangs from height y: the further below, the wider it swings. */
export const hang = (y: number, reach: number, phase: number): ((x: number, py: number, z: number) => Sway) => (_x, py) => [(y - py) * reach * 0.86, 0, (y - py) * reach * 0.5, phase];

export function coil(g: Geo, x: number, y: number, z: number, r: number, turns = 3, tone: P3 = ROPE): void {
  for (let i = 0; i < turns; i++) g.add(new THREE.TorusGeometry(r * (1 - 0.07 * (i % 2)), 0.05, 4, 11), tone, { x: x + 0.02 * Math.sin(i * 5), y: y + 0.05 + i * 0.08, z: z + 0.02 * Math.cos(i * 7), rx: Math.PI / 2 });
  g.bar([x + r, y + 0.05, z], [x + r * 2.1, y + 0.04, z + r * 0.9], 0.04, tone, 4);
}
export function lifeRing(g: Geo, x: number, y: number, z: number, ry: number): void {
  for (let i = 0; i < 8; i++) g.add(new THREE.TorusGeometry(0.31, 0.075, 6, 3, Math.PI / 4), i % 2 ? WHITE : BUOY, { x, y, z, ry, rz: (i * Math.PI) / 4 });
}
/** Heap draped over nothing much: `kind` picks the net or the tarp surface. */
export function heap(g: Geo, x: number, y: number, z: number, rx: number, rz: number, h: number, seed: number, net: boolean, tone: P3 = net ? NET : TARP): void {
  const rings = 5, sides = 14, pos: number[] = [], face: number[] = [], idx: number[] = [];
  for (let j = 0; j <= rings; j++) for (let i = 0; i <= sides; i++) {
    const a = ((i % sides) / sides) * Math.PI * 2, t = j / rings, k = 0.78 + 0.45 * noise2(Math.cos(a) * 1.7 + 9, Math.sin(a) * 1.7 + 9, seed);
    const r = Math.cos((t * Math.PI) / 2) ** 0.55 * k, up = Math.sin((t * Math.PI) / 2) * (0.72 + 0.5 * noise2(Math.cos(a) * r * 2.6 + 5, Math.sin(a) * r * 2.6 + 5, seed + 1));
    const px = Math.cos(a) * r * rx, pz = Math.sin(a) * r * rz;
    pos.push(x + px, y + up * h, z + pz); face.push(px + pz * 0.3, pz + up * h, net ? MESH : CLOTH, net ? MESH : CLOTH);
  }
  for (let j = 0; j < rings; j++) for (let i = 0; i < sides; i++) { const a = j * (sides + 1) + i, b = a + 1, c = a + sides + 1, d = c + 1; idx.push(a, c, b, b, c, d); }
  g.add(finish(pos, face, idx), tone, undefined, y - 0.4);
}
/** Tarp pulled over a box and lashed: soft shoulders, a skirt that flares. */
export function tarped(g: Geo, x: number, y: number, z: number, sx: number, h: number, sz: number, ry: number, seed: number, tone: P3 = TARP, rope: P3 = ROPE): void {
  const pos: number[] = [], face: number[] = [], idx: number[] = [], n = 20;
  const rows: [number, number][] = [[0, 1.10], [0.10, 1.07], [0.55, 1.0], [0.90, 0.985], [1.0, 0.90], [1.03, 0.45], [1.04, 0]];
  const c = Math.cos(ry), s = Math.sin(ry);
  rows.forEach(([v, k]) => {
    for (let i = 0; i <= n; i++) {
      const a = ((i % n) / n) * Math.PI * 2, q = Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))) ** 0.82, w = 1 + (hash2(i % n, 3, seed) - 0.5) * 0.12 * (1 - v);
      const u = ((Math.cos(a) / q) * k * w * sx) / 2, t = ((Math.sin(a) / q) * k * w * sz) / 2, yy = y + v * h + (v >= 1 ? 0.05 * noise2(u * 2 + 3, t * 2 + 3, seed) : 0);
      pos.push(x + u * c + t * s, yy, z - u * s + t * c); face.push(a * 1.2, v * h, CLOTH, CLOTH);
    }
  });
  for (let j = 0; j + 1 < rows.length; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + 1, d = a + n + 1, e = d + 1; idx.push(a, d, b, b, d, e); }
  g.add(finish(pos, face, idx), tone, undefined, y - 0.2);
  // Lashings.
  for (const k of [-0.28, 0.28]) {
    const at = (u: number, yy: number): P3 => [x + k * sx * c + u * s, yy, z - k * sx * s + u * c];
    g.bar(at(-sz / 2 - 0.03, y + 0.1), at(-sz / 2 - 0.02, y + h), 0.022, rope, 4); g.bar(at(-sz / 2, y + h * 1.03), at(sz / 2, y + h * 1.03), 0.022, rope, 4); g.bar(at(sz / 2 + 0.02, y + h), at(sz / 2 + 0.03, y + 0.1), 0.022, rope, 4);
  }
}
function finish(pos: number[], face: number[], idx: number[]): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  g.setAttribute('aFace', new THREE.Float32BufferAttribute(face, 4));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
/** Crab pot: slatted base, three hoops, net skin. */
export function crabPot(g: Geo, x: number, y: number, z: number, ry: number, tone: P3 = NET): void {
  const b = new Geo();
  b.box(0, 0, 0, 0.92, 0.07, 0.6, ROPE, 0, false);
  const skin = new THREE.CylinderGeometry(0.29, 0.29, 0.86, 10, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).rotateX(Math.PI);
  const p = skin.getAttribute('position'), f = new Float32Array(p.count * 4);
  for (let i = 0; i < p.count; i++) { if (p.getY(i) < 0) p.setY(i, -p.getY(i)); f.set([p.getX(i), Math.atan2(p.getY(i), p.getZ(i)) * 0.3, MESH, MESH], i * 4); }
  skin.setAttribute('aFace', new THREE.BufferAttribute(f, 4)); skin.computeVertexNormals();
  b.add(skin, tone, { y: 0.07 });
  for (const o of [-0.43, 0, 0.43]) b.add(new THREE.TorusGeometry(0.3, 0.022, 4, 8, Math.PI), ROPE, { x: o, y: 0.07, ry: Math.PI / 2 });
  const m = b.merged()!; m.rotateY(ry); m.translate(x, y, z); g.raw(m);
}
/** Net floats on a line down a wall or over a rail. */
export function floats(g: Geo, x: number, y: number, z: number, n: number, seed: number): void {
  for (let i = 0; i < n; i++) {
    const s = 0.10 + 0.05 * hash2(i, 1, seed), c = [BUOY, OCHRE, WHITE][Math.floor(hash2(i, 2, seed) * 2.99)];
    g.add(new THREE.SphereGeometry(s, 8, 6).scale(1, 1.35, 1), c, { x: x + (hash2(i, 3, seed) - 0.5) * 0.16, y: y - i * 0.24, z: z + (hash2(i, 4, seed) - 0.5) * 0.16 });
  }
  g.bar([x, y + 0.2, z], [x, y - n * 0.24, z], 0.015, ROPE, 3);
}
/** Lantern on a hook. Goes into the swinging mesh: glass above 1.5 is read as light. */
export function lantern(sway: Geo, halos: Halo[], x: number, y: number, z: number, phase: number, size = 1): void {
  const l = new Geo(), k = size;
  l.bar([x, y, z], [x, y - 0.16 * k, z], 0.012, IRON, 3);
  l.cyl(x, y - 0.24 * k, z, 0.10 * k, 0.08 * k, BUOY, 8, 0.03 * k); l.cyl(x, y - 0.50 * k, z, 0.07 * k, 0.26 * k, [5.5, 2.9, 1.05], 8); l.cyl(x, y - 0.56 * k, z, 0.10 * k, 0.06 * k, BUOY, 8);
  for (let i = 0; i < 4; i++) { const a = i * 1.571 + 0.4, u = x + Math.cos(a) * 0.09 * k, v = z + Math.sin(a) * 0.09 * k; l.bar([u, y - 0.52 * k, v], [u, y - 0.22 * k, v], 0.01, IRON, 3); }
  const f = hang(y, 0.13, phase);
  sway.raw(swaying(l.merged()!, f));
  halos.push({ x, y: y - 0.38 * k, z, size: 1.5 * k, color: [1.5, 0.74, 0.28], sway: f(x, y - 0.38 * k, z) });
}
export function tyre(g: Geo, x: number, y: number, z: number, ry: number): void {
  g.add(new THREE.TorusGeometry(0.30, 0.12, 6, 12), IRON, { x, y, z, ry }); g.bar([x, y + 0.3, z], [x, y + 0.8, z], 0.02, ROPE, 3);
}

/** Stroke letters on a 4 x 6 grid, for names and numbers. */
const GLYPH: Record<string, number[][]> = {
  A: [[0, 0, 2, 6, 4, 0], [0.8, 2.2, 3.2, 2.2]], D: [[0, 0, 0, 6, 2.4, 6, 4, 4.4, 4, 1.6, 2.4, 0, 0, 0]], E: [[4, 0, 0, 0, 0, 6, 4, 6], [0, 3, 3, 3]], H: [[0, 0, 0, 6], [4, 0, 4, 6], [0, 3, 4, 3]],
  I: [[2, 0, 2, 6]], L: [[0, 6, 0, 0, 4, 0]], N: [[0, 0, 0, 6, 4, 0, 4, 6]], R: [[0, 0, 0, 6, 3.2, 6, 4, 5.2, 4, 3.8, 3.2, 3, 0, 3], [2, 3, 4, 0]], S: [[4, 5.2, 3, 6, 1, 6, 0, 5, 0.4, 3.6, 3.6, 2.4, 4, 1, 3, 0, 1, 0, 0, 0.8]], T: [[2, 0, 2, 6], [0, 6, 4, 6]],
  1: [[1, 5, 2.2, 6, 2.2, 0]], 4: [[3, 0, 3, 6, 0, 2, 4, 2]], 7: [[0, 6, 4, 6, 1.4, 0]],
};
/** Writes text whose left foot is at `o`, running along u with height along v. Flat bars, hardly proud of the wall. */
export function letters(g: Geo, text: string, o: THREE.Vector3, u: THREE.Vector3, v: THREE.Vector3, h: number, tone: P3): void {
  const s = h / 6, n = u.clone().cross(v).normalize(), w = h * 0.075;
  let pen = 0;
  for (const ch of text) {
    for (const line of GLYPH[ch] ?? []) for (let i = 0; i + 3 < line.length; i += 2) {
      const at = (k: number) => o.clone().addScaledVector(u, (pen + line[k]) * s).addScaledVector(v, line[k + 1] * s);
      const a = at(i), b = at(i + 2), d = b.clone().sub(a), len = d.length();
      const box = new THREE.BoxGeometry(len + w * 1.6, w * 2, 0.02), x = d.normalize();
      box.applyMatrix4(new THREE.Matrix4().makeBasis(x, n.clone().cross(x), n).setPosition(a.add(b).multiplyScalar(0.5)));
      g.add(box, tone);
    }
    pen += GLYPH[ch] ? 5.6 : 3;
  }
}

/** Tuft of blades. `lay` 1 for kelp thrown flat on the sand. */
export function tuft(x: number, y: number, z: number, h: number, n: number, seed: number, kelp = false): THREE.BufferGeometry {
  const pos: number[] = [], nor: number[] = [], col: number[] = [], sw: number[] = [], idx: number[] = [];
  for (let i = 0; i < n; i++) {
    const a = hash2(i, 1, seed) * 6.283, r = hash2(i, 2, seed) * h * (kelp ? 0.5 : 0.42), len = h * (0.55 + 0.6 * hash2(i, 3, seed)), out = kelp ? 0.95 : 0.25 + 0.4 * hash2(i, 4, seed), w = kelp ? 0.03 + 0.035 * hash2(i, 6, seed) : 0.016 + 0.012 * hash2(i, 6, seed);
    const dx = Math.cos(a), dz = Math.sin(a), bx = x + dx * r, bz = z + dz * r, ph = x * 0.6 + z * 0.4 + i * 0.13, segs = kelp ? 5 : 2, b0 = pos.length / 3, dry = hash2(i, 7, seed);
    for (let k = 0; k <= segs; k++) {
      const t = k / segs, bend = kelp ? t * 0.9 : t * t * out, wig = kelp ? Math.sin(t * 8 + a * 3) * 0.13 : 0;
      const px = bx + dx * bend * len + dz * wig, pz = bz + dz * bend * len - dx * wig, py = y + (kelp ? 0.025 + 0.03 * Math.abs(Math.sin(t * 5 + i)) * (1 - t) : t * len * (1 - 0.3 * out * t));
      const hw = w * (kelp ? 1 - 0.6 * t * t : 1 - t * 0.92), dark = 0.35 + 0.65 * t;
      for (const s of [-1, 1]) {
        pos.push(px - dz * hw * s, py, pz + dx * hw * s); nor.push(dx * (kelp ? 0.2 : 0.8), kelp ? 1 : 0.4, dz * (kelp ? 0.2 : 0.8));
        if (kelp) col.push(0.12 + 0.05 * dry, 0.085 + 0.02 * dry, 0.035); else col.push((0.20 + 0.22 * dry) * dark, (0.26 + 0.10 * dry) * dark, (0.085 + 0.05 * dry) * dark);
        sw.push(kelp ? 0 : 0.10 * len * t * t, 0, kelp ? 0 : 0.06 * len * t * t, ph);
      }
      if (k) { const q = b0 + (k - 1) * 2; idx.push(q, q + 1, q + 2, q + 1, q + 3, q + 2); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); g.setAttribute('aSway', new THREE.Float32BufferAttribute(sw, 4)); g.setIndex(idx);
  return g;
}
