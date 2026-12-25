import * as THREE from 'three';
import type { LookParams } from './types';

export const DEFAULT_LOOK: Readonly<LookParams> = {
  exposure: 0.80,
  contrast: 1.46,
  saturation: 0.95,
  shadowTint: 0x070e1a,
  highlightTint: 0xffd2a0,
  hazeColor: 0x41648f,
  haze: 0.85,
  grain: 0.26,
  halation: 0.6,
  vignette: 0.5,
  sunAzimuth: 35,
  sunElevation: 9,
};

/** Unit vector pointing TO the sun. Azimuth is measured from -Z towards -X. */
export function sunDirection(look: LookParams, out = new THREE.Vector3()): THREE.Vector3 {
  const a = THREE.MathUtils.degToRad(look.sunAzimuth);
  const e = THREE.MathUtils.degToRad(look.sunElevation);
  return out.set(-Math.sin(a) * Math.cos(e), Math.sin(e), -Math.cos(a) * Math.cos(e));
}
