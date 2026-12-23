import * as THREE from 'three';
import type { GameContext, RayHit } from '../core/types';
import { ATMO_GLSL, atmoUniforms } from './atmosphere';

/** What the weather and the speed do to the picture itself. The pipeline reads it. */
export const lens = { /** Water on the glass, 0..1. */ wet: 0, /** Smear at the edges from flying ahead, 0..1. */ rush: 0, /** Sideways smear, -1..1. */ slide: 0 };

const FALL = 14, SPLASHES = 170;

function dice(seed: number): () => number {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
function dataTexture(px: Uint8Array, w: number, h: number, wrap: boolean): THREE.DataTexture {
  const t = new THREE.DataTexture(px, w, h);
  t.magFilter = t.minFilter = THREE.LinearFilter;
  if (wrap) t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

/** Falling rain seen from three distances: R close and out of focus, G middle, B a fine far drizzle. A: how thick the shower is. */
function rainSheet(): THREE.DataTexture {
  const N = 512, rnd = dice(31), f = [0, 1, 2].map(() => new Float32Array(N * N));
  const thread = (to: Float32Array, wide: number, long: number, light: number) => {
    const x = rnd() * N, y = rnd() * N, reach = Math.ceil(wide * 2.2);
    for (let j = -long; j <= long; j++) for (let i = -reach; i <= reach; i++) {
      // Heavier at the lower end, thin at the tail.
      const v = j / long, along = (1 - v * v) * (0.65 - 0.35 * v), across = Math.exp(-(((i - (x % 1)) / wide) ** 2));
      to[((Math.floor(y + j) + N) % N) * N + ((Math.floor(x) + i + N) % N)] += along * across * light;
    }
  };
  for (let i = 0; i < 46; i++) thread(f[0], 2.6 + rnd() * 3, 40 + rnd() * 50 | 0, 0.16 + rnd() * 0.3);
  for (let i = 0; i < 620; i++) thread(f[1], 0.65 + rnd() * 0.5, 12 + rnd() * 26 | 0, 0.12 + 0.75 * rnd() ** 3);
  for (let i = 0; i < 3600; i++) thread(f[2], 0.6, 5 + rnd() * 12 | 0, 0.08 + 0.5 * rnd() ** 3);
  const px = new Uint8Array(N * N * 4), T = Math.PI * 2 / N;
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const o = j * N + i, x = i * T, y = j * T;
    for (let k = 0; k < 3; k++) px[o * 4 + k] = Math.min(1, f[k][o]) * 255;
    px[o * 4 + 3] = (0.5 + 0.2 * Math.sin(x * 3 + 1.3 * Math.sin(y)) + 0.17 * Math.sin(x * 7 + y + 2) + 0.12 * Math.sin(x * 13 - y * 2 + 4)) * 255;
  }
  return dataTexture(px, N, N, true);
}

/** Water that has landed on the glass, the whole picture at once. RG: slope, B: which patch, A: how much water. */
export function glassWater(): THREE.DataTexture {
  const W = 1024, H = 512, rnd = dice(9), h = new Float32Array(W * H), id = new Float32Array(W * H);
  const blob = (x: number, y: number, r: number, sx: number, sy: number, tag: number) => {
    const R = Math.ceil(r * 1.6 * Math.max(sx, sy));
    for (let j = Math.max(0, y - R | 0); j < Math.min(H, y + R); j++) for (let i = Math.max(0, x - R | 0); i < Math.min(W, x + R); i++) {
      const d = Math.hypot((i - x) / sx, (j - y) / sy) / r, o = j * W + i;
      if (d > 1.6) continue;
      // Low flat water: a dome with a soft foot, and touching blobs run into one.
      const v = (d < 1 ? Math.sqrt(1 - d * d * 0.86) : 0.374 * Math.max(0, 1 - (d - 1) * 3.2)) * Math.min(1, r / 9);
      h[o] = h[o] + v - h[o] * v * 0.9;
      id[o] = tag;
    }
  };
  for (let i = 0; i < 170; i++) {
    const x = rnd() * W, y = rnd() * H, out = Math.hypot((x / W - 0.5) * 2, (y / H - 0.5) * 1.3);
    // The middle stays nearly dry, for the eye.
    if (rnd() > out * out * 1.1 - 0.12) continue;
    const r = 6 + 19 * rnd() ** 3, tag = rnd(), parts = 1 + (rnd() * 4 | 0);
    for (let k = 0; k < parts; k++) blob(x + (k ? (rnd() - 0.5) * r * 1.7 : 0), y + (k ? (rnd() - 0.2) * r * 2.4 : 0), r * (k ? 0.35 + rnd() * 0.5 : 1), 0.75 + rnd() * 0.4, 0.85 + rnd() * 0.6, tag);
  }
  // The eye looks past the glass, so the water has no edges, only soft slopes.
  const R = 5;
  for (let n = 0; n < 2; n++) for (const step of [1, W]) {
    const src = h.slice();
    for (let o = step * R; o < h.length - step * R; o++) {
      let sum = 0;
      for (let k = -R; k <= R; k++) sum += src[o + step * k];
      h[o] = sum / (2 * R + 1);
    }
  }
  // Each patch owns the ground round it, so its soft foot fades with it.
  for (let n = 0; n < 14; n++) {
    const src = id.slice();
    for (let o = W; o < id.length - W; o++) if (!src[o]) id[o] = src[o - 1] || src[o + 1] || src[o - W] || src[o + W];
  }
  const px = new Uint8Array(W * H * 4).fill(128);
  for (let o = 0; o < W * H; o++) px[o * 4 + 3] = 0;
  for (let j = 2; j < H - 2; j++) for (let i = 2; i < W - 2; i++) {
    const o = j * W + i, c = (v: number) => Math.round((Math.max(-1, Math.min(1, v * 2.6)) * 0.5 + 0.5) * 254);
    px[o * 4] = c(h[o + 2] - h[o - 2]); px[o * 4 + 1] = c(h[o + 2 * W] - h[o - 2 * W]); px[o * 4 + 2] = id[o] * 255; px[o * 4 + 3] = Math.min(1, h[o] * 1.5) * 255;
  }
  return dataTexture(px, W, H, false);
}

/** A soft shower in low sun: drizzle at every depth, a veil that drifts over the canyon, and rings on the sea. */
export function createShower(): { group: THREE.Group; update(ctx: GameContext, dt: number): void } {
  const group = new THREE.Group();
  const uniforms = { ...atmoUniforms, uSheet: { value: rainSheet() }, uAxis: { value: new THREE.Vector3(0, -1, 0) }, uRun: { value: new THREE.Vector3() }, uStretch: { value: 1 }, uOpen: { value: 1 }, uFine: { value: 1 } };
  // A coarse net over the picture: the light of the air is worked out at its corners, not at every pixel.
  const tri = new THREE.PlaneGeometry(2, 2, 20, 10);
  const sheet = new THREE.Mesh(tri, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, depthTest: false, fog: false, uniforms,
    blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
    vertexShader: /* glsl */ `
      varying vec3 vDir, vLight;
      ${ATMO_GLSL}
      void main() {
        vec3 v = vec3(position.x / projectionMatrix[0][0], position.y / projectionMatrix[1][1], -1.0);
        vDir = v * mat3(viewMatrix);
        vec3 dir = normalize(vDir);
        float to = max(dot(dir, uSunDir), 0.0); to *= to; to *= to;
        // Drops show the sky they stand against: grey, a little warm on the sunny side.
        vLight = atmoHazeG(dir, 0.6) * (0.72 + 0.6 * to) + vec3(0.06, 0.07, 0.08);
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vDir, vLight; uniform sampler2D uSheet; uniform vec3 uAxis, uRun; uniform float uStretch, uOpen, uFine, uTime;
      void main() {
        // Round the line the drops travel along, as the eye sees it. Flying fast tips that line forward.
        vec3 dir = normalize(vDir), side = normalize(cross(uAxis, vec3(0.31, 0.02, 0.95))), up = cross(side, uAxis);
        float along = dot(dir, uAxis), a = atan(dot(dir, up), dot(dir, side)) / 6.2831853, out1 = sqrt(max(1.0 - along * along, 0.0001)), v = -along / out1;
        float pole = smoothstep(0.12, 0.5, out1);
        float veil = texture2D(uSheet, vec2(a * 2.0 + uTime * 0.004, 0.2 + uTime * 0.006)).a;
        // Every depth has its own speed across the eye.
        float near = texture2D(uSheet, vec2(a * 3.0, (v * 1.3) / (3.4 * uStretch) + uRun.x)).r;
        float mid = texture2D(uSheet, vec2(a * 6.0 + 0.37, (v * 4.2) / (6.5 * uStretch) + uRun.y)).g;
        float far = uFine > 0.5 ? texture2D(uSheet, vec2(a * 9.0 + 0.71, (v * 11.0) / (10.0 * uStretch) + uRun.z)).b : 0.0;
        float rain = (near * 0.7 + mid * 0.95 + far * 0.85) * pole * (0.55 + 0.9 * veil) * uOpen;
        float fog = (0.07 + 0.2 * veil) * smoothstep(-0.7, 0.05, dir.y) * smoothstep(0.75, 0.2, dir.y) * mix(0.4, 1.0, uOpen);
        float cover = 1.0 - (1.0 - fog) * (1.0 - rain * 0.55);
        gl_FragColor = vec4(vLight * (fog * 0.9 + rain), cover);
      }`,
  }));
  sheet.name = 'rain'; sheet.frustumCulled = false; sheet.renderOrder = 14;

  const g = new THREE.InstancedBufferGeometry(), quad = new THREE.PlaneGeometry(2, 2);
  g.index = quad.index;
  g.setAttribute('position', quad.getAttribute('position'));
  g.setAttribute('a', new THREE.InstancedBufferAttribute(Float32Array.from({ length: SPLASHES * 4 }, dice(77)), 4));
  g.instanceCount = SPLASHES;
  const rings = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms,
    vertexShader: /* glsl */ `
      attribute vec4 a; varying vec2 vP; varying vec3 vC; varying float vT; uniform float uTime;
      ${ATMO_GLSL}
      void main() {
        float t = uTime * (1.3 + a.w * 0.8) + a.y * 9.0, n = floor(t); vT = t - n;
        vec2 at = fract(a.xz + vec2(n * 0.618, n * 0.382)) * 26.0, c = mod(at - cameraPosition.xz, 26.0) - 13.0;
        float d = length(c);
        vC = atmoHazeG(vec3(c.x / max(d, 0.1), 0.1, c.y / max(d, 0.1)), 0.6) * 0.3 * smoothstep(13.0, 7.0, d) * smoothstep(16.0, 5.0, cameraPosition.y);
        vP = position.xy;
        gl_Position = projectionMatrix * viewMatrix * vec4(vec3(cameraPosition.x + c.x, 0.13, cameraPosition.z + c.y) + vec3(position.x, 0.0, position.y) * (0.12 + 0.3 * a.w) * (0.25 + 0.75 * vT), 1.0);
      }`,
    fragmentShader: /* glsl */ `
      varying vec2 vP; varying vec3 vC; varying float vT;
      void main() { float r = length(vP), ring = smoothstep(0.45, 0.8, r) * smoothstep(1.0, 0.8, r); gl_FragColor = vec4(vC * ring * (1.0 - vT) * (1.0 - vT), 1.0); }`,
  }));
  rings.name = 'rain-rings'; rings.frustumCulled = false; rings.renderOrder = 13;
  group.add(sheet, rings);

  const up = new THREE.Vector3(0.05, 1, 0.03).normalize(), ahead = new THREE.Vector3(), right = new THREE.Vector3(), last = new THREE.Vector3(0, 0, -1), past = new THREE.Vector3(1.6, -FALL, -1), want = new THREE.Vector3();
  const hit = { point: new THREE.Vector3(), normal: new THREE.Vector3(), distance: 0, surface: 'rock' } as unknown as RayHit;
  const run = uniforms.uRun.value;
  let look = 0, open = 1;
  return {
    group,
    update(ctx, dt) {
      const player = ctx.player, camera = ctx.camera;
      if (!player || dt <= 0) return;
      const ease = (from: number, to: number, rate: number) => from + (to - from) * Math.min(1, rate * dt);
      const v = player.velocity;
      uniforms.uFine.value = ctx.quality?.tier === 'low' ? 0 : 1;
      // Softened, or every small turn of the stick would swing the whole sky of rain.
      past.lerp(want.set(4.6 - v.x * 0.75, -FALL - v.y * 0.75, 2.4 - v.z * 0.75), Math.min(1, 3 * dt));
      const pace = past.length(), stretch = Math.max(1, pace / FALL);
      uniforms.uAxis.value.copy(past).divideScalar(pace);
      uniforms.uStretch.value = stretch;
      const go = (pace / stretch) * dt;
      run.set((run.x + go / 3.4) % 1, (run.y + go / 6.5) % 1, (run.z + go / 10) % 1);
      if ((look += dt) > 0.15) {
        look = 0;
        open = ctx.collision.raycast(camera.position, up, 30, hit) ? 0 : 1;
      }
      uniforms.uOpen.value = ease(uniforms.uOpen.value, open, 5);
      rings.visible = camera.position.y < 16;

      camera.getWorldDirection(ahead);
      right.set(-ahead.z, 0, ahead.x).normalize();
      const turn = Math.asin(THREE.MathUtils.clamp(last.x * ahead.z - last.z * ahead.x, -1, 1)) / Math.max(dt, 0.004);
      last.copy(ahead);
      const flying = ctx.state.phase === 'playing' && player.flying, speed = flying ? v.length() : 0;
      lens.wet = ease(lens.wet, open * (flying ? 0.4 : 0.25), open ? 0.8 : 0.5);
      lens.rush = ease(lens.rush, THREE.MathUtils.smoothstep(speed, 7, 26), 4);
      lens.slide = ease(lens.slide, flying ? THREE.MathUtils.clamp(v.dot(right) / 24 + turn * 0.16, -1, 1) : 0, 7);
    },
  };
}
