import type { GameContext, System } from './types';

const STEP = 1 / 60;
const MAX_STEPS = 5;

export class Engine {
  private acc = 0;
  private last = 0;
  private raf = 0;
  /** Set by shot mode: nothing simulates, frames still render. */
  frozen = false;

  constructor(private readonly ctx: GameContext, private readonly systems: System[]) {}

  async init(): Promise<void> {
    for (const s of this.systems) await s.init?.();
    this.resize();
    window.addEventListener('resize', this.resize);
    window.visualViewport?.addEventListener('resize', this.resize);
  }

  start(): void {
    this.last = performance.now();
    this.raf = requestAnimationFrame(this.frame);
  }

  resize = (): void => {
    const w = Math.max(1, window.innerWidth);
    const h = Math.max(1, window.innerHeight);
    this.ctx.camera.aspect = w / h;
    this.ctx.camera.updateProjectionMatrix();
    for (const s of this.systems) s.resize?.(w, h);
    this.ctx.pipeline.resize(w, h, this.ctx.quality.pixelScale);
  };

  private frame = (now: number): void => {
    this.raf = requestAnimationFrame(this.frame);
    const raw = (now - this.last) / 1000;
    this.last = now;
    this.step(Math.min(Math.max(raw, 0), 0.1));
  };

  /** One frame. Also used by tests to advance deterministically. */
  step(dt: number): void {
    const { ctx, systems } = this;
    const simulate = !ctx.state.paused && !this.frozen;
    if (simulate) {
      this.acc += dt;
      let n = 0;
      while (this.acc >= STEP && n++ < MAX_STEPS) {
        for (const s of systems) s.fixedUpdate?.(STEP);
        this.acc -= STEP;
      }
      if (this.acc > STEP) this.acc = 0;
      ctx.time += dt;
    }
    for (const s of systems) if (simulate || s.runsWhenPaused) s.update?.(dt);
    if (!ctx.quality.skipRender) ctx.pipeline.render(simulate ? dt : 0);
  }

  dispose(): void {
    cancelAnimationFrame(this.raf);
    window.removeEventListener('resize', this.resize);
    window.visualViewport?.removeEventListener('resize', this.resize);
    for (const s of [...this.systems].reverse()) s.dispose?.();
  }
}
