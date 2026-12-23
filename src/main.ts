import { registerServiceWorker } from './assets/pwa';
import { compose } from './game/compose';
import { createLoadingScreen } from './ui/loadingScreen';

const canvas = document.getElementById('view') as HTMLCanvasElement;
const ui = document.getElementById('ui') as HTMLElement;
const loading = createLoadingScreen(ui);

compose(canvas, ui, loading)
  .then((engine) => {
    engine.start();
    void registerServiceWorker();
  })
  .catch((e: unknown) => {
    console.error(e);
    if (window.__game) window.__game.error = String(e);
    loading.fail(e instanceof Error ? e.message : String(e));
  });

window.addEventListener('hashchange', () => location.reload());
