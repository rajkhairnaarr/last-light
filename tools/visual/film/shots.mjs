/**
 * The shot list. A shot: { id, sec, ... }. Every time is in seconds of film from the start of the shot; speeds are of the game.
 * CAMERA  cam, look: [[x,y,z],...] evenly spread over `sec`, or [[t,x,y,z],...]; look may be 'sword'. Without cam: the player's eyes.
 *   fov (vertical; the frame is 2.39:1), roll (degrees, + tips the camera left), lens (aperture radius, m; 0 = all sharp),
 *   focus: metres | [x,y,z] | curve [[t,m],...] or [[t,x,y,z],...] | 'sword'; default: the distance to `look`.
 *   A number curve is [v,v,...] or [[t,v],...].  ease: 'in'|'out'|'inout', warps the time of the camera's curves.
 *   shake: { pos: m, deg, hz, hits: [[t,strength],...] } (handheld; a hit of 1 is a hard kick).
 *   samples: exposures a frame (8). A wide lens or very fast movement shows as separate copies: give such a shot 12 to 16.
 * TIME    slow: 1 real, 0.25 four times slower.  grade: { gain, gamma, sat }.  grain: 1 is usual.  fadeIn, fadeOut: s.
 * WORDS   say: ['WORDS', from, to] (or a list of those).  title: [from, to], small: the line under it.
 * SWORD   sword: { path: [[t,x,y,z],...] (the grip), dir: [[t,x,y,z],...] (where the blade points), roll: rad | [[t,rad]],
 *   spin: turns/s end over end, scale, heat: 0..1 | [[t,h]], trailing: 0..1 }. Keys before t=0: it arrives already moving.
 * ROBOTS  robots: [[x,z,yaw,y?],...] (yaw 0 faces -z), march: m/s the way they face, aim: 0|1,
 *   kill: [[t, index, angle?]] (angle: of the fire's line on screen, rad; with a sword only),
 *   fight: s between the player's cuts, shoot: 1 (either hands the robots to the game's own mind: no march, no idle).
 * PLAYER  eye: [x,y,z], yaw, pitch, air: 1 flying, swing: [t,...], drift: [x,y] stick, fly: [[t,turn]], leave: s.
 * WORLD   bolt: [[t, angle, seed],...] lightning over the city.
 */
const DECK = [[0.6, -20.5, 3.05], [-1.7, -22.6, 3.25], [2.9, -23.2, 2.9], [0.4, -26, 3.1]];
export const SHOTS = [
  { id: 'city', sec: 3.4, fov: 38, bolt: [[0.9, 1.52, 0.3], [2.5, 1.36, 0.7]], say: ['THE WORLD ENDED', 1.0, 3.2], cam: [[-172, 9, -60], [-184, 11, -58]], look: [[-340, 48, -40], [-340, 52, -44]] },
  { id: 'machines', sec: 2.4, fov: 26, robots: DECK, march: 0.7, ease: 'out', cam: [[1.3, 4.4, -13.6], [1.0, 4.5, -15.2]], look: [[0.5, 4.45, -20], [0.5, 4.55, -20]],
    lens: 0.07, focus: [[0, 7.5], [0.7, 7.5], [1.7, 5.4]], shake: { pos: 0.012, deg: 0.18, hz: 1.2 } },
  { id: 'eyes', sec: 1.2, fov: 20, robots: DECK, cam: [[1.1, 4.85, -18.6], [1.0, 4.9, -19.1]], look: [[0.62, 4.92, -20.5], [0.62, 4.95, -20.5]] },
  { id: 'god', sec: 2.8, fov: [[0, 54], [2.8, 48]], bolt: [[1.0, 1.15, 0.5]], ease: 'inout', grade: { gain: 1.05, sat: 1.04 },
    cam: [[0, -78, 8, -76], [1.6, -82, 40, -86], [2.8, -86, 74, -92]], look: [[0, -216, 40, -140], [1.6, -218, 110, -140], [2.8, -222, 150, -136]], shake: { pos: 0.05, deg: 0.1, hz: 0.7 } },
  { id: 'face', sec: 1.2, fov: 30, bolt: [[0.15, 1.2, 0.2]], cam: [[-118, 122, -88], [-126, 128, -92]], look: [[-216, 164, -142], [-216, 166, -142]] },
  { id: 'sword', sec: 2.2, eye: [-4, 26, -56], yaw: 1.12, pitch: 0.12, air: 1, swing: [0.3, 1.2], drift: [0, 0.5] },
  { id: 'deck', sec: 4, eye: [1, 13, 4], yaw: 0, pitch: -0.3, air: 1, robots: [[0.6, -14, 3.1], [-2.2, -19, 3.1], [2.8, -20, 3.1], [0, -26, 3.1], [2, -29, 3.1]], fight: 0.3 },
  { id: 'shore', sec: 3.4, eye: [22, 13, -14], yaw: 0, pitch: -0.4, air: 1, robots: [[23, -30, 0.2], [26, -36, 0], [21.5, -40, 0], [27, -45, 0]], fight: 0.3 },
  { id: 'fire', sec: 3.6, eye: [1.6, 5.2, -14.5], yaw: 0, pitch: 0.02, air: 1, robots: [[0.6, -21, 3.1], [-1.8, -23, 3.1], [2.8, -24, 3.1], [0.2, -27, 3.1], [-2, -29, 3.1]], shoot: 1 },
  { id: 'army', sec: 2.4, fov: 40, eye: [1, 5, 6], yaw: 0, air: 1, shoot: 1, robots: [[0.6, -26, 3.1], [-2.4, -27, 3.1], [2.8, -28, 3.1], [0.2, -30, 3.1], [-1.6, -31.5, 3.1], [1.8, -32, 3.1]], cam: [[1.4, 4.3, -15.7], [1.2, 4.3, -16.4]], look: [[0.4, 4.7, -24], [0.4, 4.7, -24]] },
  { id: 'skim', sec: 2.4, eye: [-6, 3.6, -52], yaw: 0.3, pitch: 0, air: 1, fly: [[0, 0], [1.4, 0.12], [3.6, 0.62]], drift: [0, 1] },
  { id: 'ring', sec: 1.4, fov: 56, cam: [[-26.6, 26.4, -70.6], [-34, 27.4, -81.6]], look: [[-35, 27.6, -84], [-37, 28, -87]] },
  { id: 'fingers', sec: 1.8, fov: 66, cam: [[-16, 22, -86], [-23, 38, -106], [-37, 56, -120]], look: [[-20, 40, -127], [-24, 48, -134], [-110, 60, -150]] },
  { id: 'hand', sec: 3.4, fov: 46, say: ['ONE LIGHT LEFT', 1.0, 3.3], cam: [[-13, 7, -66], [-14, 9, -71]], look: [[-19, 44, -127], [-20, 46, -127]] },
  { id: 'title', sec: 4.4, title: [0, 5], bolt: [[0.05, 1.25, 0.6]], fadeOut: 1.0, fov: 54, cam: [[-74, 40, -94], [-78, 42, -95]], look: [[-216, 78, -120], [-216, 80, -120]] },
  // A trial of the camera: the sword sweeps through the nearest machine at 1.0 s.
  { id: 'test', sec: 2.0, fov: 32, slow: 0.6, robots: DECK, march: 0.8, kill: [[1.0, 0]], say: ['THE WORLD ENDED', 0.0, 2.0],
    cam: [[1.9, 4.6, -14.6], [1.3, 4.5, -15.4]], look: [[0.4, 4.5, -20], [0.5, 4.4, -20]], roll: [-4, 3], lens: 0.035, focus: [[0, 5], [0.8, 5], [1.2, 5.6]],
    shake: { pos: 0.02, deg: 0.3, hz: 1.6, hits: [[1.0, 0.8]] },
    sword: { trailing: 0.45, path: [[0.4, -2.6, 5.2, -17.5], [0.85, -0.9, 4.8, -19.2], [1.0, 0.6, 4.5, -19.9], [1.3, 2.3, 4.0, -18.8], [2.0, 3.0, 4.2, -18]],
      dir: [[0.4, -0.3, 1, 0.2], [0.85, -0.6, 0.6, -0.3], [1.0, 0.3, 0.1, -1], [1.3, 1, -0.4, -0.2], [2.0, 0.6, -0.8, 0.2]] } },
];
