import type { GameContext, QualityState, QualityTier, System } from '../core/types';
import { ScaleController } from './scaleController';
import { DisplayProbe } from './displayProbe';
import { pickTier, scaleBounds } from './tiers';

const LOWER: Record<QualityTier, QualityTier | null> = { high: 'medium', medium: 'low', low: null };

function readSignals(renderer: GameContext['renderer'] | undefined) {
  let gpu = '';
  try {
    const gl = renderer!.getContext();
    const info = gl.getExtension('WEBGL_debug_renderer_info');
    gpu = String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER) ?? '');
  } catch { /* some browsers hide it */ }
  return {
    renderer: gpu,
    cores: navigator.hardwareConcurrency,
    memory: (navigator as Navigator & { deviceMemory?: number }).deviceMemory,
    screen: Math.min(window.screen?.width ?? 0, window.screen?.height ?? 0) || undefined,
    dpr: window.devicePixelRatio,
    touch: navigator.maxTouchPoints > 0,
  };
}

export function createQuality(ctx: Omit<GameContext, 'quality'>): { state: QualityState; system: System } {
  const forced = ctx.params.quality;
  const detected: QualityTier = forced ?? pickTier(readSignals(ctx.renderer));
  /** What auto may lower, never raise. */
  let autoTier = detected;
  const chosen = () => forced ?? (ctx.settings.values.quality === 'auto' ? autoTier : ctx.settings.values.quality);
  const scaling = forced === null && ctx.params.shot === null;

  /** The tier gives way before the picture goes soft, picked by the player or not: nobody picks High to get a blur. */
  const mayDrop = () => scaling;

  const state: QualityState = { tier: chosen(), pixelScale: 1, auto: scaling, fps: 0, frameMs: 0, displayHz: 60, skipRender: false };
  const controller = new ScaleController();
  const display = new DisplayProbe();

  /** Recomputes pixelScale from the viewport. True when it changed. */
  function apply(): boolean {
    const b = scaleBounds(state.tier, window.innerWidth, window.innerHeight, window.devicePixelRatio || 1, mayDrop());
    controller.setMinFactor(b.floor / b.max);
    const next = Math.round(Math.max(b.floor, b.max * (scaling ? controller.factor : 1)) * 1000) / 1000;
    if (next === state.pixelScale) return false;
    state.pixelScale = next;
    return true;
  }
  apply();

  const announce = () => ctx.events.emit('quality', { tier: state.tier, pixelScale: state.pixelScale });

  let handing = false;
  let last = 0;
  let sum = 0;
  let count = 0;
  let unsubscribe: (() => void) | undefined;
  const interrupt = () => { last = 0; controller.interrupt(); display.interrupt(); state.skipRender = false; };

  /** A tier the player picks starts at full scale. An automatic drop carries the current scale over. */
  function retier(automatic = false): void {
    const tier = chosen();
    if (automatic && tier === state.tier) return;
    state.tier = tier;
    const b = scaleBounds(tier, window.innerWidth, window.innerHeight, window.devicePixelRatio || 1, mayDrop());
    controller.reset(b.floor / b.max, automatic ? state.pixelScale / b.max : 1);
    apply();
    announce();
  }

  const system: System = {
    name: 'quality',
    runsWhenPaused: true,
    init() {
      document.addEventListener('visibilitychange', interrupt);
      unsubscribe = ctx.settings.onChange((key) => { if (key === 'quality' && !handing) retier(); });
    },
    update() {
      const now = performance.now();
      const ms = last ? now - last : 0;
      last = now;
      if (!ms || document.hidden) { if (ms) controller.interrupt(); return; }
      // The controller tells a single hitch from a device that is this slow.
      sum += ms;
      count++;
      if (sum >= 500) {
        state.frameMs = sum / count;
        state.fps = 1000 / state.frameMs;
        sum = count = 0;
      }
      if (!scaling || ctx.state.paused || ctx.state.phase === 'loading') { controller.interrupt(); display.interrupt(); state.skipRender = false; return; }
      const answered = display.push(ms);
      state.skipRender = display.active;
      if (answered) {
        state.displayHz = Math.round(1000 / display.displayMs);
        controller.setDisplay(display.displayMs);
      }
      if (display.active || answered) return;
      const verdict = controller.push(ms);
      if (verdict === 'changed') {
        if (apply()) announce();
      } else if (verdict === 'drop-tier') {
        const lower = LOWER[state.tier];
        if (!lower) return;
        autoTier = lower;
        // A picked tier the device cannot hold sharp goes back to Auto, so the menu tells the truth and the next visit starts right.
        if (ctx.settings.values.quality !== 'auto') { handing = true; ctx.settings.set('quality', 'auto'); handing = false; }
        retier(true);
      }
    },
    // Engine hands the new pixelScale to the pipeline right after this.
    resize() { controller.interrupt(); apply(); },
    dispose() {
      document.removeEventListener('visibilitychange', interrupt);
      unsubscribe?.();
    },
  };
  return { state, system };
}
