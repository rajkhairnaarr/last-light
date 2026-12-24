import * as THREE from 'three';
import type { Fall } from '../render/life';
import type { Halo } from '../render/motion';
import { Colliders, Geo, type Tone } from './geo';
import { hash2, lerp, noise2, ridge2, smooth } from './noise';
import { tuft } from './props';
import { rockGeometry } from './shore';

/**
 * A ruined temple on a rock that hangs in the sky over the way out to sea. Nothing sends the player there: it is for whoever looks up.
 * Built around its own origin (the middle of the lawn, front toward +z), then turned so that its sun ring frames the real sun.
 */
export const TEMPLE = { x: -34, y: 24, z: -82, yaw: 0.6 };
const RX = 13, RZ = 17, FLOOR = 0.9, TALL = 6.2;
/** Middle and radius of the furnace ring, in the temple's own space. */
const RING = { y: FLOOR + 4.1, z: -9.4, r: 3.2 };
const STONE: Tone = [0.40, 0.375, 0.335], WORN: Tone = [0.47, 0.44, 0.39], DARK: Tone = [0.24, 0.225, 0.205], GOLD: Tone = [0.62, 0.40, 0.13], CLAY: Tone = [0.34, 0.15, 0.09];

const place = new THREE.Matrix4().makeRotationY(TEMPLE.yaw).setPosition(TEMPLE.x, TEMPLE.y, TEMPLE.z);
export const templePoint = (x: number, y: number, z: number): THREE.Vector3 => new THREE.Vector3(x, y, z).applyMatrix4(place);

export const furnaceFrame = (): THREE.Matrix4 => place.clone().multiply(new THREE.Matrix4().makeTranslation(0, RING.y, RING.z));

/** The hanging rock: a level lawn, a ragged rim, and below it a keel drawn out into long teeth. */
function island(around: number, top: number, under: number): THREE.BufferGeometry {
  const pos: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
  const put = (a: number, r: number, below: boolean) => {
    const c = Math.cos(a), s = Math.sin(a), rim = 0.86 + 0.2 * noise2(c * 1.9 + 7, s * 1.9 + 7, 811) + 0.07 * noise2(c * 6 + 9, s * 6 + 9, 812);
    let k = r * rim, y = -0.5 * smooth(0.86, 1, r) - 0.12 * noise2(c * r * 6 + 5, s * r * 6 + 5, 813) * smooth(0.8, 0.95, r);
    let x = c * k * RX, z = s * k * RZ, tone = 0.21, green = 1;
    if (below) {
      const teeth = ridge2(x / 7.5 + 3, z / 7.5 + 5, 814) ** 2, fine = noise2(x / 2.4 + 9, z / 2.4 + 4, 815);
      const deep = (1 - r ** 5) * (2.6 + 5 * (1 - r * r) + 6 * teeth * (1 - r ** 3) + 1.8 * fine);
      y -= deep;
      // Beds of rock step in and out on the way down.
      const bed = deep / 1.7 + noise2(x / 5, z / 5, 816), f = bed - Math.floor(bed);
      k = 1 + 0.05 * (hash2(Math.floor(bed), 3, 817) - 0.5) - 0.05 * smooth(0.6, 1, f);
      x *= k; z *= k;
      tone *= (1 - 0.5 * smooth(1, 12, deep)) * (0.85 + 0.3 * hash2(Math.floor(bed), 5, 818));
      green = 0;
    } else green = 1 - 0.5 * smooth(0.45, 0.75, noise2(x / 2.6 + 3, z / 2.6 + 3, 819));
    pos.push(x, y, z); uv.push(x, z);
    col.push(lerp(tone * 1.03, 0.17, green), lerp(tone, 0.185, green), lerp(tone * 0.95, 0.075, green));
  };
  const rings: [number, boolean][] = [];
  for (let j = 1; j <= top; j++) rings.push([Math.sqrt(j / top), false]);
  for (let j = 0; j < under; j++) rings.push([1 - (j / under) ** 1.35, true]);
  put(0, 0, false);
  for (const [r, below] of rings) for (let i = 0; i < around; i++) put((i / around) * Math.PI * 2, r, below);
  put(0, 0, true);
  const last = pos.length / 3 - 1, at = (j: number, i: number) => 1 + j * around + (i % around);
  for (let i = 0; i < around; i++) {
    idx.push(0, at(0, i + 1), at(0, i), last, at(rings.length - 1, i), at(rings.length - 1, i + 1));
    for (let j = 0; j + 1 < rings.length; j++) idx.push(at(j, i), at(j, i + 1), at(j + 1, i), at(j, i + 1), at(j + 1, i + 1), at(j + 1, i));
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Fluted shaft. `cut` tilts the top of a broken one. */
function shaft(r: number, h: number, cut = 0): THREE.BufferGeometry {
  const g = new THREE.CylinderGeometry(r * 0.84, r, h, 24, cut ? 2 : 3), p = g.getAttribute('position');
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), d = Math.hypot(x, z);
    if (d < 0.01) { if (cut && y > 0) p.setY(i, y - cut * 0.2); continue; }
    const n = (Math.round((Math.atan2(z, x) / (Math.PI * 2)) * 24) + 24) % 24, k = n & 1 ? 0.9 : 1;
    p.setXYZ(i, x * k, y + (cut && y > h * 0.49 ? (x / r) * cut * 0.5 - hash2(n >> 1, 2, 820) * cut * 0.5 : 0), z * k);
  }
  g.computeVertexNormals();
  return g;
}

export interface Temple { rock: THREE.BufferGeometry; stone: THREE.BufferGeometry; greens: THREE.BufferGeometry[]; fall: Fall; fires: { at: THREE.Vector3; size: number }[] }

export function buildTemple(glow: Geo, halos: Halo[], out: Colliders): Temple {
  const g = new Geo(), rock = new Geo(true), col = new Colliders();
  rock.add(island(72, 7, 20), [1, 1, 1]);
  col.add(island(28, 5, 8), 'rock');

  // Three steps, broad and shallow, then the floor in big slabs, one of them sunk.
  for (let i = 0; i < 3; i++) {
    const e = (2 - i) * 0.5;
    g.span(-6.4 - e, i * 0.3 - 0.25, -11.2 - e, 6.4 + e, (i + 1) * 0.3, 4.4 + e, i === 2 ? WORN : STONE);
    col.span(-6.4 - e, i * 0.3 - 0.25, -11.2 - e, 6.4 + e, (i + 1) * 0.3, 4.4 + e, 'concrete');
  }
  g.box(0, FLOOR, -4, 2.6, 0.02, 14.4, CLAY, 0, false); // the worn red way up the middle

  // Columns. The third number is how much of it still stands.
  const cols: [number, number, number][] = [[-1.95, 3.3, 1], [1.95, 3.3, 1]];
  for (const [i, z] of [3.3, -0.1, -3.5, -6.9, -10.3].entries()) cols.push([-5.4, z, [1, 1, 1, 0.34, 1][i]], [5.4, z, [1, 1, 0.55, 1, 0.2][i]]);
  for (const [x, z, k] of cols) {
    const h = (TALL - 0.75) * k, y = FLOOR + 0.35;
    g.box(x, FLOOR, z, 1.42, 0.2, 1.42, STONE, 0, false); g.cyl(x, FLOOR + 0.2, z, 0.64, 0.17, WORN, 16, 0.56);
    g.add(shaft(0.5, h, k < 1 ? 0.7 : 0), WORN, { x, y: y + h / 2, z }, FLOOR);
    if (k === 1) { g.cyl(x, y + h, z, 0.43, 0.2, STONE, 16, 0.68); g.box(x, y + h + 0.2, z, 1.4, 0.2, 1.4, WORN, 0, false); }
    col.cyl(x, FLOOR, z, 0.52, k === 1 ? TALL : h + 0.35, 'concrete', 8);
  }
  const lintel = (x0: number, z0: number, x1: number, z1: number) => {
    const y = FLOOR + TALL;
    g.span(x0, y, z0, x1, y + 0.62, z1, STONE); g.span(x0 - 0.12, y + 0.62, z0 - 0.12, x1 + 0.12, y + 0.86, z1 + 0.12, WORN);
    col.span(x0, y, z0, x1, y + 0.86, z1, 'concrete');
  };
  lintel(-6.0, 2.75, 6.0, 3.85); lintel(-5.95, -4.1, -4.85, 2.75); lintel(4.85, -1.3, 5.95, 2.75);
  // Blocks along the frieze.
  for (let i = 0; i < 13; i++) g.box(-5.4 + i * 0.9, FLOOR + TALL + 0.14, 3.87, 0.34, 0.42, 0.1, DARK, 0, false);

  // The gable over the front, and what is left of the roof behind it.
  const eave = FLOOR + TALL + 0.86, rise = 2.3, half = 6.3;
  const gable = new THREE.ExtrudeGeometry(new THREE.Shape([new THREE.Vector2(-half, 0), new THREE.Vector2(half, 0), new THREE.Vector2(0, rise)]), { depth: 0.6, bevelEnabled: false });
  g.add(gable, STONE, { y: eave, z: 3.0 });
  g.add(new THREE.TorusGeometry(0.62, 0.1, 8, 28), GOLD, { y: eave + 0.86, z: 3.62 });
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6; g.bar([Math.cos(a) * 0.8, eave + 0.86 + Math.sin(a) * 0.8, 3.63], [Math.cos(a) * 1.02, eave + 0.86 + Math.sin(a) * 1.02, 3.63], 0.045, GOLD, 4); }
  const slope = Math.atan2(rise, half), run = Math.hypot(rise, half);
  const slab = (side: number, from: number, to: number, z0: number, z1: number, tone: Tone) => {
    const m = (from + to) / 2, at = { x: side * half * (1 - m), y: eave + rise * m + 0.14, z: (z0 + z1) / 2, rz: -side * slope };
    const make = () => new THREE.BoxGeometry(run * (to - from) - 0.04, 0.26, z1 - z0 - 0.04);
    g.add(make(), tone, at);
    const solid = make(); solid.rotateZ(at.rz).translate(at.x, at.y, at.z); col.add(solid, 'concrete');
  };
  // Courses of roof stone; the right side fell in, the back is open to the sky.
  for (let r = 0; r < 4; r++) for (const side of [-1, 1]) {
    const back = side < 0 ? [-4.2, -3.4, -1.9, -2.6][r] : [-1.4, 0.4, 1.5, 0.2][r];
    slab(side, r / 4 - (r ? 0 : 0.06), (r + 1) / 4, back, 4.0, hash2(r, side + 2, 821) > 0.5 ? CLAY : [0.29, 0.14, 0.09]);
  }

  // The ring of the quantum furnace. Seen from the front steps the sunset stands in it. What turns and burns is in render/furnace.ts.
  const ringY = RING.y, R = RING.r, ringZ = RING.z;
  g.box(0, FLOOR, ringZ, 4.6, 0.5, 1.5, STONE); g.box(0, FLOOR + 0.5, ringZ, 3.2, 0.42, 1.1, WORN);
  g.add(new THREE.TorusGeometry(R, 0.3, 10, 64), GOLD, { y: ringY, z: ringZ });
  // Dark clamps on the gold, each with a cold slit of light.
  for (let i = 0; i < 8; i++) {
    const a = (i + 0.5) * (Math.PI / 4), c = Math.cos(a), s = Math.sin(a);
    g.add(new THREE.BoxGeometry(0.86, 0.62, 0.92), [0.055, 0.062, 0.07], { x: c * R, y: ringY + s * R, z: ringZ, rz: a });
    for (const f of [-1, 1]) glow.add(new THREE.BoxGeometry(0.5, 0.07, 0.03).rotateZ(a).translate(c * R, ringY + s * R, ringZ + f * 0.47).applyMatrix4(place), [0.5, 1.7, 2.6]);
  }
  for (let i = 0; i < 24; i++) {
    const a = (i * Math.PI) / 12, c = Math.cos(a), s = Math.sin(a), far = R + (i % 2 ? 0.75 : 1.35);
    if (s < -0.8 || i === 4 || i === 5) continue; // the stand, and two rays that broke off
    g.bar([c * (R + 0.2), ringY + s * (R + 0.2), ringZ], [c * far, ringY + s * far, ringZ], 0.13, GOLD, 5, 0.03);
  }
  col.box(0, FLOOR, ringZ, 4.6, 0.92, 1.5, 'concrete');
  for (let i = 0; i < 16; i++) { const a = (i * Math.PI) / 8, b = new THREE.BoxGeometry(1.35, 0.6, 0.6); b.rotateZ(a + Math.PI / 2).translate(Math.cos(a) * R, ringY + Math.sin(a) * R, ringZ); col.add(b, 'metal'); }

  // A bowl of fire each side of the steps.
  const fires: Temple['fires'] = [];
  const bowl = (x: number, y: number, z: number, k: number) => {
    g.cyl(x, y, z, 0.5 * k, 0.2 * k, STONE, 12); g.cyl(x, y + 0.2 * k, z, 0.26 * k, 0.75 * k, WORN, 12, 0.2 * k); g.cyl(x, y + 0.95 * k, z, 0.24 * k, 0.4 * k, GOLD, 16, 0.78 * k);
    glow.add(new THREE.SphereGeometry(0.62 * k, 12, 5, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.3, 1).applyMatrix4(new THREE.Matrix4().makeTranslation(x, y + 1.3 * k, z).premultiply(place)), [3.6, 1.25, 0.28]);
    col.cyl(x, y, z, 0.5 * k, 1.4 * k, 'concrete', 8);
    const p = templePoint(x, y + 1.9 * k, z);
    halos.push({ x: p.x, y: p.y, z: p.z, size: 6 * k, color: [1.5, 0.66, 0.2], pulse: 0.25 });
    fires.push({ at: templePoint(x, y + 1.32 * k, z), size: 1.7 * k });
    return p;
  };
  const core = templePoint(0, ringY, ringZ);
  halos.push({ x: core.x, y: core.y, z: core.z, size: 11, color: [0.16, 0.5, 0.85], pulse: 0.2 });
  bowl(-3.6, 0, 6.6, 0.8); bowl(3.6, 0, 6.6, 0.8);

  // What fell lies where it fell.
  const drum = (x: number, z: number, y: number, len: number, ry: number, lean = 0) => {
    const s = shaft(0.47, len); s.rotateZ(Math.PI / 2 + lean).rotateY(ry).translate(x, y, z); g.add(s, STONE, undefined, y - 0.6);
    const c = new THREE.BoxGeometry(len, 0.8, 0.8); c.rotateZ(lean).rotateY(ry).translate(x, y, z); col.add(c, 'concrete');
  };
  drum(8.6, -3.0, 0.42, 2.6, 0.35); drum(9.4, 0.6, 0.42, 1.5, 1.2); drum(2.9, -5.0, FLOOR + 0.45, 1.9, 0.9); drum(-7.9, -7.6, 0.9, 2.8, 0.2, 0.42); drum(6.8, 8.2, 0.4, 1.2, 2.1);
  for (const [x, z, s, ry] of [[7.9, 4.4, 1.1, 0.4], [-8.6, -3.2, 0.9, 1.1], [3.4, -2.4, 0.8, 0.7], [-7.4, 8.6, 1.0, 0.2], [8.2, -9.2, 1.2, 0.9]]) {
    const y = Math.abs(x) < 6 ? FLOOR : -0.05;
    g.box(x, y, z, s * 1.5, s * 0.6, s, STONE, ry); col.box(x, y, z, s * 1.5, s * 0.6, s, 'concrete', ry);
  }
  // Broken stones that never came down, hanging round the rock.
  for (const [x, y, z, s, seed] of [[16.5, 2.5, 4, 1.5, 831], [-17, -3, 7, 1.9, 832], [17.5, -5, -9, 2.2, 833], [-15.5, 5, -9, 1.2, 834], [6, -9, 19.5, 1.3, 835]] as const) {
    rock.raw(rockGeometry(x, y, z, s, s * 0.8, s, seed, 3, 0.2, true)); col.add(rockGeometry(x, y, z, s, s * 0.8, s, seed, 1, 0.2, true), 'rock');
  }
  for (const [x, y, z, a, b] of [[13.5, 4.4, -1.5, 0.5, 0.7], [-14.6, 2.0, 1.0, -0.6, 2.0], [11.5, 7.0, -8, 1.0, 0.2]]) { const s = shaft(0.46, 1.8, 0.5); s.rotateZ(a).rotateY(b).translate(x, y, z); g.add(s, STONE); }

  // Long dry grass on the rim and round the steps; the way up stays clear.
  const greens: THREE.BufferGeometry[] = [];
  for (let i = 0; i < 90; i++) {
    const a = hash2(i, 1, 840) * 6.283, r = 0.55 + 0.34 * hash2(i, 2, 840), x = Math.cos(a) * r * RX * 0.92, z = Math.sin(a) * r * RZ * 0.92;
    if ((Math.abs(x) < 7.6 && z > -12.4 && z < 5.6) || (Math.abs(x) < 3 && z > 0)) continue;
    const p = templePoint(x, -0.08, z);
    greens.push(tuft(p.x, p.y, p.z, 0.45 + 0.5 * hash2(i, 3, 840), 9, 850 + i));
  }

  // Rain gathers on the lawn and goes over the edge, all the way down to the sea.
  const lip = templePoint(-9.6, -0.5, 8.6), way = templePoint(-10.6, -0.5, 9.5).sub(lip).setY(0).normalize(), line: THREE.Vector3[] = [];
  for (let i = 0; i <= 14; i++) { const t = i / 14; line.push(new THREE.Vector3(lip.x + way.x * 3.6 * t ** 0.6, lerp(lip.y + 0.2, -0.2, t ** 1.2), lip.z + way.z * 3.6 * t ** 0.6)); }

  for (const c of col.list) { c.geometry.applyMatrix4(place); out.add(c.geometry, c.surface); }
  const turned = (m: Geo) => m.merged()!.applyMatrix4(place);
  return { rock: turned(rock), stone: turned(g), greens, fall: { line, out: way, top: 1.7, foot: 6 }, fires };
}
