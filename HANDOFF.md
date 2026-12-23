# Handover: Last Light

Read this, then BRIEF.md (with its amendments), then PLAN.md. State: branch `source` here (`gate2-trial` in the bundle), last game change 9ee147d. `main` is older and not merged.

## The request in hand (user's words)
> leave sound , complete the game , final textures robots , weapons

**None of it is written yet**; only the existing code was read. No sound at all. The user does not hand-code, plays on an iPhone (12 to 14 class), and is the only player. Usage is limited; they said "dont just keep polishing and wasting usage give me a link asap".

Earlier wishes that still hold:
- Mood: struggle, doomsday, a bit orange, last of humanity against soulless robots. Not "bright happy", but an early build was "too dark", so it must stay easy to see.
- Free flight with great views stays. It is the only approved wild idea.
- Do not copy characters, creatures, logos or text from `reference/`.
- If a download is blocked, name the file and where to put it. No silent swap for basic shapes.
- Frame rate counts only from the real phone. Say honestly what falls short.
- Full screen on the phone; tilting must not leave a black strip.

## Suggested build order
1. **Game loop.** Replace `src/enemies/tempDirector.ts` (created in `createEnemies.ts`, stepped in its `fixedUpdate`) with a wave director, e.g. in `src/game/`. Opening line, five rising waves of 60 to 90 s, a checkpoint save after each, health and ammo pickups, then the boat, win screen (time, kills, best), restart. Never more than 5 active enemies.
   - Hooks already in `src/core/types.ts`: phases `intro`, `extraction`, `won`; events `wave`, `pickup`; `SaveStore`; `LevelData.checkpoints/enemySpawns/patrolRoutes/pickupPoints/extraction`; `WeaponsApi.addAmmo`; `EnemiesApi.spawn/clear` (`spawn` returns -1 when full or while the walk graph is still building: ask again).
   - Dying and reviving is in `createPlayer.ts` (`respawnPoint`, `hurt`, `revive`). `hurt`, regeneration and the enemy update run only in phase `playing`: stay in it during combat, or extend them.
   - `src/ui/menus/run.ts` `placeRun` starts or resumes a run. Menus: `createMenus.ts`. HUD: `src/ui/hud/`, which has no wave or objective text.
   - `aft` has no enemy spawns; foredeck, bridge, dock and shore do.
   - The boat floats about 3 m off the boarding point (18.9, -55.6): it needs a way aboard.
   - Enemies ignore a player above `RULES.skyTruce` (21 m): make sure flying cannot skip or stall a wave.
   - The bridge roof is a safe spot where enemies cannot see the player; two known failing tests in `enemies.test.ts`.
2. **Robots.** `src/enemies/body.ts`: placeholder soldiers from six instanced meshes. Keep BodyPose in, BodyPoints out (hitboxes, muzzle and AI use them). Original design. Idea already told to the user: warm means human, cold means machine, so cold steel, no warm colour, and an eye readable on a 6 inch screen in rain. The present orange marks go. Hits use surface `flesh` in `src/weapons/view/effects.ts`, a dark red puff: make it sparks.
3. **Weapons.** `src/weapons/view/{parts,rifle,pistol,viewModel}.ts`: placeholders built in code. Aim for worn, human, warm details, better hands, wet metal. Keep the `WeaponModel` shape.
4. **Textures.** Zigzag, stretched rock on the cliffs: `createRockMaterial('cliff')` in `src/render/relief.ts` maps by wall UV (`vMetres`), while `arch` projects by world position. Decks (`createSolidMaterial`) should look wet and shiny in the rain. Some falls and gulls behind the player are still too orange.
5. All tests including `enemies.test.ts` and `player-bounds.test.ts`, then a scripted playthrough: start, five waves, boat, death, restart, with console errors captured.

## Technical notes
- The artifact host serves only .webp .js .json .wasm .png .css .html. No .glb, .ktx2 or audio; `tools/link-build.mjs` throws on models on purpose. Robots and weapons built in code avoid this.
- Any custom `onBeforeCompile` must call `bindAtmosphere(shader)`. `ATMO_GLSL` does not declare `uTime`. Shader errors appear only in the console, not as page errors.
- Call `refreshShadows()` after moving static shadow casters.
- Budget: about 280k triangles at most, including the shadow frame. Last phone reading, before the rain: 52 fps, 1% low 32, 19.2 ms, 1.60x high, 42 draw calls, 142k triangles. Nothing read since rain, rays and lens water; software frame time rose about 40%.
- Fresh machine: `npm ci`, then `node tools/assets/fetch.mjs` (source textures are not in git; `build:link` fails without them). Checked on a clean copy: the result matches the live game. View scripts are in `tools/handoff/` (`node rain.mjs <absolute dist-link dir>` writes a picture beside that folder; the import base `/home/user/` at the top may need changing). Look for "dist-link ready" in the build output before trusting pictures.
- At 9ee147d: type check clean, 346 tests pass without the two files named in step 5, which were not rerun. The menu, control, weapon and enemy browser runs in `tools/visual` were not rerun either.

## Getting a build online
- Web address: https://rajkhairnaarr.github.io/last-light/ from repo `rajkhairnaarr/last-light`, branch `main` (built game only; the repo is public).
- What the user said: at the start, "Do not push anywhere"; later, once that repo existed, "created it, put the game online". The user then approved ("put it on git") a snapshot of the source on branch `source` of that same public repo, for starting this new session. `main` stays built game only: the web address is served from it.
- The snapshot leaves out the pictures in `reference/` (other people's work, so not for a public repo) and the older commit history. Both are in the bundle file the user was given. `reference/README.md` describes each picture.
- Artifact: https://claude.ai/artifact/4dG45bo7yFtRAV22qZuqrx (slug `1d5b77ef-6f34-4fc3-b0b8-2537f26670f1`, version `1798037724-e3c3`).
- Steps used: `npx tsc --noEmit`, tests, `npm run build:link`. Replace the hashed js and css in the site repo's `assets/`, and `index.html` without its `claude:search` line, commit, push. Then put the same files on the artifact, removing the old hashed ones. Pages caches for about 10 minutes.
