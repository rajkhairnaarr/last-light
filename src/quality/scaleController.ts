/**
 * Decides the render scale from frame times. `factor` is a fraction of the tier's maximum scale.
 * Time is counted from the samples themselves, so it is deterministic in tests.
 *
 * Vsync hides headroom and a capped display (30 Hz in iOS Low Power Mode) looks like a slow GPU,
 * so going down is a probe: if a few steps do not shorten frames, the steps are undone and the
 * observed frame time is accepted as the display's (or CPU's) limit. The load may change under an
 * accepted limit without changing the frame time, so it is probed again with a growing back-off.
 * On a truly capped display a re-test gains nothing, so it is kept to one step for one window.
 */
export type Verdict = 'none' | 'changed' | 'drop-tier';

const WINDOW_MS = 1000;
const MIN_SAMPLES = 8;
const SETTLE_MS = 400;
const HITCH_MS = 250;
/** This many long frames in a row are not a hitch: the device really is that slow. */
const HITCH_RUN = 3;
/** A very slow device closes a window after this long, with fewer samples. */
const SLOW_WINDOW_MS = 2000;
const REPROBE_MS = 20_000;
const REPROBE_MAX_MS = 120_000;
/** p90 above this misses 60 fps (with margin for timer noise). */
const BUDGET_MS = 20;
/** A limit above this is below 28 fps: worth a lower tier even if resolution does not help. */
const BAD_CAP_MS = 36;
const DOWN = 0.85;
/** Re-test step. Halves the pixels: enough to show a 33 ms GPU load fitting in 16.7 ms. */
const QUICK_DOWN = 0.7;
const UP = 1.08;
const UP_WAIT_MS = 5000;
const UP_WAIT_MAX_MS = 120_000;
const DROP_TIER_MS = 5000;

export class ScaleController {
  factor = 1;
  /** Accepted frame time when resolution does not help; 0 = none. */
  cap = 0;
  /** Time the display itself allows per frame. Set by the display probe. */
  private displayMs = 1000 / 60;
  private minFactor: number;
  private samples: number[] = [];
  private elapsed = 0;
  private settle = SETTLE_MS;
  private good = 0;
  private stuck = 0;
  private upWait = UP_WAIT_MS;
  /** Factor before the latest step up, while that step is still on trial. */
  private trial = 0;
  private trialWindows = 0;
  private longRun = 0;
  private capAge = 0;
  private reprobeWait = REPROBE_MS;
  private probe: { start: number; mean: number; factor: number; p90: number; fails: number; quick: boolean } | null = null;

  constructor(minFactor = 0.5) { this.minFactor = Math.min(1, minFactor); }

  setMinFactor(min: number): void {
    this.minFactor = Math.min(1, min);
    this.factor = Math.max(this.factor, this.minFactor);
  }

  /** Budgets follow the display. What was learned under another limit is void. */
  setDisplay(ms: number): void {
    this.displayMs = ms;
    this.cap = this.good = this.stuck = this.trial = 0;
    this.probe = null;
    this.interrupt();
  }
  private get budget(): number { return Math.max(BUDGET_MS, this.displayMs * 1.2); }
  private get badCap(): number { return Math.max(BAD_CAP_MS, this.displayMs * 1.2); }

  /** Start over, for a new tier, at `factor` of its maximum. */
  reset(minFactor = this.minFactor, factor = 1): void {
    this.minFactor = Math.min(1, minFactor);
    this.factor = Math.min(1, Math.max(this.minFactor, factor));
    this.cap = 0;
    this.good = this.stuck = this.trial = this.longRun = this.capAge = 0;
    this.upWait = UP_WAIT_MS;
    this.reprobeWait = REPROBE_MS;
    this.probe = null;
    this.interrupt();
  }

  /** Forget the current window (tab switch, pause, resize). */
  interrupt(): void {
    this.samples.length = 0;
    this.elapsed = 0;
    this.settle = SETTLE_MS;
  }

  push(frameMs: number): Verdict {
    if (!(frameMs > 0)) return 'none';
    if (frameMs <= HITCH_MS) this.longRun = 0;
    else if (++this.longRun < HITCH_RUN) { this.interrupt(); return 'none'; }
    if (this.settle > 0) { this.settle -= frameMs; return 'none'; }
    this.samples.push(frameMs);
    this.elapsed += frameMs;
    const enough = this.samples.length >= MIN_SAMPLES || (this.elapsed >= SLOW_WINDOW_MS && this.samples.length >= HITCH_RUN);
    if (this.elapsed < WINDOW_MS || !enough) return 'none';

    const sorted = this.samples.sort((a, b) => a - b);
    const p90 = sorted[Math.floor((sorted.length - 1) * 0.9)]!;
    const mean = this.elapsed / sorted.length;
    const span = this.elapsed;
    this.samples.length = 0;
    this.elapsed = 0;

    const before = this.factor;
    const verdict = this.judge(p90, mean, span);
    if (verdict !== 'none') return verdict;
    if (this.factor === before) return 'none';
    this.settle = SETTLE_MS;
    return 'changed';
  }

  private judge(p90: number, mean: number, span: number): Verdict {
    if (this.cap && p90 < this.cap * 0.8) { this.cap = 0; this.reprobeWait = REPROBE_MS; }
    const over = p90 > (this.cap ? this.cap * 1.15 : this.budget);
    const atFloor = this.factor <= this.minFactor + 1e-6;

    if (this.probe) {
      const probe = this.probe;
      if (mean < probe.mean * 0.92) {
        probe.mean = mean; probe.factor = this.factor; probe.p90 = p90; probe.fails = 0; probe.quick = false;
      } else probe.fails++;
      if (!over) this.probe = null;
      else if (atFloor && probe.factor < probe.start) {
        // Resolution does help, it just is not enough: stay at the floor and let the tier drop.
        this.probe = null;
      } else if (probe.fails >= (probe.quick ? 1 : 3) || (atFloor && probe.fails > 0)) {
        this.factor = probe.factor;
        this.cap = probe.p90;
        this.capAge = 0;
        this.probe = null;
      } else if (!atFloor) this.step(DOWN);
      return 'none';
    }

    if (this.cap && !over && !atFloor && p90 > this.budget) {
      this.capAge += span;
      if (this.capAge >= this.reprobeWait) {
        this.reprobeWait = Math.min(this.reprobeWait * 2, REPROBE_MAX_MS);
        this.cap = 0;
        this.trial = 0;
        this.startProbe(mean, p90, true);
        return 'none';
      }
    }

    // Nothing to step down to and only mildly slow: a capped display, not a reason to drop tier.
    if (over && this.minFactor >= 0.999 && p90 <= this.badCap) { this.cap = p90; return 'none'; }

    this.stuck = (over && atFloor) || this.cap > this.badCap ? this.stuck + span : 0;
    if (this.stuck >= DROP_TIER_MS) { this.stuck = 0; return 'drop-tier'; }

    if (over) {
      this.good = 0;
      if (this.trial) {
        // The step up did not hold. Go back and wait twice as long before trying again.
        this.factor = this.trial;
        this.trial = 0;
        this.upWait = Math.min(this.upWait * 2, UP_WAIT_MAX_MS);
      } else if (!atFloor) this.startProbe(mean, p90);
      return 'none';
    }

    if (this.trial && ++this.trialWindows >= 3) this.trial = 0;
    this.good += span;
    if (this.good >= this.upWait && this.factor < 1 && this.cap <= this.badCap) {
      this.trial = this.factor;
      this.trialWindows = 0;
      this.good = 0;
      this.step(UP);
    }
    return 'none';
  }

  private startProbe(mean: number, p90: number, quick = false): void {
    this.probe = { start: this.factor, mean, factor: this.factor, p90, fails: 0, quick };
    this.step(quick ? QUICK_DOWN : DOWN);
  }

  private step(by: number): void {
    this.factor = Math.min(1, Math.max(this.minFactor, this.factor * by));
  }
}
