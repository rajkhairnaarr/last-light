import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createEventBus } from '../../src/core/EventBus';
import { DEFAULT_LOOK } from '../../src/core/look';
import { createGameState } from '../../src/core/state';
import type { Collider, GameContext, TargetProvider, TargetView } from '../../src/core/types';
import { DEFAULT_SETTINGS } from '../../src/game/settingsStore';
import { createInputState } from '../../src/input/inputState';
import { createCollisionWorld } from '../../src/physics/createCollisionWorld';
import { createPlayer, PLAYER } from '../../src/player/createPlayer';
import { SWORD, coneAt, createSword, pickTarget, type Mark } from '../../src/weapons/createSword';

const box = (x: number, y: number, z: number, w: number, h: number, d: number): Collider => ({
  geometry: new THREE.BoxGeometry(w, h, d).translate(x, y + h / 2, z), surface: 'metal',
});

interface Robot extends TargetView { hits: number[] }
let nextId = 1;
/** A robot standing with its feet at x, y, z. */
function robot(x: number, y: number, z: number): Robot {
  return {
    id: nextId++, alive: true, hits: [], velocity: new THREE.Vector3(),
    chest: new THREE.Vector3(x, y + 1.3, z), head: new THREE.Vector3(x, y + 1.7, z),
  };
}

function setup(robots: Robot[] = [], walls: Collider[] = []) {
  const events = createEventBus();
  const collision = createCollisionWorld();
  collision.build([box(0, -1, 0, 120, 1, 120), ...walls]);
  const input = createInputState('touch');
  const state = createGameState(events);
  const provider: TargetProvider = {
    targets: robots,
    raycast(origin, dir, max, out) {
      for (const r of robots) {
        const d = r.chest.clone().sub(origin);
        const along = d.dot(dir);
        if (!r.alive || along < 0 || along > max || d.addScaledVector(dir, -along).length() > 0.4) continue;
        Object.assign(out, { id: r.id, distance: along, headshot: false });
        return true;
      }
      return false;
    },
    damage(id, amount) {
      const r = robots.find((o) => o.id === id && o.alive)!;
      r.hits.push(amount);
      r.alive = false;
    },
  };
  const ctx = {
    events, collision, input, state, look: { ...DEFAULT_LOOK }, targets: [provider], camera: new THREE.PerspectiveCamera(), scene: new THREE.Scene(),
    settings: { values: { ...DEFAULT_SETTINGS } }, params: { shot: null }, enemies: { clear() {} },
    level: { playerSpawn: { position: new THREE.Vector3(), yaw: 0 }, checkpoints: [] },
  } as unknown as GameContext;
  const player = createPlayer(ctx);
  ctx.player = player.state;
  const sword = createSword(ctx);
  ctx.weapons = sword.api;
  sword.system.init!();
  state.setPhase('playing');
  player.state.teleport(new THREE.Vector3(), 0);
  const swings: { combo: number; charge: boolean; at: number }[] = [];
  const hits: { killed: boolean; at: number }[] = [];
  let time = 0;
  events.on('sword:swing', (e) => swings.push({ ...e, at: time }));
  events.on('sword:hit', (e) => hits.push({ killed: e.killed, at: time }));
  /** Frames as the engine runs them: fixed steps of every system, then their updates. */
  const step = () => {
    time += 1 / 60;
    player.system.fixedUpdate!(1 / 60);
    sword.system.fixedUpdate!(1 / 60);
    sword.aimAssist.update!(1 / 60);
    player.system.update!(1 / 60);
    sword.system.update!(1 / 60);
  };
  const run = (seconds: number) => { for (let i = 0; i < Math.round(seconds * 60); i++) step(); };
  const tap = () => { input.press('fire'); input.release('fire'); };
  /** Runs until a charge is over, at most two seconds. Returns the seconds it took. */
  const arrive = () => {
    let n = 0;
    do step(); while (player.state.charging && ++n < 120);
    return n / 60;
  };
  return { ctx, input, state, player: player.state, api: sword.api, run, step, tap, arrive, swings, hits };
}
const face = (p: GameContext['player'], at: THREE.Vector3) => {
  const d = at.clone().sub(p.eye);
  p.yaw = Math.atan2(-d.x, -d.z);
  p.pitch = Math.atan2(d.y, Math.hypot(d.x, d.z));
};

describe('choosing the target', () => {
  const eye = new THREE.Vector3(0, 1.65, 0);
  const ahead = new THREE.Vector3(0, 0, -1);
  const out: Mark = { provider: null, view: null, id: -1 };
  const choose = (robots: Robot[], sees: (a: THREE.Vector3, b: THREE.Vector3) => boolean = () => true) => {
    const provider = { targets: robots, raycast: () => false, damage() {} } as TargetProvider;
    return pickTarget(eye, ahead, [provider], sees, out) ? out.view : null;
  };
  /** A robot with its chest at eye height, `degrees` off straight ahead. */
  const at = (distance: number, degrees: number) => {
    const a = (degrees * Math.PI) / 180;
    return robot(Math.sin(a) * distance, 0.35, -Math.cos(a) * distance);
  };

  it('has a cone that is wide near and narrow far', () => {
    expect((coneAt(3) * 180) / Math.PI).toBeCloseTo(45);
    expect((coneAt(6) * 180) / Math.PI).toBeCloseTo(45);
    expect((coneAt(40) * 180) / Math.PI).toBeCloseTo(14);
    expect(choose([at(5, 43)])).not.toBeNull();
    expect(choose([at(5, 47)])).toBeNull();
    expect(choose([at(30, 13)])).not.toBeNull();
    expect(choose([at(30, 16)])).toBeNull();
  });
  it('takes nobody dead, too far, or behind', () => {
    expect(choose([at(SWORD.range - 0.5, 0)])).not.toBeNull();
    expect(choose([at(SWORD.range + 0.5, 0)])).toBeNull();
    expect(choose([at(5, 180)])).toBeNull();
    const dead = at(5, 0);
    dead.alive = false;
    expect(choose([dead])).toBeNull();
  });
  it('prefers the central one, and the near one of two alike', () => {
    const off = at(10, 20), middle = at(10, 2), far = at(30, 2);
    expect(choose([off, far, middle])).toBe(middle);
    expect(choose([far, off])).toBe(off);
  });
  it('never picks through a wall, and takes a head showing over one', () => {
    const near = at(5, 0), open = at(12, 8);
    expect(choose([near, open], (_, b) => b.distanceTo(eye) > 8)).toBe(open);
    expect(choose([near], () => false)).toBeNull();
    expect(choose([near], (_, b) => b === near.head)).toBe(near);
  });
});

describe('the sword', () => {
  it('is one blade with nothing to load, aim or swap', () => {
    const t = setup();
    expect(t.api.blade).toBe(true);
    expect(t.api.list).toEqual([{ id: 'sword', name: 'Sword', magazine: 1, magazineSize: 1, reserve: 0 }]);
    t.api.addAmmo(1);
    t.api.current = 1;
    expect([t.api.current, t.api.reloading, t.api.list[0].reserve]).toEqual([0, false, 0]);
    t.input.press('reload');
    t.input.press('swap');
    t.input.press('aim');
    t.run(0.1);
    expect([t.input.consume('reload'), t.input.consume('swap'), t.input.consume('fire'), t.player.aim]).toEqual([false, false, false, 0]);
  });

  it('cuts a near one 0.09 s after the swing, without moving', () => {
    const r = robot(0, 0, -2.6);
    const t = setup([r]);
    t.tap();
    t.run(0.05);
    expect([t.swings.length, r.alive]).toEqual([1, true]);
    t.run(0.07);
    expect(r.alive).toBe(false);
    expect(r.hits[0]).toBeGreaterThan(1000);
    expect(t.hits[0].at - t.swings[0].at).toBeCloseTo(SWORD.cutDelay, 1);
    expect(t.swings[0].charge).toBe(false);
    expect(Math.hypot(t.player.position.x, t.player.position.z)).toBeLessThan(0.01);
  });

  it('charges 30 m along the ground and kills, then walks', () => {
    const r = robot(0, 0, -30);
    const t = setup([r]);
    t.run(0.1);
    t.tap();
    t.step();
    expect([t.player.charging, t.swings[0].charge]).toEqual([true, true]);
    const took = t.arrive();
    expect(took).toBeLessThan(0.55);
    expect(r.alive).toBe(false);
    expect(t.player.position.z).toBeGreaterThan(-29);
    expect(t.player.position.z).toBeLessThan(-27.5);
    expect(t.player.flying).toBeFalsy();
    t.run(1);
    expect(t.player.grounded).toBe(true);
    expect(Math.hypot(t.player.velocity.x, t.player.velocity.z)).toBeLessThan(0.1);
  });

  it('charges from flight, down at 30 m, and stays in flight', () => {
    const r = robot(0, 0, -24);
    const t = setup([r]);
    t.player.teleport(new THREE.Vector3(0, 18, 0), 0);
    t.player.soar!();
    t.run(0.1);
    face(t.player, r.chest);
    t.tap();
    t.step();
    expect(t.player.charging).toBe(true);
    expect(t.arrive()).toBeLessThan(0.6);
    expect(r.alive).toBe(false);
    expect(t.player.position.y).toBeGreaterThanOrEqual(-0.01);
    expect(t.player.position.clone().setY(t.player.position.y + SWORD.heart).distanceTo(r.chest)).toBeCloseTo(SWORD.stopShort, 0);
    expect(t.player.flying).toBe(true);
  });

  it('goes up to one on a height and flies on from there', () => {
    const r = robot(0, 12, -22);
    const t = setup([r], [box(0, 11, -22, 4, 1, 4)]);
    t.run(0.1);
    face(t.player, r.chest);
    t.tap();
    t.arrive();
    expect(r.alive).toBe(false);
    expect(t.player.flying).toBe(true);
  });

  it('keeps about 9 m/s along the way when it ends', () => {
    const t = setup([robot(0, 0, -20)]);
    t.tap();
    t.step();
    t.arrive();
    expect(t.player.velocity.length()).toBeGreaterThan(6);
    expect(t.player.velocity.length()).toBeLessThanOrEqual(PLAYER.chargeExit + 0.01);
  });

  it('follows a robot that moves', () => {
    const r = robot(0, 0, -30);
    const t = setup([r]);
    t.tap();
    for (let i = 0; i < 60 && r.alive; i++) {
      r.chest.x += 6 / 60;
      r.head.x += 6 / 60;
      t.step();
    }
    expect(r.alive).toBe(false);
    expect(t.player.position.x).toBeGreaterThan(1.5);
  });

  it('rides over a rail or a crate on the way, rail posts that only stop the player included', () => {
    for (const block of [{ ...box(0, 0, -10, 8, 1.1, 0.1), playerOnly: true }, box(0, 0, -10, 2, 2.5, 2)]) {
      const r = robot(0, 0, -20);
      const t = setup([r], [block]);
      // Seen over it from the eye, as a robot behind cover is.
      t.ctx.collision.lineOfSight = () => true;
      t.tap();
      t.step();
      t.arrive();
      t.run(0.1);
      expect(r.alive).toBe(false);
      expect(t.player.position.z).toBeLessThan(-15);
    }
  });

  it('never goes through a thin wall, and kills nothing behind it', () => {
    const r = robot(0, 0, -20);
    const t = setup([r], [box(0, 0, -10, 8, 6, 0.05)]);
    // Seen at the tap, then the wall is in the way: as if it had ducked behind.
    const sees = t.ctx.collision.lineOfSight;
    t.ctx.collision.lineOfSight = () => true;
    t.tap();
    t.step();
    expect(t.player.charging).toBe(true);
    t.ctx.collision.lineOfSight = sees;
    t.arrive();
    t.run(0.3);
    expect(t.player.position.z).toBeGreaterThan(-10);
    expect(t.player.position.z).toBeLessThan(-8);
    expect([r.alive, t.hits.length]).toEqual([true, 0]);
  });

  it('never tunnels at charge speed, at any angle into a thin wall', () => {
    for (const [x, y] of [[0, 0], [6, 0], [0, 6], [9, 4], [-5, 0.5]]) {
      const t = setup([], [box(0, -1, -6, 200, 80, 0.04)]);
      t.player.charge!(new THREE.Vector3(x, y, -10), SWORD.chargeSpeed, 1);
      t.run(1);
      expect(t.player.position.z).toBeGreaterThan(-6);
      expect(t.player.charging).toBe(false);
    }
  });

  it('does not reach through a wall, near or in the sweep', () => {
    const behind = robot(0, 0, -2.6);
    const t = setup([behind], [box(0, 0, -1.3, 6, 4, 0.1)]);
    t.tap();
    t.run(0.4);
    expect([behind.alive, t.swings.length]).toEqual([true, 1]);
    const front = robot(0, 0, -2), side = robot(2, 0, -0.6);
    const s = setup([front, side], [box(1, 0, -0.3, 0.1, 4, 1.4)]);
    s.tap();
    s.run(0.3);
    expect([front.alive, side.alive]).toEqual([false, true]);
  });

  it('cuts everything else close in front with the one it went for, and nothing behind', () => {
    const main = robot(0, 0, -20), beside = robot(1.6, 0, -19.8), back = robot(0, 0, 1.8), away = robot(7, 0, -20);
    const t = setup([main, beside, back, away]);
    face(t.player, main.chest);
    t.tap();
    t.step();
    t.arrive();
    expect([main.alive, beside.alive, back.alive, away.alive]).toEqual([false, false, true, true]);
  });

  it('gives health back for each kill, up to the maximum', () => {
    const t = setup([robot(0, 0, -2.4), robot(1, 0, -2.2)]);
    t.player.health = 50;
    t.tap();
    t.run(0.2);
    expect(t.player.health).toBe(50 + 2 * SWORD.heal);
    const u = setup([robot(0, 0, -2.4)]);
    u.player.health = 95;
    u.tap();
    u.run(0.2);
    expect(u.player.health).toBe(100);
  });

  it('cannot be hurt while charging and for a quarter second after', () => {
    const t = setup([robot(0, 0, -40)]);
    const from = new THREE.Vector3();
    t.tap();
    t.run(0.2);
    expect(t.player.charging).toBe(true);
    t.player.hurt(30, from);
    expect(t.player.health).toBe(100);
    t.arrive();
    t.run(0.15);
    t.player.hurt(30, from);
    expect(t.player.health).toBe(100);
    t.run(0.15);
    t.player.hurt(30, from);
    expect(t.player.health).toBe(70);
  });

  it('chains a tap made during a charge into the next, a cadence after the hit', () => {
    const a = robot(0, 0, -30), b = robot(0, 0, -44);
    const t = setup([a, b]);
    t.tap();
    t.run(0.1);
    expect(t.player.charging).toBe(true);
    t.tap();
    t.run(1.5);
    expect([a.alive, b.alive, t.swings.length]).toEqual([false, false, 2]);
    expect(t.swings[1].at - t.hits[0].at).toBeCloseTo(SWORD.cadence, 1);
    expect(t.swings.map((s) => s.combo)).toEqual([0, 1]);
  });

  it('turns the view to whoever is charged, unless the player looks elsewhere', () => {
    const off = (look: number) => {
      const t = setup([robot(4, 0, -26)]);
      t.tap();
      t.run(0.05);
      t.player.yaw += look;
      const was = t.player.yaw;
      t.arrive();
      return t.player.yaw - was;
    };
    expect(off(0)).toBeLessThan(-0.05);
    expect(off(0.3)).toBeCloseTo(0, 9);
  });

  it('swings once for a finger that stays down a moment', () => {
    const t = setup();
    t.input.press('fire');
    t.run(0.12);
    t.input.release('fire');
    t.run(1.5);
    expect(t.swings.length).toBe(1);
  });

  it('keeps a tap for 0.15 s only, and repeats while held, 0, 1, 2 and round', () => {
    const t = setup();
    t.tap();
    t.run(0.15);
    t.tap(); // far too early: dropped
    t.run(1);
    expect(t.swings.length).toBe(1);
    t.tap();
    t.run(SWORD.cutDelay + 0.22);
    t.tap(); // a little early: held
    t.run(1);
    expect(t.swings.length).toBe(3);
    t.input.press('fire');
    t.run(1.5);
    t.input.release('fire');
    expect(t.swings.length).toBeGreaterThanOrEqual(6);
    expect(t.swings.slice(0, 5).map((s) => s.combo)).toEqual([0, 1, 2, 0, 1]);
    const gap = t.swings[5].at - t.swings[4].at;
    expect(gap).toBeGreaterThan(SWORD.cadence);
    expect(gap).toBeLessThan(SWORD.cadence + SWORD.cutDelay + 0.05);
  });

  it('surges 12 m along the view in the air, and only swings on foot', () => {
    const t = setup();
    t.tap();
    t.run(0.5);
    expect(t.player.position.length()).toBeLessThan(0.01);
    t.player.teleport(new THREE.Vector3(0, 20, 0), 0);
    t.player.soar!();
    t.run(0.5);
    const z = t.player.position.z;
    t.tap();
    t.step();
    expect(t.player.charging).toBe(true);
    expect(t.swings[1].charge).toBe(false);
    const took = t.arrive();
    expect(took).toBeCloseTo(SWORD.surge / SWORD.surgeSpeed, 1);
    expect(z - t.player.position.z).toBeCloseTo(SWORD.surge, 0);
    expect(t.player.flying).toBe(true);
  });

  it('takes over from a throw, and stays inside the airspace', () => {
    const t = setup([robot(0, 0, -20)]);
    t.player.fling!(new THREE.Vector3(0, 1, 0), 30);
    t.run(0.1);
    face(t.player, t.ctx.targets[0].targets[0].chest);
    t.tap();
    t.step();
    expect(t.player.charging).toBe(true);
    t.arrive();
    expect(t.ctx.targets[0].targets[0].alive).toBe(false);
    expect(t.player.velocity.length()).toBeLessThanOrEqual(PLAYER.chargeExit + 0.01);
    (t.ctx.level as { airspace?: object }).airspace = { minX: -8, maxX: 8, minZ: -60, maxZ: 60 };
    t.player.teleport(new THREE.Vector3(0, 10, 0), 0);
    t.player.charge!(new THREE.Vector3(1, 0, 0), SWORD.chargeSpeed, 1);
    t.run(1);
    expect(t.player.position.x).toBeLessThan(8);
    expect(t.player.charging).toBe(false);
  });

  it('attacks by itself only when set to, and only within reach', () => {
    const r = robot(0, 0.35, -2.8), far = robot(0, 0.35, -12);
    const off = setup([r]);
    off.run(0.5);
    expect(r.alive).toBe(true);
    const t = setup([r, far]);
    (t.ctx.settings.values as { autoFire: boolean }).autoFire = true;
    t.run(0.5);
    expect([r.alive, far.alive, t.swings.length]).toEqual([false, true, 1]);
  });

  it('is cleared by a pause, a death, a teleport and a reset', () => {
    const r = robot(0, 0, -40);
    const t = setup([r]);
    t.tap();
    t.run(0.15);
    t.tap();
    t.state.setPaused(true);
    t.input.reset();
    expect(t.player.charging).toBe(false);
    t.state.setPaused(false);
    t.run(1.5);
    expect([r.alive, t.swings.length]).toEqual([true, 1]);
    t.tap();
    t.run(0.1);
    t.player.teleport(new THREE.Vector3(), 0);
    expect(t.player.charging).toBe(false);
    t.api.reset();
    t.run(1);
    expect([r.alive, t.hits.length]).toEqual([true, 0]);
    t.player.hurt(999, new THREE.Vector3());
    expect([t.state.phase, t.player.charging]).toEqual(['dead', false]);
    t.tap();
    t.run(3);
    expect([t.state.phase, t.player.health, t.input.consume('fire')]).toEqual(['playing', 100, false]);
    t.tap();
    t.run(1);
    expect(t.swings.at(-1)!.combo).toBe(0);
  });
});
