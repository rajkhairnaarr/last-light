import * as THREE from 'three';
import { mergeGeometries, toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

/**
 * The shape of the machine, in metres: pale curved plates standing off a black skeleton, no face, one slit.
 * Every part hangs on one bone, so a whole squad is one draw. In a bone's frame x is right, y up along the bone, -z forward.
 */
export const BONE = { footL: 0, footR: 1, shinL: 2, shinR: 3, thighL: 4, thighR: 5, torso: 6, armL: 7, armR: 8, foreL: 9, foreR: 10, head: 11, gun: 12 };
export const BONES = 13;
/** Lengths the limbs are drawn at. */
export const SPAN = { shin: 0.48, thigh: 0.48, arm: 0.32, fore: 0.33 };

/** Kinds of surface: 0 plate, 1 dark steel, 2 black, 3 light. */
type Kind = 0 | 1 | 2 | 3;
/** Height, half width, half depth, middle x, middle z. */
type Ring = [y: number, w: number, d: number, x?: number, z?: number];
const TAU = Math.PI * 2;

const at = (r: Ring, a: number, grow: number, e: number): [number, number, number] => {
  const s = Math.sin(a), c = Math.cos(a), p = 2 / e;
  return [(r[3] ?? 0) + Math.sign(s) * Math.abs(s) ** p * (r[1] + grow), r[0], (r[4] ?? 0) - Math.sign(c) * Math.abs(c) ** p * (r[2] + grow)];
};

/** More rings on a smooth curve through the given ones. */
function flow(rings: Ring[], per = 3): Ring[] {
  const out: Ring[] = [], g = (i: number, c: number) => rings[Math.max(0, Math.min(rings.length - 1, i))][c] ?? 0;
  for (let i = 0; i < rings.length - 1; i++) for (let k = 0; k < per; k++) {
    const f = k / per, at = (c: number) => { const [p, q, r, s] = [g(i - 1, c), g(i, c), g(i + 1, c), g(i + 2, c)]; return q + 0.5 * f * (r - p + f * (2 * p - 5 * q + 4 * r - s + f * (3 * (q - r) + s - p))); };
    out.push([g(i, 0) + (g(i + 1, 0) - g(i, 0)) * f, Math.max(0.002, at(1)), Math.max(0.002, at(2)), at(3), at(4)]);
  }
  return [...out, rings[rings.length - 1]];
}

/** A closed skin through the rings. */
function loft(rings: Ring[], n = 10, e = 2.6): THREE.BufferGeometry {
  const p: number[] = [];
  const quad = (a: number[], b: number[], c: number[], d: number[]) => p.push(...a, ...b, ...c, ...a, ...c, ...d);
  for (let k = 0; k < rings.length - 1; k++) for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU, b = ((i + 1) / n) * TAU;
    quad(at(rings[k], b, 0, e), at(rings[k], a, 0, e), at(rings[k + 1], a, 0, e), at(rings[k + 1], b, 0, e));
  }
  for (const [r, up] of [[rings[0], 0], [rings[rings.length - 1], 1]] as [Ring, number][]) for (let i = 0; i < n; i++) {
    const a = at(r, (i / n) * TAU, 0, e), b = at(r, ((i + 1) / n) * TAU, 0, e), m = [r[3] ?? 0, r[0], r[4] ?? 0];
    if (up) p.push(...a, ...m, ...b); else p.push(...b, ...m, ...a);
  }
  return finish(p);
}

/** A curved plate with real thickness: the part of the rings between two angles, 0 being the front. `cut` pulls the corners in. */
function shell(rings: Ring[], from: number, to: number, n: number, thick = 0.012, cut = 0, e = 2.4): THREE.BufferGeometry {
  const p: number[] = [], last = rings.length - 1;
  const angle = (k: number, i: number) => { const c = (k === 0 || k === last ? cut : 0) * (to - from); return from + c + (to - from - 2 * c) * (i / n); };
  const o = (k: number, i: number) => at(rings[k], angle(k, i), 0, e), q = (k: number, i: number) => at(rings[k], angle(k, i), -thick, e);
  const quad = (a: number[], b: number[], c: number[], d: number[]) => p.push(...a, ...b, ...c, ...a, ...c, ...d);
  for (let k = 0; k < last; k++) for (let i = 0; i < n; i++) quad(o(k, i + 1), o(k, i), o(k + 1, i), o(k + 1, i + 1));
  for (let i = 0; i < n; i++) { quad(o(0, i), o(0, i + 1), q(0, i + 1), q(0, i)); quad(o(last, i + 1), o(last, i), q(last, i), q(last, i + 1)); }
  for (let k = 0; k < last; k++) { quad(o(k, 0), q(k, 0), q(k + 1, 0), o(k + 1, 0)); quad(q(k, n), o(k, n), o(k + 1, n), q(k + 1, n)); }
  return finish(p);
}

/** A side view (z, y) with bevelled edges, `w` wide. */
function slab(outline: [number, number][], w: number, bevel = 0.006): THREE.BufferGeometry {
  const s = new THREE.Shape(outline.map(([z, y]) => new THREE.Vector2(z, y)));
  const g = new THREE.ExtrudeGeometry(s, { depth: Math.max(w - 2 * bevel, 1e-4), bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelOffset: -bevel, bevelSegments: 1, steps: 1 });
  g.translate(0, 0, -w / 2 + bevel).rotateY(-Math.PI / 2);
  g.deleteAttribute('uv');
  return toCreasedNormals(g.index ? g.toNonIndexed() : g, 0.5);
}
function finish(p: number[]): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  return toCreasedNormals(g, 0.62);
}

/** The machine as one geometry. `aPart`: bone, kind of surface, only on armoured ones. `aOut`: from the middle of a light, so it can grow. */
export function buildMachine(): THREE.InstancedBufferGeometry {
  const parts: THREE.BufferGeometry[] = [], mid = new THREE.Vector3();
  const add = (bones: number | number[], kind: Kind, g: THREE.BufferGeometry, heavy = 0) => {
    for (const bone of [bones].flat()) {
      const h = g.clone(), n = h.getAttribute('position').count, part = new Float32Array(n * 3), out = new Float32Array(n * 3);
      if (kind === 3) { h.computeBoundingBox(); h.boundingBox!.getCenter(mid); }
      const pos = h.getAttribute('position');
      for (let i = 0; i < n; i++) {
        part.set([bone, kind, heavy], i * 3);
        if (kind === 3) out.set([pos.getX(i) - mid.x, pos.getY(i) - mid.y, 0], i * 3);
      }
      h.setAttribute('aPart', new THREE.BufferAttribute(part, 3));
      h.setAttribute('aOut', new THREE.BufferAttribute(out, 3));
      parts.push(h);
    }
  };
  /** The same thing on both sides. */
  const both = (make: (s: number) => THREE.BufferGeometry, bones: [number, number], kind: Kind, heavy = 0) => { add(bones[0], kind, make(-1), heavy); add(bones[1], kind, make(1), heavy); };
  const T: [number, number] = [BONE.torso, BONE.torso];
  const feet = [BONE.footL, BONE.footR], shins = [BONE.shinL, BONE.shinR], thighs = [BONE.thighL, BONE.thighR], arms = [BONE.armL, BONE.armR], fores = [BONE.foreL, BONE.foreR];

  // Feet: armoured boots. A black sole, a steel toe, a plate over the instep, a spur at the heel.
  add(feet, 2, slab([[0.1, 0], [0.1, 0.03], [0.085, 0.045], [-0.14, 0.04], [-0.2, 0.03], [-0.215, 0.012], [-0.2, 0]], 0.112, 0.008));
  add(feet, 1, loft([[-0.09, 0.052, 0.052, 0, 0.012], [0.03, 0.056, 0.05, 0, 0.004], [0.13, 0.05, 0.034, 0, 0.012], [0.19, 0.036, 0.016, 0, 0.022]], 12, 3.4).rotateX(-Math.PI / 2).translate(0, 0.05, 0));
  add(feet, 0, shell(flow([[0.045, 0.062, 0.168, 0, -0.012], [0.075, 0.061, 0.135, 0, -0.008], [0.11, 0.056, 0.085, 0, -0.002], [0.15, 0.05, 0.058]], 2), -1.62, 1.62, 14, 0.012, 0.06, 2.8));
  add(feet, 0, slab([[0.06, 0.03], [0.115, 0.028], [0.125, 0.07], [0.1, 0.15], [0.06, 0.12]], 0.05, 0.008));
  add(feet, 2, new THREE.CylinderGeometry(0.04, 0.04, 0.108, 12).toNonIndexed().rotateZ(Math.PI / 2).translate(0, 0.085, 0.006));

  // Shins: a full greave with a ridge, a calf of black cable, and a guard over the knee.
  add(shins, 2, loft([[0, 0.034, 0.036], [0.14, 0.04, 0.046, 0, 0.008], [0.32, 0.058, 0.07, 0, 0.016], [0.44, 0.046, 0.05], [0.48, 0.04, 0.042]], 10));
  add(shins, 0, shell(flow([[0.045, 0.05, 0.062, 0, -0.004], [0.14, 0.056, 0.072, 0, -0.006], [0.29, 0.076, 0.094, 0, -0.002], [0.38, 0.074, 0.09], [0.425, 0.056, 0.078, 0, -0.004]], 2), -1.9, 1.9, 12, 0.014, 0.12, 2.1));
  add(shins, 1, shell([[0.1, 0.05, 0.068, 0, 0.006], [0.24, 0.07, 0.094, 0, 0.012], [0.36, 0.066, 0.084, 0, 0.01]], Math.PI - 0.85, Math.PI + 0.85, 6, 0.012, 0.18));
  add(shins, 1, slab([[-0.074, 0.08], [-0.094, 0.28], [-0.1, 0.4], [-0.116, 0.39], [-0.108, 0.27], [-0.088, 0.09]], 0.018, 0.005));
  add(shins, 0, shell([[0.4, 0.04, 0.07, 0, -0.012], [0.455, 0.062, 0.088, 0, -0.014], [0.51, 0.058, 0.084, 0, -0.012], [0.56, 0.03, 0.062, 0, -0.012]], -1.25, 1.25, 8, 0.016, 0.16, 2.1));

  // Thighs: thick armour all round the front, a second plate outside.
  add(thighs, 2, loft([[0, 0.044, 0.046], [0.12, 0.054, 0.06], [0.34, 0.08, 0.088], [0.48, 0.07, 0.074]], 10));
  add(thighs, 2, new THREE.CylinderGeometry(0.052, 0.052, 0.13, 14).toNonIndexed().rotateZ(Math.PI / 2));
  add(thighs, 1, new THREE.CylinderGeometry(0.032, 0.032, 0.15, 10).toNonIndexed().rotateZ(Math.PI / 2));
  add(thighs, 0, shell(flow([[0.075, 0.056, 0.072, 0, -0.008], [0.16, 0.076, 0.096, 0, -0.008], [0.3, 0.098, 0.118, 0, -0.006], [0.41, 0.096, 0.114, 0, -0.002], [0.475, 0.074, 0.094]], 2), -1.7, 1.7, 14, 0.014, 0.1, 2.2));
  add(thighs, 1, shell([[0.12, 0.062, 0.08, 0, 0.004], [0.28, 0.09, 0.106, 0, 0.004], [0.4, 0.086, 0.1]], Math.PI - 1.15, Math.PI + 1.15, 8, 0.012, 0.16));
  both((s) => shell([[0.2, 0.09, 0.09], [0.32, 0.114, 0.106], [0.44, 0.112, 0.1], [0.5, 0.08, 0.076]], s * 1.57 - 0.75, s * 1.57 + 0.75, 6, 0.014, 0.2), [BONE.thighL, BONE.thighR], 0);

  // Hips and waist: black, thin, with the rams that carry the chest.
  add(BONE.torso, 2, loft([[-0.1, 0.05, 0.05], [-0.04, 0.115, 0.075], [0.03, 0.12, 0.078], [0.07, 0.06, 0.055]], 10));
  add(BONE.torso, 0, shell([[-0.13, 0.022, 0.072], [-0.05, 0.075, 0.094], [0.035, 0.125, 0.09], [0.07, 0.11, 0.08]], -1.0, 1.0, 6, 0.012, 0.05));
  add(BONE.torso, 1, shell([[-0.1, 0.05, 0.08], [0, 0.125, 0.092], [0.06, 0.12, 0.086]], Math.PI - 1.0, Math.PI + 1.0, 6, 0.012, 0.1));
  add(BONE.torso, 2, loft([[0.05, 0.05, 0.048], [0.15, 0.042, 0.042], [0.25, 0.07, 0.056]], 10));
  for (let i = 0; i < 4; i++) add(BONE.torso, 1, loft([[0.075 + i * 0.04, 0.03, 0.022, 0, 0.044], [0.1 + i * 0.04, 0.026, 0.018, 0, 0.046]], 6));
  for (const x of [-0.072, 0.072]) add(BONE.torso, 1, new THREE.CylinderGeometry(0.011, 0.014, 0.2, 6).toNonIndexed().rotateZ(-x * 1.4).translate(x, 0.145, -0.012));

  // Chest: a black cage, and plates that stand off it with a gap down the middle for the light.
  add(BONE.torso, 2, loft([[0.2, 0.07, 0.06], [0.28, 0.125, 0.088], [0.42, 0.185, 0.108], [0.5, 0.17, 0.09], [0.55, 0.07, 0.06]], 12));
  both((s) => shell([[0.235, 0.09, 0.084], [0.3, 0.14, 0.116], [0.4, 0.195, 0.142], [0.47, 0.21, 0.136], [0.525, 0.17, 0.104]], s > 0 ? 0.1 : -1.5, s > 0 ? 1.5 : -0.1, 6, 0.014, 0.09), T, 0);
  both((s) => shell([[0.165, 0.058, 0.066], [0.21, 0.082, 0.086], [0.25, 0.098, 0.098]], s > 0 ? 0.12 : -1.3, s > 0 ? 1.3 : -0.12, 4, 0.01, 0.1), T, 1);
  add(BONE.torso, 0, shell([[0.27, 0.12, 0.1], [0.38, 0.18, 0.13], [0.49, 0.18, 0.126], [0.54, 0.12, 0.1]], Math.PI - 1.35, Math.PI + 1.35, 8, 0.014, 0.12));
  // Collar, open in front.
  add(BONE.torso, 1, shell([[0.5, 0.115, 0.095, 0, 0.012], [0.56, 0.09, 0.08, 0, 0.02], [0.635, 0.098, 0.095, 0, 0.03]], 0.75, TAU - 0.75, 12, 0.012, 0.07));
  // Two vents on the back, swept like folded wings.
  both((s) => slab([[0.11, 0.26], [0.17, 0.3], [0.215, 0.56], [0.2, 0.68], [0.15, 0.54]], 0.05).rotateY(s * 0.2).rotateZ(-s * 0.16).translate(s * 0.055, 0, 0), T, 1);
  // Shoulders: high plates that sweep up and out.
  both((s) => shell(flow([[-0.12, 0.066, 0.086], [-0.03, 0.084, 0.112], [0.05, 0.082, 0.108], [0.1, 0.052, 0.074, 0.006], [0.125, 0.014, 0.022, 0.03]], 2), 0.12, Math.PI - 0.12, 8, 0.014, 0.1).scale(s, 1, 1).rotateZ(-s * 0.2).translate(s * 0.228, 0.485, 0), T, 0);
  both((s) => shell([[0.06, 0.072, 0.1], [0.11, 0.05, 0.08], [0.135, 0.012, 0.03]], 0, TAU, 12, 0.012).rotateZ(-s * 0.2).translate(s * 0.232, 0.478, 0), T, 0);
  both((s) => new THREE.SphereGeometry(0.066, 10, 8).toNonIndexed().translate(s * 0.25, 0.47, 0), T, 2);
  // Neck.
  add(BONE.torso, 2, loft([[0.5, 0.05, 0.05, 0, 0.012], [0.6, 0.036, 0.038, 0, -0.006], [0.7, 0.036, 0.04, 0, -0.022]], 8));

  // Upper arm and elbow.
  add(arms, 2, loft([[0, 0.03, 0.03], [0.16, 0.034, 0.036], [0.32, 0.04, 0.042]], 8));
  add(arms, 0, shell([[0.07, 0.04, 0.046], [0.15, 0.054, 0.06], [0.26, 0.056, 0.062], [0.3, 0.046, 0.05]], -2.3, 2.3, 8, 0.01, 0.1));
  add(arms, 1, new THREE.CylinderGeometry(0.036, 0.036, 0.092, 10).toNonIndexed().rotateZ(Math.PI / 2));
  // Forearm: a gauntlet with a blade past the elbow (z points out of the elbow).
  add(fores, 2, loft([[0.02, 0.022, 0.024], [0.2, 0.03, 0.034], [0.33, 0.026, 0.026]], 8));
  add(fores, 0, shell([[0.05, 0.034, 0.036], [0.13, 0.046, 0.052], [0.25, 0.054, 0.06], [0.31, 0.042, 0.048]], -2.7, 2.7, 8, 0.01, 0.08));
  add(fores, 1, slab([[0.04, 0.12], [0.066, 0.2], [0.078, 0.3], [0.1, 0.43], [0.05, 0.32], [0.036, 0.2]], 0.018, 0.005));
  // Hand: a fist of four fingers.
  add(fores, 2, loft([[-0.055, 0.03, 0.022], [-0.02, 0.038, 0.026], [0.04, 0.026, 0.026]], 8));
  for (let i = 0; i < 4; i++) add(fores, 1, loft([[-0.03, 0.0085, 0.02], [0, 0.0095, 0.026], [0.022, 0.0075, 0.018]], 6).rotateX(0.5).translate(-0.0285 + i * 0.019, -0.055, -0.02));

  // Head: long, narrow, swept back. The slit is a gap between two plates.
  const skull = flow([[-0.11, 0.03, 0.045, 0, -0.03], [-0.06, 0.05, 0.075, 0, -0.012], [0, 0.064, 0.09], [0.07, 0.068, 0.096, 0, 0.008], [0.13, 0.056, 0.088, 0, 0.026], [0.17, 0.032, 0.058, 0, 0.05], [0.185, 0.008, 0.02, 0, 0.07]], 2);
  add(BONE.head, 2, loft(skull, 20, 2.2));
  const mask = (y0: number, y1: number, grow: number): Ring[] => {
    const v = new Set([y0, y1]); for (const r of skull) if (r[0] > y0 && r[0] < y1) v.add(r[0]);
    return [...v].sort((a, b) => a - b).map((y) => { let k = 0; while (k < skull.length - 2 && skull[k + 1][0] < y) k++; const a = skull[k], b = skull[k + 1], f = (y - a[0]) / (b[0] - a[0]), m = (i: number) => (a[i] ?? 0) + ((b[i] ?? 0) - (a[i] ?? 0)) * f; return [y, m(1) + grow, m(2) + grow, m(3), m(4)]; });
  };
  add(BONE.head, 0, shell(mask(0.024, 0.172, 0.014), -2.0, 2.0, 22, 0.014, 0.03, 2.2));
  add(BONE.head, 0, shell(mask(-0.125, -0.006, 0.013).map((r) => [Math.max(r[0], -0.108), r[1], r[2], r[3], r[4]] as Ring), -1.5, 1.5, 18, 0.013, 0.06, 2.2));
  add(BONE.head, 1, shell(mask(-0.05, 0.15, 0.012), Math.PI - 1.0, Math.PI + 1.0, 8, 0.012, 0.12, 2.3));
  for (const s of [-1, 1]) add(BONE.head, 1, new THREE.CylinderGeometry(0.03, 0.034, 0.02, 10).toNonIndexed().rotateZ(Math.PI / 2).translate(s * 0.074, -0.012, 0.02));
  add(BONE.head, 3, shell(mask(-0.004, 0.022, 0.004), -1.02, 1.02, 10, 0.004, 0, 2.3));

  // Lights: the heart, and two lines down the back.
  add(BONE.torso, 3, slab([[-0.128, 0.3], [-0.142, 0.4], [-0.136, 0.47], [-0.1, 0.47], [-0.1, 0.3]], 0.016, 0.003));
  for (const s of [-1, 1]) add(BONE.torso, 3, slab([[0.12, 0.3], [0.146, 0.38], [0.142, 0.5], [0.11, 0.5]], 0.012, 0.003).translate(s * 0.1, 0, 0));

  // Rifle, grip at the origin.
  add(BONE.gun, 2, slab([[0.3, 0.085], [0.3, -0.015], [0.24, -0.035], [0.12, 0.015], [0.03, -0.0], [-0.24, -0.012], [-0.3, 0.02], [-0.3, 0.075], [-0.1, 0.1], [0.12, 0.1]], 0.052, 0.01));
  add(BONE.gun, 0, slab([[0.14, 0.108], [0.1, 0.13], [-0.44, 0.122], [-0.64, 0.096], [-0.64, 0.084], [-0.28, 0.082], [-0.08, 0.104]], 0.04, 0.007));
  add(BONE.gun, 1, slab([[-0.2, 0.0], [-0.58, 0.022], [-0.62, 0.036], [-0.58, 0.05], [-0.2, 0.044]], 0.028, 0.006));
  add(BONE.gun, 2, slab([[0.0, 0.01], [0.04, 0.01], [0.075, -0.11], [0.035, -0.12]], 0.028, 0.006));
  add(BONE.gun, 1, slab([[-0.09, 0.0], [-0.17, 0.0], [-0.19, -0.1], [-0.12, -0.115]], 0.034, 0.006));
  add(BONE.gun, 3, slab([[-0.3, 0.06], [-0.56, 0.063], [-0.56, 0.072], [-0.3, 0.072]], 0.02, 0.002));

  // Armoured ones wear a second chest, wider shoulders and horns.
  add(BONE.torso, 1, shell([[0.25, 0.12, 0.13], [0.33, 0.17, 0.172], [0.44, 0.19, 0.18], [0.51, 0.15, 0.15]], -0.95, 0.95, 8, 0.03, 0.12), 1);
  both((s) => shell([[-0.16, 0.09, 0.12], [-0.05, 0.12, 0.155], [0.06, 0.12, 0.15], [0.17, 0.05, 0.07, 0.03]], 0.05, Math.PI - 0.05, 8, 0.024, 0.08).scale(s, 1, 1).rotateZ(-s * 0.24).translate(s * 0.24, 0.5, 0), T, 1, 1);
  both((s) => slab([[-0.04, 0.07], [0.06, 0.13], [0.16, 0.33], [0.1, 0.12], [0.05, 0.04]], 0.022, 0.006).rotateZ(-s * 0.2).translate(s * 0.075, 0, 0), [BONE.head, BONE.head], 1, 1);

  const merged = mergeGeometries(parts.map((g) => (g.deleteAttribute('uv'), g)))!, g = new THREE.InstancedBufferGeometry();
  for (const n of ['position', 'normal', 'aPart', 'aOut']) g.setAttribute(n, merged.getAttribute(n));
  g.instanceCount = 0;
  return g;
}
