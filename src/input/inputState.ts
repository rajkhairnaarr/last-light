import * as THREE from 'three';
import type { Action, InputState } from '../core/types';

/** The concrete InputState. Touch, keyboard and mouse all write through this. */
export interface InputModel extends InputState {
  press(action: Action): void;
  release(action: Action): void;
  toggle(action: 'aim' | 'crouch'): void;
  /** Turns a toggle off. */
  clearToggle(action: 'aim' | 'crouch'): void;
}

export function createInputState(device: 'touch' | 'mouse' = 'touch'): InputModel {
  const holders = new Map<Action, number>();
  const edges = new Set<Action>();
  const toggles = new Set<Action>();
  const state: InputModel = {
    move: new THREE.Vector2(),
    look: new THREE.Vector2(),
    sprint: false,
    device,
    held: (a) => toggles.has(a) || (holders.get(a) ?? 0) > 0,
    consume: (a) => edges.delete(a),
    press(a) {
      holders.set(a, (holders.get(a) ?? 0) + 1);
      edges.add(a);
      // Jumping out of a crouch stands you up.
      if (a === 'jump') toggles.delete('crouch');
    },
    release(a) {
      const n = holders.get(a) ?? 0;
      if (n > 0) holders.set(a, n - 1);
    },
    toggle(a) {
      if (!toggles.delete(a)) {
        toggles.add(a);
        edges.add(a);
      }
    },
    clearToggle(a) {
      toggles.delete(a);
    },
    reset() {
      holders.clear();
      edges.clear();
      toggles.clear();
      state.move.set(0, 0);
      state.look.set(0, 0);
      state.sprint = false;
    },
  };
  return state;
}
