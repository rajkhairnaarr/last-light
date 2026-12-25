import * as THREE from 'three';
import { BLADE, NEAR, bladeMaterial, buildBlade, buildCut, buildFlames, buildHilt, fireUniforms } from './sword';

/** The burning sword on its own, out in the world, with the track of fire it leaves. For the films; loaded only when asked for. */
/** The track keeps one point every STEP seconds, however often it is updated: the films step unevenly. */
const TRACK = 26, STEP = 1 / 60, CUTS = 4, CUT_TIME = 0.42;
export function createLoneSword() {
  const group = new THREE.Group(), sword = new THREE.Group(), fire = fireUniforms();
  const clear = <T extends THREE.Material>(m: T): T => { const s = m as unknown as THREE.ShaderMaterial; s.vertexShader = s.vertexShader.replace(NEAR, ''); return m; };
  const flames = buildFlames(fire), blade = new THREE.Mesh(buildBlade(), clear(bladeMaterial(fire)));
  clear(flames.material as THREE.Material);
  sword.add(new THREE.Mesh(buildHilt(false), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.4, metalness: 0.2, emissive: 0x402008 })), blade, flames);
  const track = new THREE.BufferGeometry(), old = new Float32Array(TRACK * 6), age = new Float32Array(TRACK * 4);
  for (let i = 0; i < TRACK; i++) age.set([i / (TRACK - 1), 0, i / (TRACK - 1), 1], i * 4);
  track.setAttribute('position', new THREE.BufferAttribute(old, 3)); track.setAttribute('uv', new THREE.BufferAttribute(age, 2));
  track.setIndex(Array.from({ length: TRACK - 1 }, (_, i) => [i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2]).flat());
  const speed = { value: 0 }, trail = new THREE.Mesh(track, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, fog: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { ...fire, uSpeed: speed },
    vertexShader: 'varying vec2 vU; void main() { vU = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 vU; uniform float uTime, uSpeed; uniform sampler2D uNoise; void main() {
      float n = texture2D(uNoise, vec2(vU.x * 0.7 - uTime * 0.3, vU.y * 0.5 + uTime * 0.2)).a, left = 1.0 - vU.x, body = smoothstep(0.1, 0.8, left * (0.35 + 0.9 * vU.y) + (n - 0.5) * 1.1);
      vec3 c = mix(vec3(1.4, 0.22, 0.02), vec3(3.2, 1.7, 0.55), body) * body * left + vec3(4.0, 3.0, 1.8) * smoothstep(0.93, 1.0, vU.y) * left * left;
      gl_FragColor = vec4(c * 0.7 * uSpeed, 1.0); }`,
  }));
  trail.frustumCulled = false; trail.renderOrder = 15;
  group.name = 'lone-sword';
  // The game's fire where something is cut.
  const cuts = Array.from({ length: CUTS }, () => buildCut(fire));
  group.add(sword, trail, ...cuts.map((c) => c.mesh));
  const low = new THREE.Vector3(), tip = new THREE.Vector3(), was = new THREE.Vector3();
  let time = 0, fresh = true, since = 0, next = 0;
  return {
    group,
    /** Grip at its origin, blade along +Y, flat toward Z: place, turn and scale this. */
    sword,
    /** The track starts again from here. */
    reset() { fresh = true; for (const c of cuts) c.mesh.visible = false; },
    /** Fire at a point where something was cut; `angle`: how the line of the cut lies on the screen, radians. */
    cut(point: THREE.Vector3, angle: number) {
      const c = cuts[next++ % CUTS];
      c.mesh.position.copy(point); c.turn.value = -angle; c.age.value = 0; c.mesh.visible = true;
    },
    /** `heat`: 0 cold steel, 1 burning. `trailing`: how strong the track is at full speed. */
    update(dt: number, heat = 1, trailing = 1) {
      sword.updateMatrixWorld(true);
      time += dt; fire.uTime.value = time; fire.uHeat.value = heat * 1.2; flames.visible = heat > 0.05;
      low.set(0, BLADE.from, 0).applyMatrix4(sword.matrixWorld); tip.set(0, BLADE.to, 0).applyMatrix4(sword.matrixWorld);
      if (fresh) { for (let i = 0; i < TRACK; i++) { low.toArray(old, i * 6); tip.toArray(old, i * 6 + 3); } speed.value = 0; fresh = false; }
      if (dt <= 0) return;
      for (const c of cuts) if (c.mesh.visible) { c.age.value += dt / CUT_TIME; c.mesh.visible = c.age.value < 1; }
      const v = tip.distanceTo(was.fromArray(old, 3)) / dt;
      speed.value += (Math.min(1, Math.max(0, v - 4) / 14) * heat * trailing - speed.value) * Math.min(1, dt * 14);
      // The head follows the blade at every update; an older point is left behind only so often.
      since += dt;
      if (since >= STEP - 1e-6) { old.copyWithin(6, 0, (TRACK - 1) * 6); since = 0; }
      low.toArray(old, 0); tip.toArray(old, 3); track.getAttribute('position').needsUpdate = true;
    },
  };
}
export type LoneSword = ReturnType<typeof createLoneSword>;
