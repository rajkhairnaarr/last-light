import * as THREE from 'three';
import { BODY, HAND, type Sculpture } from './giantData';

/**
 * The fallen god: waist deep in the sea beyond the canyon's mouth, its head up in the storm.
 * One open hand comes up again where the player flies. The sword it asks for is the player's.
 * The shapes are sculpted offline by tools/assets/giant.py.
 */
export const GIANT = { x: -215, z: -165, yaw: 0.95 };
export const GIANT_HAND = { x: -19, y: 14, z: -127, yaw: 0.12, tilt: 0.2 };

const bytes = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer;

function carve(from: Sculpture, place: THREE.Matrix4): THREE.BufferGeometry {
  const at = Float32Array.from(new Int16Array(bytes(from.at)), (v) => v * from.unit), shade = new Uint8Array(bytes(from.shade));
  const g = new THREE.BufferGeometry(), col = new Float32Array(at.length);
  for (let i = 0; i < shade.length; i++) {
    const k = 0.12 + 0.88 * (shade[i] / 255), gold = i >= from.gold;
    // Darkness gathers in the folds and cracks, a little violet in it.
    col.set(gold ? [0.95 * k, 0.56 * k, 0.12 * k] : [0.80 * k, 0.78 * k, 0.80 * k + 0.02], i * 3);
  }
  g.setAttribute('position', new THREE.BufferAttribute(at, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(Float32Array.from(new Int8Array(bytes(from.out)), (v) => v / 127), 3));
  g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((at.length / 3) * 2), 2));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(from.tri)), 1));
  return g.applyMatrix4(place);
}

const spot = new THREE.Matrix4();
export const giantBody = (): THREE.BufferGeometry => carve(BODY, spot.makeRotationY(GIANT.yaw).setPosition(GIANT.x, 0, GIANT.z));
export const giantHand = (): THREE.BufferGeometry =>
  carve(HAND, spot.makeRotationFromEuler(new THREE.Euler(-GIANT_HAND.tilt, GIANT_HAND.yaw, 0, 'YXZ')).setPosition(GIANT_HAND.x, GIANT_HAND.y, GIANT_HAND.z));

/** Whether the giant stands between an eye and the sun. */
export function giantHides(eye: THREE.Vector3, sun: THREE.Vector3): boolean {
  const flat = Math.hypot(sun.x, sun.z) || 1, x = GIANT.x - eye.x, z = GIANT.z - eye.z;
  const along = (x * sun.x + z * sun.z) / flat;
  return along > 0 && Math.abs(x * sun.z - z * sun.x) / flat < 42 && eye.y + (along * sun.y) / flat < 150;
}
