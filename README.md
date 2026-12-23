# Last Light

First-person shooter for phone browsers. Work in progress: Batch 1 (grey blockout and controls).

## Run it
```
npm install && npm start
```

## Open it on a phone
1. Put the phone on the same Wi-Fi as the computer.
2. Open the "Network" address the command prints, for example `http://192.168.1.20:4173/`.
3. Hold the phone in landscape. Add `#test` to the address for the controls test room.

Over plain `http` the offline copy and Home Screen install do not work: phones require `https` for those.

## Controls
- Touch: left thumb moves (push to the edge to sprint), right thumb looks. Drag from the fire button to aim while firing.
- Desktop: WASD, mouse, left fire, right aim, R reload, C crouch, Space jump, Q swap, Shift sprint, P pause.
- Look panel: G, or a quick three-finger tap in the upper middle of the screen.

## Checks
- `npm test` unit tests, `npm run build` type check and build
- `npm run shots` photographs and measures the 8 hero views (about 2 minutes)
- `npm run e2e`, `e2e:controls`, `e2e:panel`, `e2e:boot`, `e2e:assets` drive the real game in a browser

## Assets
`node tools/assets/fetch.mjs` downloads sources, `npm run assets` turns them into phone-ready files and regenerates CREDITS.md.
