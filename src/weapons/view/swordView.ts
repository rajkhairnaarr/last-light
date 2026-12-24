import type * as THREE from 'three';
import type { GameContext } from '../../core/types';

/** The burning sword in the hand, its swings and the fire it leaves. Placeholder: the look is being made. */
export function createSwordView(_ctx: GameContext) {
  return {
    /** Every frame in play, after the camera has moved. */
    place(_dt: number): void {},
    /** A cut begins. With `charge` the blade is held forward until `strike`. */
    swing(_combo: number, _charge: boolean): void {},
    /** The blade lands (or the charge ends in empty air): follow through. */
    strike(): void {},
    /** Fire where something was cut. */
    hit(_point: THREE.Vector3, _dir: THREE.Vector3): void {},
    clear(): void {},
    hide(): void {},
    dispose(): void {},
  };
}
