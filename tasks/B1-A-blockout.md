# B1-A Grey blockout, key light, haze, 8 hero views — visual-artist

**Goal.** The whole level as a grey blockout that already looks like a film frame: composition, scale, key light, haze and depth all working before any texture exists. This is what the client judges at Gate 1.

**You own:** `src/level/**` except `testRoom.ts`; `src/render/**`; `tools/visual/artist-*.mjs` for private helpers.
**Do not touch:** `src/core/**`, `src/game/**`, `src/main.ts`, `index.html`, `src/input|player|physics|assets|quality|debug|ui/**`, `tools/visual/shots.mjs`, configs, .md files. Exports `createLevel(ctx)`, `HERO_VIEWS`, `createPipeline(ctx)` keep their signatures.

**Build**
1. Level in the world frame of ARCHITECTURE.md: canyon walls (sculpted, huge, vertical streaked masses, not boxes; V of pale sky at the mouth), 3 or more depth layers of cliff receding into haze, sea plane, ship with a strong readable silhouette (raked bow, bridge block, mast, crane or A-frame aft, deck cargo as cover), gangway, dock outpost (piles, hut, containers, lamp mast), shoreline (walkable sculpted rock, arch or stack as a landmark), extraction boat.
2. Blockout means no textures and near-uniform grey, not crude: shapes must hold up as silhouettes. Procedural geometry in code, merged and instanced. Local orange only for landmarks and objectives (lamps, beacon, a buoy, enemy stand-ins).
3. Enemy stand-ins: simple human-height silhouettes (1.8 m, head, torso, legs) placed in the fight views so composition is judged with subjects in it. In a group named `standins` that game code can hide.
4. One key: low orange directional sun, plus weak cold sky fill, plus one motivated source for each interior. Sun direction and colours come from `ctx.look` every frame. A real shadow map over the playable area is fine for now (bake comes later): static, `autoUpdate` false, refreshed when the sun changes.
5. Fog: analytic distance and height fog with sun-side in-scattering (warm toward the sun, blue away) as a shared shader chunk used by every material, plus a few mist cards. Sky dome matching the fog at the horizon.
6. Water, first pass: dark teal, moving normals, fresnel, broken glitter along the sun path. Final water is Batch 2.
7. Pipeline as described under Rendering in ARCHITECTURE.md: HDR target, small bloom/halation, one composite pass with exposure, filmic curve, contrast, saturation, shadow and highlight tint, lifted teal blacks, halation, grain, vignette, all from `ctx.look`, plus `ctx.settings.values.brightness`. Low tier must skip the most expensive part. Fall back if half-float targets are unsupported. Every `LookParams` field must visibly work.
8. Data: colliders (simple shapes; ramps not steps; `playerOnly` rails and map bounds so nobody falls in the sea or leaves), playerSpawn, 5 checkpoints, 10+ enemySpawns, 24+ coverPoints, 5+ patrolRoutes, 8+ pickupPoints, extraction, 8 hero views. Aft deck, foredeck, bridge, dock and shore must all connect on foot, with paths at least 1.4 m wide, slopes under 40 deg, and at least two routes between main areas so flanking is possible. Player: radius 0.35, height 1.75, eye 1.65, standing cover about 1.9 m, crouch cover about 1.1 m.

**Budget:** under 150 calls and 300k triangles in every view, all passes.

**Test**
- `npm run build` clean. Serve on port **4101** only (`npx vite preview --port 4101 --strictPort`, or dev).
- Screenshot `?shot=<id>` for all 8 at 844x390, plus 160px wide and greyscale versions, into `shots/` (gitignored). Write your own small script; the shared tool is being built in parallel.
- Touch controls are not merged yet. Left bottom 30% and right bottom 35% of the frame will be under thumbs: keep the subject out of them.
- Apply BRIEF.md VISUAL REVIEW, at least two rounds, side by side with reference/.
- Unit test `tests/unit/level.test.ts` (you own it): unique ids, counts above, every spawn, cover and hero position has collider ground under it.
