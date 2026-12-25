/** The burning sword: hilt and hand in code like the guns, a blade of light, and the fire round it. Grip at the origin, blade along +Y, flat toward Z. */
import * as THREE from 'three';
import { rockRelief } from '../../render/relief';
import { GRIP } from './handData';
import { assembly, TONE, type P3, type Tone } from './parts';

const GOLD: Tone = { color: 0xc8923a, kind: 1 }, PALE: Tone = { color: 0xe6c27a, kind: 0 }, WRAP: Tone = { color: 0x5a1c14, kind: 3 };
export const BLADE = { from: 0.1, to: 1.12, half: 0.036 };

/** Cloth or leather round the forearm from k0 to k1; `wide` gives its radius along the way and round it. */
function sleeve(a: THREE.Vector3, b: THREE.Vector3, k0: number, k1: number, wide: (k: number, angle: number) => number): THREE.BufferGeometry {
  const rows = Math.max(2, Math.round((k1 - k0) * 28)), g = new THREE.CylinderGeometry(1, 1, 1, 20, rows, true), p = g.getAttribute('position'), v = new THREE.Vector3();
  const axis = b.clone().sub(a), turn = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), axis.clone().normalize()), long = axis.length();
  for (let i = 0; i < p.count; i++) {
    const t = p.getY(i) + 0.5, k = k0 + (k1 - k0) * t, angle = Math.atan2(p.getX(i), p.getZ(i)), r = wide(t, Math.round(angle * 1000) / 1000);
    v.set(Math.sin(angle) * r, k * long, Math.cos(angle) * r * 0.92).applyQuaternion(turn).add(a);
    p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals();
  return g;
}
const bytes = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer;

export function buildHilt(hand = true): THREE.BufferGeometry {
  const g = assembly();
  // Grip bound in dark red, gold wire over it, a ring for a pommel with a coal in it.
  g.limb([0, -0.075, 0], [0, 0.062, 0], 0.0135, 0.0155, WRAP, 0, 12);
  for (let i = 0; i < 7; i++) g.limb([-0.0165, -0.066 + i * 0.019, 0.002], [0.0165, -0.058 + i * 0.019, 0.002], 0.0021, 0.0021, GOLD, 0.1, 5);
  g.ring(0.024, 0.0068, 0, -0.106, 0, GOLD);
  g.limb([0, -0.106, -0.006], [0, -0.106, 0.006], 0.013, 0.013, { color: 0xffb050, kind: 1 }, 1.6, 10);
  // The guard: two wings that sweep up to the blade, feather on feather.
  for (const s of [-1, 1]) {
    for (let k = 0; k < 4; k++) {
      const far = 0.155 - k * 0.030, up = 0.055 + k * 0.026, low = 0.071 + k * 0.009;
      const mid: P3 = [s * far * 0.55, low + up * 0.12, 0], tip: P3 = [s * far, low + up, 0];
      g.limb([s * 0.008, low, 0], mid, 0.0115 - k * 0.0012, 0.0095 - k * 0.0012, k % 2 ? PALE : GOLD, 0.1, 8);
      g.limb(mid, tip, 0.0095 - k * 0.0012, 0.0016, k % 2 ? PALE : GOLD, 0.16, 8);
    }
  }
  // Over it the sun, rays out, as in the temple.
  g.ring(0.026, 0.0052, 0, 0.088, 0.004, PALE);
  g.limb([0, 0.088, -0.013], [0, 0.088, 0.013], 0.017, 0.017, { color: 0xffd890, kind: 1 }, 2.2, 14);
  for (let i = 0; i < 12; i++) { const a = (i * Math.PI) / 6, c = Math.cos(a), s = Math.sin(a), r = i % 2 ? 0.04 : 0.049; g.limb([c * 0.028, 0.088 + s * 0.028, 0.006], [c * r, 0.088 + s * r, 0.006], 0.0036, 0.0008, GOLD, 0.2, 5); }
  if (!hand) return g.merge();
  // A real hand closed round the grip, in a worn glove. The arm is a part of its own: buildArm.
  const at = Float32Array.from(new Int16Array(bytes(GRIP.at)), (v) => v * GRIP.unit), fist = new THREE.BufferGeometry();
  fist.setAttribute('position', new THREE.BufferAttribute(at, 3));
  fist.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(GRIP.tri)), 1));
  fist.computeVertexNormals();
  g.shape(fist, TONE.glove);
  return g.merge();
}

/** Where the arm joins the hand, in the hilt's own frame. */
export const WRIST = new THREE.Vector3(0.022, -0.025, 0.098);
/** The arm from the wrist (origin) along +Y. The view aims it at the shoulder every frame, so it always belongs to the player. */
export function buildArm(): THREE.BufferGeometry {
  const g = assembly(), a = new THREE.Vector3(), b = new THREE.Vector3(0, 1, 0);
  g.limb([0, -0.004, 0], [0, 0.05, 0], 0.0265, 0.030, TONE.glove, 0, 16);
  // The cuff, gold edged, then cloth drawn over the muscle of the forearm: no rings, one shape.
  g.shape(sleeve(a, b, 0.036, 0.075, (k) => 0.0335 + 0.003 * k), TONE.strap);
  g.shape(sleeve(a, b, 0.034, 0.040, () => 0.0350), GOLD);
  g.shape(sleeve(a, b, 0.072, 0.078, () => 0.0385), GOLD);
  g.shape(sleeve(a, b, 0.072, 1.6, (k, r) => 0.0355 + 0.024 * Math.sin(Math.min(1, k * 4) * 1.7) + 0.0016 * Math.sin(r * 3 + k * 60)), TONE.sleeve);
  return g.merge();
}

/** Leaf-shaped blade with a bevel. uv: x -1..1 across, y 0..1 along. */
export function buildBlade(): THREE.BufferGeometry {
  const pos: number[] = [], uv: number[] = [], idx: number[] = [], rows = 26;
  const width = (t: number) => BLADE.half * (0.80 + 0.30 * Math.sin(Math.min(1, t / 0.72) * Math.PI) ** 2 * t) * Math.min(1, Math.sqrt(Math.max(0, 1 - t) * 6.5));
  for (const face of [1, -1]) {
    const base = pos.length / 3;
    for (let j = 0; j <= rows; j++) {
      const t = j / rows, w = width(t), y = BLADE.from + (BLADE.to - BLADE.from) * t;
      for (const u of [-1, -0.55, 0, 0.55, 1]) { pos.push(u * w, y, face * (Math.abs(u) === 1 ? 0 : u ? 0.0072 : 0.0050) * Math.min(1, w / 0.02)); uv.push(u, t); }
      if (j) for (let i = 0; i < 4; i++) { const a = base + (j - 1) * 5 + i, b = a + 5; if (face > 0) idx.push(a, a + 1, b, a + 1, b + 1, b); else idx.push(a, b, a + 1, a + 1, b, b + 1); }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

export interface FireUniforms { [k: string]: THREE.IUniform; uTime: THREE.IUniform<number>; uHeat: THREE.IUniform<number>; uDrag: THREE.IUniform<THREE.Vector3>; uNoise: THREE.IUniform<THREE.Texture> }
export const fireUniforms = (): FireUniforms => ({ uTime: { value: 0 }, uHeat: { value: 1 }, uDrag: { value: new THREE.Vector3() }, uNoise: { value: rockRelief() } });
/** Nearest sliver of depth, as for the guns: never inside a wall. */
export const NEAR = 'gl_Position.z = (gl_Position.z + gl_Position.w) * 0.02 - gl_Position.w;';

export const bladeMaterial = (u: FireUniforms): THREE.ShaderMaterial => new THREE.ShaderMaterial({
  fog: false, side: THREE.DoubleSide, uniforms: u,
  vertexShader: `varying vec2 vU; varying vec3 vN, vV; void main() { vU = uv; vec4 v = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -v.xyz; gl_Position = projectionMatrix * v; ${NEAR} }`,
  fragmentShader: /* glsl */ `
    varying vec2 vU; varying vec3 vN, vV; uniform float uTime, uHeat; uniform sampler2D uNoise;
    float bar(float x, float a, float b) { return smoothstep(a - 0.04, a + 0.04, x) * smoothstep(b + 0.04, b - 0.04, x); }
    void main() {
      float across = abs(vU.x), n = texture2D(uNoise, vec2(vU.x * 0.10 + 0.3, vU.y * 0.9 - uTime * 0.55)).a, m = texture2D(uNoise, vec2(vU.x * 0.3, vU.y * 2.2 - uTime * 0.9)).b;
      float facing = abs(dot(normalize(vN), normalize(vV)));
      // Gold steel that glows from inside, whitest along the edges and toward the guard.
      vec3 c = mix(vec3(1.5, 0.80, 0.26), vec3(2.6, 1.75, 0.85), n * 0.9 + 0.35 * facing - 0.1);
      c += vec3(3.6, 3.1, 2.3) * smoothstep(0.70, 1.0, across) * (0.65 + 0.7 * m);
      c += vec3(2.0, 1.2, 0.45) * exp(-vU.y * 7.0);
      // Script down the middle: strokes from a small set, lit from below in waves.
      float cell = vU.y * 17.0, id = floor(cell), f = fract(cell), h = fract(sin(id * 12.99) * 43758.5), x = vU.x / 0.42;
      float glyph = max(bar(abs(x), 0.0, 0.20) * bar(f, 0.10, 0.88), max(bar(x * (h > 0.5 ? 1.0 : -1.0), 0.0, 0.9) * bar(f, 0.62 - 0.4 * h, 0.80 - 0.4 * h), bar(abs(x), 0.0, 0.8 * step(0.35, h)) * bar(f, 0.12, 0.26)));
      glyph *= step(0.7, cell) * step(id, 13.0) * step(abs(x), 1.0);
      float wave = 0.55 + 0.75 * pow(0.5 + 0.5 * sin(uTime * 2.6 - vU.y * 7.0), 3.0);
      c = mix(c * mix(1.0, 0.16, bar(abs(x), 0.0, 1.0) * step(id, 13.0)), vec3(5.0, 3.9, 2.2) * wave, glyph);
      gl_FragColor = vec4(c * (0.75 + 0.35 * uHeat), 1.0);
    }`,
});

/** Two sheets of flame that always turn to the eye, and embers. All of it leans away from the way the sword moves. */
export function buildFlames(u: FireUniforms): THREE.Mesh {
  const g = new THREE.InstancedBufferGeometry(), quad = new THREE.PlaneGeometry(2, 1, 1, 10).translate(0, 0.5, 0), kinds: number[] = [0, 0, 0, 0.5];
  for (let i = 0; i < 22; i++) kinds.push(1, (i + 0.5) / 22);
  g.index = quad.index;
  g.setAttribute('position', quad.getAttribute('position'));
  g.setAttribute('aKind', new THREE.InstancedBufferAttribute(new Float32Array(kinds), 2));
  g.instanceCount = kinds.length / 2;
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: u,
    vertexShader: /* glsl */ `
      attribute vec2 aKind; uniform float uTime, uHeat; uniform vec3 uDrag; varying vec2 vP; varying vec2 vK;
      void main() {
        vP = position.xy; vK = aKind;
        vec4 a = modelViewMatrix * vec4(0.0, ${BLADE.from.toFixed(2)}, 0.0, 1.0), b = modelViewMatrix * vec4(0.0, ${(BLADE.to + 0.12).toFixed(2)}, 0.0, 1.0);
        vec3 axis = b.xyz - a.xyz, side = normalize(cross(axis, a.xyz)); float size = length(axis);
        vec3 lean = uDrag + mat3(viewMatrix) * vec3(0.0, 0.10, 0.0);
        vec4 v;
        if (aKind.x < 0.5) {
          float y = position.y;
          v = vec4(a.xyz + axis * y + side * position.x * size * (0.115 + 0.03 * uHeat) + lean * size * (0.25 + y) * abs(position.x) * 0.6, 1.0);
        } else {
          float s = fract(aKind.y * 57.3), k = fract(uTime * (0.7 + 0.6 * s) + aKind.y * 3.0), at = fract(aKind.y * 13.7 + floor(uTime * (0.7 + 0.6 * s) + aKind.y * 3.0) * 0.37);
          v = vec4(a.xyz + axis * (0.1 + 0.85 * at) + (lean * 1.6 + side * sin(s * 40.0 + k * 5.0) * 0.10) * size * k, 1.0);
          v.xy += position.xy * vec2(1.0, 2.0) * size * 0.0045 * (1.0 - k) - vec2(0.0, size * 0.0045);
          vP.y = position.y * 2.0 - 1.0; vK.y = 1.0 - k;
        }
        gl_Position = projectionMatrix * v; ${NEAR}
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vP, vK; uniform float uTime, uHeat; uniform sampler2D uNoise;
      void main() {
        vec3 c;
        if (vK.x > 0.5) c = vec3(4.0, 1.7, 0.4) * vK.y * smoothstep(1.0, 0.3, length(vP));
        else {
          float y = vP.y, x = abs(vP.x), s = sign(vP.x) * 0.31 + vK.y;
          // Thin tongues leave the edge, lean toward the point and tear off. Little over the steel itself, so the blade stays in sight.
          float up = y - x * 0.34;
          float n = texture2D(uNoise, vec2(x * 0.16 + s, up * 1.5 - uTime * 0.85)).a, n2 = texture2D(uNoise, vec2(x * 0.34 - s - uTime * 0.12, up * 3.6 - uTime * 1.7)).a;
          float reach = (0.30 + 0.62 * n) * smoothstep(0.0, 0.16, y) * (1.0 - smoothstep(0.86, 1.0, y) * 0.85);
          float body = (reach - x) * 1.6 + (n2 - 0.5) * 1.5 * smoothstep(0.12, 0.6, x);
          float a = smoothstep(0.02, 0.24, body) * smoothstep(1.0, 0.8, x) * mix(0.22, 1.0, smoothstep(0.10, 0.34, x));
          c = mix(vec3(1.5, 0.26, 0.03), vec3(2.3, 1.25, 0.42), smoothstep(0.12, 0.60, body)) * a * (0.20 + 0.16 * uHeat);
          c += vec3(1.0, 0.40, 0.10) * pow(max(1.0 - x, 0.0), 2.0) * 0.07 * smoothstep(0.0, 0.1, y) * smoothstep(1.0, 0.85, y);
        }
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  m.frustumCulled = false;
  m.renderOrder = 16;
  return m;
}

/** The burning track of a cut across the view: x runs along the cut, y from the outer edge in. */
export function buildArc(u: FireUniforms, sweep: THREE.IUniform<number>): THREE.Mesh {
  const g = new THREE.PlaneGeometry(1, 1, 40, 1), p = g.getAttribute('position'), uv = g.getAttribute('uv');
  for (let i = 0; i < p.count; i++) {
    const a = (uv.getX(i) - 0.5) * 2.5, r = 0.98 - (1 - uv.getY(i)) * 0.30;
    p.setXYZ(i, Math.sin(a) * r, Math.cos(a) * r - 0.66, -Math.cos(a) * 0.25);
  }
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: { ...u, uSweep: sweep },
    vertexShader: `varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); ${NEAR} }`,
    fragmentShader: /* glsl */ `
      varying vec2 vU; uniform float uTime, uSweep; uniform sampler2D uNoise;
      void main() {
        float head = min(uSweep * 2.2, 1.08), gone = smoothstep(0.35, 1.0, uSweep), back = head - vU.x;
        float n = texture2D(uNoise, vec2(vU.x * 0.5 + uTime * 0.2, vU.y * 0.35 - uTime * 0.5)).a, n2 = texture2D(uNoise, vec2(vU.x * 1.6, vU.y * 0.8 + uTime)).b;
        float inside = 1.0 - vU.y, ends = smoothstep(0.0, 0.25, vU.x) * smoothstep(1.0, 0.8, vU.x);
        float a = step(0.0, back) * smoothstep(0.0, 0.03, back) * ends;
        float edge = smoothstep(0.10 * ends + 0.01, 0.0, inside) * (1.0 - gone);
        float body = smoothstep(0.0, 0.5, (1.0 - inside * 1.25) * ends * (1.0 - 0.6 * min(back, 1.0)) + (n - 0.5) * 2.4 - 0.12 - gone * 1.1);
        vec3 c = vec3(5.5, 4.4, 2.8) * edge + mix(vec3(1.3, 0.2, 0.02), vec3(2.4, 1.1, 0.3), body * n2 * 1.4) * body * body * 0.42;
        gl_FragColor = vec4(c * a, 1.0);
      }`,
  }));
  m.frustumCulled = false;
  m.renderOrder = 17;
  m.visible = false;
  return m;
}

/** Fire where something was cut, out in the world: one white line, and flame bursting off it. */
export function buildCut(u: FireUniforms): { mesh: THREE.Mesh; age: THREE.IUniform<number>; turn: THREE.IUniform<number> } {
  const age = { value: 1 }, turn = { value: 0 };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, fog: false, blending: THREE.AdditiveBlending, uniforms: { ...u, uAge: age, uTurn: turn },
    vertexShader: `varying vec2 vP; void main() { vP = position.xy; vec4 v = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); v.xy += position.xy * 1.5; gl_Position = projectionMatrix * v; }`,
    fragmentShader: /* glsl */ `
      varying vec2 vP; uniform float uTime, uAge, uTurn; uniform sampler2D uNoise;
      void main() {
        float c = cos(uTurn), s = sin(uTurn); vec2 q = mat2(c, s, -s, c) * vP; float r = length(vP), left = 1.0 - uAge;
        float line = 0.007 * left / (abs(q.y) + 0.006 + 0.05 * q.x * q.x) * smoothstep(0.98, 0.1, abs(q.x)) * left;
        float n = texture2D(uNoise, vP * (0.42 - 0.18 * uAge) + uTurn).a, n2 = texture2D(uNoise, vP * 0.9 - vec2(0.0, uTime * 0.4)).b;
        float reach = 0.12 + 0.62 * sqrt(uAge), fire = smoothstep(0.0, 0.30, reach * (0.25 + 1.5 * n) - r - uAge * 0.30) * left * 0.55;
        vec3 col = vec3(4.5, 3.2, 1.7) * line + mix(vec3(1.7, 0.28, 0.04), vec3(3.4, 1.7, 0.5), n2 * left * 1.3) * fire * smoothstep(1.0, 0.7, r);
        gl_FragColor = vec4(col, 1.0);
      }`,
  }));
  mesh.frustumCulled = false;
  mesh.renderOrder = 15;
  mesh.visible = false;
  return { mesh, age, turn };
}

/** Fire tearing past the edges of the view during a charge. The middle stays clear, to see who is next. */
export function buildRush(u: FireUniforms, rush: THREE.IUniform<number>): THREE.Mesh {
  const g = new THREE.RingGeometry(0.42, 1, 40, 1), m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, fog: false, blending: THREE.AdditiveBlending, uniforms: { ...u, uRush: rush },
    vertexShader: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = vec4(position.xy * 1.5, 0.0, 1.0); }',
    fragmentShader: /* glsl */ `
      varying vec2 vP; uniform float uTime, uRush; uniform sampler2D uNoise;
      void main() {
        float r = length(vP), a = atan(vP.y, vP.x) * 0.15915;
        float n = texture2D(uNoise, vec2(a * 7.0, r * 0.22 - uTime * 1.5)).a, n2 = texture2D(uNoise, vec2(a * 19.0, r * 0.35 - uTime * 2.6)).b;
        float body = smoothstep(0.40, 0.90, r) * 1.15 + (n - 0.5) * 1.5 + (n2 - 0.5) * 0.6 - 0.62 + 0.25 * uRush;
        float f = smoothstep(0.0, 0.5, body) * smoothstep(0.50, 0.72, r) * uRush;
        gl_FragColor = vec4(mix(vec3(1.0, 0.18, 0.02), vec3(2.6, 1.45, 0.5), smoothstep(0.2, 0.9, body)) * f * 0.45, 1.0);
      }`,
  }));
  m.frustumCulled = false;
  m.renderOrder = 18;
  m.visible = false;
  return m;
}
