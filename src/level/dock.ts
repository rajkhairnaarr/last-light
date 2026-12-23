import * as THREE from 'three';
import type { Halo } from '../render/motion';
import { type Colliders, Geo } from './geo';
import { DECK, GATE_DOCK, GATE_SHORE, LAMP, PAINT, SKY, crate, festoon } from './ship';

export const DOCK_Y = 1.6;
const plank = (t: number): [number, number, number] => [t * 2.75, t * 2.35, t * 1.85];
export const HUT_LIGHT = new THREE.Vector3(28, DOCK_Y + 2.5, 5);

export function buildDock(g: Geo, wood: Geo, glow: Geo, sway: Geo, halos: Halo[], col: Colliders): void {
  const Y = DOCK_Y;
  wood.tint(PAINT.timber); g.tint(PAINT.grey);
  // Slab, planks, fender timbers, piles.
  wood.span(15, Y - 0.35, -6, 35.5, Y - 0.05, 20, 0.12);
  for (let x = 15.25; x < 35.5; x += 0.5) wood.box(x, Y - 0.06, 7, 0.46, 0.06, 26, plank(0.1 + 0.03 * Math.sin(x * 7.3)), 0, false);
  col.span(15, Y - 0.5, -6, 35.5, Y, 20, 'wood');
  wood.span(14.8, Y - 0.6, -6.1, 15.05, Y + 0.14, 20.1, 0.13); wood.span(15, Y - 0.6, 19.9, 35.5, Y + 0.14, 20.15, 0.13);
  for (let z = -5; z <= 20; z += 4.1) for (const x of [15.1, 21, 27, 33]) wood.cyl(x, -2, z, 0.24, 3.4, 0.09, 8);
  for (let z = -5; z <= 20; z += 4.1) wood.cyl(14.75, -2, z, 0.2, 4.4, 0.1, 8);
  for (const z of [-3, 3, 11, 17]) { g.cyl(15.7, Y, z, 0.17, 0.5, 0.1, 8); g.cyl(15.7, Y + 0.42, z, 0.25, 0.12, 0.12, 8); col.cyl(15.7, Y, z, 0.24, 0.54, 'metal', 6); }

  gangway(g, col, [6.3, DECK, (GATE_DOCK[0] + GATE_DOCK[1]) / 2], [15.3, Y, 7], 1.7);
  gangway(g, col, [6.05, DECK, (GATE_SHORE[0] + GATE_SHORE[1]) / 2], [14.6, 1.5, -17], 1.7);
  // Plank landing on the rocks.
  wood.span(14.5, 1.32, -18.4, 18.2, 1.5, -15.6, 0.15); col.span(14.5, 1.1, -18.4, 18.2, 1.5, -15.6, 'wood');
  for (const x of [14.7, 16.6]) for (const z of [-18.1, -15.9]) wood.cyl(x, -1.5, z, 0.16, 3.0, 0.09, 7);
  // Mooring lines.
  for (const [a, b] of [[[6.3, 3.9, 24], [15.7, 2, 17]], [[6.4, 3.9, -6], [15.7, 2, -3]], [[4.8, 4.8, -26], [17.9, 2.25, -22.4]]] as [[number, number, number], [number, number, number]][]) rope(wood, a, b);

  hut(wood, g, glow, col);

  // Containers: one flank of the fighting lane, and the dark near frame.
  g.tint(PAINT.sand).container(18.1, Y, 13.4, 3.4, 0, 0.14); col.box(18.1, Y, 13.4, 3.4, 2.55, 2.4, 'metal');
  g.tint(PAINT.teal).container(32.2, Y, 13.4, 6.1, Math.PI / 2, 0.15); g.tint(PAINT.clay).container(32.3, Y + 2.55, 13.9, 6.1, Math.PI / 2 - 0.05, 0.13); g.tint(PAINT.cream); col.box(32.2, Y, 13.4, 2.4, 5.1, 6.1, 'metal');
  // Fuel tank on cradles.
  const t = new THREE.CapsuleGeometry(1.05, 3.4, 6, 16).rotateX(Math.PI / 2);
  g.tint(PAINT.grey).add(t, 0.2, { x: 33.35, y: Y + 1.35, z: 0.6 }, Y); g.box(33.35, Y, -0.8, 1.8, 0.7, 0.3, 0.1); g.box(33.35, Y, 2, 1.8, 0.7, 0.3, 0.1); col.box(33.35, Y, 0.6, 1.3, 2.38, 4.6, 'metal'); col.box(33.35, Y, 0.6, 2.1, 1.75, 5, 'metal');
  const put = (x: number, z: number, sx: number, h: number, sz: number, ry = 0, tone = 1) => crate(wood, col, x, z, sx, h, sz, ry, Y, tone);
  put(19.6, 3.0, 1.7, 1.1, 1.2, 0.15); put(22.85, 0.4, 1.8, 1.1, 1.3, -0.05); put(20.2, -4.2, 1.5, 1.95, 1.5, 0.08);
  put(25.2, 9.9, 1.5, 1.1, 1.2, 0.2); put(26.6, -3.2, 1.7, 1.1, 1.2, 0.05); put(17.6, 0.6, 1.4, 1.1, 1.4, -0.1); put(28.4, 11.9, 1.3, 1.1, 1.3, 0.3); put(17.4, 9.6, 1.4, 1.1, 1.4, 0, 0.85);
  // Drums.
  g.tint(PAINT.slate);
  for (const [x, z] of [[24.1, -0.2], [24.7, 0.4], [30.4, -1.2], [31, -1.8], [17.1, 17.8], [17.9, 18.1]] as const) g.cyl(x, Y, z, 0.32, 0.92, 0.15, 12);
  col.box(24.4, Y, 0.1, 1.2, 0.92, 1.2, 'metal'); col.box(30.7, Y, -1.5, 1.2, 0.92, 1.2, 'metal'); col.box(17.5, Y, 17.95, 1.5, 0.92, 1, 'metal');

  g.tint(PAINT.buff);
  // Lamp mast: the dock's landmark from every side.
  g.bar([17.2, Y, -4.2], [17.2, Y + 9.4, -4.2], 0.17, 0.1, 8, 0.1); g.bar([17.2, Y + 9.1, -4.2], [18.9, Y + 9.5, -3.6], 0.07, 0.1, 5); g.bar([17.2, Y + 7.4, -4.2], [18.5, Y + 9.3, -3.7], 0.04, 0.1, 4);
  g.box(19.0, Y + 9.36, -3.55, 0.8, 0.16, 0.42, 0.1, 0.3, false); glow.box(19.0, Y + 9.28, -3.55, 0.62, 0.08, 0.3, LAMP, 0.3, false);
  col.cyl(17.2, Y, -4.2, 0.2, 6, 'metal', 6);
  // Harbour crane skeleton at the closed end, a tall dark shape behind the dock.
  g.bar([16.4, Y, 18.6], [16.4, 13.5, 18.6], 0.32, 0.1, 8, 0.24); g.bar([16.4, 13.2, 18.6], [23.5, 16.5, 15.5], 0.2, 0.1, 6, 0.1); g.bar([16.4, 13.2, 18.6], [14, 12.4, 19.6], 0.22, 0.1, 6);
  g.bar([16.4, 15.4, 18.6], [23.5, 16.5, 15.5], 0.03, 0.08, 3); g.bar([16.4, 13, 18.6], [16.4, 15.4, 18.6], 0.12, 0.1, 6); g.bar([23.4, 16.4, 15.5], [23.4, 10.5, 15.5], 0.03, 0.08, 3); col.cyl(16.4, Y, 18.6, 0.36, 8, 'metal');

  festoon(sway, halos, [17.2, Y + 7.6, -4.2], [25, Y + 4.6, 5], 1.0, 9); festoon(sway, halos, [25, Y + 4.6, 5], [16.4, 10.5, 18.6], 1.3, 11);

}

function gangway(g: Geo, col: Colliders, a: [number, number, number], b: [number, number, number], width: number): void {
  col.ramp(b, a, width, 'metal', 0.16);
  const L = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]);
  g.add(new THREE.BoxGeometry(L, 0.1, width), 0.17, { x: (a[0] + b[0]) / 2, y: (a[1] + b[1]) / 2 - 0.05, z: a[2], rz: ang });
  const n = Math.round(L / 0.45);
  for (let i = 1; i < n; i++) g.add(new THREE.BoxGeometry(0.05, 0.04, width), 0.2, { x: a[0] + ((b[0] - a[0]) * i) / n, y: a[1] + ((b[1] - a[1]) * i) / n + 0.01, z: a[2], rz: ang });
  for (const s of [-1, 1]) {
    const z = a[2] + (s * width) / 2;
    g.bar([a[0], a[1] - 0.14, z], [b[0], b[1] - 0.14, z], 0.11, 0.12, 4);
    g.rail([[a[0], a[1], z], [b[0], b[1], z]], 1.05, 0.17, 1.4);
    const m = 6;
    for (let i = 0; i < m; i++) {
      const x0 = a[0] + ((b[0] - a[0]) * i) / m, x1 = a[0] + ((b[0] - a[0]) * (i + 1)) / m, y = a[1] + ((b[1] - a[1]) * (i + 1)) / m;
      col.wall([[x0, z], [x1, z]], y - 0.2, SKY - y + 0.2, 'metal', true, 0.06);
    }
  }
}

function rope(g: Geo, a: [number, number, number], b: [number, number, number]): void {
  const n = 7; let p = a;
  for (let i = 1; i <= n; i++) {
    const t = i / n, q: [number, number, number] = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - Math.sin(t * Math.PI) * 0.8, a[2] + (b[2] - a[2]) * t];
    g.bar(p, q, 0.045, 0.12, 4); p = q;
  }
}

/** Radio hut: enterable, west and north doors, one lamp inside and one over the west door. */
function hut(w: Geo, m: Geo, glow: Geo, col: Colliders): void {
  const g = w.tint([0.60, 0.33, 0.165]);
  const Y = DOCK_Y, x0 = 25, x1 = 31, z0 = 2, z1 = 8, h = 3, t = 0.16;
  const wall = (ax: number, ay: number, az: number, bx: number, by: number, bz: number, tone = 0.15) => { g.span(ax, Y + ay, az, bx, Y + by, bz, tone, ay === 0); col.span(ax, Y + ay, az, bx, Y + by, bz, 'wood'); };
  // West face: door z 4.2..5.8.
  wall(x0, 0, z0, x0 + t, h, 4.2); wall(x0, 2.25, 4.2, x0 + t, h, 5.8); wall(x0, 0, 5.8, x0 + t, h, z1);
  // North face: door x 28.4..30, window beside it.
  wall(x0, 0, z0, 26, h, z0 + t); wall(26, 0, z0, 27.6, 1.05, z0 + t); wall(26, 2.1, z0, 27.6, h, z0 + t); wall(27.6, 0, z0, 28.4, h, z0 + t); wall(28.4, 2.25, z0, 30, h, z0 + t); wall(30, 0, z0, x1, h, z0 + t);
  // South face with a window, blind east face.
  wall(x0, 0, z1 - t, 27, h, z1); wall(27, 0, z1 - t, 29, 1.05, z1); wall(27, 2.1, z1 - t, 29, h, z1); wall(29, 0, z1 - t, x1, h, z1); wall(x1 - t, 0, z0, x1, h, z1);
  // Cladding battens.
  for (let z = z0 + 0.4; z < z1; z += 0.6) if (z < 4.1 || z > 5.9) g.box(x0 - 0.03, Y, z, 0.07, h, 0.08, 0.17);
  for (let x = x0 + 0.4; x < x1; x += 0.6) { if (x < 25.95 || x > 30.05) g.box(x, Y, z0 - 0.03, 0.08, h, 0.07, 0.17); if (x < 26.95 || x > 29.05) g.box(x, Y, z1 + 0.03, 0.08, h, 0.07, 0.17); }
  g.span(x0 - 0.06, Y, 4.08, x0 + 0.05, Y + 2.35, 4.2, PAINT.cream); g.span(x0 - 0.06, Y, 5.8, x0 + 0.05, Y + 2.35, 5.92, PAINT.cream); g.span(x0 - 0.06, Y + 2.25, 4.08, x0 + 0.05, Y + 2.37, 5.92, PAINT.cream);
  // Gable roof, ridge along x so the gable end faces the ship.
  const pitch = 0.5, half = 3.55, slope = half / Math.cos(pitch), top = Y + h + Math.tan(pitch) * half - 0.28;
  for (const s of [-1, 1]) g.add(new THREE.BoxGeometry(7.2, 0.14, slope), [0.17, 0.115, 0.09], { x: 28, y: top - (Math.tan(pitch) * half) / 2, z: 5 + (s * half) / 2, rx: s * pitch });
  for (const x of [x0 + 0.02, x1 - 0.18]) {
    const tri = new THREE.Shape([new THREE.Vector2(-3, 0), new THREE.Vector2(3, 0), new THREE.Vector2(0, Math.tan(pitch) * 3 + 0.1)]);
    g.add(new THREE.ExtrudeGeometry(tri, { depth: 0.16, bevelEnabled: false }).rotateY(Math.PI / 2), 0.13, { x, y: Y + h - 0.05, z: 5 });
  }
  g.span(x0, Y + h - 0.06, z0, x1, Y + h, z1, 0.1); col.span(x0, Y + h - 0.05, z0, x1, Y + h + 0.1, z1, 'wood');
  // The roof is a place to stand: two walkable slopes and a flat ridge cap.
  const ridge = top + 0.08, eave = ridge - Math.tan(pitch) * half;
  for (const s of [-1, 1]) col.ramp([28, eave, 5 + s * half], [28, ridge, 5], 7.2, 'wood', 0.14);
  g.box(28, ridge - 0.06, 5, 7.3, 0.12, 0.36, [0.20, 0.14, 0.11], 0, false); col.cyl(29.6, Y + h + 0.5, 6.6, 0.16, 2.2, 'metal', 6); col.cyl(30.2, Y + h + 0.6, 3.4, 0.09, 6, 'metal', 5);
  // Stove pipe, aerial.
  m.tint(PAINT.grey);
  m.cyl(29.6, Y + h, 6.6, 0.14, 2.6, 0.08, 8); m.cyl(29.6, Y + h + 2.5, 6.6, 0.22, 0.14, 0.09, 8);
  m.bar([30.2, Y + h + 0.6, 3.4], [30.2, Y + 11.4, 3.4], 0.07, 0.1, 5, 0.03); for (const yy of [8, 9.2, 10.3]) m.bar([29.5, Y + yy, 3.4], [30.9, Y + yy, 3.4], 0.025, 0.1, 3);
  m.bar([30.2, Y + 9, 3.4], [25.4, Y + h + 0.2, 2.2], 0.02, 0.08, 3); m.bar([30.2, Y + 9, 3.4], [30.8, Y + h + 0.2, 8], 0.02, 0.08, 3);
  // Bench inside, lamps.
  g.box(30.2, Y, 5.4, 0.9, 0.95, 3, PAINT.timber); col.box(30.2, Y, 5.4, 0.9, 0.95, 3, 'wood');
  g.box(24.72, Y + 2.62, 5, 0.5, 0.08, 0.5, 0.1, 0, false); glow.add(new THREE.SphereGeometry(0.15, 10, 8), LAMP, { x: 24.62, y: Y + 2.5, z: 5 });
  glow.add(new THREE.SphereGeometry(0.13, 10, 8), LAMP, { x: HUT_LIGHT.x, y: Y + 2.62, z: HUT_LIGHT.z });
}
