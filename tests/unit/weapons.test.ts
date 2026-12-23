import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createEventBus } from '../../src/core/EventBus';
import { createGameState } from '../../src/core/state';
import type { Collider, GameContext, TargetProvider } from '../../src/core/types';
import { DEFAULT_SETTINGS } from '../../src/game/settingsStore';
import { createInputState } from '../../src/input/inputState';
import { createCollisionWorld } from '../../src/physics/createCollisionWorld';
import { createPlayer } from '../../src/player/createPlayer';
import { createArsenal, type Intent } from '../../src/weapons/arsenal';
import { createShotResult, createTracer, falloff } from '../../src/weapons/ballistics';
import { RIFLE, SIDEARM, WEAPONS } from '../../src/weapons/data';
import { createRecoil } from '../../src/weapons/recoil';
import { createWeapons } from '../../src/weapons/createWeapons';

const still: Intent = { trigger: false, pressed: false, reload: false, swap: false };

function rig(defs = WEAPONS) {
  const log: string[] = [];
  let shots = 0;
  const gun = createArsenal(defs, {
    shot: () => shots++,
    empty: () => log.push('empty'),
    reload: () => log.push('reload'),
    swap: (i) => log.push(`swap:${i}`),
  });
  const run = (seconds: number, intent: Partial<Intent> = {}, fps = 60) => {
    const n = Math.round(seconds * fps);
    for (let i = 0; i < n; i++) gun.step(1 / fps, { ...still, ...intent, pressed: !!intent.pressed && i === 0, reload: !!intent.reload && i === 0, swap: !!intent.swap && i === 0 });
  };
  return { gun, run, log, get shots() { return shots; } };
}

describe('fire timing', () => {
  for (const fps of [20, 30, 60, 120, 144]) {
    it(`fires the rifle at 600 rpm at ${fps} fps`, () => {
      const r = rig([{ ...RIFLE, magazine: 500 }]);
      r.run(3, { trigger: true, pressed: true }, fps);
      expect(r.shots).toBe(30);
    });
  }
  it('empties exactly one magazine in three seconds, then reloads while held', () => {
    const r = rig();
    r.run(3, { trigger: true, pressed: true });
    expect(r.shots).toBe(30);
    expect(r.gun.list[0].magazine).toBe(0);
    r.run(0.2, { trigger: true });
    expect(r.log).toEqual(['empty', 'reload']);
  });
  it('fires one shot for a tap, and a new burst does not bank time', () => {
    const r = rig();
    r.run(0.5, { pressed: true });
    expect(r.shots).toBe(1);
    r.run(0.05, { trigger: true, pressed: true });
    expect(r.shots).toBe(2);
  });
  it('fires the sidearm once per press', () => {
    const r = rig([SIDEARM]);
    r.run(1, { trigger: true, pressed: true });
    expect(r.shots).toBe(1);
    r.run(0.1, { pressed: true });
    expect(r.shots).toBe(2);
    r.run(0.05, { pressed: true }); // a touch early: held a moment, not lost
    r.run(1);
    expect(r.shots).toBe(3);
    r.run(1 / 60, { pressed: true });
    r.run(1 / 60, { pressed: true }); // far too early: dropped
    r.run(1);
    expect(r.shots).toBe(4);
  });
});

describe('reload and swap', () => {
  it('keeps the magazine until the reload is done', () => {
    const r = rig();
    r.run(0.5, { trigger: true, pressed: true });
    r.run(0.1, { reload: true });
    expect([r.gun.state, r.gun.list[0].magazine, r.gun.list[0].reserve]).toEqual(['reloading', 25, 120]);
    r.run(RIFLE.reload - 0.2);
    expect(r.gun.list[0].magazine).toBe(25);
    expect(r.gun.reloadProgress).toBeGreaterThan(0.9);
    r.run(0.2);
    expect([r.gun.state, r.gun.list[0].magazine, r.gun.list[0].reserve]).toEqual(['idle', 30, 115]);
  });
  it('ignores a reload on a full magazine or with no reserve', () => {
    const r = rig();
    r.run(0.1, { reload: true });
    expect(r.gun.state).toBe('idle');
    r.gun.list[0].magazine = 0;
    r.gun.list[0].reserve = 0;
    r.run(1, { trigger: true, pressed: true });
    expect([r.gun.state, r.log]).toEqual(['empty', ['empty']]);
    r.run(0.1, { pressed: true });
    expect(r.log).toEqual(['empty', 'empty']);
  });
  it('is cancelled by a swap, and the swap takes holster plus draw', () => {
    const r = rig();
    r.run(0.3, { trigger: true, pressed: true });
    r.run(0.5, { reload: true });
    r.run(1 / 60, { swap: true });
    expect([r.gun.state, r.gun.current]).toEqual(['swapping', 0]);
    r.run(RIFLE.holster);
    expect(r.gun.current).toBe(1);
    r.run(0.05, { trigger: true, pressed: true });
    expect(r.shots).toBe(3); // still drawing
    r.run(SIDEARM.draw);
    expect(r.gun.state).toBe('idle');
    expect(r.gun.list[0].magazine).toBe(27);
    expect(r.gun.list[0].reserve).toBe(120);
  });
  it('lets a second press during the holster change its mind', () => {
    const r = rig();
    r.run(0.1, { swap: true });
    r.run(1, { swap: true });
    expect(r.gun.current).toBe(0);
  });
  it('reloads itself once dry', () => {
    const r = rig();
    r.gun.list[0].magazine = 0;
    r.run(0.5);
    expect(r.gun.state).toBe('reloading');
  });
  it('adds ammo up to the cap and resets', () => {
    const r = rig();
    r.gun.list[0].reserve = 0;
    r.gun.addAmmo(0.5);
    expect(r.gun.list[0].reserve).toBe(60);
    r.gun.addAmmo(5);
    expect(r.gun.list[0].reserve).toBe(120);
    r.run(0.5, { trigger: true, pressed: true });
    r.run(1, { swap: true });
    r.gun.reset();
    expect([r.gun.current, r.gun.list[0].magazine, r.gun.state]).toEqual([0, 30, 'idle']);
  });
});

describe('ballistics', () => {
  const wall = (z: number, w = 4, h = 3): Collider => ({ geometry: new THREE.BoxGeometry(w, h, 0.3).translate(0, h / 2, z), surface: 'wood' });
  function world(...colliders: Collider[]) {
    const c = createCollisionWorld();
    c.build(colliders);
    return c;
  }
  /** A target at `z` that any ray reaches, with the distance filter left to the caller's maximum. */
  const dummy = (z: number): TargetProvider => ({
    targets: [], damage() {},
    raycast(origin, _dir, max, out) {
      const d = origin.z - z;
      if (d > max) return false;
      Object.assign(out, { id: 1, distance: d, headshot: false });
      return true;
    },
  });
  const eye = new THREE.Vector3(0, 1.6, 0);
  const ahead = new THREE.Vector3(0, 0, -1);
  const muzzle = new THREE.Vector3(0.16, 1.45, -0.6);

  it('never shoots through a wall', () => {
    const out = createTracer().trace(world(wall(-5)), [dummy(-10)], eye, ahead, muzzle, createShotResult());
    expect([out.kind, out.surface]).toEqual(['world', 'wood']);
    expect(out.distance).toBeCloseTo(4.85);
  });
  it('takes the nearest of walls and providers', () => {
    const out = createTracer().trace(world(wall(-20)), [dummy(-15), dummy(-10)], eye, ahead, muzzle, createShotResult());
    expect([out.kind, out.distance, out.provider !== null]).toEqual(['target', 10, true]);
  });
  it('hits near cover that blocks the muzzle even when the eye sees over it', () => {
    const out = createTracer().trace(world(wall(-1, 4, 1.56)), [dummy(-10)], eye, ahead, muzzle, createShotResult());
    expect([out.kind, out.surface]).toEqual(['world', 'wood']);
    expect(out.distance).toBeLessThan(1.5);
  });
  it('hits the wall the weapon is poking into', () => {
    const out = createTracer().trace(world(wall(-0.4)), [dummy(-10)], eye, ahead, muzzle, createShotResult());
    expect(out.kind).toBe('world');
  });
  it('eases damage off past 30 m', () => {
    expect([falloff(5), falloff(30), falloff(50), falloff(70), falloff(200)].map((v) => +v.toFixed(2))).toEqual([1, 1, 0.85, 0.7, 0.7]);
  });
  it('kills in four body shots or two heads with the rifle', () => {
    expect(RIFLE.damage * 4).toBeGreaterThanOrEqual(100);
    expect(RIFLE.damage * 3).toBeLessThan(100);
    expect(RIFLE.damage * 2.2 * 2).toBeGreaterThanOrEqual(100);
    expect(SIDEARM.damage).toBeGreaterThan(RIFLE.damage);
  });
});

describe('weapon system', () => {
  function setup() {
    const events = createEventBus();
    const collision = createCollisionWorld();
    collision.build([{ geometry: new THREE.BoxGeometry(80, 1, 80).translate(0, -0.5, 0), surface: 'metal' }]);
    const input = createInputState('touch');
    const state = createGameState(events);
    const hits: { amount: number; headshot: boolean }[] = [];
    const chest = new THREE.Vector3(0, 1.65, -10);
    const provider: TargetProvider = {
      targets: [{ id: 3, chest, head: chest.clone().setY(2), velocity: new THREE.Vector3(), alive: true }],
      raycast(origin, dir, max, out) {
        if (dir.z > -0.99 || origin.z - chest.z > max) return false;
        Object.assign(out, { id: 3, distance: origin.z - chest.z, headshot: false });
        return true;
      },
      damage: (_id, amount, headshot) => { hits.push({ amount, headshot }); },
    };
    const ctx = {
      events, collision, input, state, targets: [provider], camera: new THREE.PerspectiveCamera(), scene: new THREE.Scene(),
      settings: { values: { ...DEFAULT_SETTINGS } }, params: { shot: null }, enemies: { clear() {} },
      level: { playerSpawn: { position: new THREE.Vector3(), yaw: 0 }, checkpoints: [] },
    } as unknown as GameContext;
    const player = createPlayer(ctx);
    ctx.player = player.state;
    const weapons = createWeapons(ctx);
    ctx.weapons = weapons.api;
    weapons.system.init!();
    state.setPhase('playing');
    player.state.teleport(new THREE.Vector3(), 0);
    const fired: number[] = [];
    events.on('weapon:fire', (e) => fired.push(e.end.z));
    const run = (seconds: number, fps = 60) => {
      for (let i = 0; i < Math.round(seconds * fps); i++) {
        player.system.fixedUpdate!(1 / fps);
        weapons.aimAssist.update!(1 / fps);
        player.system.update!(1 / fps);
        weapons.system.update!(1 / fps);
      }
    };
    return { ctx, input, state, run, fired, hits, api: weapons.api, p: player.state };
  }

  it('reloads with the stick at the edge: sprinting never cancels it', () => {
    const t = setup();
    const log: string[] = [];
    t.ctx.events.on('weapon:reload', () => log.push('reload'));
    t.p.teleport(new THREE.Vector3(0, 0, 36), 0);
    t.input.move.set(0, 1);
    t.input.sprint = true;
    t.run(0.3);
    t.input.press('fire');
    t.run(3); // fire held, so walking: the magazine empties
    t.input.release('fire');
    t.run(2.5);
    expect(t.p.sprinting).toBe(true);
    expect([t.api.list[0].magazine, log.length]).toEqual([30, 1]);
  });
  it('consumes the edges every step, so nothing queues up', () => {
    const t = setup();
    t.state.setPhase('dead');
    t.input.press('fire');
    t.input.press('swap');
    t.run(0.1);
    expect([t.input.consume('fire'), t.input.consume('swap')]).toEqual([false, false]);
  });
  it('damages what it hits and recoils upwards, then recovers', () => {
    const t = setup();
    t.input.press('fire');
    t.run(0.05);
    t.input.release('fire');
    expect(t.hits).toEqual([{ amount: 26, headshot: false }]);
    expect(t.p.recoil.y).toBeGreaterThan(0.005);
    t.run(1);
    expect(t.p.recoil.length()).toBeLessThan(1e-3);
  });
  it('aims in 0.18 s, out in 0.14 s, and drops aim to reload', () => {
    const t = setup();
    t.input.toggle('aim');
    t.run(0.09);
    expect(t.p.aim).toBeGreaterThan(0.4);
    expect(t.p.aim).toBeLessThan(0.6);
    t.run(0.12);
    expect(t.p.aim).toBe(1);
    const aimed = t.api.spread;
    t.api.list[0].magazine = 10;
    t.input.press('reload');
    t.run(0.16);
    expect(t.p.aim).toBe(0);
    expect(t.api.spread).toBeGreaterThan(aimed * 3);
  });
  it('spreads with fire and movement', () => {
    const t = setup();
    t.run(0.05);
    const rest = t.api.spread;
    t.input.move.set(1, 0);
    t.run(0.3);
    expect(t.api.spread).toBeGreaterThan(rest * 1.5);
    t.input.move.set(0, 0);
    t.run(0.3);
    t.input.press('fire');
    t.run(0.5);
    expect(t.api.spread).toBeGreaterThan(rest * 1.5);
  });
  it('leaves nothing firing or reloading after a pause or death', () => {
    const t = setup();
    t.input.press('fire');
    t.run(0.35);
    t.input.press('reload');
    t.run(0.2);
    expect(t.api.reloading).toBe(true);
    t.state.setPaused(true);
    t.input.reset();
    expect(t.api.reloading).toBe(false);
    t.state.setPaused(false);
    const n = t.fired.length;
    t.run(0.5);
    expect(t.fired.length).toBe(n);
    t.input.press('fire');
    t.run(0.1);
    t.input.release('fire');
    t.input.release('fire');
    t.p.hurt(999, new THREE.Vector3());
    t.run(3);
    expect([t.state.phase, t.api.list[0].magazine]).toEqual(['playing', 30]);
  });
  it('auto-fires after the crosshair rests on a target for 80 ms, only when on', () => {
    const t = setup();
    t.run(0.5);
    expect(t.fired.length).toBe(0);
    (t.ctx.settings.values as { autoFire: boolean }).autoFire = true;
    t.run(0.06);
    expect(t.fired.length).toBe(0);
    t.run(0.06);
    expect(t.fired.length).toBeGreaterThan(0);
    (t.ctx.targets[0].targets[0] as { alive: boolean }).alive = false;
    const n = t.fired.length;
    t.run(0.5);
    expect(t.fired.length).toBe(n);
  });
});

describe('slow and uneven frames', () => {
  /** 60 Hz, 30 Hz, and 60 Hz with a 70 ms frame every few. */
  const clocks = { 60: () => 1 / 60, 30: () => 1 / 30, hitching: (i: number) => (i % 7 === 3 ? 0.07 : 1 / 60) };
  const frames = (seconds: number, clock: (i: number) => number) => {
    const list: number[] = [];
    for (let i = 0, t = 0; t < seconds - 1e-6; i++) {
      const dt = Math.min(clock(i), seconds - t);
      list.push(dt);
      t += dt;
    }
    return list;
  };

  it('fires the same number of shots, never two in one frame', () => {
    for (const clock of [...Object.values(clocks), () => 0.07, () => 0.1]) {
      let shots = 0;
      let inFrame = 0;
      let most = 0;
      const gun = createArsenal([{ ...RIFLE, magazine: 500 }], { shot: () => { shots++; inFrame++; }, empty() {}, reload() {}, swap() {} });
      // The first shot goes on the first frame, then one for every 0.1 s that passes after it.
      let elapsed = -clock(0);
      for (let i = 0; elapsed + 1e-9 < 2.85; i++) {
        const dt = clock(i);
        inFrame = 0;
        gun.step(dt, { ...still, trigger: true });
        elapsed += dt;
        most = Math.max(most, inFrame);
      }
      expect([shots, most]).toEqual([Math.floor(elapsed / 0.1 + 1e-6) + 1, 1]);
      expect(Math.abs(shots - 30)).toBeLessThanOrEqual(1);
    }
  });

  it('loses no tap and doubles none', () => {
    for (const clock of Object.values(clocks)) {
      for (const def of WEAPONS) {
        let shots = 0;
        const gun = createArsenal([def], { shot: () => shots++, empty() {}, reload() {}, swap() {} });
        let next = 0;
        let t = 0;
        for (const dt of frames(2, clock)) {
          const pressed = t >= next - 1e-9 && next < 1.8;
          if (pressed) next += 0.17;
          gun.step(dt, { ...still, pressed });
          t += dt;
        }
        expect(shots).toBe(Math.ceil(1.8 / 0.17));
      }
    }
  });

  it('kicks, holds and recovers along the same curve', () => {
    const trace = (clock: (i: number) => number) => {
      const player = { pitch: 0, aim: 0, crouching: false, recoil: new THREE.Vector2() };
      const recoil = createRecoil(player as never);
      const gun = createArsenal([RIFLE], { shot: (_w, i) => recoil.kick(RIFLE, i), empty() {}, reload() {}, swap() {} });
      let t = 0;
      let mid = 0;
      let low = 0;
      let top = 0;
      for (const dt of frames(2.5, clock)) {
        recoil.update(dt);
        gun.step(dt, { ...still, trigger: t < 0.95 });
        t += dt;
        const y = player.recoil.y;
        if (t < 0.95) {
          // While firing it only climbs.
          expect(y).toBeGreaterThanOrEqual(low - 1e-9);
          low = y;
          top = y;
        }
        if (t <= 1.4) mid = y;
      }
      return { top, mid, end: player.recoil.y };
    };
    const base = trace(clocks[60]);
    for (const clock of [clocks[30], clocks.hitching]) {
      const other = trace(clock);
      expect(Math.abs(other.top - base.top) / base.top).toBeLessThan(0.08);
      expect(Math.abs(other.mid - base.mid) / base.top).toBeLessThan(0.2);
      expect(other.end).toBeLessThan(1e-3);
    }
  });
});
