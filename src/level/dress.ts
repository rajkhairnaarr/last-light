import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { Emitter, Halo } from '../render/motion';
import { DOCK_Y } from './dock';
import { type Colliders, Geo } from './geo';
import { hash2 } from './noise';
import { BUOY, IRON, OCHRE, type P3, ROPE, TARP, WHITE, coil, crabPot, floats, hang, heap, lantern, letters, lifeRing, swaying, tarped, tuft, tyre } from './props';
import { DECK, NEST, PAINT, ROOF, halfWidth, hullAt, sheer } from './ship';
import { BOULDERS, FLOATERS, coastX, shoreHeight } from './shore';

/** Clutter at the edges: what the crew left lying about. Nothing here stands on a walking line. */
export interface Kit { ship: Geo; wood: Geo; dock: Geo; sway: Geo; halos: Halo[]; puffs: Emitter[]; col: Colliders }

export function dress(k: Kit): THREE.BufferGeometry {
  k.ship.tint(null).cast(false); k.dock.tint(null).cast(false); k.wood.tint(null);
  marks(k.wood);
  aft(k); fore(k); dockside(k); beach(k);
  return greens();
}

/** Painted lines on the planks, worn by the same grain as the wood. */
function marks(w: Geo): void {
  const Y = DECK + 0.007, white: P3 = [0.62, 0.58, 0.50], yellow: P3 = [0.66, 0.42, 0.10];
  const line = (x0: number, z0: number, x1: number, z1: number, wide: number, c: P3) => {
    const L = Math.hypot(x1 - x0, z1 - z0), g = new THREE.PlaneGeometry(wide, L).rotateX(-Math.PI / 2), p = g.getAttribute('position'), f = new Float32Array(p.count * 4);
    for (let i = 0; i < p.count; i++) f.set([p.getX(i), p.getZ(i), 99, 99], i * 4);
    g.setAttribute('aFace', new THREE.BufferAttribute(f, 4));
    w.add(g, c, { x: (x0 + x1) / 2, y: Y, z: (z0 + z1) / 2, ry: Math.atan2(x1 - x0, z1 - z0) });
  };
  w.cast(false);
  // Keep-clear frame and chevrons round the hatch.
  for (const s of [-1, 1]) line(s * 2.2, -17.1, s * 2.2, -9.7, 0.12, yellow);
  for (const z of [-17.1, -9.7]) line(-2.26, z, 2.26, z, 0.12, yellow);
  for (let i = 0; i < 9; i++) for (const z of [-17.55, -9.25]) line(-2.0 + i * 0.5, z - 0.22, -1.75 + i * 0.5, z + 0.22, 0.14, i % 2 ? yellow : white);
  // Side decks: a walkway line past the house.
  for (const s of [-1, 1]) line(s * 4.85, -3.6, s * 4.85, 13.8, 0.09, yellow);
  // Drop circle for the crane on the aft deck.
  for (let i = 0; i < 28; i++) { const a = (i / 28) * 6.283, b = ((i + 0.93) / 28) * 6.283, r = 2.3; line(1.0 + Math.cos(a) * r, 27.3 + Math.sin(a) * r, 1.0 + Math.cos(b) * r, 27.3 + Math.sin(b) * r, 0.13, white); }
  line(-0.1, 27.3, 2.1, 27.3, 0.16, white); line(1.0, 26.2, 1.0, 28.4, 0.16, white);
  w.cast(true);
}

function aft({ ship: g, wood: w, sway, halos, puffs, col }: Kit): void {
  coil(g, -2.9, DECK, 32.5, 0.42, 4); coil(g, 5.5, DECK, 22.4, 0.3, 3, [0.20, 0.30, 0.33]); coil(g, -3.2, DECK, 25.4, 0.3, 3);
  g.cast(true); heap(g, 0.2, DECK, 32.6, 1.25, 0.72, 0.6, 5, true); g.cast(false); floats(g, 0.9, DECK + 0.75, 32.2, 3, 4);
  g.cast(true); tarped(g, 3.0, DECK, 32.4, 1.5, 0.95, 1.1, 0.05, 3); g.cast(false); col.box(3.0, DECK, 32.4, 1.6, 0.97, 1.2, 'wood', 0.05);
  for (const y of [0, 0.4]) crabPot(g, 5.45, DECK + y, 28.9, 1.5 + y * 0.3, y ? [0.30, 0.17, 0.10] : undefined);
  col.box(5.45, DECK, 28.9, 0.66, 0.78, 0.98, 'wood', 0.05);
  // House, aft wall: life ring, axe, hose; notice board by the door.
  lifeRing(g, -3.75, DECK + 1.75, 12.12, 0); g.box(3.9, DECK + 0.5, 12.1, 0.7, 0.8, 0.18, BUOY, 0, false);
  for (const s of [-1, 1]) { lifeRing(g, s * 4.62, DECK + 1.7, s > 0 ? 6.9 : 7.6, Math.PI / 2); for (const r of [0.22, 0.30]) g.add(new THREE.TorusGeometry(r, 0.045, 5, 14), [0.42, 0.30, 0.16], { x: s * 4.66, y: DECK + 1.2, z: s > 0 ? 3.1 : 5.2, ry: Math.PI / 2 }); }
  for (const z of [16, 25]) lifeRing(g, 6.17, DECK + 0.62, z, Math.PI / 2);
  // Tools left on the winch bed, a bucket.
  g.cyl(-0.7, DECK, 28.0, 0.15, 0.3, OCHRE, 9, 0.19); g.bar([-3.0, DECK + 0.03, 28.5], [-2.3, DECK + 0.03, 28.65], 0.025, IRON, 5); g.box(-1.3, DECK, 28.5, 0.5, 0.22, 0.26, BUOY, 0.4, false);
  // Crane hook and lanterns swing.
  const h = new Geo(); h.bar([-1.5, 14.9, 25.5], [-1.5, 9.9, 25.5], 0.03, IRON, 3); h.box(-1.5, 9.4, 25.5, 0.3, 0.5, 0.3, OCHRE, 0, false); h.add(new THREE.TorusGeometry(0.17, 0.05, 5, 10, 4.4), IRON, { x: -1.5, y: 9.15, z: 25.5 });
  sway.raw(swaying(h.merged()!, hang(14.9, 0.035, 0.4)));
  lantern(sway, halos, -0.5, ROOF - 0.12, 13.55, 0.3); lantern(sway, halos, 4.6, ROOF - 0.24, 11.4, 1.7); lantern(sway, halos, -4.6, ROOF - 0.24, 11.4, 2.9);
  halos.push({ x: -2.6, y: DECK + 2.6, z: 12.3, size: 1.6, color: [1.3, 0.64, 0.24] });
  void w;
  puffs.push({ at: [0, 13.7, 9.7], n: 9, go: [7, 5.5, 4.2], from: 0.7, to: 5.5, life: 13, a: 0.30, white: 0 });
}

function fore({ ship: g, wood: w, sway, halos, col }: Kit): void {
  const edge = (z: number, off = 0.27) => halfWidth(z) - off, turn = (z: number) => Math.atan2(halfWidth(z - 0.5) - halfWidth(z + 0.5), 1);
  // Bulwark: a painted dado, a stringer, stays, freeing ports, so the bow is no longer an empty plane.
  for (const s of [-1, 1]) for (let z = -13.4; z > -33; z -= 1) {
    if (s > 0 && z < -15 && z > -19) continue;
    const x0 = edge(z, 0.235), x1 = edge(z - 1, 0.235), t0 = sheer(z), t1 = sheer(z - 1);
    g.add(quad([s * x0, DECK, z], [s * x1, DECK, z - 1], [s * x1, DECK + 0.46, z - 1], [s * x0, DECK + 0.46, z], s > 0), PAINT.teal);
    g.bar([s * (x0 - 0.02), DECK + 0.49, z], [s * (x1 - 0.02), DECK + 0.49, z - 1], 0.035, PAINT.buff, 4);
    if (Math.round(z * 10) % 20 === -14 || Math.round(z) % 2 === 0) g.bar([s * (x0 - 0.03), t0 - 0.12, z], [s * (x0 - 0.42), DECK, z], 0.045, WHITE, 4);
    else g.box(s * (x0 + 0.01), DECK + 0.05, z - 0.5, 0.05, 0.16, 0.5, IRON, -s * turn(z), false);
    void t1;
  }
  for (const [s, z] of [[1, -20.5], [1, -26.5], [-1, -22.5], [-1, -11]] as const) lifeRing(g, s * edge(z, 0.34), DECK + 0.78, z, Math.PI / 2 - s * turn(z));
  // Hawse pipes and the anchor chain from the windlass.
  for (const s of [-1, 1]) {
    const x = s * edge(-31.4, 0.32);
    g.add(new THREE.TorusGeometry(0.24, 0.08, 6, 12), IRON, { x, y: DECK + 0.62, z: -31.4, ry: Math.PI / 2 - s * turn(-31.4) }); g.add(new THREE.CircleGeometry(0.22, 12), [0.02, 0.025, 0.03], { x: x - s * 0.03, y: DECK + 0.62, z: -31.4, ry: -s * (Math.PI / 2 - turn(-31.4)) });
    for (let i = 0; i < 9; i++) { const t = i / 8; g.add(new THREE.TorusGeometry(0.085, 0.028, 4, 6), IRON, { x: s * 0.75 + (x - s * 0.75) * t, y: DECK + 0.72 - 0.35 * Math.sin(t * Math.PI), z: -28.6 - 2.8 * t, ry: s * 0.6, rz: i % 2 ? 1.4 : 0 }); }
    // Drum ends and brake wheels.
    g.cyl(s * 0.75, DECK, -29.3, 0.06, 0.9, PAINT.slate, 8); g.add(new THREE.TorusGeometry(0.19, 0.025, 5, 12), BUOY, { x: s * 0.75, y: DECK + 0.95, z: -29.3, rx: 1.1 });
  }
  // Breakwater across the bow, with the name.
  const zb = -32.75, hb = halfWidth(zb) - 0.3;
  g.span(-hb, DECK, zb - 0.08, hb, DECK + 1.28, zb, PAINT.cream); g.span(-hb, DECK, zb, hb, DECK + 0.42, zb + 0.02, PAINT.teal); g.bar([-hb, DECK + 1.3, zb - 0.04], [hb, DECK + 1.3, zb - 0.04], 0.06, PAINT.teak, 6);
  letters(g, 'HALDIS', new THREE.Vector3(-1.62, DECK + 0.62, zb + 0.015), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, 1, 0), 0.42, PAINT.slate);
  // And outside, on both bows.
  for (const s of [-1, 1]) {
    for (let i = 0; i < 6; i++) {
      const z0 = s > 0 ? -20.6 - i * 0.95 : -25.7 + i * 0.95, o = hullAt(s, z0, 1.75), u = hullAt(s, z0 + (s > 0 ? -0.9 : 0.9), 1.75).sub(o).normalize(), v = hullAt(s, z0, 2.45).sub(o).normalize();
      o.x += s * 0.03; letters(g, 'HALDIS'[i], o, u, v, 0.72, WHITE);
    }
  }
  coil(g, -4.75, DECK, -22.5, 0.32, 4); coil(g, 1.9, DECK, -30.2, 0.3, 3); coil(g, 5.3, DECK, -20.0, 0.22, 2);
  g.cast(true); heap(g, -4.6, DECK, -10.0, 0.75, 0.9, 0.42, 9, true); g.cast(false); floats(g, -4.3, DECK + 0.6, -10.0, 3, 8);
  g.box(6.02, DECK + 0.25, -14.4, 0.24, 0.75, 0.62, BUOY, 0, false); g.add(new THREE.TorusGeometry(0.2, 0.05, 5, 12), WHITE, { x: 5.88, y: DECK + 0.63, z: -14.4, ry: Math.PI / 2 });
  // House front: lanterns under the overhang, a bench, hoses.
  lantern(sway, halos, 2.4, ROOF - 0.24, -2.35, 0.8); lantern(sway, halos, -1.2, ROOF - 0.24, -2.35, 2.2); lantern(sway, halos, 6.0, ROOF - 0.24, -1.6, 1.2); lantern(sway, halos, -6.0, ROOF - 0.24, -1.6, 3.1);
  for (const x of [-0.6, 1.0, 3.2]) { g.box(x, DECK + 1.55, -2.03, 0.8, 0.62, 0.1, PAINT.buff, 0, false); g.box(x, DECK + 1.62, -2.06, 0.62, 0.48, 0.1, [2.2, 1.15, 0.46], 0, false); }
  w.box(1.9, DECK + 0.42, -2.35, 1.6, 0.07, 0.4, PAINT.teak, 0, false); for (const x of [1.2, 2.6]) w.box(x, DECK, -2.35, 0.08, 0.42, 0.36, PAINT.teak, 0, false); col.box(1.9, DECK, -2.35, 1.6, 0.49, 0.42, 'wood');
  // Derrick fall with its block; mast lamp.
  const h = new Geo(); h.bar([-6.8, 12.4, -18.5], [-6.8, 8.7, -18.5], 0.025, IRON, 3); h.box(-6.8, 8.35, -18.5, 0.2, 0.4, 0.2, OCHRE, 0, false); h.add(new THREE.TorusGeometry(0.12, 0.035, 5, 10, 4.4), IRON, { x: -6.8, y: 8.2, z: -18.5 });
  sway.raw(swaying(h.merged()!, hang(12.4, 0.05, 1.9)));
  halos.push({ x: 0, y: NEST - 0.42, z: -22.7, size: 2.4, color: [1.5, 0.74, 0.28] });
}

function quad(a: P3, b: P3, c: P3, d: P3, flip: boolean): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry(), L = Math.hypot(b[0] - a[0], b[2] - a[2]), H = d[1] - a[1];
  g.setAttribute('position', new THREE.Float32BufferAttribute([...a, ...b, ...c, ...d], 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute([0, 0, 1, 0, 1, 1, 0, 1], 2));
  g.setAttribute('aFace', new THREE.Float32BufferAttribute([0, 0, 99, 99, L, 0, 99, 99, L, H, 99, 99, 0, H, 99, 99], 4));
  g.setIndex(flip ? [0, 2, 1, 0, 3, 2] : [0, 1, 2, 0, 2, 3]);
  g.computeVertexNormals();
  return g;
}

function dockside({ dock: g, wood: w, sway, halos, puffs, col }: Kit): void {
  const Y = DOCK_Y;
  // The hut: somebody lives here. Lit windows in deep cream frames, a bench, floats, firewood, smoke.
  const lit: P3 = [1.75, 0.88, 0.34];
  const frame = (x: number, z: number, wide: number) => {
    g.box(x, Y + 1.02, z, 0.09, 0.98, wide + 0.2, WHITE, 0, false); g.box(x - 0.035, Y + 1.12, z, 0.06, 0.78, wide, lit, 0, false);
    g.box(x - 0.05, Y + 1.12, z, 0.06, 0.78, 0.05, WHITE, 0, false); g.box(x - 0.05, Y + 1.48, z, 0.06, 0.05, wide, WHITE, 0, false); g.box(x - 0.09, Y + 0.94, z, 0.24, 0.07, wide + 0.3, WHITE, 0, false);
    halos.push({ x: x - 0.25, y: Y + 1.5, z, size: 2.4, color: [0.32, 0.15, 0.05] });
  };
  frame(24.94, 3.1, 0.95); frame(24.94, 6.95, 0.95);
  const round = new THREE.CylinderGeometry(0.42, 0.42, 0.10, 16).rotateZ(Math.PI / 2); g.add(round, WHITE, { x: 24.92, y: Y + 3.72, z: 5 }); g.add(new THREE.CylinderGeometry(0.32, 0.32, 0.12, 16).rotateZ(Math.PI / 2), lit, { x: 24.9, y: Y + 3.72, z: 5 });
  halos.push({ x: 24.6, y: Y + 3.72, z: 5, size: 2.0, color: [0.6, 0.3, 0.11] }, { x: 24.5, y: Y + 2.5, z: 5, size: 2.0, color: [1.1, 0.54, 0.2] }, { x: 28, y: Y + 2.6, z: 5, size: 2.2, color: [1.2, 0.6, 0.22] });
  halos.push({ x: 23.9, y: Y + 0.03, z: 5, size: 6.5, color: [0.42, 0.21, 0.08], pool: true }, { x: 28, y: Y + 0.03, z: 5, size: 5, color: [0.5, 0.25, 0.09], pool: true });
  // Barge boards and corner boards in cream draw the outline of the house.
  for (const s of [-1, 1]) { const L = 3.55 / Math.cos(0.5); w.add(new THREE.BoxGeometry(0.1, 0.26, L), WHITE, { x: 24.38, y: Y + 3 + 1.94 - 0.42 - 0.97, z: 5 + s * 1.775, rx: s * 0.5 }); w.span(24.90, Y, 5 + s * 3 - 0.09, 24.98, Y + 3, 5 + s * 3 + 0.09, WHITE); }
  w.box(24.5, Y + 0.42, 7.0, 0.42, 0.07, 1.5, PAINT.teak, 0, false); for (const z of [6.4, 7.6]) w.box(24.5, Y, z, 0.36, 0.42, 0.08, PAINT.teak, 0, false); col.box(24.55, Y, 7.0, 0.42, 0.49, 1.5, 'wood');
  g.cyl(24.5, Y + 0.49, 7.45, 0.05, 0.1, BUOY, 8); floats(g, 24.82, Y + 2.35, 2.25, 5, 21); floats(g, 24.82, Y + 2.35, 7.85, 4, 22); lifeRing(g, 24.88, Y + 2.62, 7.0 - 3.9 + 0.0, Math.PI / 2);
  for (let i = 0; i < 26; i++) { const r = Math.floor(i / 9); w.add(new THREE.CylinderGeometry(0.085, 0.085, 0.42, 7).rotateX(Math.PI / 2), [0.42 + 0.14 * hash2(i, 1, 3), 0.27 + 0.06 * hash2(i, 2, 3), 0.15], { x: 29.35 + (i % 9) * 0.175 + r * 0.087, y: Y + 0.09 + r * 0.15, z: 8.27 }); }
  col.box(30.1, Y, 8.27, 1.65, 0.5, 0.42, 'wood');
  puffs.push({ at: [29.6, Y + 5.75, 6.6], n: 9, go: [3.2, 6.5, 1.6], from: 0.28, to: 2.6, life: 11, a: 0.42, white: 0.55 });
  // Lantern posts either side of the gangway, one on the hut corner, one at the north steps.
  for (const [x, z, d] of [[15.5, 5.5, 1], [15.5, 8.6, 1], [34.9, -5.3, -1]] as const) {
    w.cyl(x, Y, z, 0.085, 2.5, PAINT.timber, 7, 0.07); w.bar([x, Y + 2.42, z], [x + d * 0.62, Y + 2.5, z], 0.035, PAINT.timber, 5); w.bar([x, Y + 2.0, z], [x + d * 0.4, Y + 2.46, z], 0.025, PAINT.timber, 4);
    col.cyl(x, Y, z, 0.1, 2.5, 'wood', 6); lantern(sway, halos, x + d * 0.55, Y + 2.48, z, x + z, 1.25);
  }
  lantern(sway, halos, 24.55, Y + 2.78, 8.3, 2.0);
  // Pots, coils, nets, cargo.
  for (const [i, y] of [[0, 0], [1, 0.4], [2, 0.8]] as const) crabPot(g, 16.05, Y + y, -0.4, 1.57 + i * 0.12, i === 1 ? [0.30, 0.17, 0.10] : undefined);
  g.cast(true); crabPot(g, 16.05, Y, 0.65, 1.5); g.cast(false); col.box(16.05, Y, -0.4, 0.66, 1.18, 0.98, 'wood'); col.box(16.05, Y, 0.65, 0.66, 0.4, 0.98, 'wood');
  coil(g, 16.3, Y, 11.8, 0.36, 4); coil(g, 16.25, Y, 3.7, 0.3, 3); coil(g, 15.8, Y, 15.6, 0.4, 3, [0.2, 0.3, 0.33]);
  g.cast(true); heap(g, 34.5, Y, 11.4, 0.62, 1.3, 0.62, 31, true); g.cast(false); heap(g, 16.0, Y, 13.6, 0.55, 0.8, 0.4, 33, true, [0.33, 0.18, 0.09]); floats(g, 34.2, Y + 0.7, 11.8, 4, 34);
  g.cast(true); tarped(g, 34.2, Y, 8.9, 1.5, 1.0, 1.5, 0.1, 35); g.cast(false); col.box(34.2, Y, 8.9, 1.6, 1.03, 1.6, 'wood', 0.1);
  g.box(33.5, Y, 4.9, 0.8, 0.26, 0.5, OCHRE, 0.1, false); g.box(33.52, Y + 0.27, 4.88, 0.8, 0.26, 0.5, TARP, 0.2, false); g.box(33.45, Y + 0.54, 4.95, 0.8, 0.26, 0.5, OCHRE, -0.05, false); col.box(33.5, Y, 4.9, 0.84, 0.8, 0.56, 'wood', 0.1);
  for (const z of [-3.9, 1.1, 5.0, 9.4, 13.5, 17.6]) tyre(g, 14.62, 0.95, z, Math.PI / 2);
  // Container numbers.
  letters(g, '4171', new THREE.Vector3(16.38, Y + 1.7, 12.75), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, 1, 0), 0.42, WHITE);
  w.box(15.55, Y + 0.012, 7, 0.3, 0.012, 1.7, OCHRE, 0, false);
}

function beach({ dock: g, wood: w, puffs, col }: Kit): void {
  // Mooring block for the bow line.
  const x = MOORING.x, z = MOORING.z, y = shoreHeight(x, z);
  g.box(x, y - 0.4, z, 1.0, 0.95, 1.0, [0.34, 0.33, 0.31], 0.3); g.cyl(x, y + 0.55, z, 0.15, 0.42, IRON, 10); g.cyl(x, y + 0.92, z, 0.24, 0.1, IRON, 10);
  g.add(new THREE.TorusGeometry(0.18, 0.05, 5, 12), ROPE, { x, y: y + 0.72, z, rx: Math.PI / 2 }); col.box(x, y - 0.4, z, 1.0, 0.95, 1.0, 'concrete', 0.3); col.cyl(x, y + 0.55, z, 0.24, 0.47, 'metal', 6);
  // Driftwood along the high-water line.
  for (const [ax, az, bx, bz, r] of [[18.4, -43.6, 20.4, -45.1, 0.15], [30.6, -54.6, 32.8, -53.4, 0.17], [17.9, -20.2, 19.1, -19.4, 0.09], [32.6, -31.6, 34.8, -32.8, 0.16], [24.2, -56.6, 25.8, -57.2, 0.12], [21.8, -10.6, 23.6, -11.4, 0.13]] as const) {
    const a: P3 = [ax, shoreHeight(ax, az) + r * 0.6, az], b: P3 = [bx, shoreHeight(bx, bz) + r * 1.1, bz], m: P3 = [(ax + bx) / 2, (a[1] + b[1]) / 2 + r, (az + bz) / 2 + 0.12];
    w.bar(a, m, r * 0.8, [0.50, 0.44, 0.36], 7, r); w.bar(m, b, r, [0.50, 0.44, 0.36], 7, r * 0.55); w.bar(m, [m[0] + 0.3, m[1] + 0.5, m[2] - 0.35], r * 0.4, [0.50, 0.44, 0.36], 5, r * 0.15);
  }
  for (const [bx, bz] of [[19.0, -47.5], [31.8, -44.8], [20.0, -29.4]] as const) { const by = shoreHeight(bx, bz); g.add(new THREE.SphereGeometry(0.2, 10, 8), bx > 25 ? OCHRE : BUOY, { x: bx, y: by + 0.13, z: bz }); g.bar([bx, by + 0.1, bz], [bx + 0.6, by + 0.04, bz + 0.3], 0.02, ROPE, 3); }
  // Swell bursting on the rocks.
  for (const [sx, sz, a] of [[15.0, -38.2, 0.5], [15.4, -28.5, 0.34], [13.4, -47.0, 0.3], [-2.0, -38.6, 0.3]] as const) puffs.push({ at: [sx, 0.1, sz], n: 4, go: [0.9, 1.9, 0.7], from: 0.6, to: 2.2, life: 3.4, a, white: 1 });
}
/** Where the bow line comes ashore. */
export const MOORING = { x: 17.9, z: -22.4 };

/** Grass and thrift at the foot of the cliff and in the lee of rocks; kelp where the tide leaves it. */
function greens(): THREE.BufferGeometry {
  const parts: THREE.BufferGeometry[] = [];
  const clear = (x: number, z: number) => BOULDERS.every(([bx, bz, sx, , sz]) => Math.hypot((x - bx) / sx, (z - bz) / sz) > 1.02);
  for (let i = 0; i < 90; i++) {
    const c = Math.floor(i / 5), cz = -57 + hash2(c, 1, 71) * 48, x = 34.6 + hash2(c, 2, 71) * 2.6 + (hash2(i, 3, 71) - 0.5) * 2.0, z = cz + (hash2(i, 4, 71) - 0.5) * 2.6;
    if (Math.abs(z + 38) < 4.5 || !clear(x, z) || x < 34) continue;
    parts.push(tuft(x, shoreHeight(x, z) - 0.03, z, 0.42 + 0.35 * hash2(i, 5, 71), 11, i));
  }
  BOULDERS.forEach(([bx, bz, sx, , sz], k) => { for (let i = 0; i < 4; i++) {
    const a = 0.6 + hash2(k, i, 72) * 2.2, x = bx + Math.cos(a) * sx * 1.08, z = bz + Math.sin(a) * sz * 1.08;
    if (shoreHeight(x, z) > 1.0) parts.push(tuft(x, shoreHeight(x, z) - 0.03, z, 0.28 + 0.22 * hash2(k, i, 73), 8, 300 + k * 7 + i));
  } });
  for (let i = 0; i < 46; i++) {
    const z = -58 + hash2(i, 1, 74) * 46, x = coastX(z) + 0.7 + hash2(i, 2, 74) ** 1.6 * 3.4;
    if (shoreHeight(x, z) < 0.22 || Math.abs(z + 17) < 2.6 || !clear(x, z)) continue;
    parts.push(tuft(x, shoreHeight(x, z), z, 0.6 + 0.5 * hash2(i, 3, 74), 6, 500 + i, true));
  }
  // Turf on the rim of the rocks in the sky; the middle stays clear to land on.
  FLOATERS.forEach(([fx, top, fz, r], k) => { for (let i = 0; i < 9; i++) { const a = i * 0.7 + hash2(k, i, 75) * 0.5, d = r * (0.55 + 0.12 * hash2(k, i, 76)); parts.push(tuft(fx + Math.cos(a) * d, top - 0.06, fz + Math.sin(a) * d, 0.3 + 0.2 * hash2(k, i, 77), 8, 900 + k * 9 + i)); } });
  const g = mergeGeometries(parts, false)!;
  parts.forEach((p) => p.dispose());
  return g;
}
