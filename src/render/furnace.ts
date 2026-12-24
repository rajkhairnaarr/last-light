import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import type { GameContext } from '../core/types';
import { atmoUniforms } from './atmosphere';
import { rockRelief } from './relief';

/**
 * The quantum furnace in the temple's sun ring: hoops that tumble inside each other round a cold star.
 * It idles until somebody comes near. Whoever flies through is thrown out over the world. Two draw calls.
 * `frame` puts its middle at the origin, the way through along z.
 */
export function createFurnace(frame: THREE.Matrix4): { group: THREE.Group; update(ctx: GameContext, dt: number): void } {
  const live = { uPower: { value: 0.35 }, uSpin: { value: 0 } };
  const group = new THREE.Group();
  group.name = 'furnace';

  // Hoops: radius, thickness, axis they tumble about, speed.
  const hoops = ([[2.62, 0.10, 1, 0, 0.55], [2.3, 0.075, 0.25, 1, -0.8], [1.98, 0.055, -0.8, 0.6, 1.15]] as const).map(([r, thick, ax, ay, speed]) => {
    const g = new THREE.TorusGeometry(r, thick, 6, 72).scale(1, 1, 1.7), n = g.getAttribute('position').count, l = Math.hypot(ax, ay), spin = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) spin.set([ax / l, ay / l, speed], i * 3);
    g.setAttribute('aSpin', new THREE.BufferAttribute(spin, 3));
    return g;
  });
  const metal = new THREE.Mesh(mergeGeometries(hoops)!, new THREE.ShaderMaterial({
    fog: false, uniforms: { ...atmoUniforms, ...live },
    vertexShader: /* glsl */ `
      attribute vec3 aSpin; uniform float uSpin; varying vec3 vN, vW, vL; varying vec2 vU;
      vec3 turn(vec3 v, vec3 k, float a) { float c = cos(a); return v * c + cross(k, v) * sin(a) + k * dot(k, v) * (1.0 - c); }
      void main() {
        vec3 k = vec3(aSpin.xy, 0.0); float a = uSpin * aSpin.z;
        vec4 w = modelMatrix * vec4(turn(position, k, a), 1.0);
        vN = mat3(modelMatrix) * turn(normal, k, a); vL = -mat3(modelMatrix) * turn(position, k, a); vW = w.xyz; vU = uv;
        gl_Position = projectionMatrix * viewMatrix * w;
      }`,
    fragmentShader: /* glsl */ `
      uniform float uPower, uSpin; uniform vec3 uSunDir, uHazeCol, uGlowCol; varying vec3 vN, vW, vL; varying vec2 vU;
      void main() {
        vec3 n = normalize(vN), v = normalize(cameraPosition - vW), r = reflect(-v, n);
        vec3 c = vec3(0.20, 0.13, 0.05) * (uHazeCol * (0.5 + 0.5 * r.y) * 1.2 + uGlowCol * pow(max(dot(r, uSunDir), 0.0), 6.0));
        c += vec3(0.10, 0.36, 0.62) * max(dot(n, normalize(vL)), 0.0) * uPower * 1.3; // lit by the star it runs round
        // Marks cut into the metal, with light chasing through them.
        float cell = fract(vU.x * 36.0), mark = step(0.22, cell) * step(cell, 0.62 + 0.3 * step(0.5, fract(floor(vU.x * 36.0) * 0.37)));
        float side = smoothstep(0.17, 0.10, abs(fract(vU.y * 2.0 + 0.5) - 0.5));
        c += vec3(0.28, 1.05, 1.7) * mark * side * uPower * (0.35 + 1.3 * pow(0.5 + 0.5 * sin(vU.x * 18.85 - uSpin * 3.0), 3.0));
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));

  // Light: 0 the skin across the ring, 1 the star, 2 sparks drawn in, 3 the shine on the floor on both sides.
  const SPARKS = 56, kinds: number[] = [0, 0, 1, 0, 3, 0.3, 3, 0.7];
  for (let i = 0; i < SPARKS; i++) kinds.push(2, (i + 0.5) / SPARKS);
  const g = new THREE.InstancedBufferGeometry(), quad = new THREE.PlaneGeometry(2, 2);
  g.index = quad.index;
  g.setAttribute('position', quad.getAttribute('position'));
  g.setAttribute('aKind', new THREE.InstancedBufferAttribute(new Float32Array(kinds), 2));
  g.instanceCount = kinds.length / 2;
  const light = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, // adds light, and hides as much of what is behind as alpha says
    side: THREE.DoubleSide,
    uniforms: { ...atmoUniforms, ...live, uNoise: { value: rockRelief() } },
    vertexShader: /* glsl */ `
      attribute vec2 aKind; uniform float uSpin, uPower; varying vec2 vP; varying float vK, vA;
      void main() {
        vP = position.xy; vK = aKind.x; vA = 1.0;
        if (vK < 0.5) gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position.xy * 2.85, 0.0, 1.0);
        else if (vK < 1.5) { vec4 v = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0); v.xy += position.xy * (2.1 + 0.5 * uPower); gl_Position = projectionMatrix * v; }
        else if (vK < 2.5) {
          float s = fract(aKind.y * 57.31), s2 = fract(aKind.y * 23.17), k = fract(aKind.y + uSpin * (0.10 + 0.06 * s));
          float r = mix(5.6, 0.25, k * k), a = s * 6.283 + 7.0 * k * k;
          vec3 at = vec3(cos(a) * r, sin(a) * r * 0.8, (s2 - 0.5) * 9.0 * (1.0 - k));
          vA = smoothstep(0.0, 0.25, k) * smoothstep(1.0, 0.9, k) * min(uPower * 1.2, 1.6);
          vec4 v = viewMatrix * modelMatrix * vec4(at, 1.0); v.xy += position.xy * (0.045 + 0.05 * s2); gl_Position = projectionMatrix * v;
        } else gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position.x * 4.6, -4.06, (aKind.y < 0.5 ? 1.0 : -1.0) * (1.0 + position.y) * 2.4, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vP; varying float vK, vA; uniform float uSpin, uPower, uTime; uniform sampler2D uNoise;
      const vec3 ICE = vec3(0.10, 0.72, 1.55), DEEP = vec3(0.16, 0.16, 1.15);
      float hash(float n) { return fract(sin(n * 91.7) * 43758.5); }
      void main() {
        float r = length(vP), hide = 0.0; vec3 c = vec3(0.0);
        if (vK > 2.5) { // no light through the plinth's foot, soft everywhere else
          float d = length(vec2(vP.x, vP.y * 0.5 + 0.5)); c = ICE * 0.13 * uPower * pow(max(1.0 - d, 0.0), 2.0);
        } else if (r > 1.0) discard;
        else if (vK > 1.5) c = ICE * vA * (1.0 - r) * 2.2;
        else if (vK > 0.5) {
          float n = texture2D(uNoise, vP * 0.35 + vec2(uTime * 0.11, -uTime * 0.07)).a;
          float beat = 1.0 + 0.08 * sin(uTime * 9.0) * uPower, core = smoothstep(0.30, 0.10, r * (1.25 - 0.5 * n) / beat);
          float veil = (1.0 - r) * (1.0 - r);
          c = (vec3(0.75, 2.3, 4.6) * core + vec3(0.03, 0.55, 1.7) * veil * veil * 1.5 + DEEP * veil * 0.3 * n) * (0.45 + 0.55 * min(uPower, 1.8));
          hide = max(core, veil * veil * 0.5);
        } else {
          // The noise is wound up toward the middle, so it streams in like water down a drain.
          float a = uSpin * 0.55 + 1.5 / (r + 0.22), s = sin(a), k = cos(a);
          vec2 q = mat2(k, s, -s, k) * vP;
          float n = texture2D(uNoise, q * 0.42).a, m = texture2D(uNoise, q * 0.95 + 0.37).a;
          float thread = pow(1.0 - abs(2.0 * n - 1.0), 7.0) * 0.8 + pow(1.0 - abs(2.0 * m - 1.0), 9.0) * 0.5;
          c = mix(ICE, DEEP, smoothstep(0.25, 0.95, r)) * (thread * 0.75 + 0.07) * smoothstep(1.0, 0.86, r) * uPower;
          // Behind it the world goes dark and blue, or the sunset would drown it.
          hide = smoothstep(1.0, 0.9, r) * (0.93 - 0.20 * smoothstep(0.35, 0.65, n));
          c += vec3(0.012, 0.035, 0.085) * hide;
          c += ICE * smoothstep(0.10, 0.0, abs(r - 0.93)) * 0.35 * uPower;
          // Sparks jump from the ring to the star, more of them the more it is awake.
          for (int i = 0; i < 3; i++) {
            float f = floor(uTime * 9.0 + float(i) * 0.37), on = step(1.0 - 0.55 * uPower, hash(f + float(i) * 13.0)), b = hash(f * 1.7 + float(i) * 5.0) * 6.283;
            vec2 d = vec2(cos(b), sin(b)); float along = dot(vP, d), off = dot(vP, vec2(-d.y, d.x));
            off += (texture2D(uNoise, vec2(along * 0.8 + b, f * 0.13)).b - 0.5) * 0.42 * smoothstep(0.1, 0.4, along) * smoothstep(1.0, 0.7, along);
            c += vec3(0.4, 1.3, 2.4) * on * step(0.05, along) * smoothstep(1.0, 0.92, r) * (0.010 / (abs(off) + 0.008));
          }
        }
        gl_FragColor = vec4(c, hide);
      }`,
  }));
  metal.name = 'furnace-hoops'; light.name = 'furnace-light';

  for (const m of [metal, light]) { m.matrixAutoUpdate = false; m.matrix.copy(frame); m.frustumCulled = false; group.add(m); }

  const back = frame.clone().invert(), at = new THREE.Vector3(), was = new THREE.Vector3(), way = new THREE.Vector3();
  let known = false, wait = 0;
  return {
    group,
    update(ctx, dt) {
      wait = Math.max(0, wait - dt);
      const player = ctx.player;
      if (!player) return;
      at.copy(player.position); at.y += 0.9; at.applyMatrix4(back);
      const far = at.length(), wake = 0.35 + 0.75 * THREE.MathUtils.smoothstep(18 - far, 0, 13);
      live.uPower.value += (wake - live.uPower.value) * (1 - Math.exp(-(live.uPower.value > wake ? 1.3 : 2.5) * dt));
      live.uSpin.value += dt * (0.5 + 1.6 * live.uPower.value ** 2);
      group.visible = far < 170;
      light.renderOrder = far < 45 ? 12.5 : 11; // close by, the clouds are behind it; from the ship they drift in front
      // Through the hole since the last frame, and not by teleport.
      if (known && !wait && was.z * at.z <= 0 && was.z !== at.z && was.distanceTo(at) < 4 && ctx.state.phase === 'playing' && player.alive) {
        way.lerpVectors(was, at, was.z / (was.z - at.z));
        if (Math.hypot(way.x, way.y) < 2.6) {
          // Out toward the sun in a climb; back toward the ship steeply, over the temple roof.
          way.set(0, at.z < was.z ? 0.62 : 1.5, at.z < was.z ? -0.8 : 0.85).normalize().transformDirection(frame);
          player.fling?.(way, 46);
          live.uPower.value = 3.2;
          wait = 1.5;
        }
      }
      was.copy(at);
      known = true;
    },
  };
}
