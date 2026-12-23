import type { SaveData, SaveStore } from '../core/types';
import type { StorageSource } from './settingsStore';

export const EMPTY_SAVE: Readonly<SaveData> = {
  version: 1, checkpoint: -1, runTime: 0, runKills: 0, bestTime: null, totalKills: 0, completions: 0,
};
export const SAVE_KEY = 'last-light:save:v1';
/** Far above the five waves: only there to reject nonsense. */
const MAX_CHECKPOINT = 99;

const number = (v: unknown, fallback: number, lo: number, hi = Number.MAX_SAFE_INTEGER) =>
  typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, v)) : fallback;

/** Anything read from storage, or patched in, turned into a legal SaveData. */
export function sanitizeSave(raw: unknown): SaveData {
  if (typeof raw !== 'object' || raw === null || Array.isArray(raw)) return { ...EMPTY_SAVE };
  const r = raw as Record<string, unknown>;
  // A newer build's save means something else: leave it alone. No version is the earliest shape.
  if (typeof r.version === 'number' && r.version > EMPTY_SAVE.version) return { ...EMPTY_SAVE };
  return {
    version: 1,
    checkpoint: Math.round(number(r.checkpoint, -1, -1, MAX_CHECKPOINT)),
    runTime: number(r.runTime, 0, 0),
    runKills: Math.round(number(r.runKills, 0, 0)),
    bestTime: typeof r.bestTime === 'number' && Number.isFinite(r.bestTime) && r.bestTime > 0 ? r.bestTime : null,
    totalKills: Math.round(number(r.totalKills, 0, 0)),
    completions: Math.round(number(r.completions, 0, 0)),
  };
}

export function createSaveStore(storage: StorageSource = () => globalThis.localStorage): SaveStore {
  let data: SaveData = { ...EMPTY_SAVE };
  try {
    const raw = storage()?.getItem(SAVE_KEY);
    if (raw) data = sanitizeSave(JSON.parse(raw));
  } catch { /* blocked or corrupt: start empty */ }
  const commit = (next: SaveData) => {
    data = next;
    try { storage()?.setItem(SAVE_KEY, JSON.stringify(data)); } catch { /* keeps working in memory */ }
  };
  return {
    get data() { return data; },
    update(patch) { commit(sanitizeSave({ ...data, ...patch, version: 1 })); },
    clearRun() { commit({ ...data, checkpoint: -1, runTime: 0, runKills: 0 }); },
  };
}
