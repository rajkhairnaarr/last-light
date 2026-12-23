import './perfOverlay.css';
import type { GameContext, System } from '../core/types';
import { createFrameStats } from '../quality/frameStats';

export function createPerfOverlay(ctx: GameContext): System {
  if (ctx.params.shot !== null) return { name: 'perf-overlay' };
  const stats = createFrameStats();
  let el: HTMLElement | undefined;
  let unsubscribe: (() => void) | undefined;
  let last = 0;
  let since = 0;
  const show = () => { if (el) el.hidden = !ctx.settings.values.showFps; };

  function write(): void {
    const s = stats.read();
    const { calls, triangles } = ctx.renderer.info.render;
    const q = ctx.quality;
    el!.textContent = `${s.fps.toFixed(0)} fps · 1% ${s.low.toFixed(0)} · ${s.ms.toFixed(1)} ms${q.displayHz < 50 ? ` (display limit ${q.displayHz})` : ''} · `
      + `${q.pixelScale.toFixed(2)}x ${q.tier} · ${calls} dc · ${(triangles / 1000).toFixed(0)}k tri`;
  }

  return {
    name: 'perf-overlay',
    runsWhenPaused: true,
    init() {
      el = document.createElement('div');
      el.className = 'll-perf';
      ctx.ui.appendChild(el);
      unsubscribe = ctx.settings.onChange((key) => { if (key === 'showFps') show(); });
      show();
    },
    update() {
      const now = performance.now();
      const ms = last ? now - last : 0;
      last = now;
      // A gap this long is a tab switch, not a frame.
      if (!ms || ms > 1000) return;
      stats.push(ms);
      since += ms;
      if (since < 500 || el!.hidden) return;
      since = 0;
      // renderer.info was reset at the start of this frame: read it once the frame has rendered.
      queueMicrotask(write);
    },
    dispose() {
      unsubscribe?.();
      el?.remove();
    },
  };
}
