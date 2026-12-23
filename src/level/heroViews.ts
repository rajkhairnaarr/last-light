import type { HeroView } from '../core/types';

/** Eye positions are 1.65 m above ground a player can stand on. */
export const HERO_VIEWS: HeroView[] = [
  { id: 'spawn', title: 'Spawn, aft deck', position: [2.9, 4.85, 28.6], target: [-0.4, 8.8, 0], subject: 'Ship superstructure as a black mass against the sunlit canyon gap' },
  { id: 'foredeck-entrance', title: 'Onto the foredeck', position: [-3.5, 7.85, -1.2], target: [-2.0, 7.2, -24], subject: 'Foremast with its lamp, seen from the top of the fore stair' },
  { id: 'foredeck-fight', title: 'Foredeck fight', position: [2.9, 4.85, -15.2], target: [1.5, 4.75, -25], subject: 'Enemy line in front of bright haze between cargo cover' },
  { id: 'dock-entrance', title: 'Gangway to the dock', position: [11.4, 3.94, 7], target: [28, 4.6, 4.4], subject: 'Outpost hut with its lamps, cliff behind' },
  { id: 'dock-fight', title: 'Dock outpost fight', position: [24.4, 3.25, 16.8], target: [22.0, 3.5, -2], subject: 'Enemies silhouetted between hut and containers, ship behind' },
  { id: 'shore-entrance', title: 'Down to the shoreline', position: [21.4, 3.1, -17.4], target: [25.4, 7.2, -38], subject: 'Sea arch, lit from the side' },
  { id: 'shore-fight', title: 'Shoreline fight', position: [34.2, 3.66, -24.4], target: [26.6, 4.6, -36], subject: 'Enemies on wet rock against the glitter path' },
  { id: 'extraction', title: 'Extraction', position: [17.2, 2.4, -47.6], target: [15.2, 3.4, -60], subject: 'Extraction boat with orange beacon on the sun path' },
];
