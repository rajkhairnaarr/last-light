import type { EventBus, GameState } from './types';

export function createGameState(events: EventBus): GameState {
  const emit = () => events.emit('state', { phase: state.phase, paused: state.paused });
  const state: GameState = {
    phase: 'loading',
    paused: false,
    setPhase(phase) {
      if (state.phase === phase) return;
      state.phase = phase;
      emit();
    },
    setPaused(paused) {
      if (state.paused === paused) return;
      state.paused = paused;
      emit();
    },
  };
  return state;
}
