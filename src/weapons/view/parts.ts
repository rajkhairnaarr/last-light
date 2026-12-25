/**
 * Shared pieces of the view models. A model is built in camera space with the sight line at x = 0, y = 0
 * and the barrel along -Z. Everything is made here in code: shaped plates, tubes, and hands with fingers.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries, toCreasedNormals } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { bindAtmosphere } from '../../render/atmosphere';

export interface WeaponModel {
  /** The gun and the firing hand. */
  body: THREE.BufferGeometry;
  /** Magazine and support hand: they move together in the reload. */
  magazine: THREE.BufferGeometry;
  muzzle: THREE.Vector3;
  scale: number;
  /** Where the gun sits from the eye: at the hip, and aimed (sights on the crosshair). */
  hip: THREE.Vector3;
  aimed: THREE.Vector3;
}

/** Colour and surface. Surfaces: 0 plate steel that wears bright on its edges, 1 round steel, 2 wood, 3 cloth and leather, 4 skin. */
export interface Tone { color: number; kind: 0 | 1 | 2 | 3 | 4 }
const tone = (color: number, kind: Tone['kind']): Tone => ({ color, kind });
export const TONE = {
  steel: tone(0x4b545a, 0), dark: tone(0x353c42, 0), hole: tone(0x090b0d, 3), bright: tone(0x8d969a, 0),
  tube: tone(0x444c52, 1), darkTube: tone(0x262b30, 1), brass: tone(0xa07a35, 1),
  wood: tone(0x7a4524, 2), rag: tone(0x9c2c1c, 3), tape: tone(0x8a7f68, 3),
  glove: tone(0x6b523a, 3), strap: tone(0x3a3028, 3), sleeve: tone(0x4c564e, 3), skin: tone(0xc08a68, 4), scratch: tone(0xb9beba, 1),
} as const;

export type P3 = [number, number, number];

/** Collects coloured parts and merges them into one geometry. */
export function assembly() {
  const parts: THREE.BufferGeometry[] = [];
  const up = new THREE.Vector3(0, 1, 0), dir = new THREE.Vector3(), turn = new THREE.Quaternion();
  function add(g: THREE.BufferGeometry, t: Tone, glow = 0): void {
    const flat = g.index ? g.toNonIndexed() : g;
    if (flat !== g) g.dispose();
    flat.deleteAttribute('uv');
    const n = flat.getAttribute('position').count;
    const c = new THREE.Color(t.color);
    const colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) c.toArray(colors, i * 3);
    flat.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    flat.setAttribute('aGlow', new THREE.BufferAttribute(new Float32Array(n).fill(glow), 1));
    flat.setAttribute('aKind', new THREE.BufferAttribute(new Float32Array(n).fill(t.kind), 1));
    parts.push(flat);
  }
  /** Tapered tube between two points, round ends. */
  function limb(a: P3, b: P3, ra: number, rb: number, t: Tone, glow = 0, sides = 9): void {
    dir.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const length = dir.length();
    turn.setFromUnitVectors(up, dir.normalize());
    const place = (g: THREE.BufferGeometry) => g.applyQuaternion(turn).translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
    add(place(new THREE.CylinderGeometry(rb, ra, length, sides, 1, true)), t, glow);
    add(new THREE.SphereGeometry(ra, sides, 6).translate(...a), t, glow);
    add(new THREE.SphereGeometry(rb, sides, 6).translate(...b), t, glow);
  }
  return {
    /** Bevelled block, centred, optionally pitched about X. `nearEye` parts drop out of the picture when aiming. */
    block(w: number, h: number, d: number, x: number, y: number, z: number, t: Tone, pitch = 0, yaw = 0, nearEye = false, roll = 0): void {
      const r = Math.min(w, h, d) * 0.24;
      add(new RoundedBoxGeometry(w, h, d, 1, r).rotateZ(roll).rotateX(pitch).rotateY(yaw).translate(x, y, z), t, nearEye ? -1 : 0);
    },
    /** A plate cut to an outline seen from the side, points as [z, y], `width` thick and centred on x. */
    plate(outline: [number, number][], width: number, t: Tone, bevel = 0.003, x = 0, nearEye = false): void {
      const shape = new THREE.Shape(outline.map(([z, y]) => new THREE.Vector2(z, y)));
      const g = new THREE.ExtrudeGeometry(shape, { depth: width - bevel * 2, bevelEnabled: true, bevelSize: bevel, bevelThickness: bevel, bevelOffset: -bevel, bevelSegments: 2 });
      g.translate(0, 0, -(width / 2 - bevel)).rotateY(-Math.PI / 2).translate(x, 0, 0);
      add(toCreasedNormals(g, 0.5), t, nearEye ? -1 : 0);
    },
    /** Cylinder lying along Z, optionally tapered toward the muzzle. */
    tube(radius: number, length: number, x: number, y: number, z: number, t: Tone, sides = 14, front = radius): void {
      add(new THREE.CylinderGeometry(radius, front, length, sides).rotateX(Math.PI / 2).translate(x, y, z), t);
    },
    /** Short pin or knob lying along X. */
    pin(radius: number, length: number, x: number, y: number, z: number, t: Tone): void {
      add(new THREE.CylinderGeometry(radius, radius, length, 10).rotateZ(Math.PI / 2).translate(x, y, z), t);
    },
    ring(radius: number, thickness: number, x: number, y: number, z: number, t: Tone): void {
      add(new THREE.TorusGeometry(radius, thickness, 8, 28).translate(x, y, z), t);
    },
    /** A finger through its joints: gloved to the middle joint, bare at the tip. */
    finger(joints: P3[], radius = 0.0095): void {
      const last = joints.length - 1;
      for (let i = 0; i < last; i++) limb(joints[i], joints[i + 1], radius * (1 - i * 0.05), radius * (0.95 - i * 0.05), i === last - 1 ? TONE.skin : TONE.glove);
    },
    limb,
    /** Any other shape, already in place. */
    shape: add,
    /** A sleeve from wrist to elbow with a strapped cuff. It drops out of the picture when aiming. */
    arm(wrist: P3, elbow: P3): void {
      const at = (k: number): P3 => [0, 1, 2].map((i) => wrist[i] + (elbow[i] - wrist[i]) * k) as P3;
      limb(wrist, at(0.2), 0.03, 0.034, TONE.glove, -1, 12);
      limb(at(0.18), at(0.26), 0.037, 0.038, TONE.strap, -1, 12);
      limb(at(0.24), elbow, 0.043, 0.058, TONE.sleeve, -1, 14);
      for (const k of [0.38, 0.55, 0.74]) limb(at(k), at(k + 0.03), 0.047 + k * 0.013, 0.046 + k * 0.013, TONE.sleeve, -1, 14);
    },
    dot(radius: number, x: number, y: number, z: number): void {
      add(new THREE.SphereGeometry(radius, 8, 6).translate(x, y, z), tone(0xff5a1e, 1), 1);
    },
    merge(): THREE.BufferGeometry {
      const merged = mergeGeometries(parts)!;
      for (const p of parts) p.dispose();
      parts.length = 0;
      return merged;
    },
  };
}

const GUN_NOISE = /* glsl */ `
float gHash(vec3 p) { p = fract(p * 0.3183 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float gNoise(vec3 p) {
  vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(gHash(i), gHash(i + vec3(1,0,0)), f.x), mix(gHash(i + vec3(0,1,0)), gHash(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(gHash(i + vec3(0,0,1)), gHash(i + vec3(1,0,1)), f.x), mix(gHash(i + vec3(0,1,1)), gHash(i + vec3(1,1,1)), f.x), f.y), f.z);
}`;

/** What years of salt water and hands have done to each surface, and tonight's rain on top. */
const GUN_SURFACE = /* glsl */ `#include <emissivemap_fragment>
  {
    vec3 an = abs(normalize(vGunN));
    float n1 = gNoise(vGun * 45.0 + 9.0), n2 = gNoise(vGun * 190.0 + 3.0), gloss = 0.2;
    if (vKind < 1.5) {
      // Steel: bare and bright where it is handled, browned where it is not.
      float edge = vKind < 0.5 ? smoothstep(0.02, 0.22, 1.0 - max(an.x, max(an.y, an.z))) : 0.0;
      float hair = smoothstep(0.80, 0.90, gNoise(vGun * vec3(420.0, 420.0, 26.0) + 5.0)) * smoothstep(0.35, 0.7, n1);
      diffuseColor.rgb *= 0.62 + 0.62 * n1 + 0.22 * n2;
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.105, 0.052, 0.027), 0.62 * smoothstep(0.60, 0.82, n1 * 0.7 + n2 * 0.3) * (1.0 - edge));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.36, 0.37, 0.37), clamp(edge * (0.25 + 0.95 * n2) + hair * 0.4, 0.0, 0.85));
      gloss = 0.75 + 0.6 * edge;
    } else if (vKind < 2.5) {
      float grain = gNoise(vGun * vec3(150.0, 150.0, 9.0) + n1 * 2.0), dent = smoothstep(0.70, 0.82, n1);
      diffuseColor.rgb *= 0.42 + 0.85 * grain + 0.25 * n2;
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.35, 0.33, 0.32), dent * 0.7);
      gloss = 0.5;
    } else if (vKind < 3.5) {
      float weave = 0.5 + 0.25 * (sin(vGun.x * 1500.0 + vGun.y * 900.0) + sin(vGun.z * 1500.0 - vGun.y * 900.0));
      diffuseColor.rgb *= (0.55 + 0.7 * n1) * (0.82 + 0.3 * weave * smoothstep(0.0012, 0.0004, fwidth(vGun.z) + fwidth(vGun.y)));
      gloss = 0.10;
    } else {
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.16, 0.095, 0.065), 0.55 * smoothstep(0.45, 0.8, n1));
      gloss = 0.3;
    }
    // Rain standing in beads.
    float bead = vKind < 2.5 ? smoothstep(0.66, 0.76, gNoise(vGun * 260.0)) * smoothstep(-0.2, 0.5, vGunN.y) : 0.0;
    normal = normalize(normal - vec3(dFdx(bead), dFdy(bead), 0.0) * 0.55);
    specularStrength = gloss + bead;
    diffuseColor.rgb *= 1.0 - 0.25 * bead;
    #ifdef USE_FOG
      // The burning end of the sky lies along the wet steel.
      vec3 gn = inverseTransformDirection(normal, viewMatrix), gv = normalize(vFogWorld - cameraPosition), gr = reflect(gv, gn);
      float gf = 0.05 + 0.60 * pow(1.0 - max(dot(-gv, gn), 0.0), 3.0);
      totalEmissiveRadiance += atmoHaze(gr) * smoothstep(-0.35, 0.45, gr.y) * gf * (gloss + bead) * 0.62;
    #endif
  }
  totalEmissiveRadiance += diffuseColor.rgb * vGlow * 4.0;
  // Sunset on the top faces and round the edges, so the gun never reads as a flat black shape.
  float top = max(normal.y, 0.0), rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
  totalEmissiveRadiance += vec3(1.0, 0.55, 0.24) * (0.05 * top * top + 0.13 * rim * rim * rim) + diffuseColor.rgb * vec3(0.20, 0.22, 0.25);`;

/**
 * Draws a material in the nearest sliver of the depth range, so the weapon never
 * sinks into a wall, yet still hides its own far parts and shares the one HDR target.
 * With `gun`, also the worn surfaces, the lit dot and the forearms that leave when aiming.
 */
export function inFront<T extends THREE.Material>(material: T, gun?: { aim: THREE.IUniform<number> }): T {
  material.onBeforeCompile = (shader) => {
    bindAtmosphere(shader);
    shader.vertexShader = shader.vertexShader.replace(
      '#include <project_vertex>',
      '#include <project_vertex>\n  gl_Position.z = (gl_Position.z + gl_Position.w) * 0.02 - gl_Position.w;',
    );
    if (!gun) return;
    shader.uniforms.uAim = gun.aim;
    const between = 'varying float vGlow, vKind;\nvarying vec3 vGun, vGunN;\n';
    shader.vertexShader = `attribute float aGlow, aKind;\nuniform float uAim;\n${between}` + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n  vGlow = max(aGlow, 0.0); vKind = aKind; vGun = position; vGunN = objectNormal;\n  if (aGlow < 0.0) transformed.y -= uAim * 0.45;');
    shader.fragmentShader = shader.fragmentShader
      .replace('#include <common>', `#include <common>\n${between}${GUN_NOISE}`)
      .replace('#include <emissivemap_fragment>', GUN_SURFACE);
  };
  material.customProgramCacheKey = () => (gun ? 'viewmodel-gun' : 'viewmodel');
  return material;
}
