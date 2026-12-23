/** Placeholder rifle for Batch 3 to replace: a compact carbine with a ring sight. */
import * as THREE from 'three';
import { assembly, TONE, type WeaponModel } from './parts';

export function buildRifle(): WeaponModel {
  const gun = assembly();
  // Receiver and rail: the sight line (y = 0) sits 6 cm above the rail.
  gun.block(0.052, 0.07, 0.25, 0, -0.098, 0, TONE.steel);
  gun.block(0.03, 0.014, 0.25, 0, -0.058, -0.01, TONE.black);
  for (let i = 0; i < 8; i++) gun.block(0.034, 0.006, 0.012, 0, -0.049, 0.08 - i * 0.028, TONE.edge);
  gun.block(0.056, 0.022, 0.12, 0, -0.105, 0.01, TONE.sand);
  // Handguard, barrel and muzzle brake.
  gun.block(0.048, 0.054, 0.2, 0, -0.09, -0.22, TONE.black);
  gun.block(0.052, 0.012, 0.17, 0, -0.078, -0.22, TONE.edge);
  gun.tube(0.011, 0.16, 0, -0.084, -0.39, TONE.steel);
  gun.tube(0.018, 0.06, 0, -0.084, -0.49, TONE.black, 8);
  gun.tube(0.008, 0.19, 0, -0.058, -0.24, TONE.edge, 8);
  // Stock.
  gun.block(0.036, 0.04, 0.14, 0, -0.1, 0.19, TONE.black);
  gun.block(0.048, 0.11, 0.05, 0, -0.13, 0.27, TONE.steel);
  // Grip, trigger guard.
  gun.block(0.038, 0.11, 0.048, 0, -0.176, 0.065, TONE.grip, -0.35);
  gun.block(0.012, 0.01, 0.07, 0, -0.152, 0.005, TONE.black);
  // Ring sight on a riser, dot dead centre; folding front post below the line.
  gun.block(0.034, 0.02, 0.05, 0, -0.04, -0.02, TONE.steel);
  gun.ring(0.027, 0.0045, 0, 0, -0.02, TONE.black);
  gun.block(0.008, 0.01, 0.012, 0, -0.03, -0.02, TONE.black);
  gun.dot(0.0017, 0, 0, -0.02);
  gun.block(0.006, 0.03, 0.008, 0, -0.045, -0.31, TONE.black);
  // Firing hand and forearm.
  gun.block(0.062, 0.07, 0.085, 0.006, -0.175, 0.078, TONE.glove, -0.3);
  gun.block(0.022, 0.022, 0.07, 0.022, -0.142, 0.04, TONE.glove);
  gun.arm(0.085, 0.085, 0.32, 0.07, -0.245, 0.25, 0.35, 0.32);

  const mag = assembly();
  mag.block(0.032, 0.1, 0.062, 0, -0.175, -0.055, TONE.steel, 0.12);
  mag.block(0.034, 0.075, 0.062, 0, -0.245, -0.072, TONE.sand, 0.3);
  // Support hand under the handguard.
  mag.block(0.066, 0.04, 0.09, -0.006, -0.135, -0.21, TONE.glove);
  mag.block(0.02, 0.06, 0.08, 0.034, -0.11, -0.21, TONE.glove);
  mag.arm(0.078, 0.078, 0.34, -0.1, -0.23, -0.04, 0.45, -0.5);

  return {
    body: gun.merge(), magazine: mag.merge(), muzzle: new THREE.Vector3(0, -0.084, -0.53),
    scale: 0.72, hip: new THREE.Vector3(0.22, -0.08, -0.52), aimed: new THREE.Vector3(0, 0, -0.44),
  };
}
