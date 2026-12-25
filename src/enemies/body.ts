import * as THREE from 'three';
import { bindAtmosphere } from '../render/atmosphere';
import { rockRelief } from '../render/relief';
import { BONE, BONES, SPAN, buildMachine } from './machine';

/**
 * The machine: a tall steel frame on heavy armoured legs, pale cold plates over black joints, a thin waist, and one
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

/** Texels per body: three rows of a matrix for each bone, then fade, armour, light, and how much the lights grow. */
const ROW = BONES * 3 + 1;
/** Seconds the fall takes. */
export const FALL_TIME = 0.7;

/** Plates, steel, rubber and light in one material, posed from a texture, with a dithered fade. */
function machineMaterial(bones: THREE.DataTexture): THREE.MeshStandardMaterial {
  const m = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4, metalness: 0 });
  m.onBeforeCompile = (shader) => {
    bindAtmosphere(shader);
    shader.uniforms.uBones = { value: bones };
    shader.uniforms.uGrain = { value: rockRelief() };
    shader.vertexShader = `attribute vec3 aPart, aOut; uniform highp sampler2D uBones; varying vec4 vState; varying vec3 vLocal; varying float vKind;
      mat4 bone() { int x = int(aPart.x + 0.5) * 3; vec4 a = texelFetch(uBones, ivec2(x, gl_InstanceID), 0), b = texelFetch(uBones, ivec2(x + 1, gl_InstanceID), 0), c = texelFetch(uBones, ivec2(x + 2, gl_InstanceID), 0);
        return mat4(a.x, b.x, c.x, 0.0, a.y, b.y, c.y, 0.0, a.z, b.z, c.z, 0.0, a.w, b.w, c.w, 1.0); }
      ` + shader.vertexShader
      .replace('#include <beginnormal_vertex>', 'mat4 at = bone(); vec3 objectNormal = normalize(mat3(at) * normal);')
      .replace('#include <begin_vertex>', `vState = texelFetch(uBones, ivec2(${ROW - 1}, gl_InstanceID), 0);
        vLocal = position + aPart.x * 0.37; vKind = aPart.y;
        vec3 transformed = (at * vec4(position + aOut * (vState.w - 1.0) * vec3(0.25, 1.0, 0.0), 1.0)).xyz;
        if (aPart.z > 0.5 && vState.y < 0.5) transformed = vec3(at[3]);`);
    shader.fragmentShader = 'varying vec4 vState; varying vec3 vLocal; varying float vKind; uniform sampler2D uGrain;\n' + shader.fragmentShader
      .replace('void main() {', `void main() {
        if (vState.x < 0.999 && fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) > vState.x) discard;`)
      .replace('#include <color_fragment>', `
        float plate = 1.0 - step(0.5, vKind), dark = step(1.5, vKind), light = step(2.5, vKind);
        float grain = texture2D(uGrain, vLocal.xy * 1.7 + vLocal.z).a, fine = texture2D(uGrain, vec2(vLocal.x + vLocal.z, vLocal.y * 0.35) * 6.0).b;
        diffuseColor.rgb = mix(mix(vec3(0.055, 0.066, 0.080), vec3(0.150, 0.180, 0.215), plate), vec3(0.016, 0.02, 0.026), dark) * (0.5 + 0.9 * grain);
        // Grime runs down the plates.
        diffuseColor.rgb *= 1.0 - 0.45 * plate * smoothstep(0.55, 0.8, fine) * smoothstep(0.35, 0.7, grain);`)
      .replace('#include <roughnessmap_fragment>', 'float roughnessFactor = mix(mix(0.42, 0.30, plate), 0.6, dark) + 0.25 * (grain - 0.5);')
      .replace('#include <opaque_fragment>', `
        // Wet metal mirrors the storm: a pale band of haze at the horizon, night above, the sea below, gold where the sun is.
        vec3 eye = normalize(vViewPosition), nW = inverseTransformDirection(normal, viewMatrix), vW = inverseTransformDirection(eye, viewMatrix);
        vec3 bounce = normalize(reflect(-vW, nW) + vec3(0.0, (fine - 0.5) * 0.16, 0.0));
        float face = max(dot(normal, eye), 0.0), edge = 1.0 - face, skyward = bounce.y;
        vec3 mirror = mix(vec3(0.012, 0.022, 0.045), atmoHazeG(normalize(vec3(bounce.x, max(bounce.y, 0.0), bounce.z)), 1.0) * 1.25, smoothstep(-0.10, 0.06, skyward));
        mirror = mix(mirror, vec3(0.05, 0.10, 0.24), smoothstep(0.10, 0.5, skyward) * 0.85);
        float gloss = mix(mix(0.55, 0.46, plate), 0.06, dark), shine = gloss + (1.0 - gloss) * edge * edge * edge * edge * (1.0 - 0.5 * dark);
        outgoingLight = outgoingLight * (1.0 - 0.4 * gloss) + mirror * shine * (0.7 + 0.9 * grain);
        // A little cold skylight on upper faces: they must stand off the dark deck on a small screen.
        outgoingLight += diffuseColor.rgb * vec3(0.30, 0.46, 0.62) * (0.18 + 0.6 * max(nW.y, 0.0)) + vec3(0.20, 0.38, 0.55) * edge * edge * edge * edge * (0.4 + 0.6 * plate);
        outgoingLight = mix(outgoingLight, vec3(1.5, 4.2, 5.6) * vState.z, light);
        #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'machine';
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
        float size = max( 0.30, d * 0.030 );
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

/** All bodies are one draw, with a contact shadow and a glow each. Call begin(), pose() for each, end(). No allocation after construction. */
export class Bodies {
  readonly group = new THREE.Group();
  private readonly bones: THREE.DataTexture;
  private readonly data: Float32Array;
  private readonly body: THREE.Mesh<THREE.InstancedBufferGeometry, THREE.MeshStandardMaterial>;
  private readonly shadows: THREE.InstancedMesh;
  private readonly halos: THREE.InstancedMesh;
  private readonly shadowTex = shadowTexture();
  private used = 0;
  private falling = false;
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
  private readonly x = new THREE.Vector3();
  private readonly y = new THREE.Vector3();
  private readonly z = new THREE.Vector3();
  private readonly pole = new THREE.Vector3();
  private readonly gun = new THREE.Vector3();
  private readonly gunDir = new THREE.Vector3();
  private readonly pos = new THREE.Vector3();

  constructor(capacity: number) {
    this.group.name = 'enemies';
    this.data = new Float32Array(ROW * capacity * 4);
    this.bones = new THREE.DataTexture(this.data, ROW, capacity, THREE.RGBAFormat, THREE.FloatType);
    this.body = new THREE.Mesh(buildMachine(), machineMaterial(this.bones));
    this.body.name = 'enemy-bodies';
    this.body.userData.bones = this.bones;
    // The level's shadow map is static: a moving caster would leave its shadow behind. Contact discs instead.
    this.body.receiveShadow = true;
    const flat = new THREE.MeshBasicMaterial({ map: this.shadowTex, transparent: true, opacity: 0.8, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
    this.shadows = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), flat, capacity);
    this.halos = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), haloMaterial(), capacity);
    this.shadows.name = 'enemy-shadows';
    this.halos.name = 'enemy-glows';
    this.halos.renderOrder = 12;
    for (const mesh of [this.shadows, this.halos]) mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (const mesh of [this.body, this.shadows, this.halos]) { mesh.frustumCulled = false; this.group.add(mesh); }
    this.end();
  }

  begin(): void { this.used = 0; }

  end(): void {
    this.body.geometry.instanceCount = this.shadows.count = this.halos.count = this.used;
    this.body.visible = this.shadows.visible = this.halos.visible = this.used > 0;
    if (!this.used) return;
    this.bones.needsUpdate = this.shadows.instanceMatrix.needsUpdate = this.halos.instanceMatrix.needsUpdate = true;
  }

  /** Writes `m` as the place of one bone. */
  private put(bone: number): void {
    if (this.falling) this.m.premultiply(this.death);
    const e = this.m.elements, o = (this.used * ROW + bone * 3) * 4;
    for (let k = 0; k < 3; k++) for (let c = 0; c < 4; c++) this.data[o + k * 4 + c] = e[c * 4 + k];
  }

  /** A limb: origin at `low`, y toward `high`, stretched from its drawn length, `out` where its x or z side should face. */
  private limb(bone: number, low: THREE.Vector3, high: THREE.Vector3, span: number, out: THREE.Vector3, isZ: boolean, wide: number): void {
    const { x, y, z } = this;
    y.subVectors(high, low);
    const len = y.length() || 1e-4;
    y.divideScalar(len);
    if (isZ) {
      z.copy(out).addScaledVector(y, -out.dot(y));
      if (z.lengthSq() < 1e-6) z.set(y.y, -y.x, 0.01);
      x.crossVectors(y, z.normalize());
    } else { x.copy(out).addScaledVector(y, -out.dot(y)).normalize(); z.crossVectors(x, y); }
    this.m.makeBasis(x.multiplyScalar(wide), y.multiplyScalar(len / span), z.multiplyScalar(wide)).setPosition(low);
    this.put(bone);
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

  /**
   * Works out the pose, writes the part matrices and fills `out` with the points that follow it.
   * `range` is the distance to the camera.
   */
  pose(p: BodyPose, out: BodyPoints, range = 0): void {
    const grow = THREE.MathUtils.clamp(range / 12, 1, 2.1), heavy = p.heavy, wide = 1 + 0.16 * heavy;
    const { f, r, spine, back, side, a, b, c, d, e, x, pole, gun, gunDir } = this;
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

    // Legs, knees forward and a little out.
    out.knees.set(0, 0, 0);
    for (let i = 0; i < 2; i++) {
      const s = i === 0 ? -1 : 1;
      this.m.makeBasis(r, UP, c.copy(f).negate()).setPosition(p.feet[i]);
      this.put(BONE.footL + i);
      a.copy(hips).addScaledVector(r, s * 0.125 * wide).y -= 0.02;
      b.copy(p.feet[i]).y += 0.07;
      pole.copy(f).addScaledVector(r, s * 0.28);
      this.joint(a, b, SPAN.thigh, SPAN.shin, pole, c);
      this.limb(BONE.shinL + i, b, c, SPAN.shin, r, false, wide);
      this.limb(BONE.thighL + i, c, a, SPAN.thigh, r, false, wide);
      out.knees.addScaledVector(c, 0.5);
    }

    // Hips, waist and chest are one piece.
    this.m.makeBasis(this.x.copy(side).multiplyScalar(wide), spine, this.z.copy(back).multiplyScalar(wide)).setPosition(hips);
    this.put(BONE.torso);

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
    x.crossVectors(gunDir, UP).normalize();
    this.m.makeBasis(x, d.crossVectors(x, gunDir), e.copy(gunDir).negate()).setPosition(gun);
    this.put(BONE.gun);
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
      this.joint(a, b, SPAN.arm, SPAN.fore, pole, c);
      e.copy(c).multiplyScalar(2).sub(a).sub(b);
      this.limb(BONE.armL + i, c, a, SPAN.arm, d.copy(side).multiplyScalar(s).addScaledVector(back, -0.3), true, wide);
      this.limb(BONE.foreL + i, b, c, SPAN.fore, e, true, 1);
    }

    // The head turns up or down with the eye.
    this.q.setFromAxisAngle(side, p.aimPitch * 0.75);
    this.m.makeBasis(side, a.copy(spine).applyQuaternion(this.q), b.copy(back).applyQuaternion(this.q)).setPosition(head);
    this.put(BONE.head);
    // The slit goes out with a stutter when it dies.
    const lit = p.dead < 0 ? 1 : p.dead < 0.7 && Math.sin(p.dead * 47) > p.dead * 1.6 - 0.6 ? 1 : 0;
    const row = (this.used * ROW + ROW - 1) * 4;
    this.data[row] = p.fade; this.data[row + 1] = heavy > 0 ? 1 : 0; this.data[row + 2] = lit; this.data[row + 3] = grow;
    this.pos.copy(head).addScaledVector(b, -0.13);
    if (this.falling) this.pos.applyMatrix4(this.death);
    const glow = lit * p.fade * (heavy > 0 ? 1.35 : 1);
    this.halos.setMatrixAt(this.used, this.m.makeScale(glow, glow, glow).setPosition(this.pos));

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
    this.shadows.setMatrixAt(this.used++, this.m.makeScale(spread, 1, spread).setPosition(this.pos));
  }

  dispose(): void {
    for (const m of [this.body, this.shadows, this.halos]) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); }
    this.shadows.dispose();
    this.halos.dispose();
    this.bones.dispose();
    this.shadowTex.dispose();
  }
}
