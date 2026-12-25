import * as THREE from 'three';
import { ATMO_GLSL, atmoUniforms } from './atmosphere';

/**
 * Cumulus clouds to fly through. Each card shows a heap modelled once from hundreds of little spheres:
 * the texture keeps the shape's normals, creases and thickness, so the real sun lights it from any side.
 */

/** Middle, half width, and how many heaps. Clear of the cliffs and of the way out to the sun. */
const CLOUDS: [number, number, number, number, number][] = [
  [-10, 50, 46, 11, 5], [19, 57, 12, 10, 4], [-50, 13, -74, 6, 4], [18, 60, -62, 13, 5], [-14, 56, -112, 13, 5],
  [16, 40, -122, 12, 5], [-34, 66, -150, 20, 6], [-88, 58, -190, 30, 6], [60, 72, -250, 34, 6], [-30, 84, -330, 46, 6],
  // The storm that hides the giant's head.
  [-182, 186, -138, 34, 6], [-200, 212, -152, 44, 6], [-250, 176, -196, 34, 5], [-152, 196, -166, 26, 4],
];
const TILES = 4, SIZE = 192;
let sheet: THREE.DataTexture | undefined;

/** Four heaps side by side. RG: normal, B: light left in the creases, A: cover. */
function heaps(): THREE.DataTexture {
  if (sheet) return sheet;
  let seed = 5;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const W = SIZE * TILES, px = new Uint8Array(W * SIZE * 4);
  for (let tile = 0; tile < TILES; tile++) {
    const n = SIZE * SIZE, front = new Float32Array(n).fill(-9), second = new Float32Array(n).fill(-9), back = new Float32Array(n).fill(9);
    const nx = new Float32Array(n), ny = new Float32Array(n);
    const ball = (x: number, y: number, z: number, r: number, k: number) => {
      const at = (v: number) => (v * 0.5 + 0.5) * SIZE;
      for (let j = Math.max(0, Math.floor(at(y - r))); j < Math.min(SIZE, at(y + r)); j++) for (let i = Math.max(0, Math.floor(at(x - r))); i < Math.min(SIZE, at(x + r)); i++) {
        const dx = ((i + 0.5) / SIZE) * 2 - 1 - x, dy = ((j + 0.5) / SIZE) * 2 - 1 - y, q = r * r - dx * dx - dy * dy;
        if (q <= 0) continue;
        const h = Math.sqrt(q), o = j * SIZE + i, f = z + h;
        back[o] = Math.min(back[o], z - h);
        if (f > front[o]) {
          second[o] = front[o];
          front[o] = f;
          // Small bumps bend the light a little, the big shape a lot.
          nx[o] = nx[o] * (1 - k) + (dx / r) * k;
          ny[o] = ny[o] * (1 - k) + (dy / r) * k;
        } else second[o] = Math.max(second[o], f);
      }
    };
    const big: number[][] = [];
    for (let i = 0; i < 11; i++) {
      const x = (rnd() * 2 - 1) * 0.55, top = 0.34 * (1 - (x / 0.75) ** 2), r = 0.2 + rnd() * 0.14;
      big.push([x, -0.2 + rnd() * (top + 0.12), (rnd() - 0.5) * 0.4, r]);
    }
    for (const [x, y, z, r] of big) ball(x, y, z, r, 1);
    for (const [scale, count, k] of [[0.45, 13, 0.55], [0.22, 34, 0.32], [0.11, 80, 0.2]]) for (const [x, y, z, r] of big) for (let i = 0; i < count; i++) {
      const a = rnd() * Math.PI * 2, c = rnd() * 1.6 - 0.6, s = Math.sqrt(Math.max(0, 1 - c * c));
      ball(x + Math.cos(a) * s * r * 0.94, y + Math.sin(a) * s * r * (Math.sin(a) < 0 ? 0.6 : 0.96), z + c * r * 0.9, r * scale * (0.6 + rnd() * 0.7), k);
    }
    let cover = new Float32Array(n), crease = new Float32Array(n);
    for (let o = 0; o < n; o++) if (front[o] > -8) {
      cover[o] = THREE.MathUtils.smoothstep(front[o] - back[o], 0.02, 0.6);
      crease[o] = 0.45 + 0.55 * THREE.MathUtils.smoothstep(front[o] - second[o], 0, 0.05);
    } else crease[o] = 1;
    // Soft like vapour: blur everything a little, the rim most.
    const blur = (from: Float32Array<ArrayBuffer>, r: number) => {
      let src = from;
      for (const step of [1, SIZE]) {
        const out = new Float32Array(n);
        for (let j = 0; j < SIZE; j++) for (let i = 0; i < SIZE; i++) {
          let sum = 0;
          const line = step === 1 ? i : j;
          for (let d = -r; d <= r; d++) sum += line + d < 0 || line + d >= SIZE ? 0 : src[j * SIZE + i + d * step];
          out[j * SIZE + i] = sum / (2 * r + 1);
        }
        src = out;
      }
      return src;
    };
    cover = blur(blur(cover, 5), 3); crease = blur(crease, 2);
    const bx = blur(blur(nx, 3), 2), by = blur(blur(ny, 3), 2);
    // Vapour, not balls: bend the picture with noise and let the noise eat into the rim.
    const grid = Float32Array.from({ length: 4096 }, rnd);
    const noise = (x: number, y: number) => {
      const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
      const at = (k: number, l: number) => grid[((l & 63) << 6) | (k & 63)];
      return (at(i, j) * (1 - a) + at(i + 1, j) * a) * (1 - b) + (at(i, j + 1) * (1 - a) + at(i + 1, j + 1) * a) * b;
    };
    const fbm = (x: number, y: number) => noise(x, y) * 0.5 + noise(x * 2.1 + 9, y * 2.1) * 0.28 + noise(x * 4.3, y * 4.3 + 5) * 0.15 + noise(x * 8.7, y * 8.7) * 0.07;
    for (let j = 0; j < SIZE; j++) for (let i = 0; i < SIZE; i++) {
      const p = (j * W + tile * SIZE + i) * 4, wx = (fbm(i / 15, j / 15) - 0.5) * 30, wy = (fbm(i / 15 + 31, j / 15 + 17) - 0.5) * 30;
      const o = Math.min(SIZE - 1, Math.max(0, Math.round(j + wy))) * SIZE + Math.min(SIZE - 1, Math.max(0, Math.round(i + wx)));
      const wisp = fbm(i / 11 + 50, j / 8 + 3), eaten = THREE.MathUtils.smoothstep(cover[o] * 1.5 - (1 - wisp) * 0.62, 0, 0.75);
      const rim = Math.min(1, Math.min(i, j, SIZE - 1 - i, SIZE - 1 - j) / 10);
      px[p] = (bx[o] * 0.5 + 0.5) * 255; px[p + 1] = (by[o] * 0.5 + 0.5) * 255; px[p + 2] = Math.min(1, crease[o]) * 255; px[p + 3] = eaten * rim * 255;
    }
  }
  sheet = new THREE.DataTexture(px, W, SIZE);
  sheet.magFilter = THREE.LinearFilter;
  sheet.minFilter = THREE.LinearMipmapLinearFilter;
  sheet.generateMipmaps = true;
  sheet.needsUpdate = true;
  return sheet;
}

export function createClouds(): { mesh: THREE.Mesh; update(camera: THREE.Camera, dt: number): void } {
  let seed = 23;
  const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const list: { p: number[]; q: number[]; d: number }[] = [];
  CLOUDS.forEach(([x, y, z, s, count], c) => {
    for (let k = 0; k < count; k++) {
      const side = count > 1 ? (k / (count - 1)) * 2 - 1 : 0, size = s * (0.78 - 0.3 * Math.abs(side)) * (0.85 + rnd() * 0.3);
      list.push({ p: [x + side * s * 0.8, y + (size - s * 0.6) * 0.35, z + (rnd() - 0.5) * s * 0.9, size], q: [Math.floor(rnd() * TILES), rnd() < 0.5 ? -1 : 1, c, 0.85 + rnd() * 0.3], d: 0 });
    }
  });
  const g = new THREE.InstancedBufferGeometry(), quad = new THREE.PlaneGeometry(2, 2);
  g.index = quad.index;
  g.setAttribute('position', quad.getAttribute('position'));
  const a = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 4), 4), b = new THREE.InstancedBufferAttribute(new Float32Array(list.length * 4), 4);
  g.setAttribute('a', a.setUsage(THREE.DynamicDrawUsage));
  g.setAttribute('b', b.setUsage(THREE.DynamicDrawUsage));
  g.instanceCount = list.length;
  const mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, forceSinglePass: true,
    uniforms: { ...atmoUniforms, uHeaps: { value: heaps() } },
    vertexShader: /* glsl */ `
      attribute vec4 a, b; uniform float uTime; varying vec2 vUv2; varying vec3 vSun, vUpL, vLit, vShade, vAir; varying float vFlip, vA, vBack, vFar;
      ${ATMO_GLSL}
      void main() {
        vec3 c = a.xyz; c.x += sin(uTime * 0.02 + b.z * 1.7) * 3.0; c.y += sin(uTime * 0.09 + b.z * 2.3) * 0.5;
        vec3 to = cameraPosition - c; float d = length(to); to /= max(d, 0.01);
        // Upright whatever way the player leans. Seen from above or below the card tips over with the eye.
        vec3 right = normalize(cross(vec3(0.0, 1.0, 0.0), to) + vec3(0.0001, 0.0, 0.0)), up = cross(to, right);
        vec3 w = c + (right * position.x * 1.3 * b.w + up * position.y) * a.w * 1.25;
        vUv2 = vec2((b.x + position.x * b.y * 0.5 + 0.5) / ${TILES}.0, position.y * 0.5 + 0.5);
        vFlip = b.y;
        vSun = vec3(dot(uSunDir, right), dot(uSunDir, up), dot(uSunDir, to));
        vUpL = vec3(0.0, up.y, to.y);
        vBack = pow(max(dot(-to, uSunDir), 0.0), 3.0);
        vFar = smoothstep(70.0, 420.0, d) * 0.72;
        vAir = atmoHazeG(-to, 0.85);
        vLit = mix(vec3(0.48, 0.45, 0.47), vec3(1.6, 0.82, 0.42), vBack);
        vShade = mix(vec3(0.105, 0.15, 0.235), vec3(0.24, 0.20, 0.235), sqrt(vBack));
        vA = smoothstep(0.12, 1.0, d / (a.w * 1.25));
        gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
      }`,
    fragmentShader: /* glsl */ `
      uniform sampler2D uHeaps; varying vec2 vUv2; varying vec3 vSun, vUpL, vLit, vShade, vAir; varying float vFlip, vA, vBack, vFar;
      void main() {
        vec4 t = texture2D(uHeaps, vUv2);
        float cover = t.a * vA;
        if (cover < 0.006) discard;
        vec2 xy = (t.rg * 2.0 - 1.0) * vec2(vFlip, 1.0);
        vec3 n = vec3(xy, sqrt(max(0.0, 1.0 - dot(xy, xy))));
        // Light goes round and into vapour, so it wraps; the sky fills in from above.
        float sun = clamp(dot(n, vSun) * 0.62 + 0.42, 0.0, 1.0), sky = dot(n, vUpL) * 0.5 + 0.5;
        sun *= sun * (0.4 + 0.6 * t.b);
        vec3 c = vShade * (0.4 + 0.85 * sky) * (0.6 + 0.4 * t.b) + vLit * sun;
        // With the sun behind, light comes through: most where it is thin, some everywhere.
        c += vec3(0.75, 0.38, 0.16) * sqrt(vBack) * (0.55 * smoothstep(0.35, 1.0, sky) + 0.42 * (1.0 - smoothstep(0.0, 1.0, t.a)));
        gl_FragColor = vec4(mix(c, vAir, vFar), cover * (1.0 - 0.12 * vBack));
      }`,
  }));
  mesh.name = 'clouds';
  mesh.frustumCulled = false;
  mesh.renderOrder = 12;
  let due = 0;
  return {
    mesh,
    update(camera, dt) {
      if ((due -= dt) > 0) return;
      due = 0.2;
      // Far ones first, or the near heaps vanish behind them.
      const e = camera.position;
      for (const c of list) c.d = (c.p[0] - e.x) ** 2 + (c.p[1] - e.y) ** 2 + (c.p[2] - e.z) ** 2;
      list.sort((l, r) => r.d - l.d);
      list.forEach((c, i) => { a.set(c.p, i * 4); b.set(c.q, i * 4); });
      a.needsUpdate = b.needsUpdate = true;
    },
  };
}
