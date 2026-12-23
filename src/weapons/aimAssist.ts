import * as THREE from 'three';
import type { CollisionWorld, InputState, PlayerState, TargetProvider, TargetView } from '../core/types';
import { viewDirection } from './ballistics';

/** Look input is scaled down to this much less at the middle of a target. */
export const SLOWDOWN = 0.45;
/** Fastest the view is drawn towards a target, radians per second. About 8 degrees. */
export const MAGNET_RATE = 0.14;
/** Screen size of the sticky area around a target, as radians at the reference field of view. */
const MARGIN = 0.035;
const OUTER = 0.075;
const BODY_RADIUS = 0.32;
const REFERENCE_FOV = 62;
const MAX_DISTANCE = 70;
/** A long frame is worked through in pieces this long, so assist is the same at any frame rate. */
const SLICE = 1 / 60;
/** Look input under this (radians in one frame) is a resting thumb. */
const STILL = 2e-4;

export interface Assist {
  /** 0 nothing near .. 1 right on a target. */
  strength: number;
  /** Radians to turn right and up to reach it. */
  right: number;
  up: number;
}

export function createAimAssist() {
  const point = new THREE.Vector3();
  const to = new THREE.Vector3();
  const assist: Assist = { strength: 0, right: 0, up: 0 };

  /** The visible, living target closest to the crosshair on screen. */
  function find(
    collision: CollisionWorld, providers: readonly TargetProvider[], player: PlayerState, fov: number,
    turnedRight = 0, turnedUp = 0,
  ): Assist {
    assist.strength = 0;
    const yaw = player.yaw + player.recoil.x - turnedRight;
    const pitch = player.pitch + player.recoil.y + turnedUp;
    // Zoomed in, the same distance on screen is a smaller angle.
    const zoom = Math.tan((fov * Math.PI) / 360) / Math.tan((REFERENCE_FOV * Math.PI) / 360);
    let best = Infinity;
    let chosen: TargetView | null = null;
    for (let i = 0; i < providers.length; i++) {
      const list = providers[i].targets;
      for (let k = 0; k < list.length; k++) {
        const t = list[k];
        if (!t.alive) continue;
        // The point on the body line (chest to head) nearest the crosshair ray.
        viewDirection(yaw, pitch, to);
        const along = point.subVectors(t.chest, player.eye).dot(to);
        if (along <= 0.5 || along > MAX_DISTANCE) continue;
        // Up to the head itself, so that a head is never pulled off.
        const aimY = THREE.MathUtils.clamp(player.eye.y + to.y * along, t.chest.y - 0.15, t.head.y);
        point.set(t.chest.x, aimY, t.chest.z);
        to.subVectors(point, player.eye);
        const distance = to.length();
        const wantYaw = Math.atan2(-to.x, -to.z);
        const right = -THREE.MathUtils.euclideanModulo(wantYaw - yaw + Math.PI, Math.PI * 2) + Math.PI;
        const up = Math.asin(THREE.MathUtils.clamp(to.y / distance, -1, 1)) - pitch;
        const angle = Math.hypot(right * Math.cos(pitch), up);
        const body = Math.atan(BODY_RADIUS / distance);
        const inner = body + MARGIN * zoom;
        const outer = body + (MARGIN + OUTER) * zoom;
        const score = angle / outer;
        if (score >= 1 || score >= best) continue;
        if (!collision.lineOfSight(player.eye, t.chest) && !collision.lineOfSight(player.eye, t.head)) continue;
        best = score;
        chosen = t;
        assist.strength = 1 - THREE.MathUtils.smoothstep(angle, inner * 0.6, outer);
        assist.right = right;
        assist.up = up;
      }
    }
    if (!chosen) assist.strength = 0;
    return assist;
  }

  /** Changes input.look before the player reads it. Never moves the view while both thumbs are still. */
  function apply(
    dt: number, input: InputState, collision: CollisionWorld, providers: readonly TargetProvider[],
    player: PlayerState, fov: number,
  ): void {
    const looking = input.look.length() > STILL;
    const moving = input.move.length() > 0.1;
    if (!looking && !moving) return;
    const slices = Math.max(1, Math.ceil(dt / SLICE - 1e-3));
    const h = dt / slices;
    const lookX = input.look.x / slices;
    const lookY = input.look.y / slices;
    let right = 0;
    let up = 0;
    for (let i = 0; i < slices; i++) {
      const a = find(collision, providers, player, fov, right, up);
      const slow = 1 - SLOWDOWN * a.strength;
      let x = lookX * slow;
      let y = lookY * slow;
      // What is left to the target after this slice's own look input.
      const gapX = a.right - x;
      const gapY = a.up - y;
      const gap = Math.hypot(gapX, gapY);
      if (a.strength > 0 && gap > 1e-4) {
        const step = Math.min(gap, MAGNET_RATE * a.strength * h) / gap;
        // look.x turns right, look.y looks up.
        x += gapX * step;
        y += gapY * step;
      }
      right += x;
      up += y;
    }
    input.look.set(right, up);
  }

  return { find, apply };
}

/** How long the crosshair must rest on a target before auto-fire shoots. */
export const AUTO_FIRE_DELAY = 0.08;
