import * as THREE from 'three';
import { ATMO_GLSL, atmoUniforms } from './atmosphere';
import type { QualityTier } from '../core/types';
import { rockRelief } from './relief';

/** `extra` cards fade out on the low tier. */
export interface MistCard { x: number; y: number; z: number; w: number; h: number; a: number; extra?: boolean }

/** Drifting haze cards, one instanced draw. Coloured by the shared haze, so they glow toward the sun. */
/** Eases between tiers, so a drop to low is a slow clearing and not a pop. */
const mistAmount = { value: 1 };
export function updateMist(tier: QualityTier, dt: number): void {
  const want = tier === 'low' ? 0 : 1, d = want - mistAmount.value;
  mistAmount.value += dt > 0 ? Math.sign(d) * Math.min(Math.abs(d), dt * 0.5) : d;
}

export function createMist(cards: MistCard[]): THREE.Mesh {
  const g = new THREE.InstancedBufferGeometry();
  const quad = new THREE.PlaneGeometry(1, 1, 6, 2);
  g.index = quad.index;
  g.setAttribute('position', quad.getAttribute('position'));
  const place = new Float32Array(cards.length * 4), size = new Float32Array(cards.length * 3);
  // Far cards first: they are blended without per-frame sorting.
  [...cards].sort((a, b) => a.z - b.z).forEach((c, i) => {
    place.set([c.x, c.y, c.z, c.a], i * 4);
    size.set([c.w, c.h, c.extra ? 1 : 0], i * 3);
  });
  g.setAttribute('aPlace', new THREE.InstancedBufferAttribute(place, 4));
  g.setAttribute('aSize', new THREE.InstancedBufferAttribute(size, 3));
  g.instanceCount = cards.length;
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide,
    uniforms: { ...atmoUniforms, uMist: mistAmount, uNoise: { value: rockRelief() } },
    vertexShader: /* glsl */ `
      attribute vec4 aPlace; attribute vec3 aSize; uniform float uTime, uMist;
      varying vec2 vP; varying vec3 vW; varying float vA; varying float vSeed; varying vec3 vC;
      ${ATMO_GLSL}
      void main() {
        vec3 c = aPlace.xyz;
        vSeed = fract(c.x * 0.137 + c.z * 0.071);
        c.x += sin(uTime * 0.05 + vSeed * 40.0) * 5.0;
        vec2 toCam = cameraPosition.xz - c.xz;
        float d = max(length(toCam), 0.01);
        vec3 right = vec3(toCam.y, 0.0, -toCam.x) / d;
        vW = c + right * position.x * aSize.x + vec3(0.0, position.y * aSize.y, 0.0);
        vP = position.xy * 2.0;
        vA = aPlace.w * smoothstep(aSize.x * 0.25, aSize.x * 0.7, d);
        vA *= mix(1.0 + 0.25 * (1.0 - uMist), uMist, aSize.z);
        vC = atmoHazeG(normalize(vW - cameraPosition), 0.8) * 1.04; // per vertex: cards overlap, so their pixels must be almost free
        vA *= min(uHazeAmt, 1.6);
        // A card nobody can see costs nothing.
        gl_Position = vA < 0.004 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(vW, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vP; varying vec3 vW; varying float vA; varying float vSeed; varying vec3 vC;
      uniform float uTime; uniform sampler2D uNoise;
      void main() {
        float n = texture2D(uNoise, vP * vec2(0.34, 0.15) + vec2(uTime * 0.004 + vSeed, vSeed * 3.1)).a;
        float edge = max(0.0, 1.0 - dot(vP, vP));
        edge *= smoothstep(0.0, 0.75, edge + (n - 0.5) * 0.5 * edge); // ragged and slow at the rim, never an oval
        float a = vA * edge * smoothstep(0.28, 0.72, n) * smoothstep(0.0, 1.5, vW.y);
        gl_FragColor = vec4(vC, a);
      }`,
  });
  const m = new THREE.Mesh(g, mat);
  m.name = 'mist';
  m.frustumCulled = false;
  m.renderOrder = 10;
  return m;
}
