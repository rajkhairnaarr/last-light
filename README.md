# Last Light

A first-person action game for phone browsers: one flying swordbearer against the machines, in a flooded canyon at dusk.

**Play:** https://rajkhairnaarr.github.io/last-light/ (open it on a phone and hold it sideways; a new version can take about 10 minutes to appear).

## The game
Five waves of robots, each with a saved checkpoint: the foredeck (7 robots), the bridge (8), the dock (9, with armoured units), the shore (10) and the last stand (11). Then run or fly to the boat while more of them come after you. Die and you return to the wave you were on. The results screen shows time, best time, robots and deaths.

**Free roam** on the title screen has no objectives: fly, walk and cut as you like. Robots leave you alone until you strike one, nothing can hurt you, and your saved run is not touched.

Look up: beside the sunset a ruined temple hangs in the sky. You can fly there and land. The ring at its back is a quantum furnace: fly through it and it throws you out over the world.

## Run it
```
npm install && npm start
```
To try your own build on a phone, put it on the same Wi-Fi and open the "Network" address the command prints.

## Controls
- Touch: left thumb moves (push to the edge to sprint), right thumb looks. Tap the sword button to attack: look toward a robot up to 45 m off and you charge it and cut it down, untouchable on the way. Tap again to go on to the next. Hold jump in the air to fly, let go to glide, crouch to come down. `?guns` brings the old rifle and pistol back. Tap during the closing scene to skip it.
- Desktop: WASD, mouse, left fire, right aim, R reload, C crouch, Space jump (hold to fly), Q swap, Shift sprint, P pause.
- Settings (title or pause menu): sensitivity, aim assist, auto-fire, gyro, field of view, brightness, quality, frame rate, button size, opacity, positions and left-handed layout. There is no sound yet.
- Look panel: G, or a quick three-finger tap in the upper middle of the screen.

## Checks
- `npm test` unit tests, `npm run build` type check and build
- After a build, in a real browser: `node tools/visual/flow-e2e.mjs` (every screen and way through), `menus-e2e.mjs`, `controls-e2e.mjs`
- `npm run shots` photographs and measures the 8 hero views (about 2 minutes)
- `npm run e2e`, `e2e:controls`, `e2e:panel`, `e2e:boot`, `e2e:assets` drive the real game in a browser

## Assets
`node tools/assets/fetch.mjs` downloads sources, `npm run assets` turns them into phone-ready files and regenerates CREDITS.md.
