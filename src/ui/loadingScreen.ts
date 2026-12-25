import './fonts/fonts.css';
import './loadingScreen.css';

export interface LoadingScreen {
  progress(fraction: number, label: string): void;
  fail(message: string): void;
  done(): Promise<void>;
}

const FADE_MS = 450;

export function createLoadingScreen(ui: HTMLElement): LoadingScreen {
  const shot = new URLSearchParams(location.search).has('shot');
  const el = (tag: string, className: string, text = ''): HTMLElement => {
    const node = document.createElement(tag);
    node.className = className;
    node.textContent = text;
    return node;
  };
  const root = el('div', 'll-loading');
  const title = el('h1', 'll-loading-title', 'LAST LIGHT');
  const track = el('div', 'll-loading-track');
  const bar = el('div', 'll-loading-bar');
  const label = el('p', 'll-loading-label', 'Loading');
  const retry = el('button', 'll-loading-retry', 'Retry') as HTMLButtonElement;
  track.setAttribute('role', 'progressbar');
  track.setAttribute('aria-valuemin', '0');
  track.setAttribute('aria-valuemax', '100');
  label.setAttribute('aria-live', 'polite');
  retry.type = 'button';
  retry.hidden = true;
  // A fresh page is the one retry that is safe whatever step failed. Finished downloads are cached.
  retry.addEventListener('click', () => location.reload());
  track.append(bar);
  root.append(title, track, label, retry);
  ui.appendChild(root);
  // The other weight is wanted later: have it ready, so the first story line is measured in its own letters.
  void document.fonts?.load('700 16px "LL Cinzel"').catch(() => {});

  let shown = 0;
  let failed = false;

  return {
    progress(fraction, text) {
      if (failed) return;
      shown = Math.max(shown, Math.min(1, fraction || 0));
      bar.style.transform = `scaleX(${shown})`;
      track.setAttribute('aria-valuenow', String(Math.round(shown * 100)));
      if (text) label.textContent = text;
    },
    fail(message) {
      failed = true;
      console.error(message);
      root.classList.add('ll-failed');
      root.classList.remove('ll-done');
      label.textContent = message;
      label.setAttribute('role', 'alert');
      retry.hidden = false;
      if (!root.isConnected) ui.appendChild(root);
    },
    done() {
      if (failed) return Promise.resolve();
      this.progress(1, '');
      if (shot) { root.remove(); return Promise.resolve(); }
      root.classList.add('ll-done');
      return new Promise((resolve) => setTimeout(() => { root.remove(); resolve(); }, FADE_MS));
    },
  };
}
