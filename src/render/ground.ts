import * as THREE from 'three';
import { SKY_GLSL, addSheen, bindAtmosphere, flatTexture, litMaterial } from './atmosphere';
import { rockRelief, waterRelief } from './relief';

/**
 * The beach. Rippled sand that darkens toward the sea, pebble bands, tide pools that hold the sky, and a thin sheet of water sliding up and down the edge.
 * Geometry carries `aGround`: pool field (0.5 = rim), pebble weight, churned water (foot of a fall).
 */
export function createGroundMaterial(sand: THREE.Texture | null, pebbles: THREE.Texture | null, lite = false): THREE.Material {
  const m = litMaterial(lite, true, { specular: 0x0c0c0c, shininess: 20 });
  const flat = flatTexture(128, 128, 235, 150);
  const own = { uSand: { value: sand ?? flat }, uPebble: { value: pebbles ?? flat }, uNoise: { value: rockRelief() }, uWaves: { value: waterRelief() } };
  m.onBeforeCompile = (s) => {
    bindAtmosphere(s);
    Object.assign(s.uniforms, own);
    s.vertexShader = s.vertexShader
      .replace('#include <common>', '#include <common>\nattribute vec3 aGround; varying vec3 vG;')
      .replace('#include <begin_vertex>', '#include <begin_vertex>\nvG = aGround;');
    s.fragmentShader = s.fragmentShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vG; uniform sampler2D uSand, uPebble, uNoise, uWaves; uniform float uTime; float gWet, gMirror, gFoam;')
      .replace('#include <fog_pars_fragment>', `#include <fog_pars_fragment>\n#ifdef USE_FOG\n${SKY_GLSL}\n#endif`)
      .replace('#include <normal_fragment_maps>', /* glsl */ `
      {
        vec2 p = vFogWorld.xz;
        vec4 s1 = texture2D(uSand, mat2(0.94, 0.34, -0.34, 0.94) * p * 0.21);
        ${lite ? 'vec4 nn = texture2D(uNoise, p * 0.05); float n1 = nn.a, n2 = 0.5 + (nn.b - 0.35) * 0.55;' : 'float n1 = texture2D(uNoise, p * 0.041).a, n2 = texture2D(uNoise, p * 0.17 + 0.4).a;'}
        float peb = smoothstep(0.42, 0.60, vG.y + (n2 - 0.5) * 1.1);
        ${lite ? '// Pebbles and moving water are read only where there are any.\n        vec4 k = vec4(0.5);\n        if (peb > 0.01) k = texture2D(uPebble, p * 0.40);' : 'vec4 k = texture2D(uPebble, p * 0.40);'}
        vec2 sl = mix((s1.xy - 0.5) * 1.5, (k.xy - 0.5) * 1.9, peb);
        // Wet by height, with a wandering edge. The swash breathes.
        float h = vFogWorld.y + (n1 - 0.5) * 0.55, swash = 0.13 + 0.10 * sin(uTime * 0.55 + n1 * 9.0);
        gWet = smoothstep(1.05, 0.30, h);
        float film = smoothstep(0.05, -0.03, vFogWorld.y - swash) * step(0.001, 1.0 - vG.z);
        float rim = vG.x + (n2 - 0.5) * 0.34 + (n1 - 0.5) * 0.16;
        float pool = smoothstep(0.50, 0.555, rim);
        gWet = max(gWet, smoothstep(0.22, 0.52, rim));
        vec3 grit = vColor.rgb * (0.42 + 0.95 * s1.a) * (0.80 + 0.40 * n2);
        vec3 stones = vec3(0.36, 0.35, 0.34) * (0.18 + 1.75 * k.a * k.a) * (0.35 + 0.65 * k.b);
        diffuseColor.rgb = mix(grit, stones, peb);
        diffuseColor.rgb *= 1.0 - 0.52 * gWet;
        diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.50, 0.72, 0.72) + vec3(0.0, 0.012, 0.014), pool);
        sl *= (1.0 - 0.5 * gWet) * (1.0 - max(pool, film));
        // Breeze on the pools.
        float still = max(pool, film); vec4 wv0 = vec4(0.5);
        ${lite ? 'if (max(still, smoothstep(0.08, 0.05, abs(vFogWorld.y - swash))) > 0.0) wv0 = texture2D(uWaves, p * 0.29 + uTime * vec2(0.021, 0.013));' : 'wv0 = texture2D(uWaves, p * 0.31 + uTime * vec2(0.021, 0.013));'}
        vec2 w = wv0.xy - 0.5;
        sl += w * (0.05 + 0.5 * vG.z) * max(pool, film);
        vec3 gN = inverseTransformDirection(normal, viewMatrix);
        gN = normalize(mix(gN, vec3(0.0, 1.0, 0.0), max(pool, film * 0.8)));
        normal = normalize((viewMatrix * vec4(normalize(gN + vec3(sl.x, 0.0, -sl.y)), 0.0)).xyz);
        gMirror = max(max(pool, film * 0.9), 0.32 * gWet * (1.0 - 0.6 * peb));
        // Lace where the sheet of water ends, round the pools' edge, and all over a churned one.
        float lace = ${lite ? 'wv0.z' : 'texture2D(uWaves, p * 0.27 + vec2(uTime * 0.012, 0.0)).z'};
        float edge = abs(vFogWorld.y - swash);
        gFoam = smoothstep(0.055, 0.0, edge) * smoothstep(0.35, 0.62, lace) + film * 0.35 * smoothstep(0.55, 0.8, lace);
        gFoam += vG.z * pool * smoothstep(0.25, 0.7, lace + vG.z * 0.35);
        gFoam = clamp(gFoam, 0.0, 0.85);
      }`);
    s.fragmentShader = (lite ? s.fragmentShader : addSheen(s.fragmentShader, '0.03 + 0.25 * gWet', '0.06')).replace('#include <opaque_fragment>', `
      #ifdef USE_FOG
      ${lite ? 'if (gMirror + gFoam > 0.04)' : ''} {
        vec3 wv = normalize(vFogWorld - cameraPosition), rn = inverseTransformDirection(normal, viewMatrix), rr = reflect(wv, rn);
        rr = normalize(vec3(rr.x, abs(rr.y) + 0.01, rr.z));
        float fr = 0.05 + 0.90 * pow(1.0 - max(dot(-wv, rn), 0.0), 3.2);
        vec3 sky = atmoMirror(vFogWorld, rr, mix(3.5, 1.0, smoothstep(0.4, 0.9, gMirror)));
        outgoingLight = mix(outgoingLight, sky, gMirror * fr) + atmoStreak(rr) * gMirror * fr * 0.5;
        outgoingLight = mix(outgoingLight, uHazeCol * 0.85 + uGlowCol * 0.25 * atmoSun(vFogWorld), gFoam);
      }
      #endif
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'ground';
  return m;
}
