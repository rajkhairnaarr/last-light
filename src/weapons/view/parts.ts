/**
 * Shared pieces of the placeholder view models. A model is built in camera
 * space with the sight line at x = 0, y = 0 and the barrel along -Z.
 */
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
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

export const TONE = {
  steel: 0x3a444c, edge: 0x66737b, black: 0x1d2327, grip: 0x2b2925, sand: 0x857a5c,
  glove: 0x40382f, sleeve: 0x4d5450,
} as const;

/** Collects coloured parts and merges them into one geometry. */
export function assembly() {
  const parts: THREE.BufferGeometry[] = [];
  function add(g: THREE.BufferGeometry, color: number, glow = 0): void {
    const flat = g.index ? g.toNonIndexed() : g;
    if (flat !== g) g.dispose();
    flat.deleteAttribute('uv');
    const n = flat.getAttribute('position').count;
    const c = new THREE.Color(color);
    const colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) c.toArray(colors, i * 3);
    flat.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    flat.setAttribute('aGlow', new THREE.BufferAttribute(new Float32Array(n).fill(glow), 1));
    parts.push(flat);
  }
  return {
    /** Bevelled block, centred, optionally pitched about X. */
    block(w: number, h: number, d: number, x: number, y: number, z: number, color: number, pitch = 0, yaw = 0, nearEye = false): void {
      const r = Math.min(w, h, d) * 0.28;
      add(new RoundedBoxGeometry(w, h, d, 2, r).rotateX(pitch).rotateY(yaw).translate(x, y, z), color, nearEye ? -1 : 0);
    },
    /** Cylinder lying along Z. */
    tube(radius: number, length: number, x: number, y: number, z: number, color: number, sides = 12): void {
      add(new THREE.CylinderGeometry(radius, radius, length, sides).rotateX(Math.PI / 2).translate(x, y, z), color);
    },
    ring(radius: number, thickness: number, x: number, y: number, z: number, color: number): void {
      add(new THREE.TorusGeometry(radius, thickness, 8, 24).translate(x, y, z), color);
    },
    /** A forearm. Like the parts marked `nearEye`, it drops out of the picture when aiming. */
    arm(w: number, h: number, d: number, x: number, y: number, z: number, pitch: number, yaw: number): void {
      const r = Math.min(w, h, d) * 0.28;
      add(new RoundedBoxGeometry(w, h, d, 2, r).rotateX(pitch).rotateY(yaw).translate(x, y, z), TONE.sleeve, -1);
    },
    dot(radius: number, x: number, y: number, z: number): void {
      add(new THREE.SphereGeometry(radius, 8, 6).translate(x, y, z), 0xff5a1e, 1);
    },
    merge(): THREE.BufferGeometry {
      const merged = mergeGeometries(parts)!;
      for (const p of parts) p.dispose();
      parts.length = 0;
      return merged;
    },
  };
}

/**
 * Draws a material in the nearest sliver of the depth range, so the weapon never
 * sinks into a wall, yet still hides its own far parts and shares the one HDR target.
 * With `gun`, also the lit dot, a warm edge light and the forearms that leave when aiming.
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
    shader.vertexShader = 'attribute float aGlow;\nuniform float uAim;\nvarying float vGlow;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n  vGlow = max(aGlow, 0.0);\n  if (aGlow < 0.0) transformed.y -= uAim * 0.45;');
    shader.fragmentShader = 'varying float vGlow;\n' + shader.fragmentShader.replace(
      '#include <emissivemap_fragment>', `#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * vGlow * 4.0;
  // Sunset on the top faces and round the edges, so the gun never reads as a flat black shape.
  float top = max(normal.y, 0.0);
  float rim = 1.0 - abs(dot(normal, normalize(vViewPosition)));
  totalEmissiveRadiance += vec3(1.0, 0.55, 0.24) * (0.09 * top * top + 0.22 * rim * rim * rim);`);
  };
  material.customProgramCacheKey = () => (gun ? 'viewmodel-gun' : 'viewmodel');
  return material;
}
