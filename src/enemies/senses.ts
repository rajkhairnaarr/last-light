import * as THREE from 'three';
import { sunDirection } from '../core/look';
import { type Agent, type World, between, createRayHit } from './agent';
import { RULES } from './rules';

const eye = new THREE.Vector3(), chest = new THREE.Vector3(), sun = new THREE.Vector3();
const ray = createRayHit();
let shadeAt = -1, shade = 1;

/** Harder to see in shade: a ray from the player toward the sun. Looked at twice a second. */
export function lightOnPlayer(w: World): number {
  if (w.clock - shadeAt < 0.5 && w.clock >= shadeAt) return shade;
  shadeAt = w.clock;
  chest.copy(w.ctx.player.position).y += 1.1;
  shade = w.ctx.look && w.ctx.collision.raycast(chest, sunDirection(w.ctx.look, sun), 60, ray) ? 0.72 : 1;
  return shade;
}

/** Free roam, and the player has left them alone long enough. */
export const atPeace = (w: World): boolean => w.peace > 0 && w.clock - w.provokedAt >= w.peace;

/** Sight, with a meter that fills faster the closer, more central and more lit the player is. */
export function see(w: World, a: Agent, dt: number): void {
  const player = w.ctx.player, pose = a.pose;
  const was = a.visible;
  a.visible = false;
  // High up is for the view: nobody looks for the player there.
  if (player.alive && !atPeace(w) && (player.position.y < RULES.skyTruce || w.clock - w.provokedAt < RULES.grudge)) {
    const head = a.points.head;
    eye.copy(player.position).y += player.crouching ? 1.0 : 1.65;
    chest.copy(player.position).y += player.crouching ? 0.65 : 1.15;
    const dx = eye.x - head.x, dz = eye.z - head.z, dist = Math.hypot(dx, eye.y - head.y, dz);
    const alert = a.state !== 'patrol' && a.state !== 'return';
    const range = (alert ? RULES.alertRange : RULES.sightRange) * lightOnPlayer(w);
    if (dist < range) {
      const off = Math.abs(THREE.MathUtils.euclideanModulo(Math.atan2(-dx, -dz) - pose.yaw + Math.PI, Math.PI * 2) - Math.PI);
      if ((off < (alert ? RULES.alertHalfAngle : RULES.sightHalfAngle) || dist < 2.5) &&
        (w.ctx.collision.lineOfSight(head, eye) || w.ctx.collision.lineOfSight(head, chest))) {
        a.visible = true;
        let rate = dist < 4 || alert ? 12 : 0.5 + 3 * (1 - dist / range);
        if (off > 0.6) rate *= 0.6;
        if (player.crouching) rate *= 0.6;
        if (Math.hypot(player.velocity.x, player.velocity.z) > 3) rate *= 1.4;
        a.meter = Math.min(1, a.meter + rate * dt);
      }
    }
  }
  if (a.visible) {
    // First sight after a gap starts the reaction clock again.
    if (!was && w.clock - a.lastSeen > 1.5) {
      a.sightedAt = w.clock;
      a.reactAt = w.clock + between(w, RULES.reactionMin, RULES.reactionMax);
      if (w.clock - a.lastSeen > 6) a.firstBurst = true;
    } else if (!was) {
      // A short break still takes a moment to pick up again.
      a.reactAt = Math.max(a.reactAt, w.clock + between(w, RULES.glanceMin, RULES.glanceMax));
    }
    if (a.meter >= 1) {
      a.lastSeen = w.clock;
      a.lastKnown.copy(player.position);
      a.known = true;
    }
  } else {
    a.meter = Math.max(0, a.meter - 0.15 * dt);
  }
}

/** A noise at `at`: the enemy learns roughly where, never exactly. */
export function hear(w: World, a: Agent, at: THREE.Vector3, range: number, loud: boolean): void {
  if (!a.alive || a.visible || atPeace(w) || a.pose.position.distanceTo(at) > range) return;
  const blur = Math.min(2.5, a.pose.position.distanceTo(at) * 0.08);
  a.lastKnown.set(at.x + between(w, -blur, blur), at.y, at.z + between(w, -blur, blur));
  a.known = true;
  a.noise = Math.max(a.noise, loud ? 2 : 1);
}

/** Tells the others nearby, after the time it takes to shout. */
export function alertGroup(w: World, from: Agent, radius = 30): void {
  // Nothing to tell.
  if (!from.known) return;
  for (const a of w.agents) {
    if (a === from || !a.alive || a.alertAt >= 0 || a.pose.position.distanceTo(from.pose.position) > radius) continue;
    a.alertAt = w.clock + between(w, 0.5, 1.2);
    a.alertPos.copy(from.lastKnown);
  }
}
