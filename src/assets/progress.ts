/** Byte-weighted progress over parallel downloads. The reported fraction never goes backwards. */
export function createProgress(sizes: readonly number[], report: (fraction: number) => void) {
  const total = sizes.reduce((a, b) => a + b, 0);
  const received = sizes.map(() => 0);
  let shown = 0;
  const emit = () => {
    const sum = received.reduce((a, b) => a + b, 0);
    const next = total > 0 ? Math.min(1, sum / total) : 1;
    if (next > shown) { shown = next; report(shown); }
  };
  return {
    /** Bytes held so far for file `i`. A retry may lower this: the shown value holds. */
    set(i: number, bytes: number) {
      received[i] = Math.max(0, Math.min(bytes, sizes[i]!));
      emit();
    },
    done(i: number) { this.set(i, sizes[i]!); },
    finish() { if (shown < 1) { shown = 1; report(1); } },
    get fraction() { return shown; },
  };
}
