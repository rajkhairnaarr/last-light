# B2-A Final environment — visual-artist

**Goal.** From "already beautiful" to "I want to stand here". The client approved the direction of B1-R at Gate 1 ("like a aaa game", "one should just enjoy everything visually"). Deepen it, do not change the mood.

**You own:** `src/level/**` except testRoom.ts, `src/render/**`, default values in `src/core/look.ts`, `assets-src/**`, `public/assets/**`, CREDITS.md, `tests/unit/level.test.ts`, `tools/visual/artist-*.mjs`. Colliders may change only for props you add; every route, cover point, spawn and patrol must stay reachable (level tests prove it).
**Do not touch:** weapons, enemies, player, input, ui.

**Do, in this order**
1. **Free the budget.** The worst shadow frame is 277.6k of 280k triangles. Get the environment to at most 190k in any frame, shadow frames included (shore ground is 52.7k; small stones out of the shadow pass). Enemies, weapon and effects need the rest.
2. **Tiers.** Low and medium need cheaper shaders: no 3 point lights on the big materials (bake the warmth into vertex colour or additive cards), one-projection stone, cheaper water and deck mirror on low, half the mist cards on low. High keeps everything. Tier can change while playing without a hitch or a visible pop bigger than needed.
3. **Ground.** Ship deck: wet boards, long honey sun streaks toward the sun, darker wet wood, puddles along planks, painted deck markings. Shore: wet dark sand toward the water, tide pools that mirror the sky, pebble bands, kelp, grass tufts at the cliff foot.
4. **Clutter with a story** at the edges, never on walking lines: coiled rope, nets, tarps over cargo, hoses, life rings, buoys, crab pots, lanterns, tools. Merge into existing meshes.
5. **Dock.** The weakest view: quiet the cliff behind the hut (haze, shade, bigger shapes, less contrast), make the hut the cosy warm subject. Remove the hard kink of the dock waterfall, give it a pool and spray. Mooring rope to a bollard, not into a boulder.
6. **Boat** worth escaping to, with character from 5 m. Beacon small with a hot core. Bow walls no longer two empty beige planes: hawse pipes, ribs, name plate with an invented ship name, windlass.
7. **Arch.** Two or three clear honey shafts and a pool of light on the sand. A warm rim on the sun side of enemies, crates, mast and arch, as a shared shader term (`atmoEdge` is blue only today) that character materials get for free through `fog`.
8. Boulders and distant peaks less simple. Motion you can feel: swinging lamps, cables, spray, gulls, flags.

Poly Haven is reachable (dl.polyhaven.org). At most 4 more textures at 1k, through tools/assets, with credits; first load under 25 MB. The link build turns textures into WebP: do not use KTX2-only features.

**Visual review** (BRIEF.md): 8 hero views with controls visible, 160 px, greyscale, detail in the darks, key direction, at least three rounds, each time naming and fixing the three weakest things. Loud orange is only a ceiling of 15%. Port **4101**. Report: sheet path, numbers for low, medium and high, and an honest list of what still looks fake.
