import type { GameContext } from '../../core/types';

export type RunContext = Pick<GameContext, 'level' | 'player' | 'weapons' | 'enemies' | 'input' | 'save' | 'beginRun'>;

/** Puts the player back at the start, or at the saved checkpoint, with everything fresh. `roam`: free roam. */
export function placeRun(ctx: RunContext, fromSave: boolean, roam = false): void {
  const { checkpoints, playerSpawn } = ctx.level;
  const reached = fromSave ? ctx.save.data.checkpoint : -1;
  const at = reached >= 0 ? checkpoints[Math.min(reached, checkpoints.length - 1)] ?? playerSpawn : playerSpawn;
  ctx.input.reset();
  ctx.enemies.clear();
  ctx.weapons.reset();
  ctx.level.boat?.move(null);
  ctx.player.revive();
  ctx.beginRun?.(roam);
  // A fresh run opens in flight, high over the stern with the whole canyon and the sunset ahead.
  if (at === playerSpawn && ctx.player.soar) {
    ctx.player.teleport(at.position.clone().set(7, 27, 50), 0.2, -0.13);
    ctx.player.soar();
  } else ctx.player.teleport(at.position, at.yaw);
}

export const hasSavedRun = (ctx: Pick<GameContext, 'save'>) => ctx.save.data.checkpoint >= 0;
