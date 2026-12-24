import type { Area } from '../core/types';

/** One wave. `areas` are where its robots come from, first one first; `active` is how many stand at once. */
export interface WaveDef {
  title: string;
  line: string;
  areas: readonly Area[];
  total: number;
  active: number;
  /** Every n-th robot is an armoured one, 0 for none. */
  heavyEvery: number;
  health: number;
  /** Multiplies their chance to hit. */
  aim: number;
  /** Shortens the pause between hits on a flyer and hardens each hit. */
  danger: number;
  /** How many may fire at the same time. */
  shooters: number;
}

/** Sized for somebody who flies and kills with one cut: numbers and fire make the fight, not their armour. */
export const WAVES: readonly WaveDef[] = [
  { title: 'The foredeck', line: 'They found the ship. Hold the bow.', areas: ['foredeck'], total: 14, active: 5, heavyEvery: 0, health: 80, aim: 1.3, danger: 2.2, shooters: 2 },
  { title: 'The bridge', line: 'More of them, on the roofs. Do not stop moving.', areas: ['bridge', 'foredeck'], total: 18, active: 6, heavyEvery: 7, health: 90, aim: 1.6, danger: 2.8, shooters: 3 },
  { title: 'The dock', line: 'They are cutting off the outpost. Clear the way to land.', areas: ['dock'], total: 22, active: 7, heavyEvery: 6, health: 100, aim: 1.9, danger: 3.4, shooters: 3 },
  { title: 'The shore', line: 'Armoured units among the rocks. Break through.', areas: ['shore'], total: 26, active: 8, heavyEvery: 5, health: 100, aim: 2.2, danger: 4, shooters: 4 },
  { title: 'The last stand', line: 'Everything they have left stands between you and the boat.', areas: ['shore', 'dock'], total: 32, active: 9, heavyEvery: 4, health: 100, aim: 2.6, danger: 4.8, shooters: 5 },
];
export const HEAVY_HEALTH = 210;
/** Robots that come after the player on the way to the boat, and how many at once. */
export const CHASE = { total: 14, active: 6 } as const;

export const OPENING = ['The last of us are on that boat.', 'Five waves stand between you and the light.'] as const;
export const CLOSING = ['Behind us, the machines keep searching.', 'Ahead, there is still light.'] as const;
