/**
 * Never off the map: from the spawn, keep jumping (with the air jump) and sliding every way
 * from every new place reached, the roofs and crates included, against the real level colliders.
 */
import * as THREE from 'three';
import { describe, expect, it } from 'vitest';
import { createEventBus } from '../../src/core/EventBus';
import { DEFAULT_LOOK } from '../../src/core/look';
import type { GameContext } from '../../src/core/types';
import { DEFAULT_SETTINGS } from '../../src/game/settingsStore';
import { createInputState } from '../../src/input/inputState';
import { createLevel } from '../../src/level/createLevel';
import { createCollisionWorld } from '../../src/physics/createCollisionWorld';
import { createPlayer } from '../../src/player/createPlayer';

/** The canyon between its cliffs, up to the headwind at the sea mouth. */
const inside = (p: THREE.Vector3) => p.x > -58 && p.x < 43 && p.z > -153 && p.z < 82 && p.y > -1;

describe('map edges', () => {
  it('cannot be left by jumping or sliding from anywhere reachable', () => {
    const level = createLevel({ look: { ...DEFAULT_LOOK }, scene: new THREE.Scene(), quality: { tier: 'low' } } as unknown as GameContext);
    const collision = createCollisionWorld();
    collision.build(level.colliders);
    const input = createInputState();
    const ctx = {
      events: createEventBus(), collision, input, level, camera: new THREE.PerspectiveCamera(),
      state: { phase: 'playing', paused: false, setPhase() {} }, settings: { values: DEFAULT_SETTINGS },
    } as unknown as GameContext;
    const { state, system } = createPlayer(ctx);

    const cell = (p: THREE.Vector3) => `${Math.round(p.x / 2.5)},${Math.round(p.y / 1.2)},${Math.round(p.z / 2.5)}`;
    const queue = [level.playerSpawn.position.clone(), ...level.checkpoints.map((c) => c.position.clone())];
    const seen = new Set(queue.map(cell));
    const escapes = new Map<string, string>();
    let moves = 0;
    let highest = 0;
    const step = () => system.fixedUpdate!(1 / 60);
    const steps = (seconds: number) => {
      for (let i = 0; i < Math.round(seconds * 60); i++) {
        step();
        highest = Math.max(highest, state.position.y);
      }
    };
    /** Where a move ended: an escape, or a new place to try from. */
    const settle = (from: THREE.Vector3, how: string, grow: boolean) => {
      input.reset();
      for (let i = 0; i < 900 && !state.grounded; i++) step();
      const p = state.position;
      if (!inside(p)) escapes.set(cell(p), `${how} from ${from.toArray().map((n) => n.toFixed(1))} to ${p.toArray().map((n) => n.toFixed(1))}`);
      else if (grow && state.grounded && !seen.has(cell(p))) {
        seen.add(cell(p));
        queue.push(p.clone());
      }
    };
    /** Straight up and out, then creeping along whatever stopped it, then down slowly or fast. */
    const flight = (from: THREE.Vector3, heading: number, climb: number, drop: boolean, grow: boolean) => {
      moves++;
      input.reset();
      state.teleport(from, (heading * Math.PI) / 4);
      input.press('jump');
      steps(climb);
      input.move.set(0, 1);
      steps(2.5);
      for (const side of [-1, 1]) {
        // Slowly along the wall, still leaning into it.
        input.move.set(0.3 * side, 0.12);
        steps(1.2);
        if (!inside(state.position)) break;
      }
      input.release('jump');
      input.move.set(0, 1);
      steps(0.5);
      input.move.set(0, 0);
      input.toggle('crouch');
      steps(drop ? 1 : 3);
      settle(from, `flight ${heading}`, grow);
    };
    for (let q = 0; q < queue.length; q++) {
      for (let heading = 0; heading < 8; heading++) {
        for (const move of ['jump', 'slide'] as const) {
          // Alternate which moves each place tries, to keep the run short.
          if ((heading + q) % 2 !== (move === 'jump' ? 0 : 1)) continue;
          moves++;
          input.reset();
          state.teleport(queue[q], (heading * Math.PI) / 4);
          input.move.set(0, 1);
          input.sprint = true;
          for (let i = 0; i < 25; i++) step();
          if (move === 'slide') {
            input.sprint = false;
            input.toggle('crouch');
            for (let i = 0; i < 12; i++) step();
          }
          input.press('jump');
          input.release('jump');
          for (let i = 0; i < 100; i++) {
            if (i === 33) {
              input.press('jump');
              input.release('jump');
            }
            step();
            highest = Math.max(highest, state.position.y);
          }
          input.move.set(0, 0);
          for (let i = 0; i < 60 && !state.grounded; i++) step();
          const p = state.position;
          if (!inside(p)) escapes.set(cell(p), `from ${queue[q].toArray().map((n) => n.toFixed(1))} to ${p.toArray().map((n) => n.toFixed(1))}`);
          else if (state.grounded && !seen.has(cell(p))) {
            seen.add(cell(p));
            queue.push(p.clone());
          }
        }
      }
    }
    // And flying, from a spread of all those places, at rail height, mid height and the ceiling.
    const places = queue.length;
    for (let q = 0; q < places; q += 2) {
      for (let heading = 0; heading < 8; heading++) flight(queue[q], heading, [0.35, 1.1, 4][(q / 2 + heading) % 3], (q + heading) % 4 === 0, false);
    }
    expect(highest).toBeLessThan(62.5);
    console.log(`edge test: ${queue.length} places, ${moves} moves, highest ${highest.toFixed(1)} m, ${escapes.size} escapes`);
    expect([...escapes.values()].slice(0, 12)).toEqual([]);
  }, 400000);
});
