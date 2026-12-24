import * as THREE from 'three';
import { type Fall, createFalls, createFlags, createGulls, createShafts } from '../render/life';
import type { Emitter, Halo } from '../render/motion';
import type { MistCard } from '../render/mist';
import { fallLine } from './canyon';
import type { Geo } from './geo';
import { BRIDGE_TOP, LAMP, PAINT } from './ship';
import { LIGHT_ROCK } from './shore';

/** The things that are there only because they are beautiful. No colliders, nothing the player can reach. */
const FALLS: { wall: string; x: number; z: number; top: number; foot: number; /** height of the pool it drops into */ at?: number }[] = [
  { wall: 'east-wall', x: 36, z: -76, top: 2.6, foot: 8.5 }, // seen from spawn beside the bridge
  { wall: 'east-wall', x: 42, z: -11, top: 1.3, foot: 3.6, at: 1.6 }, // behind the dock
  { wall: 'east-slab-2', x: 28, z: -206, top: 4.5, foot: 13 }, // over the bow
];

/** Lighthouse on its rock, against the sun. */
export function buildLighthouse(g: Geo, glow: Geo, halos: Halo[]): void {
  halos.push({ x: LIGHT_ROCK.x, y: LIGHT_ROCK.top + 17.7, z: LIGHT_ROCK.z, size: 13, color: [1.5, 0.8, 0.34], pulse: 0.7 });
  const { x, z, top } = LIGHT_ROCK, y = top - 0.8;
  g.tint(PAINT.cream);
  g.cyl(x, y, z, 2.9, 1.2, 0.12, 18);
  g.bar([x, y + 1, z], [x, y + 17, z], 2.3, 0.15, 18, 1.45);
  g.bar([x, y + 7, z], [x, y + 11, z], 2.0, PAINT.clay, 18, 1.8);
  g.cyl(x, y + 17, z, 2.3, 0.35, PAINT.slate, 18);
  for (let i = 0; i < 10; i++) { const a = i * 0.628, p: [number, number, number] = [x + Math.cos(a) * 2.15, y + 17.3, z + Math.sin(a) * 2.15]; g.bar(p, [p[0], p[1] + 1, p[2]], 0.05, PAINT.slate, 4); }
  for (let i = 0; i < 6; i++) { const a = i * 1.047; g.bar([x + Math.cos(a) * 1.15, y + 17.3, z + Math.sin(a) * 1.15], [x + Math.cos(a) * 1.15, y + 19.6, z + Math.sin(a) * 1.15], 0.09, PAINT.slate, 4); }
  glow.add(new THREE.CylinderGeometry(0.8, 0.8, 1.7, 12), LAMP, { x, y: y + 18.5, z });
  g.bar([x, y + 19.6, z], [x, y + 21.2, z], 1.6, PAINT.slate, 18, 0.15);
  g.bar([x, y + 21, z], [x, y + 22.8, z], 0.07, PAINT.slate, 5);
  g.box(x + 3.6, y - 0.6, z + 1.2, 3.4, 2.6, 2.8, 0.14, 0.3); g.box(x + 3.6, y + 2, z + 1.2, 3.8, 0.3, 3.2, PAINT.clay, 0.3);
}

export function createSpectacle(cliffs: Map<string, THREE.BufferGeometry>, more: Fall[] = []): { group: THREE.Group; feet: [number, number, number][]; mist: MistCard[]; puffs: Emitter[] } {
  const group = new THREE.Group();
  group.name = 'spectacle';
  const falls: Fall[] = [...FALLS.map((f) => ({ ...fallLine(cliffs.get(f.wall)!, f.x, f.z, f.at), top: f.top, foot: f.foot })), ...more];
  const feet: [number, number, number][] = [], mist: MistCard[] = [], puffs: Emitter[] = [];
  falls.forEach((f) => {
    const p = f.line[f.line.length - 1], w = f.foot;
    feet.push([p.x + f.out.x * w * 0.3, p.z + f.out.z * w * 0.3, w * 0.8]);
    puffs.push({ at: [p.x + f.out.x * 0.6, Math.max(p.y, 0) + 0.3, p.z + f.out.z * 0.6], n: 6, go: [f.out.x * w * 0.7 + 0.6, w * 0.55, f.out.z * w * 0.7], from: w * 0.28, to: w * 1.0, life: 4.2, a: 0.5, white: 1 });
    // Spray at the foot: a low bright bank and a taller, thinner one.
    mist.push({ x: p.x + f.out.x * w * 0.5, y: w * 0.45, z: p.z + f.out.z * w * 0.5, w: w * 3.4, h: w * 1.7, a: 0.7 }, { x: p.x + f.out.x * w * 0.4, y: w * 1.1, z: p.z + f.out.z * w * 0.4, w: w * 2.6, h: w * 3.2, a: 0.34, extra: true });
  });
  group.add(createFalls(falls));
  group.add(createShafts([
    // Through the break in the west wall, over the ship.
    { x: -74, y: 46, z: -128, len: 150, w: 22.5, a: 0.20 }, { x: -62, y: 40, z: -104, len: 130, w: 13.5, a: 0.17 }, { x: -84, y: 58, z: -112, len: 150, w: 30.0, a: 0.16 },
    { x: -52, y: 52, z: -128, len: 150, w: 16.5, a: 0.18 }, { x: -40, y: 36, z: -140, len: 130, w: 19.5, a: 0.16 }, { x: -60, y: 66, z: -150, len: 170, w: 27.0, a: 0.15 },
    // Under the arch, down to the shore.
    { x: 8, y: 13.5, z: -62, len: 48, w: 6.9, a: 0.16 },
    { x: 18.6, y: 9.6, z: -43, len: 18.5, w: 1.0, a: 0.30, to: [26.4, 0.8, -31.4] }, { x: 20.8, y: 11.4, z: -43, len: 20.5, w: 1.7, a: 0.34, to: [29.4, 1.2, -30.2] }, { x: 23.9, y: 11.6, z: -43, len: 20, w: 0.8, a: 0.26, to: [32.2, 1.4, -31.0] },
  ]));
  group.add(createGulls([
    [-8, 27, -28, 13], [-6, 31, -34, 17], [-12, 24, -40, 11], [-3, 34, -22, 20], [8, 29, -50, 15], [12, 25, -58, 12], [2, 38, -70, 24],
    [-24, 24, -96, 18], [-34, 30, -108, 15], [-40, 38, -118, 12], [20, 21, -46, 9], [24, 26, -40, 13], [-14, 20, 4, 14], [14, 30, 6, 16],
    // Round the temple.
    [-34, 37, -82, 17], [-37, 32, -78, 22], [-31, 20, -86, 20],
  ]));
  const b = BRIDGE_TOP + 1.8;
  group.add(createFlags([
    { at: [0.06, b + 9.4, 3.4], len: 2.6, h: 1.5, color: PAINT.slate, band: PAINT.cream },
    { at: [0.06, 18.2, -23.5], len: 1.9, h: 1.0, color: PAINT.cream, band: PAINT.clay },
  ]));
  return { group, feet, mist, puffs };
}
