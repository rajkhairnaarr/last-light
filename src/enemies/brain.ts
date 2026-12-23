import * as THREE from 'three';
import { type Agent, type EnemyState, type WantKind, type World, between } from './agent';
import { scoreCover } from './cover';
import { busy, goTo, halt } from './move';
import { RAY } from './nav';
import { RULES } from './rules';
import { alertGroup, see } from './senses';
import { endBurst, seenByPlayer, startBurst } from './shooting';

const from = new THREE.Vector3(), to = new THREE.Vector3(), point = new THREE.Vector3(), best = new THREE.Vector3(), side = new THREE.Vector3();
export const THINK = 0.1;
/** As far up as a rifle goes. */
export const MAX_PITCH = 1.45;
const WALK = 1.5, JOG = 2.9, RUN = 4.3;
/** Further than this, closing in beats standing. Nearer than CLOSE there is nothing left to close. */
const FAR = 18, CLOSE = 7;

export function enter(w: World, a: Agent, state: EnemyState): void {
  if (a.state === 'flank' && state !== 'flank') w.flankers.release(a.id);
  if (state !== 'peek') endBurst(w, a);
  a.state = state;
  a.stateAt = w.clock;
  a.phaseUntil = 0;
  a.exposed = false;
}

const faceYaw = (a: Agent, p: THREE.Vector3) => Math.atan2(a.pose.position.x - p.x, a.pose.position.z - p.z);

/** True when geometry hides a body standing `height` tall at p from a threat standing at `foe`. */
function hiddenFrom(w: World, p: THREE.Vector3, height: number, foe: THREE.Vector3): boolean {
  from.copy(foe).y += 1.6;
  to.copy(p).y += height;
  return !w.ctx.collision.lineOfSight(from, to);
}

/** Looks for a walkable spot near the cover from which a shot at the threat is open. */
function findPeek(w: World, a: Agent): void {
  const h = a.hide;
  side.set(h.z - a.lastKnown.z, 0, a.lastKnown.x - h.x).normalize();
  const first = a.crouchCover ? 0 : 1;
  for (let k = first; k <= 6; k++) {
    const d = k === 0 ? 0 : Math.ceil(k / 2) * 0.6 * (k % 2 ? 1 : -1);
    point.copy(h).addScaledVector(side, d);
    if (k && !w.nav.walkable(h.x, h.y, h.z, point.x, h.y, point.z, 0)) continue;
    if (!hiddenFrom(w, point, 1.55, a.lastKnown)) {
      a.peek.copy(point);
      return;
    }
  }
  a.peek.copy(h);
}

function taken(w: World, a: Agent, index: number): boolean {
  const p = w.ctx.level.coverPoints[index].position;
  for (const o of w.agents) {
    if (o === a || !o.alive) continue;
    if (o.cover === index || (o.cover >= 0 && o.hide.distanceToSquared(p) < 1.44) || o.pose.position.distanceToSquared(p) < 1) return true;
  }
  return false;
}

/** Best cover against what this enemy believes, or -1. */
export function chooseCover(w: World, a: Agent, avoid = -1): number {
  const list = w.ctx.level.coverPoints;
  let pick = -1, score = 0;
  for (let i = 0; i < list.length; i++) {
    if (i === avoid) continue;
    const c = list[i];
    const s = scoreCover(c, a.pose.position, a.lastKnown, taken(w, a, i), () => hiddenFrom(w, c.position, c.crouch ? 0.75 : 1.3, a.lastKnown));
    if (s === -Infinity) continue;
    // Machines work forward: cover further back than where it stands counts against.
    const gain = a.pose.position.distanceTo(a.lastKnown) - c.position.distanceTo(a.lastKnown);
    const v = s + THREE.MathUtils.clamp(gain, -12, 8) * 0.6 + w.random() * 1.5;
    if (pick < 0 || v > score) { pick = i; score = v; }
  }
  return pick;
}

/** Makes for cover, or fights from where it stands when there is none. */
export function takeCover(w: World, a: Agent, state: 'cover' | 'reposition', speed = RUN): void {
  // The armoured ones do not hide: they walk at whoever it is.
  if (a.pose.heavy) {
    if (a.state !== 'advance') startAdvance(w, a);
    return;
  }
  const index = chooseCover(w, a, state === 'reposition' ? a.cover : -1);
  enter(w, a, state);
  a.bursts = a.blanks = 0;
  a.cover = index;
  if (index >= 0) {
    const c = w.ctx.level.coverPoints[index];
    a.crouchCover = c.crouch;
    const n = w.nav.nearest(c.position);
    if (n >= 0) {
      // Claimed at once, so that nobody else picks it while the way there is being found.
      a.hide.set(w.nav.nodeX(n), w.nav.nodeY(n), w.nav.nodeZ(n));
      goTo(w, a, a.hide, speed, 'cover');
      return;
    }
    a.cover = -1;
  }
  noCover(w, a, speed);
}

/** Somebody overhead and no cover point helps: any roof or wall close by will. Else stand and fight. */
export function noCover(w: World, a: Agent, speed: number): void {
  if (a.lastKnown.y - a.pose.position.y > 1.5 && shelter(w, a, best)) {
    a.crouchCover = true;
    a.hide.copy(best);
    goTo(w, a, best, speed);
    return;
  }
  // Nothing to use and a long way off: close in rather than stand about.
  if (a.pose.position.distanceTo(a.lastKnown) > FAR) startAdvance(w, a);
  else holdHere(w, a);
}

/** Walks toward the player, stopping to fire. */
export function startAdvance(w: World, a: Agent): void {
  enter(w, a, 'advance');
  a.cover = -1;
  a.crouchCover = false;
  a.phaseUntil = w.clock + between(w, 1.2, 2.2);
  walkOn(w, a);
}

function walkOn(w: World, a: Agent): void {
  a.ordered.copy(a.lastKnown);
  goTo(w, a, a.lastKnown, a.pose.heavy ? RULES.heavyPace : JOG);
}

/** Legs of walking and halts to fire. `exposed` is the halt. */
function advance(w: World, a: Agent): void {
  const t = w.clock, p = a.pose.position;
  if (t < a.huntUntil) { a.lastKnown.copy(w.ctx.player.position); a.known = true; }
  if (a.burst > 0) {
    if (t > a.phaseUntil + 2) endBurst(w, a);
    return;
  }
  if (a.blocked) {
    a.blocked = false;
    if (seekAngle(w, a, a.pose.heavy ? RULES.heavyPace : JOG)) return;
  }
  const flat = Math.hypot(a.lastKnown.x - p.x, a.lastKnown.z - p.z);
  if (a.exposed) {
    if (t < a.phaseUntil) {
      if (!a.spent && a.visible && startBurst(w, a)) a.spent = true;
      return;
    }
    a.exposed = false;
    a.phaseUntil = t + (a.pose.heavy ? between(w, 2, 3.5) : between(w, 1.2, 2.2));
    // An ordinary one that has a view goes back to using what cover there is, closer in.
    if (!a.pose.heavy && a.visible && flat < FAR) { takeCover(w, a, 'reposition'); return; }
    walkOn(w, a);
    return;
  }
  const near = flat < CLOSE && Math.abs(a.lastKnown.y - p.y) < 2;
  if (a.visible && a.meter >= 1 && (near || t >= a.phaseUntil)) {
    halt(a);
    a.exposed = true;
    a.spent = false;
    a.phaseUntil = t + between(w, 1.4, 2);
  } else if (!busy(a)) {
    if (!a.visible && t >= a.huntUntil && flat < 2 && t - a.lastSeen > 3) search(w, a);
    else walkOn(w, a);
  } else if (a.want.kind === null && t >= a.phaseUntil && a.ordered.distanceToSquared(a.lastKnown) > 9) {
    a.phaseUntil = t + 1.5;
    walkOn(w, a);
  }
}

const SHELTER_RINGS = [0, 1.5, 3, 5, 7];
/** The closest floor a crouching body cannot be seen on from where the threat is. */
function shelter(w: World, a: Agent, out: THREE.Vector3): boolean {
  const p = a.pose.position;
  for (let q = 0; q < SHELTER_RINGS.length; q++) {
    for (let k = 0; k < (q ? 8 : 1); k++) {
      const angle = (k * Math.PI) / 4 + a.slot, r = SHELTER_RINGS[q];
      const n = w.nav.floor(p.x + Math.sin(angle) * r, p.z + Math.cos(angle) * r, p.y);
      if (n < 0) continue;
      point.set(w.nav.nodeX(n), w.nav.nodeY(n), w.nav.nodeZ(n));
      if (Math.abs(point.y - p.y) > 2 || !hiddenFrom(w, point, 0.95, a.lastKnown)) continue;
      // Only a place to fight from: it must open up standing, or a step aside.
      out.copy(point);
      a.hide.copy(out);
      findPeek(w, a);
      if (hiddenFrom(w, a.peek, 1.55, a.lastKnown)) continue;
      return true;
    }
  }
  return false;
}

/** Fights from the spot it is on. */
function holdHere(w: World, a: Agent): void {
  halt(a);
  a.hide.copy(a.pose.position);
  findPeek(w, a);
  // No shot from here, not even a step aside (the target is up high): ask where there is one,
  // and fight from here until the answer comes.
  if (a.cover < 0 && a.lastKnown.y - a.pose.position.y > 1.2 && w.clock - a.gaveUpAt > 4 && hiddenFrom(w, a.peek, 1.55, a.lastKnown)) {
    w.search.ask(a, 'hold', a.lastKnown);
  }
  if (a.state !== 'peek') enter(w, a, 'peek');
  a.crouchCover = hiddenFrom(w, a.hide, 0.75, a.lastKnown);
}

/** Exposure is sampled once per cell of this size: a ray for every node cost 10 ms. */
const COARSE = 1.8;
const sampled = new Map<number, number>();

/** The flank being searched for. There is only ever one search in flight. */
let flankWorld: World, flankAgent: Agent;

/** Cost of walking where the player can see, as far as this enemy knows. */
function exposure(x: number, y: number, z: number): number {
  const w = flankWorld;
  const i = Math.round(x / COARSE), j = Math.round(z / COARSE), k = Math.round(y / 2);
  const key = ((i + 512) * 1024 + j + 512) * 16 + k;
  let cost = sampled.get(key);
  if (cost === undefined) {
    point.set(i * COARSE, y + 1.2, j * COARSE);
    cost = 0;
    if (seenByPlayer(w, point, 80, w.ctx.camera.aspect)) {
      from.copy(flankAgent.lastKnown).y += 1.6;
      w.nav.extra += RAY;
      if (w.ctx.collision.lineOfSight(from, point)) cost = 6;
    }
    sampled.set(key, cost);
  }
  return cost;
}

/** The node cost for this enemy's flank, for the search queue. */
export function flankCost(w: World, a: Agent): typeof exposure {
  flankWorld = w;
  flankAgent = a;
  sampled.clear();
  return exposure;
}

/** Round the side, out of view. Only one at a time. True when the way there has been ordered. */
export function startFlank(w: World, a: Agent): boolean {
  if (!w.flankers.acquire(a.id)) return false;
  const foe = a.lastKnown, p = a.pose.position;
  const base = Math.atan2(p.x - foe.x, p.z - foe.z);
  let score = -Infinity;
  from.copy(foe).y += 1.6;
  for (let k = 0; k < 12; k++) {
    const angle = base + (k % 2 ? 1 : -1) * between(w, 1.0, 2.2), r = between(w, 8, 15);
    point.set(foe.x + Math.sin(angle) * r, foe.y, foe.z + Math.cos(angle) * r);
    const n = w.nav.nearest(point);
    if (n < 0) continue;
    point.set(w.nav.nodeX(n), w.nav.nodeY(n) + 1.5, w.nav.nodeZ(n));
    if (Math.abs(point.y - from.y) > 4 || !w.ctx.collision.lineOfSight(point, from)) continue;
    const s = (seenByPlayer(w, point) ? 0 : 10) - p.distanceTo(point) * 0.2;
    if (s > score) { score = s; best.set(point.x, point.y - 1.5, point.z); }
  }
  if (score > -Infinity) {
    w.search.ask(a, 'flank', best);
    return true;
  }
  w.flankers.release(a.id);
  return false;
}

/** Whether a spot the queue found to shoot from is worth going to. */
export function worthIt(w: World, a: Agent, spot: THREE.Vector3): boolean {
  if (spot.distanceToSquared(a.pose.position) <= 2) return false;
  return a.want.kind !== 'hold' || !hiddenFrom(w, spot, 1.55, a.lastKnown);
}

/** The queue has an answer: a path is already in place when `found`. */
export function arrived(w: World, a: Agent, kind: WantKind, found: boolean): void {
  if (kind === 'flank') {
    if (!found) { w.flankers.release(a.id); return; }
    enter(w, a, 'flank');
    a.cover = -1;
    a.speed = 3.4;
  } else if (kind === 'hold' || kind === 'angle') {
    if (!found) return;
    if (a.pose.heavy) {
      // Walks to the better spot and carries on from there.
      enter(w, a, 'advance');
      a.phaseUntil = w.clock + 2;
      a.speed = RULES.heavyPace;
      return;
    }
    enter(w, a, 'reposition');
    a.cover = -1;
    a.speed = kind === 'hold' ? JOG : a.speed;
    if (kind === 'hold') a.crouchCover = false;
  } else if (kind === 'cover') {
    if (found) a.hide.copy(a.goal);
    else {
      a.cover = -1;
      noCover(w, a, a.speed);
    }
  }
}

/** Asks for somewhere to shoot from, not more often than every few seconds. */
function seekAngle(w: World, a: Agent, speed: number): boolean {
  if (w.clock - a.angleAt < 4) return false;
  a.angleAt = w.clock;
  a.speed = speed;
  w.search.ask(a, 'angle', a.lastKnown);
  return true;
}

function engage(w: World, a: Agent, shout: boolean): void {
  if (shout) alertGroup(w, a);
  takeCover(w, a, 'cover');
}

function search(w: World, a: Agent): void {
  enter(w, a, 'search');
  a.cover = -1;
  a.searched = 0;
  goTo(w, a, a.lastKnown, 2.4);
}

function goHome(w: World, a: Agent): void {
  enter(w, a, 'return');
  a.cover = -1;
  a.known = false;
  a.meter = 0;
  a.firstBurst = true;
  const route = a.route;
  if (!route) return;
  let d = Infinity;
  route.points.forEach((p, i) => {
    const e = p.distanceToSquared(a.pose.position);
    if (e < d) { d = e; a.routeIndex = i; }
  });
  goTo(w, a, route.points[a.routeIndex], WALK);
}

/** Loses interest, whatever it was doing, and goes back to its round. */
export function relax(w: World, a: Agent): void {
  a.alertAt = -1;
  a.huntUntil = a.noise = 0;
  if (a.state === 'patrol' || a.state === 'return') return;
  endBurst(w, a);
  halt(a);
  w.flankers.release(a.id);
  a.visible = a.blocked = false;
  a.waitUntil = 0;
  goHome(w, a);
}

function decide(w: World, a: Agent): void {
  if (w.clock - a.lastSeen > 5) search(w, a);
  else if (a.pose.position.distanceTo(a.lastKnown) > 11 && w.random() < 0.5) startAdvance(w, a);
  else if (w.random() < 0.45 && startFlank(w, a)) return;
  else takeCover(w, a, 'reposition');
}

function peek(w: World, a: Agent): void {
  const t = w.clock;
  // Waiting to hear where to go: hold on here, aiming, and let a burst finish.
  if (a.want.kind === 'flank' || a.want.kind === 'hold' || a.want.kind === 'angle') {
    if (a.burst > 0 && t > a.phaseUntil + 2) endBurst(w, a);
    else if (a.burst === 0 && a.exposed && !a.spent && a.visible && startBurst(w, a)) a.spent = true;
    return;
  }
  if (a.blocked) {
    a.blocked = false;
    if (seekAngle(w, a, JOG)) return;
  }
  const overhead = a.lastKnown.y - a.pose.position.y;
  if (a.visible && !a.moving && overhead > 4 && w.clock - a.gaveUpAt > 4 &&
    Math.hypot(a.lastKnown.x - a.pose.position.x, a.lastKnown.z - a.pose.position.z) < overhead * 0.45 &&
    seekAngle(w, a, RUN)) return;
  if (a.burst > 0) {
    // Seeing the burst through. A warned enemy waits out its warning, within reason.
    if (t > a.phaseUntil + 2) endBurst(w, a);
    return;
  }
  if (a.exposed) {
    if (t >= a.phaseUntil) {
      a.exposed = false;
      // Came up and found nobody: remember that.
      if (!a.visible) a.blanks++;
      a.phaseUntil = t + between(w, 0.8, 2);
      if (a.peek.distanceToSquared(a.hide) > 0.04) goTo(w, a, a.hide, JOG);
    } else if (!a.moving && !a.spent && startBurst(w, a)) {
      // One burst per look: back down straight after.
      a.spent = true;
      a.bursts++;
      a.phaseUntil = t + between(w, 0.7, 1.1);
    }
  } else if (t >= a.phaseUntil) {
    const lost = t - a.lastSeen > 3;
    if (a.bursts >= 2 || a.blanks >= 2 || t - a.stateAt > 7 || (lost && a.blanks >= 1)) {
      decide(w, a);
      return;
    }
    if (a.visible && !a.moving && a.cover >= 0 && !hiddenFrom(w, a.hide, a.crouchCover ? 0.75 : 1.3, a.lastKnown)) {
      // Flanked: this cover no longer covers.
      takeCover(w, a, 'reposition');
      return;
    }
    findPeek(w, a);
    a.exposed = true;
    a.spent = false;
    a.phaseUntil = t + between(w, 2, 2.8);
    if (a.peek.distanceToSquared(a.hide) > 0.04) goTo(w, a, a.peek, JOG);
  }
}

/** 10 Hz: senses, then the state machine, then what the body should be doing. */
export function think(w: World, a: Agent): void {
  see(w, a, THINK);
  const t = w.clock;
  // An order to flank that was overtaken by something else frees the place for another.
  if (a.state !== 'flank' && a.want.kind !== 'flank') w.flankers.release(a.id);
  const calm = a.state === 'patrol' || a.state === 'return' || a.state === 'suspicious' || a.state === 'search';
  if (a.alertAt >= 0 && t >= a.alertAt) {
    a.alertAt = -1;
    if (calm) {
      if (!a.visible) { a.lastKnown.copy(a.alertPos); a.known = true; }
      a.meter = 1;
      engage(w, a, false);
    }
  } else if (calm && a.visible && a.meter >= 1) engage(w, a, true);
  else if (calm && a.noise >= 2) {
    // Gunfire. Searchers turn to it, the rest take cover facing it.
    a.meter = 1;
    engage(w, a, true);
  }

  switch (a.state) {
    case 'patrol': {
      if (a.noise > 0 || a.meter > 0.3) {
        if (a.visible) { a.lastKnown.copy(w.ctx.player.position); a.known = true; }
        halt(a);
        enter(w, a, 'suspicious');
        break;
      }
      const route = a.route;
      if (!route || busy(a)) break;
      if (a.waitUntil === 0) a.waitUntil = t + between(w, 0.8, 2.5);
      else if (t >= a.waitUntil) {
        a.waitUntil = 0;
        a.routeIndex = (a.routeIndex + 1) % route.points.length;
        goTo(w, a, route.points[a.routeIndex], WALK);
      }
      break;
    }
    case 'suspicious':
      if (t - a.stateAt > 1.4 && !busy(a) && a.phaseUntil === 0) {
        a.phaseUntil = 1;
        goTo(w, a, a.lastKnown, WALK);
      }
      if ((a.phaseUntil === 1 && !busy(a) && t - a.stateAt > 4) || t - a.stateAt > 12) goHome(w, a);
      break;
    case 'cover':
    case 'reposition':
      if (!busy(a) || t - a.stateAt > 9) holdHere(w, a);
      break;
    case 'peek':
      if (t - a.lastSeen > 7 && t - a.stateAt > 3) search(w, a);
      else peek(w, a);
      break;
    case 'advance':
      advance(w, a);
      break;
    case 'flank':
      if (!busy(a) || t - a.stateAt > 14 || (a.visible && a.pose.position.distanceTo(a.lastKnown) < 12)) holdHere(w, a);
      break;
    case 'search':
      if (t - a.stateAt > 18) goHome(w, a);
      else if (!busy(a)) {
        if (a.waitUntil === 0) a.waitUntil = t + between(w, 1.2, 2.2);
        else if (t >= a.waitUntil) {
          a.waitUntil = 0;
          if (++a.searched > 3) goHome(w, a);
          else {
            // Poke about near where the search ended up, on the floor.
            goTo(w, a, point.set(a.goal.x + between(w, -6, 6), a.goal.y, a.goal.z + between(w, -6, 6)), 2);
          }
        }
      }
      break;
    case 'return':
      if (a.noise > 0 || a.meter > 0.3) { halt(a); enter(w, a, 'suspicious'); }
      else if (!busy(a)) enter(w, a, 'patrol');
      break;
  }
  a.noise = 0;
  posture(w, a);
}

/** Where to look, how low to be, where the rifle is. */
function posture(w: World, a: Agent): void {
  const p = a.pose.position, t = w.clock;
  const firing = a.state === 'advance' && a.exposed;
  const watching = firing || a.state === 'peek' || a.state === 'suspicious' || (a.visible && a.meter >= 1);
  const running = a.moving && a.speed >= RUN && a.state !== 'peek';
  if (a.moving && (running || !watching) && a.path.n) {
    const i = a.path.i * 3;
    point.set(a.path.pts[i], p.y, a.path.pts[i + 2]);
    if (point.distanceToSquared(p) > 0.04) a.wantYaw = faceYaw(a, point);
  } else if (a.known) a.wantYaw = faceYaw(a, a.lastKnown);
  else if (a.state === 'search') a.wantYaw += Math.sin(t * 2 + a.slot) * 0.2;
  if (a.state === 'search' && !a.moving) a.wantYaw += Math.sin(t * 1.7 + a.slot) * 0.25;

  a.wantCrouch = a.state === 'peek' && !a.exposed && a.burst === 0 && !a.moving && a.crouchCover ? 1 : 0;
  a.wantAim = a.state === 'patrol' || a.state === 'return' || running ? 0 : firing || a.burst > 0 ? 1 : a.state === 'peek' ? (a.exposed ? 1 : 0.2) : 0.6;
  // A target in sight is aimed at where it is now, up on a roof or mid-jump.
  const foe = a.visible && a.meter >= 1 ? w.ctx.player.position : a.lastKnown;
  a.wantPitch = a.known ? THREE.MathUtils.clamp(Math.atan2(foe.y + 1.2 - a.points.chest.y, Math.max(0.5, Math.hypot(foe.x - p.x, foe.z - p.z))), -1.2, MAX_PITCH) : 0;
}
