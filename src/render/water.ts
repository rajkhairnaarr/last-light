import * as THREE from 'three';
import { ATMO_GLSL, SKY_GLSL, atmoUniforms } from './atmosphere';
import type { ShoreMap } from './shoreMap';
import { waterRelief } from './relief';

/** One quad: animated relief, reflected sky and canyon walls, teal body that pales over shallows, foam where it meets anything solid, fine sun glitter. */
/** Lite reads the waves twice instead of three times, leaves the ship's shadow to its reflection, and uses one haze for sky and sea. */
export function createWaterMaterial(shore: ShoreMap, lite: boolean): THREE.ShaderMaterial {
  const uniforms = THREE.UniformsUtils.merge([THREE.UniformsLib.lights]) as Record<string, THREE.IUniform>;
  Object.assign(uniforms, atmoUniforms, { uWaves: { value: waterRelief() }, uShore: { value: shore.texture }, uShoreBox: { value: shore.box }, receiveShadow: { value: true } });
  return new THREE.ShaderMaterial({
    lights: true, fog: false, uniforms, defines: lite ? { LITE: 1 } : {},
    vertexShader: /* glsl */ `
      #include <common>
      #include <shadowmap_pars_vertex>
      varying vec3 vW;
      void main() {
        vec3 transformedNormal = normalMatrix * vec3(0.0, 1.0, 0.0);
        #define HAS_NORMAL
        vec4 worldPosition = modelMatrix * vec4(position, 1.0);
        vW = worldPosition.xyz;
        vec4 mvPosition = viewMatrix * worldPosition;
        gl_Position = projectionMatrix * mvPosition;
        #include <shadowmap_vertex>
      }`,
    fragmentShader: /* glsl */ `
      #include <common>
      #include <packing>
      ${ATMO_GLSL}
      ${SKY_GLSL}
      varying vec3 vW; uniform float uTime; uniform sampler2D uWaves, uShore; uniform vec4 uShoreBox; uniform bool receiveShadow;
      #include <shadowmap_pars_fragment>
      void main() {
        vec3 v = cameraPosition - vW;
        float d = length(v);
        v /= d;
        vec2 p = vW.xz;
        #ifdef LITE
        vec3 tb = texture2D(uWaves, p.yx * 0.042 + uTime * vec2(-0.012, 0.008)).yxz;
        vec3 tc = texture2D(uWaves, p * 0.17 + uTime * vec2(0.026, -0.021)).xyz;
        vec3 ta = tb.yxz;
        #else
        vec3 ta = texture2D(uWaves, p * 0.017 + uTime * vec2(0.005, 0.009)).xyz;
        vec3 tb = texture2D(uWaves, p.yx * 0.055 + uTime * vec2(-0.014, 0.008)).yxz;
        vec3 tc = texture2D(uWaves, p * 0.19 + uTime * vec2(0.026, -0.021)).xyz;
        #endif
        vec2 a = ta.xy - 0.5, b = tb.xy - 0.5, c = tc.xy - 0.5;
        float far = 1.0 / (1.0 + d * 0.012);
        vec2 s = a * 0.42 + b * 0.38 + c * 0.32 * far;
        vec3 n = normalize(vec3(-s.x, 1.0, -s.y));
        // Distant waves show only their near faces, so tilt less with range.
        vec3 nr = normalize(vec3(-s.x * 0.85 * far, 1.0, -s.y * 0.85 * far));
        float f = 0.02 + 0.98 * pow(1.0 - max(dot(nr, v), 0.0), 5.0);
        vec3 r = reflect(-v, nr);
        r.y = abs(r.y) + 0.015;

        // Metres to the nearest solid thing at the waterline.
        vec2 q = (p - uShoreBox.xy) * uShoreBox.zw;
        vec2 in01 = step(vec2(0.0), q) * step(q, vec2(1.0));
        float near = mix(12.0, texture2D(uShore, q).r * 12.0, in01.x * in01.y);

        float lit = atmoSun(vW);
        #if NUM_DIR_LIGHT_SHADOWS > 0 && ! defined( LITE )
          lit *= getShadow(directionalShadowMap[0], directionalLightShadows[0].shadowMapSize, 1.0, directionalLightShadows[0].shadowBias, 3.0, vDirectionalShadowCoord[0]);
        #endif
        // Body colour: clear teal, paler over the shallows and where light passes through a crest.
        float shallow = exp(-near * 0.32);
        vec3 body = mix(vec3(0.004, 0.050, 0.075), vec3(0.030, 0.270, 0.260), shallow);
        body += vec3(0.010, 0.130, 0.125) * smoothstep(0.5, 0.95, ta.z * 0.5 + tb.z * 0.5) * (0.35 + 0.65 * lit);
        #ifdef LITE
        // A flat sea mirrors the very haze it fades into: same direction, one evaluation.
        vec3 air = atmoHazeG(-v, 1.0), col = mix(body, atmoMirrorL(vW, normalize(r), 2.5, air), f);
        #else
        vec3 col = mix(body, atmoMirror(vW, normalize(r), 2.5), f);
        #endif

        // Glitter: many small points in a long soft path, never a slab of orange.
        vec3 hv = normalize(v + uSunDir);
        float nh = max(dot(n, hv), 0.0);
        float path = pow(nh, 70.0);
        float points = smoothstep(0.80, 0.95, tc.z * 0.62 + tb.z * 0.38) * pow(nh, 38.0) * 5.0 + smoothstep(0.9985, 0.9999, nh) * 4.0;
        col += uGlowCol * vec3(1.0, 0.86, 0.66) * (path * 0.42 + points * 0.8) * lit * (0.3 + 0.7 * f);

        // Foam: a lapping lace at the edge and a looser band that lets go of it.
        float lace = tc.z * 0.6 + tb.z * 0.4;
        float lap = 0.55 + 0.35 * sin(uTime * 0.7 + p.x * 0.35 + p.y * 0.27);
        // Solid only in a thin broken line; everything else is holes, so the teal shows through.
        float holes = smoothstep(0.34, 0.74, lace);
        float foam = smoothstep(lap * 0.55, 0.0, near - lace * 0.35) * (0.35 + 0.65 * holes);
        foam += 0.6 * holes * smoothstep(2.6, 0.3, near + (0.5 - lace) * 1.6);
        foam += 0.3 * smoothstep(0.66, 0.86, lace) * smoothstep(5.0, 1.5, near);
        foam += 0.5 * smoothstep(0.84, 0.95, lace * 0.75 + ta.z * 0.25) * far; // a few loose caps
        vec3 white = uHazeCol * 0.95 + uGlowCol * 0.28 * lit;
        col = mix(col, white, clamp(foam, 0.0, 0.62));
        #ifdef LITE
        gl_FragColor = vec4(mix(col, mix(uHazeCol * 0.85, air, smoothstep(10.0, 160.0, d) * 0.95), atmoAmount(cameraPosition, vW)), 1.0);
        #else
        gl_FragColor = vec4(atmoApply(col, cameraPosition, vW), 1.0);
        #endif
      }`,
  });
}
export function createWater(): THREE.Mesh {
  const g = new THREE.PlaneGeometry(1500, 1300, 1, 1).rotateX(-Math.PI / 2).translate(0, 0, -300);
  const mesh = new THREE.Mesh(g);
  mesh.name = 'water';
  mesh.receiveShadow = true;
  mesh.renderOrder = 4;
  return mesh;
}
