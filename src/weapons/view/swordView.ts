import * as THREE from 'three';
import type { GameContext } from '../../core/types';
import { inFront } from './parts';
import { WRIST, bladeMaterial, buildArc, buildArm, buildBlade, buildCut, buildFlames, buildHilt, buildRush, fireUniforms } from './sword';

const VIEW_FOV = 58, SCALE = 0.54, CUTS = 4, CUT_TIME = 0.42;
/** Seconds: raise, cut, stay, and come back to rest. */
const T = { raise: 0.09, cut: 0.13, stay: 0.07, back: 0.30, arc: 0.36 };

/** Just out of sight, low on the right: where the arm comes from. */
const SHOULDER = new THREE.Vector3(0.36, -0.52, 0.02), UP = new THREE.Vector3(0, 1, 0);

type V3 = [number, number, number];
interface Pose { at: THREE.Vector3; turn: THREE.Quaternion }
/** Where the grip is, where the blade points, and which way its broad side runs. */
function pose(at: V3, blade: V3, broad: V3 = [1, 0, 0]): Pose {
  const y = new THREE.Vector3(...blade).normalize(), x = new THREE.Vector3(...broad).addScaledVector(y, -new THREE.Vector3(...broad).dot(y)).normalize();
  return { at: new THREE.Vector3(...at), turn: new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, y, new THREE.Vector3().crossVectors(x, y))) };
}
const REST = pose([0.33, -0.27, -0.62], [-0.30, 0.90, -0.34]);
const FLY = pose([0.42, -0.31, -0.62], [-0.10, 0.66, -0.70], [1, 0.1, 0]);
/** Nothing about: low at the side, and the view is all there is. */
const CALM = pose([0.50, -0.42, -0.62], [0.10, 0.52, -0.82], [1, 0.1, 0]);
/** Held out like a spear, point at the crosshair. */
const SPEAR = pose([0.21, -0.185, -0.50], [-0.30, 0.22, -0.92], [0.8, 0.6, 0]);
/** Start, middle and end of the three cuts, and the tilt of their track. */
const CUT: { from: Pose; mid: Pose; to: Pose; roll: number; flip: number }[] = [
  { from: pose([0.36, 0.06, -0.56], [0.62, 0.75, -0.1], [0.7, -0.6, 0]), mid: pose([0.06, -0.10, -0.66], [-0.15, 0.35, -0.9], [0.7, 0.7, 0]), to: pose([-0.24, -0.26, -0.58], [-0.92, -0.18, -0.35], [0.2, -1, 0]), roll: 0.55, flip: -1 },
  { from: pose([-0.22, -0.06, -0.56], [-0.86, 0.42, -0.2], [0.4, 0.9, 0]), mid: pose([0.06, -0.14, -0.66], [0.05, 0.20, -0.95], [0.9, 0.2, 0]), to: pose([0.42, -0.16, -0.58], [0.93, 0.05, -0.35], [0, 1, 0]), roll: -0.15, flip: 1 },
  { from: pose([0.16, 0.14, -0.50], [0.12, 0.95, 0.25]), mid: pose([0.06, -0.04, -0.66], [-0.08, 0.45, -0.88]), to: pose([-0.02, -0.34, -0.60], [-0.14, -0.62, -0.75]), roll: 1.35, flip: -1 },
];

/** The burning sword in the hand, its swings and the fire it leaves. */
export function createSwordView(ctx: GameContext) {
  const root = new THREE.Group(), hand = new THREE.Group();
  root.name = 'sword-view';
  root.visible = false;
  const fire = fireUniforms(), sweep = { value: 1 }, rush = { value: 0 };
  const lit = inFront(new THREE.MeshPhongMaterial({ vertexColors: true, shininess: 60, specular: 0x6a5a3c }), { aim: { value: 0 } });
  const hilt = new THREE.Mesh(buildHilt(), lit), blade = new THREE.Mesh(buildBlade(), bladeMaterial(fire)), flames = buildFlames(fire), arc = buildArc(fire, sweep), streaks = buildRush(fire, rush);
  const arm = new THREE.Mesh(buildArm(), lit);
  hilt.frustumCulled = blade.frustumCulled = arm.frustumCulled = false;
  arm.scale.setScalar(SCALE);
  hand.add(hilt, blade, flames);
  hand.scale.setScalar(SCALE);
  root.add(hand, arm, arc, streaks);
  const cuts = Array.from({ length: CUTS }, () => buildCut(fire));
  // One light, always there: it lights the deck round whoever carries the sword.
  const light = new THREE.PointLight(0xff8a3a, 0, 12, 1.8);
  ctx.scene.add(root, light, ...cuts.map((c) => c.mesh));

  type Stage = 'rest' | 'raise' | 'spear' | 'cut' | 'back';
  let stage: Stage = 'rest', t = 0, combo = 0, nextCut = 0, flash = 0, bob = 0, bobPhase = 0, lastYaw = 0, lastPitch = 0, air = 0, quiet = 0, resting = false;
  const now: Pose = { at: REST.at.clone(), turn: REST.turn.clone() }, start: Pose = { at: REST.at.clone(), turn: REST.turn.clone() };
  const idle: Pose = { at: new THREE.Vector3(), turn: new THREE.Quaternion() };
  const sway = new THREE.Vector2(), drag = new THREE.Vector3(), was = new THREE.Vector3(), tip = new THREE.Vector3(), v = new THREE.Vector3(), q = new THREE.Quaternion();
  const mix = (a: Pose, b: Pose, k: number) => { now.at.lerpVectors(a.at, b.at, k); now.turn.slerpQuaternions(a.turn, b.turn, k); };
  const go = (to: Stage) => { stage = to; t = 0; start.at.copy(now.at); start.turn.copy(now.turn); };
  const ease = (x: number) => 1 - (1 - Math.min(1, x)) ** 3;

  function place(dt: number): void {
    const player = ctx.player, camera = ctx.camera;
    root.visible = player.alive;
    t += dt;
    fire.uTime.value += dt;
    air += ((player.flying ? 1 : 0) - air) * Math.min(1, 5 * dt);
    idle.at.lerpVectors(REST.at, FLY.at, air);
    idle.turn.slerpQuaternions(REST.turn, FLY.turn, air);
    quiet += ((resting ? 1 : 0) - quiet) * Math.min(1, (resting ? 1.6 : 9) * dt);
    idle.at.lerp(CALM.at, quiet);
    idle.turn.slerp(CALM.turn, quiet);
    const c = CUT[combo];
    if (stage === 'raise') mix(start, c.from, ease(t / T.raise));
    else if (stage === 'spear') mix(start, SPEAR, ease(t / 0.10));
    else if (stage === 'cut') {
      const k = Math.min(1, t / T.cut), e = k * k * (3 - 2 * k);
      if (e < 0.5) mix(start, c.mid, e * 2); else mix(c.mid, c.to, e * 2 - 1);
      if (t > T.cut + T.stay) go('back');
    } else if (stage === 'back') {
      const k = Math.min(1, t / T.back);
      mix(start, idle, k * k * (3 - 2 * k));
      if (k === 1) stage = 'rest';
    } else mix(idle, idle, 0);

    // Trails the view when it turns, rides the walk, breathes in the air.
    const loose = stage === 'rest' || stage === 'back' ? 1 : 0.3, speed = Math.hypot(player.velocity.x, player.velocity.z);
    const turn = THREE.MathUtils.euclideanModulo(player.yaw - lastYaw + Math.PI, Math.PI * 2) - Math.PI, nod = player.pitch - lastPitch;
    lastYaw = player.yaw;
    lastPitch = player.pitch;
    const back = Math.exp(-8 * dt);
    sway.x = THREE.MathUtils.clamp(sway.x + turn * 0.35, -0.09, 0.09) * back;
    sway.y = THREE.MathUtils.clamp(sway.y - nod * 0.35, -0.07, 0.07) * back;
    bob += ((player.grounded ? Math.min(1.5, speed / 4.2) : 0) - bob) * Math.min(1, 8 * dt);
    bobPhase += speed * dt * 1.85;
    const breath = Math.sin(fire.uTime.value * 1.7) * 0.006;
    hand.position.copy(now.at);
    hand.position.x += (sway.x * 0.6 + Math.sin(bobPhase) * 0.013 * bob) * loose;
    hand.position.y += (sway.y * 0.6 - Math.abs(Math.cos(bobPhase)) * 0.014 * bob + breath) * loose;
    hand.quaternion.copy(q.setFromEuler(new THREE.Euler(sway.y * loose, sway.x * loose, sway.x * 1.6 * loose))).multiply(now.turn);

    // The arm follows the hand, out of the shoulder.
    arm.position.copy(WRIST).multiplyScalar(SCALE).applyQuaternion(hand.quaternion).add(hand.position);
    arm.quaternion.setFromUnitVectors(UP, v.subVectors(SHOULDER, arm.position).normalize());

    // The fire hangs back: from the sword's own movement in the hand, and from flying ahead.
    tip.set(0, 0.8, 0).applyQuaternion(hand.quaternion).multiplyScalar(SCALE).add(hand.position);
    v.subVectors(was, tip).multiplyScalar(1 / Math.max(dt, 1e-3)).clampLength(0, 5).multiplyScalar(0.10);
    was.copy(tip);
    q.copy(camera.quaternion).invert();
    const wind = v.clone().add(new THREE.Vector3().copy(player.velocity).applyQuaternion(q).multiplyScalar(-0.012).clampLength(0, 0.5));
    drag.lerp(wind, 1 - Math.exp(-14 * dt));
    fire.uDrag.value.copy(drag);
    const hot = stage === 'spear' ? 2 : stage === 'raise' || stage === 'cut' ? 1.8 : 0.9 - 0.5 * quiet;
    fire.uHeat.value += (hot - fire.uHeat.value) * Math.min(1, 9 * dt);

    sweep.value = Math.min(1, sweep.value + dt / T.arc);
    arc.visible = sweep.value < 1;

    const wanted = stage === 'spear' ? 1 : 0;
    rush.value += (wanted - rush.value) * Math.min(1, (wanted ? 16 : 7) * dt);
    streaks.visible = rush.value > 0.02;

    root.position.copy(camera.position);
    root.quaternion.copy(camera.quaternion);
    const zoom = Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2) / Math.tan(THREE.MathUtils.degToRad(VIEW_FOV) / 2);
    root.scale.set(zoom, zoom, 1);
    root.updateMatrixWorld(true);

    flash *= Math.exp(-7 * dt);
    const flicker = 0.85 + 0.15 * Math.sin(fire.uTime.value * 13) * Math.sin(fire.uTime.value * 7.3);
    light.position.copy(tip).applyMatrix4(root.matrixWorld);
    light.intensity = 3.2 * flicker * fire.uHeat.value + flash;
    for (const k of cuts) if (k.mesh.visible) { k.age.value += dt / CUT_TIME; k.mesh.visible = k.age.value < 1; }
  }

  function clear(): void {
    stage = 'rest';
    sweep.value = 1;
    arc.visible = streaks.visible = false;
    rush.value = 0;
    flash = bob = 0;
    sway.set(0, 0);
    lastYaw = ctx.player?.yaw ?? 0;
    lastPitch = ctx.player?.pitch ?? 0;
    for (const k of cuts) k.mesh.visible = false;
  }

  return {
    /** Peaceful flight: the sword goes low. */
    rest(on: boolean): void { resting = on; },
    /** Every frame in play, after the camera has moved. */
    place,
    /** A cut begins. With `charge` the blade is held forward until `strike`. */
    swing(which: number, charge: boolean): void {
      combo = which % CUT.length;
      go(charge ? 'spear' : 'raise');
    },
    /** The blade lands (or the charge ends in empty air): follow through. */
    strike(): void {
      go('cut');
      sweep.value = 0;
      arc.rotation.z = CUT[combo].roll;
      arc.scale.x = CUT[combo].flip;
      arc.position.set(0, 0, -0.75);
      flash = Math.max(flash, 7);
    },
    /** Fire where something was cut. */
    hit(point: THREE.Vector3, _dir: THREE.Vector3): void {
      const k = cuts[nextCut];
      nextCut = (nextCut + 1) % CUTS;
      k.mesh.position.copy(point);
      k.age.value = 0;
      k.turn.value = CUT[combo].roll * -CUT[combo].flip + (nextCut % 2 ? 0.2 : -0.2);
      k.mesh.visible = true;
      flash = 14;
    },
    clear,
    hide(): void {
      clear();
      root.visible = false;
      light.intensity = 0;
    },
    dispose(): void {
      ctx.scene.remove(root, light, ...cuts.map((c) => c.mesh));
      for (const m of [hilt, blade, flames, arc, streaks, ...cuts.map((c) => c.mesh)]) { m.geometry.dispose(); (m.material as THREE.Material).dispose(); }
      light.dispose();
    },
  };
}
export type SwordView = ReturnType<typeof createSwordView>;
