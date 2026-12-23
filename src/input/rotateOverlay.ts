/** "Rotate your phone". The pause menu under it belongs to src/ui/menus. */
export function createRotateOverlay(ui: HTMLElement) {
  const el = document.createElement('div');
  el.className = 'ctl-screen ctl-rotate';
  el.hidden = true;
  el.setAttribute('role', 'alert');
  el.innerHTML = '<svg viewBox="0 0 64 64" aria-hidden="true"><rect x="20" y="8" width="24" height="44" rx="4"/><path d="M50 40c6 8 2 18-12 18m0 0 5-5m-5 5 5 5"/></svg><strong>Rotate your phone</strong>';
  ui.appendChild(el);
  return {
    show(portrait: boolean) { el.hidden = !portrait; },
    dispose() { el.remove(); },
  };
}
