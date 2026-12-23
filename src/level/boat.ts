import * as THREE from 'three';
import type { Halo, Sway } from '../render/motion';
import { type Colliders, Geo, loft } from './geo';
import { BUOY, IRON, OCHRE, type P3, ROPE, WHITE, coil, crabPot, letters, lifeRing, swaying } from './props';
import { LAMP, PAINT, WINDOW } from './ship';

/** Extraction launch, nose on the rocks. `at` is the middle of the hull at the waterline. */
export const BOAT = { x: 13.6, z: -58.5, yaw: 0.42 };
/** The TERN: an old fishing launch somebody has kept up. Bow along local +x. */
const toWorld = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z).applyAxisAngle(new THREE.Vector3(0, 1, 0), BOAT.yaw).add(new THREE.Vector3(BOAT.x, 0.1, BOAT.z));
export const BEACON = toWorld(-0.75, 4.55, 0);

/** Rides the swell: heave, a slow roll about the keel and a little pitch. */
const bob = (x: number, y: number, z: number): Sway => {
  const dx = x - BOAT.x, dz = z - BOAT.z, c = Math.cos(BOAT.yaw), s = Math.sin(BOAT.yaw), side = dx * s + dz * c, along = dx * c - dz * s, roll = 0.035;
  return [-(y - 0.2) * roll * s, 0.05 + side * roll + along * 0.008, -(y - 0.2) * roll * c, 1.1];
};

/** `own` and `lights` leave with the boat; `sway` and `halos` stay behind. */
export function buildBoat(own: Geo, lights: Halo[], sway: Geo, halos: Halo[], col: Colliders): void {
  const b = new Geo();
  const sheer = (x: number) => 1.0 + 0.04 * Math.max(0, x + 0.5) ** 2 + 0.02 * Math.max(0, -x - 1.5) ** 2;
  const st = [-4, -3.2, -2.2, -1.1, 0, 1.1, 2.1, 2.9, 3.6, 4.1, 4.4], w = [1.22, 1.38, 1.47, 1.5, 1.5, 1.44, 1.24, 0.96, 0.6, 0.28, 0.04];
  // Lapped strakes: each plank stands a little proud of the one below.
  const lap: [number, number, number][] = [[-0.55, 0.42, 0], [0.02, 0.80, 0], [0.02, 0.83, 1], [0.30, 0.91, 1], [0.30, 0.94, 1], [0.56, 0.97, 1], [0.56, 0.995, 1], [0.80, 1.0, 1], [0.80, 1.03, 2], [1.0, 1.04, 2]];
  for (const s of [-1, 1]) {
    const rows = st.map((x, i) => lap.map(([v, k]) => { const top = sheer(x); return [x - (i > 6 ? (1 - v) * 0.16 * (i - 6) : 0), v < 0 ? v : v * top, s * w[i] * k] as P3; }));
    const skin = loft(rows, s > 0), p = skin.getAttribute('position'), paint = new Float32Array(p.count * 3);
    for (let i = 0; i < p.count; i++) paint.set([PAINT.oxide, PAINT.cream, PAINT.teal][lap[i % lap.length][2]], i * 3);
    skin.setAttribute('color', new THREE.BufferAttribute(paint, 3));
    b.add(skin, [1, 1, 1]);
    b.add(loft(st.map((x, i) => [[x - (i > 6 ? 0.10 * (i - 6) : 0), 0.45, s * Math.max(0, w[i] * 0.9 - 0.10)], [x, sheer(x), s * Math.max(0, w[i] - 0.06)]] as P3[]), s < 0), [0.50, 0.42, 0.30]);
    for (let i = 0; i + 1 < st.length; i++) b.bar([st[i], sheer(st[i]) + 0.02, s * w[i]], [st[i + 1], sheer(st[i + 1]) + 0.02, s * w[i + 1]], 0.075, PAINT.teak, 6);
    for (const i of [1, 2, 3, 4, 5, 6]) b.box(st[i], 0.45, s * (w[i] - 0.12), 0.07, sheer(st[i]) - 0.45, 0.08, PAINT.teak, 0, false);
    // Old tyres and floats as fenders, the name on both bows.
    for (const x of [-2.8, -0.4]) b.add(new THREE.TorusGeometry(0.24, 0.09, 6, 12), IRON, { x, y: 0.55, z: s * 1.56 });
    b.add(new THREE.SphereGeometry(0.17, 10, 8).scale(1, 1.5, 1), BUOY, { x: 1.4, y: 0.55, z: s * 1.56 }); b.bar([1.4, 0.8, s * 1.54], [1.4, 1.15, s * 1.45], 0.015, ROPE, 3);
    const u = new THREE.Vector3(s, 0, -0.36).normalize(); // follows the turn of the bow
    letters(b, 'TERN', new THREE.Vector3(s > 0 ? 2.05 : 3.28, 0.80, s > 0 ? 1.31 : -0.90), u.set(s, 0, s > 0 ? -0.36 : -0.36).normalize(), new THREE.Vector3(0, 1, 0), 0.24, PAINT.slate);
  }
  b.add(loft(st.slice(0, 7).map((x, i) => [[x, 0.46, -w[i] * 0.96], [x, 0.46, w[i] * 0.96]] as P3[])), PAINT.teak);
  b.box(-4, -0.5, 0, 0.14, 1.55, 2.4, PAINT.teak, 0, false); b.box(-4.12, 0.1, 0, 0.12, 0.7, 0.34, IRON, 0, false);
  // Foredeck with a hatch, bitt, anchor and coil.
  b.add(loft([5, 6, 7, 8, 9].map((i) => [[st[i], sheer(st[i]) - 0.08, -w[i] * 0.95], [st[i], sheer(st[i]) - 0.08, w[i] * 0.95]] as P3[])), [0.62, 0.52, 0.36]);
  b.box(1.1, 0.46, 0, 0.08, 0.65, 2.7, PAINT.cream, 0, false); b.box(1.85, 1.0, 0, 0.7, 0.16, 0.7, PAINT.teal, 0, false); b.cyl(3.1, 1.1, 0, 0.08, 0.5, PAINT.teak, 6); b.bar([2.95, 1.45, -0.25], [2.95, 1.45, 0.25], 0.04, IRON, 5); coil(b, 2.65, 1.12, 0.42, 0.2, 3);
  // Wheelhouse: varnished frame, lit from inside, open aft.
  const x0 = -1.45, x1 = 0.75, hz = 0.88, y0 = 0.45, sill = 1.42, head = 2.28;
  for (const s of [-1, 1]) {
    b.span(x0, y0, s > 0 ? hz - 0.06 : -hz, x1, sill, s > 0 ? hz : -hz + 0.06, PAINT.cream); b.span(x0, head, s > 0 ? hz - 0.06 : -hz, x1, 2.5, s > 0 ? hz : -hz + 0.06, PAINT.cream);
    for (const x of [x0, -0.35, x1 - 0.09]) b.span(x, sill, s > 0 ? hz - 0.08 : -hz - 0.01, x + 0.09, head, s > 0 ? hz + 0.01 : -hz + 0.08, PAINT.teak);
    b.span(x0 + 0.09, sill, s * (hz - 0.05) - 0.01, x1 - 0.09, head, s * (hz - 0.05) + 0.01, WINDOW);
  }
  b.span(x1 - 0.06, y0, -hz, x1, sill, hz, PAINT.cream); b.span(x1 - 0.06, head, -hz, x1, 2.5, hz, PAINT.cream);
  for (const z of [-hz, -0.045, hz - 0.09]) b.span(x1 - 0.08, sill, z, x1 + 0.01, head, z + 0.09, PAINT.teak);
  b.span(x1 - 0.06, sill, -hz, x1 - 0.04, head, hz, WINDOW);
  b.box(-0.35, 2.5, 0, 2.75, 0.09, 2.2, PAINT.teal, 0, false); b.box(-0.35, 2.58, 0, 2.55, 0.05, 2.0, WHITE, 0, false);
  b.box(0.35, 0.45, 0.1, 0.5, 0.9, 1.0, PAINT.teak, 0, false); b.add(new THREE.TorusGeometry(0.2, 0.025, 5, 12), PAINT.teak, { x: 0.05, y: 1.5, z: 0.25, ry: Math.PI / 2 });
  // Roof: raft, rail, radar, searchlight, pipe, mast with the beacon.
  b.bar([-1.2, 2.82, 0.55], [-0.3, 2.82, 0.55], 0.2, WHITE, 9); lifeRing(b, -0.35, 1.0, 0.93, 0); b.cyl(0.45, 2.62, -0.4, 0.07, 0.2, IRON, 6); b.add(new THREE.SphereGeometry(0.15, 10, 8), PAINT.buff, { x: 0.5, y: 2.95, z: -0.4 });
  b.cyl(-1.2, 2.6, -0.62, 0.07, 0.9, IRON, 7); b.cyl(-1.2, 3.45, -0.62, 0.1, 0.08, IRON, 7);
  b.bar([-0.75, 2.6, 0], [-0.75, 4.42, 0], 0.05, PAINT.buff, 6, 0.035); b.bar([-0.75, 3.7, -0.6], [-0.75, 3.7, 0.6], 0.025, PAINT.buff, 4); b.box(-0.6, 3.25, 0, 0.12, 0.1, 0.7, WHITE, 0.3, false);
  b.bar([-0.75, 4.35, 0], [3.9, 1.95, 0], 0.012, IRON, 3); b.bar([-0.75, 4.35, 0], [-3.9, 1.1, 0], 0.012, IRON, 3); b.bar([-0.75, 3.7, 0.6], [-0.9, 5.2, 0.62], 0.01, IRON, 3);
  // Beacon: a small white-hot core inside an orange glass, with a guard.
  b.cyl(-0.75, 4.42, 0, 0.075, 0.05, IRON, 8); b.add(new THREE.SphereGeometry(0.045, 8, 6), [16, 9, 4], { x: -0.75, y: 4.55, z: 0 });
  for (let i = 0; i < 4; i++) { const a = i * 1.571; b.bar([-0.75 + Math.cos(a) * 0.075, 4.45, Math.sin(a) * 0.075], [-0.75 + Math.cos(a) * 0.05, 4.66, Math.sin(a) * 0.05], 0.008, IRON, 3); }
  b.cyl(-0.75, 4.65, 0, 0.06, 0.04, BUOY, 8, 0.02);
  // Working deck aft: pots, fish box, bucket, folded oilskin.
  crabPot(b, -2.7, 0.46, 0.55, 0.2); crabPot(b, -2.75, 0.46, -0.35, -0.15, [0.30, 0.17, 0.10]); crabPot(b, -2.65, 0.88, 0.2, 0.5); b.box(-3.5, 0.46, 0.6, 0.55, 0.3, 0.75, OCHRE, 0.1, false); b.cyl(-3.5, 0.46, -0.5, 0.14, 0.28, BUOY, 9, 0.17); coil(b, -1.9, 0.46, -0.85, 0.22, 3);
  b.cyl(-1.62, 2.2, 0.5, 0.05, 0.16, LAMP, 6); b.bar([-1.62, 2.36, 0.5], [-1.62, 2.5, 0.5], 0.01, IRON, 3);

  const place = (g: Geo): THREE.BufferGeometry => { const m = g.merged()!; m.rotateY(BOAT.yaw); m.translate(BOAT.x, 0.1, BOAT.z); return m; };
  own.raw(swaying(place(b), bob));
  const glow = (x: number, y: number, z: number, size: number, color: [number, number, number], pulse = 0) => { const p = toWorld(x, y, z); lights.push({ x: p.x, y: p.y, z: p.z, size, color, sway: bob(p.x, p.y, p.z), pulse }); };
  glow(-0.75, 4.55, 0, 1.5, [3.4, 0.85, 0.14], 1); glow(-1.62, 2.28, 0.5, 1.3, [1.4, 0.7, 0.26]); glow(-0.35, 1.85, 0, 3.2, [0.24, 0.11, 0.04]);
  col.box(BOAT.x, -0.5, BOAT.z, 8.2, 1.06, 2.8, 'wood', BOAT.yaw); const h = toWorld(-0.35, 0, 0); col.box(h.x, 0.5, h.z, 2.2, 2.15, 1.76, 'wood', BOAT.yaw);

  // Two buoys pull the eye along the channel, each on its own beat.
  for (const [x, z, h2, ph] of [[-7, -78, 1, 0], [6, -92, 1, 2.2]] as const) {
    const u = new Geo().tint(PAINT.clay);
    u.cyl(x, -0.4, z, 1.1 * h2, 1.1, 0.12, 12, 0.95 * h2); u.bar([x, 0.6, z], [x, 3.6 * h2, z], 0.07, 0.1, 5);
    for (const a of [0, 2.1, 4.2]) u.bar([x + Math.cos(a) * 0.8, 0.6, z + Math.sin(a) * 0.8], [x, 3 * h2, z], 0.05, 0.1, 4);
    u.add(new THREE.SphereGeometry(0.16, 8, 6), LAMP, { x, y: 3.75 * h2, z });
    const f = (px: number, y: number, pz: number): Sway => [y * 0.05, 0.10 + (px - x) * -0.05, y * 0.03 + (pz - z) * 0, ph];
    sway.raw(swaying(u.merged()!, f));
    halos.push({ x, y: 3.75 * h2, z, size: 2.6, color: [1.6, 0.7, 0.22], sway: f(x, 3.75 * h2, z), pulse: 0.6 });
  }
}
