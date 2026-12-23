# B1-R Look revision: bright, soft, delightful (visual-artist)

**Why.** The client saw the blockout and said it is too dark, the colours are too much, and they want "mainly a very delightful visual experience". Read AMENDMENT 1 at the end of BRIEF.md: it overrides the older visual rules. Earlier lead and reviewer notes pushing colder, redder and darker are withdrawn.

**You own:** `src/render/**`, `src/level/**` except testRoom.ts, `src/core/look.ts` default values (not its shape), `tools/visual/artist-*.mjs`, `tests/unit/level.test.ts`. Nothing else. Do not change colliders, routes or walkability.

**Direction.** Look at `reference/look-tests/gate1-directions.png`: column 1 is what the client rejected, column 2 (exposure 1.9, contrast .85, saturation .72, shadow tint 1d2a30, highlight f0dcc0, vignette .12) is the right mood, columns 3 and 4 are washed out and wrong. Aim a little brighter than column 2, but earn it with light, not by lifting the grade: keep real darks in small places (rigging, doorways, under things) so it never looks foggy or faded.
- **Sky is the hero.** A luminous sky with real soft cloud structure: pale gold and peach near the sun, through warm cream, to powder blue and soft slate overhead. Cloud edges lit from below. Slowly drifting. No dome, ring or plain gradient. It lights the world: strong, soft sky fill so shadow sides are clear blue-grey with visible form.
- **Sun:** honey gold, not orange-red. Long soft light across deck and rock, warm rims.
- **Haze:** luminous, layered, light blue-grey into warm cream near the sun, headlands stepping back in clean paler layers. A few soft light shafts or lit mist bands if cheap.
- **Water:** the other hero. Clear teal to silver, reflecting the sky's colours, moving gently, fine glitter that sparkles instead of large orange patches, soft foam at rock and hull.
- **Rock:** cliffs must stop looking like stretched noise and boulders like clay. Give them believable strata, ledges, cracks and tone variation, wet and darker at the waterline, a little moss or lichen tone if it helps. Procedural, or CC0 textures from Poly Haven (dl.polyhaven.org is reachable) through tools/assets with a CREDITS line; keep phone cost low.
- **Accents:** beacon small with a hot core, lamps warm and cosy, enemies readable by dark silhouette on bright haze plus small markings.
- **Grade:** grain barely there, vignette light, no crushed darks, no neon. Remove the green-lift hack if real colour balance makes it unnecessary.
Also fix from the last review: blunt vertical end of the far ridge, overlapping enemies in shore-entrance, dashed thin lines on low.

**Targets (hints, the eye decides):** mean frame luma about 100-135 in sea-facing views (now 45-60) and 85-110 in dock-entrance; loud share under 8%; no large area over 0.75 saturation; darkest 2% still holds detail. Under 60 draw calls, 250k triangles incl. shadow frames, no heavy sky or water shader: medium must stay cheap on a phone.

**Test.** `git merge main` first. Views with `npm run shots -- --port 4101` (about 2 min for 8 views, split with --views and run two halves side by side) or your own script. At least three look-and-fix rounds. Also check 360 degrees from spawn, foredeck, dock and shore. Ask each time: would a designer screenshot this and share it? If not, why not, and fix that first. Unit tests and build clean. Commit, never push. Report with the sheet path and an honest list of what is still not lovely.

## Added after the client's second message (AMENDMENT 1b in BRIEF.md)
The bar is "like a AAA game ... make it visually impressive". Realism is optional: go for painterly cinematic realism, key art you can walk through. Beyond the list above, give the world:
- **Scale and spectacle:** one jaw-drop moment in the first five seconds at spawn, and one per area. Candidates: thin waterfalls falling down the cliffs into mist, sun shafts through the arch, cloud banks spilling over the canyon rim, a distant lighthouse or huge wreck in the haze. Pick two or three that work best together, not all.
- **Life and motion:** gulls circling, drifting mist, spray where water meets rock, flags and cables moving, swinging lamps, glints on the water. Instanced or shader-driven, almost free.
- **Richness up close:** ship, dock and props get bevels, panel lines, planks, rope, rust and worn paint, wet deck reflections, so nothing reads as a plain box from 3 m away.
Rank by impact per millisecond. Few things done beautifully beat many done half way. If you must stop early, finish sky, water, rock and the spawn view first.
Budget raised for this: up to 90 draw calls and 280k triangles including shadow frames, first load still under 25 MB.
