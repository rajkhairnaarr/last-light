import * as THREE from 'three';
import { Engine } from '../core/Engine';
import { createEventBus } from '../core/EventBus';
import { DEFAULT_LOOK } from '../core/look';
import { readParams } from '../core/params';
import { createGameState } from '../core/state';
import { installTestApi } from '../core/testApi';
import type { GameContext, System } from '../core/types';
import { createAssetStore } from '../assets/createAssetStore';
import { createDebugPanel } from '../debug/debugPanel';
import { createInput } from '../input/createInput';
import { createEnemies } from '../enemies/createEnemies';
import { createLevel } from '../level/createLevel';
import { createTestRoom } from '../level/testRoom';
import { createCollisionWorld } from '../physics/createCollisionWorld';
import { createPlayer } from '../player/createPlayer';
import { createQuality } from '../quality/createQuality';
import { createPipeline } from '../render/createPipeline';
import { createSword } from '../weapons/createSword';
import { createWeapons } from '../weapons/createWeapons';
import { createMenus } from '../ui/menus/createMenus';
import type { LoadingScreen } from '../ui/loadingScreen';
import { createPerfOverlay } from '../ui/perfOverlay';
import { createRunSystem } from './runSystem';
import { createSaveStore } from './saveStore';
import { createSettingsStore } from './settingsStore';

/** Builds the whole game. The order below is the update order. */
export async function compose(canvas: HTMLCanvasElement, ui: HTMLElement, loading: LoadingScreen): Promise<Engine> {
  const params = readParams();
  const events = createEventBus();
  const settings = createSettingsStore();
  const renderer = new THREE.WebGLRenderer({
    canvas, antialias: false, alpha: false, stencil: false, powerPreference: 'high-performance',
    preserveDrawingBuffer: params.shot !== null,
  });
  renderer.toneMapping = THREE.NoToneMapping;
  renderer.info.autoReset = false;

  const ctx = {
    canvas, ui, renderer, params, events, settings,
    scene: new THREE.Scene(),
    camera: new THREE.PerspectiveCamera(settings.values.fov, 1, 0.05, 900),
    state: createGameState(events),
    time: 0,
    look: { ...DEFAULT_LOOK },
    targets: [],
    save: createSaveStore(),
    collision: createCollisionWorld(),
    assets: createAssetStore(renderer),
  } as unknown as GameContext;

  const quality = createQuality(ctx);
  ctx.quality = quality.state;
  const input = createInput(ctx);
  ctx.input = input.state;

  await ctx.assets.loadGroup('first', (f, label) => loading.progress(f * 0.9, label));
  loading.progress(0.92, 'Building the canyon');
  ctx.level = params.room === 'test' ? createTestRoom(ctx) : createLevel(ctx);
  ctx.scene.add(ctx.level.root);
  ctx.collision.build(ctx.level.colliders);
  const player = createPlayer(ctx);
  ctx.player = player.state;
  const enemies = createEnemies(ctx);
  ctx.enemies = enemies.api;
  ctx.targets.push(enemies.api);
  const weapons = (params.guns ? createWeapons : createSword)(ctx);
  ctx.weapons = weapons.api;
  ctx.pipeline = createPipeline(ctx);
  const menus = createMenus(ctx);

  const runSystem = createRunSystem(ctx);
  const levelSystem: System = { name: 'level', update: (dt) => ctx.level.update?.(ctx.time, dt) };
  // renderer.info is reset once per frame so stats() covers every pass.
  const infoReset: System = { name: 'info-reset', runsWhenPaused: true, update: () => renderer.info.reset() };

  const engine = new Engine(ctx, [
    infoReset, input.system, menus.system, weapons.aimAssist, player.system, weapons.system, enemies.system, runSystem, levelSystem, quality.system,
    createPerfOverlay(ctx), createDebugPanel(ctx),
  ]);
  const api = installTestApi(ctx, engine);
  await engine.init();

  const spawn = ctx.level.playerSpawn;
  ctx.player.teleport(spawn.position, spawn.yaw);
  loading.progress(0.97, 'Warming up shaders');
  await renderer.compileAsync(ctx.scene, ctx.camera);

  events.on('quality', () => engine.resize());
  if (params.menu) menus.open();
  else ctx.state.setPhase('playing');
  if (params.shot) api.setView(params.shot);
  engine.step(0);
  await loading.done();
  api.ready = true;
  void ctx.assets.loadGroup('stream').catch((e) => console.warn('Streaming assets failed', e));
  return engine;
}
