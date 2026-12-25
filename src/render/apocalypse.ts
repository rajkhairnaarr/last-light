import * as THREE from 'three';
import { GIANT_HAND } from '../level/giant';
import { ATMO_GLSL, atmoFlash, atmoUniforms } from './atmosphere';
import { rockRelief } from './relief';

/**
 * The end of the world, and the one thing against it. On the horizon a drowned city burns under lightning;
 * through the storm a single shaft of gold falls into the god's open hand. Four draws, no lights, no shadows.
 */

/** Where the city stands: middle of the ring, nearest and furthest tower, and the arc from the north toward the west, in radians. */
const CITY = { x: -40, z: -120, near: 340, far: 620, from: 0.16, to: 2.15, towers: 120 };
/** The shaft: from the break in the clouds to the palm. */
export const SHAFT = { top: new THREE.Vector3(-44, 205, -160), foot: new THREE.Vector3(GIANT_HAND.x, 8, GIANT_HAND.z + 3) };
const FIRES = [0.3, 0.47, 0.72, 0.86, 1.32, 1.5, 1.72, 1.95];
const SUN = 0.61;

/** Dead towers: leaning, snapped off, waist deep in the sea. `aRuin`: metres along the wall, metres up, how near a fire, its own number. */
function city(rnd: () => number): THREE.BufferGeometry {
  const at: number[] = [], ruin: number[] = [], index: number[] = [], v = new THREE.Vector3();
  const lean = new THREE.Matrix4(), turn = new THREE.Euler();
  const block = (w: number, d: number, y0: number, y1: number, taper: number, jag: number, burn: number, id: number) => {
    const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]], top = c.map(() => y1 - rnd() * jag);
    for (let i = 0; i < 4; i++) {
      const n = (i + 1) % 4, o = at.length / 3, wide = i % 2 ? d : w;
      for (const [k, up] of [[i, 0], [n, 0], [n, 1], [i, 1]]) {
        const s = up ? taper : 1, y = up ? top[k] : y0;
        v.set(c[k][0] * w * 0.5 * s, y, c[k][1] * d * 0.5 * s).applyMatrix4(lean);
        at.push(v.x, v.y, v.z);
        ruin.push(k === i ? 0 : wide, y, burn, id);
      }
      index.push(o, o + 2, o + 1, o, o + 3, o + 2);
    }
  };
  for (let i = 0; i < CITY.towers; i++) {
    const a = CITY.from + (CITY.to - CITY.from) * ((i + rnd()) / CITY.towers), r = CITY.near + (CITY.far - CITY.near) * rnd() ** 0.8;
    // Low where the sun stands, so it burns on the skyline and not behind it.
    const low = THREE.MathUtils.smoothstep(Math.abs(a - SUN), 0.05, 0.2), h = (26 + 120 * rnd() ** 2.2) * (0.42 + 0.58 * low);
    const w = 13 + rnd() * 15, d = 13 + rnd() * 15, burn = Math.max(0, 1 - Math.min(...FIRES.map((f) => Math.abs(f - a))) / 0.07), id = rnd();
    const tilt = rnd() < 0.24 ? 0.24 : 0.035;
    turn.set((rnd() - 0.5) * 2 * tilt, rnd() * Math.PI, (rnd() - 0.5) * 2 * tilt);
    lean.makeRotationFromEuler(turn).setPosition(CITY.x - Math.sin(a) * r, 0, CITY.z - Math.cos(a) * r);
    const broken = rnd() < 0.6;
    if (h > 70 && rnd() < 0.6) { block(w * 1.35, d * 1.35, -14, h * 0.5, 1, h * 0.05, burn, id); block(w, d, h * 0.42, h, 0.94, broken ? h * 0.34 : 0, burn, id); } else block(w, d, -14, h, 1, broken ? h * 0.42 : 0, burn, id);
    // What is left of the frame sticks out of the break.
    if (broken) block(1.6, 1.6, h * 0.5, h * (1.02 + rnd() * 0.16), 0.5, 0, burn, id);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(at, 3));
  g.setAttribute('aRuin', new THREE.Float32BufferAttribute(ruin, 4));
  g.setIndex(index);
  return g;
}

function card(name: string, order: number, additive: boolean, uniforms: Record<string, THREE.IUniform>, vertexShader: string, fragmentShader: string, places?: number[]): THREE.Mesh {
  const quad = new THREE.PlaneGeometry(2, 1).translate(0, 0.5, 0);
  let g: THREE.BufferGeometry = quad;
  if (places) {
    const many = new THREE.InstancedBufferGeometry();
    many.index = quad.index;
    many.setAttribute('position', quad.getAttribute('position'));
    many.setAttribute('a', new THREE.InstancedBufferAttribute(new Float32Array(places), 4));
    many.instanceCount = places.length / 4;
    g = many;
  }
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, forceSinglePass: true,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms: { ...atmoUniforms, uNoise: { value: rockRelief() }, ...uniforms }, vertexShader, fragmentShader,
  }));
  m.name = name; m.renderOrder = order; m.frustumCulled = false;
  return m;
}

export function createApocalypse(): { group: THREE.Group; update(dt: number): void } {
  let seed = 77;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const group = new THREE.Group();
  group.name = 'apocalypse';

  const towers = new THREE.Mesh(city(rnd), new THREE.ShaderMaterial({
    fog: false, side: THREE.DoubleSide, uniforms: atmoUniforms,
    vertexShader: /* glsl */ `
      attribute vec4 aRuin; varying vec4 vR; varying vec3 vAir; varying float vFar;
      ${ATMO_GLSL}
      void main() {
        vec3 to = position - cameraPosition; float d = length(to);
        vR = aRuin; vAir = atmoHazeG(to / d, 0.85); vFar = smoothstep(260.0, 760.0, d);
        gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec4 vR; varying vec3 vAir; varying float vFar; uniform float uTime;
      void main() {
        vec2 q = vR.xy / vec2(3.4, 4.2), cell = floor(q), f = fract(q);
        float hole = step(0.22, f.x) * step(0.3, f.y), h = fract(sin(dot(cell + vR.w * 91.0, vec2(12.99, 78.23))) * 43758.5);
        vec3 c = vec3(0.020, 0.030, 0.052) * (1.0 - 0.7 * hole);
        // Fire inside: whole floors near the seat of it, a window here and there further up.
        vec2 room = floor(cell / vec2(3.0, 2.0)); float seat = fract(sin(dot(room + vR.w * 37.0, vec2(41.3, 17.7))) * 9137.3);
        float lit = hole * step(1.0 - 0.9 * vR.z * exp(-max(vR.y, 0.0) / 48.0), seat) * step(0.35, h);
        c += vec3(1.9, 0.55, 0.09) * lit * (0.3 + 0.9 * h) * (0.65 + 0.35 * sin(uTime * (2.0 + 5.0 * h) + h * 40.0));
        c += vec3(0.85, 0.24, 0.04) * vR.z * exp(-max(vR.y, 0.0) / 24.0);
        gl_FragColor = vec4(mix(c, vAir, min(0.30 + 0.38 * vFar + 0.30 * exp(-max(vR.y, 0.0) / 9.0) * (1.0 - vR.z), 0.92)), 1.0);
      }`,
  }));
  towers.name = 'dead-city'; towers.frustumCulled = false; towers.matrixAutoUpdate = false;
  group.add(towers);

  // Smoke that leans with the wind and joins the storm, lit from below by what burns.
  group.add(card('smoke', 11, false, {}, /* glsl */ `
    attribute vec4 a; varying vec2 vP; varying float vS; varying vec3 vAir;
    ${ATMO_GLSL}
    void main() {
      vec2 to = normalize(cameraPosition.xz - a.xz); float y = position.y;
      vP = vec2(position.x, y); vS = a.x * 0.013;
      vec3 w = a.xyz + vec3(-to.y, 0.0, to.x) * (position.x * a.w * (0.10 + 0.26 * y) + a.w * 0.42 * y * y) + vec3(0.0, y * a.w, 0.0);
      vAir = atmoHazeG(normalize(w - cameraPosition), 0.85);
      gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
    }`, /* glsl */ `
    varying vec2 vP; varying float vS; varying vec3 vAir; uniform float uTime; uniform sampler2D uNoise;
    void main() {
      float y = vP.y, n = texture2D(uNoise, vec2(vP.x * 0.20 + vS, y * 0.55 - uTime * 0.010)).a, m = texture2D(uNoise, vec2(vP.x * 0.47 - vS, y * 1.3 - uTime * 0.022)).a;
      float x = abs(vP.x + (n - 0.5) * 0.7), body = smoothstep(1.0, 0.15, x + (m - 0.5) * 0.9);
      float a = body * smoothstep(0.0, 0.04, y) * smoothstep(1.0, 0.45, y) * 0.86 * smoothstep(1.0, 0.8, abs(vP.x));
      if (a < 0.01) discard;
      vec3 c = mix(vec3(0.018, 0.026, 0.045), vec3(0.075, 0.095, 0.14), m) + vec3(1.6, 0.46, 0.08) * (exp(-y * 12.0) + 0.16 * exp(-y * 3.5)) * (0.2 + 1.3 * m);
      gl_FragColor = vec4(mix(c, vAir, 0.28 + 0.2 * y), a);
    }`, FIRES.flatMap((a, i) => { const r = CITY.near + 70 + 30 * (i % 4); return [CITY.x - Math.sin(a) * r, 4, CITY.z - Math.cos(a) * r, 150 + 55 * ((i * 3) % 4)]; })));

  // Lightning over the city, one stroke at a time with a slow fade: no strobe.
  const bolt = { uAt: { value: new THREE.Vector4() }, uPow: { value: 0 } };
  const strike = card('lightning', 10, true, bolt, /* glsl */ `
    uniform vec4 uAt; varying vec2 vP;
    void main() {
      vec2 to = normalize(cameraPosition.xz - uAt.xz); vP = position.xy;
      gl_Position = projectionMatrix * viewMatrix * vec4(uAt.xyz + vec3(-to.y, 0.0, to.x) * position.x * 150.0 + vec3(0.0, position.y * 300.0, 0.0), 1.0);
    }`, /* glsl */ `
    varying vec2 vP; uniform vec4 uAt; uniform float uPow; uniform sampler2D uNoise;
    void main() {
      float y = vP.y, s = uAt.w, path = (texture2D(uNoise, vec2(s, y * 0.35)).a - 0.5) * 0.9 + (texture2D(uNoise, vec2(s + 0.3, y * 1.6)).a - 0.5) * 0.22;
      float fork = path + (0.62 - y) * (0.5 + s * 0.4) + (texture2D(uNoise, vec2(s + 0.6, y * 1.4)).a - 0.5) * 0.25;
      float d = abs(vP.x - path), e = abs(vP.x - fork) + (y > 0.62 || y < 0.24 ? 9.0 : 0.0);
      float core = smoothstep(0.011, 0.0, d) + 0.5 * smoothstep(0.007, 0.0, e), glow = exp(-d * 9.0) * 0.20 + exp(-dot(vec2(vP.x, y - 0.85), vec2(vP.x, (y - 0.85) * 1.6)) * 5.0) * 0.34;
      gl_FragColor = vec4(vec3(0.55, 0.74, 1.25) * (core * 3.0 + glow) * uPow * smoothstep(1.0, 0.6, abs(vP.x)) * smoothstep(1.0, 0.8, y) * smoothstep(0.0, 0.03, y), 1.0);
    }`);
  strike.visible = false;
  group.add(strike);

  // Hope: the only light in the world that comes from above.
  group.add(card('shaft', 12.4, true, { uTop: { value: SHAFT.top }, uFoot: { value: SHAFT.foot } }, /* glsl */ `
    uniform vec3 uTop, uFoot; varying vec2 vP; varying float vNear;
    void main() {
      vec3 c = mix(uFoot, uTop, position.y), axis = normalize(uTop - uFoot), side = normalize(cross(axis, c - cameraPosition) + vec3(1e-4));
      vP = position.xy; vNear = smoothstep(6.0, 45.0, length(cross(axis, cameraPosition - uFoot)));
      // Drawn a little nearer than it is, or it would cut through the fingers.
      vec3 w = c + side * position.x * mix(27.0, 11.0, position.y) - cameraPosition;
      gl_Position = projectionMatrix * viewMatrix * vec4(cameraPosition + w * max(1.0 - 20.0 / length(w), 0.3), 1.0);
    }`, /* glsl */ `
    varying vec2 vP; varying float vNear; uniform float uTime; uniform sampler2D uNoise;
    void main() {
      float x = vP.x, y = vP.y, n = texture2D(uNoise, vec2(x * 0.16 + 0.2 + uTime * 0.0022, 0.3)).a, m = texture2D(uNoise, vec2(x * 0.42 - uTime * 0.004, 0.7)).a;
      float wide = 1.0 - x * x; wide *= wide;
      float a = wide * (0.30 + 0.75 * n + 0.45 * (m - 0.5)) + 0.35 * exp(-x * x * 16.0);
      a *= smoothstep(1.0, 0.62, y) * smoothstep(0.0, 0.12, y) * (0.75 + 0.35 * exp(-y * 5.0));
      gl_FragColor = vec4(mix(vec3(1.0, 0.44, 0.10), vec3(1.0, 0.66, 0.28), wide) * a * 0.95 * (0.2 + 0.8 * vNear), 1.0);
    }`));

  let wait = 3, age = 9;
  /** A stroke now, at this angle: for filming. */
  group.userData.strike = (a: number, s: number) => { age = 0; wait = 9; bolt.uAt.value.set(CITY.x - Math.sin(a) * 640, 0, CITY.z - Math.cos(a) * 640, s); };
  return {
    group,
    update(dt) {
      if (dt <= 0) return;
      age += dt;
      if ((wait -= dt) <= 0) {
        wait = 6 + Math.random() * 8; age = 0;
        const a = CITY.from + 0.15 + (CITY.to - CITY.from - 0.3) * Math.random();
        bolt.uAt.value.set(CITY.x - Math.sin(a) * 640, 0, CITY.z - Math.cos(a) * 640, Math.random());
      }
      const power = age < 0.07 ? age / 0.07 : Math.exp(-(age - 0.07) * 3.6);
      strike.visible = power > 0.015;
      bolt.uPow.value = power;
      atmoFlash.value = strike.visible ? power : 0;
    },
  };
}
