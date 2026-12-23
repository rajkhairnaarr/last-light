/**
 * Tells a slow phone from a capped display. iOS holds pages at 30 Hz in Low Power Mode, when hot,
 * and in an embedded page before the first touch; from frame times alone that looks like a slow GPU.
 * So when frames run long, a handful of frames are not drawn (the last image stays up). If they
 * still arrive 33 ms apart with nothing to draw, the display is the limit, not the picture.
 */
const SLOW_MS = 21;
/** This much slow running time before asking. Shorter than the first window of the scale controller. */
const PATIENCE_MS = 700;
const FRAMES = 7;
/** The GPU may still be finishing earlier frames. */
const IGNORE = 3;
const FIRST_WAIT_MS = 20_000;

export class DisplayProbe {
  /** Time between frames the display allows. 16.7 also stands for anything faster. */
  displayMs = 1000 / 60;
  /** While true, the frame must not be drawn. */
  active = false;
  private slow = 0;
  private wait = 0;
  private nextWait = FIRST_WAIT_MS;
  private seen = 0;
  private fast = 0;
  private readonly times = new Float32Array(FRAMES - IGNORE);

  get capped(): boolean { return this.displayMs > SLOW_MS; }

  /** Returns true when an answer has just arrived. */
  push(ms: number): boolean {
    if (this.active) {
      if (this.seen >= IGNORE) this.times[this.seen - IGNORE] = ms;
      if (++this.seen < FRAMES) return false;
      this.active = false;
      this.times.sort();
      const middle = this.times[this.times.length >> 1]!;
      this.displayMs = middle > SLOW_MS && middle < 60 ? middle : 1000 / 60;
      this.wait = this.nextWait;
      this.nextWait *= 2;
      this.slow = 0;
      return true;
    }
    this.wait -= ms;
    if (this.capped) {
      // Frames faster than the cap: it has been lifted.
      this.fast = ms < this.displayMs * 0.75 ? this.fast + 1 : 0;
      if (this.fast < 6) return false;
      this.displayMs = 1000 / 60;
      this.fast = this.slow = 0;
      this.wait = 0;
      this.nextWait = FIRST_WAIT_MS;
      return true;
    }
    this.slow = Math.max(0, this.slow + (ms > SLOW_MS ? Math.min(ms, 100) : -ms));
    if (this.slow >= PATIENCE_MS && this.wait <= 0) { this.active = true; this.seen = 0; }
    return false;
  }

  interrupt(): void { this.active = false; this.slow = this.fast = 0; }
}
