import * as THREE from 'three';
import { ATMO_GLSL, atmoUniforms } from './atmosphere';
import { rockRelief } from './relief';
import { SWAY_GLSL } from './swayGlsl';

export type Sway = [number, number, number, number];
const STILL: Sway = [0, 0, 0, 0];

export interface Halo { x: number; y: number; z: number; size: number; color: [number, number, number]; sway?: Sway; /** 0 steady, 1 slow beacon pulse. */ pulse?: number; /** Lies on the floor and shows on the low tier only, where lamps light nothing. */ pool?: boolean }

/** Soft glow around every lamp, one additive draw. */
export function createHalos(list: Halo[]): THREE.Mesh {
  const g = new THREE.InstancedBufferGeometry(), quad = new THREE.PlaneGeometry(1, 1);
  g.index = quad.index;
  g.setAttribute('position', quad.getAttribute('position'));
  const put = (name: string, n: number, f: (h: Halo) => number[]) => g.setAttribute(name, new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap(f)), n));
  put('aAt', 4, (h) => [h.x, h.y, h.z, h.size]); put('aSway', 4, (h) => h.sway ?? STILL); put('aCol', 4, (h) => [...h.color, h.pool ? 2 : h.pulse ?? 0]);
  g.instanceCount = list.length;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { ...atmoUniforms },
    vertexShader: /* glsl */ `
      attribute vec4 aAt, aSway, aCol; uniform float uTime, uTier; varying vec2 vP; varying vec3 vC;
      ${SWAY_GLSL}
      void main() {
        vP = position.xy * 2.0; vC = aCol.rgb;
        vec3 c = (modelMatrix * vec4(aAt.xyz + swayBy(aSway, uTime), 1.0)).xyz;
        if (aCol.a > 1.5) { // floor pool
          gl_Position = uTier > 0.5 ? vec4(2.0) : projectionMatrix * viewMatrix * vec4(c + vec3(position.x, 0.0, position.y) * aAt.w, 1.0);
          return;
        }
        float beat = 0.5 + 0.5 * sin(uTime * 2.6 + aAt.x);
        vC *= mix(1.0, 0.25 + 1.3 * beat * beat, aCol.a);
        vec4 v = viewMatrix * vec4(c, 1.0);
        v.xyz *= 1.0 - min(aAt.w * 0.35 / max(-v.z, 0.1), 0.5); // a little toward the eye, so the lamp itself does not cut it
        v.xy += position.xy * aAt.w;
        vC *= smoothstep(0.4, 2.5, -v.z);
        gl_Position = projectionMatrix * v;
      }`,
    fragmentShader: `varying vec2 vP; varying vec3 vC; void main() { float r = 1.0 - min(length(vP), 1.0); gl_FragColor = vec4(vC * (r * r * r * 0.55 + r * r * r * r * r * r * r * r * 1.6), 1.0); }`,
  }));
  m.name = 'halos'; m.renderOrder = 12; m.frustumCulled = false;
  return m;
}

export interface Emitter { at: [number, number, number]; n: number; /** metres travelled in one life */ go: [number, number, number]; from: number; to: number; life: number; a: number; /** 0 smoke, 1 spray */ white: number }

/** Smoke and spray: soft puffs that rise, grow and thin out. One instanced draw, moved entirely in the vertex shader. */
export function createPuffs(list: Emitter[]): THREE.Mesh {
  const g = new THREE.InstancedBufferGeometry(), quad = new THREE.PlaneGeometry(1, 1);
  g.index = quad.index;
  g.setAttribute('position', quad.getAttribute('position'));
  const at: number[] = [], go: number[] = [], sh: number[] = [];
  for (const e of list) for (let i = 0; i < e.n; i++) { at.push(...e.at, i / e.n + (i % 3) * 0.07); go.push(...e.go, e.life); sh.push(e.from, e.to, e.a, e.white); }
  g.setAttribute('aAt', new THREE.InstancedBufferAttribute(new Float32Array(at), 4));
  g.setAttribute('aGo', new THREE.InstancedBufferAttribute(new Float32Array(go), 4));
  g.setAttribute('aShape', new THREE.InstancedBufferAttribute(new Float32Array(sh), 4));
  g.instanceCount = at.length / 4;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, uniforms: { ...atmoUniforms, uNoise: { value: rockRelief() } },
    vertexShader: /* glsl */ `
      attribute vec4 aAt, aGo, aShape; uniform float uTime; varying vec2 vP; varying vec3 vK, vC, vL; varying vec4 vH;
      ${ATMO_GLSL}
      void main() {
        float k = fract(uTime / aGo.w + aAt.w), s = fract(aAt.w * 7.31), e = 1.0 - (1.0 - k) * (1.0 - k);
        vec3 c = aAt.xyz + aGo.xyz * vec3(k, e, k) + vec3(sin(s * 40.0 + k * 3.0), 0.0, cos(s * 31.0 + k * 2.5)) * 0.35 * aShape.x * (0.4 + k * 2.0);
        float size = mix(aShape.x, aShape.y, e), turn = s * 6.28 + k * 0.8;
        vec4 v = viewMatrix * vec4(c, 1.0);
        vec2 q = position.xy * size;
        v.xy += vec2(q.x * cos(turn) - q.y * sin(turn), q.x * sin(turn) + q.y * cos(turn));
        vP = position.xy * 2.0; vH = atmoVeil(cameraPosition, c);
        vC = mix(uHazeCol * 0.62, uHazeCol * 0.98, aShape.w); vL = uGlowCol * (0.28 + 0.22 * aShape.w) * atmoSun(c);
        vK = vec3(aShape.z * smoothstep(0.0, 0.12, k) * (1.0 - k) * (1.0 - k) * smoothstep(size * 0.4, size * 1.3, -v.z), aShape.w, s);
        gl_Position = vK.x < 0.004 ? vec4(2.0) : projectionMatrix * v;
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vP; varying vec3 vK, vC, vL; varying vec4 vH; uniform sampler2D uNoise;
      void main() {
        float r = max(0.0, 1.0 - dot(vP, vP)), n = texture2D(uNoise, vP * 0.17 + vK.z * 3.7).a;
        float a = vK.x * r * smoothstep(0.25, 0.7, n * 0.6 + r * 0.5);
        gl_FragColor = vec4(mix(vC + vL * (0.5 + 0.5 * n), vH.rgb, vH.a), a);
      }`,
  }));
  m.name = 'puffs'; m.renderOrder = 9; m.frustumCulled = false;
  return m;
}

/** Dust and salt drifting in the light around the player. Points that wrap round the camera, one draw. */
export function createMotes(count: number): THREE.Points {
  const g = new THREE.BufferGeometry(), p = new Float32Array(count * 3);
  for (let i = 0; i < p.length; i++) { const s = Math.sin(i * 127.1 + 11.7) * 43758.5453; p[i] = s - Math.floor(s); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.Points(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, uniforms: { ...atmoUniforms },
    vertexShader: /* glsl */ `
      uniform float uTime, uTier; uniform vec3 uSunDir; varying float vA;
      void main() {
        vec3 box = vec3(18.0, 9.0, 18.0), drift = vec3(0.35, 0.05, 0.22) * uTime + vec3(sin(uTime * 0.4 + position.x * 50.0), sin(uTime * 0.31 + position.y * 60.0), cos(uTime * 0.37 + position.z * 40.0)) * 0.35;
        vec3 w = cameraPosition + (fract(position + (drift - cameraPosition) / box) - 0.5) * box;
        vec4 v = viewMatrix * vec4(w, 1.0);
        vec3 d = normalize(w - cameraPosition);
        // Motes shine when they stand near the sun, as dust does.
        float toSun = max(dot(d, uSunDir), 0.0);
        vA = (0.10 + 1.1 * pow(toSun, 6.0)) * smoothstep(0.8, 2.5, -v.z) * smoothstep(9.0, 5.0, -v.z) * (0.5 + 0.5 * sin(uTime * 1.7 + position.x * 90.0));
        gl_Position = vA < 0.02 || w.y < 0.2 ? vec4(2.0) : projectionMatrix * v;
        gl_PointSize = clamp(projectionMatrix[1][1] * (9.0 + 9.0 * position.y) / -v.z, 1.5, 9.0);
      }`,
    fragmentShader: `varying float vA; uniform vec3 uGlowCol; void main() { vec2 q = gl_PointCoord * 2.0 - 1.0; float r = max(0.0, 1.0 - dot(q, q)); gl_FragColor = vec4(uGlowCol * (vA * r * r * 0.7), 1.0); }`,
  }));
  m.name = 'motes'; m.renderOrder = 13; m.frustumCulled = false;
  return m;
}

/** Grass, thrift and kelp: thin blades lit through from behind. `aSway` moves them, `color` darkens to the root. */
export function createGreens(g: THREE.BufferGeometry): THREE.Mesh {
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    fog: false, side: THREE.DoubleSide, vertexColors: true, uniforms: { ...atmoUniforms },
    vertexShader: /* glsl */ `
      attribute vec4 aSway; uniform float uTime; varying vec3 vC;
      ${SWAY_GLSL}
      ${ATMO_GLSL}
      void main() {
        vec3 w = position + swayBy(aSway, uTime * 1.4), v = normalize(w - cameraPosition);
        float through = pow(max(dot(v, uSunDir), 0.0), 3.0), face = abs(dot(normalize(normal), uSunDir));
        vC = atmoApply(color * (uHazeCol * 0.95 + uGlowCol * vec3(1.0, 0.85, 0.5) * (0.35 + 0.65 * face + 1.6 * through) * atmoSun(w)), cameraPosition, w);
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,
    fragmentShader: `varying vec3 vC; void main() { gl_FragColor = vec4(vC, 1.0); }`,
  }));
  m.name = 'greens'; m.matrixAutoUpdate = false;
  return m;
}
