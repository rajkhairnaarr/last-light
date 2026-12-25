import * as THREE from 'three';
import type { GameContext, RenderPipeline } from '../core/types';
import { atmoUniforms, updateAtmosphere } from './atmosphere';
import { glassWater, lens } from './shower';
import { updateLightRig } from './lightRig';
import { updateVariants } from './variants';

const VERT = /* glsl */ `out vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const HEAD = /* glsl */ `precision highp float; in vec2 vUv; out vec4 o; uniform sampler2D tSrc; uniform vec2 uPx;\n`;

/** First step keeps only light above a soft threshold, averaged so single hot pixels do not flicker. */
const BRIGHT = HEAD + /* glsl */ `
vec3 tap(vec2 d) { vec3 c = min(texture(tSrc, vUv + d * uPx).rgb, vec3(24.0)); return c / (1.0 + max(c.r, max(c.g, c.b))); }
void main() {
  vec3 c = (tap(vec2(-1.0)) + tap(vec2(1.0, -1.0)) + tap(vec2(-1.0, 1.0)) + tap(vec2(1.0))) * 0.25;
  float m = max(c.r, max(c.g, c.b));
  c /= max(1.0 - m, 0.04);
  m = max(c.r, max(c.g, c.b));
  // Warm light passes sooner than cold: haze must not bloom, orange must.
  float warm = clamp((c.r - c.b) / max(m, 0.001), 0.0, 1.0);
  float t = mix(1.9, 1.05, warm);
  float k = clamp(m - t + 0.35, 0.0, 0.7);
  o = vec4(c * max(k * k / 1.4, m - t) / max(m, 0.001), 1.0);
}`;
const DOWN = HEAD + /* glsl */ `
void main() {
  o = (texture(tSrc, vUv) * 4.0 + texture(tSrc, vUv - uPx) + texture(tSrc, vUv + uPx)
    + texture(tSrc, vUv + vec2(uPx.x, -uPx.y)) + texture(tSrc, vUv - vec2(uPx.x, -uPx.y))) / 8.0;
}`;
const UP = HEAD + /* glsl */ `
void main() {
  vec2 h = uPx;
  o = (texture(tSrc, vUv + vec2(-h.x * 2.0, 0.0)) + texture(tSrc, vUv + vec2(h.x * 2.0, 0.0))
    + texture(tSrc, vUv + vec2(0.0, -h.y * 2.0)) + texture(tSrc, vUv + vec2(0.0, h.y * 2.0))
    + 2.0 * (texture(tSrc, vUv - h) + texture(tSrc, vUv + h) + texture(tSrc, vUv + vec2(h.x, -h.y)) + texture(tSrc, vUv + vec2(-h.x, h.y)))) / 12.0;
}`;
/* Sun rays: smear what is bright round the sun away from it. Whatever stands in front cuts dark lanes into the light. */
const RAYS = HEAD + /* glsl */ `
uniform vec3 uSun; uniform float uReach, uAspect, uFirst;
void main() {
  vec2 step = (uSun.xy - vUv) * uReach / 14.0, p = vUv + step * fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5) * uFirst;
  vec3 c = vec3(0.0); float w = 1.0, all = 0.0;
  for (int i = 0; i < 14; i++) {
    vec3 s = texture(tSrc, clamp(p, 0.001, 0.999)).rgb;
    if (uFirst > 0.5) {
      vec2 d = (p - uSun.xy) * vec2(uAspect, 1.0);
      float l = dot(s, vec3(0.3, 0.6, 0.1));
      // An even, firm source, or the disc alone would paint everything.
      s = vec3(smoothstep(0.75, 1.7, l) * exp(-dot(d, d) * 1.5));
    }
    c += s * w; all += w; w *= mix(0.97, 0.965, uFirst); p += step;
  }
  o = vec4(c / all, 1.0);
}`;
const COMPOSITE = HEAD + /* glsl */ `
uniform sampler2D tGlow, tRays;
uniform vec3 uRays;
uniform float uExposure, uContrast, uSaturation, uGrain, uHalation, uVignette, uBrightness, uSeed, uAspect;
uniform vec3 uShadow, uHighlight;
/* A long soft shoulder: skies and lamps roll off without changing hue, darks keep a short toe. */
vec3 film(vec3 x) { x *= 0.92; x = x * x / (x + 0.040); return clamp(x * (1.0 + x / 9.0) / (1.0 + x * 0.80), 0.0, 1.0); }
uniform vec4 uLens; // wet, rush, slide, time
uniform sampler2D tGlass, tSoft;
/* Water on the glass. xy: slope, z: how much. Patches come and dry off one by one. */
vec3 glass(vec2 uv) {
  vec4 g = texture(tGlass, uv);
  float t = fract(uLens.w * 0.045 + g.b * 7.31), on = smoothstep(0.0, 0.015, t) * smoothstep(0.6, 0.3, t) * uLens.x;
  return vec3((g.rg * 2.007874 - 1.0) * step(0.004, g.a) * on, g.a * on);
}
/* A few runs: a drop that creeps, stops and slips on, with a thin wet trail behind it. */
vec3 runs(vec2 p) {
  float col = floor(p.x * 5.0), h = fract(sin(col * 91.7) * 4375.5), t = uLens.w * (0.05 + 0.05 * h) + h * 13.0, n = floor(t);
  t -= n; h = fract(h * 17.3 + n * 0.618);
  if (h > 0.55 * uLens.x) return vec3(0.0);
  float y = 1.08 - 1.3 * (t + 0.035 * sin(t * 31.0 + h * 20.0) + 0.02 * sin(t * 67.0));
  float x = (col + 0.3 + 0.7 * h) / 5.0 + 0.006 * sin(p.y * 21.0 + h * 40.0) + 0.004 * sin(p.y * 53.0);
  vec2 d = vec2(p.x - x, p.y - y);
  float w = 0.0075 + 0.006 * h, head = smoothstep(1.0, 0.2, length(d / vec2(w, w * 1.5)));
  float trail = step(0.0, d.y) * smoothstep(0.34, 0.0, d.y) * smoothstep(w * 0.55, 0.0, abs(d.x)) * (0.6 + 0.4 * sin(p.y * 140.0 + h * 9.0));
  float m = max(head, trail * 0.55);
  return vec3(-d.x / w * m, -clamp(d.y / w, -1.0, 1.0) * head * 0.6, m);
}
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33 + uSeed); return fract((q.x + q.y) * q.z); }
void main() {
  vec2 mid = vUv - 0.5, at = vUv;
  vec3 bend = vec3(0.0);
  if (uLens.x > 0.01) {
    bend = glass(vUv) + runs(vec2(vUv.x * uAspect, vUv.y)) * smoothstep(0.12, 0.3, abs(mid.x));
    at = clamp(vUv + bend.xy * vec2(1.0 / uAspect, 1.0) * 0.035, 0.002, 0.998);
  }
  vec3 c = texture(tSrc, at).rgb;
  // The phone stretches this picture to its finer screen: give the edges back their bite, never past what is next to them.
  vec3 n1 = texture(tSrc, at + vec2(uPx.x, 0.0)).rgb, n2 = texture(tSrc, at - vec2(uPx.x, 0.0)).rgb, n3 = texture(tSrc, at + vec2(0.0, uPx.y)).rgb, n4 = texture(tSrc, at - vec2(0.0, uPx.y)).rgb;
  vec3 lo = min(c, min(min(n1, n2), min(n3, n4))), hi = max(c, max(max(n1, n2), max(n3, n4)));
  c = clamp(c + (c - (n1 + n2 + n3 + n4) * 0.25) * 0.55, lo * 0.92, hi * 1.06);
  // Speed smears the sides and leaves the middle sharp.
  float edge = smoothstep(0.2, 0.52, abs(mid.x) + 0.35 * mid.y * mid.y);
  vec2 smear = (mid * uLens.y * 0.014 + vec2(uLens.z * 0.007, 0.0)) * edge;
  if (dot(smear, smear) > 0.000004) {
    float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5) - 0.5;
    for (int i = 1; i < 6; i++) c += texture(tSrc, clamp(at - smear * (float(i) + j) / 5.0, 0.002, 0.998)).rgb;
    c /= 6.0;
  }
  // Through the water the scene is soft and thrown about, a little brighter where the slope faces the sky.
  if (bend.z > 0.01) c = mix(c, texture(tSoft, clamp(vUv + bend.xy * vec2(1.0 / uAspect, 1.0) * 0.075, 0.004, 0.996)).rgb * (1.0 - 0.2 * bend.y), smoothstep(0.05, 0.6, bend.z) * 0.92);
  // Halation: a warm breath around the sun and the lamps.
  c += texture(tGlow, vUv).rgb * vec3(1.0, 0.62, 0.36) * uHalation * 0.6;
  float ray = texture(tRays, vUv).r;
  c = c * (1.0 - 0.16 * min(uRays.r, 1.0) * (1.0 - ray)) + uRays * ray * (0.55 + 0.6 * ray) / (1.0 + 2.2 * dot(c, vec3(0.3, 0.6, 0.1)));
  vec2 q = (vUv - 0.5) * vec2(mix(1.0, uAspect, 0.35), 1.0);
  c *= uExposure * (1.0 - uVignette * smoothstep(0.12, 0.95, dot(q, q) * 1.9));
  c = pow(film(c), vec3(1.0 / 2.2));
  c = clamp((c - 0.36) * uContrast + 0.36, 0.0, 1.0);
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  // Cold world, gold god: the storm stays blue steel, and only fire and the last sun burn warm.
  float warmth = smoothstep(0.24, 0.56, c.r - c.b);
  // What is only beige goes cold; what truly burns goes gold.
  c *= mix(vec3(0.85, 1.0, 1.20), vec3(1.06, 1.0, 0.88), warmth);
  l = dot(c, vec3(0.299, 0.587, 0.114));
  c = max(mix(vec3(l) * vec3(0.95, 1.0, 1.06), c, uSaturation * mix(0.98, 1.08, warmth)), 0.0);
  // Split tone: shadows lean to the shadow tint and never fall below it, highlights roll to the pale warm tint.
  float sh = 1.0 - smoothstep(0.0, 0.42, l);
  vec3 hueS = uShadow / max(dot(uShadow, vec3(0.299, 0.587, 0.114)), 0.001);
  c = mix(c, l * hueS, sh * 0.26);
  // Print film: teal in the lower mids, gold in the upper mids, the brightness left alone.
  c += (vec3(-0.012, 0.002, 0.008) * smoothstep(0.08, 0.3, l) * smoothstep(0.62, 0.34, l) + vec3(0.012, 0.004, -0.012) * smoothstep(0.42, 0.72, l) * warmth) * smoothstep(1.0, 0.86, l);
  c = max(c, 0.0);
  c = uShadow + c * (1.0 - uShadow);
  vec3 hueH = uHighlight / max(uHighlight.r, max(uHighlight.g, uHighlight.b));
  c *= mix(vec3(1.0), hueH, smoothstep(0.5, 1.0, l) * 0.6 * warmth);
  if (uBrightness != 1.0) c = pow(c, vec3(1.0 / uBrightness));
  // Grain, strongest in the mid-darks like real stock; the same number dithers the last bit.
  float g = hash(gl_FragCoord.xy) - 0.5;
  o = vec4(c + g * (uGrain * 0.17 * (1.0 - l) * (0.35 + l) + 0.0039), 1.0);
}`;

const RAY_POWER = 2.5;

export function createPipeline(ctx: GameContext): RenderPipeline {
  const { renderer, scene, camera, look } = ctx;
  const gl = renderer.getContext() as WebGL2RenderingContext;
  // Everything is linear until the composite, which encodes for the screen itself.
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.autoClear = true;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.shadowMap.autoUpdate = false;
  if (!scene.fog) scene.fog = new THREE.FogExp2(0x4a6e80, 0.01);

  const float = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
  const type = float ? THREE.HalfFloatType : THREE.UnsignedByteType;
  // Half the memory traffic of half floats. High keeps the finer steps; grain hides the difference below it.
  const packed = !!gl.getExtension('EXT_color_buffer_float');
  const slim = () => packed && ctx.quality.tier !== 'high';
  const make = (samples: number, depth: boolean, small = false) => new THREE.WebGLRenderTarget(4, 4, {
    type: small ? THREE.UnsignedInt101111Type : type, format: small ? THREE.RGBFormat : THREE.RGBAFormat, samples, depthBuffer: depth, generateMipmaps: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter,
  });
  const samplesFor = () => (ctx.quality.tier === 'low' ? 0 : 4);
  let builtFor = ctx.quality.tier;
  let hdr = make(samplesFor(), true, slim());
  // 1/4, 1/8, 1/16, 1/32. Low uses a single 1/8 step.
  const down = [make(0, false, packed), make(0, false, packed), make(0, false, packed), make(0, false, packed)];

  const u = (v: unknown) => ({ value: v });
  const mk = (fragmentShader: string, uniforms: Record<string, THREE.IUniform>, blend = false) => new THREE.RawShaderMaterial({
    glslVersion: THREE.GLSL3, vertexShader: 'precision highp float; in vec3 position;\n' + VERT, fragmentShader, uniforms,
    depthTest: false, depthWrite: false, fog: false,
    ...(blend ? { transparent: true, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor } : {}),
  });
  const base = () => ({ tSrc: u(null), uPx: u(new THREE.Vector2()) });
  const bright = mk(BRIGHT, base()), blurDown = mk(DOWN, base()), blurUp = mk(UP, base(), true);
  const comp = mk(COMPOSITE, {
    ...base(), tGlow: u(null), tRays: u(null), uRays: u(new THREE.Vector3()), uLens: u(new THREE.Vector4()), tGlass: u(glassWater()), tSoft: u(null), uExposure: u(1), uContrast: u(1), uSaturation: u(1), uGrain: u(0), uHalation: u(0), uVignette: u(0),
    uBrightness: u(1), uSeed: u(0), uAspect: u(2), uShadow: u(new THREE.Color()), uHighlight: u(new THREE.Color()),
  });
  const rays = mk(RAYS, { ...base(), uSun: u(new THREE.Vector3()), uReach: u(1), uAspect: u(2), uFirst: u(1) });
  const soft = [make(0, false, packed), make(0, false, packed)];
  const beam = [make(0, false, packed), make(0, false, packed)], sunAt = new THREE.Vector3(), ahead = new THREE.Vector3();
  /** How strongly the rays show now. 0 when the sun is behind or well out of the picture. */
  const castRays = (src: THREE.WebGLRenderTarget): void => {
    const toSun = atmoUniforms.uSunDir.value as THREE.Vector3;
    const facing = camera.getWorldDirection(ahead).dot(toSun);
    sunAt.copy(camera.position).addScaledVector(toSun, 100).project(camera);
    const off = Math.max(Math.abs(sunAt.x), Math.abs(sunAt.y));
    const power = facing > 0.1 ? THREE.MathUtils.smoothstep(1.9 - off, 0, 0.9) * RAY_POWER : 0;
    (comp.uniforms.uRays.value as THREE.Vector3).set(1, 0.66, 0.34).multiplyScalar(power);
    if (!comp.uniforms.tRays.value) comp.uniforms.tRays.value = beam[1].texture;
    if (power <= 0) return;
    (rays.uniforms.uSun.value as THREE.Vector3).set(sunAt.x * 0.5 + 0.5, sunAt.y * 0.5 + 0.5, 0);
    rays.uniforms.uAspect.value = hdr.width / hdr.height;
    rays.uniforms.uFirst.value = 1; rays.uniforms.uReach.value = 0.92;
    pass(rays, src, beam[0]);
    // The second, short smear melts the steps of the first.
    rays.uniforms.uFirst.value = 0; rays.uniforms.uReach.value = 0.1;
    pass(rays, beam[0], beam[1]);
  };
  const tri = new THREE.BufferGeometry();
  tri.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));
  const quad = new THREE.Mesh(tri, comp);
  quad.frustumCulled = false;
  const flat = new THREE.Camera();

  const pass = (mat: THREE.RawShaderMaterial, src: THREE.WebGLRenderTarget, dst: THREE.WebGLRenderTarget | null) => {
    mat.uniforms.tSrc.value = src.texture;
    (mat.uniforms.uPx.value as THREE.Vector2).set(1 / src.width, 1 / src.height);
    quad.material = mat;
    renderer.setRenderTarget(dst);
    renderer.render(quad, flat);
  };

  const glow = (): THREE.Texture => {
    if (ctx.quality.tier === 'low') {
      pass(bright, hdr, down[1]);
      castRays(hdr);
      pass(blurDown, down[1], down[2]);
      return down[2].texture;
    }
    pass(bright, hdr, down[0]);
    castRays(hdr);
    for (let i = 1; i < 4; i++) pass(blurDown, down[i - 1], down[i]);
    // Medium stops at 1/8: the last step up is the dearest and only sharpens a blur.
    const last = ctx.quality.tier === 'high' ? 0 : 1;
    renderer.autoClear = false;
    for (let i = 3; i > last; i--) pass(blurUp, down[i], down[i - 1]);
    renderer.autoClear = true;
    return down[last].texture;
  };

  // Shaders compile against the target they will draw into: leave it bound for compileAsync().
  updateAtmosphere(look, ctx.quality.tier, ctx.time);
  updateLightRig(renderer);
  renderer.setRenderTarget(hdr);

  const size = new THREE.Vector2();
  return {
    render() {
      updateAtmosphere(look, ctx.quality.tier, ctx.time);
      updateLightRig(renderer);
      if (builtFor !== ctx.quality.tier) {
        builtFor = ctx.quality.tier;
        const { width, height } = hdr;
        hdr.dispose();
        hdr = make(samplesFor(), true, slim());
        hdr.setSize(width, height);
      }
      renderer.setRenderTarget(hdr);
      updateVariants(renderer, scene, camera, ctx.quality.tier);
      renderer.render(scene, camera);
      const p = comp.uniforms;
      // Low has one tight blur step, so it needs more to show at all.
      p.uHalation.value = look.halation * (ctx.quality.tier === 'low' ? 1.5 : 1);
      if (look.halation > 0) p.tGlow.value = glow();
      (p.uLens.value as THREE.Vector4).set(ctx.quality.tier === 'low' ? 0 : lens.wet, lens.rush, lens.slide, ctx.time % 600);
      if (p.uLens.value.x > 0.01) { pass(blurDown, hdr, soft[0]); pass(blurDown, soft[0], soft[1]); }
      p.tSoft.value = soft[1].texture;
      p.uExposure.value = look.exposure;
      p.uContrast.value = look.contrast;
      p.uSaturation.value = look.saturation;
      p.uGrain.value = look.grain;
      p.uVignette.value = look.vignette;
      p.uBrightness.value = ctx.settings.values.brightness;
      p.uSeed.value = (ctx.time * 13.7) % 7;
      p.uAspect.value = hdr.width / hdr.height;
      // Display-space values: the composite grades after encoding.
      (p.uShadow.value as THREE.Color).setHex(look.shadowTint, THREE.LinearSRGBColorSpace);
      (p.uHighlight.value as THREE.Color).setHex(look.highlightTint, THREE.LinearSRGBColorSpace);
      pass(comp, hdr, null);
    },
    resize(w, h, scale) {
      renderer.setPixelRatio(scale);
      renderer.setSize(w, h, false);
      renderer.getDrawingBufferSize(size);
      hdr.setSize(size.x, size.y);
      down.forEach((t, i) => t.setSize(Math.max(2, size.x >> (i + 2)), Math.max(2, size.y >> (i + 2))));
      soft.forEach((t, i) => t.setSize(Math.max(2, size.x >> (i + 2)), Math.max(2, size.y >> (i + 2))));
      beam.forEach((t) => t.setSize(Math.max(2, size.x >> 2), Math.max(2, size.y >> 2)));
    },
    dispose() {
      hdr.dispose();
      [...down, ...beam, ...soft].forEach((t) => t.dispose());
      [rays, bright, blurDown, blurUp, comp].forEach((m) => m.dispose());
      tri.dispose();
    },
  };
}
