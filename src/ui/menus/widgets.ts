/** Thumb-sized controls. Native buttons and range inputs, so keyboard and screen readers come with them. */
export function el<K extends keyof HTMLElementTagNameMap>(tag: K, className = '', text = ''): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

export function button(label: string, onClick: () => void, className = ''): HTMLButtonElement {
  const b = el('button', `menu-btn ${className}`.trim(), label);
  b.type = 'button';
  b.addEventListener('click', onClick);
  return b;
}

export interface Row {
  readonly el: HTMLElement;
  /** Re-reads the value. A reason disables the row and is shown in place of the hint. */
  sync(reason?: string | null, note?: string): void;
}

let ids = 0;
function row(kind: string, label: string, hint: string) {
  const root = el('div', `menu-row menu-${kind}`);
  const text = el('div', 'menu-text');
  const name = el('span', 'menu-label', label);
  const small = el('span', 'menu-hint', hint);
  name.id = `menu-l${++ids}`;
  small.id = `menu-h${ids}`;
  text.append(name, small);
  root.append(text);
  const describe = (control: Element) => {
    control.setAttribute('aria-labelledby', name.id);
    control.setAttribute('aria-describedby', small.id);
  };
  const state = (reason: string | null | undefined, note: string | undefined) => {
    small.textContent = reason || note || hint;
    small.hidden = !small.textContent;
    root.classList.toggle('off', !!reason);
  };
  return { root, describe, state };
}

export function slider(o: {
  key: string; label: string; hint?: string; min: number; max: number; step: number;
  get(): number; set(v: number): void; format(v: number): string; bounds?(): [number, number];
}): Row {
  const r = row('slider', o.label, o.hint ?? '');
  const value = el('output', 'menu-value');
  const input = el('input', 'menu-range');
  input.type = 'range';
  input.dataset.setting = o.key;
  input.step = String(o.step);
  r.describe(input);
  r.root.append(value, input);
  const show = () => {
    const v = Number(input.value);
    value.textContent = o.format(v);
    input.setAttribute('aria-valuetext', o.format(v));
    const span = Number(input.max) - Number(input.min);
    input.style.setProperty('--fill', `${span > 0 ? ((v - Number(input.min)) / span) * 100 : 100}%`);
  };
  input.addEventListener('input', () => { o.set(Number(input.value)); show(); });
  return {
    el: r.root,
    sync(reason, note) {
      const [min, max] = o.bounds?.() ?? [o.min, o.max];
      input.min = String(min);
      input.max = String(max);
      input.value = String(o.get());
      input.disabled = !!reason;
      r.state(reason, note);
      show();
    },
  };
}

export function toggle(o: { key: string; label: string; hint?: string; get(): boolean; set(v: boolean): void }): Row {
  const r = row('toggle', o.label, o.hint ?? '');
  const b = el('button', 'menu-switch');
  b.type = 'button';
  b.dataset.setting = o.key;
  b.setAttribute('role', 'switch');
  b.append(el('i'));
  r.describe(b);
  r.root.append(b);
  b.addEventListener('click', () => o.set(!o.get()));
  // The whole row is the target.
  r.root.addEventListener('click', (e) => { if (!b.disabled && !b.contains(e.target as Node)) b.click(); });
  return {
    el: r.root,
    sync(reason, note) {
      b.disabled = !!reason;
      b.setAttribute('aria-checked', String(!reason && o.get()));
      r.state(reason, note);
    },
  };
}

export function segmented<T extends string>(o: {
  key: string; label: string; hint?: string; options: readonly [T, string][]; get(): T; set(v: T): void;
}): Row {
  const r = row('segmented', o.label, o.hint ?? '');
  const group = el('div', 'menu-segments');
  group.setAttribute('role', 'radiogroup');
  group.dataset.setting = o.key;
  r.describe(group);
  const buttons = o.options.map(([v, text]) => {
    const b = el('button', 'menu-segment', text);
    b.type = 'button';
    b.dataset.value = v;
    b.setAttribute('role', 'radio');
    b.addEventListener('click', () => o.set(v));
    group.append(b);
    return b;
  });
  group.addEventListener('keydown', (e) => {
    const step = e.code === 'ArrowRight' || e.code === 'ArrowDown' ? 1 : e.code === 'ArrowLeft' || e.code === 'ArrowUp' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const i = (buttons.indexOf(e.target as HTMLButtonElement) + step + buttons.length) % buttons.length;
    buttons[i].focus();
    buttons[i].click();
  });
  r.root.append(group);
  return {
    el: r.root,
    sync(reason, note) {
      const now = o.get();
      for (const b of buttons) {
        const on = b.dataset.value === now;
        b.setAttribute('aria-checked', String(on));
        b.tabIndex = on ? 0 : -1;
        b.disabled = !!reason;
      }
      r.state(reason, note);
    },
  };
}
