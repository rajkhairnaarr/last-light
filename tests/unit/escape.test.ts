import * as THREE from 'three';
import { expect, it } from 'vitest';
import { createEventBus } from '../../src/core/EventBus';
import { DEFAULT_LOOK } from '../../src/core/look';
import { createGameState } from '../../src/core/state';
import type { GameContext } from '../../src/core/types';
import { DEFAULT_SETTINGS } from '../../src/game/settingsStore';
import { createInputState } from '../../src/input/inputState';
import { createLevel } from '../../src/level/createLevel';
import { createCollisionWorld } from '../../src/physics/createCollisionWorld';
import { createPlayer } from '../../src/player/createPlayer';

/** A bot that sprints and jumps about without sense, from every spawn and from roofs, must stay on the map. */
it('cannot jump out of the level', () => {
  const events = createEventBus();
  const input = createInputState('touch');
  const ctx = {
    events, input, state: createGameState(events), camera: new THREE.PerspectiveCamera(), scene: new THREE.Scene(),
    settings: { values: DEFAULT_SETTINGS }, look: { ...DEFAULT_LOOK }, quality: { tier: 'low' }, collision: createCollisionWorld(),
  } as unknown as GameContext;
  const level = createLevel(ctx);
  ctx.collision.build(level.colliders);
  ctx.level = level;
  const { state, system } = createPlayer(ctx);
  ctx.state.setPhase('playing');

  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const starts = [level.playerSpawn, ...level.checkpoints, ...level.enemySpawns, ...level.pickupPoints].map((s) => s.position.clone());
  const out: string[] = [];
  let highest = 0;
  for (const from of starts) for (let heading = 0; heading < 8; heading++) {
    // Aim one way with some wobble: that finds edges faster than a random walk.
    state.teleport(from, (heading * Math.PI) / 4);
    input.move.set(0, 1);
    input.sprint = true;
    for (let i = 0; i < 480; i++) {
      if (i % 12 === 0) { input.press('jump'); input.release('jump'); }
      if (i % 90 === 89) state.yaw += (random() - 0.5) * 1.6;
      system.fixedUpdate!(1 / 60);
      const p = state.position;
      highest = Math.max(highest, p.y - from.y);
      if (p.y < -1 || p.x < -58 || p.x > 43 || p.z > 82 || p.z < -153 || p.y > 62.5) {
        out.push(`from ${from.toArray().map((n) => n.toFixed(1))} heading ${heading}: ${p.toArray().map((n) => n.toFixed(1))}`);
        break;
      }
    }
  }
  expect(out).toEqual([]);
  expect(highest).toBeGreaterThan(2);
}, 90_000);
