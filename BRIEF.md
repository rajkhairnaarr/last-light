# BRIEF (the client's words, verbatim). Every agent reads this first.

Build a mobile-first first-person shooter that runs in the browser, with realistic, dark, cinematic graphics. It should look as good as a phone browser allows. I'm a designer and don't hand-code, so make the technical decisions yourself.

References are in /reference (in this repo: `reference/`). scene.png is for scene, scale, rock and water. grade-1 to grade-4 are for colour grading and light ONLY: do not copy their characters, creatures, logos or text.

## TEAM
You are the Opus lead. You plan, assign, review and merge. Create these subagents in .claude/agents with the model set in each file:
- visual-artist (opus): everything the player sees. Level composition, lighting, water, rock, materials, shaders, grade, VFX, weapon and character look, animation feel, HUD styling.
- reviewer (opus): reviews every task and never reviews its own work. Checks code, bugs, performance and screenshots against this brief. Returns pass, or a specific fix list.
- builder (sonnet): all non-visual building. Controls, physics, weapon logic, AI, waves, menus, audio code, asset pipeline, loading, tests.

How the team works:
- Run independent tasks in the same batch simultaneously, up to 4 agents at once, each in its own git worktree.
- Every task gets a written brief: goal, files it owns, files it must not touch, interfaces it uses, how it will be tested. No two parallel tasks own the same file.
- Subagents don't see this chat, so save this brief as BRIEF.md and point every agent to it and to /reference.
- Nothing merges until the reviewer passes it. After each batch, merge, run the full game and fix integration problems before starting the next batch.
- If a builder fails the same task twice, take it over yourself.
- Use local git commits freely. Do not push anywhere.
- Keep PLAN.md and a task list updated after every task, so work can resume cleanly if the session stops.

## SETTING
A research ship is moored in a narrow sea canyon with towering cliffs, at the last minutes of dusk. The player fights across its deck, a rocky shoreline and a small dock outpost. One compact, dense, polished level.

## VISUAL RULES
The player controls the camera, so build these into layout, lights, sightlines and landmarks. Define 8 hero views (spawn, area entrances, main fights, extraction) that must pass every rule.
1. Thumbnail: reads at 160px wide. Bold simple shapes, strong silhouettes, one clear subject. Detail stays quieter than the subject.
2. Light: one obvious key, a low orange sun raking in from one side. Everything else falls into deeper, less saturated tones and greys. Sky fill is weak and cold. Interiors get one motivated source each.
3. Colour: only 10-15% of the frame is loud, and it lands on the subject: enemies, objectives, muzzle flash, sunlit edges. Loud means burning orange-red. The rest is slate, teal and grey.
4. Shadows: deep, but never flat or pure black. Shapes stay visible inside. Deeper for tension, more open in combat.
5. Depth: dark framing in the foreground, subject in the midground, huge shapes fading into blue haze behind.

Grade: shadows #0B1214, mid #24343F, haze #4A6E80, accent #D9481C, pale highlight #B5A98A as starting values. Filmic curve, slightly lifted teal blacks, warm highlight roll-off, fine grain, soft halation around bright orange, gentle vignette. No motion blur while aiming.
Surfaces: near-black teal water with broken orange glitter along the sun path and foam at rock and hull. Wet rock, darker at the waterline, no visible tiling. Mist, smoke and spray that catch the key light.
Cinematic moments: a skippable 8-10 second opening camera move through the canyon, and a short extraction shot at the end. Both in-engine.
Debug panel (G key or three-finger tap): exposure, contrast, shadow and highlight tint, saturation, haze, grain, plus a button that copies the values. Include sun angle until lighting is baked.

## PLATFORM AND TECH
- Phone in landscape, two thumbs. iPhone Safari and Android Chrome first; desktop keyboard and mouse second.
- Three.js, TypeScript, Vite. WebGL2 baseline; WebGPU only if measurably faster on phones.
- Stable 60 fps on a recent phone, 30 fps on an older mid-range one. Low, Medium and High settings. Scale render resolution automatically and keep the HUD sharp.
- Bake environment light and shadows once I approve the look. Real-time shadows only for characters and weapon.
- Layered fog instead of ray-marched volumetrics. Combine post effects into as few passes as possible.
- Starting budget: under 150 draw calls and 300k visible triangles, KTX2 textures, instancing, LODs, pooled effects. Adjust from real measurements.
- First playable load under 25 MB with a progress screen. Stream the rest.
- CC0 assets (Poly Haven, ambientCG, Quaternius or similar), licences in CREDITS.md. If a download is blocked, tell me which file to get and where to put it. Don't silently swap in basic shapes.

## TOUCH AND SCREEN
- Left thumb: floating joystick, push to the edge to sprint. Right thumb: drag to look, and dragging from the fire button aims while firing.
- Fire, aim, reload, crouch and jump within right thumb reach. Tap the weapon icon to swap. Minimum 48px targets, bigger for fire.
- True multitouch: move, look and fire together with no dropped touches.
- Light aim assist: slowdown and slight magnetism, never a snap, with an off switch. Optional auto-fire and gyro, both off by default.
- Settings: sensitivity, FOV, volume, brightness, quality, button size, opacity and position, left-handed layout.
- Respect notches and the home bar. Block page scroll, zoom, selection and long-press menus. Portrait shows "rotate your phone". Installable to the Home Screen.
- Audio starts on first tap. Auto-pause on a call, app switch or rotation.
- HUD: ammo, health, crosshair, wave. Desaturated, semi-transparent, never under a thumb.

## GAMEPLAY
- Assault rifle and pistol, each with its own recoil, spread, sound and reload animation. Auto-reload when empty.
- Shooting feels good: kick, muzzle flash that lights the surroundings, surface-specific impacts, hit markers, layered audio, vibration where supported.
- Enemies patrol, spot the player, take cover, flank and react to hits. They sometimes miss, never shoot through walls, and warn before attacking from off-screen. At most 5 active. Always readable on a 6-inch screen through rim light, haze behind them or orange markings.
- Five waves of 60-90 seconds with rising difficulty, checkpoint after each, then extraction by boat.
- Health, ammo pickups, death, restart, start screen, pause menu.

## BATCHES
Batch 0, lead only: architecture, shared interfaces, file ownership, hero view list, agent files, PLAN.md, running empty project.

Batch 1, simultaneous:
- visual-artist: grey blockout with key light and haze, all 8 hero views composed
- builder: touch controls, movement and collision in a test room
- builder: asset pipeline, loading, quality scaling, fps counter
- builder: screenshot and visual test tool
GATE 1: show me the 8-view contact sheet and a link to try the controls on my phone.

Batch 2, simultaneous:
- visual-artist: final environment, water, rock, ship, materials, grade
- builder: weapon logic and aim assist
- builder: enemy AI on the blockout level
- builder: menus, settings, save data
GATE 2: show me the new contact sheet and a phone link to test shooting.

Batch 3, simultaneous:
- visual-artist: weapons, characters, animation, VFX
- visual-artist: HUD styling, opening and extraction shots
- builder: waves, checkpoints, pickups, extraction
- builder: audio system and mix
Then visual-artist bakes the lighting on the merged level.

Batch 4: builder on performance and bugs, visual-artist on polish, on separate files. Then the reviewer does a full playthrough and both fix what it finds.
GATE 3: final build on my phone.

Stop at each gate and wait for my OK. Between gates, keep going without asking.

## VISUAL REVIEW
For every visual task, screenshot all 8 hero views at phone landscape size with touch controls visible, then check:
- 160px wide: is the subject obvious?
- Greyscale: do subject and depth layers separate?
- Strongly saturated pixels: about 10-15%, on the subject? (skip for blockout)
- Darkest areas: is detail visible?
- Key light: is its direction obvious?
- Side by side with /reference: what are the three weakest things? Fix them and check again, at least two rounds.
"Good enough" is not a pass. Say what still looks fake.

## DONE MEANS
- I can start, play five waves, extract, die and restart on a phone without errors.
- All 8 hero views pass every check. No placeholder geometry, missing textures or dead buttons.
- Phone fps comes from my real device, never from emulation. Tell me honestly what falls short.
- A README with one command to run it and how to open it on a phone.

Start with Batch 0. Show me a short plan, then go straight into Batch 1.

---
# AMENDMENT 1, client feedback at Gate 1. Overrides anything above that conflicts.

Client's words: "its too dark and like the colours are liek too much are rou getting me what im saying ? i wanted the game like mainly a very delightful visual experience"

Lead's reading of it:
- Brighter. Still dusk, but the glowing, generous part of dusk, not the last black minutes. A player should want to stop and look around.
- Softer colour. No wall of saturated orange against heavy blue. Colours sit close together and melt into each other. The burning orange-red is a small accent (enemy markings, beacon, muzzle flash), never the sky.
- Beauty first: when a rule or a metric fights with a frame being lovely to look at, beauty wins. The 10-15% loud rule is now a ceiling, not a target.
- What stays: one clear low sun from the left, bold silhouettes, depth into haze, readable enemies.

## AMENDMENT 1b, client, same day

Client's words: "like a aaa game you get me ?  like one should just enjoy everything visually, make it visually impressive whatever that will look impressive is what is this 3d ? realism idk, like it doesn't really need to be there but if if it looks good put it there you get me ?"

Lead's reading of it:
- The bar is the feeling of a big-budget game: spectacle, richness, atmosphere, polish in motion.
- Strict realism is not required. Choose whatever looks most impressive. Decision: painterly cinematic realism. Believable materials and light, with idealised colour, shapes and scale, as in the best key art.
- Freedom to add things that were never asked for if they make the world more beautiful, within the phone budget and without hurting enemy readability.

## AMENDMENT 2, client, during Batch 2

Client's words: "i want to jump to be like high you get me i want the game to be fun"

Lead's reading: fun beats realism in movement. High jump (about 2.2 m), a second jump in the air, full air steering, a sprint slide, crates and roofs to stand on.

## AMENDMENT 3, client, during Batch 2

Client's words: "for fun there are no rulesand we are not limited by physics or science in general"

Lead's reading: when fun or wonder conflicts with realism, realism loses. This also lifts "realistic" from the original brief for movement, weapons, enemies and the world. What still holds: beautiful before loud (AMENDMENT 1), enemies readable, fair fights, smooth on the client's phone, no copying from the references.

Signature of the game: **the sky is part of the level.** The player flies, dashes, slows time and fights in the air over a dreamlike canyon at golden sunset.

## AMENDMENT 4, client, during Batch 2. Narrows AMENDMENT 3

Client's words: "umm flying is okay for now just that"

Lead's reading: of all the wild ideas, build ONLY flying now. No bullet time, dash, grapple, impossible guns, upgrades, style meter, exaggerated bodies, boss or impossible sky objects unless the client asks. Floating rocks stay, because they are places to fly to.
Flying: after leaving the ground, hold jump to fly up, let go to glide down softly, steer freely with the stick.

## AMENDMENT 5: story and mood

- Client's idea, in their words: "its fight between last of humanity vs souless robots". They added "no need to design robots rn": the enemies keep their present look until they ask.
- Mood: the game "should look like the game is about struggle", a "bit orange", "like its doomsday". Storm-shut sky lit from below by burning orange, worn steel world, heavy rain, the low sun and the lamps as the only strong colour.
- This replaces the bright, delighted dusk of Amendment 1. Still true: never so dark that the play is hard to see.

## AMENDMENT 6: the divine story

Client's words: "the game and kinda become divine", visuals "god tier", "one colour everywhere and nothing is truely huge", then "can you make the story and the trailer", "a bit realistic", "dark blue".

- Client: "apocalyptic with like a little ray of hope by divine intervention", "you're fighting to save the world". So a drowned city burns on the horizon under lightning (`src/render/apocalypse.ts`), and one shaft of gold falls into the god's open hand.
- The machines ended the world. One god came down to stop them; they tore off its sword arm. Its burning sword, the last light, fell to the player. Five waves of machines come for it, while the last people wait on the boat TERN.
- All through the game the god's one hand stands open over the sea and seems to ask for the sword back. The closing scene turns that round: it was letting go.
- Told in a few short lines (`src/game/waveData.ts`) and by the place itself. No more text than that.
- Look: navy storm, near-black shade, gold only for what is divine or human, cold light for machines. No brown, no clutter.
