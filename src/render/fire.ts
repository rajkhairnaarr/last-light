import * as THREE from 'three';
import { atmoUniforms } from './atmosphere';
import { rockRelief } from './relief';

/** Tongues of flame: cards that stand upright and turn to the eye, torn by rising noise. One additive draw. */
export function createFire(list: { at: THREE.Vector3; size: number }[]): THREE.Mesh {
  const g = new THREE.InstancedBufferGeometry(), quad = new THREE.PlaneGeometry(1, 1).translate(0, 0.5, 0);
  g.index = quad.index;
  g.setAttribute('position', quad.getAttribute('position'));
  g.setAttribute('aAt', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((f) => [f.at.x, f.at.y, f.at.z, f.size])), 4));
  g.instanceCount = list.length;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { ...atmoUniforms, uNoise: { value: rockRelief() } },
    vertexShader: /* glsl */ `
      attribute vec4 aAt; varying vec2 vP; varying float vS;
      void main() {
        vec2 to = normalize(cameraPosition.xz - aAt.xz + vec2(1e-4));
        vP = vec2(position.x * 2.0, position.y); vS = aAt.x * 0.37;
        gl_Position = projectionMatrix * viewMatrix * vec4(aAt.xyz + vec3(-to.y, 0.0, to.x) * position.x * aAt.w * 0.9 + vec3(0.0, position.y * aAt.w * 1.5, 0.0), 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vP; varying float vS; uniform float uTime; uniform sampler2D uNoise;
      void main() {
        float y = vP.y, n = texture2D(uNoise, vec2(vP.x * 0.16 + vS, y * 0.22 - uTime * 0.42)).a, n2 = texture2D(uNoise, vec2(vP.x * 0.34 - vS, y * 0.45 - uTime * 0.8)).a;
        float x = vP.x + (n - 0.5) * 1.5 * y, w = 0.62 * sqrt(clamp(y * 7.0, 0.0, 1.0)) * (1.0 - y * 0.95);
        float body = (1.0 - abs(x) / max(w, 0.01)) + (n2 - 0.5) * 1.5 * y - y * 0.25;
        float a = smoothstep(0.0, 0.5, body) * smoothstep(1.0, 0.75, y) * smoothstep(1.0, 0.8, abs(vP.x));
        gl_FragColor = vec4(mix(vec3(1.5, 0.32, 0.05), vec3(3.2, 1.7, 0.55), smoothstep(0.25, 1.0, body) * (1.0 - y * 0.6)) * a, 1.0);
      }`,
  }));
  m.name = 'fire'; m.renderOrder = 12.5; m.frustumCulled = false; m.matrixAutoUpdate = false;
  return m;
}
