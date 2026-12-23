import type { ButtonLayout, Settings, SettingsStore } from '../core/types';

export const DEFAULT_SETTINGS: Readonly<Settings> = {
  sensitivity: 1, aimSensitivity: 0.6, fov: 62, volume: 0.8, brightness: 1, quality: 'auto',
  buttonScale: 1, buttonOpacity: 0.55, buttonOffsets: {}, leftHanded: false,
  aimAssist: true, autoFire: false, gyro: false, vibration: true, showFps: false,
};
export const SETTINGS_KEY = 'last-light:settings:v1';

/** Allowed range of every number setting. The sliders use the same ones. */
export const LIMITS = {
  sensitivity: [0.2, 3],
  aimSensitivity: [0.1, 2],
  fov: [50, 80],
  volume: [0, 1],
  brightness: [0.7, 1.4],
  buttonScale: [0.7, 1.5],
  buttonOpacity: [0.2, 1],
} as const;

/** Everything the button editor can move. */
export const MOVABLE_IDS = ['fire', 'aim', 'reload', 'crouch', 'jump', 'swap', 'pause', 'stick'] as const;

const QUALITIES: readonly Settings['quality'][] = ['auto', 'low', 'medium', 'high'];
const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

function offsets(raw: unknown): Record<string, ButtonLayout> {
  const out: Record<string, ButtonLayout> = {};
  if (!isObject(raw)) return out;
  for (const id of MOVABLE_IDS) {
    const o = Object.prototype.hasOwnProperty.call(raw, id) ? raw[id] : undefined;
    if (!isObject(o)) continue;
    const { x, y } = o;
    if (typeof x !== 'number' || typeof y !== 'number' || !Number.isFinite(x) || !Number.isFinite(y)) continue;
    out[id] = { x: clamp(x, -1, 1), y: clamp(y, -1, 1) };
  }
  return out;
}

/** One value made safe, or `fallback` when it cannot be. */
export function sanitizeValue<K extends keyof Settings>(key: K, raw: unknown, fallback: Settings[K]): Settings[K] {
  if (key === 'buttonOffsets') return offsets(raw) as Settings[K];
  if (key === 'quality') return (QUALITIES.includes(raw as Settings['quality']) ? raw : fallback) as Settings[K];
  const limit = (LIMITS as Partial<Record<keyof Settings, readonly [number, number]>>)[key];
  if (limit) {
    return (typeof raw === 'number' && Number.isFinite(raw) ? clamp(raw, limit[0], limit[1]) : fallback) as Settings[K];
  }
  return (typeof raw === 'boolean' ? raw : fallback) as Settings[K];
}

/** Anything read from storage, turned into a complete and legal Settings. Unknown keys are dropped. */
export function sanitizeSettings(raw: unknown): Settings {
  const out = { ...DEFAULT_SETTINGS, buttonOffsets: {} } as Settings;
  if (!isObject(raw)) return out;
  for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof Settings)[]) {
    if (Object.prototype.hasOwnProperty.call(raw, key)) {
      (out as unknown as Record<string, unknown>)[key] = sanitizeValue(key, raw[key], out[key]);
    }
  }
  return out;
}

export type StorageSource = () => Pick<Storage, 'getItem' | 'setItem'> | null | undefined;
/** Reaching for localStorage can itself throw in a sandboxed iframe. */
const browserStorage: StorageSource = () => globalThis.localStorage;

export function createSettingsStore(storage: StorageSource = browserStorage): SettingsStore {
  let values: Settings = sanitizeSettings(null);
  try {
    const raw = storage()?.getItem(SETTINGS_KEY);
    if (raw) values = sanitizeSettings(JSON.parse(raw));
  } catch { /* blocked or corrupt: play on with defaults */ }
  const listeners = new Set<(key: keyof Settings) => void>();
  const save = () => {
    try { storage()?.setItem(SETTINGS_KEY, JSON.stringify(values)); } catch { /* blocked or full */ }
  };
  const notify = (key: keyof Settings) => { for (const fn of listeners) fn(key); };
  return {
    get values() { return values; },
    set(key, value) {
      const safe = sanitizeValue(key, value, values[key]);
      if (values[key] === safe) return;
      values = { ...values, [key]: safe };
      save();
      notify(key);
    },
    reset() {
      values = { ...DEFAULT_SETTINGS, buttonOffsets: {} };
      save();
      for (const key of Object.keys(values) as (keyof Settings)[]) notify(key);
    },
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}
