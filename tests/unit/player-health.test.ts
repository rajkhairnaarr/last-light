import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createEventBus } from '../../src/core/EventBus';
import { createGameState } from '../../src/core/state';
import type { GameContext, SpawnPoint } from '../../src/core/types';
import { DEFAULT_SETTINGS } from '../../src/game/settingsStore';
import { createInputState } from '../../src/input/inputState';
import { createCollisionWorld } from '../../src/physics/createCollisionWorld';
import { createPlayer, HEALTH, respawnPoint } from '../../src/player/createPlayer';

function setup() {
  const events = createEventBus();
  const collision = createCollisionWorld();
  collision.build([{ geometry: new THREE.BoxGeometry(60, 1, 60).translate(0, -0.5, 0), surface: 'metal' }]);
  const calls: string[] = [];
  const spawn: SpawnPoint = { position: new THREE.Vector3(), yaw: 0, area: 'aft' };
  const checkpoint: SpawnPoint = { position: new THREE.Vector3(5, 0, 5), yaw: 1, area: 'dock' };
  const data = { checkpoint: -1 };
  const state = createGameState(events);
  const ctx = {
    events, collision, state, input: createInputState(), camera: new THREE.PerspectiveCamera(),
    settings: { values: DEFAULT_SETTINGS }, save: { data },
    level: { playerSpawn: spawn, checkpoints: [checkpoint] },
    weapons: { reset: () => calls.push('weapons') }, enemies: { clear: () => calls.push('enemies') },
  } as unknown as GameContext;
  const player = createPlayer(ctx);
  state.setPhase('playing');
  player.state.teleport(new THREE.Vector3(1, 0, 1), 0);
  const run = (seconds: number) => {
    for (let i = 0; i < Math.round(seconds * 60); i++) {
      player.system.fixedUpdate!(1 / 60);
      player.system.update!(1 / 60);
    }
  };
  for (const e of ['player:damage', 'player:death', 'player:respawn'] as const) events.on(e, () => calls.push(e));
  return { ctx, p: player.state, state, data, spawn, checkpoint, calls, run };
}
const from = new THREE.Vector3(0, 1, -5);

describe('player health', () => {
  it('takes damage and regenerates only after five quiet seconds', () => {
    const { p, run, calls } = setup();
    p.hurt(40, from);
    expect(p.health).toBe(60);
    expect(calls).toEqual(['player:damage']);
    run(HEALTH.regenDelay - 0.2);
    expect(p.health).toBe(60);
    run(4);
    expect(p.health).toBe(100);
  });

  it('takes nothing at all in free roam', () => {
    const { ctx, p, calls } = setup();
    ctx.run = { roam: true } as GameContext['run'];
    p.hurt(500, from);
    expect([p.health, p.alive, calls]).toEqual([100, true, []]);
  });

  it('dies, sinks, and comes back at the spawn after 2.2 s with everything reset', () => {
    const { ctx, p, state, run, calls, spawn } = setup();
    const standing = (run(0.1), ctx.camera.position.y);
    p.hurt(500, from);
    expect([p.health, p.alive, state.phase]).toEqual([0, false, 'dead']);
    p.hurt(10, from);
    expect(calls).toEqual(['player:damage', 'player:death']);
    run(1.5);
    expect(ctx.camera.position.y).toBeLessThan(standing - 0.9);
    run(0.6);
    expect(state.phase).toBe('dead');
    run(0.15);
    expect([state.phase, p.alive, p.health]).toEqual(['playing', true, 100]);
    expect(p.position.distanceTo(spawn.position)).toBeLessThan(0.01);
    expect(calls.slice(2)).toEqual(['player:respawn', 'weapons', 'enemies']);
    expect(ctx.camera.rotation.z).toBeCloseTo(0, 5);
    expect(ctx.camera.position.y).toBeCloseTo(standing, 1);
  });

  it('returns to the last checkpoint, protected for two seconds', () => {
    const { ctx, p, data, checkpoint, spawn, run } = setup();
    expect(respawnPoint(ctx)).toBe(spawn);
    data.checkpoint = 0;
    p.hurt(500, from);
    run(2.25);
    expect(p.position.distanceTo(checkpoint.position)).toBeLessThan(0.01);
    p.hurt(30, from);
    expect(p.health).toBe(100);
    run(2.05);
    p.hurt(30, from);
    expect(p.health).toBe(70);
  });

  it('falls when killed in the air, and nothing tapped while dead carries over', () => {
    const { ctx, p, state, run } = setup();
    const input = ctx.input as ReturnType<typeof createInputState>;
    p.teleport(new THREE.Vector3(1, 3, 1), 0);
    p.grounded = false;
    run(1 / 60);
    p.hurt(500, from);
    run(1);
    expect(p.position.y).toBeCloseTo(0, 2);
    input.press('jump');
    input.press('fire');
    input.release('jump');
    input.release('fire');
    input.toggle('crouch');
    run(1.3);
    expect(state.phase).toBe('playing');
    expect([input.consume('jump'), input.consume('fire'), input.held('crouch')]).toEqual([false, false, false]);
    run(0.3);
    expect(p.position.y).toBeCloseTo(0, 2);
  });

  it('is not hurt outside play, and a restart from outside ends the death', () => {
    const { p, state, run } = setup();
    state.setPhase('menu');
    p.hurt(30, from);
    expect(p.health).toBe(100);
    state.setPhase('playing');
    p.hurt(200, from);
    p.revive();
    run(0.05);
    expect(state.phase).toBe('playing');
  });
});
