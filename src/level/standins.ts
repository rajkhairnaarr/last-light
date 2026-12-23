import * as THREE from 'three';
import { Geo } from './geo';

export interface StandIn { x: number; y: number; z: number; yaw: number; crouch?: boolean }

/** Human-height figures for judging composition. 1.8 m tall, rifle across the body, facing -z before yaw. */
function figure(crouch: boolean): { body: THREE.BufferGeometry; mark: THREE.BufferGeometry } {
  const g = new Geo().tint([0.10, 0.12, 0.13]), m = new Geo(), t = 0.075;
  const hip = crouch ? 0.52 : 0.94, lean = crouch ? -0.3 : -0.1;
  if (crouch) {
    g.bar([-0.13, hip, 0.05], [-0.17, 0.5, -0.38], 0.1, t, 8, 0.085); g.bar([-0.17, 0.5, -0.38], [-0.17, 0.06, -0.3], 0.085, t, 8, 0.06);
    g.bar([0.13, hip, 0.05], [0.18, 0.14, -0.12], 0.1, t, 8, 0.08); g.bar([0.18, 0.14, -0.12], [0.18, 0.08, 0.34], 0.08, t, 8, 0.06);
  } else {
    g.bar([-0.12, hip, 0], [-0.2, 0.5, -0.1], 0.105, t, 8, 0.085); g.bar([-0.2, 0.5, -0.1], [-0.21, 0.08, 0.0], 0.085, t, 8, 0.06);
    g.bar([0.12, hip, 0], [0.19, 0.5, 0.02], 0.105, t, 8, 0.085); g.bar([0.19, 0.5, 0.02], [0.24, 0.08, 0.2], 0.085, t, 8, 0.06);
    g.box(-0.21, 0, -0.06, 0.12, 0.1, 0.3, t); g.box(0.24, 0, 0.14, 0.12, 0.1, 0.3, t);
  }
  const up = (y: number, z = 0): [number, number, number] => [0, hip + y, z + lean * y];
  // Torso tapers to the waist, plate carrier, pack.
  const torso = new THREE.CylinderGeometry(0.235, 0.165, 0.56, 10); torso.scale(1, 1, 0.68);
  g.add(torso, t, { x: 0, y: hip + 0.27, z: lean * 0.27, rx: lean });
  g.add(new THREE.BoxGeometry(0.36, 0.36, 0.3), t * 1.2, { x: 0, y: hip + 0.32, z: lean * 0.32, rx: lean });
  g.add(new THREE.BoxGeometry(0.3, 0.4, 0.17), t, { x: 0, y: hip + 0.33, z: lean * 0.33 + 0.2, rx: lean });
  const s = up(0.52), h = up(0.75);
  g.bar([s[0] - 0.24, s[1], s[2]], [s[0] + 0.24, s[1], s[2]], 0.085, t, 8);
  // Arms to the rifle.
  g.bar([-0.25, s[1], s[2]], [-0.3, s[1] - 0.25, s[2] - 0.12], 0.065, t, 7); g.bar([-0.3, s[1] - 0.25, s[2] - 0.12], [-0.06, s[1] - 0.14, s[2] - 0.45], 0.055, t, 7);
  g.bar([0.25, s[1], s[2]], [0.31, s[1] - 0.27, s[2] - 0.02], 0.065, t, 7); g.bar([0.31, s[1] - 0.27, s[2] - 0.02], [0.1, s[1] - 0.16, s[2] - 0.2], 0.055, t, 7);
  g.add(new THREE.BoxGeometry(0.055, 0.1, 0.62), t * 0.7, { x: 0.05, y: s[1] - 0.1, z: s[2] - 0.35, ry: 0.12 }); g.bar([0.0, s[1] - 0.08, s[2] - 0.62], [-0.03, s[1] - 0.08, s[2] - 0.92], 0.017, t * 0.7, 5);
  g.box(0.06, s[1] - 0.32, s[2] - 0.32, 0.04, 0.18, 0.08, t * 0.7, 0, false);
  // Neck, head, helmet.
  g.bar(up(0.52), h, 0.065, t, 7);
  const head = new THREE.SphereGeometry(0.118, 12, 10); head.scale(0.92, 1.15, 1.05); g.add(head, t, { x: h[0], y: h[1] + 0.02, z: h[2] - 0.02 });
  const hel = new THREE.SphereGeometry(0.142, 14, 8, 0, Math.PI * 2, 0, Math.PI * 0.55); hel.scale(0.95, 1.0, 1.12); g.add(hel, t * 1.3, { x: h[0], y: h[1] + 0.03, z: h[2] - 0.01 });
  // Markings, front, sides and back: readable from any angle.
  const o: [number, number, number] = [2.3, 0.21, 0.035];
  for (const k of [-1, 1]) m.add(new THREE.BoxGeometry(0.03, 0.13, 0.11), o, { x: k * 0.325, y: s[1] - 0.07, z: s[2] - 0.03 });
  m.add(new THREE.BoxGeometry(0.19, 0.045, 0.02), o, { x: 0, y: h[1] + 0.02, z: h[2] - 0.145 });
  m.add(new THREE.BoxGeometry(0.2, 0.05, 0.02), o, { x: 0, y: s[1] - 0.04, z: s[2] + 0.31 });
  return { body: g.merged()!, mark: m.merged()! };
}

export function createStandins(list: StandIn[], bodyMat: THREE.Material, markMat: THREE.Material): THREE.Group {
  const group = new THREE.Group();
  group.name = 'standins';
  // Own copies: a material shared by plain and instanced meshes switches programs, and allocates, every frame.
  const body = bodyMat.clone(), mark = markMat.clone();
  body.onBeforeCompile = bodyMat.onBeforeCompile;
  body.customProgramCacheKey = bodyMat.customProgramCacheKey;
  const d = new THREE.Object3D();
  for (const crouch of [false, true]) {
    const set = list.filter((s) => !!s.crouch === crouch);
    if (!set.length) continue;
    const f = figure(crouch);
    for (const [geo, mat] of [[f.body, body], [f.mark, mark]] as const) {
      const im = new THREE.InstancedMesh(geo, mat, set.length);
      set.forEach((s, i) => { d.position.set(s.x, s.y, s.z); d.rotation.y = s.yaw; d.updateMatrix(); im.setMatrixAt(i, d.matrix); });
      im.castShadow = im.receiveShadow = mat === body;
      im.computeBoundingSphere();
      group.add(im);
    }
  }
  return group;
}
