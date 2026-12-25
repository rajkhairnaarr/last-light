import * as THREE from 'three';
import { ATMO_GLSL, atmoUniforms } from './atmosphere';

/** Backdrop that follows the camera: a painted panorama that melts into the haze at the horizon. One texture read per pixel. */
export function createSky(): THREE.Mesh {
  const mat = new THREE.ShaderMaterial({
    side: THREE.DoubleSide, depthWrite: false, fog: false,
    uniforms: { ...atmoUniforms },
    // The dome is a grid in azimuth (from the sun) and height, so everything but the picture and the sun's disc is worked out per vertex.
    vertexShader: /* glsl */ `
      varying vec3 vDir, vAir; varying vec2 vUvS; varying float vMix; uniform float uDrift;
      ${ATMO_GLSL}
      void main() {
        float az = position.x, el = position.y;
        vec2 hs = normalize(uSunDir.xz);
        vec3 d = vec3((hs.x * cos(az) - hs.y * sin(az)) * cos(el), sin(el), (hs.y * cos(az) + hs.x * sin(az)) * cos(el));
        vDir = d; vAir = atmoHaze(d); vMix = exp(-max(d.y, 0.0) * 11.0) * 0.96;
        vUvS = vec2(0.5 + az * 0.159155 + uDrift, clamp(pow(max(el, 0.0) * 0.63662, 0.7), 0.01, 0.985));
        vec4 p = projectionMatrix * mat4(mat3(viewMatrix)) * vec4(d * 10.0, 1.0);
        gl_Position = p.xyww;
      }`,
    fragmentShader: /* glsl */ `
      varying vec3 vDir, vAir; varying vec2 vUvS; varying float vMix; uniform sampler2D uSky; uniform vec3 uSunDir, uGlowCol;
      void main() {
        vec3 t = texture2D(uSky, vUvS).rgb;
        t *= 0.62 + 1.35 * dot(t, vec3(0.3, 0.6, 0.1));
        // A storm has shut the sky. One strip of the evening is left, low down where the sun is.
        vec3 dn = normalize(vDir);
        vec3 s1 = texture2D(uSky, vUvS * vec2(1.0, 0.8) + vec2(0.31, 0.12)).rgb, s2 = texture2D(uSky, vec2(1.7 - vUvS.x * 2.0, 0.25 + vUvS.y * 0.6)).rgb;
        float torn = dot(s1, vec3(0.5)) * 0.6 + dot(s2, vec3(0.5)) * 0.5;
        float away = 1.0 - max(dot(normalize(dn.xz + 1e-5), normalize(uSunDir.xz)), 0.0);
        float shut = smoothstep(0.13, 0.42, dn.y + away * 0.34 + (torn - 0.6) * 0.16);
        float under = exp(-max(dn.y, 0.0) * 5.0) * exp(-away * 5.0);
        vec3 storm = mix(vec3(0.095, 0.16, 0.27), vec3(0.075, 0.115, 0.235), smoothstep(0.1, 0.7, dn.y)) * (0.24 + 1.1 * torn * torn) + uGlowCol * vec3(0.42, 0.21, 0.09) * under * smoothstep(0.35, 0.95, torn);
        // The last light catches the bellies of the clouds, on the sun's side only. The rest is cold.
        storm += vec3(0.62, 0.24, 0.06) * exp(-max(dn.y, 0.0) * 3.4) * smoothstep(0.3, 0.9, torn) * 0.75 * smoothstep(0.35, 0.02, away);
        // Between the fire and the cold, a thin band of rose.
        storm += vec3(0.27, 0.14, 0.15) * exp(-away * 1.7) * exp(-max(dn.y - 0.1, 0.0) * 2.6) * (0.25 + 0.75 * smoothstep(0.35, 0.95, torn));
        t = mix(t, dot(t, vec3(0.3, 0.6, 0.1)) * vec3(0.72, 0.98, 1.3), smoothstep(0.03, 0.3, away + max(dn.y - 0.12, 0.0)));
        vec3 c = mix(mix(t * mix(vec3(1.25, 0.92, 0.66), vec3(0.9, 1.0, 1.12), smoothstep(0.03, 0.3, away)), storm, shut), vAir, vMix);
        // The sun: a small bright disc in a soft bloom, veiled by the clouds around it.
        vec3 o = normalize(vDir) - uSunDir;
        float r2 = dot(o, o);
        if (r2 < 0.12) c += uGlowCol * (vec3(2.6, 2.3, 1.8) * smoothstep(0.00042, 0.00026, r2) + vec3(0.9, 0.72, 0.45) * exp(-r2 * 900.0) + vec3(0.32, 0.22, 0.11) * exp(-r2 * 60.0));
        gl_FragColor = vec4(c, 1.0);
      }`,
  });
  const m = new THREE.Mesh(dome(), mat);
  m.name = 'sky';
  m.frustumCulled = false;
  m.renderOrder = 5; // after opaque geometry: only visible pixels are shaded
  return m;
}

/** Azimuth and height angles, finer toward the sun and the horizon where the colours turn fastest. */
function dome(): THREE.BufferGeometry {
  const pos: number[] = [], idx: number[] = [], nx = 40, rows = [-0.5, -0.1, 0, 0.012, 0.03, 0.05, 0.075, 0.105, 0.14, 0.18, 0.23, 0.3, 0.4, 0.55, 0.75, 1.05, 1.35, 1.5708];
  rows.forEach((el, j) => { for (let i = 0; i <= nx; i++) {
    const s = (i / nx) * 2 - 1;
    pos.push(Math.sign(s) * Math.abs(s) ** 1.5 * Math.PI, el, 0);
    if (j && i < nx) { const a = (j - 1) * (nx + 1) + i; idx.push(a, a + 1, a + nx + 1, a + 1, a + nx + 2, a + nx + 1); }
  } });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}
