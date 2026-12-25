import * as THREE from 'three';
import { BODY, HAND, type Sculpture } from './giantData';
import picture from './giant-skin.webp?inline';

/**
 * The fallen god: waist deep in the sea beyond the canyon's mouth, its head up in the storm.
 * One open hand comes up again where the player flies. The sword it asks for is the player's.
 * The shapes are sculpted offline by tools/assets/giant.py.
 */
export const GIANT = { x: -229, z: -153, yaw: 1.0 };
export const GIANT_HAND = { x: -19, y: 14, z: -127, yaw: 0.12, tilt: 0.2 };

const bytes = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0));
/** Whole numbers kept as low bytes, then high bytes. */
const whole = (s: string) => { const b = bytes(s), n = b.length / 2; return Uint16Array.from({ length: n }, (_, i) => b[i] | (b[n + i] << 8)); };
/** Undoes steps() of tools/assets/skin.py: `wide` columns of differences, back to rows. */
function rows(s: string, wide: number): Float32Array {
  const d = whole(s), n = d.length / wide, r = new Float32Array(d.length);
  for (let c = 0; c < wide; c++) for (let i = 0, v = 0; i < n; i++) { const x = d[c * n + i]; r[i * wide + c] = v += (x >> 1) ^ -(x & 1); }
  return r;
}

function carve(from: Sculpture, place: THREE.Matrix4): THREE.BufferGeometry {
  const at = rows(from.at, 3).map((v) => v * from.unit), n = at.length / 3, tri = whole(from.tri);
  for (let i = 0, top = 0; i < tri.length; i++) { tri[i] = top - tri[i]; top = Math.max(top, tri[i] + 1); }
  // Corners that have a place in the picture come first; the picture holds their shade and their fine directions.
  const spots = rows(from.uv, 2), own = spots.length / 2, shade = rows(from.shade, 1);
  const g = new THREE.BufferGeometry(), col = new Float32Array(at.length), uv = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const k = i < own ? 1 : 0.12 + 0.88 * (shade[i - own] / 127), gold = i >= from.gold;
    // Darkness gathers in the folds and cracks, a little violet in it.
    col.set(gold ? [0.95 * k, 0.50 * k, 0.09 * k] : [0.80 * k, 0.78 * k, 0.80 * k + 0.02], i * 3);
  }
  for (let i = 0; i < spots.length; i++) uv[i] = spots[i] / 4095;
  g.setAttribute('position', new THREE.BufferAttribute(at, 3));
  g.setIndex(new THREE.BufferAttribute(tri, 1));
  g.computeVertexNormals();
  (g.getAttribute('normal').array as Float32Array).set(rows(from.out, 3).map((v) => v / 63), own * 3);
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return g.applyMatrix4(place);
}

/** The god's fine carving: x and y of the outward direction, then open sky, gold light and rain at half the size. Grey until it is unpacked, a moment after the start. */
export function giantSkin(): THREE.Texture {
  const t = new THREE.Texture();
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.flipY = false;
  t.anisotropy = 2;
  if (typeof createImageBitmap === 'function') void createImageBitmap(new Blob([bytes(picture.slice(picture.indexOf(',') + 1))], { type: 'image/webp' }), { premultiplyAlpha: 'none', colorSpaceConversion: 'none' })
    .then((image) => { t.image = image; t.needsUpdate = true; }).catch((e: unknown) => console.warn('giant: no picture', e));
  return t;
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
