import * as THREE from 'three';
import type { CollisionWorld, RayHit, Surface, TargetHit, TargetProvider } from '../core/types';
import { FALLOFF_END, FALLOFF_MIN, FALLOFF_START, MAX_RANGE } from './data';

export function falloff(distance: number): number {
  const t = (distance - FALLOFF_START) / (FALLOFF_END - FALLOFF_START);
  return 1 - (1 - FALLOFF_MIN) * Math.max(0, Math.min(1, t));
}

/** Unit view direction for a yaw and pitch, matching the camera (Euler order YXZ, yaw 0 faces -Z). */
export function viewDirection(yaw: number, pitch: number, out: THREE.Vector3): THREE.Vector3 {
  const c = Math.cos(pitch);
  return out.set(-Math.sin(yaw) * c, Math.sin(pitch), -Math.cos(yaw) * c);
}

const side = new THREE.Vector3();
const up = new THREE.Vector3();
/** Tips `dir` to a random point in a cone of half-angle `spread`. */
export function scatter(dir: THREE.Vector3, spread: number, random: () => number = Math.random): THREE.Vector3 {
  if (spread <= 0) return dir;
  side.set(-dir.z, 0, dir.x);
  if (side.lengthSq() < 1e-8) side.set(1, 0, 0);
  side.normalize();
  up.crossVectors(side, dir);
  const r = Math.tan(spread) * Math.sqrt(random());
  const a = random() * Math.PI * 2;
  return dir.addScaledVector(side, Math.cos(a) * r).addScaledVector(up, Math.sin(a) * r).normalize();
}

export interface ShotResult {
  /** 'none' flew off, 'world' hit the level, 'target' hit a provider. */
  kind: 'none' | 'world' | 'target';
  provider: TargetProvider | null;
  id: number;
  headshot: boolean;
  distance: number;
  readonly end: THREE.Vector3;
  readonly normal: THREE.Vector3;
  surface: Surface;
}

export const createShotResult = (): ShotResult => ({
  kind: 'none', provider: null, id: -1, headshot: false, distance: 0,
  end: new THREE.Vector3(), normal: new THREE.Vector3(), surface: 'concrete',
});

/** Cover this close to the muzzle catches the bullet even when the eye sees past it. */
const NEAR_COVER = 2;

export function createTracer() {
  const ray: RayHit = { hit: false, distance: 0, point: new THREE.Vector3(), normal: new THREE.Vector3(), surface: 'concrete' };
  const hit: TargetHit = { id: -1, distance: 0, point: new THREE.Vector3(), normal: new THREE.Vector3(), headshot: false };
  const from = new THREE.Vector3();
  const to = new THREE.Vector3();

  /** True when the level stops the segment a-b within `reach` metres of a. Leaves the hit in `ray`. */
  function stopped(collision: CollisionWorld, a: THREE.Vector3, b: THREE.Vector3, reach: number): boolean {
    to.subVectors(b, a);
    const length = to.length();
    if (length < 1e-4) return false;
    to.divideScalar(length);
    return collision.raycast(a, to, Math.min(reach, length - 0.05), ray);
  }

  function cover(out: ShotResult): ShotResult {
    out.kind = 'world';
    out.provider = null;
    out.id = -1;
    out.headshot = false;
    out.distance = ray.distance;
    out.end.copy(ray.point);
    out.normal.copy(ray.normal);
    out.surface = ray.surface;
    return out;
  }

  return {
    /** Nearest of the level and every provider along the eye ray, then checked from the muzzle. */
    trace(
      collision: CollisionWorld, providers: readonly TargetProvider[],
      eye: THREE.Vector3, dir: THREE.Vector3, muzzle: THREE.Vector3, out: ShotResult,
    ): ShotResult {
      // The weapon poking through a wall or crate: that is what gets hit.
      if (stopped(collision, eye, muzzle, Infinity)) return cover(out);
      out.kind = 'none';
      out.provider = null;
      out.id = -1;
      out.headshot = false;
      let nearest = MAX_RANGE;
      if (collision.raycast(eye, dir, MAX_RANGE, ray)) {
        nearest = ray.distance;
        out.kind = 'world';
        out.normal.copy(ray.normal);
        out.surface = ray.surface;
      }
      for (let i = 0; i < providers.length; i++) {
        const p = providers[i];
        if (!p.raycast(eye, dir, nearest, hit) || hit.distance >= nearest) continue;
        nearest = hit.distance;
        out.kind = 'target';
        out.provider = p;
        out.id = hit.id;
        out.headshot = hit.headshot;
        out.normal.copy(hit.normal);
        out.surface = 'flesh';
      }
      out.distance = nearest;
      out.end.copy(dir).multiplyScalar(nearest).add(eye);
      from.copy(muzzle);
      if (stopped(collision, from, out.end, NEAR_COVER)) return cover(out);
      return out;
    },
  };
}
