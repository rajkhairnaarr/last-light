import * as THREE from 'three';
import { BLADE, NEAR, bladeMaterial, buildBlade, buildFlames, buildHilt, fireUniforms } from '../weapons/view/sword';
import { bindAtmosphere } from './atmosphere';
import { HERO } from './heroData';
import { rockRelief } from './relief';

/**
 * The one who carries the sword, seen from outside: for the title and the films, never in play. A posed skeleton,
 * a cloak and a tabard of real cloth, and the burning blade with the track it leaves in the air.
 */
type V3 = readonly [number, number, number];
/** Directions in the frame of the hips: x to the figure's left, y up, z ahead. Angles in radians: pitch (ahead is plus), turn (left is plus), tilt. */
export interface HeroPose {
  hips: V3; spine: V3; head: V3;
  armL: readonly [V3, V3]; armR: readonly [V3, V3]; legL: readonly [V3, V3, V3]; legR: readonly [V3, V3, V3];
  blade: V3;
}
const stand: HeroPose = {
  hips: [0, 0, 0], spine: [0.02, 0, 0], head: [0, 0, 0],
  armL: [[0.34, -0.94, 0], [0.2, -0.95, 0.25]], armR: [[-0.4, -0.9, 0.0], [-0.3, -0.92, 0.25]],
  legL: [[0.12, -0.99, 0.05], [0.05, -1, -0.06], [0.2, -0.25, 1]], legR: [[-0.13, -0.98, -0.04], [-0.06, -0.99, -0.1], [-0.25, -0.25, 1]], blade: [-0.35, -0.8, 0.5],
};
export const POSES = {
  stand,
  /** In the air, upright, one knee a little up, the sword held away from the body. */
  hover: { ...stand, hips: [0.06, 0, 0], spine: [-0.08, 0, 0], head: [0.08, 0, 0], armL: [[0.62, -0.78, -0.05], [0.45, -0.85, 0.3]], armR: [[-0.72, -0.68, -0.1], [-0.66, -0.7, 0.28]],
    legL: [[0.1, -0.9, 0.42], [0.02, -0.92, -0.4], [0.05, -0.9, 0.45]], legR: [[-0.1, -0.99, 0.02], [-0.03, -0.95, -0.3], [-0.08, -0.93, 0.35]], blade: [-0.75, -0.45, 0.5] } as HeroPose,
  /** Flat out through the air, sword trailing. */
  fly: { ...stand, hips: [1.28, 0, 0], spine: [-0.12, 0, 0], head: [-0.75, 0, 0], armL: [[0.55, -0.82, -0.2], [0.3, -0.95, -0.1]], armR: [[-0.62, -0.72, -0.3], [-0.45, -0.88, -0.1]],
    legL: [[0.08, -0.99, -0.02], [0.03, -0.97, -0.22], [0.02, -1, 0.1]], legR: [[-0.1, -0.96, 0.24], [-0.03, -0.9, -0.42], [-0.02, -1, 0.05]], blade: [-0.35, -0.93, -0.15] } as HeroPose,
  /** Falling on them, sword behind the head. */
  dive: { ...stand, hips: [0.75, 0.15, 0], spine: [-0.32, -0.25, 0], head: [-0.4, 0.1, 0], armL: [[0.6, -0.25, 0.72], [0.35, 0.1, 0.92]], armR: [[-0.62, 0.74, -0.15], [-0.15, 0.72, -0.62]],
    legL: [[0.12, -0.72, 0.68], [0.05, -0.82, -0.56], [0.05, -0.9, 0.3]], legR: [[-0.12, -0.96, -0.2], [-0.05, -0.8, -0.58], [-0.05, -1, -0.1]], blade: [0.25, 0.1, -0.95] } as HeroPose,
  /** The cut has gone through: low, wide, blade out to the left. */
  cut: { ...stand, hips: [0.62, 0.35, 0], spine: [0.22, 0.5, 0], head: [-0.45, -0.5, 0], armL: [[0.72, -0.5, -0.45], [0.7, -0.3, -0.6]], armR: [[0.1, -0.55, 0.82], [0.75, -0.35, 0.5]],
    legL: [[0.2, -0.45, 0.87], [0.02, -0.98, -0.15], [0.1, -0.35, 0.93]], legR: [[-0.3, -0.72, -0.62], [-0.05, -0.55, -0.83], [-0.1, -0.8, 0.2]], blade: [0.9, -0.15, 0.1] } as HeroPose,
  /** Down on one knee, blade point on the ground. */
  kneel: { ...stand, hips: [0.16, 0, 0], spine: [0.3, 0, 0], head: [0.42, 0, 0], armL: [[0.42, -0.8, 0.42], [-0.1, -0.35, 0.93]], armR: [[-0.45, -0.7, 0.55], [0.25, -0.1, 0.96]],
    legL: [[0.2, -0.12, 0.97], [0.0, -0.99, -0.05], [0.1, -0.1, 1]], legR: [[-0.12, -0.99, 0.1], [-0.02, -0.12, -0.99], [0, -0.9, -0.35]], blade: [0.05, -1, 0.1] } as HeroPose,
  /** The blade held up to heaven. */
  raise: { ...stand, hips: [-0.04, 0, 0], spine: [-0.16, -0.1, 0], head: [-0.38, 0, 0], armL: [[0.55, -0.82, -0.1], [0.4, -0.9, 0.15]], armR: [[-0.32, 0.92, 0.2], [-0.08, 0.98, 0.12]],
    legL: [[0.12, -0.97, 0.2], [0.04, -0.96, -0.28], [0.08, -0.85, 0.5]], legR: [[-0.12, -0.99, 0], [-0.04, -0.98, -0.18], [-0.1, -0.88, 0.45]], blade: [0.02, 1, 0.08] } as HeroPose,
} satisfies Record<string, HeroPose>;

const PARENT: Record<string, string> = { spine: 'hips', chest: 'spine', neck: 'chest', head: 'neck' };
for (const s of 'LR') Object.assign(PARENT, { [`collar${s}`]: 'chest', [`arm${s}`]: `collar${s}`, [`fore${s}`]: `arm${s}`, [`hand${s}`]: `fore${s}`, [`thigh${s}`]: 'hips', [`shin${s}`]: `thigh${s}`, [`foot${s}`]: `shin${s}` });
const bytes = (s: string) => Uint8Array.from(atob(s), (c) => c.charCodeAt(0)).buffer;
const vec = (a: V3) => new THREE.Vector3(a[0], a[1], a[2]);
const joint = (b: string) => vec(HERO.joints[b]);

function bodyGeometry(): THREE.BufferGeometry {
  const g = new THREE.BufferGeometry(), at = new Int16Array(bytes(HERO.at)), n = HERO.points, bone = new Uint8Array(bytes(HERO.bone)), w = new Uint8Array(bytes(HERO.weight));
  const four = (from: Uint8Array) => { const a = new Uint8Array(n * 4); for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) a[i * 4 + k] = from[i * 3 + k]; return a; };
  g.setAttribute('position', new THREE.BufferAttribute(Float32Array.from(at, (v) => v / 8000), 3));
  g.setAttribute('normal', new THREE.BufferAttribute(new Int8Array(bytes(HERO.face)), 3, true));
  g.setAttribute('aKind', new THREE.BufferAttribute(Float32Array.from(new Uint8Array(bytes(HERO.kind))), 1));
  g.setAttribute('skinIndex', new THREE.BufferAttribute(four(bone), 4));
  g.setAttribute('skinWeight', new THREE.BufferAttribute(four(w), 4, true));
  g.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(HERO.index)), 1));
  return g;
}

/** Steel, gold, leather and wool, wet, under a storm. `cloth`: only wool, with a torn gold hem from uv. */
function heroMaterial(cloth: boolean, blade: THREE.IUniform<THREE.Vector4>): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide });
  m.onBeforeCompile = (shader) => {
    bindAtmosphere(shader);
    shader.uniforms.uGrain = { value: rockRelief() };
    shader.uniforms.uBlade = blade;
    shader.vertexShader = `${cloth ? 'varying vec2 vCloth;' : 'attribute float aKind;'} varying float vKind; varying vec3 vRest, vWhere;\n` + shader.vertexShader
      .replace('#include <begin_vertex>', `#include <begin_vertex>\n${cloth ? 'vKind = 4.0; vCloth = uv; vRest = vec3(uv * vec2(1.3, 1.5), 0.0);' : 'vKind = aKind; vRest = position;'}`)
      .replace('#include <project_vertex>', '#include <project_vertex>\nvWhere = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    shader.fragmentShader = `${cloth ? 'varying vec2 vCloth;' : ''} varying float vKind; varying vec3 vRest, vWhere; uniform sampler2D uGrain; uniform vec4 uBlade;\n` + shader.fragmentShader
      .replace('#include <color_fragment>', `
        float grain = texture2D(uGrain, vRest.xy * 1.6 + vRest.z).a, fine = texture2D(uGrain, vec2(vRest.x + vRest.z, vRest.y * 0.4) * 5.0).b;
        float steel = step(0.5, vKind) * step(vKind, 1.5), gold = step(1.5, vKind) * step(vKind, 2.5), flesh = step(2.5, vKind) * step(vKind, 3.5), wool = step(3.5, vKind);
        ${cloth ? `
        // Torn along the bottom, threadbare near it, and a band of gold thread above the tear.
        float torn = vCloth.y + (texture2D(uGrain, vec2(vCloth.x * 0.9, 0.2)).a - 0.5) * 0.22 + (texture2D(uGrain, vec2(vCloth.x * 4.0, vCloth.y)).b - 0.5) * 0.09;
        if (torn > 0.965) discard;
        gold = max(smoothstep(0.012, 0.006, abs(vCloth.x - 0.03)), smoothstep(0.012, 0.006, abs(vCloth.x - 0.97)));
        wool = 1.0 - gold;` : ''}
        diffuseColor.rgb = vec3(0.030, 0.034, 0.046) * (0.7 + 0.6 * grain);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.20, 0.225, 0.26) * (0.45 + 0.9 * grain) * (1.0 - 0.4 * smoothstep(0.55, 0.8, fine)), steel);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.36, 0.10) * (0.6 + 0.6 * grain), gold);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012, 0.012, 0.016), flesh);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.026, 0.045, 0.105) * (0.65 + 0.8 * fine), wool);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = 0.85 - 0.5 * steel - 0.5 * gold + 0.2 * (grain - 0.5);')
      .replace('#include <opaque_fragment>', `
        vec3 eye = normalize(vViewPosition), nW = inverseTransformDirection(normal, viewMatrix), vW = inverseTransformDirection(eye, viewMatrix);
        vec3 bounce = normalize(reflect(-vW, nW) + vec3(0.0, (fine - 0.5) * 0.14, 0.0)); float edge = 1.0 - max(dot(normal, eye), 0.0), metal = max(steel, gold);
        vec3 mirror = mix(vec3(0.012, 0.022, 0.045), atmoHazeG(normalize(vec3(bounce.x, max(bounce.y, 0.0), bounce.z)), 1.0) * 1.3, smoothstep(-0.10, 0.06, bounce.y));
        mirror = mix(mirror, vec3(0.05, 0.10, 0.24), smoothstep(0.10, 0.5, bounce.y) * 0.85);
        float gloss = mix(0.03, 0.45, metal) * (1.0 - flesh);
        outgoingLight += mirror * mix(vec3(1.0), vec3(1.5, 0.95, 0.4), gold) * (gloss + (0.9 * metal + 0.10) * edge * edge * edge * edge * (1.0 - flesh)) * (0.7 + 0.6 * grain);
        outgoingLight += diffuseColor.rgb * vec3(0.30, 0.46, 0.62) * (0.2 + 0.6 * max(nW.y, 0.0));
        // The storm behind draws the outline, and the burning blade lights whoever holds it.
        outgoingLight += vec3(0.10, 0.17, 0.30) * edge * edge * edge * (1.0 - flesh) * 0.8;
        vec3 toFire = uBlade.xyz - vWhere; float near = dot(toFire, toFire), warm = uBlade.w * (0.35 + 0.65 * max(dot(nW, toFire) / sqrt(near + 0.01), 0.0)) / (0.25 + near);
        outgoingLight += (diffuseColor.rgb * 5.0 + vec3(0.30) * metal * (0.3 + edge)) * vec3(1.0, 0.47, 0.13) * warm;
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => `hero-${cloth}`;
  return m;
}

/** Cloth: points joined by threads, pushed by the wind and kept off the body. */
class Cloth {
  readonly mesh: THREE.Mesh;
  private readonly p: Float32Array;
  private readonly o: Float32Array;
  private readonly rest: number[] = [];
  private readonly pairs: number[] = [];
  constructor(private readonly cols: number, private readonly rows: number, private readonly place: (u: number, v: number) => THREE.Vector3, private readonly pinRows: number, material: THREE.Material) {
    const g = new THREE.PlaneGeometry(1, 1, cols - 1, rows - 1), uv = g.getAttribute('uv');
    for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i));
    this.p = (g.getAttribute('position') as THREE.BufferAttribute).array as Float32Array;
    this.o = new Float32Array(this.p.length);
    const at = Array.from({ length: cols * rows }, (_, i) => place((i % cols) / (cols - 1), Math.floor(i / cols) / (rows - 1)));
    const join = (a: number, b: number) => { this.pairs.push(a, b); this.rest.push(at[a].distanceTo(at[b])); };
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const i = y * cols + x;
      if (x + 1 < cols) join(i, i + 1);
      if (y + 1 < rows) join(i, i + cols);
      if (x + 1 < cols && y + 1 < rows) { join(i, i + cols + 1); join(i + 1, i + cols); }
      if (y + 2 < rows) join(i, i + 2 * cols);
      if (x + 2 < cols) join(i, i + 2);
    }
    this.mesh = new THREE.Mesh(g, material);
    this.mesh.frustumCulled = false;
  }
  /** Lays the cloth out afresh behind the body. */
  reset(at: THREE.Matrix4): void {
    for (let i = 0; i < this.cols * this.rows; i++) this.place((i % this.cols) / (this.cols - 1), Math.floor(i / this.cols) / (this.rows - 1)).applyMatrix4(at).toArray(this.p, i * 3);
    this.o.set(this.p);
  }
  step(h: number, at: THREE.Matrix4, wind: THREE.Vector3, time: number, balls: Float32Array): void {
    const { p, o, cols, rows, pairs, rest } = this, v = new THREE.Vector3();
    for (let i = 0; i < cols * rows; i++) {
      const k = i * 3, row = Math.floor(i / cols);
      if (row < this.pinRows) { this.place((i % cols) / (cols - 1), row / (rows - 1)).applyMatrix4(at).toArray(p, k); continue; }
      const gust = 0.62 + 0.38 * Math.sin(time * 5.1 + p[k] * 2.3 + p[k + 1] * 1.7) + 0.35 * Math.sin(time * 9.7 - p[k + 2] * 3.1 + row * 0.5), side = Math.sin(time * 7.3 + row * 0.55 + (i % cols) * 0.4) * 0.35;
      for (let c = 0; c < 3; c++) {
        const w = wind.getComponent(c), was = p[k + c], speed = (was - o[k + c]) / h, push = (w * gust + (c === 0 ? wind.z : c === 2 ? -wind.x : 0.6 * wind.length()) * side - speed) * 2.6;
        p[k + c] += (was - o[k + c]) * 0.985 + (push + (c === 1 ? -9.8 : 0)) * h * h;
        o[k + c] = was;
      }
    }
    for (let n = 0; n < 9; n++) {
      for (let j = 0; j < rest.length; j++) {
        const a = pairs[j * 2] * 3, b = pairs[j * 2 + 1] * 3, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], len = Math.sqrt(x * x + y * y + z * z) || 1e-6;
        const fixA = a < this.pinRows * cols * 3 ? 0 : 1, fixB = b < this.pinRows * cols * 3 ? 0 : 1; if (!(fixA + fixB)) continue;
        const f = (len - rest[j]) / len / (fixA + fixB) * (len > rest[j] ? 1 : 0.25);
        p[a] += x * f * fixA; p[a + 1] += y * f * fixA; p[a + 2] += z * f * fixA; p[b] -= x * f * fixB; p[b + 1] -= y * f * fixB; p[b + 2] -= z * f * fixB;
      }
      if (n % 3 === 2) for (let i = this.pinRows * cols; i < cols * rows; i++) for (let b = 0; b < balls.length; b += 4) {
        const k = i * 3; v.set(p[k] - balls[b], p[k + 1] - balls[b + 1], p[k + 2] - balls[b + 2]);
        const d = v.length(); if (d < balls[b + 3]) { v.multiplyScalar(balls[b + 3] / (d || 1e-6)); p[k] = balls[b] + v.x; p[k + 1] = balls[b + 1] + v.y; p[k + 2] = balls[b + 2] + v.z; }
      }
    }
  }
  show(): void { this.mesh.geometry.getAttribute('position').needsUpdate = true; this.mesh.geometry.computeVertexNormals(); }
}

const TRACK = 22;
export function createHero() {
  const group = new THREE.Group(), root = new THREE.Group(), fire = fireUniforms(), blade = { value: new THREE.Vector4(0, 0, 0, 0) };
  group.name = 'hero';
  const bones = HERO.bones.map((n) => { const b = new THREE.Bone(); b.name = n; return b; }), by = new Map(bones.map((b) => [b.name, b]));
  for (const b of bones) { const up = by.get(PARENT[b.name] ?? ''); b.position.copy(joint(b.name)); if (up) { b.position.sub(joint(up.name)); up.add(b); } else root.add(b); }
  const body = new THREE.SkinnedMesh(bodyGeometry(), heroMaterial(false, blade));
  body.frustumCulled = false;
  root.add(body);
  root.updateMatrixWorld(true);
  body.bind(new THREE.Skeleton(bones));
  group.add(root);
  // The sword, sized for a hero.
  const sword = new THREE.Group(), clear = <T extends THREE.Material>(m: T): T => { const s = m as unknown as THREE.ShaderMaterial; s.vertexShader = s.vertexShader.replace(NEAR, ''); return m; };
  const flames = buildFlames(fire); clear(flames.material as THREE.Material);
  sword.add(new THREE.Mesh(buildHilt(false), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.2, emissive: 0x402008 })), new THREE.Mesh(buildBlade(), clear(bladeMaterial(fire))), flames);
  sword.scale.setScalar(1.22);
  group.add(sword);
  // The track of fire the blade leaves.
  const track = new THREE.BufferGeometry(), old = new Float32Array(TRACK * 6), age = new Float32Array(TRACK * 4);
  for (let i = 0; i < TRACK; i++) age.set([i / (TRACK - 1), 0, i / (TRACK - 1), 1], i * 4);
  track.setAttribute('position', new THREE.BufferAttribute(old, 3)); track.setAttribute('uv', new THREE.BufferAttribute(age, 2));
  track.setIndex(Array.from({ length: TRACK - 1 }, (_, i) => [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2]).flat());
  const speed = { value: 0 }, trail = new THREE.Mesh(track, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { ...fire, uSpeed: speed },
    vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 vU; uniform float uTime, uSpeed; uniform sampler2D uNoise; void main() {
      float n = texture2D(uNoise, vec2(vU.x * 0.7 - uTime * 0.3, vU.y * 0.5 + uTime * 0.2)).a, left = 1.0 - vU.x, body = smoothstep(0.1, 0.8, left * (0.35 + 0.9 * vU.y) + (n - 0.5) * 1.1);
      vec3 c = mix(vec3(1.4, 0.22, 0.02), vec3(3.2, 1.7, 0.55), body) * body * left + vec3(4.0, 3.0, 1.8) * smoothstep(0.93, 1.0, vU.y) * left * left;
      gl_FragColor = vec4(c * 0.7 * uSpeed, 1.0); }`,
  }));
  trail.frustumCulled = false; trail.renderOrder = 15;
  // Cloak from shoulder to shoulder, round the back of the neck. Tabard from the belt. Both in the rest frame of their bone.
  const wool = heroMaterial(true, blade), chest = joint('chest'), hips = joint('hips');
  const cloak = new Cloth(19, 26, (u, v) => { const a = (u - 0.5) * 2, w = 0.215 + 0.42 * v; return new THREE.Vector3(a * w, 1.555 - 0.035 * a * a - 1.42 * v, -0.085 + 0.10 * a * a * (1 - v) - 0.12 * v).sub(chest); }, 1, wool);
  const tabard = new Cloth(9, 14, (u, v) => { const a = (u - 0.5) * 2; return new THREE.Vector3(a * (0.125 + 0.05 * v), 1.05 - 0.78 * v, 0.125 - 0.035 * a * a + 0.03 * v).sub(hips); }, 1, wool);
  const world = new THREE.Group(); world.name = 'hero-cloth'; world.add(cloak.mesh, tabard.mesh, trail);

  const inv = new THREE.Quaternion(), q = new THREE.Quaternion(), e = new THREE.Euler(), a = new THREE.Vector3(), b = new THREE.Vector3(), turned = new Map<string, THREE.Quaternion>();
  const GRIP_AT = vec(HERO.grip.at as unknown as V3), ALONG = vec(HERO.grip.along as unknown as V3), balls = new Float32Array(26 * 4), wind = new THREE.Vector3(), was = new THREE.Vector3();
  const at: HeroPose = structuredClone(POSES.stand) as HeroPose;
  let time = 0, fresh = true;
  /** Sets a bone's turn in the frame of the hips. */
  const turn = (n: string, full: THREE.Quaternion) => { turned.set(n, full.clone()); const up = turned.get(PARENT[n] ?? ''); by.get(n)!.quaternion.copy(full); if (up) by.get(n)!.quaternion.premultiply(inv.copy(up).invert()); };
  const aim = (n: string, next: string, d: V3, base: THREE.Quaternion) => turn(n, q.setFromUnitVectors(a.copy(joint(next)).sub(joint(n)).normalize().applyQuaternion(base), b.set(d[0], d[1], d[2]).normalize()).multiply(base));
  const apply = () => {
    const none = new THREE.Quaternion(), lean = (v: V3, k = 1) => new THREE.Quaternion().setFromEuler(e.set(v[0] * k, v[1] * k, v[2] * k, 'YXZ'));
    by.get('hips')!.quaternion.copy(lean(at.hips)); turned.set('hips', none);
    turn('spine', lean(at.spine, 0.5)); const up = lean(at.spine); turn('chest', up);
    const look = lean(at.head), half = lean(at.head, 0.5).premultiply(up); turn('neck', half); turn('head', look.premultiply(up));
    for (const s of ['L', 'R'] as const) {
      const arm = s === 'L' ? at.armL : at.armR, leg = s === 'L' ? at.legL : at.legR;
      // The shoulder rises with the arm.
      const lift = Math.max(0, arm[0][1] + 0.4) * 0.35; turn(`collar${s}`, new THREE.Quaternion().setFromAxisAngle(a.set(0, 0, 1), s === 'L' ? lift : -lift).premultiply(up));
      aim(`arm${s}`, `fore${s}`, arm[0], turned.get(`collar${s}`)!); aim(`fore${s}`, `hand${s}`, arm[1], turned.get(`arm${s}`)!);
      if (s === 'L') turn('handL', turned.get('foreL')!);
      else { const f = turned.get('foreR')!; turn('handR', q.setFromUnitVectors(a.copy(ALONG).normalize().applyQuaternion(f), b.set(...at.blade).normalize()).multiply(f)); }
      aim(`thigh${s}`, `shin${s}`, leg[0], none); aim(`shin${s}`, `foot${s}`, leg[1], turned.get(`thigh${s}`)!); aim(`foot${s}`, `toe${s}`, leg[2], turned.get(`shin${s}`)!);
    }
  };
  const mix = (x: HeroPose, y: HeroPose, k: number) => {
    const m = (p: V3, r: V3) => [0, 1, 2].map((i) => p[i] + (r[i] - p[i]) * k) as unknown as V3;
    at.hips = m(x.hips, y.hips); at.spine = m(x.spine, y.spine); at.head = m(x.head, y.head); at.blade = m(x.blade, y.blade);
    for (const l of ['armL', 'armR', 'legL', 'legR'] as const) (at as unknown as Record<string, V3[]>)[l] = x[l].map((p, i) => m(p, y[l][i]));
  };
  const ball = (i: number, from: string, to: string, k: number, r: number) => { a.setFromMatrixPosition(by.get(from)!.matrixWorld).lerp(b.setFromMatrixPosition(by.get(to)!.matrixWorld), k); balls.set([a.x, a.y, a.z, r], i * 4); };
  return {
    /** The figure, and the things that live in world space. Add both to the scene. */
    group, world,
    /** Between two poses, 0..1. */
    pose(x: HeroPose, y: HeroPose = x, k = 0) { mix(x, y, k); },
    /** The cloth starts again behind the body. */
    reset() { fresh = true; },
    /** Move `group` first. `air`: wind in metres a second. `heat`: 0 out, 1 burning. */
    update(dt: number, air: THREE.Vector3, heat = 1) {
      apply();
      group.updateMatrixWorld(true);
      const hand = by.get('handR')!;
      a.copy(GRIP_AT).sub(joint('handR')).applyMatrix4(hand.matrixWorld); hand.getWorldQuaternion(q); group.getWorldQuaternion(inv).invert();
      sword.position.copy(group.worldToLocal(a)); sword.quaternion.copy(inv).multiply(q).multiply(new THREE.Quaternion().setFromUnitVectors(b.set(0, 1, 0), ALONG.clone().normalize()));
      sword.updateMatrixWorld(true);
      time += dt; fire.uTime.value = time; fire.uHeat.value = heat * 1.2;
      sword.children[1].visible = heat > 0.05; flames.visible = heat > 0.05;
      const low = new THREE.Vector3(0, BLADE.from + 0.3, 0).applyMatrix4(sword.matrixWorld), tip = new THREE.Vector3(0, BLADE.to, 0).applyMatrix4(sword.matrixWorld);
      if (fresh) for (let i = 0; i < TRACK; i++) { low.toArray(old, i * 6); tip.toArray(old, i * 6 + 3); }
      const v = dt > 0 ? tip.distanceTo(was.fromArray(old, 3)) / dt : 0; speed.value += (Math.min(1, Math.max(0, v - 5) / 14) * heat - speed.value) * Math.min(1, dt * 14);
      if (dt > 0) { old.copyWithin(6, 0, (TRACK - 1) * 6); low.toArray(old, 0); tip.toArray(old, 3); track.getAttribute('position').needsUpdate = true; }
      blade.value.set((low.x + tip.x) / 2, (low.y + tip.y) / 2, (low.z + tip.z) / 2, 0.55 * heat * (0.9 + 0.1 * Math.sin(time * 23)));
      let n = 0;
      for (let i = 0; i < 4; i++) ball(n++, 'hips', 'neck', i / 3.6, 0.165); for (const s of 'LR') { ball(n++, 'chest', `arm${s}`, 0.85, 0.12); for (let i = 0; i < 5; i++) { ball(n++, `thigh${s}`, `shin${s}`, i / 5, 0.105 - i * 0.006); ball(n++, `shin${s}`, `foot${s}`, i / 4.5, 0.085); } }
      const mc = by.get('chest')!.matrixWorld, mh = by.get('hips')!.matrixWorld;
      if (fresh) { cloak.reset(mc); tabard.reset(mh); }
      const count = fresh ? 90 : Math.max(1, Math.round(dt * 240)), h = fresh ? 1 / 240 : dt / count; fresh = false;
      if (h > 0) for (let i = 0; i < count; i++) { wind.copy(air); cloak.step(h, mc, wind, time + i * h, balls); tabard.step(h, mh, wind, time + i * h, balls); }
      cloak.show(); tabard.show();
    },
    dispose() { for (const g of [group, world]) g.traverse((o) => { const m = o as THREE.Mesh; m.geometry?.dispose(); (m.material as THREE.Material | undefined)?.dispose?.(); }); },
  };
}
export type Hero = ReturnType<typeof createHero>;
