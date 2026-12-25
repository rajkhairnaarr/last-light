import * as THREE from 'three';
import { sunDirection } from '../core/look';
import type { LookParams, QualityTier } from '../core/types';

/**
 * Shared haze for the whole game.
 *
 * Importing this module replaces three's built-in fog chunks, so every built-in material with `fog: true`
 * (the default) gets the same analytic distance + height haze, warm toward the sun and blue away from it.
 * ShaderMaterials include `ATMO_GLSL` and spread `atmoUniforms` themselves.
 * A material with its own onBeforeCompile must call `bindAtmosphere(shader)` in it.
 */
export const atmoUniforms = {
  uSunDir: { value: new THREE.Vector3(0, 0.15, -1) },
  uHazeCol: { value: new THREE.Color() },
  uGlowCol: { value: new THREE.Color() },
  uHazeAmt: { value: 1 },
  /** Break in the west wall that lets the sun in: x of the wall, z where it opens, z where it closes, 0/1 on. */
  uGap: { value: new THREE.Vector4(-32, -24, -172, 0) },
  /** Painted sky panorama, sun at u = 0.5. */
  uSky: { value: null as THREE.Texture | null },
  uDrift: { value: 0 },
  uTime: { value: 0 },
  /** 0 low, 1 medium, 2 high. A plain uniform, so a tier change costs no shader compile. */
  uTier: { value: 1 },
  /** Lamps that warm their surroundings: xyz, power. Far cheaper than point lights, which every material would pay for. */
  uLamp: { value: [new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4(), new THREE.Vector4()] },
  /** Pool of sun under the arch: x, z, 1 / radius^2, strength. */
  uPool: { value: new THREE.Vector4(0, 0, 1, 0) },
};

export const ATMO_GLSL = /* glsl */ `
#define HAS_ATMO
uniform vec3 uSunDir; uniform vec3 uHazeCol; uniform vec3 uGlowCol; uniform float uHazeAmt; uniform vec4 uGap;
uniform float uTier; uniform vec4 uLamp[4]; uniform vec4 uPool;

/* Colour of a fully hazed ray: pale blue-grey air that turns to cream, then honey, toward the sun. */
/* g is how much of the sun's glow this ray picks up: all of it for open sky, less for solid shapes in front of it. */
vec3 atmoHazeG(vec3 dir, float g) {
  vec2 h = normalize(dir.xz + vec2(1e-5)), hs = normalize(uSunDir.xz);
  float a2 = 2.0 * (1.0 - dot(h, hs)); // squared angle along the horizon
  float dy = dir.y - uSunDir.y;
  float wide = exp(-a2 * 5.0) * exp(-max(dir.y, 0.0) * 4.5);
  float tight = exp(-(a2 + dy * dy) * 16.0);
  vec3 cream = mix(uHazeCol * vec3(1.25, 1.12, 1.0), uGlowCol, 0.42);
  vec3 c = mix(uHazeCol * (0.78 + 0.22 * wide), cream, clamp(wide * 0.95, 0.0, 1.0) * g);
  return mix(c, uGlowCol, tight * 0.75 * g);
}
vec3 atmoHaze(vec3 dir) { return atmoHazeG(dir, 1.0); }
/* 0..1 haze amount between the camera and a point. */
float atmoAmount(vec3 cam, vec3 p) {
  vec3 v = p - cam;
  float d = length(v);
  float dy = v.y / 16.0;
  float e0 = exp(-max(cam.y, 0.0) / 16.0);
  float slab = abs(dy) > 0.001 ? e0 * (1.0 - exp(-clamp(dy, -4.0, 40.0))) / dy : e0;
  float start = max(d - 12.0, 0.0);
  return 1.0 - exp(-uHazeAmt * start * (0.0014 + 0.0030 * slab));
}
/* Haze in front of a point: colour and amount. */
vec4 atmoVeil(vec3 cam, vec3 p) {
  vec3 v = p - cam;
  // Solid shapes stand in front of the glow: only the lit air between us and them carries it.
  float d = length(v);
  return vec4(atmoHazeG(v / d, mix(0.95, 0.55, smoothstep(0.0, 0.25, v.y / d)) * smoothstep(10.0, 160.0, d)), atmoAmount(cam, p));
}
vec3 atmoApply(vec3 col, vec3 cam, vec3 p) { vec4 h = atmoVeil(cam, p); return mix(col, h.rgb, h.a); }
/* Wet sheen: the bright mouth of the canyon mirrored in anything that faces it. n, v in world space. */
vec3 atmoSheen(vec3 n, vec3 v) {
  vec3 mouth = normalize(vec3(uSunDir.x * 0.7, 0.42, uSunDir.z));
  float s = max(dot(reflect(-v, n), mouth), 0.0);
  s *= s; s *= s;
  return mix(uHazeCol, uGlowCol, 0.4) * s * s;
}
/* Cold edge light for shaded man-made faces: tops, and faces turned to either end of the canyon, separate from each other. */
vec3 atmoEdge(vec3 n, vec3 v) {
  float rim = 1.0 - max(dot(n, v), 0.0);
  return uHazeCol * (0.10 * max(n.y, 0.0) + 0.08 * max(-n.x, 0.0) + 0.5 * rim * rim * rim);
}
/* Honey light from the lamps, for the diffuse term. The low tier gets glow cards instead. */
vec3 atmoLamps(vec3 p, vec3 n) {
  float s = 0.0;
  #if ! defined( LITE ) || ! defined( DENSE )
  #ifdef LITE
  // Only the lamps that can reach: 0 and 1 light the hut, 2 the bridge.
  bool hut = distance(p, uLamp[0].xyz) < 11.0;
  if (uTier > 0.5 && (hut || distance(p, uLamp[2].xyz) < 9.0)) for (int i = hut ? 0 : 2; i < (hut ? 2 : 3); i++) {
  #else
  if (uTier > 0.5) for (int i = 0; i < 4; i++) {
  #endif
    vec3 d = uLamp[i].xyz - p;
    float r = dot(d, d), w = max(1.0 - r * 0.012, 0.0);
    s += uLamp[i].w * w * w * max(dot(d, n) * inversesqrt(r + 0.01) * 0.85 + 0.15, 0.0) / (0.5 + r);
  }
  #endif
  return vec3(1.0, 0.52, 0.21) * s;
}
/* Sunlight that reaches a point past the west wall, 0..1, soft edged. */
#if defined( LITE ) && defined( ATMO_FRAG )
/* Worked out per vertex: it changes over metres, not over pixels. */
varying float vSun;
float atmoSun(vec3 p) { return vSun; }
#else
float atmoSun(vec3 p) {
  if (uGap.w < 0.5 || p.x < uGap.x + 2.0 || p.z < -135.0) return 1.0;
  float t = (uGap.x - p.x) / min(uSunDir.x, -0.02);
  vec2 q = vec2(p.y, p.z) + t * uSunDir.yz;
  float open = smoothstep(uGap.y + 9.0, uGap.y - 9.0, q.y) * smoothstep(uGap.z - 12.0, uGap.z + 12.0, q.y);
  // Clouds near the sun dapple the high walls: broad soft pools of gold, no regular beat.
  float cloud = 0.62 + 0.38 * smoothstep(-0.7, 0.5, sin(p.z * 0.061 + p.y * 0.035 + 0.6) + 0.5 * sin(p.z * 0.137 - p.y * 0.07 + 1.3));
  // The foot of the east wall stands in the ship's and the headland's shade, so figures on dock and shore read against it.
  float climb = 9.0 - 0.05 * p.z + 20.0 * smoothstep(-40.0, -10.0, p.z) + 2.2 * sin(p.z * 0.17) + 1.1 * sin(p.z * 0.43 + 1.0);
  float wall = smoothstep(35.0, 37.5, p.x);
  vec2 pool = p.xz - uPool.xy;
  return open * mix(1.0, cloud * mix(0.18, 1.0, smoothstep(climb - 5.0, climb + 7.0, p.y)), wall) * (1.0 + uPool.w * exp(-dot(pool, pool) * uPool.z));
}
#endif
/* Warm rim on edges turned to the sun: lifts figures, crates and masts off the haze. */
vec3 atmoRim(vec3 n, vec3 v, vec3 p) {
  float f = 1.0 - max(dot(n, v), 0.0);
  return uGlowCol * (f * f * f * (1.0 - 0.9 * max(n.y, 0.0)) * smoothstep(-0.05, 0.75, dot(n, normalize(vec3(uSunDir.x * 1.6, 0.45, uSunDir.z)))) * (0.4 + 0.6 * min(atmoSun(p), 1.0)));
}
`;

/** The painted sky. Needs ATMO_GLSL first. lod blurs it: 0 for the sky itself, 2 to 5 for reflections. */
export const SKY_GLSL = /* glsl */ `
uniform sampler2D uSky; uniform float uDrift;
vec3 atmoSky(vec3 dir, float lod) {
  vec2 h = normalize(dir.xz + vec2(1e-5)), hs = normalize(uSunDir.xz);
  float az = atan(hs.x * h.y - hs.y * h.x, dot(h, hs));
  float el = asin(clamp(dir.y, 0.0, 1.0)) * 0.63662;
  vec3 t = textureLod(uSky, vec2(0.5 + az * 0.159155 + uDrift, clamp(pow(el, 0.7), 0.01, 0.985)), lod).rgb;
  t = t * (0.62 + 1.35 * dot(t, vec3(0.3, 0.6, 0.1)));
  // The lowest band is the haze itself, so ridges and sea melt into it exactly.
  return mix(t * 1.25, atmoHaze(dir), exp(-max(dir.y, 0.0) * 11.0) * 0.96);
}
/* The sky without a texture read: the low tier's reflections. */
vec3 atmoSkyLite(vec3 dir) { return mix(atmoHaze(dir), uHazeCol * vec3(0.74, 0.92, 1.06), smoothstep(0.05, 0.75, dir.y)); }
float atmoOpen = 1.0; // set by atmoMirror: how much of the sky the ray really reaches
/* How much of a box a ray passes through, softened: a stand-in for what still water would mirror. */
float atmoBox(vec3 p, vec3 r, vec3 lo, vec3 hi, float soft) {
  vec3 k = 1.0 / (r + vec3(1e-4)), a = (lo - p) * k, b = (hi - p) * k, n = min(a, b), f = max(a, b);
  float t0 = max(max(n.x, n.y), max(n.z, 0.0)), t1 = min(min(f.x, f.y), f.z);
  return smoothstep(0.0, soft, t1 - t0);
}
/* The sun's long soft column on anything wet and level. */
vec3 atmoStreak(vec3 r) {
  vec2 h = normalize(r.xz + vec2(1e-5)), hs = normalize(uSunDir.xz);
  return uGlowCol * vec3(1.0, 0.86, 0.66) * exp(-2.0 * (1.0 - dot(h, hs)) * 26.0) * exp(-max(r.y, 0.0) * 3.2) * atmoOpen;
}
/* What a reflected ray sees: sky, a canyon wall in haze, or the ship. */
#ifdef LITE
/* Lite: glow is the haze toward the ray, handed in where the caller has it already. */
vec3 atmoMirrorL(vec3 p, vec3 r, float lod, vec3 glow) {
  vec3 sky = lod < 2.4 ? atmoSky(r, lod) : mix(glow, uHazeCol * vec3(0.74, 0.92, 1.06), smoothstep(0.05, 0.75, r.y));
  float t = min(abs((r.x > 0.0 ? 42.0 - p.x : -32.0 - p.x) / (abs(r.x) + 0.001)), 2000.0);
  vec3 h = p + r * t;
  float solid = (r.x > 0.0 ? smoothstep(-150.0, -105.0, h.z) : smoothstep(-34.0, -18.0, h.z)) * smoothstep(112.0, 78.0, h.y);
  vec3 rock = r.x > 0.0 ? mix(vec3(0.10, 0.12, 0.13), vec3(0.62, 0.44, 0.28), smoothstep(4.0, 26.0, h.y) * 0.8) : vec3(0.12, 0.155, 0.175);
  sky = mix(sky, mix(rock, mix(uHazeCol * 0.85, glow, 0.6), min(t * 0.0045 * uHazeAmt, 0.85)), solid);
  atmoOpen = 1.0 - solid;
  float box = p.y < 1.0 ? atmoBox(p, r, vec3(-6.4, 0.2, -35.0), vec3(6.4, 4.3, 34.0), 1.6) * 0.8 : atmoBox(p, r, vec3(-4.6, 3.2, -2.0), vec3(4.6, 9.2, 12.0), 7.0) * 0.75;
  atmoOpen *= 1.0 - box;
  return mix(sky, p.y < 1.0 ? vec3(0.055, 0.10, 0.12) : vec3(0.16, 0.165, 0.165), box);
}
vec3 atmoMirror(vec3 p, vec3 r, float lod) { return atmoMirrorL(p, r, lod, atmoHaze(r)); }
#else
vec3 atmoMirror(vec3 p, vec3 r, float lod) {
  vec3 sky;
  // Below the high tier blurred reflections do without the painted sky: nobody can tell.
  if (uTier < 0.5 || (uTier < 1.5 && lod > 2.4)) sky = atmoSkyLite(r); else sky = atmoSky(r, lod);
  float t = min(abs((r.x > 0.0 ? 42.0 - p.x : -32.0 - p.x) / (abs(r.x) + 0.001)), 2000.0);
  vec3 h = p + r * t;
  float solid = r.x > 0.0 ? smoothstep(-150.0, -105.0, h.z) : smoothstep(-34.0, -18.0, h.z);
  solid *= smoothstep(112.0, 78.0, h.y);
  vec3 air = atmoHazeG(normalize(vec3(r.x, 0.0, r.z)), 0.7);
  // Past the break: the second headland's seaward tip.
  if (uTier > 1.5) {
  float t2 = (-172.0 - p.z) / min(r.z, -0.001);
  vec2 h2 = p.xy + r.xy * t2;
  float top = 100.0 * smoothstep(-82.0, -28.0, h2.x) * smoothstep(-8.0, -20.0, h2.x);
  float land = smoothstep(top + 10.0, top - 10.0, h2.y) * step(1.0, top) * step(r.z, -0.05);
  sky = mix(sky, air * 0.82, land);
  }
  // The east wall stands in the sun, the west one in cool shade.
  vec3 rock = r.x > 0.0 ? mix(vec3(0.10, 0.12, 0.13), vec3(0.62, 0.44, 0.28), smoothstep(4.0, 26.0, h.y) * 0.8) : vec3(0.12, 0.155, 0.175) + 0.1 * clamp(h.y / 80.0, 0.0, 1.0);
  sky = mix(sky, mix(rock, air, 1.0 - exp(-t * 0.006 * uHazeAmt)), solid);
  if (uTier > 0.5) {
    if (p.y < 1.0) sky = mix(sky, vec3(0.055, 0.10, 0.12), atmoBox(p, r, vec3(-6.4, 0.2, -35.0), vec3(6.4, 4.3, 34.0), 1.6) * 0.8);
    float house = atmoBox(p, r, vec3(-4.6, 3.2, -2.0), vec3(4.6, 9.2, 12.0), 7.0);
    sky = mix(sky, vec3(0.16, 0.165, 0.165), house * 0.75);
    atmoOpen = 1.0 - house;
  }
  atmoOpen *= 1.0 - solid;
  return sky;
}
#endif
`;

const chunks = THREE.ShaderChunk as unknown as Record<string, string>;
// LITE (low and medium) moves the sun window to the vertices, and on finely divided meshes (DENSE) the haze too.
chunks.fog_pars_vertex = `#ifdef USE_FOG
 varying vec3 vFogWorld;
 #ifdef LITE
  ${ATMO_GLSL}
  varying float vSun;
  #ifdef DENSE
   varying vec4 vVeil;
  #endif
 #endif
#endif`;
chunks.fog_vertex = `#ifdef USE_FOG\n vFogWorld = cameraPosition + transpose( mat3( viewMatrix ) ) * mvPosition.xyz;\n #ifdef LITE\n vSun = atmoSun( vFogWorld );\n #ifdef DENSE\n vVeil = atmoVeil( cameraPosition, vFogWorld );\n #endif\n #endif\n#endif`;
chunks.fog_pars_fragment = `#ifdef USE_FOG\n #define ATMO_FRAG\n varying vec3 vFogWorld;\n #ifdef DENSE\n varying vec4 vVeil;\n #endif\n${ATMO_GLSL}\n #if defined( LITE ) && ! defined( DENSE )\n vec3 atmoAir;\n #endif\n#endif`;
chunks.fog_fragment = `#ifdef USE_FOG\n #ifdef DENSE\n gl_FragColor.rgb = mix( gl_FragColor.rgb, vVeil.rgb, vVeil.a );\n #elif defined( LITE )\n float airD = distance( vFogWorld, cameraPosition );\n gl_FragColor.rgb = mix( gl_FragColor.rgb, mix( uHazeCol * 0.85, atmoAir, smoothstep( 10.0, 160.0, airD ) * 0.8 ), atmoAmount( cameraPosition, vFogWorld ) );\n #else\n gl_FragColor.rgb = atmoApply( gl_FragColor.rgb, cameraPosition, vFogWorld );\n #endif\n#endif`;
// Softer shadow edges are a high tier luxury: five filtered reads there, two on medium, one on low.
chunks.shadowmap_pars_fragment = chunks.shadowmap_pars_fragment.replace('shadow = (\n\t\t\t\t\ttexture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi )', `
  #ifdef LITE
  shadow = texture( shadowMap, shadowCoord.xyz );
  #else
  #ifdef HAS_ATMO
  if ( uTier < 0.5 ) shadow = texture( shadowMap, shadowCoord.xyz );
  else if ( uTier < 1.5 ) shadow = 0.5 * ( texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 3, phi ) * radius, shadowCoord.z ) ) + texture( shadowMap, vec3( shadowCoord.xy - vogelDiskSample( 1, 3, phi ) * radius, shadowCoord.z ) ) );
  else
  #endif
  shadow = (
    texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi )`);
chunks.shadowmap_pars_fragment = chunks.shadowmap_pars_fragment.replace(/(vogelDiskSample\( 4, 5, phi \)[^;]*;)/, '$1\n  #endif');
if (!/4, 5, phi[^;]*;\n  #endif/.test(chunks.shadowmap_pars_fragment)) console.warn('atmosphere: shadow chunk changed');
if (!chunks.shadowmap_pars_fragment.includes('HAS_ATMO')) console.warn('atmosphere: shadow chunk changed, tiers share one shadow filter');
chunks.lights_pars_begin = chunks.lights_pars_begin.replace(
  'light.color = directionalLight.color;',
  `#ifdef USE_FOG
    light.color = directionalLight.color * atmoSun( vFogWorld );
  #else
    light.color = directionalLight.color;
  #endif`,
);

// Characters, weapons and props get lamp light and the honey rim for free, as long as `fog` stays on.
chunks.lights_fragment_end += `
#if defined( USE_FOG ) && ! defined( ATMO_OWN )
{
  vec3 atmoN = inverseTransformDirection( normal, viewMatrix ), atmoV = normalize( cameraPosition - vFogWorld );
  reflectedLight.directDiffuse += atmoLamps( vFogWorld, atmoN ) * diffuseColor.rgb + atmoRim( atmoN, atmoV, vFogWorld ) * 1.1;
}
#endif
`;

interface ShaderLike { uniforms: Record<string, THREE.IUniform> }
export function bindAtmosphere(shader: ShaderLike): void {
  Object.assign(shader.uniforms, atmoUniforms);
}
/** Adds the wet sheen to a lit material's fragment shader, and optionally the cold edge light. Both amounts are GLSL expressions. */
export function addSheen(fragment: string, amount: string, edge = '', rim = '0.0'): string {
  return fragment.replace('#include <opaque_fragment>', `
    #ifdef USE_FOG
      vec3 wetN = inverseTransformDirection( normal, viewMatrix ), wetV = normalize( cameraPosition - vFogWorld );
      outgoingLight += atmoSheen( wetN, wetV ) * ( ${amount} )${edge ? ` + atmoEdge( wetN, wetV ) * ( ${edge} )` : ''} + atmoLamps( vFogWorld, wetN ) * diffuseColor.rgb;
      if ( ( ${rim} ) > 0.0 ) outgoingLight += atmoRim( wetN, wetV, vFogWorld ) * ( ${rim} );
    #endif
    #include <opaque_fragment>`);
}
/** Surface for the big level materials: full Phong on high, plain diffuse below it, where the wet sheen alone does the shining. */
export function litMaterial(lite: boolean, dense: boolean, phong: THREE.MeshPhongMaterialParameters): THREE.MeshPhongMaterial | THREE.MeshLambertMaterial {
  const m = lite ? new THREE.MeshLambertMaterial({ vertexColors: true }) : new THREE.MeshPhongMaterial({ vertexColors: true, ...phong });
  m.defines = { ATMO_OWN: 1, ...(lite ? { LITE: 1, ...(dense ? { DENSE: 1 } : {}) } : {}) };
  return m;
}
THREE.Material.prototype.onBeforeCompile = function (shader) { bindAtmosphere(shader); };

/** One flat texel, so everything still draws without downloaded assets. */
export function flatTexture(r: number, g: number, b: number, a: number, srgb = false): THREE.DataTexture {
  const t = new THREE.DataTexture(new Uint8Array([r, g, b, a]), 1, 1);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.needsUpdate = true;
  return t;
}
export function setSky(t: THREE.Texture | null): void {
  atmoUniforms.uSky.value = t ?? flatTexture(176, 196, 210, 255, true);
}

/** Lightning, 0..1: for a moment the air itself is brighter. */
export const atmoFlash = { value: 0 };
const honey = new THREE.Color();
/** Copies the live look into the shared uniforms. Called once per frame by the pipeline. */
const TIERS = { low: 0, medium: 1, high: 2 };
export function updateAtmosphere(look: LookParams, tier: QualityTier, time: number): void {
  atmoUniforms.uTier.value = TIERS[tier];
  atmoUniforms.uTime.value = time;
  sunDirection(look, atmoUniforms.uSunDir.value);
  atmoUniforms.uHazeCol.value.set(look.hazeColor).multiplyScalar(1.3 * (1 + 0.55 * atmoFlash.value));
  // The glow is the pale highlight pushed toward honey.
  honey.set(0xffa050);
  atmoUniforms.uGlowCol.value.set(look.highlightTint).lerp(honey, 0.62).multiplyScalar(1.75);
  atmoUniforms.uHazeAmt.value = look.haze;
}
