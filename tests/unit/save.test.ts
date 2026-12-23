import { describe, expect, it } from 'vitest';
import { createSaveStore, EMPTY_SAVE, sanitizeSave, SAVE_KEY } from '../../src/game/saveStore';

const memory = (initial: Record<string, string> = {}) => {
  const data = new Map(Object.entries(initial));
  const store = { getItem: (k: string) => data.get(k) ?? null, setItem: (k: string, v: string) => void data.set(k, v) };
  return { data, source: () => store };
};

describe('save store', () => {
  it('persists under its own key and survives a reload', () => {
    const { data, source } = memory();
    const s = createSaveStore(source);
    s.update({ checkpoint: 2, runTime: 90, totalKills: 7 });
    expect(data.has(SAVE_KEY)).toBe(true);
    expect(createSaveStore(source).data).toMatchObject({ checkpoint: 2, runTime: 90, totalKills: 7 });
    s.update({ bestTime: 300, completions: 1 });
    s.clearRun();
    expect(createSaveStore(source).data).toMatchObject({ checkpoint: -1, runTime: 0, bestTime: 300, completions: 1, totalKills: 7 });
  });
  it('clamps nonsense and reads versionless data', () => {
    expect(sanitizeSave({ checkpoint: 1e9, runTime: -5, bestTime: -1, totalKills: 'a', completions: 2.6 }))
      .toEqual({ version: 1, checkpoint: 99, runTime: 0, runKills: 0, bestTime: null, totalKills: 0, completions: 3 });
    expect(sanitizeSave({ checkpoint: 3 }).checkpoint).toBe(3);
    expect(sanitizeSave({ version: 7, checkpoint: 3 })).toEqual(EMPTY_SAVE);
  });
  it('survives corrupt data and blocked storage', () => {
    expect(createSaveStore(memory({ [SAVE_KEY]: '{oops' }).source).data).toEqual(EMPTY_SAVE);
    const s = createSaveStore(() => { throw new Error('blocked'); });
    s.update({ checkpoint: 1 });
    expect(s.data.checkpoint).toBe(1);
  });
});
