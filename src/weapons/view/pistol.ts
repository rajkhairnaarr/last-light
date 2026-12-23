/** Placeholder sidearm for Batch 3 to replace: slide, frame and notch-and-post sights. */
import * as THREE from 'three';
import { assembly, TONE, type WeaponModel } from './parts';

export function buildPistol(): WeaponModel {
  const gun = assembly();
  gun.block(0.036, 0.042, 0.2, 0, -0.036, -0.03, TONE.steel);
  for (let i = 0; i < 5; i++) gun.block(0.039, 0.03, 0.005, 0, -0.034, 0.055 - i * 0.012, TONE.black);
  gun.block(0.034, 0.024, 0.17, 0, -0.066, -0.038, TONE.black);
  gun.block(0.03, 0.01, 0.07, 0, -0.082, -0.08, TONE.edge);
  gun.tube(0.009, 0.014, 0, -0.033, -0.135, TONE.black);
  gun.block(0.034, 0.105, 0.052, 0, -0.118, 0.045, TONE.grip, -0.22);
  gun.block(0.038, 0.07, 0.036, 0, -0.115, 0.045, TONE.sand, -0.22);
  gun.block(0.01, 0.008, 0.055, 0, -0.1, -0.012, TONE.black);
  // Sights: two rear posts either side of the line, one front post with a lit tip on it.
  gun.block(0.009, 0.018, 0.012, -0.0095, -0.009, 0.06, TONE.black);
  gun.block(0.009, 0.018, 0.012, 0.0095, -0.009, 0.06, TONE.black);
  gun.block(0.005, 0.016, 0.008, 0, -0.009, -0.12, TONE.black);
  gun.dot(0.0022, 0, 0, -0.12);
  // Firing hand and forearm.
  gun.block(0.06, 0.075, 0.07, 0.006, -0.118, 0.055, TONE.glove, -0.2);
  gun.block(0.018, 0.018, 0.07, 0.024, -0.084, 0.015, TONE.glove);
  gun.arm(0.08, 0.08, 0.32, 0.07, -0.2, 0.22, 0.4, 0.35);

  const mag = assembly();
  mag.block(0.026, 0.09, 0.038, 0, -0.14, 0.05, TONE.steel, -0.22);
  mag.block(0.036, 0.012, 0.05, 0, -0.185, 0.06, TONE.black, -0.22);
  // Support hand wrapped round the grip.
  mag.block(0.04, 0.062, 0.062, -0.03, -0.13, 0.04, TONE.glove, -0.2);
  mag.block(0.05, 0.022, 0.03, -0.006, -0.125, 0.004, TONE.glove);
  mag.arm(0.074, 0.074, 0.3, -0.11, -0.21, 0.19, 0.4, -0.45);

  return {
    body: gun.merge(), magazine: mag.merge(), muzzle: new THREE.Vector3(0, -0.033, -0.145),
    scale: 0.9, hip: new THREE.Vector3(0.155, -0.09, -0.46), aimed: new THREE.Vector3(0, 0, -0.38),
  };
}
