/** Weapons as data. Times in seconds, angles in radians, distances in metres. */
export interface WeaponDef {
  id: 'rifle' | 'sidearm';
  name: string;
  auto: boolean;
  magazine: number;
  reserve: number;
  /** Time between shots. */
  interval: number;
  damage: number;
  reload: number;
  /** Putting away, then bringing up. */
  holster: number;
  draw: number;
  spread: {
    hip: number;
    aim: number;
    /** Added per shot, capped, and bled off again. */
    bloom: number;
    bloomMax: number;
    /** Added at full walking speed. */
    move: number;
    air: number;
  };
  /** Kick per shot in degrees, [right, up]. Shots past the end repeat from `loopFrom`. Learnable: no randomness. */
  recoil: readonly (readonly [number, number])[];
  loopFrom: number;
  /** Recoil left when fully aimed, and when crouched. */
  aimRecoil: number;
  crouchRecoil: number;
}

/** Past this, damage eases off to FALLOFF_MIN at FALLOFF_END. */
export const FALLOFF_START = 30;
export const FALLOFF_END = 70;
export const FALLOFF_MIN = 0.7;
export const HEADSHOT = 2.2;
export const MAX_RANGE = 250;

export const RIFLE: WeaponDef = {
  id: 'rifle', name: 'Rifle', auto: true, magazine: 30, reserve: 120, interval: 0.1, damage: 26,
  reload: 2.1, holster: 0.18, draw: 0.38,
  spread: { hip: 0.02, aim: 0.0025, bloom: 0.0045, bloomMax: 0.032, move: 0.02, air: 0.012 },
  recoil: [
    [0, 0.62], [0.04, 0.45], [-0.03, 0.42], [0.02, 0.42], [0.08, 0.4], [0.14, 0.36], [0.18, 0.32], [0.2, 0.28],
    [0.18, 0.24], [0.1, 0.22], [-0.04, 0.2], [-0.16, 0.18], [-0.24, 0.16], [-0.26, 0.15], [-0.22, 0.14],
    [-0.14, 0.14], [0.02, 0.13], [0.16, 0.12], [0.22, 0.12], [0.2, 0.11],
  ],
  loopFrom: 8, aimRecoil: 0.55, crouchRecoil: 0.75,
};

export const SIDEARM: WeaponDef = {
  id: 'sidearm', name: 'Sidearm', auto: false, magazine: 12, reserve: 48, interval: 0.12, damage: 40,
  reload: 1.4, holster: 0.12, draw: 0.22,
  spread: { hip: 0.014, aim: 0.002, bloom: 0.017, bloomMax: 0.05, move: 0.012, air: 0.01 },
  recoil: [[0.1, 1.25], [-0.12, 1.15], [0.14, 1.2], [-0.1, 1.15]],
  loopFrom: 0, aimRecoil: 0.65, crouchRecoil: 0.8,
};

export const WEAPONS: readonly WeaponDef[] = [RIFLE, SIDEARM];
