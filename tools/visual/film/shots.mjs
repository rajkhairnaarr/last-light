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
const SQUAD = [[0.6, -19, 3.14], [-1.5, -20.6, 3.14], [2.7, -20.6, 3.14], [0.6, -23.4, 3.14], [-1.5, -25.2, 3.14], [2.7, -25.2, 3.14], [0.6, -27.4, 3.14]];
const GRID = [-1.9, 0.6, 3.1].flatMap((x) => [-18, -22.4, -26.8].map((z) => [x, z, 3.14]));
const ROW = [[-0.3, -18.6, 3.14], [0.5, -19.1, 3.14], [1.3, -19.6, 3.14], [2.1, -20.1, 3.14], [2.9, -20.6, 3.14]];
const STUCK = { path: [[0.6, 4.13, -17.6]], dir: [[0.1, -1, 0.05]] };
export const SHOTS = [
  // 1. Dread. Over black water, toward what burns.
  { id: 'sea', sec: 3.7, samples: 5, fov: [[0, 58], [3.7, 46]], fadeIn: 1.0, roll: [-4, 0], bolt: [[2.0, 1.5, 0.35]], shake: { pos: 0.05, deg: 0.12, hz: 0.8 },
    cam: [[0, -130, 1.2, -66], [1.8, -148, 1.7, -64], [3.7, -170, 5.5, -61]], look: [[0, -340, 30, -46], [3.7, -340, 46, -42]] },
  { id: 'city', sec: 3.7, samples: 5, fov: 34, bolt: [[0.9, 1.52, 0.3], [2.6, 1.36, 0.7]], say: ['THE WORLD ENDED', 0.8, 3.5], cam: [[-176, 10, -52], [-181, 13, -66]], look: [[-342, 52, -42], [-342, 56, -42]] },
  { id: 'above', sec: 2.7, samples: 5, fov: 40, ease: 'inout', robots: GRID, roll: [[0, 30], [2.7, 4]], cam: [[0.9, 40, -24.5], [0.7, 23.5, -23.5]], look: [[0.9, 3, -24.52], [0.7, 3, -23.52]] },
  { id: 'boot', sec: 1.8, fov: 40, robots: [[0.55, -18.55, 3.14], [-1.5, -21, 3.14], [2.7, -21, 3.14], [0.6, -24, 3.14]], march: 1.1, lens: 0.02, samples: 11, focus: [[0, 1.8], [0.9, 1.3], [1.5, 4.6]], shake: { pos: 0.006, deg: 0.15, hz: 1.4, hits: [[0.66, 0.35], [1.2, 0.3]] },
    cam: [[-0.05, 3.32, -16.2], [0.0, 3.34, -16.05]], look: [[0.75, 3.62, -18.4], [0.7, 3.85, -19]] },
  { id: 'row', sec: 1.8, fov: 22, robots: ROW, aim: 0, lens: 0.018, samples: 11, focus: [[0, 1.3], [0.5, 1.3], [1.5, 3.4]], cam: [[-1.35, 4.78, -17.5], [-1.0, 4.8, -17.75]], look: [[1.5, 4.72, -19.75], [1.6, 4.74, -19.75]] },
  { id: 'eye', sec: 1.2, fov: [[0, 30], [1.2, 17]], ease: 'in', robots: [[0.6, -19, 3.14], [-1.5, -21, 3.14], [2.7, -21, 3.14]], aim: 0, lens: 0.02, samples: 9, focus: 1.1, roll: [0, 5], cam: [[0.66, 4.78, -17.2], [0.62, 4.82, -17.8]], look: [[0.6, 4.84, -19], [0.6, 4.86, -19]] },
  { id: 'colossus', sec: 3.4, samples: 5, fov: [[0, 21], [3.4, 27]], bolt: [[1.6, 1.1, 0.5]], cam: [[34, 6, -57], [26, 9, -61]], look: [[-216, 118, -146], [-216, 138, -146]] },
  { id: 'face', sec: 2.0, grade: { gain: 0.72 }, samples: 5, fov: [[0, 32], [2, 24]], bolt: [[0.35, 1.2, 0.2], [1.3, 0.95, 0.6]], roll: [-6, -2], cam: [[-122, 118, -86], [-130, 124, -92]], look: [[-216, 160, -142], [-216, 164, -142]] },
  // 2. Something falls.
  { id: 'fall', sec: 2.2, fov: [[0, 34], [1.4, 40], [2.2, 62]], samples: 10, cam: [[-7, 2.2, -50], [-7, 2.0, -48]], look: 'sword', roll: [8, -8], shake: { pos: 0.04, deg: 0.4, hz: 2.4, hits: [[1.75, 1]] },
    sword: { scale: 13, trailing: 0.8, path: [[-0.4, -44, 150, -150], [0.9, -26, 84, -104], [1.75, -11, 30, -64], [2.3, 0, 2, -38]], dir: [[0.32, -0.84, 0.45]], roll: [[0, 0], [2.2, 6]] } },
  { id: 'chase', sec: 1.6, fov: [[0, 70], [1.6, 84]], shake: { pos: 0.05, deg: 0.5, hz: 3 }, cam: [[0, 2.2, 74, -62], [1.6, 1.2, 9.4, -20.4]], look: [[0, 0.9, 40, -42], [1.6, 0.6, 3, -17]], robots: SQUAD.slice(3),
    sword: { scale: 3, trailing: 0, path: [[-0.3, 1.2, 77, -63.5], [0, 1.1, 67.5, -58], [1.6, 0.7, 5.2, -18.2], [1.7, 0.7, 2, -16.5]], dir: [[-0.05, -0.93, 0.37]], roll: [[0, 0], [1.6, 5]] } },
  { id: 'land', sec: 3.0, fov: [[0, 46], [0.6, 46], [3, 38]], slow: 0.55, robots: [[-1.7, -23.3, 3.14], [0.5, -24.9, 3.14], [2.7, -23.3, 3.14], [-0.7, -27.3, 3.14], [1.9, -27.3, 3.14]], lens: 0.012, samples: 9, focus: [[0, 2.2], [1.7, 2.2], [2.4, 6.6]], roll: [-6, -3],
    shake: { pos: 0.01, deg: 0.2, hz: 1.4, hits: [[0.5, 1.4]] }, cam: [[1.75, 3.42, -16.8], [1.45, 3.5, -16.65]], look: [[0.62, 4.15, -19.9], [0.6, 4.25, -20.3]],
    sword: { trailing: 0.6, path: [[0.1, 0.3, 24, -21.3], [0.47, 0.58, 5.4, -19.05], [0.5, 0.6, 4.13, -18.9], [0.52, 0.6, 4.13, -18.9], [0.54, 0.6, 4.13, -18.9], [3, 0.6, 4.13, -18.9]], dir: [[0.1, -1, 0.05]] } },
  { id: 'shoulder', sec: 1.8, fov: 30, robots: [[0.1, -21.4, 3.14], [1.75, -21.9, 3.14]], lens: 0.016, samples: 20, focus: [[0, 1.6], [0.7, 1.6], [1.3, 5.3]], cam: [[0.9, 5.05, -23.2], [1.05, 5.05, -22.9]], look: [[0.62, 4.2, -17.6], [0.62, 4.2, -17.6]], sword: STUCK },
  // 3. Violence.
  { id: 'army', sec: 1.4, fov: 40, robots: SQUAD.map(([x, z, y]) => [x, z - 2.5, y]), march: 1.4, roll: [11, 7], shake: { pos: 0.02, deg: 0.35, hz: 2.2 }, cam: [[-0.5, 3.4, -16.9], [-0.3, 3.42, -17.1]], look: [[0.7, 4.55, -21.9], [0.7, 4.6, -21.9]], lens: 0.015, samples: 9, focus: 4.2 },
  { id: 'rise', sec: 1.4, fov: 50, slow: 0.7, samples: 9, robots: SQUAD.slice(1, 4).map(([x, z, y]) => [x, z - 1.3, y]), kill: [[1.12, 0]], cam: [[1.5, 3.5, -16.65], [1.1, 3.55, -16.6]], look: [[0.3, 4.15, -19.3], [-0.4, 4.2, -19.7]], shake: { pos: 0.01, deg: 0.2, hz: 2, hits: [[0.4, 0.6], [1.12, 0.6]] },
    sword: { trailing: 0.4, path: [[0, 0.6, 4.13, -18.9], [0.35, 0.6, 4.13, -18.9], [0.7, 0.1, 4.45, -18.8], [0.92, -0.3, 4.5, -19.1], [1.12, -1.2, 4.5, -21.2], [1.4, -2.4, 4.6, -25.3]], dir: [[0, 0.1, -1, 0.05], [0.38, 0.1, -1, 0.05], [0.7, -0.9, -0.1, 0.3], [0.92, -0.4, 0.15, -0.9], [1.4, -0.3, 0.1, -1]] } },
  { id: 'slice', sec: 2.0, samples: 9, fov: 32, slow: 0.35, robots: [[0.6, -20, 3.14], [0.7, -24.5, 3.14]], kill: [[0.8, 0]], cam: [[4.6, 4.2, -18.6], [4.4, 4.35, -20.2]], look: [[0.7, 4.3, -19.6], [0.6, 4.25, -20.1]], lens: 0.03, focus: [0.6, 4.3, -20], shake: { pos: 0.01, deg: 0.15, hz: 1.2, hits: [[0.8, 0.7]] },
    sword: { trailing: 0.5, path: [[0, 1.6, 5.9, -16.6], [0.5, 1.4, 5.3, -18.6], [0.8, 0.9, 4.5, -19.4], [1.1, -0.2, 3.9, -20.0], [2, -1.6, 4.2, -22]], dir: [[0, 0.3, 0.9, 0.4], [0.5, 0.2, 0.7, -0.6], [0.8, -0.3, -0.05, -1], [1.1, -0.9, -0.4, -0.2], [2, -0.6, 0.2, -0.8]] } },
  { id: 'streak', sec: 1.4, fov: 44, samples: 9, robots: [[-0.9, -21.3, 3.14], [-1.0, -24.5, 3.14], [-0.9, -27.7, 3.14], [2.7, -23.3, 3.14], [2.7, -27.3, 3.14]], roll: [-8, 6], kill: [[0.35, 2], [0.5, 1], [0.68, 0]], shake: { pos: 0.01, deg: 0.2, hz: 2, hits: [[0.68, 0.8]] },
    cam: [[-0.2, 3.7, -16.9], [-0.1, 3.75, -17.1]], look: [[-0.8, 4.4, -23.3], [-0.8, 4.4, -23.3]],
    sword: { scale: 1.3, spin: 1.6, trailing: 0.4, path: [[0, -1.6, 5.4, -35.3], [0.35, -0.8, 4.6, -27.5], [0.5, -1.2, 4.5, -24.3], [0.68, -0.8, 4.5, -21.1], [0.95, -1.2, 4.3, -16.3], [1.4, -1.6, 4.4, -11.3]], dir: [[0.9, 0.3, 0.3]] } },
  { id: 'orbit', sec: 1.8, samples: 9, fov: 42, slow: 0.3, robots: [[0.6, -20.5, 3.14], [-1.8, -24, 3.14], [2.9, -24.4, 3.14]], kill: [[0.7, 0]], cam: [[-2.4, 3.6, -18.8], [-0.6, 3.8, -17.2], [2, 4.2, -17.2], [3.7, 4.7, -18.9]], look: [[0.6, 4.35, -20.5], [0.6, 4.3, -20.4]], roll: [8, -6], shake: { hits: [[0.7, 0.6]] },
    sword: { trailing: 0.5, path: [[0, 2.6, 5.2, -21.8], [0.5, 1.7, 4.8, -20.9], [0.7, 0.8, 4.5, -20.0], [0.95, -0.6, 4.2, -19.8], [1.8, -2, 4.6, -20.8]], dir: [[0, 0.8, 0.6, -0.2], [0.5, 0.7, 0.3, 0.5], [0.7, -0.1, 0.1, -1], [0.95, -1, 0, -0.3], [1.8, -0.7, 0.6, -0.4]] } },
  { id: 'duel', sec: 1.6, eye: [0.6, 5.4, -10], yaw: 0, pitch: -0.05, air: 1, robots: [[0.6, -18, 3.14], [-1.8, -21, 3.14], [2.8, -22, 3.14], [0.4, -26, 3.14]], fight: 0.28 },
  { id: 'skim', sec: 1.6, fov: 50, shake: { pos: 0.05, deg: 0.5, hz: 3 }, roll: [[0, 16], [1.6, -18]], cam: [[0, -3.5, 1.9, -43], [0.8, -8.5, 2.1, -61], [1.6, -17, 2.8, -78]], look: 'sword',
    sword: { scale: 2.4, trailing: 0.35, path: [[-0.2, -3.4, 2.0, -43], [0.8, -9.3, 1.9, -65.5], [1.6, -18.6, 3.0, -82.6]], dir: [[0, -0.5, 0.25, -0.8], [1.6, -0.75, 0.3, -0.6]], roll: [[0, 0], [1.6, 9]] } },
  { id: 'ring', sec: 1.4, fov: [[0, 60], [1.4, 78]], cam: [[0, -20, 24.8, -61.5], [1.4, -34, 27.4, -81.8]], look: [[-35, 27.6, -84], [-37, 28, -87]], shake: { pos: 0.04, deg: 0.4, hz: 3 }, },
  { id: 'fingers', sec: 1.8, samples: 11, fov: [[0, 62], [1.8, 74]], roll: [[0, 0], [0.9, -18], [1.8, 6]], cam: [[-12, 20, -82], [-22, 40, -108], [-37, 56, -121]], look: [[-20, 42, -127], [-26, 52, -134], [-110, 66, -150]] },
  { id: 'fly', sec: 1.8, fov: 74, cam: [[-96, 60, -40], [-150, 104, -84], [-176, 152, -112]], look: [[-216, 120, -142], [-216, 150, -142], [-216, 168, -142]], roll: [[0, 18], [1.8, -8]], bolt: [[0.6, 1.0, 0.4]] },
  // 4. Hope.
  { id: 'palm', sec: 4.7, samples: 5, fov: [[0, 44], [4.7, 36]], ease: 'inout', grade: { gain: 0.88 }, say: ['ONE LIGHT LEFT', 1.2, 4.6], cam: [[0, -20, 150, -70], [4.7, -19.5, 118, -88]], look: [[-19, 26, -119], [-19, 30, -121]], roll: [7, -4] },
  { id: 'title', sec: 5.6, samples: 5, title: [0.05, 5.6], small: 'Play free in your browser', bolt: [[0.05, 1.25, 0.6], [2.7, 1.5, 0.3]], fadeOut: 1.0, fov: [[0, 60], [5.6, 54]], cam: [[-70, 34, -92], [-77, 38, -94]], look: [[-216, 98, -128], [-216, 104, -128]] },
];
