# PLAN

Resume here: read BRIEF.md, ARCHITECTURE.md, then the first unfinished line below.

## Status
- [x] Batch 0: repo, brief, references, agents, interfaces, stubs, empty project runs
- [x] Batch 1
  - [x] B1-A blockout, light, haze, hero views (visual-artist)
  - [x] B1-B controls, movement, collision, test room (builder)
  - [x] B1-C assets, loading, quality, fps, PWA (builder)
  - [x] B1-D shots tool, smoke test, debug panel (builder)
  - [x] reviewer pass on each, merge, integration run
- [ ] GATE 1: contact sheet (shots/gate1/sheet-views.png) + phone link. client feedback: too dark, colours too much, wants delightful. NOT approved
  - [x] B1-R look revision (tasks/B1-R-delight.md): reviewer PASS, merged, look values tuned, foam and tank fixed by lead. Client OK at Gate 1 (phone fps not reported yet)
- [x] Batch 2: B2-A environment / B2-B weapons, aim assist, health / B2-C enemies / B2-D menus, settings, save. Briefs in tasks/B2-*.md
- [ ] GATE 2: contact sheet + phone link. STOP
- [x] Batch 3 (without audio, by the user's choice; no light bake): weapons, characters, VFX / HUD, opening, extraction shots / waves, checkpoints, pickups / audio. Then light bake
- [x] Batch 4: bugs, full playthrough by bot. Phone performance not read yet
- [ ] GATE 3: final build. STOP

## Decisions
- AMENDMENTS 1 and 1b in BRIEF.md: brighter, softer, beauty first, painterly cinematic realism, spectacle. Loud share is a ceiling.
- WebGL2 renderer. WebGPU is reconsidered only with real phone measurements.
- DOM HUD over a scaled canvas, so the HUD is always sharp.
- Phone link https://claude.ai/artifact/4dG45bo7yFtRAV22qZuqrx (slug 1d5b77ef-6f34-4fc3-b0b8-2537f26670f1): private claude.ai artifact of the built game (no push, no public host). It runs in a sandboxed frame: no gyro, vibration, Home Screen install or service worker there. Those need the README route (same Wi-Fi) or real hosting.
- Agents share the root node_modules from their worktrees.

## Known limits of this machine
- No GPU: Chromium renders in software. Images are correct, fps numbers are meaningless.
- Poly Haven, ambientCG, Quaternius and Kenney were allowed by the client at Gate 1.

## Task failures (2 strikes = lead takes over)
- B1-C strike 1: iPhone tier detection, service worker caching, scale controller stuck, tier drop pumping
- B1-C strike 2: periodic 4.3 s blur from cap re-probes. Lead took over, fixed in cecebf3, reviewer PASS, merged
- B1-B strike 1: grounding on slopes, low ceilings, sprint cancels aim and crouch, button overlap at large scale
- B1-A strike 1: mauve haze, backlight instead of raking key, 3 views without a clear subject, flat dark planes
- B1-D strike 1: panel swipe changes values, boot errors hang the tools, shadow metric fooled by grain
- B2-D strike 1: a moved button can end up inside the stick after a size change or a cancelled drag
- B2-B strike 1: empty gun never reloads while the stick is at the edge, 8 draw calls hidden by a wrong check

## Branches in flight
Batch 2: four agents in worktrees, ports 4101-4104

## Lead wiring to do after merge
- Gate 1 phone check: Low Power Mode shows a 1.4 s softer image about every 2 min; if noticeable, re-test only between waves
- Batch 2 weapon task: remove the TEMPORARY player.aim line in createPlayer.ts
- Level: keep at least 2.1 m clear height over stairs and ramps
- Batch 2 menu task: limit the button-size slider with layoutScale, large sizes are capped on small phones
- Batch 2 menu task: three-finger tap while paused resumes instead of opening the look panel
- Judge depth from the greyscale sheet: the depth-band flag cannot see an arch in front of haze
- shots takes about 2 min for 8 views, smoke-panel about 7 min: give agents long timeouts
- Batch 2 water: the loud metric under-counts single-pixel glitter
- Batch 2: test that KTX2 blob worker runs inside the claude.ai artifact frame
- Batch 3 extraction task: the boat floats about 3 m off the boarding point, needs a way aboard
- Batch 2 briefs: built-in materials get haze if fog stays on; custom onBeforeCompile must call bindAtmosphere(shader); refreshShadows() after moving static casters; hide 'standins' when real enemies exist; the 'water' collider is not ground

## Batch 2 visual list (from the B1-A review, in the order the client will notice)
1. Green lift in the composite: moved before the tints by the lead; needs a strength in LookParams, start 0.5, and real albedos to need less of it
2. Boat beacon up close is a flat pure red ball: smaller, hot orange core, capped glow
3. Sun dome has a round edge from the roof: cloud bars, uneven haze
4. Far ridge ends in a blunt vertical cut on the left (foredeck-fight, roof): taper it
5. dock-fight: third figure off the black crate, rim or bounce on the left container
6. foredeck-fight: far-left figure dissolves in the haze
7. shore-entrance: two enemies overlap beside the weapon button
8. Low tier: thin lines break into dashes, deck shadow edge shows steps
9. Loud share: spawn 2.6%, shore-fight 3.5%, dock-entrance 3.4%, extraction 4.3% against 10-15%
10. Cliffs look like stretched noise, boulders like clay, props are plain boxes

## Link build (found at Gate 1 revision)
- The link host serves web types only: .webp, .js, .json, .wasm yes (tested); .ktx2 and .glb no (415). Use `npm run build:link` -> dist-link/ (WebP textures, more GPU memory than KTX2).
- Before Batch 3: models and audio need a link-build path too (.glb and .m4a are not served). link-build.mjs throws on them on purpose.

## Carry into the final environment pass (from the B1-R review)
- Wet sun streaks on deck; clutter at edges (rope, nets, tarps, life rings); shore foreground (wet sand, tide pools, kelp, grass); honey rim light; 2-3 stronger shafts through the arch.
- dock-entrance: cliff too busy, competes with hut. Boat simple. Bow walls empty. Mooring rope ends in a boulder. Dock waterfall kink.
- Shadow frame at 277.6k of 280k triangles: trim shore (52.7k) before adding enemies, weapons, props.
- Shader tiers for low/medium: drop 3 point lights from big materials, one-projection stone, cheaper water and deck mirror, half the mist cards.
- shots.mjs still warns "loud under 10%": make it a ceiling only.

## Real phone numbers
- 2026-12-23, iPhone 12-14 class (390 pt, 3x) in the Claude app, Gate 1 revision build: 30 fps, 1% low 14, 33.5 ms, low at 1.60x, 21 dc, 147k tri. Game area about 750x312 CSS px.
- Reading: probably a 30 Hz limit from iOS (Low Power Mode, heat or the embedded page), wrongly answered by dropping High -> Low. `displayProbe.ts` now times the display itself and shows "display limit 30" in the overlay. Confirmed by the second reading.
- Same phone, build 867aa08: 59 fps, 1% low 23, 17.0 ms, HIGH at 1.04x (max 2.77x), 28 dc, 162k tri. So High is GPU bound: only about 250k pixels fit in 16 ms. Auto now leaves High below 1.6x and Medium below 1.25x.
- Target for this phone: Medium at 1.6x or better at 60 fps with weapon, effects and 5 enemies.

## Parked fun ideas (AMENDMENT 4: only flying is approved; do NOT build these without the client's word)
Flying is part of B2-B, floating rocks part of B2-A. Batch 3 is otherwise as in the original brief.
Order of building. Each one must be fun alone in the test room before it goes into the level.
1. **Bullet time:** aim while in the air and time drops to about 25% (player aims at full speed), short meter, refilled by kills.
2. **Air dash:** burst in any direction, resets on a kill. With double jump and slide: never touch the ground.
3. **Grapple:** pull to rocks, roofs, the arch, or pull an enemy to you.
4. **Floating rocks** over the canyon as a second route in the sky, with jump pads.
5. **Impossible guns:** gravity gun (enemies and crates float up, then slam), a shot that bounces between enemies, explosive rounds. As upgrade picks after each wave (1 of 3, they stack).
6. **Physics jokes:** killed enemies fly far, barrels launch things, the crane drops containers.
7. **Style meter:** air kills, slide kills, chains without landing. Personal best.
8. **Boss:** something huge from the sea or the clouds. Then endless mode.
Single player: no accounts, no leaderboards, difficulty tuned to this one person.
Needs in core before Batch 3: `ctx.timeScale` (world) apart from player time, and an impulse on TargetProvider.damage.
