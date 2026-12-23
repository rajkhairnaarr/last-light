import * as THREE from 'three';
import type { GameContext, System, TargetHit, WeaponsApi } from '../core/types';
import { PLAYER } from '../player/createPlayer';
import { createHud } from '../ui/hud/createHud';
import { AUTO_FIRE_DELAY, createAimAssist } from './aimAssist';
import { createArsenal, type Intent } from './arsenal';
import { createShotResult, createTracer, falloff, scatter, viewDirection } from './ballistics';
import { HEADSHOT, MAX_RANGE, WEAPONS } from './data';
import { createRecoil } from './recoil';
import { createEffects } from './view/effects';
import { createViewModel } from './view/viewModel';

export const AIM_IN = 0.18;
export const AIM_OUT = 0.14;
const BLOOM_DECAY = 0.11;
const SHAKE_TIME = 0.22;
const PITCH_LIMIT = 1.5;

/** `aimAssist` runs before the player reads ctx.input.look, `system` after it. */
export function createWeapons(ctx: GameContext): { api: WeaponsApi; aimAssist: System; system: System } {
  const assist = createAimAssist();
  const tracer = createTracer();
  const result = createShotResult();
  const eyeDir = new THREE.Vector3();
  const muzzle = new THREE.Vector3();
  const forward = new THREE.Vector3();
  const right = new THREE.Vector3();
  const probe: TargetHit = { id: -1, distance: 0, point: new THREE.Vector3(), normal: new THREE.Vector3(), headshot: false };
  const world = createShotResult();
  const intent: Intent = { trigger: false, pressed: false, reload: false, swap: false };
  const fireEvent = { weapon: '', origin: muzzle, dir: eyeDir, end: result.end, byPlayer: true };
  const impact = { point: result.end, normal: result.normal, surface: result.surface };
  const reloadEvent = { weapon: '', duration: 0 };
  const namedEvent = { weapon: '' };

  let recoil: ReturnType<typeof createRecoil> | null = null;
  let bloom = 0;
  let spread = 0;
  let bloomHold = 0;
  /** Time the crosshair has rested on a target, -1 while it is on none. */
  let dwell = -1;

  /** Seconds of camera shake left after a kill. */
  let shake = 0;

  const arsenal = createArsenal(WEAPONS, {
    shot,
    empty(i) {
      namedEvent.weapon = WEAPONS[i].id;
      ctx.events.emit('weapon:empty', namedEvent);
    },
    reload(i, duration) {
      reloadEvent.weapon = WEAPONS[i].id;
      reloadEvent.duration = duration;
      ctx.events.emit('weapon:reload', reloadEvent);
    },
    swap(i) {
      bloom = 0;
      namedEvent.weapon = WEAPONS[i].id;
      ctx.events.emit('weapon:swap', namedEvent);
    },
  });

  // A shot (?shot) is for the scenery: no gun in it.
  const view = ctx.params.shot ? null : createViewModel(ctx, arsenal);
  const effects = ctx.params.shot ? null : createEffects(ctx, view ? (out) => view.muzzleWorld(out) : null);

  function buzz(ms: number): void {
    if (!ctx.settings.values.vibration) return;
    try {
      // Before the first tap the browser refuses and complains.
      if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;
      navigator.vibrate?.(ms);
    } catch { /* missing or blocked in an iframe */ }
  }

  /** Where the crosshair points, recoil included. */
  function aimDirection(out: THREE.Vector3): THREE.Vector3 {
    const p = ctx.player;
    return viewDirection(p.yaw + p.recoil.x, THREE.MathUtils.clamp(p.pitch + p.recoil.y, -PITCH_LIMIT, PITCH_LIMIT), out);
  }

  function shot(weapon: number, index: number): void {
    const def = WEAPONS[weapon];
    const player = ctx.player;
    aimDirection(eyeDir);
    right.set(-eyeDir.z, 0, eyeDir.x).normalize();
    const hip = 1 - player.aim;
    muzzle.copy(player.eye).addScaledVector(eyeDir, 0.6).addScaledVector(right, 0.16 * hip);
    muzzle.y -= 0.07 + 0.08 * hip;
    scatter(eyeDir, spread);
    tracer.trace(ctx.collision, ctx.targets, player.eye, eyeDir, muzzle, result);

    view?.fire();
    fireEvent.weapon = def.id;
    ctx.events.emit('weapon:fire', fireEvent);
    recoil?.kick(def, index);
    bloom = Math.min(def.spread.bloomMax, bloom + def.spread.bloom);
    bloomHold = 0.18;
    buzz(def.id === 'rifle' ? 9 : 16);

    if (result.kind === 'none') return;
    impact.surface = result.surface;
    ctx.events.emit('impact', impact);
    if (result.kind === 'target') {
      const amount = def.damage * falloff(result.distance) * (result.headshot ? HEADSHOT : 1);
      result.provider!.damage(result.id, amount, result.headshot, result.end, eyeDir);
    }
  }

  function updateSpread(): void {
    const s = WEAPONS[arsenal.current].spread;
    const p = ctx.player;
    const a = p.aim;
    const speed = Math.min(1.5, Math.hypot(p.velocity.x, p.velocity.z) / PLAYER.walk);
    spread = THREE.MathUtils.lerp(s.hip, s.aim, a) + bloom * (1 - 0.65 * a) + s.move * speed * (1 - 0.7 * a) * (p.grounded ? 1 : 0.35) + (p.grounded ? 0 : s.air * (1 - 0.85 * a));
    if (p.crouching) spread *= 0.7;
  }

  /** True once the crosshair has rested on a visible target long enough. */
  function autoFire(dt: number): boolean {
    if (!ctx.settings.values.autoFire || ctx.player.sprinting || arsenal.reloading || arsenal.swapping) {
      dwell = -1;
      return false;
    }
    aimDirection(forward);
    tracer.trace(ctx.collision, ctx.targets, ctx.player.eye, forward, ctx.player.eye, world);
    let on = false;
    if (world.kind === 'target' && world.distance < MAX_RANGE) {
      // Dead targets do not count, whatever the provider says.
      const list = world.provider!.targets;
      for (let i = 0; i < list.length; i++) if (list[i].id === world.id) on = list[i].alive && world.provider!.raycast(ctx.player.eye, forward, MAX_RANGE, probe);
    }
    // Counted from the first frame that saw it, so a long frame cannot fire early.
    dwell = !on ? -1 : dwell < 0 ? 0 : dwell + dt;
    return dwell >= AUTO_FIRE_DELAY - 1e-6;
  }

  function quiet(): void {
    shake = 0;
    dwell = -1;
    bloom = 0;
    arsenal.halt();
  }

  function reset(): void {
    quiet();
    arsenal.reset();
    recoil?.reset();
    if (ctx.player) ctx.player.aim = 0;
    view?.clear();
    effects?.clear(true);
  }

  const api: WeaponsApi = {
    list: arsenal.list,
    get current() { return arsenal.current; },
    set current(i: number) { arsenal.current = i; },
    get reloading() { return arsenal.reloading; },
    get reloadProgress() { return arsenal.reloadProgress; },
    get spread() { return spread; },
    addAmmo: (fraction) => arsenal.addAmmo(fraction),
    reset,
  };

  // Shots stay clean, and unit tests have no page to put it on.
  const hud = ctx.params.shot || !ctx.ui ? null : createHud(ctx, api);

  const offs: (() => void)[] = [];

  const system: System = {
    name: 'weapons',
    init() {
      recoil = createRecoil(ctx.player);
      updateSpread();
      offs.push(
        ctx.events.on('state', (e) => {
          if (e.phase === 'playing' && !e.paused) return;
          quiet();
          try { navigator.vibrate?.(0); } catch { /* not there */ }
          if (e.phase !== 'playing') {
            recoil!.reset();
            ctx.player.aim = 0;
          }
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
    update(dt) {
      const input = ctx.input;
      const player = ctx.player;
      // Taken every frame, used or not, so that nothing queues up.
      const pressed = input.consume('fire');
      const reload = input.consume('reload');
      const swap = input.consume('swap');
      effects?.update(dt);
      if (ctx.state.phase !== 'playing' || !player.alive) {
        view?.hide();
        hud?.update(dt);
        return;
      }

      const wantAim = input.held('aim') && !player.sprinting && !arsenal.reloading && !arsenal.swapping;
      player.aim = THREE.MathUtils.clamp(player.aim + (wantAim ? dt / AIM_IN : -dt / AIM_OUT), 0, 1);
      recoil!.update(dt);
      // Only bleeds off once the trigger rests, or the rifle would never open up.
      bloomHold -= dt;
      if (bloomHold < 0) bloom = Math.max(0, bloom - BLOOM_DECAY * Math.min(dt, -bloomHold));
      updateSpread();
      // Only the picture shakes: the player system resets the camera every frame, and shots ignore it.
      if (shake > 0) {
        const k = (shake / SHAKE_TIME) ** 2;
        const t = (SHAKE_TIME - shake) * 70;
        ctx.camera.rotation.z += Math.sin(t) * 0.012 * k;
        ctx.camera.rotation.x += Math.sin(t * 1.7) * 0.006 * k;
        shake -= dt;
      }
      // Placed before firing, so flash and tracer start at this frame's muzzle.
      view?.place(dt);

      const auto = autoFire(dt);
      intent.trigger = input.held('fire') || auto;
      intent.pressed = pressed;
      intent.auto = auto;
      intent.reload = reload;
      intent.swap = swap;
      arsenal.step(dt, intent);
      updateSpread();
      hud?.update(dt);
    },
    dispose() {
      for (const off of offs) off();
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
