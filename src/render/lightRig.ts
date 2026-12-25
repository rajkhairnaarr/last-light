import * as THREE from 'three';
import type { GameContext } from '../core/types';
import { atmoUniforms } from './atmosphere';

/**
 * One honey key, one generous sky fill. The pipeline drives it from ctx.look every frame, so the debug panel works while paused.
 * The shadow map is static: it is redrawn only when the sun moves or `refreshShadows()` is called.
 */
let active: { sun: THREE.DirectionalLight; center: THREE.Vector3 } | null = null;
const lastDir = new THREE.Vector3();
let dirty = true;

export interface ShadowBox { center: THREE.Vector3; halfWidth: number; up: number; down: number }

export function createLightRig(ctx: GameContext, box: ShadowBox): THREE.Group {
  const rig = new THREE.Group();
  rig.name = 'light-rig';
  const sun = new THREE.DirectionalLight(new THREE.Color(1, 0.72, 0.46), 10.5);
  sun.name = 'sun';
  sun.castShadow = true;
  const cam = sun.shadow.camera;
  cam.left = -box.halfWidth; cam.right = box.halfWidth;
  cam.top = box.up; cam.bottom = -box.down;
  cam.near = 5; cam.far = 290;
  const w = ctx.quality?.tier === 'low' ? 1024 : 2048;
  sun.shadow.mapSize.set(w, w / 2);
  sun.shadow.bias = w < 2048 ? -0.0011 : -0.0007;
  sun.shadow.normalBias = w < 2048 ? 0.11 : 0.07;
  sun.shadow.radius = w < 2048 ? 0.7 : 1.6;
  sun.target.position.copy(box.center);

  // Fill leans toward the open mouth, so faces in shade still turn.
  const fill = new THREE.HemisphereLight(new THREE.Color(0.66, 0.80, 1.0), new THREE.Color(0.10, 0.15, 0.19), 0.92);
  fill.position.set(-0.25, 1, -0.75);
  rig.add(sun, sun.target, fill);
  active = { sun, center: box.center };
  dirty = true;
  return rig;
}

export function refreshShadows(): void { dirty = true; }

export function updateLightRig(renderer: THREE.WebGLRenderer): void {
  if (!active) return;
  const dir = atmoUniforms.uSunDir.value;
  if (!dirty && lastDir.distanceToSquared(dir) < 1e-8) return;
  lastDir.copy(dir);
  dirty = false;
  active.sun.position.copy(active.center).addScaledVector(dir, 210);
  active.sun.updateMatrixWorld();
  renderer.shadowMap.needsUpdate = true;
}
