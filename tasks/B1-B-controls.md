# B1-B Touch controls, movement, collision, test room — builder

**Goal.** Moving and looking on a phone feels like a good commercial mobile shooter. The client tests this by hand at Gate 1.

**You own:** `src/input/**`, `src/player/**`, `src/physics/**`, `src/level/testRoom.ts`, `tests/unit/{input,player,collision}*.test.ts`, `tools/visual/controls-e2e.mjs`.
**Do not touch:** anything else. Keep the signatures of `createInput`, `createPlayer`, `createCollisionWorld`, `createTestRoom`.

**Build**
1. Collision (`three-mesh-bvh`): one merged BVH from colliders with a surface per triangle and playerOnly handling. Capsule with substeps so nothing tunnels at sprint speed or a 100 ms frame; wall slide, slopes to 45 deg, steps up to 0.35 m, ceilings, ground snap downhill, no jitter in corners. Zero allocation per call.
2. Player: walk 4.2, sprint 6.5, crouch 2.1, aim 2.6 m/s, quick acceleration and stop, jump apex about 0.9 m with coyote time and jump buffer, smooth crouch height with a stand-up ceiling check, light bob that fades while aiming, landing dip. Camera = eye + yaw/pitch + `player.recoil`; FOV from settings with a small sprint kick and an aim zoom from `player.aim`. Emit footstep, jump, land. Falling below y = -5 returns to the last safe ground. Until weapons exist, ease `player.aim` toward `input.held('aim')`, in one clearly marked place.
3. Touch (Pointer Events, each pointer owned by the control it started on):
   - Floating joystick in the left 40%: appears where the thumb lands, dead zone, analogue walk, push to the edge to sprint with a visible sprint state.
   - Look: drag anywhere else on the right side. Uses coalesced events when present, mild acceleration, no smoothing lag, same angle per physical drag whatever the render scale.
   - Fire (at least 76px), aim, reload, crouch, jump, pause, weapon icon to swap. At least 48px each, gaps of at least 8px, reachable by a right thumb in landscape. Dragging from fire looks while firing; dragging from aim looks too. Aim and crouch toggle.
   - Pressed states, and visibly on for toggles. Inline SVG icons you draw. Quiet, desaturated, semi-transparent (pale #B5A98A on dark). visual-artist restyles later, so keep styles in one CSS file with custom properties.
   - Honour `buttonScale`, `buttonOpacity`, `buttonOffsets`, `leftHanded`, `sensitivity`, `aimSensitivity` live, and safe-area insets.
   - Survives pointercancel, lost capture, blur, visibilitychange, rotation, a 5th finger: nothing sticks, nothing drops. On blur or hidden: `reset()` and pause.
   - Block scroll, pinch and double-tap zoom, long-press menu, selection and iOS edge gestures as far as possible. iOS Safari ignores user-scalable=no, so handle `gesturestart` and touchmove with non-passive listeners.
4. Desktop: WASD, mouse look with pointer lock on click (drag to look if pointer lock is refused, as in an iframe), left fire, right aim, R, C or Ctrl, Space, Q or wheel swap, Shift sprint, Esc or P pause, G debug. Three-finger tap is also `debug`, and must not trigger while three thumbs are playing (needs three quick touches down and up without movement).
5. Portrait on a touch device: full-screen "Rotate your phone" and pause. Minimal "Paused, tap to resume" overlay for now (`src/input/pauseOverlay.ts`), never shown in `?shot`.
6. Hide touch controls on desktop unless `ctx.params.forceTouch`; switch live with the device used. Show them during `?shot`.
7. Test room: 40x40 m, readable at a glance: ramps of 15/30/44/50 deg, steps of 0.2/0.35/0.5 m, a low ceiling needing crouch, a narrow gap, corners, moving-target row at 10/20/40 m, a jump gap, a metre grid on the floor, one patch of each surface. Dusk colours, own light. Not ugly: the client will hold it.

**Interfaces:** InputState, CollisionWorld, CapsuleMove, PlayerState, SettingsStore, GameEvents in `src/core/types.ts`.

**Test**
- Unit: capsule against floor, wall, corner, slope, step, ceiling, a 100 ms frame at sprint speed; joystick math; pointer ownership with interleaved down/move/up/cancel of 4 pointers.
- `controls-e2e.mjs`: Playwright, 844x390 with touch, real multitouch through CDP `Input.dispatchTouchEvent`: move + look + fire at once for 3 s; drag from fire looks and fires; cancel mid-hold; portrait and back. Assert on `window.__game.ctx`.
- Port **4102** only. `npm run build`, `npm test`. Look at a screenshot of the layout at 844x390, 667x375 and 932x430.
