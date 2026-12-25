import * as THREE from 'three';
import type { Hero, HeroPose } from '../render/hero';
import type { Engine } from './Engine';
import type { GameContext, HeroViewId } from './types';

export interface TestApi {
  ready: boolean;
  error: string | null;
  ctx: GameContext;
  engine: Engine;
  /** Freezes the simulation and frames a hero view. False if the id is unknown. */
  setView(id: HeroViewId | string): boolean;
  /** The figure of the player, for the films: loaded only when asked for. */
  hero(): Promise<{ hero: Hero; POSES: Record<string, HeroPose> }>;
  /** Counters for the last rendered frame, all passes. */
  stats(): { calls: number; triangles: number; textures: number; geometries: number; programs: number };
}
declare global {
  interface Window { __game?: TestApi }
}

export function installTestApi(ctx: GameContext, engine: Engine): TestApi {
  const target = new THREE.Vector3();
  const api: TestApi = {
    ready: false,
    error: null,
    ctx,
    engine,
    setView(id) {
      const v = ctx.level.heroViews.find((h) => h.id === id);
      if (!v) return false;
      engine.frozen = true;
      ctx.camera.position.fromArray(v.position);
      ctx.camera.lookAt(target.fromArray(v.target));
      ctx.camera.fov = v.fov ?? ctx.settings.values.fov;
      ctx.camera.updateProjectionMatrix();
      ctx.camera.updateMatrixWorld(true);
      // A fixed time keeps water and mist identical between runs.
      ctx.time = 12;
      ctx.level.update?.(ctx.time, 0);
      return true;
    },
    async hero() {
      const { createHero, POSES } = await import('../render/hero'), hero = createHero();
      ctx.scene.add(hero.group, hero.world);
      return { hero, POSES };
    },
    stats() {
      const i = ctx.renderer.info;
      return {
        calls: i.render.calls, triangles: i.render.triangles,
        textures: i.memory.textures, geometries: i.memory.geometries,
        programs: i.programs?.length ?? 0,
      };
    },
  };
  window.__game = api;
  return api;
}
