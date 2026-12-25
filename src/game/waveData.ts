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
  { title: 'The foredeck', line: 'They have come for the sword.', areas: ['foredeck'], total: 14, active: 5, heavyEvery: 0, health: 80, aim: 1.3, danger: 2.2, shooters: 2 },
  { title: 'The bridge', line: 'They feel nothing. Not even fear of you.', areas: ['bridge', 'foredeck'], total: 18, active: 6, heavyEvery: 7, health: 90, aim: 1.6, danger: 2.8, shooters: 3 },
  { title: 'The dock', line: 'The god still watches. Its hand is open.', areas: ['dock'], total: 22, active: 7, heavyEvery: 6, health: 100, aim: 1.9, danger: 3.4, shooters: 3 },
  { title: 'The shore', line: 'It wants the sword back. Not yet.', areas: ['shore'], total: 26, active: 8, heavyEvery: 5, health: 100, aim: 2.2, danger: 4, shooters: 4 },
  { title: 'The last stand', line: 'Everything they have left. Everything you have left.', areas: ['shore', 'dock'], total: 32, active: 9, heavyEvery: 4, health: 100, aim: 2.6, danger: 4.8, shooters: 5 },
];
export const HEAVY_HEALTH = 210;
/** Robots that come after the player on the way to the boat, and how many at once. */
export const CHASE = { total: 14, active: 6 } as const;

/**
 * The story, told in a few lines and by the place itself. The machines ended the world. One god came down to stop them:
 * they tore off its sword arm and the sea took it to the waist. The sword, the last light, chose the player: one ray of hope, and a world to save.
 * All through the fight the god's open hand seems to ask for it back. In the closing scene we learn what it meant.
 */
export const OPENING = ['The machines ended the world in a day.', 'One god came down to stop them. It fell.', 'Its sword chose you. Save what is left.'] as const;
export const CLOSING = ['Its hand was never asking for the sword.', 'It was letting go.'] as const;
