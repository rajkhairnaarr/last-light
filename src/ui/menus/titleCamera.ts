import * as THREE from 'three';
import type { GameContext } from '../../core/types';

/**
 * The title's frames, to retune when the level changes: eye position, point looked
 * at, shown in this order. The field of view is the player's setting.
 */
export const TITLE_SHOTS: readonly { position: [number, number, number]; target: [number, number, number] }[] = [
  // The fallen god, right of the title, the burning city behind it.
  { position: [-58, 44, -96], target: [-246, 100, -84] },
  // Extraction boat at about 65% of the width, clear of the title.
  { position: [17.2, 2.4, -47.6], target: [9.2, 3.4, -56.6] },
  // Onto the foredeck.
  { position: [-3.5, 7.85, -1.2], target: [-2.0, 7.2, -24] },
];
/** Metres moved during one shot: sideways and forward, about 3 in all. */
const TRUCK = 2.6;
const PUSH = 1.5;
export const SHOT_SECONDS = 12;
const FADE_SECONDS = 0.8;

/** A slow drift between a few hero views behind the title, with a dip between them. */
export function createTitleCamera(ctx: GameContext, curtain: HTMLElement) {
  const position = new THREE.Vector3();
  const target = new THREE.Vector3();
  const right = new THREE.Vector3();
  const forward = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const still = window.matchMedia?.('(prefers-reduced-motion: reduce)');
  let index = 0;
  let t = 0;
  let dipped = false;

  function dip(on: boolean): void {
    if (on === dipped) return;
    dipped = on;
    curtain.classList.toggle('dip', on);
  }

  function frame(k: number): void {
    const view = TITLE_SHOTS[index];
    position.fromArray(view.position);
    target.fromArray(view.target);
    forward.subVectors(target, position).setY(0).normalize();
    right.crossVectors(forward, up);
    position.addScaledVector(right, (k - 0.5) * TRUCK).addScaledVector(forward, k * PUSH);
    // The target travels with the eye, a little less, so the subject stays put.
    target.addScaledVector(right, (k - 0.5) * TRUCK * 0.6);
    const camera = ctx.camera;
    camera.position.copy(position);
    camera.lookAt(target);
    const fov = ctx.settings.values.fov;
    if (camera.fov !== fov) {
      camera.fov = fov;
      camera.updateProjectionMatrix();
    }
  }

  return {
    start() {
      index = 0;
      t = 0;
      dip(false);
      frame(still?.matches ? 0.5 : 0);
    },
    stop() { dip(false); },
    update(dt: number): void {
      if (still?.matches) {
        dip(false);
        index = 0;
        frame(0.5);
        return;
      }
      t += dt;
      if (t >= SHOT_SECONDS) {
        t = 0;
        index = (index + 1) % TITLE_SHOTS.length;
      }
      dip(t > SHOT_SECONDS - FADE_SECONDS);
      frame(t / SHOT_SECONDS);
    },
  };
}
