import * as THREE from 'three';
import { ATMO_GLSL, atmoUniforms } from './atmosphere';
import { rockRelief, waterRelief } from './relief';

/** The moving extras: waterfalls, sun shafts, gulls, flags. Each is one draw call and is animated only in its vertex or fragment shader. */

export interface Fall { line: THREE.Vector3[]; out: THREE.Vector3; top: number; foot: number }

export function createFalls(falls: Fall[]): THREE.Mesh {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [];
  falls.forEach((f, n) => {
    const side = new THREE.Vector3(0, 1, 0).cross(f.out).normalize(), base = pos.length / 3, y0 = f.line[0].y;
    f.line.forEach((p, i) => {
      const k = i / (f.line.length - 1), half = (f.top + (f.foot - f.top) * k ** 0.8) / 2;
      // Three columns with a proud middle, so it has a little body from the side.
      for (const c of [-1, 0, 1]) {
        const q = p.clone().addScaledVector(side, c * half).addScaledVector(f.out, c === 0 ? 0.35 : 0);
        pos.push(q.x, q.y, q.z); uv.push(c, y0 - p.y + n * 37);
      }
      if (i) for (const c of [0, 1]) { const a = base + (i - 1) * 3 + c; idx.push(a, a + 3, a + 1, a + 1, a + 3, a + 4); }
    });
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide,
    uniforms: { ...atmoUniforms, uNoise: { value: rockRelief() } },
    vertexShader: `varying vec3 vW, vL; varying vec2 vU; varying vec4 vH;\n${ATMO_GLSL}\nvoid main() { vU = uv; vW = position; vL = uGlowCol * 0.42 * atmoSun(position); vH = atmoVeil(cameraPosition, position); gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,
    fragmentShader: /* glsl */ `
      varying vec3 vW, vL; varying vec2 vU; varying vec4 vH; uniform float uTime; uniform sampler2D uNoise; uniform vec3 uHazeCol;
      void main() {
        // Water speeds up as it drops: threads near the rim, torn veils lower down.
        float fall = sqrt(max(vU.y, 0.0) + 4.0) * 2.0;
        float n1 = texture2D(uNoise, vec2(vU.x * 0.21 + 0.13, fall * 0.055 - uTime * 0.42)).a;
        float n2 = texture2D(uNoise, vec2(vU.x * 0.55, fall * 0.12 - uTime * 0.78)).b;
        float edge = 1.0 - smoothstep(0.25, 1.0, abs(vU.x) + (n1 - 0.5) * 0.9);
        float a = edge * (0.40 + 0.75 * smoothstep(0.30, 0.75, n1 * 0.6 + n2 * 0.5));
        a *= mix(0.55, 1.0, smoothstep(0.0, 6.0, vW.y));
        vec3 c = uHazeCol * (0.82 + 0.35 * n2) + vL * (0.5 + n2);
        gl_FragColor = vec4(mix(c, vH.rgb, vH.a), clamp(a, 0.0, 0.94));
      }`,
  });
  const m = new THREE.Mesh(g, mat);
  m.name = 'falls'; m.renderOrder = 8; m.frustumCulled = false; m.matrixAutoUpdate = false;
  return m;
}

/** `to`: end point of an idealised beam, steeper than the sun itself and with a clear edge. Without it the beam follows the sun. */
export interface Shaft { x: number; y: number; z: number; len: number; w: number; a: number; to?: [number, number, number] }

/** Soft beams along the sun's own direction. Additive, no depth writes, fading out before they reach the eye. */
export function createShafts(list: Shaft[]): THREE.Mesh {
  const g = new THREE.InstancedBufferGeometry(), quad = new THREE.PlaneGeometry(1, 1);
  g.index = quad.index;
  g.setAttribute('position', quad.getAttribute('position'));
  g.setAttribute('aFrom', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((s) => [s.x, s.y, s.z, s.len])), 4));
  g.setAttribute('aShape', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((s) => [s.w, s.a])), 2));
  g.setAttribute('aTo', new THREE.InstancedBufferAttribute(new Float32Array(list.flatMap((s) => (s.to ? [...s.to, 1] : [0, 0, 0, 0]))), 4));
  g.instanceCount = list.length;
  const mat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
    uniforms: { ...atmoUniforms, uNoise: { value: rockRelief() } },
    vertexShader: /* glsl */ `
      attribute vec4 aFrom; attribute vec2 aShape; attribute vec4 aTo; uniform vec3 uSunDir;
      varying vec2 vP; varying vec3 vW; varying float vA; varying float vS; varying float vE;
      void main() {
        vE = aTo.w;
        vec3 axis = aTo.w > 0.5 ? normalize(aTo.xyz - aFrom.xyz) : -uSunDir, mid = aFrom.xyz + axis * (position.y + 0.5) * aFrom.w;
        vec3 side = normalize(cross(axis, cameraPosition - mid));
        vP = vec2(position.x * 2.0, position.y + 0.5);
        vS = fract(aFrom.x * 0.37 + aFrom.z * 0.11);
        vA = aShape.y;
        vW = mid + side * position.x * aShape.x * (0.7 + 0.6 * vP.y);
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vP; varying vec3 vW; varying float vA; varying float vS; varying float vE;
      uniform float uTime; uniform sampler2D uNoise; uniform vec3 uGlowCol; uniform float uHazeAmt;
      void main() {
        float n = texture2D(uNoise, vec2(vP.x * 0.16 + vS + uTime * 0.0035, vP.y * 0.10 + vS)).a;
        // Two kinds: broad breaths of light, and clear beams with firm sides that live to the end.
        float d = distance(vW, cameraPosition), across = 1.0 - vP.x * vP.x;
        across = vE > 0.5 ? min(across * 2.2, 1.0) * (0.55 + 0.45 * n) : across * across * across * across * n * 1.1;
        float a = vA * across * min(vP.y * 4.5, 1.0) * min((1.0 - vP.y) * (vE > 0.5 ? 3.3 : 1.8), 1.0) * clamp(vE > 0.5 ? (d - 1.0) * 0.17 : (d - 4.0) * 0.05, 0.0, 1.0) * min(max(vW.y, 0.0) * (vE > 0.5 ? 1.0 : 0.33), 1.0);
        gl_FragColor = vec4(uGlowCol * a * 0.9 * min(uHazeAmt, 1.6), 1.0);
      }`,
  });
  const m = new THREE.Mesh(g, mat);
  m.name = 'shafts'; m.renderOrder = 11; m.frustumCulled = false;
  return m;
}

/** Gulls on lazy circles. x, y, z of the circle, its radius. */
export function createGulls(list: [number, number, number, number][]): THREE.Mesh {
  const g = new THREE.InstancedBufferGeometry();
  // Body, then a two-part wing each side: x = span, z = chord.
  const v = [0, 0, -0.32, 0.07, 0, 0.12, -0.07, 0, 0.12, 0, 0, 0.42];
  const idx = [0, 2, 1, 1, 2, 3];
  for (const s of [-1, 1]) {
    const b = v.length / 3;
    v.push(0, 0, -0.12, 0, 0, 0.12, s * 0.42, 0, -0.17, s * 0.42, 0, 0.06, s * 1.02, 0, 0.12);
    idx.push(b, b + 1, b + 2, b + 2, b + 1, b + 3, b + 2, b + 3, b + 4);
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  g.setIndex(idx);
  g.setAttribute('aRing', new THREE.InstancedBufferAttribute(new Float32Array(list.flat()), 4));
  g.instanceCount = list.length;
  const mat = new THREE.ShaderMaterial({
    fog: false, side: THREE.DoubleSide, uniforms: { ...atmoUniforms },
    vertexShader: /* glsl */ `
      attribute vec4 aRing; uniform float uTime; varying vec3 vW; varying float vL;
      void main() {
        float seed = fract(aRing.x * 0.731 + aRing.z * 0.377 + aRing.w * 0.19), way = seed > 0.5 ? 1.0 : -1.0;
        float a = seed * 6.283 + way * uTime * (4.2 + seed) / aRing.w;
        float beat = uTime * (7.0 + seed * 2.0) + seed * 30.0;
        float glide = smoothstep(-0.2, 0.5, sin(uTime * 0.35 + seed * 20.0));
        float span = abs(position.x);
        vec3 p = position * 1.7;
        p.y += span * (0.16 + 0.55 * sin(beat) * (1.0 - glide)) - max(span - 0.42, 0.0) * 0.35;
        p.y += p.x * way * 0.35; // banked into the turn
        vec3 fwd = vec3(-sin(a), 0.0, cos(a)) * way, right = vec3(fwd.z, 0.0, -fwd.x);
        vec3 c = aRing.xyz + vec3(cos(a) * aRing.w, sin(a * 2.0 + seed * 9.0) * 1.3, sin(a) * aRing.w);
        vW = c + right * p.x + vec3(0.0, p.y, 0.0) - fwd * p.z;
        vL = span;
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vW; varying float vL;
      ${ATMO_GLSL}
      void main() {
        vec3 c = mix(vec3(0.52, 0.52, 0.50), vec3(0.08, 0.09, 0.10), smoothstep(0.75, 0.9, vL)) * (uHazeCol + uGlowCol * 0.4 * atmoSun(vW));
        gl_FragColor = vec4(atmoApply(c, cameraPosition, vW), 1.0);
      }`,
  });
  const m = new THREE.Mesh(g, mat);
  m.name = 'gulls'; m.frustumCulled = false;
  return m;
}

/** Cloth streaming from a halyard. x, y, z of the hoist, length, height, colour. */
export function createFlags(list: { at: [number, number, number]; len: number; h: number; color: [number, number, number]; band: [number, number, number] }[]): THREE.Mesh {
  const pos: number[] = [], uv: number[] = [], col: number[] = [], idx: number[] = [];
  const nx = 12, ny = 3, wind = new THREE.Vector2(0.86, 0.5);
  for (const f of list) {
    const b = pos.length / 3;
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= ny; j++) {
      const t = i / nx, k = j / ny;
      pos.push(f.at[0] + wind.x * t * f.len, f.at[1] - k * f.h * (1 - t * 0.12), f.at[2] + wind.y * t * f.len);
      uv.push(t, k); col.push(...(j === 0 || j === ny ? f.color : f.band));
      if (i < nx && j < ny) { const a = b + i * (ny + 1) + j; idx.push(a, a + 1, a + ny + 1, a + 1, a + ny + 2, a + ny + 1); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  const mat = new THREE.ShaderMaterial({
    fog: false, side: THREE.DoubleSide, vertexColors: true, uniforms: { ...atmoUniforms, uNoise: { value: waterRelief() } },
    vertexShader: /* glsl */ `
      uniform float uTime; varying vec3 vW, vC; varying float vF;
      void main() {
        float ph = uv.x * 7.5 - uTime * 5.2 + uv.y * 0.7, k = uv.x * 0.30;
        vW = position + vec3(-0.5, 0.0, 0.86) * sin(ph) * k + vec3(0.0, -uv.x * uv.x * 0.25 + 0.05 * sin(ph * 0.7), 0.0);
        vF = cos(ph) * uv.x; vC = color;
        gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vW, vC; varying float vF;
      ${ATMO_GLSL}
      void main() {
        vec3 c = vC * (uHazeCol * (0.85 + 0.25 * vF) + uGlowCol * (0.55 + 0.35 * vF) * atmoSun(vW));
        gl_FragColor = vec4(atmoApply(c, cameraPosition, vW), 1.0);
      }`,
  });
  const m = new THREE.Mesh(g, mat);
  m.name = 'flags'; m.frustumCulled = false;
  return m;
}
