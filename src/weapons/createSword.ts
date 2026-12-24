import * as THREE from 'three';
import type { GameContext, System, TargetHit, TargetProvider, TargetView, WeaponsApi } from '../core/types';
import { PLAYER } from '../player/createPlayer';
import { createHud } from '../ui/hud/createHud';
import { AUTO_FIRE_DELAY, createAimAssist } from './aimAssist';
import { createShotResult, createTracer, viewDirection } from './ballistics';
import { createEffects } from './view/effects';
import { createSwordView } from './view/swordView';

export const SWORD = {
  /** How far a target is picked from the eye. */
  range: 45,
  /** Half angle of the cone about the view: wide up to `near`, narrowed by `far`. */
  near: 6, far: 24, coneNear: (45 * Math.PI) / 180, coneFar: (14 * Math.PI) / 180,
  /** Nearer than this is cut where the player stands. */
  cutAt: 3.2,
  /** From the start of the swing to the blade landing. */
  cutDelay: 0.09,
  chargeSpeed: 62,
  /** A charge ends this far from the chest. */
  stopShort: 2,
  /** No charge lasts longer, however the target runs. */
  maxCharge: 1.5,
  /** Everything this near and in front is cut with it. */
  reach: 2.8,
  /** How far off straight ahead still counts as in front (cosine). */
  front: 0.3,
  cadence: 0.32,
  buffer: 0.15,
  /** A swing at nothing in the air carries the player this far. */
  surge: 12, surgeSpeed: 45,
  heal: 8,
  /** How fast the view comes round to whoever is being charged, per second. */
  turn: 7,
  /** More than any robot has. */
  damage: 10_000,
  spread: 0.012,
  /** The point of the body a charge is steered by, above the feet. */
  heart: 1.1,
} as const;

const SHAKE_TIME = 0.22;
/** Seconds of quiet flight before the HUD fades for the view. */
const CALM = 0.8;

export interface Mark { provider: TargetProvider | null; view: TargetView | null; id: number }

/** Half angle of the cone at a distance. */
export function coneAt(distance: number): number {
  return THREE.MathUtils.lerp(SWORD.coneNear, SWORD.coneFar, THREE.MathUtils.clamp((distance - SWORD.near) / (SWORD.far - SWORD.near), 0, 1));
}

const to = new THREE.Vector3();

/**
 * The robot an attack goes for: alive, in clear sight of the eye, within range and inside the cone
 * about `forward` (unit). The most central and nearest wins. Writes `out`; false when there is none.
 */
export function pickTarget(
  eye: THREE.Vector3, forward: THREE.Vector3, providers: readonly TargetProvider[],
  sees: (a: THREE.Vector3, b: THREE.Vector3) => boolean, out: Mark,
): boolean {
  let best = Infinity;
  out.provider = out.view = null;
  out.id = -1;
  for (let i = 0; i < providers.length; i++) {
    const list = providers[i].targets;
    for (let k = 0; k < list.length; k++) {
      const t = list[k];
      if (!t.alive) continue;
      to.subVectors(t.chest, eye);
      const d = to.length();
      if (d > SWORD.range) continue;
      const angle = d > 1e-4 ? Math.acos(THREE.MathUtils.clamp(to.dot(forward) / d, -1, 1)) : 0;
      const cone = coneAt(d);
      if (angle > cone) continue;
      const score = angle / cone + (1.5 * d) / SWORD.range;
      if (score >= best || !(sees(eye, t.chest) || sees(eye, t.head))) continue;
      best = score;
      out.provider = providers[i];
      out.view = t;
      out.id = t.id;
    }
  }
  return out.view !== null;
}

const enum Mode { Idle, Cut, Charge }

/** The sword: the same shape as createWeapons. `aimAssist` runs before the player reads the look, `system` after it. */
export function createSword(ctx: GameContext): { api: WeaponsApi; aimAssist: System; system: System } {
  const assist = createAimAssist();
  const tracer = createTracer();
  const probe = createShotResult();
  const check: TargetHit = { id: -1, distance: 0, point: new THREE.Vector3(), normal: new THREE.Vector3(), headshot: false };
  /** Whoever an attack would go for now, for the mark on the screen. */
  const next: Mark = { provider: null, view: null, id: -1 };
  let lookAgain = 0;
  const mark: Mark = { provider: null, view: null, id: -1 };
  const eye = new THREE.Vector3(), heart = new THREE.Vector3(), forward = new THREE.Vector3();
  /** Where the charge is heading, and the way there. */
  const goal = new THREE.Vector3(), along = new THREE.Vector3();
  const hitPoint = new THREE.Vector3(), hitDir = new THREE.Vector3();
  const swingEvent = { combo: 0, charge: false };
  const hitEvent = { point: hitPoint, dir: hitDir, killed: false };

  let mode: Mode = Mode.Idle;
  /** Until the blade lands, or how long the charge has run. */
  let timer = 0;
  let cooldown = 0;
  /** A tap waiting its turn: seconds it is still good for. */
  let buffer = 0;
  /** Tapped while a swing was still on its way: the next one follows it. */
  let queued = false;
  let combo = 0;
  let charged = false;
  let dwell = -1;
  let shake = 0;
  let calm = 0;
  let peaceful = false;

  const list = [{ id: 'sword', name: 'Sword', magazine: 1, magazineSize: 1, reserve: 0 }];
  const view = ctx.params.shot ? null : createSwordView(ctx);
  // Robot fire, sparks where they are cut.
  const effects = ctx.params.shot ? null : createEffects(ctx, null);

  const api: WeaponsApi = {
    list,
    blade: true,
    get aimed() { return next.view; },
    get current() { return 0; },
    set current(_: number) { /* there is only the sword */ },
    reloading: false,
    reloadProgress: 0,
    spread: SWORD.spread,
    addAmmo() {},
    reset,
  };
  // For the picture tool, to stop a swing half way.
  Object.assign(api, { view });
  // Shots stay clean, and unit tests have no page to put it on.
  const hud = ctx.params.shot || !ctx.ui ? null : createHud(ctx, api);

  function buzz(ms: number): void {
    if (!ctx.settings.values.vibration) return;
    try {
      // Before the first tap the browser refuses and complains.
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      navigator.vibrate?.(ms);
    } catch { /* missing or blocked in an iframe */ }
  }

  const sees = (a: THREE.Vector3, b: THREE.Vector3) => ctx.collision.lineOfSight(a, b);
  const live = () => mark.view !== null && mark.view.id === mark.id && mark.view.alive;

  /** Eye and heart from where the body is now: the drawn eye lags a step behind a charge. */
  function body(): void {
    const p = ctx.player;
    eye.copy(p.position).y += (p.crouching ? PLAYER.crouchHeight : PLAYER.standHeight) - PLAYER.eyeDrop;
    heart.copy(p.position).y += SWORD.heart;
  }

  const look = (out: THREE.Vector3) => viewDirection(ctx.player.yaw, ctx.player.pitch, out);

  /** Turns the charge onto where the chest is now, to end just short of it. */
  function steer(): void {
    body();
    // Only the head showing over something: go for that, and so over it.
    if (live()) goal.copy(sees(eye, mark.view!.chest) ? mark.view!.chest : mark.view!.head);
    along.subVectors(goal, heart);
    const distance = along.length();
    const left = distance - SWORD.stopShort;
    if (distance > 1e-4) along.divideScalar(distance);
    ctx.player.charge?.(along, SWORD.chargeSpeed, left > 0.02 ? left / SWORD.chargeSpeed : 0);
  }

  /** The view follows the charge, so whoever is cut is in the middle of it. */
  function face(dt: number): void {
    const p = ctx.player, k = 1 - Math.exp(-SWORD.turn * dt);
    // The player's own hand wins: any look of theirs ends it for this charge.
    if (Math.abs(p.yaw - leftYaw) > 0.002 || Math.abs(p.pitch - leftPitch) > 0.002) following = false;
    if (!following || !live()) return;
    to.subVectors(mark.view!.chest, eye);
    const flat = Math.hypot(to.x, to.z);
    if (flat < 1) return;
    p.yaw += (THREE.MathUtils.euclideanModulo(Math.atan2(-to.x, -to.z) - p.yaw + Math.PI, Math.PI * 2) - Math.PI) * k;
    p.pitch += (THREE.MathUtils.clamp(Math.atan2(to.y, flat), -1.2, 1.2) - p.pitch) * k;
    leftYaw = p.yaw;
    leftPitch = p.pitch;
  }

  function swing(): void {
    const player = ctx.player;
    following = true;
    leftYaw = player.yaw;
    leftPitch = player.pitch;
    buffer = 0;
    queued = false;
    timer = 0;
    body();
    look(forward);
    const found = pickTarget(eye, forward, ctx.targets, sees, mark);
    charged = false;
    if (found && heart.distanceTo(mark.view!.chest) >= SWORD.cutAt) {
      goal.copy(mark.view!.chest);
      steer();
      charged = !!player.charging;
    } else if (!found && (player.flying || !player.grounded)) {
      along.copy(forward);
      player.charge?.(along, SWORD.surgeSpeed, SWORD.surge / SWORD.surgeSpeed);
      charged = !!player.charging;
    }
    mode = charged ? Mode.Charge : Mode.Cut;
    if (!charged) timer = SWORD.cutDelay;
    swingEvent.combo = combo;
    swingEvent.charge = charged && found;
    view?.swing(combo, charged);
    ctx.events.emit('sword:swing', swingEvent);
    combo = (combo + 1) % 3;
    buzz(8);
  }

  function cut(provider: TargetProvider, target: TargetView): void {
    hitPoint.copy(target.chest);
    hitDir.subVectors(hitPoint, eye).normalize();
    provider.damage(target.id, SWORD.damage, false, hitPoint, hitDir);
    hitEvent.killed = !target.alive;
    const player = ctx.player;
    if (hitEvent.killed) player.health = Math.min(player.maxHealth, player.health + SWORD.heal);
    view?.hit(hitPoint, hitDir);
    ctx.events.emit('sword:hit', hitEvent);
  }

  /** The blade lands: on the one it went for, and on whatever else is within reach in front. */
  function land(): void {
    if (ctx.player.charging) ctx.player.charge?.(along, SWORD.chargeSpeed, 0);
    body();
    if (charged) forward.copy(along);
    else look(forward);
    view?.strike();
    const main = live() ? mark.view : null;
    // A charge that a wall stopped short does not reach through it.
    if (main && heart.distanceTo(main.chest) <= SWORD.cutAt + 0.8 && (sees(eye, main.chest) || sees(eye, main.head))) cut(mark.provider!, main);
    for (let i = 0; i < ctx.targets.length; i++) {
      const provider = ctx.targets[i];
      for (let k = 0; k < provider.targets.length; k++) {
        const t = provider.targets[k];
        if (!t.alive || t === main) continue;
        to.subVectors(t.chest, heart);
        const d = to.length();
        if (d > SWORD.reach || (d > 0.5 && to.dot(forward) < SWORD.front * d)) continue;
        if (sees(eye, t.chest) || sees(eye, t.head)) cut(provider, t);
      }
    }
    mode = Mode.Idle;
    mark.provider = mark.view = null;
    cooldown = SWORD.cadence;
    if (queued) buffer = SWORD.cadence + SWORD.buffer;
    queued = false;
  }

  /** True once a robot within reach has been under the crosshair long enough (the Auto-attack setting). */
  function autoAttack(dt: number): boolean {
    if (!ctx.settings.values.autoFire) {
      dwell = -1;
      return false;
    }
    body();
    look(forward);
    tracer.trace(ctx.collision, ctx.targets, eye, forward, eye, probe);
    let on = false;
    if (probe.kind === 'target' && probe.distance <= SWORD.cutAt) {
      const targets = probe.provider!.targets;
      for (let i = 0; i < targets.length; i++) if (targets[i].id === probe.id) on = targets[i].alive && probe.provider!.raycast(eye, forward, SWORD.cutAt, check);
    }
    dwell = !on ? -1 : dwell < 0 ? 0 : dwell + dt;
    return dwell >= AUTO_FIRE_DELAY - 1e-6;
  }

  let auto = false;
  /** Held at the last frame, so its press has been counted: one tap is one swing. */
  let holding = false;
  /** Whether the view still follows the charge, and where it was left. */
  let following = true, leftYaw = 0, leftPitch = 0;
  function tryStart(): void {
    if (mode !== Mode.Idle || cooldown > 1e-6 || ctx.state.phase !== 'playing' || !ctx.player.alive) return;
    if (buffer > 0 || auto || holding) swing();
  }

  /** In flight with no robot about and the blade at rest, the HUD fades for the view. */
  function fade(dt: number): void {
    const player = ctx.player;
    let busy = !player.flying || mode !== Mode.Idle || ctx.input.held('fire');
    for (let i = 0; !busy && i < ctx.targets.length; i++) {
      const targets = ctx.targets[i].targets;
      for (let k = 0; !busy && k < targets.length; k++) busy = targets[k].alive && targets[k].chest.distanceToSquared(player.eye) < SWORD.range * SWORD.range;
    }
    calm = busy ? 0 : calm + dt;
    setPeaceful(calm > CALM);
  }

  function setPeaceful(on: boolean): void {
    if (on === peaceful || typeof document === 'undefined') return;
    peaceful = on;
    document.documentElement?.classList?.toggle('peaceful', on);
  }

  function quiet(): void {
    mode = Mode.Idle;
    mark.provider = mark.view = null;
    buffer = shake = timer = 0;
    queued = auto = holding = false;
    dwell = -1;
    calm = 0;
    next.view = null;
    setPeaceful(false);
  }

  function reset(): void {
    quiet();
    cooldown = 0;
    combo = 0;
    if (ctx.player) ctx.player.aim = 0;
    view?.clear();
    effects?.clear(true);
  }

  const offs: (() => void)[] = [];

  const system: System = {
    name: 'weapons',
    init() {
      offs.push(
        ctx.events.on('state', (e) => {
          if (e.phase === 'playing' && !e.paused) return;
          quiet();
          try { navigator.vibrate?.(0); } catch { /* not there */ }
          view?.clear();
          effects?.clear();
          // The title menu has the camera to itself.
          if (e.phase !== 'playing' && !e.paused) view?.hide();
        }),
        ctx.events.on('enemy:hit', (e) => {
          buzz(e.killed ? 40 : 24);
          if (e.killed) shake = SHAKE_TIME;
        }),
        ctx.events.on('player:damage', () => buzz(45)),
      );
    },
    fixedUpdate(dt) {
      if (ctx.state.phase !== 'playing' || !ctx.player.alive) return;
      cooldown = Math.max(0, cooldown - dt);
      if (mode === Mode.Charge) {
        // Over when the player says so: there, or stopped by something.
        if (ctx.player.charging && mark.view && (timer += dt) < SWORD.maxCharge) {
          steer();
          face(dt);
        }
        if (!ctx.player.charging || timer >= SWORD.maxCharge) land();
      } else if (mode === Mode.Cut && (timer -= dt) <= 1e-6) land();
      tryStart();
      if (mode === Mode.Idle) buffer = Math.max(0, buffer - dt);
    },
    update(dt) {
      const input = ctx.input;
      const player = ctx.player;
      // Taken every frame, used or not, so that nothing queues up.
      const pressed = input.consume('fire');
      input.consume('reload');
      input.consume('swap');
      effects?.update(dt);
      if (ctx.state.phase !== 'playing' || !player.alive) {
        view?.hide();
        hud?.update(dt);
        return;
      }
      player.aim = 0;
      auto = autoAttack(dt);
      holding = input.held('fire');
      if (pressed) {
        if (mode === Mode.Idle) buffer = SWORD.buffer;
        else queued = true;
      }
      tryStart();
      // Only the picture shakes: the player system resets the camera every frame.
      if (shake > 0) {
        const k = (shake / SHAKE_TIME) ** 2;
        const t = (SHAKE_TIME - shake) * 70;
        ctx.camera.rotation.z += Math.sin(t) * 0.012 * k;
        ctx.camera.rotation.x += Math.sin(t * 1.7) * 0.006 * k;
        shake -= dt;
      }
      if ((lookAgain -= dt) <= 0 || !next.view?.alive) {
        lookAgain = 0.08;
        if (mode === Mode.Charge && live()) next.view = mark.view;
        else {
          body();
          look(forward);
          pickTarget(eye, forward, ctx.targets, sees, next);
        }
      }
      view?.rest(peaceful);
      view?.place(dt);
      fade(dt);
      hud?.update(dt);
    },
    dispose() {
      for (const off of offs) off();
      setPeaceful(false);
      view?.dispose();
      effects?.dispose();
      hud?.dispose();
    },
  };

  const aimSystem: System = {
    name: 'aim-assist',
    update(dt) {
      if (ctx.state.phase !== 'playing' || !ctx.player.alive) return;
      if (ctx.input.device !== 'touch' || !ctx.settings.values.aimAssist) return;
      assist.apply(dt, ctx.input, ctx.collision, ctx.targets, ctx.player, ctx.camera.fov);
    },
  };

  return { api, aimAssist: aimSystem, system };
}
