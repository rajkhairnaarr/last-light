import * as THREE from 'three';
import { SWAY_GLSL } from './swayGlsl';
import { SKY_GLSL, addSheen, bindAtmosphere, flatTexture, litMaterial } from './atmosphere';

/** Tileable value noise on a `period` lattice. */
function lattice(seed: number, period: number) {
  const hash = (x: number, y: number) => {
    let h = (((x % period) + period) % period) * 374761393 + (((y % period) + period) % period) * 668265263 + seed * 69069;
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  };
  return (x: number, y: number) => {
    const xi = Math.floor(x), yi = Math.floor(y);
    let fx = x - xi, fy = y - yi;
    fx = fx * fx * (3 - 2 * fx); fy = fy * fy * (3 - 2 * fy);
    const a = hash(xi, yi), b = hash(xi + 1, yi), c = hash(xi, yi + 1), d = hash(xi + 1, yi + 1);
    return a + (b - a) * fx + (c - a) * fy + (a - b - c + d) * fx * fy;
  };
}

/** Height field to an RGBA texture: RG slopes, B height, A soft cloud noise. */
function bake(size: number, height: (u: number, v: number) => number, slope: number): THREE.DataTexture {
  const h = new Float32Array(size * size);
  const n = [lattice(91, 4), lattice(92, 8), lattice(93, 16), lattice(94, 32)];
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) h[y * size + x] = height(x / size, y / size);
  const data = new Uint8Array(size * size * 4);
  const at = (x: number, y: number) => h[((y + size) % size) * size + ((x + size) % size)];
  const byte = (v: number) => Math.max(0, Math.min(255, Math.round(v * 255)));
  for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
    const i = (y * size + x) * 4, u = x / size, v = y / size;
    data[i] = byte(0.5 + (at(x + 1, y) - at(x - 1, y)) * slope);
    data[i + 1] = byte(0.5 + (at(x, y + 1) - at(x, y - 1)) * slope);
    data[i + 2] = byte(at(x, y));
    data[i + 3] = byte(n[0](u * 4, v * 4) * 0.5 + n[1](u * 8, v * 8) * 0.27 + n[2](u * 16, v * 16) * 0.15 + n[3](u * 32, v * 32) * 0.08);
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = 1;
  t.needsUpdate = true;
  return t;
}

const ridge = (n: number) => 1 - Math.abs(2 * n - 1);
let rock: THREE.DataTexture | null = null;
let water: THREE.DataTexture | null = null;

/** Streaky noise used by mist, falls and spray; its alpha is soft cloud. */
export function rockRelief(): THREE.DataTexture {
  if (rock) return rock;
  const w = lattice(7, 3), a = lattice(1, 7), b = lattice(2, 17), c = lattice(3, 41), d = lattice(4, 64);
  rock = bake(256, (u, v) => {
    const wu = u + (w(u * 3, v * 3) - 0.5) * 0.22;
    return ridge(a(wu * 7, v * 7 * 0 + v * 7)) ** 2 * 0.46 + ridge(b(wu * 17, v * 17)) * 0.27 + ridge(c(wu * 41, v * 41)) * 0.17 + d(u * 64, v * 64) * 0.1;
  }, 3.2);
  return rock;
}
/** Choppy water: sharp crests, round troughs. */
export function waterRelief(): THREE.DataTexture {
  if (water) return water;
  const w = lattice(17, 4), a = lattice(11, 6), b = lattice(12, 13), c = lattice(13, 29);
  water = bake(256, (u, v) => {
    const k = (w(u * 4, v * 4) - 0.5) * 0.16;
    return ridge(a((u + k) * 6, (v + k) * 6)) * 0.55 + ridge(b((u - k) * 13, (v + k) * 13)) * 0.3 + ridge(c(u * 29, v * 29)) * 0.15;
  }, 2.6);
  return water;
}

/** The deck lamps as long soft smears on wet boards. */
const GLEAM = /* glsl */ `
vec3 lampGleam(vec3 p, vec3 r) {
  float s = 0.0;
  for (int i = 0; i < 3; i++) {
    vec3 d = uLamp[i].xyz - p;
    float far = dot(d, d), flat2 = dot(d.xz, d.xz);
    vec2 a = normalize(r.xz + vec2(1e-5)), b = d.xz * inversesqrt(flat2 + 0.01);
    float up = r.y - d.y * inversesqrt(far + 0.01);
    s += uLamp[i].w * exp(-(1.0 - dot(a, b)) * 90.0 - up * up * 9.0) * max(1.0 - far * 0.0016, 0.0) / (3.0 + sqrt(far));
  }
  return vec3(1.0, 0.52, 0.21) * s;
}`;

/** Tangent frame from any uv that is in metres. Leaves T, B scaled so slopes add straight onto the normal. */
const FRAME = /* glsl */ `
  vec3 px = dFdx(vViewPosition), py = dFdy(vViewPosition);
  vec2 ux = dFdx(vMetres), uy = dFdy(vMetres);
  vec3 pu = cross(py, normal), pv = cross(normal, px);
  vec3 T = pu * ux.x + pv * uy.x, B = pu * ux.y + pv * uy.y;
  float inv = inversesqrt(max(dot(T, T), dot(B, B)) + 1e-12);
  T *= inv; B *= inv;`;

/**
 * Rock: Phong with one packed photo texture (RG normal, B occlusion, A tone) read at two unrelated scales, so it does not visibly tile.
 * Everything is projected from the world's sides, never from UVs: buttresses fold the walls so sharply that UVs smear on them. `tex` comes from the asset store; without it the rock is plain.
 */
export function createRockMaterial(kind: 'cliff' | 'stone' | 'arch', tex: THREE.Texture | null, lite = false): THREE.Material {
  const cliff = kind !== 'stone', wall = kind === 'cliff';
  const m = litMaterial(lite, true, { specular: 0x1c1c1c, shininess: 24 });
  const map = { value: tex ?? flatTexture(128, 128, 230, 110) };
  m.onBeforeCompile = (s) => {
    bindAtmosphere(s);
    s.uniforms.uRock = map;
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uRock; float rockWet;')
      .replace('#include <normal_fragment_maps>', /* glsl */ `
        {
          vec4 r1, r2; vec3 push;
          // The wall behind the dock is a backdrop: broader, softer, in shade.
          float calm = ${kind === 'cliff' ? 'smoothstep(-36.0, -14.0, vFogWorld.z) * step(30.0, vFogWorld.x)' : '0.0'};
          vec3 gN = inverseTransformDirection(normal, viewMatrix), aN = pow(abs(gN), vec3(5.0));
          aN /= aN.x + aN.y + aN.z;
          vec3 wp = vFogWorld * ${wall ? '0.052' : cliff ? '0.115' : '0.23'};
          ${wall ? `
          // Blends the two sides this patch faces most, so buttresses, ledges and undersides all keep their grain.
          // The gradients are handed in, or the switch between sides would show as a line.
          wp.y *= 0.88;
          vec3 dx = dFdx(wp), dy = dFdy(wp);
          int one = aN.y > max(aN.x, aN.z) ? 1 : aN.x > aN.z ? 0 : 2;
          int two = one == 0 ? (aN.y > aN.z ? 1 : 2) : one == 1 ? (aN.x > aN.z ? 0 : 2) : (aN.x > aN.y ? 0 : 1);
          float share = aN[one] / (aN[one] + aN[two]);
          #define SIDE(k, v) (k == 0 ? v.zy : k == 1 ? v.xz : v.xy)
          #define BEND(k, t) (k == 0 ? vec3(0.0, t.y - 0.5, t.x - 0.5) : k == 1 ? vec3(t.x - 0.5, 0.0, 0.5 - t.y) : vec3(t.xy - 0.5, 0.0))
          vec4 s1 = textureGrad(uRock, SIDE(one, wp) + float(one) * 0.315, SIDE(one, dx), SIDE(one, dy));
          vec4 s2 = textureGrad(uRock, SIDE(two, wp) + float(two) * 0.315, SIDE(two, dx), SIDE(two, dy));
          r1 = mix(s2, s1, share);
          r2 = textureGrad(uRock, SIDE(one, wp) * 4.1 + float(one) * 0.4, SIDE(one, dx) * 4.1, SIDE(one, dy) * 4.1);
          vec3 bend = BEND(two, s2) * (1.0 - share) + BEND(one, s1) * share + BEND(one, r2) * 0.6;
          ` : lite ? `
          // One projection, the side this patch faces most.
          bool isY = aN.y > max(aN.x, aN.z), isX = aN.x > aN.z;
          vec2 q = isY ? wp.xz : isX ? wp.zy : wp.xy;
          r1 = texture2D(uRock, q + (isY ? 0.31 : isX ? 0.0 : 0.63)); r2 = texture2D(uRock, q * 3.7);
          vec2 b2 = (r1.xy - 0.5) + (r2.xy - 0.5) * 0.7;
          vec3 bend = isY ? vec3(b2.x, 0.0, -b2.y) : isX ? vec3(0.0, b2.y, b2.x) : vec3(b2, 0.0);
          ` : `
          vec4 sx = texture2D(uRock, wp.zy), sy = texture2D(uRock, wp.xz + 0.31), sz = texture2D(uRock, wp.xy + 0.63);
          r1 = sx * aN.x + sy * aN.y + sz * aN.z;
          r2 = texture2D(uRock, (aN.y > 0.5 ? wp.xz : aN.x > aN.z ? wp.zy : wp.xy) * 3.7);
          vec3 bend = vec3(0.0, sx.y - 0.5, sx.x - 0.5) * aN.x + vec3(sy.x - 0.5, 0.0, 0.5 - sy.y) * aN.y + vec3(sz.xy - 0.5, 0.0) * aN.z;
          bend += (aN.y > 0.5 ? vec3(r2.x - 0.5, 0.0, 0.5 - r2.y) : aN.x > aN.z ? vec3(0.0, r2.y - 0.5, r2.x - 0.5) : vec3(r2.xy - 0.5, 0.0)) * 0.7;
          `}
          push = (viewMatrix * vec4(bend * ${cliff ? '2.2' : '2.7'}, 0.0)).xyz;
          normal = normalize(normal + push * (1.0 - 0.5 * calm));
          float up = inverseTransformDirection(normal, viewMatrix).y;
          float tone = (0.35 + ${cliff ? '2.1' : '1.9'} * r1.a) * (0.45 + 1.55 * r2.a) * (0.16 + 0.84 * r1.b * r1.b * r2.b);
          tone = mix(tone, 0.78, 0.45 * calm);
          // Pale stone: marble under the weather, not black crag.
          float turf = smoothstep(0.03, 0.09, diffuseColor.g - diffuseColor.b);
          diffuseColor.rgb = mix(mix(diffuseColor.rgb, vec3(0.60, 0.58, 0.59), 0.30), diffuseColor.rgb * vec3(0.75, 1.75, 0.95), turf) * mix(tone, 0.95, 0.2);
          // Moss and pale lichen settle where rain does, above the splash.
          float high = smoothstep(2.5, 8.0, vFogWorld.y);
          float moss = smoothstep(0.30, 0.75, up + (r1.a - 0.4) * 0.7) * ${cliff ? 'high' : '0.12 * smoothstep(1.6, 3.0, vFogWorld.y)'};
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.085, 0.260, 0.095) * (0.5 + tone * 0.7), moss * 0.75);
          // Wet and darker at the waterline.
          rockWet = smoothstep(2.4, 0.5, vFogWorld.y + (r1.a - 0.4) * 2.0);
          diffuseColor.rgb *= 1.0 - 0.45 * rockWet;
        }`);
    // Cliffs stand too far off to shine: on the lite path they are pure stone and haze.
    if (!lite || !wall) s.fragmentShader = addSheen(s.fragmentShader, '0.05 + 0.55 * rockWet', '0.10', wall ? '0.0' : '0.55');
  };
  m.customProgramCacheKey = () => 'rock-' + kind;
  return m;
}

/**
 * The giant: smooth pale marble that keeps its own glimmer in the storm, gilding. Far cheaper than the cliffs.
 * `skin` is the picture from giant-skin.webp, for corners that have a uv: x and y of the direction in the god's own frame (turned by `yaw`), then open sky, gold light and rain at half the size.
 */
export function createMarbleMaterial(tex: THREE.Texture | null, skin: THREE.Texture, yaw: number, lite = false): THREE.Material {
  const m = litMaterial(lite, true, { specular: 0x30303a, shininess: 30 }), map = { value: tex ?? flatTexture(128, 128, 230, 110) };
  const c = Math.cos(yaw), k = Math.sin(yaw), own = { value: skin }, turn = { value: new THREE.Matrix3(c, 0, k, 0, 1, 0, -k, 0, c) };
  // The cold light from the break in the storm: high, from the side of the broken temple, so the face is carved by it.
  const key = { value: new THREE.Vector3(k * 0.52 - c * 0.76, 0.40, c * 0.52 + k * 0.76).normalize() };
  m.onBeforeCompile = (s) => {
    bindAtmosphere(s);
    Object.assign(s.uniforms, { uRock: map, uSkin: own, uTurn: turn, uKey: key });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec2 vSkin;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvSkin = uv;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nuniform sampler2D uRock, uSkin; uniform mat3 uTurn; uniform vec3 uKey; varying vec2 vSkin; float skinOn = 0.0; vec3 skin = vec3(1.0, 0.0, 0.0);')
      .replace('#include <normal_fragment_maps>', /* glsl */ `
        {
          vec2 at = vSkin * vec2(0.4, 1.0), carved = vec2(texture2D(uSkin, at, -0.7).r, texture2D(uSkin, at + vec2(0.4, 0.0), -0.7).r);
          vec3 sky3 = texture2D(uSkin, at * 0.5 + vec2(0.8, 0.0)).rgb;
          if (vSkin.x > 0.0001 && carved.x + carved.y > 0.01) {
            skinOn = 1.0; skin = sky3; carved = carved * 2.0 - 1.0;
            float deep = sqrt(max(1.0 - dot(carved, carved), 0.0)) * (dot(inverseTransformDirection(normal, viewMatrix), uTurn[2]) < 0.0 ? -1.0 : 1.0);
            normal = normalize((viewMatrix * vec4(uTurn * vec3(carved, deep), 0.0)).xyz);
          }
          vec3 gN = abs(inverseTransformDirection(normal, viewMatrix)), wp = vFogWorld * 0.06;
          vec2 q = gN.y > max(gN.x, gN.z) ? wp.xz : gN.x > gN.z ? wp.zy : wp.xy;
          vec4 r1 = texture2D(uRock, q), r2 = texture2D(uRock, q * 3.3 + 0.4);
          float gilt = smoothstep(2.0, 5.0, diffuseColor.r / max(diffuseColor.b, 0.01)), up = inverseTransformDirection(normal, viewMatrix).y;
          // Rain has run down it for ages: dark streaks under every ledge, clean stone where it is washed. On the carved god the runs are its own.
          float run = texture2D(uRock, vec2((vFogWorld.x + vFogWorld.z) * 0.045, vFogWorld.y * 0.006)).a;
          diffuseColor.rgb *= mix((0.62 + 0.75 * r1.a) * (0.45 + 0.55 * r1.b * r2.b), 0.9, 0.7 * gilt) * mix(1.0, 0.50 + 0.9 * run, (1.0 - gilt) * (1.0 - 0.55 * skinOn));
          diffuseColor.rgb *= mix(1.0, 1.25, skinOn) * (1.0 - 0.62 * skin.b);
          // Cracks: thin dark lines that wander across the whole figure.
          vec2 cq = (gN.y > max(gN.x, gN.z) ? vFogWorld.xz : gN.x > gN.z ? vFogWorld.zy : vFogWorld.xy) * 0.011;
          float split = abs(texture2D(uRock, cq).a - 0.44 + (r1.a - 0.4) * 0.03);
          diffuseColor.rgb *= 1.0 - 0.55 * smoothstep(0.010, 0.002, split) * (1.0 - gilt) * (1.0 - skinOn * smoothstep(120.0, 135.0, vFogWorld.y));
          // Moss only where rain lies, and the dark wet foot in the sea.
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.10, 0.28, 0.13), 0.5 * smoothstep(0.72, 0.98, up + (r1.a - 0.4) * 0.5) * (1.0 - gilt) * (1.0 - 0.8 * skinOn));
          diffuseColor.rgb *= 1.0 - 0.6 * smoothstep(5.0, 0.5, vFogWorld.y + (r1.a - 0.4) * 4.0);
          diffuseColor.rgb *= mix(1.0, 0.10 + 0.90 * skin.r, skinOn);
          normal = normalize(normal + (viewMatrix * vec4(vec3(r2.x - 0.5, r2.y - 0.5, 0.5 - r2.x) * mix(0.9, 0.5, skinOn) * (1.0 - 0.8 * gilt), 0.0)).xyz);
        }`)
      .replace('#include <opaque_fragment>', `
        float around = 1.0 - max(dot(normal, normalize(vViewPosition)), 0.0);
        vec3 gW = inverseTransformDirection(normal, viewMatrix);
        // The low sun behind it runs along its edges and glows through; the sea lights it from below.
        float sun = max(mix(dot(gW, uSunDir) * 0.75 + 0.25, dot(gW, uSunDir), skinOn), 0.0);
        float open3 = mix(1.0, smoothstep(0.55, 0.95, skin.r), skinOn), face3 = skinOn * smoothstep(118.0, 150.0, vFogWorld.y);
        outgoingLight *= mix(1.0, mix(0.10, 0.34, open3), skinOn);
        outgoingLight += diffuseColor.rgb * (vec3(0.085, 0.09, 0.105) * mix(1.0, 0.35, skinOn) + mix(vec3(0.04, 0.17, 0.19), vec3(0.07, 0.12, 0.20), skinOn) * max(-gW.y * 0.6 + 0.2, 0.0) + uGlowCol * vec3(1.0, 0.80, 0.62) * sun * sun * open3 * (0.5 + 5.0 * around * around));
        float cold = max(dot(gW, uKey), 0.0);
        outgoingLight *= 1.0 - 0.7 * skin.g * skinOn;
        outgoingLight += skinOn * (1.0 - 0.8 * skin.g) * diffuseColor.rgb * vec3(0.58, 0.72, 1.00) * mix(0.42, 1.75, face3) * cold * (0.25 + 0.75 * skin.r);
        // Something still burns, very deep in the crack under the shut eye.
        outgoingLight += vec3(1.0, 0.42, 0.05) * 1.3 * skin.g * skin.g * skin.g * skinOn;
        // A thin edge of last sun on the side turned to it, so the head stands off the storm from far away.
        outgoingLight += skinOn * smoothstep(0.72, 0.96, skin.r) * diffuseColor.rgb * uGlowCol * 2.2 * around * around * around * smoothstep(-0.25, 0.55, dot(gW, uSunDir));
        // The shaft of light that falls into the open hand (SHAFT in apocalypse.ts).
        vec2 off = vFogWorld.xz - mix(vec2(-19.0, -124.0), vec2(-44.0, -160.0), (vFogWorld.y - 8.0) / 197.0);
        outgoingLight += diffuseColor.rgb * vec3(1.0, 0.47, 0.11) * 1.5 * exp(-dot(off, off) / 260.0) * (0.12 + pow(clamp(gW.y * 0.55 + gW.z * 0.2 + gW.x * 0.25 + 0.42, 0.0, 1.2), 2.0)) * smoothstep(2.0, 40.0, vFogWorld.y);
        float metal = smoothstep(2.0, 5.0, vColor.r / max(vColor.b, 0.01));
        // Gold keeps no blue of the storm. It mirrors: bright where a bevel looks to the lit horizon or the break in the cloud, deep elsewhere.
        vec3 rW = reflect(normalize(vFogWorld - cameraPosition), gW);
        outgoingLight = mix(outgoingLight, outgoingLight * vec3(0.55, 0.32, 0.10), metal);
        outgoingLight += metal * vec3(1.0, 0.54, 0.10) * vColor.r * vColor.r * (0.16 + 0.30 * smoothstep(-1.0, 0.2, rW.y) + 1.6 * pow(max(dot(gW, normalize(uSunDir + vec3(0.0, 0.9, 0.0))), 0.0), 3.0) + 1.6 * around * around + 0.6 * exp(-14.0 * (rW.y - 0.12) * (rW.y - 0.12)) + 1.2 * pow(max(dot(rW, uKey), 0.0), 9.0));
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'marble';
  return m;
}

/**
 * Painted steel and weathered timber. Geometry carries `aFace`: position on the face in metres and the face's half size.
 * From that come rounded, worn edges, plate seams and puddles, with no extra triangles.
 */
export function createSolidMaterial(kind: 'steel' | 'wood' | 'sway', tex: THREE.Texture | null, lite = false): THREE.Material {
  const wood = kind === 'wood', sway = kind === 'sway';
  const m = litMaterial(lite, sway, { specular: wood ? 0x141414 : 0x2c2c2c, shininess: wood ? 18 : 34 });
  const map = { value: tex ?? flatTexture(128, 128, 235, 110) };
  m.onBeforeCompile = (s) => {
    bindAtmosphere(s);
    s.uniforms.uSurf = map;
    s.uniforms.uNoise = { value: rockRelief() };
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec4 aFace; varying vec2 vMetres; varying vec2 vHalf;' + (sway ? `\nattribute vec4 aSway; uniform float uTime;\n${SWAY_GLSL}` : ''))
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvMetres = aFace.xy; vHalf = aFace.zw;' + (sway ? '\ntransformed += swayBy( aSway, uTime );' : ''));
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', `#include <common>\nvarying vec2 vMetres; varying vec2 vHalf; uniform sampler2D uSurf, uNoise; uniform float uTime; float solidWet, solidDamp, solidDeck; vec3 solidUp;`)
      .replace('#include <fog_pars_fragment>', `#include <fog_pars_fragment>\n#ifdef USE_FOG\n${SKY_GLSL}\n${GLEAM}\n#endif`)
      .replace('#include <normal_fragment_maps>', /* glsl */ `
        {
          ${FRAME}
          ${lite && !sway ? 'atmoAir = atmoHazeG(normalize(vFogWorld - cameraPosition), 1.0); // haze toward this pixel: mirrored in wet boards and mixed in as fog' : ''}
          vec3 flatN = inverseTransformDirection(normal, viewMatrix);
          vec2 shift = fract(vHalf * vec2(7.31, 3.17));
          vec4 tx = texture2D(uSurf, vMetres * ${wood ? '0.46' : '0.36'} + shift);
          vec2 sl = (tx.xy - 0.5) * ${wood ? '1.5' : '0.8'};
          // Edges: rounded over about 2 cm, rubbed pale. Never thinner than a pixel.
          vec2 fw = max(fwidth(vMetres), vec2(1e-4));
          vec2 gap = vHalf - abs(vMetres);
          vec2 roundW = max(vec2(${wood ? '0.018' : '0.022'}), fw * 1.2);
          vec2 e = smoothstep(roundW, vec2(0.0), gap) * smoothstep(vec2(0.0), roundW * 1.5, vHalf);
          sl += e * sign(vMetres) * 0.9;
          float edge = max(e.x, e.y);
          float rub = smoothstep(0.10, 0.0, min(gap.x, gap.y)) * smoothstep(0.30, 0.55, tx.a);
          vec3 base = diffuseColor.rgb;
          ${wood ? `
          diffuseColor.rgb *= (0.25 + 5.2 * tx.a) * (0.3 + 0.7 * tx.b);
          diffuseColor.rgb = mix(diffuseColor.rgb, base * 2.0, 0.35 * edge + 0.2 * rub);
          ` : `
          // Plate seams on anything big enough to be made of plates.
          vec2 cell = abs(fract(vMetres / vec2(2.4, 1.3) + 0.5) - 0.5) * vec2(2.4, 1.3);
          vec2 seam = smoothstep(max(vec2(0.012), fw), vec2(0.0), cell) * step(vec2(1.3, 0.9), vHalf) * step(vHalf, vec2(90.0)) * min(vec2(1.0), 0.02 / fw);
          float line = max(seam.x, seam.y);
          diffuseColor.rgb *= 0.91 + 0.20 * tx.a;
          diffuseColor.rgb *= 1.0 - 0.45 * line;
          // Rust blooms where the paint has flaked, mostly near edges and seams.
          float flake = smoothstep(0.22, 0.07, tx.a) * smoothstep(0.08, 0.35, min(vHalf.x, vHalf.y)) * (0.02 + 0.14 * smoothstep(0.22, 0.0, min(gap.x, gap.y)) + 0.08 * line); // kept ship: barely a trace
          // Cloth and netting carry a code in place of their half size.
          float cloth = step(vHalf.x, 98.5) * step(96.5, vHalf.x);
          if (cloth > 0.5) {
            flake = 0.0;
            vec2 q = abs(fract(mat2(0.707, 0.707, -0.707, 0.707) * vMetres * 9.0) - 0.5);
            float knot = smoothstep(0.30, 0.44, max(q.x, q.y));
            diffuseColor.rgb = vHalf.x < 97.5 ? base * mix(0.30, 1.45, mix(knot, 0.4, clamp(fw.x * 9.0, 0.0, 1.0))) : base * (0.75 + 0.5 * tx.a);
            sl *= 0.4;
          }
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.170, 0.085, 0.050), flake);
          diffuseColor.rgb = mix(diffuseColor.rgb, base * 1.35 + 0.05, 0.45 * edge);
          sl *= 1.0;
          `}
          solidUp = flatN; solidDeck = 0.0;
          ${wood ? `
          // The ship's deck (the one broad sheet at this height): caulked planks, butts staggered, each board its own tone.
          if (vHalf.x > 98.5 && abs(vFogWorld.y - 3.2) < 0.03 && abs(vFogWorld.x) < 6.6 && flatN.y > 0.9) {
            solidDeck = 1.0;
            float bx = vMetres.x / 0.3, id = floor(bx), bz = vFogWorld.z / 2.7 + fract(id * 0.381);
            float h = fract(sin((id + 17.0 * floor(bz)) * 12.9898) * 43758.5453);
            vec2 w = max(vec2(fw.x / 0.3, fw.y / 2.7), vec2(1e-4)), d = vec2(0.5) - abs(fract(vec2(bx, bz)) - 0.5);
            vec2 lines = smoothstep(vec2(0.022, 0.003) + w, vec2(0.022, 0.003), d) * min(vec2(1.0), vec2(0.06, 0.008) / w);
            diffuseColor.rgb *= (0.78 + 0.44 * h) * (1.0 - 0.72 * max(lines.x, lines.y));
            sl.x += (step(0.5, fract(bx)) * 2.0 - 1.0) * smoothstep(0.10, 0.03, d.x) * 0.35 * min(1.0, 0.05 / w.x);
          }` : ''}
          // Decks after rain: damp dark boards, puddles drawn out along the planks. Only on broad level faces.
          solidWet = smoothstep(0.9, 0.98, flatN.y); solidDamp = 0.0;
          float broad = smoothstep(1.2, 3.0, max(vHalf.x, vHalf.y)) * solidWet;
          if (broad > 0.01) {
            vec2 dp = vFogWorld.xz;
            float w1 = texture2D(uNoise, vec2(dp.x * 0.105, dp.y * 0.026)).a, w2 = w1;
            ${lite ? 'w2 = mix(w1, tx.a, 0.35);' : 'w2 = texture2D(uNoise, vec2(dp.x * 0.47 + 0.3, dp.y * 0.061)).a;'}
            float w = w1 * 0.62 + w2 * 0.38 + (0.5 - tx.b) * 0.10;
            // All of it is soaked and dark; standing water gathers in the low boards, its edge soft.
            float pool = smoothstep(0.49, 0.585 + 0.07 * solidDeck, w);
            solidDamp = broad * (0.55 + 0.45 * smoothstep(0.36, 0.54, w));
            solidWet = broad * (0.42 + 0.20 * smoothstep(0.36, 0.54, w) + 0.38 * pool);
            diffuseColor.rgb *= 1.0 - (0.52 + 0.20 * pool) * solidDamp;
            sl *= 1.0 - 0.75 * pool * broad;
            // Rain rings on the standing water, close by only.
            float near = pool * smoothstep(0.05, 0.012, max(fw.x, fw.y));
            if (near > 0.01) {
              vec2 rq = dp * 3.1, rc = floor(rq), rf = fract(rq) - 0.5;
              float rh = fract(sin(dot(rc, vec2(127.1, 311.7))) * 43758.5), rt = fract(uTime * 1.3 + rh);
              rf -= (vec2(rh, fract(rh * 57.0)) - 0.5) * 0.3;
              float rd = length(rf), at = rd - rt * 0.36;
              normal = normalize(normal + (viewMatrix * vec4(rf.x, 0.0, rf.y, 0.0)).xyz / (rd + 0.02) * sin(at * 60.0) * smoothstep(0.07, 0.0, abs(at)) * (1.0 - rt) * 0.55 * near);
            }
          } else solidWet *= 0.10;
          normal = normalize(normal + T * sl.x + B * sl.y);
        }`);
    // Wet decks mirror the sky in soft patches: the cheapest beautiful thing on the ship.
    s.fragmentShader = addSheen(s.fragmentShader, wood ? '0.10' : '0.16', wood ? '0.14' : '0.22', '0.75').replace('#include <opaque_fragment>', `
      #ifdef USE_FOG
      if (solidWet > 0.01) {
        vec3 wv = normalize(vFogWorld - cameraPosition);
        float pud = smoothstep(0.62, 0.98, solidWet);
        vec3 rn = normalize(mix(solidUp, inverseTransformDirection(normal, viewMatrix), mix(0.32, 0.10, pud)));
        vec3 rr = reflect(wv, rn); rr.y = abs(rr.y) + 0.02;
        float fr = 0.05 + mix(0.58, 0.92, pud) * pow(1.0 - max(dot(-wv, rn), 0.0), 2.7);
        rr = normalize(rr);
        fr *= 1.0 - solidDeck * (0.18 + 0.30 * pud);
        outgoingLight = mix(outgoingLight, ${lite && !sway ? 'atmoMirrorL(vFogWorld, rr, mix(3.5, 1.9, pud), atmoAir)' : 'atmoMirror(vFogWorld, rr, mix(3.5, 1.9, pud))'} * vec3(0.64, 0.67, 0.71) * (1.0 - 0.34 * solidDeck), fr * solidWet);
        outgoingLight += atmoStreak(rr) * solidWet * (0.12 + fr) * 1.15 * smoothstep(0.0, 0.6, atmoSun(vFogWorld) + 0.35);
        outgoingLight += lampGleam(vFogWorld, rr) * solidWet * (0.35 + 0.65 * pud);
      }
      #endif
      #include <opaque_fragment>`);
  };
  const before = m.onBeforeCompile;
  // Paint above 1.5 is light: lamp glass and lit windows in the same mesh as their frames.
  m.onBeforeCompile = (s, r) => { before(s, r); s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', 'if (vColor.r > 1.3) { vec2 pane = vMetres / max(vHalf, vec2(0.05)); outgoingLight = vColor.r > 3.0 ? vColor.rgb : vColor.rgb * mix(vec3(0.30, 0.22, 0.16), vec3(1.0), smoothstep(1.5, 0.1, length(pane - vec2(0.15, 0.35)))); }\n#include <opaque_fragment>'); };
  m.customProgramCacheKey = () => 'solid-' + kind;
  return m;
}
