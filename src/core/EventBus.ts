import type { EventBus, GameEvents } from './types';

export function createEventBus(): EventBus {
  const map = new Map<string, Set<(e: never) => void>>();
  return {
    on(type, fn) {
      let set = map.get(type);
      if (!set) map.set(type, (set = new Set()));
      set.add(fn as (e: never) => void);
      return () => set.delete(fn as (e: never) => void);
    },
    emit<K extends keyof GameEvents>(type: K, e: GameEvents[K]) {
      const set = map.get(type);
      if (set) for (const fn of set) (fn as (e: GameEvents[K]) => void)(e);
    },
  };
}
