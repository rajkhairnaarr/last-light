# Batch 2, rules for every task

- `git merge main` in your worktree first (if you are behind). Read BRIEF.md **including AMENDMENT 1 and 1b at the end**, ARCHITECTURE.md, then your task.
- Interfaces are fixed in `src/core/types.ts`; stubs are already wired in `src/game/compose.ts`. Fill your stub, keep its signature. Three others work at the same time: touch only files you own. If you need a change in a shared file, work around it and ask for it in the report.
- Update order: input, menus, aim-assist, player, weapons, enemies, level. Simulate only while `ctx.state.phase === 'playing'`; `fixedUpdate` and `update` do not run while paused unless `runsWhenPaused`.
- Clear state when phase leaves `playing`, on pause, blur and rotation: nothing keeps firing, no sound or timer survives.
- No allocation per frame or per shot (pools, reused vectors). No new textures, .glb or audio files in this batch except by the visual artist: the phone link serves only .webp, .js, .json, .wasm.
- Built-in materials keep `fog` on. Do not share one material between plain and instanced meshes. Keep draw calls low: whole game under 90, 280k triangles.
- URLs: `?menu=0` skips the menu, `?room=test&q=low` is the fast test room (never shows the menu), `window.__game` drives everything; advance time with `engine.step(1/60)`.
- No GPU here: rendering is slow, fps means nothing. Use `q=low` and small viewports for logic tests. At most one browser per agent, your own port only. Split long checks, aim for a minute each. Close servers.
- `npm run build` and `npm test` clean before the report. Commit on your branch, never push, no npm install.
