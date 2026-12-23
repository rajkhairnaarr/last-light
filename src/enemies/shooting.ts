import * as THREE from 'three';
import { type Agent, type World, between, createRayHit } from './agent';
import { reachable } from './move';
import { RULES, hitChance, inView } from './rules';

const aim = new THREE.Vector3(), side = new THREE.Vector3();
const ray = createRayHit();
const fired = { weapon: 'enemy-rifle', origin: new THREE.Vector3(), dir: new THREE.Vector3(), end: new THREE.Vector3(), byPlayer: false };
const impact = { point: ray.point, normal: ray.normal, surface: ray.surface };
const warning = { id: 0, position: new THREE.Vector3() };

export function seenByPlayer(w: World, p: THREE.Vector3, fov = w.ctx.camera.fov, aspect = w.ctx.camera.aspect): boolean {
  const s = w.ctx.player;
  return inView(s.eye, s.yaw + s.recoil.x, s.pitch + s.recoil.y, fov, aspect, p);
}

/** The player has their sights on another enemy. */
function busyElsewhere(w: World, a: Agent): boolean {
  if (seenByPlayer(w, a.points.chest, 22, 1)) return false;
  for (const o of w.agents) if (o !== a && o.alive && seenByPlayer(w, o.points.chest, 14, 1)) return true;
  return false;
}

export function startBurst(w: World, a: Agent): boolean {
  if (a.burst > 0) return true;
  if (!a.visible || a.meter < 1 || w.clock < a.reactAt || w.clock < a.staggerUntil || (!w.shooters.has(a.id) && w.shooters.count >= w.maxShooters) || !w.shooters.acquire(a.id)) return false;
  a.burst = 3 + Math.floor(w.random() * 3);
  // The first burst of a meeting is a warning in itself: all of it goes wide.
  a.missing = a.firstBurst;
  a.firstBurst = false;
  a.nextShot = w.clock + 0.05;
  return true;
}

export function endBurst(w: World, a: Agent): void {
  a.burst = 0;
  w.shooters.release(a.id);
}

/** 60 Hz: fires the rounds of a running burst, keeping every fairness rule per round. */
export function updateBurst(w: World, a: Agent): void {
  if (a.burst <= 0 || w.clock < a.nextShot || w.clock < a.staggerUntil) return;
  const player = w.ctx.player, muzzle = a.points.muzzle, collision = w.ctx.collision;
  if (!a.visible || !player.alive || !collision.lineOfSight(a.points.chest, muzzle)) {
    endBurst(w, a);
    return;
  }
  if (a.pose.aim < 0.75) return;
  // Up on something, the ledge may be between the muzzle and them: find another angle.
  if (player.position.y - a.pose.position.y > 1.2) {
    aim.copy(player.position).y += 1.15;
    if (!collision.lineOfSight(muzzle, aim)) {
      a.blocked = true;
      endBurst(w, a);
      return;
    }
  }
  if (!seenByPlayer(w, a.points.chest)) {
    if (w.clock - a.warnedAt > RULES.warnFresh) {
      a.warnedAt = w.clock;
      warning.id = a.id;
      warning.position.copy(a.pose.position);
      w.ctx.events.emit('enemy:warn', warning);
    }
    if (w.clock - a.warnedAt < RULES.warnLead) return;
  }

  aim.copy(player.position).y += player.crouching ? 0.7 : 1.15;
  const distance = muzzle.distanceTo(aim);
  const chance = hitChance(distance, player.grounded === false ? player.velocity.length() : Math.hypot(player.velocity.x, player.velocity.z), w.clock - a.sightedAt, busyElsewhere(w, a), player.grounded === false);
  // Up high is where the fun is: however many are shooting, the hits come slowly. Never not at all.
  const high = player.grounded === false || player.position.y - a.pose.position.y > 1.2 || !reachable(w, player.position);
  const hit = !a.missing && (!high || w.clock >= w.highHitAt) && w.random() < chance * w.aim;
  side.set(aim.z - muzzle.z, 0, muzzle.x - aim.x).normalize();
  if (hit) {
    aim.addScaledVector(side, between(w, -0.12, 0.12)).y += between(w, -0.2, 0.2);
  } else {
    aim.addScaledVector(side, (w.random() < 0.5 ? -1 : 1) * between(w, 0.7, 1.4)).y += between(w, -0.2, 0.7);
  }
  fired.origin.copy(muzzle);
  const reach = muzzle.distanceTo(aim);
  fired.dir.subVectors(aim, muzzle).divideScalar(reach || 1);
  const blocked = collision.raycast(muzzle, fired.dir, hit ? reach : 80, ray);
  if (blocked) fired.end.copy(ray.point);
  else if (hit) {
    fired.end.copy(aim);
    if (high) {
      const gap = player.grounded === false ? RULES.highGapAir : Math.hypot(player.velocity.x, player.velocity.z) > 1 ? RULES.highGapMoving : RULES.highGap;
      w.highHitAt = w.clock + gap / w.danger;
    }
    player.hurt(Math.round(between(w, RULES.damageMin, RULES.damageMax) * (0.75 + 0.25 * w.danger)), muzzle);
  } else fired.end.copy(muzzle).addScaledVector(fired.dir, 80);
  w.ctx.events.emit('weapon:fire', fired);
  if (blocked) {
    impact.surface = ray.surface;
    w.ctx.events.emit('impact', impact);
  }
  a.pose.recoil = 1;
  a.nextShot = w.clock + RULES.shotGap;
  if (--a.burst <= 0) endBurst(w, a);
}
