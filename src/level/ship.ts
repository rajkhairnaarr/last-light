import * as THREE from 'three';
import { type Colliders, Geo, loft } from './geo';
import type { Halo, Sway } from '../render/motion';
import { smooth } from './noise';
import { swaying } from './props';
import { BLACK, GILT, HULL_NAVY, PALE, PLATE, SPAR, STEEL, bands, bollard, container, hatch, plate, steelCase, tarpCase, vent, yard } from './cargo';

export const DECK = 3.2, ROOF = 6.2, BRIDGE_TOP = 9.1;
/** Top of every invisible limit: 9 m above the highest thing anyone can stand on (the top house, 11 m). */
export const SKY = 32;
const BOW = -38, STERN = 34, TAPER = -13;

/** Half width of the deck edge. */
export function halfWidth(z: number): number {
  if (z > 26) return 6.5 - 0.9 * ((z - 26) / 8) ** 2;
  if (z > TAPER) return 6.5;
  const t = Math.min(1, (TAPER - z) / (TAPER - BOW));
  return 6.5 * Math.max(0, 1 - t ** 2.3) ** 0.85;
}
/** Point on the outer skin of the hull at height y, for paint and lettering. */
export function hullAt(side: number, z: number, y: number): THREE.Vector3 {
  const k = Math.max(0, (TAPER - z) / (TAPER - BOW)), v = (y + 1.2) / (DECK + 1.2);
  return new THREE.Vector3(side * halfWidth(z) * (1 - (0.12 + 0.5 * k * k) * (1 - v) ** 1.5), y, z + k * k * 6.5 * (1 - v) ** 1.2);
}
/** Top of the bulwark: rises to the bow. */
export const sheer = (z: number) => DECK + 1.05 + 0.6 * smooth(-14, -36, z) ** 1.3;

/** Starboard bulwark openings: [zMin, zMax]. */
export const GATE_DOCK: [number, number] = [6.1, 7.9];
export const GATE_SHORE: [number, number] = [-17.9, -16.1];

type P3 = [number, number, number];

/** Livery, linear colour. A clean royal ship: ivory upperworks, deep blue hull, crimson, gilded masts, pale decks. */
export const PAINT = {
  cream: [0.92, 0.90, 0.86], slate: [0.035, 0.13, 0.27], oxide: [0.40, 0.045, 0.07], buff: [0.86, 0.52, 0.13], grey: [0.42, 0.46, 0.51],
  teal: [0.04, 0.34, 0.37], clay: [0.50, 0.08, 0.09], sand: [0.66, 0.62, 0.56], teak: [0.50, 0.39, 0.31], timber: [0.36, 0.30, 0.29], dark: [0.055, 0.065, 0.07],
} satisfies Record<string, P3>;

/** Wet decking, cool and dark; and the lighter of the two case liveries. */
const DECKING: P3 = [0.27, 0.31, 0.39], STEEL_BODY: P3 = [0.130, 0.190, 0.270];

export function buildShip(g: Geo, wood: Geo, glow: Geo, sway: Geo, halos: Halo[], col: Colliders): void {
  hull(g.tint(PAINT.grey), wood, col);
  house(g.tint(PAINT.cream), glow, col);
  mast(g.tint(SPAR), glow, sway, halos);
  aftDeck(g.tint(PAINT.grey), wood, col);
  foreDeck(g.tint(PAINT.grey), wood, glow, col);
}

function hull(g: Geo, wood: Geo, col: Colliders): void {
  const zs: number[] = [];
  for (let z = STERN; z > -14; z -= 2) zs.push(z);
  for (let z = -14; z >= BOW + 0.4; z -= 1) zs.push(z);
  zs.push(BOW + 0.1);
  for (const e of [...GATE_DOCK, ...GATE_SHORE]) zs.push(e);
  zs.sort((a, b) => b - a);
  const open = (z0: number, z1: number) => [GATE_DOCK, GATE_SHORE].some(([a, b]) => (z0 + z1) / 2 > a && (z0 + z1) / 2 < b);

  for (const side of [-1, 1]) {
    const t = (z: number) => Math.max(0, (TAPER - z) / (TAPER - BOW));
    // Lower hull flares out to the deck edge, and the stem rakes forward.
    const ring = (z: number): P3[] => {
      const w = halfWidth(z), k = t(z), out: P3[] = [];
      for (const v of [0, 0.38, 0.4, 0.6, 0.93, 0.945, 1]) {
        const flare = 1 - (0.12 + 0.5 * k * k) * (1 - v) ** 1.5;
        out.push([side * w * flare, -1.2 + (DECK + 1.2) * v, z + k * k * 6.5 * (1 - v) ** 1.2]);
      }
      return out;
    };
    const skin = loft(zs.map(ring), side > 0), sp = skin.getAttribute('position'), band = new Float32Array(sp.count * 3);
    // Oxide below the waterline, slate above, a cream sheer line under the deck.
    for (let i = 0; i < sp.count; i++) band.set(sp.getY(i) < 0.5 ? PAINT.oxide : sp.getY(i) > 3 ? PAINT.cream : PAINT.slate, i * 3);
    skin.setAttribute('color', new THREE.BufferAttribute(band, 3));
    g.add(skin, [1, 1, 1]);
    // Rub rail.
    for (let i = 0; i + 1 < zs.length; i++) {
      const [a, b] = [zs[i], zs[i + 1]], wa = halfWidth(a), wb = halfWidth(b);
      if (b > BOW + 1) g.bar([side * (wa + 0.05), DECK - 0.25, a], [side * (wb + 0.05), DECK - 0.25, b], 0.13, 0.08, 5);
      if (side > 0 && open(a, b)) continue;
      const ta = sheer(a), tb = sheer(b), ia = Math.max(0, wa - 0.22), ib = Math.max(0, wb - 0.22), y = DECK - 0.05;
      g.tint(PAINT.slate).add(loft([[[side * wa, y, a], [side * wa, ta, a]], [[side * wb, y, b], [side * wb, tb, b]]], side > 0), 0.15);
      g.tint(PAINT.cream).add(loft([[[side * ia, y, a], [side * ia, ta, a]], [[side * ib, y, b], [side * ib, tb, b]]], side < 0), 0.17);
      g.add(loft([[[side * wa, ta, a], [side * ia, ta, a]], [[side * wb, tb, b], [side * ib, tb, b]]], side > 0), PAINT.teak);
      // Stays inside the bulwark.
      if (b > -13) g.box(side * (ia - 0.05), DECK, a, 0.15, (ta - DECK) * 0.9, 0.07, 0.15, 0, false);
    }
  }
  // Transom, deck plates.
  const sw = halfWidth(STERN);
  g.span(-sw, -1.2, STERN - 0.12, sw, DECK, STERN, 0.1);
  g.span(-sw, DECK, STERN - 0.2, sw, DECK + 1.05, STERN, 0.15);
  g.tint(PAINT.grey);
  wood.add(loft(zs.map((z) => [[-halfWidth(z), DECK, z], [halfWidth(z), DECK, z]] as P3[])), DECKING);
  // Steel waterway inside the bulwark: the planks end on it.
  for (const s of [-1, 1]) {
    const run = zs.filter((z) => z > -33);
    g.add(loft(run.map((z) => { const w = halfWidth(z); return [[s * (w - 0.62), DECK + 0.004, z], [s * (w - 0.2), DECK + 0.004, z]] as P3[]; }), s < 0), PLATE);
  }

  // Colliders: deck, bulwark, and a tall player-only wall on the same line.
  for (let z = STERN; z > BOW + 4; z -= 4) {
    const w = Math.max(halfWidth(z), halfWidth(z - 4));
    col.span(-w, DECK - 0.5, z - 4, w, DECK, z, 'metal');
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i + 1 < zs.length; i++) {
      const [a, b] = [zs[i], zs[i + 1]];
      if (b < -34 || (side > 0 && open(a, b))) continue;
      const pts: [number, number][] = [[side * (halfWidth(a) - 0.12), a], [side * (halfWidth(b) - 0.12), b]];
      col.wall(pts, DECK, sheer(b) - DECK, 'metal', false, 0.22);
    }
  }
  col.wall([[-sw, STERN - 0.1], [sw, STERN - 0.1]], DECK, 1.05, 'metal', false, 0.2);
}

function house(g: Geo, glow: Geo, col: Colliders): void {
  // Lower house: solid. Side decks 1.75 m wide run past it.
  g.span(-4.5, DECK, -2, 4.5, ROOF - 0.2, 12, 0.14, true);
  g.span(-4.7, ROOF - 0.22, -2.1, 4.7, ROOF, 12.1, 0.18);
  col.span(-4.5, DECK, -2, 4.5, ROOF, 12, 'metal');
  // Two-tone paint with a buff line, so the house reads as painted steel.
  for (const s of [-1, 1]) { g.span(s * 4.5, DECK, -2.02, s * 4.52, DECK + 1.0, 12.02, PAINT.teal); g.span(s * 4.5, DECK + 1.0, -2.02, s * 4.53, DECK + 1.07, 12.02, PAINT.buff); }
  for (const z of [-2.02, 12.0]) { g.span(-4.52, DECK, z, 4.52, DECK + 1.0, z + 0.02, PAINT.teal); g.span(-4.52, DECK + 1.0, z - 0.01, 4.52, DECK + 1.07, z + 0.03, PAINT.buff); }
  // Doors, vents, pipes: relief for the raking light.
  for (const [x, z] of [[4.5, 9.5], [4.5, 1.5], [-4.5, 9.5], [-4.5, 3]] as const) {
    g.box(x, DECK + 0.2, z, 0.16, 2.1, 1.1, PAINT.teak); g.box(x * 1.02, DECK + 1.6, z, 0.12, 0.35, 0.35, PAINT.dark);
  }
  for (const z of [-0.6, 4.2, 6.2, 11.4]) for (const s of [-1, 1]) g.bar([s * 4.58, DECK, z], [s * 4.58, ROOF, z], 0.07, 0.12, 5);
  g.box(-2.6, DECK + 0.1, 12, 1.2, 2.2, 0.16, PAINT.teak);
  for (const x of [-1, 0.6, 2.2]) { g.box(x, DECK + 1.7, 12, 0.7, 0.5, 0.12, PAINT.dark); glow.box(x, DECK + 1.75, 12.07, 0.6, 0.4, 0.03, WINDOW, 0, false); g.box(x, DECK + 1.64, 12.03, 0.84, 0.06, 0.16, PAINT.buff); }
  glow.box(-2.6, DECK + 2.55, 12.12, 0.5, 0.12, 0.14, LAMP, 0, false);

  // Bridge wings overhang the side decks.
  for (const s of [-1, 1]) {
    g.span(s > 0 ? 4.5 : -6.4, ROOF - 0.22, -2.1, s > 0 ? 6.4 : -4.5, ROOF, 0.4, 0.16);
    col.span(s > 0 ? 4.5 : -6.4, ROOF - 0.22, -2, s > 0 ? 6.4 : -4.5, ROOF, 0.4, 'metal');
    g.span(s > 0 ? 6.28 : -6.4, ROOF, -2.1, s > 0 ? 6.4 : -6.28, ROOF + 1.1, 0.4, 0.14);
    g.bar([s * 6.2, DECK + 1, -1.9], [s * 4.7, ROOF - 0.2, -1.9], 0.07, 0.12, 5);
    g.bar([s * 6.3, DECK, 0.3], [s * 6.3, ROOF, 0.3], 0.07, 0.12, 5);
    col.wall([[s * 4.6, 0.4], [s * 6.34, 0.4], [s * 6.34, -2.05]], ROOF, 1.1, 'metal', false, 0.12);
    g.span(s > 0 ? 4.6 : -6.4, ROOF, 0.3, s > 0 ? 6.4 : -4.6, ROOF + 1.1, 0.4, 0.14);
  }

  // Bridge room: walls with real openings.
  const [x0, x1, z0, z1, y0, y1] = [-3, 3, -0.4, 7, ROOF, BRIDGE_TOP - 0.25], sill = y0 + 1.05, head = y0 + 2.2;
  const wall = (ax: number, ay: number, az: number, bx: number, by: number, bz: number) => {
    g.span(ax, ay, az, bx, by, bz, 0.15); col.span(ax, ay, az, bx, by, bz, 'metal');
  };
  wall(x0, y0, z0, x1, sill, z0 + 0.14);
  wall(x0, head, z0, x1, y1, z0 + 0.14);
  wall(x0, y0, z1 - 0.14, x1, sill, z1); wall(x0, head, z1 - 0.14, x1, y1, z1);
  wall(-3, sill, z1 - 0.14, -1.7, head, z1); wall(1.7, sill, z1 - 0.14, 3, head, z1);
  for (let i = 0; i <= 6; i++) g.box(x0 + 0.08 + i * 0.973, sill, z0 + 0.07, 0.14, head - sill, 0.16, 0.12, 0, false);
  for (let i = 0; i <= 2; i++) g.box(-1.7 + i * 1.7, sill, z1 - 0.07, 0.12, head - sill, 0.14, 0.12, 0, false);
  for (const s of [-1, 1]) {
    const [a, b] = s > 0 ? [2.86, 3] : [-3, -2.86];
    wall(a, y0, z0, b, sill, 4.4); wall(a, head, z0, b, y1, 4.4);
    for (const z of [z0 + 0.1, 1.2, 2.8, 4.3]) g.box(s * 2.93, sill, z, 0.14, head - sill, 0.14, 0.12, 0, false);
    wall(a, y0, 6.1, b, y1, z1);
    wall(a, y0 + 2.2, 4.4, b, y1, 6.1);
  }
  // Consoles: crouch cover inside.
  g.box(0, y0, 0.55, 4.4, 1.0, 0.7, PAINT.slate); col.box(0, y0, 0.55, 4.4, 1.0, 0.7, 'metal');
  g.box(0, y0, 5.2, 1.6, 1.05, 0.9, PAINT.slate); col.box(0, y0, 5.2, 1.6, 1.05, 0.9, 'metal');
  glow.box(-1.0, y0 + 1.0, 0.7, 0.8, 0.05, 0.3, [0.5, 1.1, 1.3], 0, false);
  glow.box(0, y1 - 0.06, 3.2, 1.4, 0.05, 0.16, LAMP, 0, false);
  // Roof with visor.
  g.span(-3.5, y1, -1.3, 3.5, BRIDGE_TOP, 7.4, 0.19); col.span(-3.5, y1, -1.3, 3.5, BRIDGE_TOP, 7.4, 'metal');

  // Top house and funnel: the stepped outline.
  g.span(-2.1, BRIDGE_TOP, 1.4, 2.1, BRIDGE_TOP + 1.7, 6.2, 0.13, true);
  g.span(-2.3, BRIDGE_TOP + 1.7, 1.2, 2.3, BRIDGE_TOP + 1.86, 6.4, 0.17); col.span(-2.2, BRIDGE_TOP, 1.3, 2.2, BRIDGE_TOP + 1.86, 6.3, 'metal');
  col.cyl(0, BRIDGE_TOP + 1.86, 3.4, 0.3, 6, 'metal', 6); col.cyl(1.5, BRIDGE_TOP + 1.86, 5.2, 0.72, 1.55, 'metal', 8);
  const f = new THREE.CylinderGeometry(0.95, 1.25, 6.4, 14); f.scale(0.85, 1, 1.25);
  g.add(f, HULL_NAVY, { x: 0, y: ROOF + 3.2, z: 9.3, rx: 0.08 }, ROOF);
  const lip = new THREE.CylinderGeometry(1.08, 1.02, 0.5, 14); lip.scale(0.85, 1, 1.25);
  g.add(lip, PAINT.dark, { x: 0, y: ROOF + 6.2, z: 9.55, rx: 0.08 });
  for (const s of [-0.35, 0.35]) g.bar([s, ROOF + 6, 9.5], [s, ROOF + 7.4, 9.7], 0.16, 0.06, 7);
  col.box(0, ROOF, 9.3, 2.1, 5, 2.6, 'metal');
  const ring = new THREE.CylinderGeometry(1.03, 1.075, 1.0, 14); ring.scale(0.85, 1, 1.25);
  g.add(ring, GILT, { x: 0, y: ROOF + 5.2, z: 9.46, rx: 0.08 });
  g.tint(PAINT.cream);
  // Life raft canisters and domes.
  for (const s of [-1, 1]) {
    g.bar([s * 3.9, ROOF + 0.55, 9.8], [s * 3.9, ROOF + 0.55, 11.3], 0.36, 0.3, 10);
    col.box(s * 3.9, ROOF, 10.55, 0.76, 0.92, 1.56, 'metal');
  }
  g.add(new THREE.SphereGeometry(0.75, 14, 10), 0.3, { x: 1.5, y: BRIDGE_TOP + 2.7, z: 5.2 });
  g.bar([1.5, BRIDGE_TOP + 1.8, 5.2], [1.5, BRIDGE_TOP + 2.4, 5.2], 0.3, 0.1, 8);

  // Roof rails, open where the ramps arrive.
  const R = ROOF;
  const rails: P3[][] = [
    [[4.55, R, 0.4], [4.55, R, 12], [-0.4, R, 12]], [[-4.55, R, 0.4], [-4.55, R, 12], [-2, R, 12], [-2, R, 13.6], [-0.4, R, 13.6]],
    [[4.5, R, -2], [-2.7, R, -2]], [[-4.5, R, -2], [-6.3, R, -2]], [[6.3, R, -2], [4.5, R, -2]],
  ];
  for (const r of rails) { g.rail(r, 1.05, 0.16); col.wall(r.map(([x, , z]) => [x, z]), R, 1.1, 'metal', true, 0.06); }

  // Aft stair up to the roof, and fore stair down to the foredeck.
  g.span(-2, R - 0.18, 12, -0.4, R, 13.6, 0.17); col.span(-2, R - 0.2, 12, -0.4, R, 13.6, 'metal');
  g.bar([-1.9, DECK, 13.5], [-1.9, R, 13.5], 0.08, 0.12); g.bar([-0.5, DECK, 13.5], [-0.5, R, 13.5], 0.08, 0.12);
  stair(g, col, [4.3, DECK, 12.8], [-0.4, R, 12.8], 1.6);
  stair(g, col, [-3.6, DECK, -6.7], [-3.6, R, -2], 1.6);
}

function stair(g: Geo, col: Colliders, low: P3, high: P3, width: number): void {
  col.ramp(low, high, width, 'metal');
  const A = new THREE.Vector3(...low), B = new THREE.Vector3(...high), run = B.clone().sub(A).setY(0).normalize();
  const side = new THREE.Vector3(-run.z, 0, run.x).multiplyScalar(width / 2), n = 15;
  for (let i = 0; i < n; i++) {
    const p = A.clone().lerp(B, (i + 0.5) / n);
    g.box(p.x, p.y - 0.03, p.z, Math.abs(run.x) > 0.5 ? 0.3 : width, 0.05, Math.abs(run.x) > 0.5 ? width : 0.3, 0.17, 0, false);
  }
  for (const s of [-1, 1]) {
    const a = A.clone().addScaledVector(side, s), b = B.clone().addScaledVector(side, s);
    g.bar([a.x, a.y, a.z], [b.x, b.y, b.z], 0.09, 0.12, 4);
    g.rail([[a.x, a.y, a.z], [b.x, b.y, b.z]], 1.0, 0.16, 1.5);
    // Player-only side guards, one short upright piece per metre so they follow the slope.
    const m = 5;
    for (let i = 0; i < m; i++) {
      const p = a.clone().lerp(b, i / m), q = a.clone().lerp(b, (i + 1) / m);
      col.wall([[p.x, p.z], [q.x, q.z]], p.y - 0.1, 1.7, 'metal', true, 0.05);
    }
  }
}

export const LAMP: [number, number, number] = [7.5, 3.6, 1.2];
/** Lit glass seen from outside: warm, not a lamp. */
export const WINDOW: [number, number, number] = [1.75, 0.88, 0.34];

/** Festoon bulbs along a sagging line, with its cable. */
export function festoon(sway: Geo, halos: Halo[], a: P3, b: P3, sag: number, n: number, skip = 0): void {
  const at = (t: number): P3 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t - 4 * sag * t * (1 - t), a[2] + (b[2] - a[2]) * t];
  const L = Math.hypot(b[0] - a[0], b[2] - a[2]), l = new Geo();
  // The middle of the line swings most.
  const move = (x: number, _y: number, z: number): Sway => { const t = Math.min(1, Math.max(0, ((x - a[0]) * (b[0] - a[0]) + (z - a[2]) * (b[2] - a[2])) / (L * L))), k = 4 * t * (1 - t) * 0.16; return [k, k * 0.2, k * 0.6, a[0] + 0.8]; };
  for (let i = 0; i < n; i++) {
    l.bar(at(i / n), at((i + 1) / n), 0.016, PAINT.dark, 3);
    if (i < skip) continue;
    const p = at((i + 0.5) / n);
    l.add(new THREE.OctahedronGeometry(0.08), LAMP, { x: p[0], y: p[1] - 0.09, z: p[2] });
    halos.push({ x: p[0], y: p[1] - 0.09, z: p[2], size: 0.95, color: [1.2, 0.6, 0.23], sway: move(p[0], 0, p[2]) });
  }
  sway.raw(swaying(l.merged()!, move));
}

function mast(g: Geo, glow: Geo, sway: Geo, halos: Halo[]): void {
  const b = BRIDGE_TOP + 1.8, z = 3.4;
  // Tripod mast with yards: the ship's signature against the sky.
  g.bar([0, b, z], [0, b + 11.5, z], 0.26, SPAR, 9, 0.1);
  g.bar([-1.3, b, z + 1.6], [0, b + 6, z], 0.12, SPAR); g.bar([1.3, b, z + 1.6], [0, b + 6, z], 0.12, SPAR);
  bands(g, z, b, b + 11.5, 0.26, 0.1, [b + 1.2, b + 4.6, b + 7.3, b + 9.6]);
  for (const [y, w, r] of [[3.4, 2.6, 0.11], [6.1, 3.4, 0.1], [8.3, 1.9, 0.07]] as const) yard(g, b + y, z, w, r, 0.26 - (0.16 * y) / 11.5);
  // Radar arrays on their brackets: pale faces, dark backs.
  for (const [y, w, d, ry] of [[3.6, 2.7, -0.6, 0.35], [6.4, 1.9, -0.4, -0.5]] as const) {
    g.box(0, b + y, z + d, w, 0.3, 0.3, STEEL, ry, false);
    g.box(-Math.sin(ry) * 0.16, b + y + 0.05, z + d - Math.cos(ry) * 0.16, w - 0.24, 0.2, 0.04, PALE, ry, false);
    g.bar([0, b + y - 0.25, z], [0, b + y + 0.05, z + d], 0.06, SPAR, 5);
  }
  g.cyl(0, b + 2.9, z, 0.7, 0.5, STEEL, 10);
  g.add(new THREE.TorusGeometry(0.72, 0.028, 4, 14).rotateX(Math.PI / 2), PALE, { x: 0, y: b + 3.55, z });
  for (let i = 0; i < 6; i++) g.bar([Math.cos(i * 1.047) * 0.72, b + 3.0, z + Math.sin(i * 1.047) * 0.72], [Math.cos(i * 1.047) * 0.72, b + 3.55, z + Math.sin(i * 1.047) * 0.72], 0.022, PALE, 3);
  // The truck: the one piece of gilding aloft.
  g.cyl(0, b + 11.2, z, 0.16, 0.3, GILT, 9, 0.12);
  // Stays.
  for (const [x, y, zz] of [[-4.4, ROOF, 11.5], [4.4, ROOF, 11.5], [-3.2, BRIDGE_TOP, -1], [3.2, BRIDGE_TOP, -1]] as P3[]) g.bar([0, b + 8.6, z], [x, y, zz], 0.025, BLACK, 3);
  g.bar([0, b + 9.5, z], [0, 18.6, -23.5], 0.025, BLACK, 3);
  glow.add(new THREE.SphereGeometry(0.16, 8, 6), LAMP, { x: 0, y: b + 11.6, z });
  // Lights strung along the ship: bridge to foremast, bridge to the stern frame.
  for (const s of [-1, 1]) festoon(sway, halos, [s * 3.2, BRIDGE_TOP, -1.1], [s * 0.3, 13.5, -23.4], 1.2, 13, 3);
  festoon(sway, halos, [0.9, ROOF + 6.3, 9.8], [3.6, 11.6, 33.5], 2.2, 14);
}

function aftDeck(g: Geo, wood: Geo, col: Colliders): void {
  // Port container, half in the dark: foreground frame for the spawn view.
  container(g, -4.95, DECK, 20.5, Math.PI / 2, [0.120, 0.165, 0.240], '147'); col.span(-6.4, DECK, 17.45, -3.75, DECK + 2.55, 23.55, 'metal'); // to the bulwark: nobody drops down behind it
  g.tint(SPAR);
  // Deck crane: pedestal, slewing head, lattice boom swung aft.
  g.cyl(-4.9, DECK, 15.2, 0.75, 4.2, HULL_NAVY, 12, 0.6); for (const y of [0.05, 2.1, 4.05]) g.cyl(-4.9, DECK + y, 15.2, 0.78 - 0.036 * y, 0.14, STEEL, 12); col.cyl(-4.9, DECK, 15.2, 0.75, 4.2, 'metal');
  g.box(-4.9, DECK + 4.2, 15.2, 1.7, 1.3, 1.9, STEEL, 0.3, false); g.box(-4.9, DECK + 4.72, 15.2, 1.73, 0.09, 1.93, GILT, 0.3, false);
  boom(g, [-4.7, DECK + 5, 15.6], [-1.5, 15, 25.5], 0.42);
  g.bar([-4.9, DECK + 5.4, 15], [-5, DECK + 8.4, 14.4], 0.14, 0.1); g.bar([-5, DECK + 8.4, 14.4], [-1.6, 15, 25.3], 0.03, 0.08, 3);
  // A-frame over the stern.
  for (const s of [-1, 1]) { g.bar([s * 4.7, DECK, 31.6], [s * 3.6, 11.6, 33.6], 0.3, 0.13, 6, 0.24); g.bar([s * 4.9, DECK, 29.2], [s * 4.1, 7.6, 32.5], 0.13, 0.1); col.box(s * 4.6, DECK, 31.8, 0.7, 3, 0.8, 'metal'); }
  g.bar([-3.8, 11.6, 33.6], [3.8, 11.6, 33.6], 0.3, 0.13); g.bar([0, 11.5, 33.6], [0, 8.6, 33.6], 0.04, 0.08, 4);
  g.tint(PAINT.slate);
  // Winch.
  g.bar([-3.0, DECK + 0.6, 27.6], [-1.2, DECK + 0.6, 27.6], 0.4, 0.16, 14);
  for (const s of [-3.05, -1.15]) g.bar([s - 0.05, DECK + 0.6, 27.6], [s + 0.05, DECK + 0.6, 27.6], 0.56, 0.13, 18);
  g.box(-2.1, DECK, 27.6, 2.3, 0.2, 1.3, 0.1); col.box(-2.1, DECK, 27.6, 2.2, 1.12, 1.2, 'metal');
  // Cargo.
  steelCase(g, col, 1.3, 19.6, DECK, 1.7, 1.1, 1.3, 0.12); steelCase(g, col, 4.6, 17.4, DECK, 1.5, 1.95, 1.5, -0.08);
  steelCase(g, col, 4.9, 24.3, DECK, 1.4, 1.1, 1.8, 0.05, STEEL_BODY); tarpCase(g, col, -1.6, 23.4, DECK, 1.6, 1.1, 1.2, -0.3, 11);
  // Net drums and hose reels.
  g.cyl(5.4, DECK, 21, 0.42, 0.95, 0.14); g.cyl(5.3, DECK, 20, 0.42, 0.95, 0.12); col.box(5.35, DECK, 20.5, 0.8, 0.95, 1.8, 'metal');
}

export function crate(g: Geo, col: Colliders, x: number, z: number, sx: number, h: number, sz: number, ry = 0, y = DECK, tone = 1): void {
  const c = PAINT.timber, body: P3 = [c[0] * tone * 0.85, c[1] * tone * 0.85, c[2] * tone * 0.85], frame: P3 = [c[0] * tone * 1.25, c[1] * tone * 1.25, c[2] * tone * 1.25];
  g.box(x, y, z, sx - 0.08, h - 0.02, sz - 0.08, body, ry);
  // Frame: battens that catch the key light.
  const b = new Geo();
  for (const a of [-1, 1]) for (const c of [-1, 1]) b.box(a * (sx / 2 - 0.05), 0, c * (sz / 2 - 0.05), 0.1, h, 0.1, frame);
  for (const yy of [0, h - 0.1]) { for (const c of [-1, 1]) b.box(0, yy, c * (sz / 2 - 0.05), sx, 0.1, 0.1, frame, 0, false); for (const a of [-1, 1]) b.box(a * (sx / 2 - 0.05), yy, 0, 0.1, 0.1, sz, frame, 0, false); }
  const m = b.merged()!; m.rotateY(ry); m.translate(x, y, z); g.raw(m);
  col.box(x, y, z, sx, h, sz, 'wood', ry);
}

function boom(g: Geo, a: P3, b: P3, w: number): void {
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A).normalize();
  const s = new THREE.Vector3(0, 1, 0).cross(d).normalize().multiplyScalar(w), u = d.clone().cross(s).normalize().multiplyScalar(w * 1.4);
  const at = (t: number, o: THREE.Vector3): P3 => { const p = A.clone().lerp(B, t).addScaledVector(o, 1 - t * 0.55); return [p.x, p.y, p.z]; };
  const n = 9, neg = s.clone().negate();
  for (const o of [s, neg, u]) g.bar(at(0, o), at(1, o), 0.075, 0.1, 5);
  for (let i = 0; i < n; i++) { const t = i / n, v = (i + 1) / n; g.bar(at(t, s), at(v, u), 0.04, 0.1, 4); g.bar(at(t, neg), at(v, u), 0.04, 0.1, 4); g.bar(at(t, s), at(v, neg), 0.04, 0.1, 4); }
}

/** Floor of the foremast lookout. */
export const NEST = 8.5;
function foreDeck(g: Geo, wood: Geo, glow: Geo, col: Colliders): void {
  // Cargo hatch: crouch cover down the middle, standing on its steel apron.
  plate(g, 0, DECK + 0.004, -13.4, 4.6, 7.8);
  hatch(g, 0, DECK, -13.4);
  col.box(0, DECK, -13.4, 3.8, 1.12, 6.6, 'metal');
  // Containers.
  container(g, 4.9, DECK, -9.6, Math.PI / 2, [0.040, 0.165, 0.210], 'TERN');
  col.span(3.7, DECK, -12.65, 6.4, DECK + 2.55, -6.55, 'metal');
  container(g, -4.85, DECK, -14.4, -Math.PI / 2, [0.075, 0.120, 0.260], '741'); col.span(-6.4, DECK, -17.45, -3.65, DECK + 2.55, -11.35, 'metal');
  // Beyond the hatch.
  steelCase(g, col, -2.5, -20.3, DECK, 1.6, 1.95, 1.5, 0.1); steelCase(g, col, 4.0, -21.6, DECK, 1.5, 1.1, 1.3, -0.15, STEEL_BODY); steelCase(g, col, 0.9, -7.2, DECK, 1.6, 1.1, 1.1, 0.08);
  steelCase(g, col, 3.6, -25.2, DECK, 1.4, 1.1, 1.4, 0.3); tarpCase(g, col, -3.7, -24.8, DECK, 1.4, 1.1, 1.6, -0.2, 23);
  plate(g, 0, DECK + 0.004, -23.5, 2.2, 2.2);
  g.tint(SPAR);
  // Foremast: collared pole, two yards, lamp.
  g.bar([0, DECK, -23.5], [0, 18.8, -23.5], 0.3, SPAR, 10, 0.13); col.cyl(0, DECK, -23.5, 0.34, 8, 'metal');
  g.cyl(0, DECK, -23.5, 0.33, 0.14, STEEL, 10);
  bands(g, -23.5, DECK, 18.8, 0.3, 0.13, [DECK + 1.55, 6.6, 10.4, 12.2, 15.1, 17.6]);
  g.cyl(0, 18.75, -23.5, 0.17, 0.26, GILT, 9, 0.1);
  yard(g, 13.6, -23.5, 2.3, 0.11, 0.18); yard(g, 16.4, -23.5, 1.3, 0.08, 0.15);
  // Lookout on the foremast: a double jump up from the tall crate, and the best view on the ship.
  g.box(0, NEST - 0.12, -23.5, 2.5, 0.12, 2.3, PLATE, 0, false); col.box(0, NEST - 0.12, -23.5, 2.5, 0.12, 2.3, 'wood');
  for (const s of [-1, 1]) { g.box(s * 1.21, NEST - 0.2, -23.5, 0.09, 0.26, 2.4, STEEL, 0, false); g.box(0, NEST - 0.2, -23.5 + s * 1.11, 2.5, 0.26, 0.09, STEEL, 0, false); g.box(s * 1.262, NEST - 0.03, -23.5, 0.012, 0.045, 2.4, GILT, 0, false); g.box(0, NEST - 0.03, -23.5 + s * 1.162, 2.5, 0.045, 0.012, GILT, 0, false); for (const t of [-1, 1]) g.bar([0, NEST - 1.5, -23.5], [s * 1.1, NEST - 0.2, -23.5 + t * 1.0], 0.05, 0.1, 4); }
  for (const s of [-1, 1]) { g.bar([s * 2.2, 13.5, -23.5], [s * 5.6, DECK + 1, -20.5], 0.025, BLACK, 3); g.bar([s * 0.2, 16.4, -23.5], [s * 4.6, DECK + 1.6, -27], 0.025, BLACK, 3); }
  g.bar([0, 18, -23.5], [0, DECK + 2.7, -37], 0.03, BLACK, 3);
  // A cargo derrick leaning over the port side.
  g.bar([-0.3, DECK + 1.6, -23.3], [-6.8, 12.4, -18.5], 0.14, SPAR, 8, 0.09); g.bar([0, 13.6, -23.5], [-6.8, 12.4, -18.5], 0.025, BLACK, 3);
  g.box(-0.3, DECK + 1.4, -23.3, 0.34, 0.4, 0.34, STEEL, 0.6, false); g.box(-6.8, 12.25, -18.5, 0.16, 0.34, 0.3, STEEL, 0.6, false);
  for (const t of [0.34, 0.68]) g.bar([-0.3 - 6.5 * t, DECK + 1.6 + (12.4 - DECK - 1.6) * t, -23.3 + 4.8 * t], [-0.3 - 6.5 * (t + 0.025), DECK + 1.6 + (12.4 - DECK - 1.6) * (t + 0.025), -23.3 + 4.8 * (t + 0.025)], 0.16, STEEL, 8);
  glow.add(new THREE.SphereGeometry(0.2, 10, 8), LAMP, { x: 0, y: NEST - 0.42, z: -22.7 });
  g.tint(PAINT.slate);
  // Windlass and bitts.
  g.bar([-1.05, DECK + 0.6, -28.4], [1.05, DECK + 0.6, -28.4], 0.34, 0.14, 14);
  for (const s of [-1, 1]) {
    // Cheeks, flanges, a wrapped drum of rope and the warping heads.
    g.box(s * 0.42, DECK, -28.4, 0.12, 0.95, 1.05); g.box(s * 1.1, DECK, -28.4, 0.12, 0.95, 1.05);
    g.add(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 16).rotateZ(Math.PI / 2), PAINT.buff, { x: s * 0.52, y: DECK + 0.6, z: -28.4 }); g.add(new THREE.CylinderGeometry(0.45, 0.45, 0.06, 16).rotateZ(Math.PI / 2), PAINT.buff, { x: s * 1.0, y: DECK + 0.6, z: -28.4 });
    for (let i = 0; i < 4; i++) g.add(new THREE.TorusGeometry(0.36, 0.055, 4, 12), [0.50, 0.39, 0.24], { x: s * (0.61 + i * 0.1), y: DECK + 0.6, z: -28.4, ry: Math.PI / 2 });
    g.add(new THREE.CylinderGeometry(0.26, 0.17, 0.26, 12).rotateZ(-s * Math.PI / 2), PAINT.buff, { x: s * 1.3, y: DECK + 0.6, z: -28.4 });
  }
  g.box(0, DECK, -28.4, 0.7, 0.92, 0.8, PAINT.teal); g.box(0, DECK + 0.92, -28.4, 0.5, 0.1, 0.6, PAINT.buff); col.box(0, DECK, -28.4, 2.6, 1.05, 1.2, 'metal');
  for (const [x, z] of [[4.9, -20.6], [-5.2, -21], [2.6, -30], [-2.6, -30]] as const) { bollard(g, x, DECK, z); col.box(x, DECK, z - 0.3, 0.34, 0.6, 0.94, 'metal'); }
  // Mushroom vents.
  for (const [x, z] of [[-1.5, -8.6], [5.3, -5], [-5.4, -8.6]] as const) { vent(g, x, DECK, z); col.cyl(x, DECK, z, 0.3, 1.1, 'metal', 6); }
}
