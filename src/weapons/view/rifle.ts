/** The rifle: an old wood-and-steel service rifle, kept alive with tape and a strip of red cloth. */
import * as THREE from 'three';
import { assembly, TONE, type P3, type WeaponModel } from './parts';

export function buildRifle(): WeaponModel {
  const gun = assembly();
  // Receiver: milled block with a sloped tail, and the well the magazine sits in.
  gun.plate([[0.125, -0.074], [0.112, -0.066], [-0.115, -0.066], [-0.125, -0.076], [-0.125, -0.118], [-0.098, -0.128], [-0.094, -0.15], [-0.018, -0.15], [-0.012, -0.132], [0.1, -0.132], [0.125, -0.112]], 0.05, TONE.steel, 0.005);
  gun.plate([[0.118, -0.062], [0.105, -0.053], [-0.118, -0.053], [-0.124, -0.066], [0.118, -0.07]], 0.036, TONE.dark, 0.004);
  // Left side, the one the player sees: pins, selector, a riveted repair plate, tally marks.
  for (const [y, z] of [[-0.118, 0.092], [-0.116, 0.024], [-0.118, -0.108]] as const) gun.pin(0.0045, 0.056, 0, y, z, TONE.brass);
  gun.pin(0.008, 0.058, 0, -0.112, 0.062, TONE.darkTube);
  gun.block(0.006, 0.008, 0.034, -0.029, -0.108, 0.05, TONE.bright, 0.35);
  gun.block(0.004, 0.026, 0.062, -0.0255, -0.092, -0.066, TONE.dark);
  for (const [y, z] of [[-0.083, -0.043], [-0.101, -0.043], [-0.083, -0.089], [-0.101, -0.089]] as const) gun.pin(0.0025, 0.056, 0, y, z, TONE.tube);
  for (let i = 0; i < 6; i++) gun.block(0.0012, i === 4 ? 0.016 : 0.013, 0.0014, -0.0252, -0.086 - (i % 2) * 0.001, 0.034 - i * 0.0062, TONE.scratch, (i % 3) * 0.12 - 0.1);
  // Right side: port, bolt and its handle.
  gun.block(0.004, 0.024, 0.07, 0.0245, -0.082, -0.04, TONE.hole);
  gun.tube(0.009, 0.066, 0.019, -0.081, -0.036, TONE.scratch, 10);
  gun.limb([0.026, -0.079, -0.012], [0.05, -0.074, -0.008], 0.0045, 0.0045, TONE.tube);
  gun.limb([0.05, -0.074, -0.008], [0.056, -0.073, -0.007], 0.008, 0.008, TONE.darkTube);
  // Handguard: wood below, vented steel above, a band at each end.
  gun.plate([[-0.122, -0.073], [-0.312, -0.076], [-0.32, -0.086], [-0.312, -0.104], [-0.2, -0.114], [-0.122, -0.12]], 0.05, TONE.wood, 0.009);
  gun.plate([[-0.126, -0.058], [-0.308, -0.062], [-0.31, -0.076], [-0.126, -0.074]], 0.036, TONE.dark, 0.007);
  for (let i = 0; i < 5; i++) for (const x of [-1, 1]) gun.block(0.004, 0.0065, 0.02, x * 0.0172, -0.0675, -0.152 - i * 0.031, TONE.hole);
  gun.block(0.055, 0.058, 0.01, 0, -0.089, -0.128, TONE.steel);
  gun.block(0.052, 0.046, 0.012, 0, -0.084, -0.318, TONE.steel);
  // Barrel, gas tube, front post and a slotted brake.
  gun.tube(0.0115, 0.17, 0, -0.084, -0.4, TONE.tube, 16, 0.01);
  gun.tube(0.0068, 0.1, 0, -0.062, -0.362, TONE.darkTube, 10);
  gun.plate([[-0.392, -0.056], [-0.4, -0.05], [-0.42, -0.05], [-0.432, -0.07], [-0.432, -0.098], [-0.392, -0.098]], 0.022, TONE.dark, 0.003);
  gun.block(0.0045, 0.024, 0.006, 0, -0.041, -0.41, TONE.bright);
  gun.tube(0.0165, 0.066, 0, -0.084, -0.497, TONE.darkTube, 12, 0.015);
  for (let i = 0; i < 3; i++) gun.block(0.035, 0.0075, 0.009, 0, -0.082, -0.479 - i * 0.017, TONE.hole);
  gun.tube(0.0085, 0.004, 0, -0.084, -0.531, TONE.hole, 12);
  // Stock: worn wood, a cloth-taped cheek, a steel butt plate. It leaves when aiming.
  gun.plate([[0.118, -0.075], [0.16, -0.083], [0.3, -0.086], [0.31, -0.1], [0.306, -0.19], [0.28, -0.192], [0.15, -0.132], [0.118, -0.126]], 0.04, TONE.wood, 0.01, 0, true);
  gun.plate([[0.302, -0.08], [0.316, -0.084], [0.316, -0.196], [0.302, -0.198]], 0.044, TONE.steel, 0.004, 0, true);
  for (let i = 0; i < 4; i++) gun.block(0.046, 0.06 + i * 0.007, 0.019, 0, -0.112 - i * 0.003, 0.19 + i * 0.018, TONE.tape, i % 2 ? 0.05 : -0.04, 0, true);
  // Grip and trigger.
  gun.plate([[0.05, -0.128], [0.092, -0.128], [0.13, -0.222], [0.118, -0.236], [0.088, -0.236], [0.078, -0.226]], 0.034, TONE.wood, 0.008);
  gun.limb([0, -0.132, -0.014], [0, -0.166, -0.006], 0.0032, 0.0032, TONE.darkTube);
  gun.limb([0, -0.166, -0.006], [0, -0.168, 0.04], 0.0032, 0.0032, TONE.darkTube);
  gun.limb([0, -0.168, 0.04], [0, -0.15, 0.056], 0.0032, 0.0032, TONE.darkTube);
  gun.limb([0, -0.13, 0.02], [0, -0.155, 0.012], 0.003, 0.0025, TONE.tube);
  // Ring sight on a riser, dot dead centre.
  gun.plate([[0.022, -0.054], [0.012, -0.034], [-0.034, -0.034], [-0.05, -0.054]], 0.028, TONE.steel, 0.003);
  gun.ring(0.027, 0.0038, 0, 0, -0.02, TONE.darkTube);
  gun.ring(0.0275, 0.002, 0, 0, -0.026, TONE.tube);
  gun.pin(0.006, 0.05, 0, -0.043, -0.012, TONE.brass);
  gun.dot(0.0017, 0, 0, -0.02);
  // Red cloth knotted round the front band, its ends hanging wet.
  gun.block(0.058, 0.054, 0.02, 0, -0.088, -0.296, TONE.rag, 0.06);
  gun.block(0.018, 0.018, 0.02, -0.031, -0.096, -0.294, TONE.rag, 0.5);
  gun.block(0.005, 0.085, 0.022, -0.036, -0.142, -0.288, TONE.rag, 0.16, 0.2, false, -0.06);
  gun.block(0.005, 0.058, 0.017, -0.034, -0.126, -0.306, TONE.rag, -0.22, -0.2, false, 0.05);

  // Firing hand: palm behind the grip, three fingers round it, one on the trigger.
  gun.limb([0.006, -0.14, 0.106], [0.014, -0.2, 0.126], 0.0205, 0.022, TONE.glove, 0, 12);
  gun.limb([0.022, -0.146, 0.09], [0.022, -0.2, 0.112], 0.015, 0.02, TONE.glove, 0, 12);
  gun.limb([0.018, -0.204, 0.122], [0.022, -0.217, 0.13], 0.03, 0.0305, TONE.strap, 0, 12);
  for (let i = 0; i < 3; i++) {
    const y = -0.164 - i * 0.021, z = 0.052 + i * 0.008;
    gun.finger([[0.026, y, z + 0.036], [0.021, y, z], [-0.008, y - 0.002, z - 0.008], [-0.024, y - 0.003, z + 0.008], [-0.022, y - 0.003, z + 0.026]]);
  }
  gun.finger([[0.028, -0.142, 0.08], [0.027, -0.14, 0.045], [0.018, -0.143, 0.018], [0.002, -0.144, 0.008]], 0.0088);
  gun.finger([[0.012, -0.132, 0.122], [-0.018, -0.13, 0.112], [-0.027, -0.136, 0.084], [-0.026, -0.14, 0.062]], 0.0105);
  gun.arm([0.03, -0.2, 0.135], [0.15, -0.36, 0.36]);

  const mag = assembly();
  const curve = (k: number): [number, number] => [-0.056 - 0.05 * k * k, -0.13 - 0.16 * k];
  const front: [number, number][] = [], rear: [number, number][] = [];
  for (let i = 0; i <= 5; i++) { const [z, y] = curve(i / 5); front.push([z - 0.031, y - i * 0.002]); rear.unshift([z + 0.031, y + i * 0.003]); }
  mag.plate([...front, ...rear], 0.029, TONE.steel, 0.004);
  for (const dx of [-1, 1]) for (let i = 1; i < 5; i++) { const [z, y] = curve(i / 5); mag.block(0.003, 0.004, 0.05, dx * 0.015, y, z, TONE.dark, 0.12 * i); }
  mag.block(0.034, 0.012, 0.07, 0, -0.292, -0.107, TONE.dark, 0.35);
  mag.block(0.032, 0.026, 0.067, 0, -0.236, -0.079, TONE.tape, 0.22);
  // Support hand: the handguard lies in the palm, thumb up this side, fingers up the far one.
  mag.block(0.058, 0.032, 0.088, -0.006, -0.133, -0.2, TONE.glove, 0.04);
  mag.block(0.03, 0.036, 0.05, -0.022, -0.142, -0.165, TONE.glove, 0.3, 0.2);
  const thumb: P3[] = [[-0.03, -0.142, -0.168], [-0.037, -0.116, -0.186], [-0.035, -0.095, -0.21], [-0.03, -0.082, -0.23]];
  mag.finger(thumb, 0.0108);
  for (let i = 0; i < 4; i++) {
    const z = -0.17 - i * 0.021;
    mag.finger([[0.004, -0.142, z], [0.032, -0.136, z], [0.036, -0.108, z], [0.029, -0.084, z - 0.002]]);
  }
  mag.arm([-0.026, -0.156, -0.158], [-0.2, -0.33, 0.1]);

  return {
    body: gun.merge(), magazine: mag.merge(), muzzle: new THREE.Vector3(0, -0.084, -0.54),
    scale: 0.72, hip: new THREE.Vector3(0.21, -0.075, -0.52), aimed: new THREE.Vector3(0, 0, -0.44),
  };
}
