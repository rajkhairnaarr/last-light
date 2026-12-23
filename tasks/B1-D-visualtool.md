# B1-D Screenshot and visual test tool, debug panel — builder

**Goal.** One command photographs all 8 hero views and measures them against the visual rules, so every visual task is judged the same way. Plus the live look panel the client uses to grade.

**You own:** `tools/visual/{shots,smoke,analyse,sheet,server}*.mjs`, `src/debug/**`, `tests/unit/{analyse,debug}*.test.ts`.
**Do not touch:** anything else. Keep `createDebugPanel(ctx)`.

**Build**
1. `npm run shots -- [--out shots/<label>] [--views a,b] [--port 4104] [--q high] [--dpr 2] [--compare shots/<old>] [--no-build]`: builds, serves `dist` on a free port, opens 844x390 touch-emulated pages with `?shot=<id>&q=high`, waits for `__game.ready` and two rendered frames, saves PNGs. One browser, `setView` between views, deterministic (two runs must match apart from grain). View ids come from `__game.ctx.level.heroViews`, never hard-coded. Console errors or page errors make it exit non-zero.
2. Analysis per view (sharp, plain JS), into `report.json`:
   - 160px version; greyscale version.
   - Loud pixels: share that is orange-red and saturated (define it in OKLCH or HSV, documented), the share of all strongly saturated pixels of any hue, and the centroid of the loud ones; flags outside 10-15%.
   - Darkest areas: share at or under pure-black threshold; local contrast within the darkest 20% of the frame; flags crushed.
   - Depth: mean luminance of the lower-foreground, midground and background bands, and separation between them.
   - Key direction: difference of warm luminance between left and right halves, and gradient direction.
   - Edges at 160px as a clutter measure.
   Analyse the canvas WITHOUT the HUD, and also save a version WITH it. Metrics are hints for a human eye, so print them as such, without an overall "pass".
   - Draw calls and triangles per view from `__game.stats()`, flagged over 150 and 300k.
3. Contact sheets (PNG): (a) 8 views in a 2-column grid with title and subject, (b) the 160px row, (c) greyscale, (d) each view next to `reference/scene.png` and the four grades, (e) old/new pairs with `--compare`. Dark ground, small readable labels, good typography: the client sees (a).
4. `npm run e2e` (`smoke.mjs`): starts the game, plays 20 s of scripted touches through CDP, resizes, goes portrait and back, asserts no errors, no NaN in player position, JS heap and `renderer.info` textures/geometries stable. Also `?room=test`. It must pass on today's stub controls and stay valid once real ones are merged.
5. Debug panel (G key or three-finger tap, both arriving as `ctx.input.consume('debug')`; also listen to the G key directly, since the input system may be unmerged, without toggling twice): sliders for exposure, contrast, saturation, haze, grain, halation, vignette, sun azimuth and elevation; colour pickers for shadow tint, highlight tint and haze colour; live numeric values, reset per row and all, **Copy values** (JSON; falls back to a selectable text box when the clipboard is blocked), paste values back. Compact, on one side, leaving most of the frame visible; draggable to the other side; scrolls by touch even though the page blocks touch scroll; stops its pointer events reaching the game. Works while paused. Hidden in `?shot`. No library.

**Interfaces:** `window.__game` in `src/core/testApi.ts`, LookParams and `DEFAULT_LOOK` in `src/core/look.ts`.

**Test**
- Unit: analysis on synthetic images with known answers (20% orange, pure black, left-lit gradient).
- Run shots twice on the stub level and show determinism. Open the contact sheets with the Read tool and fix the layout until it is good.
- Port **4104** only. `npm run build`, `npm test`.
