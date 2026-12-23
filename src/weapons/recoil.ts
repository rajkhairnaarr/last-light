import * as THREE from 'three';
import type { PlayerState } from '../core/types';
import type { WeaponDef } from './data';

const DEG = THREE.MathUtils.DEG2RAD;
/** How fast the view catches up with a kick, and how fast it comes home. */
const SNAP = 32;
const RECOVER = 9;
/** Longer than the gap between two shots even when a frame runs 70 ms late, so a burst never recovers part way. */
const RECOVER_DELAY = 0.18;

/**
 * Owns player.recoil. The pattern is fixed per weapon, so it can be learned;
 * dragging down against it uses the recoil up instead of being undone later.
 */
export function createRecoil(player: PlayerState) {
  const goal = new THREE.Vector2();
  let since = 10;
  let lastPitch = player.pitch;
  return {
    /** `index` is the shot number within the burst. */
    kick(def: WeaponDef, index: number): void {
      const n = def.recoil.length;
      const [right, up] = def.recoil[index < n ? index : def.loopFrom + ((index - def.loopFrom) % (n - def.loopFrom))];
      const k = DEG * THREE.MathUtils.lerp(1, def.aimRecoil, player.aim) * (player.crouching ? def.crouchRecoil : 1);
      // recoil.x is added to yaw, and positive yaw looks left.
      goal.x -= right * k;
      goal.y = Math.min(0.2, goal.y + up * k);
      since = 0;
    },
    update(dt: number): void {
      since += dt;
      const dp = player.pitch - lastPitch;
      if (dp < 0 && goal.y > 0 && player.recoil.y > 0) {
        const used = Math.min(-dp, goal.y, player.recoil.y);
        goal.y -= used;
        player.recoil.y -= used;
        player.pitch += used;
      }
      lastPitch = player.pitch;
      // Only the part of this frame past the delay, so frame length does not change the curve.
      const recovering = Math.min(dt, since - RECOVER_DELAY);
      if (recovering > 0) goal.multiplyScalar(Math.exp(-RECOVER * recovering));
      player.recoil.lerp(goal, 1 - Math.exp(-SNAP * dt));
      if (since > 0.6 && player.recoil.lengthSq() < 1e-8) {
        player.recoil.set(0, 0);
        goal.set(0, 0);
      }
    },
    reset(): void {
      goal.set(0, 0);
      player.recoil.set(0, 0);
      since = 10;
      lastPitch = player.pitch;
    },
  };
}
