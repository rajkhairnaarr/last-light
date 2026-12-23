# F4: Free roam
Read F-common.md. Base: latest `source` (`git reset --hard source` first). Port 4196.
The user's wish: a mode with no objectives at all, just roam about and shoot here and there.

## What the player gets
- Title screen: a `Free roam` button right after `Play`. It starts at once, no question asked, even with a saved run.
- Opens like a new run: in flight high over the stern (`placeRun`).
- No waves, no wave line, no marker, no messages, no opening lines, no timer, no pickups, no boat escape, no win screen.
- A few robots wander: 4 at a time (one in five armoured), spread over foredeck, bridge, dock and shore, on patrol, not alerted. They ignore the player until the player fires or hits one. Then they fight back as usual, and about 12 s after the last shot by the player they lose interest and go back to wandering.
- The player takes no damage and cannot die. No hurt flash or damage direction either.
- A destroyed one is replaced after 4 to 8 s by another, out of the player's sight, never nearer than 15 m, in the emptiest area.
- Ammunition never runs out: the reserve stays full. Magazines still empty and reload.
- Pause: Resume, Settings, Quit to menu (`Quit to the menu?`, nothing about checkpoints). No Restart.
- The saved run, best time, kill total and completions are never read as progress or written. After roaming, `Continue` still works exactly as before.

## How
- `RunState.roam: boolean` and a `'roam'` stage; `placeRun(ctx, fromSave, roam = false)`; `beginRun(roam?)`. Put the director in a new `src/game/roam.ts` and reuse the hidden-spawn search in `waves.ts` instead of copying it (move it to a shared function if needed).
- Every other way into a run (Play, Continue, Restart, Play again, quit to menu, death) must set `roam` back to false.
- You own for this task: `src/game/**`, `src/ui/menus/*.ts`, `src/ui/hud/*.ts`, `src/player/createPlayer.ts` (damage only), `src/enemies/{senses,brain,createEnemies,agent}.ts` (truce only), `src/core/types.ts`, their tests, and a new `tools/visual/roam-e2e.mjs`.
- The normal game must not change: `tools/visual/playthrough.mjs --die --port 4196` must still pass.

## Proof
Unit tests: ignored until fired on; calms down again; no damage; reserve full; replacement; save untouched; flag cleared by every other start.
`roam-e2e.mjs` on the built game at 844x390 with touch: title picture (five buttons must fit), start, 60 s of game time flying, walking and shooting, robots fall and are replaced, no wave text or marker in the page, pause and quit, `Continue` still there when a save existed, no console errors. Save pictures in `shots/roam/`.
