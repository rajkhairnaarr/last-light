import * as THREE from 'three';

/**
 * Gyro aiming from `deviceorientation`. Its angles mean the same thing on iOS and
 * Android (rotationRate axes do not), and working from where the back of the phone
 * points makes both landscape directions identical: turning the screen only rolls
 * the view, which moves neither yaw nor pitch.
 */
const DEG = Math.PI / 180;
/** Angular speeds in radians per second: below the first ignored, above the second followed 1:1. */
const DEAD = 0.6 * DEG;
const FULL = 3 * DEG;
/** A step this large between two samples is a glitch, not a hand. */
const JUMP = 30 * DEG;
/** After a gap this long, in ms, the old reference is stale. */
const STALE = 250;

export function createGyroMapper() {
  const euler = new THREE.Euler();
  const q = new THREE.Quaternion();
  /** The camera looks out of the back of the phone, not the top edge. */
  const back = new THREE.Quaternion(-Math.SQRT1_2, 0, 0, Math.SQRT1_2);
  const forward = new THREE.Vector3();
  let yaw = 0;
  let pitch = 0;
  let time = -Infinity;
  return {
    reset() { time = -Infinity; },
    /**
     * Angles in degrees, time in ms. Adds the turn since the last sample to `out`
     * (x = yaw right, y = pitch up, radians), scaled by `gain`.
     */
    sample(alpha: number, beta: number, gamma: number, now: number, gain: number, out: { x: number; y: number }): void {
      euler.set(beta * DEG, alpha * DEG, -gamma * DEG, 'YXZ');
      forward.set(0, 0, -1).applyQuaternion(q.setFromEuler(euler).multiply(back));
      const nextYaw = Math.atan2(-forward.x, -forward.z);
      const nextPitch = Math.asin(Math.max(-1, Math.min(1, forward.y)));
      const dt = now - time;
      let dx = -Math.atan2(Math.sin(nextYaw - yaw), Math.cos(nextYaw - yaw));
      const dy = nextPitch - pitch;
      yaw = nextYaw;
      pitch = nextPitch;
      time = now;
      if (!(dt > 0 && dt <= STALE)) return;
      // Near straight up or down the heading is meaningless.
      if (Math.abs(nextPitch) > 80 * DEG) dx = 0;
      const size = Math.hypot(dx, dy);
      if (size > JUMP) return;
      // What the dead zone swallows is gone, never saved up, so nothing can drift.
      const k = Math.max(0, Math.min(1, (size / (dt / 1000) - DEAD) / (FULL - DEAD))) * gain;
      out.x += dx * k;
      out.y += dy * k;
    },
  };
}

/** Sensor events seen, so the menu can tell a silent sensor from a working one. */
export const gyroStatus = { samples: 0 };

interface PermissionedOrientation { requestPermission?: () => Promise<string> }
let granted = false;

/**
 * iOS only allows this from a tap, so call it straight from the click handler.
 * Only "denied" is a refusal: Chromium has the method too and can answer "prompt".
 */
export function requestGyroPermission(): Promise<boolean> {
  const api = (globalThis as { DeviceOrientationEvent?: PermissionedOrientation }).DeviceOrientationEvent;
  if (!api) return Promise.resolve(false);
  if (granted || typeof api.requestPermission !== 'function') return Promise.resolve(true);
  try {
    return api.requestPermission().then((r) => (granted = r !== 'denied'), () => false);
  } catch {
    return Promise.resolve(false);
  }
}
