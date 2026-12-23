import * as THREE from 'three';
import { ATMO_GLSL, atmoUniforms } from './atmosphere';

/** Something that stands on a flat floor: centre, half sizes, turn, floor height. */
export interface Footprint { x: number; z: number; hx: number; hz: number; ry: number; y: number }

/** Soft dark skirt around everything that stands on a deck, so nothing floats. One draw call, two triangles each. */
export function createContact(list: Footprint[]): THREE.Mesh {
  const pos: number[] = [], loc: number[] = [], half: number[] = [], idx: number[] = [], G = 0.62;
  list.forEach((f, i) => {
    const c = Math.cos(f.ry), s = Math.sin(f.ry);
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) {
      const u = a * (f.hx + G), v = b * (f.hz + G);
      pos.push(f.x + u * c + v * s, f.y + 0.012, f.z - u * s + v * c); loc.push(u, v); half.push(f.hx, f.hz);
    }
    idx.push(i * 4, i * 4 + 2, i * 4 + 1, i * 4, i * 4 + 3, i * 4 + 2);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aLocal', new THREE.Float32BufferAttribute(loc, 2));
  g.setAttribute('aHalf', new THREE.Float32BufferAttribute(half, 2));
  g.setIndex(idx);
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, uniforms: { ...atmoUniforms }, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2,
    vertexShader: `attribute vec2 aLocal, aHalf; varying vec2 vL, vH; varying float vA;\n${ATMO_GLSL}\nvoid main() { vL = aLocal; vH = aHalf; vA = 0.72 * (1.0 - atmoAmount(cameraPosition, position)); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      varying vec2 vL, vH; varying float vA;
      void main() {
        vec2 d = max(abs(vL) - vH, 0.0);
        float a = clamp(1.0 - length(d) / ${G.toFixed(2)}, 0.0, 1.0);
        gl_FragColor = vec4(0.020, 0.024, 0.030, a * a * a * vA);
      }`,
  }));
  m.name = 'contact'; m.renderOrder = 1; m.matrixAutoUpdate = false;
  return m;
}
