/** The sidearm: a heavy old service pistol with wooden grips and a taped front strap. */
import * as THREE from 'three';
import { assembly, TONE, type WeaponModel } from './parts';

export function buildPistol(): WeaponModel {
  const gun = assembly();
  // Slide with its serrations, the port, and the barrel showing at the front.
  gun.plate([[0.072, -0.02], [0.064, -0.015], [-0.122, -0.015], [-0.134, -0.024], [-0.134, -0.05], [0.074, -0.05]], 0.031, TONE.steel, 0.004);
  for (let i = 0; i < 7; i++) for (const x of [-1, 1]) gun.block(0.003, 0.026, 0.0032, x * 0.0152, -0.034, 0.062 - i * 0.0068, TONE.hole, 0.12);
  gun.block(0.02, 0.006, 0.046, 0.007, -0.0165, -0.03, TONE.hole);
  gun.tube(0.0075, 0.044, 0.004, -0.0195, -0.03, TONE.scratch, 10);
  gun.tube(0.0092, 0.02, 0, -0.031, -0.133, TONE.tube, 14);
  gun.tube(0.006, 0.0215, 0, -0.031, -0.1335, TONE.hole, 12);
  gun.tube(0.0055, 0.012, 0, -0.045, -0.13, TONE.darkTube, 10);
  for (let i = 0; i < 4; i++) gun.block(0.0012, 0.011, 0.0013, -0.0157, -0.034, -0.055 - i * 0.006, TONE.scratch, (i % 2) * 0.14);
  // Frame, guard, trigger, hammer, levers.
  gun.plate([[0.078, -0.05], [-0.118, -0.05], [-0.12, -0.066], [-0.045, -0.072], [0.012, -0.072], [0.06, -0.074], [0.086, -0.062]], 0.028, TONE.dark, 0.003);
  gun.limb([0, -0.07, -0.05], [0, -0.1, -0.042], 0.0032, 0.0032, TONE.darkTube);
  gun.limb([0, -0.1, -0.042], [0, -0.103, 0.004], 0.0032, 0.0032, TONE.darkTube);
  gun.limb([0, -0.07, -0.012], [0, -0.094, -0.018], 0.003, 0.0026, TONE.scratch);
  gun.limb([0, -0.044, 0.072], [0, -0.022, 0.088], 0.005, 0.0055, TONE.tube);
  gun.block(0.005, 0.007, 0.032, -0.0155, -0.057, 0.02, TONE.bright);
  gun.pin(0.004, 0.032, 0, -0.06, -0.03, TONE.brass);
  // Grip: steel strap, wooden panels, brass screws, tape at the foot.
  gun.plate([[0.012, -0.068], [0.066, -0.068], [0.094, -0.168], [0.04, -0.172]], 0.026, TONE.dark, 0.004);
  gun.plate([[0.02, -0.078], [0.06, -0.078], [0.084, -0.162], [0.046, -0.164]], 0.035, TONE.wood, 0.006);
  gun.pin(0.004, 0.037, 0, -0.09, 0.044, TONE.brass);
  gun.block(0.037, 0.02, 0.055, 0, -0.156, 0.063, TONE.tape, -0.27);
  // Sights: two rear posts either side of the line, one front post with a lit tip on it.
  gun.block(0.009, 0.016, 0.01, -0.0095, -0.009, 0.06, TONE.dark);
  gun.block(0.009, 0.016, 0.01, 0.0095, -0.009, 0.06, TONE.dark);
  gun.block(0.005, 0.015, 0.008, 0, -0.0095, -0.12, TONE.dark);
  gun.dot(0.0022, 0, 0, -0.12);
  // Firing hand.
  gun.limb([0.006, -0.088, 0.082], [0.012, -0.145, 0.1], 0.0185, 0.02, TONE.glove, 0, 12);
  gun.limb([0.021, -0.096, 0.07], [0.02, -0.145, 0.09], 0.014, 0.018, TONE.glove, 0, 12);
  gun.limb([0.015, -0.15, 0.1], [0.018, -0.162, 0.106], 0.0275, 0.028, TONE.strap, 0, 12);
  for (let i = 0; i < 3; i++) {
    const y = -0.108 - i * 0.02, z = 0.012 + i * 0.006;
    gun.finger([[0.025, y, z + 0.05], [0.021, y, z + 0.006], [0, y - 0.001, z - 0.006], [-0.02, y - 0.002, z + 0.008], [-0.021, y - 0.002, z + 0.03]], 0.009);
  }
  gun.finger([[0.024, -0.084, 0.055], [0.022, -0.08, 0.02], [0.016, -0.083, -0.006], [0.002, -0.085, -0.018]], 0.0084);
  gun.finger([[0.008, -0.072, 0.096], [-0.015, -0.068, 0.078], [-0.021, -0.066, 0.048], [-0.02, -0.065, 0.024]], 0.0095);
  gun.arm([0.024, -0.142, 0.115], [0.14, -0.3, 0.35]);

  const mag = assembly();
  mag.plate([[0.02, -0.08], [0.056, -0.08], [0.088, -0.182], [0.05, -0.184]], 0.02, TONE.steel, 0.003);
  mag.block(0.032, 0.011, 0.056, 0, -0.18, 0.069, TONE.dark, -0.04);
  // Support hand wrapped over the first, a rag of the same red round the wrist.
  mag.limb([-0.034, -0.098, 0.05], [-0.038, -0.15, 0.064], 0.0155, 0.018, TONE.glove, 0, 12);
  mag.limb([-0.033, -0.108, 0.028], [-0.037, -0.152, 0.046], 0.013, 0.016, TONE.glove, 0, 12);
  for (let i = 0; i < 4; i++) {
    const y = -0.102 - i * 0.0195, z = -0.004 + i * 0.006;
    mag.finger([[-0.036, y, z + 0.034], [-0.03, y, z + 0.004], [-0.004, y - 0.001, z - 0.014], [0.022, y - 0.001, z - 0.004], [0.032, y, z + 0.016]], 0.0092);
  }
  mag.finger([[-0.036, -0.094, 0.066], [-0.031, -0.077, 0.04], [-0.025, -0.071, 0.012], [-0.022, -0.069, -0.012]], 0.0098);
  mag.limb([-0.044, -0.145, 0.078], [-0.05, -0.15, 0.086], 0.034, 0.035, TONE.rag, -1, 12);
  mag.arm([-0.04, -0.14, 0.07], [-0.17, -0.3, 0.32]);

  return {
    body: gun.merge(), magazine: mag.merge(), muzzle: new THREE.Vector3(0, -0.031, -0.15),
    scale: 0.95, hip: new THREE.Vector3(0.15, -0.055, -0.43), aimed: new THREE.Vector3(0, 0, -0.38),
  };
}
