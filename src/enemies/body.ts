import * as THREE from 'three';
import { ConvexGeometry } from 'three/addons/geometries/ConvexGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { bindAtmosphere } from '../render/atmosphere';

/**
 * The machine: a tall steel frame on backward-bent legs, pale cold plates over black joints, a wasp waist, and one
 * lit slit where a face would be. Warm light means people, cold light means these. BodyPose in, BodyPoints out:
 * the rest of the enemy code only knows those two.
 */
export interface BodyPose {
  readonly position: THREE.Vector3;
  yaw: number;
  /** World positions of the two soles. */
  readonly feet: [THREE.Vector3, THREE.Vector3];
  /** 0 standing .. 1 crouched. */
  crouch: number;
  /** 0 rifle low across the body .. 1 shouldered. */
  aim: number;
  /** Elevation of the aimed rifle. */
  aimPitch: number;
  /** 0 walk .. 1 run. */
  run: number;
  /** Jolts, 1 at the hit and decaying to 0. */
  flinch: number;
  stagger: number;
  recoil: number;
  /** Seconds since death, or -1 while alive. */
  dead: number;
  /** Horizontal direction the body falls. */
  readonly fall: THREE.Vector3;
  /** 1 solid .. 0 gone. */
  fade: number;
  /** 1 for an armoured unit. */
  heavy: number;
}

export interface BodyPoints {
  readonly hips: THREE.Vector3;
  readonly knees: THREE.Vector3;
  readonly chest: THREE.Vector3;
  readonly neck: THREE.Vector3;
  readonly head: THREE.Vector3;
  readonly muzzle: THREE.Vector3;
}

export const createBodyPose = (): BodyPose => ({
  position: new THREE.Vector3(), yaw: 0, feet: [new THREE.Vector3(), new THREE.Vector3()],
  crouch: 0, aim: 0, aimPitch: 0, run: 0, flinch: 0, stagger: 0, recoil: 0, dead: -1, fall: new THREE.Vector3(0, 0, 1), fade: 1, heavy: 0,
});
export const createBodyPoints = (): BodyPoints => ({
  hips: new THREE.Vector3(), knees: new THREE.Vector3(), chest: new THREE.Vector3(),
  neck: new THREE.Vector3(), head: new THREE.Vector3(), muzzle: new THREE.Vector3(),
});

const SEG = 0, CHUNK = 1, ORB = 2, GUN = 3, MARK = 4, SHADOW = 5, HALO = 6;
/** Instances of each part per body. Every body writes all of them, in the same order: the tones depend on it. */
const PER_BODY = [12, 18, 6, 1, 5, 1, 1];
/** Seconds the fall takes. */
export const FALL_TIME = 0.7;

function chamferBox(c: number): THREE.BufferGeometry {
  const pts: THREE.Vector3[] = [], a = 0.5, b = 0.5 - c;
  for (const x of [-1, 1]) for (const y of [-1, 1]) for (const z of [-1, 1]) {
    pts.push(new THREE.Vector3(x * a, y * b, z * b), new THREE.Vector3(x * b, y * a, z * b), new THREE.Vector3(x * b, y * b, z * a));
  }
  return new ConvexGeometry(pts);
}

/** Their weapon, along -z, grip at the origin: two rails and a slab, nothing made for a hand. */
function rifle(): THREE.BufferGeometry {
  const box = (w: number, h: number, d: number, y: number, z: number, rx = 0) =>
    new THREE.BoxGeometry(w, h, d).rotateX(rx).translate(0, y, z).toNonIndexed();
  return mergeGeometries([
    box(0.07, 0.13, 0.42, 0.045, -0.04), box(0.05, 0.07, 0.16, 0.05, 0.22), box(0.035, 0.12, 0.05, -0.06, 0.0, -0.2),
    box(0.03, 0.035, 0.5, 0.095, -0.4), box(0.03, 0.035, 0.44, 0.015, -0.37), box(0.022, 0.05, 0.05, 0.055, -0.5), box(0.09, 0.05, 0.12, 0.05, -0.16),
  ])!;
}

/** Built-in material plus a per-instance dithered fade and, for the plates, a cool edge light. */
function fadeMaterial<T extends THREE.Material>(m: T, rim: boolean): T {
  m.onBeforeCompile = (shader) => {
    bindAtmosphere(shader);
    shader.vertexShader = 'attribute float aFade;\nvarying float vFade;\n' +
      shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n vFade = aFade;');
    shader.fragmentShader = 'varying float vFade;\n' + shader.fragmentShader.replace('void main() {', `void main() {
      if ( vFade < 0.999 && fract( sin( dot( gl_FragCoord.xy, vec2( 12.9898, 78.233 ) ) ) * 43758.5453 ) > vFade ) discard;`);
    if (rim) {
      shader.fragmentShader = shader.fragmentShader.replace('#include <opaque_fragment>', `
        float edge = 1.0 - clamp( abs( dot( normal, normalize( vViewPosition ) ) ), 0.0, 1.0 );
        // Cold skylight on the wet upper faces, and a hard cold edge: they stand off the dark deck and the rock.
        vec3 upW = inverseTransformDirection( normal, viewMatrix );
        outgoingLight += diffuseColor.rgb * vec3( 0.30, 0.46, 0.58 ) * ( 0.35 + 0.65 * max( upW.y, 0.0 ) );
        outgoingLight += vec3( 0.26, 0.46, 0.60 ) * edge * edge * edge;
        #include <opaque_fragment>`);
    }
  };
  m.customProgramCacheKey = () => `enemy-fade-${rim}`;
  return m;
}

function shadowTexture(): THREE.DataTexture {
  const n = 32, data = new Uint8Array(n * n * 4);
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const d = Math.hypot(x - (n - 1) / 2, y - (n - 1) / 2) / (n / 2);
    data.set([0, 0, 0, Math.round(255 * Math.max(0, 1 - d * d))], (y * n + x) * 4);
  }
  const t = new THREE.DataTexture(data, n, n);
  t.magFilter = t.minFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
}

/** The glow round the eye: grows with distance, so it carries through rain on a small screen. */
function haloMaterial(): THREE.ShaderMaterial {
  return new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, blending: THREE.AdditiveBlending,
    vertexShader: `varying vec2 vP; varying float vK;
      void main() {
        vP = position.xy * 2.0;
        vec4 v = viewMatrix * vec4( instanceMatrix[3].xyz, 1.0 );
        float d = -v.z;
        vK = instanceMatrix[0][0];
        float size = max( 0.42, d * 0.030 );
        v.xyz *= 1.0 - min( 0.22 / max( d, 0.3 ), 0.3 );
        v.xy += position.xy * size;
        gl_Position = vK < 0.02 ? vec4( 2.0 ) : projectionMatrix * v;
      }`,
    fragmentShader: `varying vec2 vP; varying float vK;
      void main() {
        float r = max( 0.0, 1.0 - length( vP ) ), bar = max( 0.0, 1.0 - length( vP * vec2( 0.9, 4.5 ) ) );
        gl_FragColor = vec4( vec3( 0.30, 0.78, 1.0 ) * ( r * r * r * 0.75 + bar * bar * 1.3 ) * vK, 1.0 );
      }`,
  });
}

const UP = new THREE.Vector3(0, 1, 0);

/** All bodies share seven instanced meshes. Call begin(), pose() for each, end(). No allocation after construction. */
export class Bodies {
  readonly group = new THREE.Group();
  private readonly meshes: THREE.InstancedMesh[];
  private readonly fades: THREE.InstancedBufferAttribute[] = [];
  private readonly used = [0, 0, 0, 0, 0, 0, 0];
  private readonly m = new THREE.Matrix4();
  private readonly death = new THREE.Matrix4();
  private readonly t1 = new THREE.Matrix4();
  private readonly q = new THREE.Quaternion();
  private readonly f = new THREE.Vector3();
  private readonly r = new THREE.Vector3();
  private readonly spine = new THREE.Vector3();
  private readonly back = new THREE.Vector3();
  private readonly side = new THREE.Vector3();
  private readonly a = new THREE.Vector3();
  private readonly b = new THREE.Vector3();
  private readonly c = new THREE.Vector3();
  private readonly d = new THREE.Vector3();
  private readonly e = new THREE.Vector3();
  private readonly pole = new THREE.Vector3();
  private readonly gun = new THREE.Vector3();
  private readonly gunDir = new THREE.Vector3();
  private readonly scale = new THREE.Vector3();
  private readonly pos = new THREE.Vector3();
  private readonly shadowTex = shadowTexture();
  private fade = 1;
  private falling = false;

  constructor(capacity: number) {
    this.group.name = 'enemies';
    const cloth = fadeMaterial(new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.34, metalness: 0.3 }), true);
    const mark = fadeMaterial(new THREE.MeshBasicMaterial({ color: new THREE.Color(1.5, 4.2, 5.6) }), false);
    const shadow = new THREE.MeshBasicMaterial({ map: this.shadowTex, transparent: true, opacity: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    const geos = [
      new THREE.CylinderGeometry(0.7, 1, 1, 6).translate(0, 0.5, 0),
      chamferBox(0.16),
      new THREE.SphereGeometry(1, 10, 7),
      rifle(),
      new THREE.BoxGeometry(1, 1, 1),
      new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
      new THREE.PlaneGeometry(1, 1),
    ];
    const halo = haloMaterial();
    this.meshes = geos.map((g, i) => {
      const count = PER_BODY[i] * capacity;
      if (i < SHADOW) {
        const fade = new THREE.InstancedBufferAttribute(new Float32Array(count).fill(1), 1);
        fade.setUsage(THREE.DynamicDrawUsage);
        g.setAttribute('aFade', fade);
        this.fades[i] = fade;
      }
      const mesh = new THREE.InstancedMesh(g, i === MARK ? mark : i === SHADOW ? shadow : i === HALO ? halo : cloth, count);
      mesh.name = `enemy-${['limbs', 'plates', 'joints', 'rifles', 'marks', 'shadows', 'glows'][i]}`;
      mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
      mesh.frustumCulled = false;
      // The level's shadow map is static: a moving caster would leave its shadow behind. Contact discs instead.
      mesh.castShadow = false;
      mesh.receiveShadow = i < MARK;
      if (i === HALO) mesh.renderOrder = 12;
      mesh.count = 0;
      this.group.add(mesh);
      return mesh;
    });
    // Tones per part, repeating body by body, so compaction keeps them in place.
    const plate = new THREE.Color(0.40, 0.47, 0.52), steel = new THREE.Color(0.15, 0.185, 0.21), black = new THREE.Color(0.022, 0.028, 0.034);
    const tones = [
      [plate, steel, black, plate, steel, black, black, black, plate, black, plate, black], // per leg thigh, shin, ram; waist; per arm upper, fore; neck
      [black, black, plate, steel, black, steel, plate, black, plate, black, plate, plate, black, plate, plate, plate, steel, steel], // feet, chest, belly, pelvis, pack, collar, per arm hand and shoulder, head, jaw, armour, vents
      [black, black, black, black, black, black], // hips and knees, shoulders
      [black],
    ];
    tones.forEach((list, i) => {
      for (let k = 0; k < PER_BODY[i] * capacity; k++) this.meshes[i].setColorAt(k, list[k % PER_BODY[i]]);
    });
  }

  begin(): void { this.used.fill(0); }

  end(): void {
    for (let i = 0; i < this.meshes.length; i++) {
      const mesh = this.meshes[i];
      mesh.count = this.used[i];
      mesh.visible = this.used[i] > 0;
      mesh.instanceMatrix.needsUpdate = true;
      if (i < SHADOW) this.fades[i].needsUpdate = true;
    }
  }

  private put(part: number): void {
    const i = this.used[part]++;
    if (this.falling && part !== SHADOW) this.m.premultiply(this.death);
    this.meshes[part].setMatrixAt(i, this.m);
    if (part < SHADOW) this.fades[part].array[i] = this.fade;
  }

  /** A limb from a to b. */
  private seg(a: THREE.Vector3, b: THREE.Vector3, radius: number): void {
    this.d.subVectors(b, a);
    const len = this.d.length() || 1e-4;
    this.q.setFromUnitVectors(UP, this.d.divideScalar(len));
    this.m.compose(a, this.q, this.scale.set(radius, len, radius));
    this.put(SEG);
  }

  /** A block centred at p, in the torso frame (side, spine, back). */
  private block(part: number, p: THREE.Vector3, sx: number, sy: number, sz: number): void {
    this.m.makeBasis(this.side, this.spine, this.back).scale(this.scale.set(sx, sy, sz)).setPosition(p);
    this.put(part);
  }

  /** A narrow hoof of black steel. */
  private boot(sole: THREE.Vector3): void {
    this.pos.copy(sole).addScaledVector(this.f, 0.06).y += 0.04;
    this.m.makeBasis(this.r, UP, this.c.copy(this.f).negate()).scale(this.scale.set(0.12, 0.08, 0.3)).setPosition(this.pos);
    this.put(CHUNK);
  }

  /** Two-bone limb: writes the joint between `from` and `to` into `out`. */
  private joint(from: THREE.Vector3, to: THREE.Vector3, l1: number, l2: number, pole: THREE.Vector3, out: THREE.Vector3): THREE.Vector3 {
    const dir = this.d.subVectors(to, from);
    const full = dir.length() || 1e-4;
    dir.divideScalar(full);
    const len = Math.min(Math.max(full, 0.05), l1 + l2 - 1e-3);
    const along = (l1 * l1 - l2 * l2 + len * len) / (2 * len);
    const off = Math.sqrt(Math.max(0, l1 * l1 - along * along));
    out.copy(pole).addScaledVector(dir, -pole.dot(dir)).normalize();
    return out.multiplyScalar(off).addScaledVector(dir, along).add(from);
  }

  /** A lit slit, grown with distance so it survives a phone screen. */
  private mark(p: THREE.Vector3, sx: number, sy: number, sz: number, grow: number): void {
    this.block(MARK, p, sx * grow, sy * grow, sz * Math.min(grow, 1.25));
  }

  /**
   * Works out the pose, writes the part matrices and fills `out` with the points that follow it.
   * `range` is the distance to the camera.
   */
  pose(p: BodyPose, out: BodyPoints, range = 0): void {
    const grow = THREE.MathUtils.clamp(range / 12, 1, 2.1), heavy = p.heavy, wide = 1 + 0.16 * heavy;
    const { f, r, spine, back, side, a, b, c, e, pole, gun, gunDir } = this;
    const sin = Math.sin(p.yaw), cos = Math.cos(p.yaw);
    f.set(-sin, 0, -cos);
    r.set(cos, 0, -sin);
    const limp = p.dead >= 0 ? Math.min(1, p.dead / 0.35) : 0;
    // How far apart the feet are along the facing drives the small bob of the hips.
    const stride = Math.abs((p.feet[0].x - p.feet[1].x) * f.x + (p.feet[0].z - p.feet[1].z) * f.z);
    const hipH = THREE.MathUtils.lerp(0.96, 0.56, p.crouch) - Math.min(0.07, stride * 0.07) - p.run * 0.06 - p.stagger * 0.1 - limp * 0.18;
    const lean = 0.07 + p.run * 0.24 + p.crouch * 0.3 + p.aim * 0.06 - p.flinch * 0.3 - p.stagger * 0.5 - limp * 0.35 - Math.max(0, p.aimPitch) * p.aim * 0.22;
    const hips = out.hips.copy(p.position).addScaledVector(f, -p.crouch * 0.12 - p.stagger * 0.12);
    hips.y += hipH;
    spine.set(f.x * Math.sin(lean), Math.cos(lean), f.z * Math.sin(lean));
    // Shouldered, the chest turns a little: left shoulder forward.
    const twist = p.aim * 0.35 + Math.sin(p.flinch * 3) * 0.2;
    side.copy(r).multiplyScalar(Math.cos(twist)).addScaledVector(f, -Math.sin(twist) * 0.6).normalize();
    side.addScaledVector(spine, -side.dot(spine)).normalize();
    back.crossVectors(side, spine).normalize();
    const chest = out.chest.copy(hips).addScaledVector(spine, 0.36);
    const neck = out.neck.copy(hips).addScaledVector(spine, 0.55);
    const head = out.head.copy(neck).addScaledVector(spine, 0.14).addScaledVector(UP, 0.07).addScaledVector(f, p.aim * 0.04);

    this.fade = p.fade;
    this.falling = p.dead >= 0;
    if (this.falling) {
      const k = Math.min(1, p.dead / FALL_TIME);
      const angle = k * k * 1.5 - (k >= 1 ? Math.max(0, 0.1 - (p.dead - FALL_TIME) * 0.5) * Math.sin((p.dead - FALL_TIME) * 18) : 0);
      this.a.crossVectors(UP, p.fall).normalize();
      this.q.setFromAxisAngle(this.a, angle);
      this.death.makeTranslation(p.position.x, p.position.y + 0.12 * k, p.position.z)
        .multiply(this.t1.makeRotationFromQuaternion(this.q))
        .multiply(this.t1.makeTranslation(-p.position.x, -p.position.y, -p.position.z));
    }

    // Legs, bent backward like a wading bird's.
    pole.copy(f).negate();
    out.knees.set(0, 0, 0);
    for (let i = 0; i < 2; i++) {
      const s = i === 0 ? -1 : 1;
      this.boot(p.feet[i]);
      a.copy(hips).addScaledVector(r, s * 0.13 * wide).y -= 0.02;
      b.copy(p.feet[i]).y += 0.07;
      this.joint(a, b, 0.5, 0.56, pole, c);
      this.seg(a, c, 0.092 * wide);
      this.seg(c, b, 0.066 * wide);
      // The ram behind the shin.
      e.copy(a).lerp(c, 0.45).addScaledVector(f, 0.07);
      this.seg(b, e, 0.02);
      this.block(ORB, a, 0.075, 0.075, 0.075);
      this.block(ORB, c, 0.062, 0.062, 0.062);
      out.knees.addScaledVector(c, 0.5);
    }

    // A thin waist under a high, wide chest.
    a.copy(hips).addScaledVector(spine, 0.02);
    b.copy(hips).addScaledVector(spine, 0.26);
    this.seg(a, b, 0.075 * wide);
    a.copy(chest).addScaledVector(spine, 0.055).addScaledVector(back, 0.005);
    this.block(CHUNK, a, 0.44 * wide, 0.27, 0.25 * wide);
    a.copy(chest).addScaledVector(spine, -0.12).addScaledVector(back, 0.01);
    this.block(CHUNK, a, 0.27 * wide, 0.15, 0.19);
    a.copy(hips).addScaledVector(spine, 0.0);
    this.block(CHUNK, a, 0.25 * wide, 0.13, 0.18);
    a.copy(chest).addScaledVector(back, 0.185 * wide).addScaledVector(spine, 0.05);
    this.block(CHUNK, a, 0.2, 0.36, 0.14);
    a.copy(neck).addScaledVector(spine, -0.02).addScaledVector(back, 0.05);
    this.block(CHUNK, a, 0.5 * wide, 0.06, 0.17);

    // Rifle: low across the body, or shouldered along the line of aim.
    const pitch = p.aimPitch + p.recoil * 0.12;
    gun.copy(chest).addScaledVector(side, 0.04).addScaledVector(f, 0.24);
    gun.y -= 0.1;
    gunDir.copy(f).multiplyScalar(0.72).addScaledVector(r, -0.55);
    gunDir.y = -0.42 + p.run * 0.3;
    gunDir.normalize();
    b.set(f.x * Math.cos(pitch), Math.sin(pitch), f.z * Math.cos(pitch));
    // The rifle swings about the shoulder, so it stays in the hands however steeply it points.
    a.copy(neck).addScaledVector(side, 0.11).addScaledVector(b, 0.24);
    a.y -= 0.05;
    gun.lerp(a, p.aim);
    gunDir.lerp(b, p.aim).normalize();
    gun.addScaledVector(gunDir, -p.recoil * 0.05);
    if (limp > 0) gun.addScaledVector(r, limp * 0.2).y -= limp * 0.3;
    this.q.setFromUnitVectors(a.set(0, 0, -1), gunDir);
    this.m.compose(gun, this.q, this.scale.set(1, 1, 1));
    this.put(GUN);
    out.muzzle.copy(gun).addScaledVector(gunDir, 0.68).y += 0.055;

    // Arms to the rifle.
    for (let i = 0; i < 2; i++) {
      const s = i === 0 ? -1 : 1;
      a.copy(neck).addScaledVector(spine, -0.08).addScaledVector(side, s * 0.255 * wide);
      // Left hand on the fore grip, right on the pistol grip.
      // Aiming high, the left hand comes back along the rifle: the arm is only so long.
      b.copy(gun).addScaledVector(gunDir, i === 0 ? 0.3 - Math.min(0.14, Math.abs(pitch) * p.aim * 0.12) : -0.01);
      b.y += i === 0 ? 0.02 : -0.02;
      if (limp > 0) b.lerp(e.copy(a).addScaledVector(r, s * 0.35).addScaledVector(UP, -0.35), limp);
      pole.copy(r).multiplyScalar(s * 0.8).addScaledVector(UP, -1);
      this.joint(a, b, 0.32, 0.33, pole, c);
      this.seg(a, c, 0.045);
      this.seg(b, c, 0.062 * wide);
      this.block(CHUNK, b, 0.075, 0.075, 0.1);
      this.block(ORB, a, 0.07, 0.07, 0.07);
      // Square shoulder plates, set high.
      this.pos.copy(a).addScaledVector(spine, 0.045).addScaledVector(side, s * 0.035);
      this.block(CHUNK, this.pos, 0.15 * wide, 0.17 + 0.05 * heavy, 0.2 * wide);
    }

    // Neck and head: a tall narrow slab with a slit. It turns up or down with the eye.
    a.copy(neck).addScaledVector(spine, -0.02);
    this.seg(a, head, 0.04);
    this.q.setFromAxisAngle(this.a.crossVectors(back, spine).normalize(), -p.aimPitch * 0.75);
    if (this.a.dot(side) < 0) this.q.invert();
    // Armour first, still in the frame of the chest: nothing on the ordinary ones.
    const k = heavy > 0 ? 1 : 0;
    const armour = this.armour;
    armour[0].copy(chest).addScaledVector(back, -0.15).addScaledVector(spine, 0.05);
    for (let i = 0; i < 2; i++) armour[1 + i].copy(neck).addScaledVector(side, (i ? 1 : -1) * 0.37).addScaledVector(spine, 0.03);
    for (let i = 0; i < 2; i++) armour[3 + i].copy(neck).addScaledVector(side, (i ? 1 : -1) * 0.07).addScaledVector(back, 0.17).addScaledVector(spine, 0.08);
    this.c.copy(spine); this.d.copy(back);
    spine.applyQuaternion(this.q);
    back.applyQuaternion(this.q);
    this.pos.copy(head).addScaledVector(spine, 0.035);
    this.block(CHUNK, this.pos, 0.165, 0.27, 0.2);
    this.pos.copy(head).addScaledVector(back, -0.055).addScaledVector(spine, 0.0);
    this.block(CHUNK, this.pos, 0.175, 0.1, 0.13);
    // The slit goes out with a stutter when it dies.
    const lit = p.dead < 0 ? 1 : p.dead < 0.7 && Math.sin(p.dead * 47) > p.dead * 1.6 - 0.6 ? 1 : 0;
    this.pos.copy(head).addScaledVector(back, -0.124);
    this.mark(this.pos, 0.15 * lit, 0.026 * lit, 0.02 * lit, grow);
    this.pos.addScaledVector(spine, 0.075);
    this.mark(this.pos, 0.09 * lit * k, 0.018 * lit * k, 0.02 * lit * k, grow);
    this.pos.copy(head).addScaledVector(back, -0.16);
    if (this.falling) this.pos.applyMatrix4(this.death);
    const glow = lit * p.fade * (1 + 0.35 * k);
    this.m.makeScale(glow, glow, glow).setPosition(this.pos);
    const wasFalling = this.falling;
    this.falling = false;
    this.put(HALO);
    this.falling = wasFalling;
    spine.copy(this.c); back.copy(this.d);
    this.block(CHUNK, armour[0], 0.38 * k, 0.33 * k, 0.09 * k);
    for (let i = 0; i < 2; i++) this.block(CHUNK, armour[1 + i], 0.17 * k, 0.1 * k, 0.3 * k);
    for (let i = 0; i < 2; i++) this.block(CHUNK, armour[3 + i], 0.05, 0.3, 0.07);

    // Cold strips down the spine and one on the chest, so they read from any side.
    for (let i = 0; i < 2; i++) {
      this.pos.copy(chest).addScaledVector(back, 0.258 * (wide * 0.5 + 0.5)).addScaledVector(side, (i ? 1 : -1) * 0.05).addScaledVector(spine, 0.06);
      this.mark(this.pos, 0.018 * lit, 0.2 * lit, 0.016 * lit, Math.min(grow, 1.6));
    }
    this.pos.copy(chest).addScaledVector(back, -0.128 * wide - 0.07 * k).addScaledVector(spine, 0.05);
    this.mark(this.pos, 0.02 * lit, 0.11 * lit, 0.016 * lit, grow);

    if (this.falling) {
      out.hips.applyMatrix4(this.death);
      out.knees.applyMatrix4(this.death);
      out.chest.applyMatrix4(this.death);
      out.neck.applyMatrix4(this.death);
      out.head.applyMatrix4(this.death);
      out.muzzle.applyMatrix4(this.death);
      this.falling = false;
    }
    const spread = 1.1 * p.fade * (p.dead >= 0 ? 1 + Math.min(1, p.dead) * 0.5 : 1);
    this.pos.copy(p.position).y += 0.025;
    if (p.dead >= 0) this.pos.addScaledVector(p.fall, 0.7 * Math.min(1, p.dead / FALL_TIME));
    this.m.makeScale(spread, 1, spread).setPosition(this.pos);
    this.put(SHADOW);
  }

  private readonly armour = Array.from({ length: 5 }, () => new THREE.Vector3());

  dispose(): void {
    for (const m of this.meshes) {
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
      m.dispose();
    }
    this.shadowTex.dispose();
  }
}
