import type { GameContext, System } from '../../core/types';
import { requestGyroPermission } from '../../input/gyro';
import { createInsetProbe } from '../../input/insets';
import { createButtonEditor } from './buttonEditor';
import { credits } from './credits';
import { hasSavedRun, placeRun } from './run';
import { createSettingsScreen } from './settingsScreen';
import { createTitleCamera } from './titleCamera';
import { button, el } from './widgets';
import './menus.css';

type Screen = 'none' | 'title' | 'pause' | 'settings' | 'editor' | 'credits' | 'won';

export function createMenus(ctx: GameContext): { system: System; open(): void } {
  const root = el('div', 'menu-root');
  const curtain = el('div', 'menu-curtain');
  root.append(curtain);
  const probe = createInsetProbe(ctx.ui);
  const touch = () => ctx.input.device === 'touch';

  let screen: Screen = 'none';
  /** Which menu the player is in: decides where Back leads. */
  let family: 'title' | 'pause' | 'won' | null = null;
  let keyboard = false;

  /* ---------- title ---------- */
  const title = el('div', 'menu-screen menu-title');
  const titleColumn = el('div', 'menu-column');
  const heading = el('h1', '', 'LAST LIGHT');
  const resumeRun = button('Continue', () => start(true), 'primary');
  const play = button('Play', () => {
    if (hasSavedRun(ctx)) ask('Start a new run? The saved checkpoint will be lost.', 'New run', () => start(false));
    else start(false);
  });
  // No question asked: the saved run is left as it is.
  const roam = button('Free roam', () => start(false, true));
  const titleSettings = button('Settings', () => show('settings'));
  const titleCredits = button('Credits', () => show('credits'));
  titleColumn.append(heading, resumeRun, play, roam, titleSettings, titleCredits);
  title.append(titleColumn);
  title.setAttribute('role', 'dialog');
  title.setAttribute('aria-label', 'Last Light main menu');

  /* ---------- pause ---------- */
  const pause = el('div', 'menu-screen menu-pause');
  const pausePanel = el('div', 'menu-panel');
  pausePanel.setAttribute('role', 'dialog');
  pausePanel.setAttribute('aria-label', 'Paused');
  const resume = button('Resume', () => {
    wantGyro();
    ctx.state.setPaused(false);
    if (ctx.input.device === 'mouse') lockPointer();
  }, 'primary');
  const restart = button('Restart', () => {
    const go = () => {
      ctx.save.clearRun();
      placeRun(ctx, false);
      ctx.state.setPhase('playing');
      ctx.state.setPaused(false);
      fadeIn();
    };
    ask(hasSavedRun(ctx) ? 'Restart from the beginning? The saved checkpoint will be lost.' : 'Restart from the beginning?', 'Restart', go);
  });
  const pauseSettings = button('Settings', () => show('settings'));
  const quit = button('Quit to menu', () => {
    const leave = () => {
      placeRun(ctx, false);
      ctx.state.setPhase('menu');
      ctx.state.setPaused(false);
      fadeIn();
    };
    if (ctx.run?.roam) return ask('Quit to the menu?', 'Quit', leave);
    // In the closing scene the run is over and recorded: there is no checkpoint left to keep.
    const kept = ctx.state.phase === 'extraction' ? 'You made it out, and your time is saved.' : 'You keep your last checkpoint.';
    ask(`Quit to the menu? ${kept}`, 'Quit', leave);
  });
  pausePanel.append(el('h2', '', 'Paused'), resume, restart, pauseSettings, quit);
  pause.append(pausePanel);

  /* ---------- won ---------- */
  const won = el('div', 'menu-screen menu-won');
  const wonPanel = el('div', 'menu-panel');
  wonPanel.setAttribute('role', 'dialog');
  wonPanel.setAttribute('aria-label', 'You made it out');
  const results = el('dl', 'menu-results');
  const again = button('Play again', () => start(false), 'primary');
  const toMenu = button('Main menu', () => {
    placeRun(ctx, false);
    ctx.state.setPhase('menu');
    fadeIn();
  });
  const wonChoices = el('div', 'menu-choices');
  wonChoices.append(toMenu, again);
  wonPanel.append(el('h2', '', 'You made it out'), el('p', 'menu-won-line', 'The last light is yours to carry.'), results, wonChoices);
  won.append(wonPanel);
  const clock = (s: number) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function showResults(): void {
    const { run, save } = ctx, best = save.data.bestTime ?? run.time;
    results.replaceChildren();
    for (const [name, value] of [['Time', clock(run.time)], ['Best', best >= run.time ? `${clock(run.time)} new` : clock(best)], ['Robots', String(run.kills)], ['Deaths', String(run.deaths)]]) {
      const row = el('div');
      row.append(el('dt', '', name), el('dd', '', value));
      results.append(row);
    }
  }

  /* ---------- credits ---------- */
  const creditsScreen = el('div', 'menu-screen menu-credits');
  const creditsPanel = el('div', 'menu-panel');
  creditsPanel.setAttribute('role', 'dialog');
  creditsPanel.setAttribute('aria-label', 'Credits');
  const creditsHead = el('div', 'menu-head');
  const creditsBack = button('Back', () => back(), 'back');
  creditsHead.append(el('h2', '', 'Credits'), creditsBack);
  const creditsScroll = el('div', 'menu-scroll');
  creditsScroll.tabIndex = 0;
  const { assets, libraries } = credits();
  creditsScroll.append(el('p', '', 'Letters: Cinzel, The Cinzel Project Authors (SIL OFL 1.1)'));
  creditsScroll.append(el('h3', '', 'Textures and sky, from Poly Haven'));
  for (const a of assets) creditsScroll.append(el('p', '', `${a.name}: ${a.author} (${a.licence})`));
  creditsScroll.append(el('h3', '', 'Hands'), el('p', '', 'Generic hand, WebXR Input Profiles: Amazon (MIT)'));
  creditsScroll.append(el('h3', '', 'Code libraries'));
  for (const l of libraries) creditsScroll.append(el('p', '', l));
  creditsPanel.append(creditsHead, creditsScroll);
  creditsScreen.append(creditsPanel);

  /* ---------- settings and editor ---------- */
  const settings = createSettingsScreen(ctx, {
    insets: () => probe.read(),
    back: () => back(),
    editButtons: () => show('editor'),
    confirmReset: (run) => ask('Put every setting back to how it started?', 'Reset', run),
  });
  const editor = createButtonEditor(ctx, () => probe.read(), () => { show('settings'); if (keyboard) settings.edit.focus(); });

  /* ---------- confirm ---------- */
  const confirm = el('div', 'menu-screen menu-confirm');
  const confirmPanel = el('div', 'menu-panel');
  confirmPanel.setAttribute('role', 'alertdialog');
  confirmPanel.setAttribute('aria-modal', 'true');
  const message = el('p');
  message.id = 'menu-question';
  confirmPanel.setAttribute('aria-labelledby', message.id);
  let answer: (() => void) | null = null;
  let asker: HTMLElement | null = null;
  const cancel = button('Cancel', () => closeConfirm(true));
  const yes = button('', () => {
    const run = answer;
    closeConfirm(false);
    run?.();
  }, 'primary');
  const choices = el('div', 'menu-choices');
  choices.append(cancel, yes);
  confirmPanel.append(message, choices);
  confirm.append(confirmPanel);

  const screens: Record<Exclude<Screen, 'none'>, HTMLElement> = {
    title, pause, won, settings: settings.el, editor: editor.el, credits: creditsScreen,
  };
  for (const node of [...Object.values(screens), confirm]) {
    node.hidden = true;
    root.append(node);
  }

  function ask(text: string, action: string, run: () => void): void {
    message.textContent = text;
    yes.textContent = action;
    answer = run;
    asker = document.activeElement as HTMLElement | null;
    confirm.hidden = false;
    if (screen !== 'none') screens[screen].inert = true;
    if (keyboard || !touch()) cancel.focus({ preventScroll: true });
  }
  function closeConfirm(restoreFocus: boolean): void {
    if (confirm.hidden) return;
    confirm.hidden = true;
    answer = null;
    if (screen !== 'none') screens[screen].inert = false;
    if (restoreFocus && keyboard) asker?.focus({ preventScroll: true });
  }

  function primary(of: Screen): HTMLElement | null {
    if (of === 'title') return resumeRun.hidden ? play : resumeRun;
    if (of === 'pause') return resume;
    if (of === 'won') return again;
    if (of === 'settings') return settings.focus;
    if (of === 'editor') return editor.focus;
    return of === 'credits' ? creditsBack : null;
  }

  function show(next: Screen): void {
    closeConfirm(false);
    const active = document.activeElement as HTMLElement | null;
    if (active && root.contains(active)) active.blur();
    if (screen === 'editor') editor.cancel();
    const from = screen;
    screen = next;
    for (const [name, node] of Object.entries(screens)) {
      node.hidden = name !== next;
      node.inert = false;
    }
    // The touch controls follow this through CSS.
    if (next === 'none') delete ctx.ui.dataset.screen;
    else ctx.ui.dataset.screen = next;
    if (next === 'title') {
      const saved = hasSavedRun(ctx);
      resumeRun.hidden = !saved;
      play.classList.toggle('primary', !saved);
    }
    // There is nothing to restart in free roam.
    if (next === 'pause') restart.hidden = !!ctx.run?.roam;
    if (next === 'won') showResults();
    if (next === 'settings') {
      settings.sync();
      if (from !== 'editor') settings.top();
    }
    if (next === 'editor') editor.place();
    // Focus rings are for keys: a finger does not want one.
    if (keyboard || !touch()) primary(next)?.focus({ preventScroll: true });
  }

  function back(): void {
    if (!confirm.hidden) closeConfirm(true);
    else if (screen === 'editor') show('settings');
    else if (screen === 'settings' || screen === 'credits') show(family ?? 'none');
  }

  /* ---------- flow ---------- */
  const camera = createTitleCamera(ctx, curtain);

  function fadeIn(): void {
    curtain.classList.add('black');
    void curtain.offsetWidth;
    curtain.classList.remove('black');
  }

  /** iOS asks again in every new page, and only from a tap. */
  function wantGyro(): void {
    if (ctx.settings.values.gyro && !ctx.weapons.blade && touch()) void requestGyroPermission();
  }

  /** Both are refused by some browsers and frames: play on without them. */
  function goFullscreen(): void {
    if (!touch()) return;
    const lock = () => {
      const orientation = window.screen.orientation as ScreenOrientation & { lock?(o: string): Promise<void> };
      orientation?.lock?.('landscape').catch(() => {});
    };
    try {
      const page = document.documentElement;
      if (document.fullscreenElement) lock();
      else page.requestFullscreen?.({ navigationUI: 'hide' })?.then(lock).catch(() => {});
    } catch { /* not allowed here */ }
  }

  function lockPointer(): void {
    try {
      (ctx.canvas.requestPointerLock() as unknown as Promise<void> | undefined)?.catch?.(() => {});
    } catch { /* the next click on the view tries again */ }
  }

  function start(fromSave: boolean, roaming = false): void {
    goFullscreen();
    wantGyro();
    if (!fromSave && !roaming) ctx.save.clearRun();
    placeRun(ctx, fromSave, roaming);
    fadeIn();
    ctx.state.setPhase('playing');
    ctx.state.setPaused(false);
    if (ctx.input.device === 'mouse') lockPointer();
  }

  function sync(): void {
    if (ctx.params.shot !== null) return;
    const want = ctx.state.phase === 'menu' ? 'title' : ctx.state.paused ? 'pause' : ctx.state.phase === 'won' ? 'won' : null;
    if (want === family) return;
    family = want;
    if (want === 'title') camera.start();
    else camera.stop();
    show(want ?? 'none');
  }
  /** Nothing to steer in the closing scene. */
  const scene = () => root.parentElement?.classList.toggle('closing', ctx.state.phase === 'extraction');

  /* ---------- input guards ---------- */
  const offs: (() => void)[] = [];
  const on = (target: EventTarget, type: string, fn: (e: never) => void, capture = true) => {
    target.addEventListener(type, fn as EventListener, capture);
    offs.push(() => target.removeEventListener(type, fn as EventListener, capture));
  };
  // A multi-finger tap (the debug gesture) must never press a button.
  const fingers = new Set<number>();
  let several = false;
  on(root, 'pointerdown', (e: PointerEvent) => {
    keyboard = false;
    // A first finger means none is down, whatever pointerups went missing.
    if (e.isPrimary) fingers.clear();
    if (!fingers.size) several = false;
    fingers.add(e.pointerId);
    if (fingers.size > 1) several = true;
  });
  const gone = (e: PointerEvent) => { fingers.delete(e.pointerId); };
  on(window, 'pointerup', gone);
  on(window, 'pointercancel', gone);
  on(root, 'click', (e: MouseEvent) => {
    // detail is 0 for keyboard and scripted clicks.
    if (several && e.detail > 0 && screen !== 'editor') {
      e.stopPropagation();
      e.preventDefault();
    }
  });
  on(window, 'blur', () => { fingers.clear(); editor.cancel(); });

  on(window, 'keydown', (e: KeyboardEvent) => {
    keyboard = true;
    if (screen === 'none') return;
    if (e.code === 'Escape' || e.code === 'KeyP') {
      // Only the bare pause menu lets the key through, to resume.
      if (screen === 'pause' && confirm.hidden) return;
      e.stopImmediatePropagation();
      e.preventDefault();
      if (!e.repeat) back();
      return;
    }
    if ((screen === 'title' || screen === 'pause' || screen === 'won') && (e.code === 'ArrowDown' || e.code === 'ArrowUp')) {
      const list = [...(confirm.hidden ? screens[screen] : confirm).querySelectorAll<HTMLElement>('button:not([hidden])')];
      const i = list.indexOf(document.activeElement as HTMLElement);
      const step = e.code === 'ArrowDown' ? 1 : -1;
      list[i < 0 ? 0 : (i + step + list.length) % list.length]?.focus();
      e.preventDefault();
    }
  });

  const relayout = () => {
    if (screen === 'editor') editor.place();
    if (screen === 'settings') settings.sync();
  };

  const system: System = {
    name: 'menus',
    runsWhenPaused: true,
    init() {
      ctx.ui.appendChild(root);
      offs.push(
        ctx.events.on('state', sync),
        ctx.events.on('state', scene),
        ctx.events.on('quality', () => { if (screen === 'settings') settings.sync(); }),
        ctx.settings.onChange((key) => {
          // The player only moves the camera while playing: show a new field of view straight away.
          if (key === 'fov' && ctx.state.phase !== 'menu') {
            const fov = ctx.settings.values.fov;
            ctx.camera.fov = fov + (fov * 0.72 - fov) * ctx.player.aim;
            ctx.camera.updateProjectionMatrix();
          }
          if (screen === 'settings') settings.sync();
        }),
      );
      sync();
    },
    update(dt) {
      if (ctx.state.phase === 'menu') camera.update(dt);
      if (screen === 'settings') settings.update(dt);
    },
    resize: relayout,
    dispose() {
      for (const off of offs) off();
      probe.remove();
      root.remove();
      delete ctx.ui.dataset.screen;
    },
  };

  return {
    system,
    open() {
      // Set directly first: the state event alone would be missed if the phase were already 'menu'.
      ctx.state.setPhase('menu');
      sync();
    },
  };
}
