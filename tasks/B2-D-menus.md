# B2-D Menus, settings, save data, gyro — builder

**Goal.** The first screen says "this is a real game". Everything works with thumbs, nothing is decoration.

**You own:** `src/ui/menus/**`, `src/game/settingsStore.ts`, `src/game/saveStore.ts`, `src/input/**`, `src/ui/perfOverlay.*`, `tests/unit/{menus,settings,save,input}*.test.ts`, `tools/visual/{menus-e2e,controls-e2e}.mjs`.
**Do not touch:** compose.ts, core, player, weapons, enemies, level, render, src/ui/hud.

**Build**
1. **Title menu** (`open()`, phase `menu`): the live 3D world behind it. You own `ctx.camera` during `menu`: slow cinematic drift between two or three hero views with soft cuts. Title LAST LIGHT, then Play / Continue (only when a run is saved) / Settings / Credits. Touch controls hidden. Play fades in, sets phase `playing` and tries fullscreen and landscape lock from that tap (guarded, silent when refused).
2. **Pause menu** replaces `src/input/pauseOverlay.ts`: Resume, Restart, Settings, Quit to menu (with a confirm). Opens on pause button, Esc, blur, hidden tab and rotation to portrait. "Rotate your phone" stays. A three-finger tap while paused must not resume.
   Restart and Quit: `player.teleport` to the spawn, `player.revive()`, `weapons.reset()`, `enemies.clear()`.
3. **Settings**, applied live with the world visible behind: look and aim sensitivity, FOV 50-80, volume, brightness, quality (Auto, Low, Medium, High), button size (limited by what `layoutScale` allows on this screen), opacity, left-handed, aim assist, auto-fire, gyro, vibration, show fps, Reset with a confirm. Options the device lacks are shown disabled with the reason. Brightness must change the picture: scale the canvas through one CSS filter only when it is not 1, or say in the report which render hook you need. Volume only stores the value (audio comes in Batch 3).
4. **Button editor:** drag every button and the stick anywhere legal, live preview, snap back if it would overlap another button or leave the safe area, Reset, Done. Works in both hands layouts. Saved in `buttonOffsets`.
5. **Gyro** (off by default): fine aiming added to `input.look`, only while aiming or always (your call, explain it). iOS permission is asked from the tap on the toggle. Correct in both landscape directions, dead zone, no drift.
6. **Stores.** Validate and clamp everything read from storage, survive corrupt JSON, old versions, blocked storage. `saveStore` persisted under its own key. `reset()` must also notify. Default `showFps` stays true until Gate 3.
7. **Style.** Not a web form. Dark slate translucent panels over the living scene, pale sand text #B5A98A, one small burning orange accent for the focused or main action, generous spacing, system font stack or type already in the page, letter-spaced title, short soft transitions (respect reduced motion). Sliders and switches made for thumbs, targets at least 48 px, scrolls inside with momentum on a 667x375 screen, safe areas honoured. Full keyboard use on desktop, focus visible, labels for screen readers. All text plain and short.

**Test.** Unit: validation, clamping, migration, corrupt data, blocked storage, editor overlap rules, gyro mapping in both orientations. e2e on port **4104** with real touches: title, play, pause, every setting changes a live value and survives a reload, editor drag and reset, quit and continue, blur, portrait and back. Update `controls-e2e.mjs` to the new pause menu, all its other checks stay. Look at every screen at 844x390, 667x375, 932x430 and 1280x720 and fix what is ugly.
