import * as THREE from 'three';
import type { Area, CoverPoint, LevelData, PatrolRoute, SpawnPoint } from '../core/types';
import { DOCK_Y } from './dock';
import { BRIDGE_TOP, DECK, NEST, ROOF } from './ship';
import { shoreHeight } from './shore';

/** Ground height of an area at a point. */
export function groundY(area: Area, x: number, z: number): number {
  if (area === 'shore') return x > 14.5 && x < 18.2 && z > -18.4 && z < -15.6 ? 1.5 : shoreHeight(x, z);
  return area === 'dock' ? DOCK_Y : area === 'bridge' ? ROOF : DECK;
}
const v = (area: Area, x: number, z: number) => new THREE.Vector3(x, groundY(area, x, z), z);
/** Yaw 0 looks along -z, positive turns left, as three's camera does. */
const spawn = (area: Area, x: number, z: number, yaw = 0): SpawnPoint => ({ position: v(area, x, z), yaw, area });
const cover = (area: Area, x: number, z: number, fx: number, fz: number, crouch: boolean): CoverPoint => ({ position: v(area, x, z), facing: new THREE.Vector3(fx, 0, fz).normalize(), crouch, area });
const route = (area: Area, ...p: [number, number][]): PatrolRoute => ({ area, points: p.map(([x, z]) => v(area, x, z)) });

/** The fun way through each area: places to stand, each one or two jumps from the last. Ends at the best view there is. */
export const JUMP_LINES: Record<Area, [number, number, number][]> = {
  aft: [[0.4, DECK, 22.4], [-1.6, 4.3, 23.4], [-4.7, 5.75, 21], [-4.7, 5.75, 18]],
  foredeck: [[2.6, DECK, -7.4], [0.9, 4.3, -7.2], [4.9, 5.75, -9.6], [0, 4.35, -13.4], [-4.6, 5.75, -15.6], [-2.5, 5.15, -20.3], [-0.8, NEST, -23.4]],
  bridge: [[3.2, ROOF, 9], [3.9, 7.12, 10.5], [2.6, BRIDGE_TOP, 7], [0.9, 10.96, 2]],
  dock: [[19, DOCK_Y, 8.4], [17.4, 2.7, 9.6], [18.9, 4.15, 13.2], [25.2, 2.7, 9.9], [27, 4.75, 8.2], [30.5, 4.75, 8.2], [32.3, 6.7, 12]],
  shore: [[30, 1.95, -14.4], [32.2, 4.75, -16], [34.8, 5.95, -14.6]],
};

export function createLayout(): Pick<LevelData, 'playerSpawn' | 'checkpoints' | 'enemySpawns' | 'coverPoints' | 'patrolRoutes' | 'pickupPoints' | 'extraction'> {
  return {
    playerSpawn: spawn('aft', 2.9, 28.6, 0.12),
    checkpoints: [
      spawn('aft', 2.9, 28.6, 0.12), spawn('foredeck', 5.4, -3.6, 0.35), spawn('dock', 17.2, 7, -Math.PI / 2),
      spawn('shore', 24, -9, 0.1), spawn('shore', 25.5, -34, 0.3),
    ],
    enemySpawns: [
      spawn('foredeck', -1.6, -30.6, Math.PI), spawn('foredeck', 1.8, -31, Math.PI), spawn('foredeck', -4.6, -19.4, Math.PI), spawn('foredeck', 4.6, -23, Math.PI),
      spawn('bridge', 0, 3, 0), spawn('bridge', 2.5, 10.8, Math.PI),
      spawn('dock', 34.2, 17.6, Math.PI / 2), spawn('dock', 29.3, 6.8, Math.PI / 2), spawn('dock', 34, -4.6, Math.PI / 2), spawn('dock', 19, 16.6, 0),
      spawn('shore', 32, -31.5, 0.6), spawn('shore', 18, -55, Math.PI), spawn('shore', 30, -52, Math.PI), spawn('shore', 34.4, -20, 0.8), spawn('shore', 20.4, -34.5, Math.PI),
    ],
    coverPoints: [
      // Aft deck: facing the house and the bow.
      cover('aft', 1.4, 20.7, 0, -1, true), cover('aft', 4.6, 18.6, 0, -1, false), cover('aft', 4.9, 25.7, 0, -1, true), cover('aft', -1.4, 24.5, 0, -1, true), cover('aft', -2.1, 28.7, 0, -1, true), cover('aft', -4.9, 24.1, 0, -1, false),
      // Foredeck, both ways.
      cover('foredeck', 0, -9.6, 0, -1, true), cover('foredeck', 0, -17.3, 0, 1, true), cover('foredeck', -2.6, -21.6, 0, 1, false), cover('foredeck', 4.0, -22.8, 0, 1, true), cover('foredeck', 3.6, -26.4, 0, 1, true),
      cover('foredeck', -3.7, -26.1, 0, 1, true), cover('foredeck', 4.9, -13.2, 0, 1, false), cover('foredeck', -4.9, -18, 0, 1, false), cover('foredeck', 0, -29.6, 0, 1, true), cover('foredeck', 0.9, -6.1, 0, -1, true),
      // Bridge.
      cover('bridge', 0, 1.4, 0, -1, true), cover('bridge', 0, 6.1, 0, -1, true), cover('bridge', 0, 11.1, 0, -1, false),
      // Dock.
      cover('dock', 21.0, 3.1, -1, 0, true), cover('dock', 22.85, -0.8, 0, 1, true), cover('dock', 20.2, -5.4, 0, 1, false), cover('dock', 17.6, -0.7, 0, 1, true), cover('dock', 26.5, -4.3, 0, 1, true), cover('dock', 25.3, 11, 0, -1, true),
      cover('dock', 20.3, 13.4, -1, 0, false), cover('dock', 33.6, -2.4, 0, 1, false), cover('dock', 31.5, 9.4, 0, 1, false), cover('dock', 17.4, 10.9, 0, -1, true), cover('dock', 24.5, 3, 1, 0, false),
      // Shore.
      cover('shore', 23, -15.4, 0, 1, true), cover('shore', 32, -18.4, 0, 1, false), cover('shore', 20.8, -23.2, 0, 1, true), cover('shore', 26, -23.4, 0, 1, true), cover('shore', 30.8, -23.4, 0, 1, false),
      cover('shore', 22.2, -30.3, 0, 1, true), cover('shore', 24.6, -34.9, 0, 1, true), cover('shore', 23.6, -47.3, 0, 1, true), cover('shore', 29.6, -50, 0, 1, false), cover('shore', 21, -38, -1, 0, false), cover('shore', 25.4, -50.8, 0, -1, false),
    ],
    patrolRoutes: [
      route('foredeck', [-2.8, -10], [-2.8, -18.4], [0, -19.6], [2.8, -18.6], [2.8, -9.6]), route('foredeck', [-1.6, -25.6], [1.8, -25.6], [1.8, -30.6], [-1.6, -30.6]),
      route('bridge', [3.75, 1], [3.75, 8.4], [2, 11.3], [-3.0, 8], [-3.75, 6], [-3.75, 1]),
      route('dock', [17, 2], [24, 5], [23.4, 10], [17, 10.8]), route('dock', [23, -4.6], [30, -4.8], [31.8, 6], [30, 10]), route('dock', [19, 15.6], [29.6, 17.6], [29.6, 10.2], [24.2, 10.6]),
      route('shore', [20, -13], [32, -12], [28.4, -21], [23.6, -24.8]), route('shore', [27, -33.6], [25.6, -41.6], [21.6, -47], [26.6, -48.6]), route('shore', [18.4, -24.5], [20.6, -33.6], [27, -33], [29.8, -25]),
    ],
    pickupPoints: [
      spawn('aft', -4.9, 26, 0), spawn('aft', 2.8, 14.6, 0), spawn('foredeck', 4.6, -18.8, 0), spawn('foredeck', -2.6, -28.4, 0), spawn('bridge', -2.0, 3.4, 0),
      spawn('dock', 28, 6.8, 0), spawn('dock', 30.6, 18.4, 0), spawn('dock', 18, 3.6, 0), spawn('shore', 29, -13.4, 0), spawn('shore', 20.4, -26, 0), spawn('shore', 30.6, -42.5, 0), spawn('shore', 22, -54, 0),
    ],
    extraction: { position: v('shore', 18.9, -55.6), radius: 2.6 },
  };
}
