# Handover: Last Light

Read this, then BRIEF.md (with its amendments), then PLAN.md. The source is on branch `source`; branch `main` holds only the built game.

## State
The game is complete from start to finish, without sound (the user's choice). Menu, five waves with checkpoints and pickups, boat escape, closing scene, win screen, death, restart.

- **Loop**: `src/game/` (`waveData.ts` numbers, `waves.ts` director, `pickups.ts`, `runSystem.ts` boarding, closing scene, records). If the last two robots hide for 25 s, `hunt()` sends them to the player.
- **Free roam**: `src/game/roam.ts`, flag `ctx.run.roam`. No objectives, damage or saving; robots ignore the player until fired on. Check: `node tools/visual/roam-e2e.mjs`.
- **Temple in the sky**: `src/level/temple.ts` (place it with `TEMPLE`; its sun ring frames the real sun, so keep `yaw` near the sun azimuth), flames in `src/render/fire.ts`. The ring is the **quantum furnace** (`src/render/furnace.ts`): wakes when the player is near, and flying through it calls `player.fling`. No robots or pickups up there. Check: `node tools/visual/temple-e2e.mjs`, pictures: `node tools/visual/look.mjs temple`.
- **Robots**: `src/enemies/machine.ts` the model (one instanced shape, 13 bones), `body.ts` one draw for all of them posed by a bone texture, `brain.ts` behaviour (armoured ones walk and never hide), `rescue.ts` moves a stuck one, only while unseen.
- **Sword**: the weapon. `src/weapons/createSword.ts` (target choice, charge, cut; numbers in `SWORD`), `player.charge` in `createPlayer.ts`, look in `src/weapons/view/{sword,swordView}.ts`. Waves in `waveData.ts` are sized for it. The guns remain behind `?guns`.
- **Guns**: `src/weapons/view/{parts,rifle,pistol}.ts`, all built in code. Surfaces (steel, wood, cloth, skin, rain) are in `GUN_SURFACE`.
- **Rock and decks**: `src/render/relief.ts`. Rock is projected from the world's sides, never from UVs. Cliff shapes are in `src/level/canyon.ts`.
- **Story**: BRIEF.md, amendment 6. Lines in `src/game/waveData.ts`.
- **The fallen god**: sculpted by `tools/assets/giant.py` into `src/level/giantData.ts`, placed in `src/level/giant.ts`. The head and skin are made by `tools/assets/giant.py` with `godhead.py` and `skin.py`; the baked picture is `src/level/giant-skin.webp`.
- **Hands**: real models in `tools/assets/hand/` (MIT), posed by `tools/assets/hands.py`. `giant.py` turns the left one to stone, `grip.py` closes the right one round the sword. The arm is aimed at the shoulder every frame in `swordView.ts`.
- **The end of the world**: `src/render/apocalypse.ts`: burning city, smoke, lightning, and the shaft of gold on the open hand.
- **Trailer**: `node tools/visual/trailer.mjs` films the built game with a film camera (shutter blur, depth of field, grain, 24 fps, 2.39:1). Shots, with every option explained at the top: `tools/visual/film/shots.mjs`. `--stills --only a,b` for a quick look, `--used --render 1280` for the real thing (only the frames the cut shows; run shots in parallel on different `--port`), `--cut` joins them by `trailer-cut.json`, whose `cues` drive the sound of `trailer-score.py`. The flying sword without a hand is `src/weapons/view/loneSword.ts`, loaded only for this. No person is shown: the owner turned the figure down.
- **Letters**: Cinzel, embedded in `src/ui/fonts/` (the artifact host serves no font files); `subset.py` there remakes the subsets.
- `weapons-e2e.mjs` has one old failure (glide speed reads 0.22, it expects -2.5), there since before the giant.

## What the user wants kept
- Mood: divine and awe-inspiring, dark blue storm with gold, last of humanity against soulless robots. No brown, no clutter. Warm light means people, cold light means machines. It must stay easy to see on a phone.
- Rain, and free flight with great views.
- Do not copy characters, creatures, logos or text from `reference/`.
- If a download is blocked, name the file. No silent swap for basic shapes.
- Frame rate counts only from the real phone. Say honestly what falls short.
- Usage is limited: no endless polishing.

## Known gaps
- Phone reading with quality picked High, after robots, guns and wet decks: 59 fps, 1% low 29, but only 1.08x sharp ("looks blurry"). Now a tier gives way before the picture goes soft, iPhones start at Medium, and the speed and lens blur are weaker. Not read again since.
- The tip of the west headland still shows wavy bands when seen from out over the water.
- No sound at all.

## Checking it
- `npx tsc --noEmit`, `npx vitest run`, `npm run build:link`.
- `node tools/visual/playthrough.mjs [--die] [--pictures] [--skill low] [--port 4191]`: a bot plays the built game from start to Play again.
- `node tools/visual/look.mjs sword|robots|guns|deck|rock|leave`: pictures for judging the art, in `shots/look/`.

## Technical notes
- The artifact host serves only .webp .js .json .wasm .png .css .html. No .glb, .ktx2 or audio; `tools/link-build.mjs` throws on models on purpose. Robots and weapons built in code avoid this.
- Any custom `onBeforeCompile` must call `bindAtmosphere(shader)`. `ATMO_GLSL` does not declare `uTime`. Shader errors appear only in the console, not as page errors.
- Call `refreshShadows()` after moving static shadow casters.
- Budget: about 280k triangles at most, including the shadow frame. Last phone reading, before the rain: 52 fps, 1% low 32, 19.2 ms, 1.60x high, 42 draw calls, 142k triangles. Nothing read since rain, rays and lens water; software frame time rose about 40%.
- Fresh machine: `npm ci`, then `node tools/assets/fetch.mjs` (source textures are not in git; `build:link` fails without them). Checked on a clean copy: the result matches the live game. View scripts are in `tools/handoff/` (`node rain.mjs <absolute dist-link dir>` writes a picture beside that folder; the import base `/home/user/` at the top may need changing). Look for "dist-link ready" in the build output before trusting pictures.

## Getting a build online
- Web address: https://rajkhairnaarr.github.io/last-light/ from repo `rajkhairnaarr/last-light`, branch `main` (built game only; the repo is public).
- The user approved keeping the source on branch `source` of that same public repo. `main` stays built game only: the web address is served from it.
- Branch `source` leaves out the pictures in `reference/` (other people's work, so not for a public repo) and the older commit history. Both are in the bundle file the user was given. `reference/README.md` describes each picture.
- Artifact: https://claude.ai/artifact/4dG45bo7yFtRAV22qZuqrx (slug `1d5b77ef-6f34-4fc3-b0b8-2537f26670f1`).
- `sh tools/publish-site.sh <checkout of main> "message"` does the site part. Steps: `npx tsc --noEmit`, tests, `npm run build:link`. Replace the hashed js and css in the site repo's `assets/`, and `index.html` without its `claude:search` line, commit, push. Then put the same files on the artifact, removing the old hashed ones. Pages caches for about 10 minutes.
