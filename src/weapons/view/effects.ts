/** Tracers, impact puffs and bullet marks, for anyone's shots. Three draw calls, all pooled. */
import * as THREE from 'three';
import type { GameContext, GameEvents, Surface } from '../../core/types';
import { bindAtmosphere } from '../../render/atmosphere';

const TRACERS = 20;
const TRACER_SPEED = 230;
const TRACER_LENGTH = 7;
const PUFFS = 110;
/** Our rounds burn, theirs are cold. */
const WARM = [3.2, 1.9, 0.8], COLD = [1.0, 2.6, 3.8];
const MARKS = 48;

interface Burst { color: THREE.Color; count: number; size: number; grow: number; life: number; speed: number; gravity: number; alpha: number }
const burst = (hex: number, count: number, size: number, grow: number, life: number, speed: number, gravity: number, alpha: number): Burst =>
  ({ color: new THREE.Color(hex), count, size, grow, life, speed, gravity, alpha });

const DUST: Record<Surface, Burst> = {
  metal: burst(0x8a9298, 2, 0.08, 0.5, 0.3, 0.7, 0, 0.5),
  rock: burst(0x7d766a, 5, 0.1, 0.8, 0.6, 1.3, 2, 0.75),
  wood: burst(0x7a5836, 5, 0.06, 0.45, 0.5, 1.8, 5, 0.85),
  concrete: burst(0xa8a498, 5, 0.1, 0.8, 0.6, 1.2, 1.5, 0.75),
  water: burst(0xd6e6ea, 7, 0.08, 0.5, 0.5, 2.6, 9, 0.8),
  flesh: burst(0x3a444c, 3, 0.07, 0.5, 0.35, 1.0, 0.5, 0.6),
  glass: burst(0xcfe8ee, 4, 0.04, 0.1, 0.45, 2.4, 8, 0.9),
};
const SPARK = burst(0xffffff, 6, 0.028, -0.02, 0.22, 5, 9, 1);
SPARK.color.setRGB(6, 2.6, 0.7);
/** What comes out of a robot: cold and white. */
const ARC = burst(0xffffff, 8, 0.034, -0.02, 0.3, 5.5, 11, 1);
ARC.color.setRGB(2.2, 4.6, 6);
const BREAK = burst(0xffffff, 18, 0.05, -0.02, 0.6, 7.5, 12, 1);
BREAK.color.setRGB(2.6, 5, 6.4);
const SMOKE = burst(0x20282e, 6, 0.3, 0.8, 1.1, 0.9, -1.2, 0.55);

export function createEffects(ctx: GameContext, playerMuzzle: ((out: THREE.Vector3) => THREE.Vector3) | null) {
  const root = new THREE.Group();
  root.name = 'weapon-effects';
  ctx.scene.add(root);

  /* ---------- tracers ---------- */
  const lines = new THREE.BufferGeometry();
  const positions = new Float32Array(TRACERS * 12);
  const colors = new Float32Array(TRACERS * 12);
  const index: number[] = [];
  for (let i = 0; i < TRACERS; i++) {
    const v = i * 4;
    index.push(v, v + 1, v + 2, v + 2, v + 1, v + 3);
    // Tail dark, head bright: additive, so dark is invisible.
    for (let k = 2; k < 4; k++) colors.set(WARM, v * 3 + k * 3);
  }
  lines.setAttribute('position', new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
  lines.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  lines.setIndex(index);
  const lineMaterial = new THREE.MeshBasicMaterial({
    vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, forceSinglePass: true,
  });
  const tracerMesh = new THREE.Mesh(lines, lineMaterial);
  tracerMesh.frustumCulled = false;
  tracerMesh.visible = false;
  root.add(tracerMesh);
  const tracers = Array.from({ length: TRACERS }, () => ({ from: new THREE.Vector3(), dir: new THREE.Vector3(), length: 0, travelled: 0, live: false }));
  let nextTracer = 0;

  /* ---------- puffs ---------- */
  const quad = new THREE.PlaneGeometry(1, 1);
  const alpha = new THREE.InstancedBufferAttribute(new Float32Array(PUFFS), 1).setUsage(THREE.DynamicDrawUsage);
  quad.setAttribute('aAlpha', alpha);
  const puffMaterial = new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false });
  puffMaterial.onBeforeCompile = (shader) => {
    bindAtmosphere(shader);
    shader.vertexShader = 'attribute float aAlpha;\nvarying vec3 vPuff;\n' + shader.vertexShader.replace(
      '#include <begin_vertex>', '#include <begin_vertex>\n  vPuff = vec3(position.xy, aAlpha);');
    shader.fragmentShader = 'varying vec3 vPuff;\n' + shader.fragmentShader.replace(
      '#include <color_fragment>', '#include <color_fragment>\n  diffuseColor.a *= vPuff.z * smoothstep(0.5, 0.18, length(vPuff.xy));');
  };
  puffMaterial.customProgramCacheKey = () => 'impact-puff';
  const puffMesh = new THREE.InstancedMesh(quad, puffMaterial, PUFFS);
  puffMesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  const white = new THREE.Color(1, 1, 1);
  for (let i = 0; i < PUFFS; i++) puffMesh.setColorAt(i, white);
  puffMesh.count = 0;
  puffMesh.frustumCulled = false;
  puffMesh.visible = false;
  root.add(puffMesh);
  const puffs = Array.from({ length: PUFFS }, () => ({
    position: new THREE.Vector3(), velocity: new THREE.Vector3(), kind: SPARK, age: 0, live: false,
  }));
  let nextPuff = 0;

  /* ---------- marks ---------- */
  const disc = new THREE.CircleGeometry(0.032, 9);
  const markMaterial = new THREE.MeshBasicMaterial({
    color: 0x0c0d0e, transparent: true, opacity: 0.82, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2,
  });
  const markMesh = new THREE.InstancedMesh(disc, markMaterial, MARKS);
  markMesh.count = 0;
  markMesh.frustumCulled = false;
  markMesh.visible = false;
  root.add(markMesh);
  let nextMark = 0;

  const matrix = new THREE.Matrix4();
  const turn = new THREE.Quaternion();
  const scale = new THREE.Vector3();
  const at = new THREE.Vector3();
  const side = new THREE.Vector3();
  const head = new THREE.Vector3();
  const tail = new THREE.Vector3();
  const toEye = new THREE.Vector3();
  const forward = new THREE.Vector3(0, 0, 1);
  const up = new THREE.Vector3(0, 1, 0);

  function tracer(from: THREE.Vector3, end: THREE.Vector3, tint: number[]): void {
    const t = tracers[nextTracer], at = nextTracer * 12 + 6;
    for (let k = 0; k < 6; k++) colors[at + k] = tint[k % 3];
    lines.attributes.color.needsUpdate = true;
    nextTracer = (nextTracer + 1) % TRACERS;
    t.from.copy(from);
    t.dir.subVectors(end, from);
    t.length = t.dir.length();
    t.live = t.length > 1.5;
    if (!t.live) return;
    t.dir.divideScalar(t.length);
    // Starts a little way out so the first frame already shows a streak.
    t.travelled = Math.min(t.length, 2.5);
  }

  function emit(point: THREE.Vector3, normal: THREE.Vector3, kind: Burst): void {
    for (let i = 0; i < kind.count; i++) {
      const p = puffs[nextPuff];
      nextPuff = (nextPuff + 1) % PUFFS;
      p.kind = kind;
      p.live = true;
      p.age = 0;
      p.position.copy(point).addScaledVector(normal, 0.04);
      p.velocity.set(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(1.2)
        .addScaledVector(normal, 0.4 + Math.random() * 0.8).multiplyScalar(kind.speed);
    }
  }

  function impact(e: GameEvents['impact']): void {
    emit(e.point, e.normal, DUST[e.surface]);
    if (e.surface === 'metal' || e.surface === 'glass' || e.surface === 'rock') emit(e.point, e.normal, SPARK);
    if (e.surface === 'flesh') emit(e.point, e.normal, ARC);
    if (e.surface === 'water' || e.surface === 'flesh' || e.surface === 'glass') return;
    turn.setFromUnitVectors(forward, e.normal);
    at.copy(e.point).addScaledVector(e.normal, 0.006);
    markMesh.setMatrixAt(nextMark, matrix.compose(at, turn, scale.setScalar(0.8 + Math.random() * 0.5)));
    nextMark = (nextMark + 1) % MARKS;
    markMesh.count = Math.min(MARKS, markMesh.count + 1);
    markMesh.instanceMatrix.needsUpdate = true;
    markMesh.visible = true;
  }

  const offs = [
    ctx.events.on('weapon:fire', (e) => {
      tracer(e.byPlayer && playerMuzzle ? playerMuzzle(at) : e.origin, e.end, e.byPlayer ? WARM : COLD);
    }),
    ctx.events.on('impact', impact),
    ctx.events.on('enemy:hit', (e) => {
      if (!e.killed) return;
      emit(e.point, up, BREAK);
      emit(e.point, up, SMOKE);
    }),
  ];

  function update(dt: number): void {
    const eye = ctx.camera.position;
    let any = false;
    for (let i = 0; i < TRACERS; i++) {
      const t = tracers[i];
      const v = i * 12;
      if (t.live) {
        const front = Math.min(t.travelled, t.length);
        const rear = Math.max(0, t.travelled - TRACER_LENGTH);
        if (rear >= t.length) t.live = false;
        else {
          head.copy(t.from).addScaledVector(t.dir, front);
          tail.copy(t.from).addScaledVector(t.dir, Math.min(rear, front));
          toEye.subVectors(eye, head);
          side.crossVectors(t.dir, toEye).normalize();
          const width = Math.min(0.016, 0.003 + toEye.length() * 0.0009);
          positions[v] = tail.x + side.x * width * 0.4; positions[v + 1] = tail.y + side.y * width * 0.4; positions[v + 2] = tail.z + side.z * width * 0.4;
          positions[v + 3] = tail.x - side.x * width * 0.4; positions[v + 4] = tail.y - side.y * width * 0.4; positions[v + 5] = tail.z - side.z * width * 0.4;
          positions[v + 6] = head.x + side.x * width; positions[v + 7] = head.y + side.y * width; positions[v + 8] = head.z + side.z * width;
          positions[v + 9] = head.x - side.x * width; positions[v + 10] = head.y - side.y * width; positions[v + 11] = head.z - side.z * width;
          t.travelled += TRACER_SPEED * dt;
          any = true;
        }
      }
      // A dead tracer collapses to nothing.
      if (!t.live) positions.fill(0, v, v + 12);
    }
    tracerMesh.visible = any;
    if (any) lines.attributes.position.needsUpdate = true;

    let n = 0;
    for (let i = 0; i < PUFFS; i++) {
      const p = puffs[i];
      if (!p.live) continue;
      p.age += dt;
      const k = p.age / p.kind.life;
      if (k >= 1) {
        p.live = false;
        continue;
      }
      p.velocity.multiplyScalar(Math.exp(-3 * dt));
      p.velocity.y -= p.kind.gravity * dt;
      p.position.addScaledVector(p.velocity, dt);
      scale.setScalar(Math.max(0.005, p.kind.size + p.kind.grow * p.kind.size * 3 * Math.sqrt(k)));
      puffMesh.setMatrixAt(n, matrix.compose(p.position, ctx.camera.quaternion, scale));
      puffMesh.setColorAt(n, p.kind.color);
      alpha.array[n] = p.kind.alpha * (1 - k * k);
      n++;
    }
    puffMesh.count = n;
    puffMesh.visible = n > 0;
    if (n > 0) {
      puffMesh.instanceMatrix.needsUpdate = true;
      puffMesh.instanceColor!.needsUpdate = true;
      alpha.needsUpdate = true;
    }
  }

  /** Stops everything moving. Marks stay unless `all`. */
  function clear(all = false): void {
    for (const t of tracers) t.live = false;
    for (const p of puffs) p.live = false;
    positions.fill(0);
    tracerMesh.visible = puffMesh.visible = false;
    puffMesh.count = 0;
    if (!all) return;
    markMesh.count = nextMark = 0;
    markMesh.visible = false;
  }

  return {
    root,
    update,
    clear,
    dispose(): void {
      for (const off of offs) off();
      ctx.scene.remove(root);
      for (const d of [lines, lineMaterial, quad, puffMaterial, disc, markMaterial, puffMesh, markMesh]) d.dispose();
    },
  };
}
