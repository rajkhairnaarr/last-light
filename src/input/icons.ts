import type { ButtonId } from './layout';

const svg = (body: string, box = '0 0 32 32') => `<svg viewBox="${box}" aria-hidden="true">${body}</svg>`;

/** The attack button with the sword in hand: blade, guard, grip and pommel. */
export const SWORD_ICON = svg('<path class="fill" d="M27 4v5L14.5 21.5l-4-4L23 5z"/><path d="M7 16l9 9M11.5 20.5l-5 5M5.5 25.5l1 1"/>');

export const ICONS: Record<ButtonId, string> = {
  // A round leaving the muzzle.
  fire: svg('<path class="fill" d="M11 27V14c0-4 2-8 5-10 3 2 5 6 5 10v13z"/><path d="M11 22h10"/>'),
  aim: svg('<circle cx="16" cy="16" r="9"/><path d="M16 2v8M16 22v8M2 16h8M22 16h8"/>'),
  reload: svg('<path d="M25 11a10 10 0 1 0 1 8"/><path d="M26 4v8h-8"/>'),
  crouch: svg('<path d="M7 7l9 9 9-9M7 15l9 9 9-9M8 29h16"/>'),
  jump: svg('<path d="M7 16l9-9 9 9M7 24l9-9 9 9M8 29h16"/>'),
  pause: svg('<path d="M11 7v18M21 7v18"/>'),
  swap: svg('<path class="fill" d="M3 9h34l2-3h4v7h7v4H39l-3 3h-8l-3 7h-6l2-8h-6l-3 3H3l3-7H3z"/><path d="M52 8a10 10 0 0 1 2 13m0 0 3-4m-3 4-5-2"/>', '0 0 64 32'),
};
