import type { Insets } from './layout';

/**
 * The least kept free at the bottom. Inside an app's web view the home bar can lie
 * over the page while env() still reports nothing.
 */
export const MIN_BOTTOM = 14;

/** env() is only readable through a real property, so a hidden element carries it. */
export function createInsetProbe(ui: HTMLElement) {
  const probe = document.createElement('div');
  probe.style.cssText = 'position:fixed;visibility:hidden;pointer-events:none;padding:var(--sat) var(--sar) var(--sab) var(--sal)';
  ui.appendChild(probe);
  const insets: Insets = { top: 0, right: 0, bottom: 0, left: 0 };
  return {
    read(): Insets {
      const css = getComputedStyle(probe);
      insets.top = parseFloat(css.paddingTop) || 0;
      insets.right = parseFloat(css.paddingRight) || 0;
      insets.bottom = Math.max(MIN_BOTTOM, parseFloat(css.paddingBottom) || 0);
      insets.left = parseFloat(css.paddingLeft) || 0;
      return insets;
    },
    remove: () => probe.remove(),
  };
}
