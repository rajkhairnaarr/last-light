# ARCHITECTURE

Working title: LAST LIGHT. Three.js r188 (WebGL2 `WebGLRenderer`), TypeScript strict, Vite. No UI framework: HUD and menus are plain DOM above the canvas so they stay sharp while render resolution scales.

## World frame (metres, Y up, sea level y = 0)
- Canyon axis is Z. **-Z is the open sea mouth**, +Z the closed end.
- Ship: moored along Z, centre x = 0, x -6.5..6.5, z -38..34, **bow at -Z**. Main deck y = 3.2. Superstructure roughly z -2..12. Aft work deck z 12..34.
- Gangway off the starboard side near x 6.5, z 8, to the dock.
- Dock outpost: x 16..34, z -4..20, deck y about 1.6.
- Rocky shoreline: x 14..38, z -50..-4, y 0.5..3. Extraction boat near (13.6, -58.5), boarding point (18.9, -55.6).
- West cliff face near x = -28, east cliff near x = 42, 90-130 m high, canyon mouth around z = -260.
- Direction TO the sun starts at azimuth 35 deg west of -Z, elevation 9 deg (`DEFAULT_LOOK`, the only place it is set). It comes through the mouth and a break in the west cliff. One sun direction everywhere: `ctx.look.sunAzimuth/sunElevation`, helper `sunDirection()`.
These are starting numbers. visual-artist may shift them for composition, inside the same topology.

## Frame loop (`src/core/Engine.ts`)
Fixed step 60 Hz (max 5 steps per frame), then `update(dt)`, then `render()`. Systems run in the order of `src/game/compose.ts`. A system is `{ name, init?, fixedUpdate?, update?, resize?, dispose? }`. While `ctx.state.paused`, only systems with `runsWhenPaused` update.

## Shared context
Everything a system may use is on `GameContext` in `src/core/types.ts`. Systems never import each other's internals: they talk through `ctx` interfaces and `ctx.events`.

- `ctx.input` (InputState): written by the input system, read by anyone. Edge-triggered actions are read with `consume(action)`.
- `ctx.collision` (CollisionWorld): capsule moves, raycasts, line of sight. Built from `LevelData.colliders`.
- `ctx.level` (LevelData): colliders with surface tags, spawns, cover points, patrol routes, hero views.
- `ctx.look` (LookParams): live grade values. Render reads them every frame; the debug panel writes them.
- `ctx.quality` (QualityState): tier and current render scale. Render reads it.
- `ctx.assets` (AssetStore): the only way to load files.
- `ctx.settings` (SettingsStore): persisted settings with change notification.

Colliders are separate, simple geometry, never the render meshes. `Collider.mesh` geometry is world space; the surface tag drives impacts and footsteps.

- `ctx.targets` (TargetProvider[]): everything that can be shot. Enemies add themselves, so does the test room.
- `ctx.weapons`, `ctx.enemies`, `ctx.save`: small APIs, see types.ts. The player is hurt only through `ctx.player.hurt()`.
- Phases: `menu` (the menu owns the camera), `playing`, `dead`. Update order: input, menus, aim-assist, player, weapons, enemies, level.

## Rendering
`ctx.pipeline.render()` owns the final image: scene to one HDR target, small bloom/halation chain, one combined composite pass (tone map, grade, halation, grain, vignette). Tone mapping happens only there; `renderer.toneMapping = NoToneMapping`. The canvas uses CSS size, and only the backing resolution scales. Fog is analytic (distance plus height) through a shared shader chunk plus a few drifting mist cards.

Atmosphere: three's fog chunks are replaced in `src/render/atmosphere.ts`. Built-in materials get the haze if `fog` stays on. A material with its own `onBeforeCompile` must call `bindAtmosphere(shader)`. Moving a static shadow caster needs `refreshShadows()` from `src/render/lightRig.ts`. Do not share one material between normal and instanced meshes: three then looks the shader up again every frame.

## URL parameters
- `?room=test` or `#test` test room instead of the level (the phone link passes only the hash)
- `?menu=0` skip the title menu (tests)
- `?shot=spawn` freeze time and simulation, place the camera at that hero view, hide menus, keep touch controls visible
- `?touch=1` force touch controls, `?q=low|medium|high` force a tier (disables auto scaling)
- `window.__game` (see `src/core/testApi.ts`) is the contract for Playwright: `ready`, `ctx`, `setView(id)`, `stats()`

## Rules
- Pointer events only, tracked by `pointerId`. Never assume one pointer.
- No allocation in per-frame paths. Reuse vectors.
- Paths relative (`base: './'`): the build is hosted in a sandboxed iframe for the phone link, where service workers, localStorage, vibration, gyro, fullscreen and pointer lock may throw or be missing. Guard every one of them.
- Every file downloaded goes through tools/assets, with a line in CREDITS.md.

## Ownership
`src/core/**`, `src/main.ts`, `src/game/compose.ts`, `index.html`, `package.json`, configs, and all top-level .md except CREDITS.md: lead only. Everything else: see the task file.

## Worktrees
Agents work in `.claude/worktrees/<name>`. Node finds `/home/user/node_modules` by walking up, so do **not** run npm install. Need a package? Ask in the report. Run a dev server on your task's port only and stop it when finished.
