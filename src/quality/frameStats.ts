/** Ring of recent frame times. No allocation after construction. */
export function createFrameStats(size = 300) {
  const ring = new Float32Array(size);
  const scratch = new Float32Array(size);
  let at = 0;
  let filled = 0;
  const out = { fps: 0, low: 0, ms: 0 };
  return {
    push(ms: number) {
      ring[at] = ms;
      at = (at + 1) % size;
      if (filled < size) filled++;
    },
    clear() { at = filled = 0; },
    /** Average fps and ms, and the "1% low": the fps of the 99th percentile frame time. */
    read() {
      if (!filled) { out.fps = out.low = out.ms = 0; return out; }
      let sum = 0;
      for (let i = 0; i < size; i++) {
        const v = i < filled ? ring[i]! : 0;
        scratch[i] = v;
        sum += v;
      }
      scratch.sort();
      // Unused slots are zeros and sort first.
      const worst = scratch[size - filled + Math.ceil((filled - 1) * 0.99)]!;
      out.ms = sum / filled;
      out.fps = 1000 / out.ms;
      out.low = 1000 / worst;
      return out;
    },
  };
}
