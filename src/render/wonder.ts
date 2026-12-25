import * as THREE from 'three';
import type { GameContext } from '../core/types';
import { giantHides } from '../level/giant';
import { atmoUniforms } from './atmosphere';
import { createApocalypse } from './apocalypse';
import { createClouds } from './clouds';

/** The beauty of flying: clouds to fly through, wind trails, sea spray and sun glow. */

const STREAKS = 46, DROPS = 60, SPARKS = 6;

function cards(count: number, fill: (i: number, a: Float32Array, b: Float32Array) => void): THREE.InstancedBufferGeometry {
  const g = new THREE.InstancedBufferGeometry(), quad = new THREE.PlaneGeometry(2, 2);
  g.index = quad.index;
  g.setAttribute('position', quad.getAttribute('position'));
  const a = new Float32Array(count * 4), b = new Float32Array(count * 4);
  for (let i = 0; i < count; i++) fill(i, a, b);
  g.setAttribute('a', new THREE.InstancedBufferAttribute(a, 4));
  g.setAttribute('b', new THREE.InstancedBufferAttribute(b, 4));
  g.instanceCount = count;
  return g;
}

function mesh(name: string, g: THREE.BufferGeometry, order: number, additive: boolean, uniforms: Record<string, THREE.IUniform>, vertexShader: string, fragmentShader: string): THREE.Mesh {
  const m = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, forceSinglePass: true,
    blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending, uniforms, vertexShader, fragmentShader,
  }));
  m.name = name;
  m.frustumCulled = false;
  m.renderOrder = order;
  return m;
}

export function createWonder(): { group: THREE.Group; update(ctx: GameContext, dt: number): void } {
  let seed = 11;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const group = new THREE.Group();
  group.name = 'wonder';

  const clouds = createClouds();
  const end = createApocalypse();
  group.add(clouds.mesh, end.group);

  // Wind trails: a box of thin streaks that travels with the player and stretches with speed.
  const wind = { uVel: { value: new THREE.Vector3() }, uFast: { value: 0 } };
  const windMesh = mesh('wind', cards(STREAKS, (i, a) => a.set([rnd(), rnd(), rnd(), 0.5 + rnd() * 0.5], i * 4)), 13, true, wind, /* glsl */ `
    attribute vec4 a; uniform vec3 uVel; uniform float uFast; varying vec2 vP; varying float vA;
    void main() {
      vec3 box = vec3(30.0, 18.0, 30.0), c = mod(a.xyz * box - cameraPosition, box) - box * 0.5, dir = normalize(uVel + vec3(0.0001));
      float d = length(c);
      vec3 side = normalize(cross(dir, c + vec3(0.001, 0.002, 0.0)));
      vP = position.xy; vA = uFast * a.w * smoothstep(3.0, 6.0, d) * smoothstep(15.0, 9.0, d);
      vec3 w = cameraPosition + c + dir * position.x * (0.5 + 2.4 * uFast) + side * position.y * 0.012;
      gl_Position = vA < 0.01 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * viewMatrix * vec4(w, 1.0);
    }`, /* glsl */ `
    varying vec2 vP; varying float vA;
    void main() { gl_FragColor = vec4(vec3(1.0, 0.88, 0.7) * vA * 0.34 * (1.0 - vP.x * vP.x), 1.0); }`);
  group.add(windMesh);

  // Spray thrown up on both sides when skimming the sea.
  const spray = cards(DROPS, (i, _a, b) => b.set([rnd(), rnd(), rnd(), rnd()], i * 4));
  const drops = spray.getAttribute('a') as THREE.InstancedBufferAttribute;
  drops.setUsage(THREE.DynamicDrawUsage);
  const age = new Float32Array(DROPS).fill(9), move = new Float32Array(DROPS * 3);
  const sprayMesh = mesh('spray', spray, 13, false, {}, /* glsl */ `
    attribute vec4 a, b; varying vec2 vP; varying float vA;
    void main() {
      vP = position.xy; vA = max(0.0, 1.0 - a.w); vA *= smoothstep(0.0, 0.1, a.w);
      vec4 v = viewMatrix * vec4(a.xyz, 1.0);
      v.xy += position.xy * (0.12 + a.w * 0.75) * (0.5 + b.x);
      gl_Position = vA <= 0.0 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * v;
    }`, /* glsl */ `
    varying vec2 vP; varying float vA;
    void main() { float r = 1.0 - dot(vP, vP); if (r < 0.0) discard; gl_FragColor = vec4(1.0, 0.95, 0.88, r * r * vA * 0.42); }`);
  sprayMesh.visible = false;
  group.add(sprayMesh);

  // Sun glow and lens sparks, gone when something stands before the sun.
  const flare = { uSunDir: atmoUniforms.uSunDir, uSee: { value: 0 } };
  // Along the line from the sun through the middle of the screen: place, size, strength, warmth.
  const sparks = [[0, 0.95, 0.3, 1], [0.55, 0.05, 0.1, 0.3], [0.8, 0.028, 0.14, 0.9], [1.3, 0.1, 0.05, 0.1], [1.62, 0.045, 0.1, 0.6], [1.95, 0.17, 0.045, 0.4]];
  const glowMesh = mesh('sun-glow', cards(SPARKS, (i, a) => a.set(sparks[i], i * 4)), 20, true, flare, /* glsl */ `
    attribute vec4 a; uniform vec3 uSunDir; uniform float uSee; varying vec2 vP; varying vec3 vC; varying float vGlow;
    void main() {
      vec4 s = projectionMatrix * vec4(mat3(viewMatrix) * uSunDir, 1.0);
      vec2 p = s.xy / max(s.w, 0.001);
      float on = step(0.0, s.w) * uSee * smoothstep(1.7, 0.8, max(abs(p.x), abs(p.y)));
      vP = position.xy; vGlow = a.x > 0.0 ? 0.0 : 1.0;
      vC = mix(vec3(0.45, 0.75, 1.0), vec3(1.0, 0.66, 0.34), a.w) * a.z * on;
      vec2 size = vec2(projectionMatrix[0][0] / projectionMatrix[1][1], 1.0) * a.y;
      gl_Position = on < 0.01 ? vec4(2.0, 2.0, 2.0, 1.0) : vec4(p * (1.0 - a.x) + position.xy * size, 0.0, 1.0);
    }`, /* glsl */ `
    varying vec2 vP; varying vec3 vC; varying float vGlow;
    void main() {
      float r = length(vP); if (r > 1.0) discard;
      float soft = pow(1.0 - r, 2.4), ring = smoothstep(1.0, 0.86, r) * (0.55 + 0.45 * smoothstep(0.4, 0.95, r));
      gl_FragColor = vec4(vC * mix(ring, soft, vGlow), 1.0);
    }`);
  group.add(glowMesh);
  (glowMesh.material as THREE.Material).depthTest = false;

  const far = new THREE.Vector3(), hit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, surface: 'rock' } as never;
  let look = 0, see = 0, next = 0, due = 0;
  return {
    group,
    update(ctx, dt) {
      const player = ctx.player, camera = ctx.camera;
      if (!player || dt <= 0) return;
      const playing = ctx.state.phase === 'playing', v = player.velocity, speed = playing && player.flying ? v.length() : 0;
      clouds.update(camera, dt);
      end.update(dt);
      wind.uVel.value.copy(v);
      wind.uFast.value += (THREE.MathUtils.smoothstep(speed, 9, 26) - wind.uFast.value) * Math.min(1, 4 * dt);

      if ((look += dt) > 0.12) {
        look = 0;
        see = ctx.collision.raycast(camera.position, far.copy(atmoUniforms.uSunDir.value).normalize(), 240, hit) || giantHides(camera.position, atmoUniforms.uSunDir.value) ? 0 : 1;
      }
      flare.uSee.value += (see - flare.uSee.value) * Math.min(1, 7 * dt);
      // Below these the shaders fold every corner away: skip the draws too.
      windMesh.visible = wind.uFast.value >= 0.01;
      glowMesh.visible = flare.uSee.value >= 0.01;

      const skim = speed > 5 && player.position.y < 3 ? 1 : 0;
      let alive = false;
      due += skim * dt * Math.min(90, speed * 4.5);
      for (let i = 0; i < DROPS; i++) {
        if (age[i] >= 1 && due >= 1) {
          // Ahead and to the side, so the player flies in between.
          due -= 1;
          const side = (next++ % 2 ? 1 : -1) * (1.3 + Math.random() * 1.4), k = 1 / Math.max(1, Math.hypot(v.x, v.z)), ahead = 4 + Math.random() * 7;
          drops.setXYZW(i, player.position.x + v.x * k * ahead - v.z * k * side, 0.05, player.position.z + v.z * k * ahead + v.x * k * side, 0);
          move.set([-v.z * k * side * 0.9 + v.x * 0.25, 2 + Math.random() * 2.6, v.x * k * side * 0.9 + v.z * 0.25], i * 3);
          age[i] = 0;
        }
        if (age[i] >= 1) continue;
        alive = true;
        age[i] += dt * 1.25;
        move[i * 3 + 1] -= 6 * dt;
        drops.setXYZW(i, drops.getX(i) + move[i * 3] * dt, Math.max(0.02, drops.getY(i) + move[i * 3 + 1] * dt), drops.getZ(i) + move[i * 3 + 2] * dt, Math.min(1, age[i]));
      }
      due = Math.min(due, 2);
      sprayMesh.visible = alive;
      if (alive) drops.needsUpdate = true;
    },
  };
}
