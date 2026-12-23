import * as THREE from 'three';
import type { QualityTier } from '../core/types';

/**
 * Two sets of shaders for the big materials: `lite` for low and medium, full for high.
 * A branch on a uniform would leave the heavy path inside every program and cost registers on phone GPUs, so these are separate programs.
 * Only the set in use is compiled at start. After a tier change the other one compiles in the background and is swapped in when it is ready: no hitch.
 */
interface Entry { meshes: THREE.Mesh[]; make: (lite: boolean) => THREE.Material; mats: (THREE.Material | null)[] }
const entries: Entry[] = [];
let current = 0, waiting = false;
const slot = (tier: QualityTier) => (tier === 'high' ? 1 : 0);

export function startVariants(tier: QualityTier): void { entries.length = 0; current = slot(tier); waiting = false; }
export function tiered(meshes: THREE.Mesh[], make: (lite: boolean) => THREE.Material): void {
  const mats: (THREE.Material | null)[] = [null, null], m = (mats[current] = make(current === 0));
  for (const o of meshes) o.material = m;
  entries.push({ meshes, make, mats });
}
/** Call once a frame with the scene's render target bound, so the programs are built for it. */
export function updateVariants(renderer: THREE.WebGLRenderer, scene: THREE.Scene, camera: THREE.Camera, tier: QualityTier): void {
  const want = slot(tier);
  if (want === current || waiting || !entries.length) return;
  waiting = true;
  const hold = new THREE.Scene();
  hold.fog = scene.fog;
  for (const e of entries) { const p = new THREE.Mesh(e.meshes[0].geometry, (e.mats[want] ??= e.make(want === 0))); p.receiveShadow = e.meshes[0].receiveShadow; hold.add(p); }
  const run = entries.slice();
  const swap = () => {
    if (run[0] !== entries[0]) return; // the level was replaced meanwhile
    for (const e of entries) for (const o of e.meshes) o.material = e.mats[want]!;
    current = want; waiting = false;
  };
  renderer.compileAsync(hold, camera, scene).then(swap, swap);
}
export function disposeVariants(): void { for (const e of entries) e.mats.forEach((m) => m?.dispose()); entries.length = 0; }
