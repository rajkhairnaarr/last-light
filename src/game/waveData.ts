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

export const WAVES: readonly WaveDef[] = [
  { title: 'The foredeck', line: 'They found the ship. Hold the bow.', areas: ['foredeck'], total: 6, active: 3, heavyEvery: 0, health: 80, aim: 0.85, danger: 1.2, shooters: 1 },
  { title: 'The bridge', line: 'More of them, on the roofs. Do not stop moving.', areas: ['bridge', 'foredeck'], total: 8, active: 4, heavyEvery: 0, health: 90, aim: 1, danger: 1.5, shooters: 2 },
  { title: 'The dock', line: 'They are cutting off the outpost. Clear the way to land.', areas: ['dock'], total: 10, active: 4, heavyEvery: 5, health: 100, aim: 1.15, danger: 1.8, shooters: 2 },
  { title: 'The shore', line: 'Armoured units among the rocks. Break through.', areas: ['shore'], total: 12, active: 5, heavyEvery: 4, health: 100, aim: 1.3, danger: 2.1, shooters: 2 },
  { title: 'The last stand', line: 'Everything they have left stands between you and the boat.', areas: ['shore', 'dock'], total: 15, active: 5, heavyEvery: 3, health: 105, aim: 1.45, danger: 2.4, shooters: 3 },
];
export const HEAVY_HEALTH = 230;
/** Robots that come after the player on the way to the boat, and how many at once. */
export const CHASE = { total: 6, active: 3 } as const;

export const OPENING = ['The last of us are on that boat.', 'Five waves stand between you and the light.'] as const;
export const CLOSING = ['Behind us, the machines keep searching.', 'Ahead, there is still light.'] as const;
