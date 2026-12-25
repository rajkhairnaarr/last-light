/** The captions and the title, set in Cinzel on a page of their own and returned as transparent PNGs. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const ramp = (x, a, b) => { const k = Math.max(0, Math.min(1, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

export async function createWords(browser, fonts, W, H) {
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  const face = (weight) => `@font-face{font-family:Cinzel;font-weight:${weight};src:url(data:font/woff2;base64,${readFileSync(join(fonts, `cinzel-latin-${weight}-normal.woff2`)).toString('base64')}) format('woff2')}`;
  await page.setContent(`<style>${face(700)}${face(900)}
    html,body{margin:0;background:transparent;overflow:hidden;width:${W}px;height:${H}px;font-family:Cinzel}
    div{position:absolute;left:0;right:0;text-align:center;white-space:nowrap;line-height:1.2;opacity:0}
    .say{top:70%;font-weight:700;font-size:${H * 0.082}px;color:#f3ead8;text-shadow:0 0 .12em #000b,0 0 .55em #000d,0 0 1.3em #000a}
    #title{top:56%;font-weight:900;font-size:${H * 0.17}px;letter-spacing:.1em;text-indent:.1em;transform-origin:50% 55%}
    #title span{position:absolute;left:0;right:0;top:0}
    #glow{color:#ffb646;filter:blur(${H * 0.028}px);opacity:.85}
    #dark{color:#0000;text-shadow:0 .02em .12em #000a,0 0 .5em #0008}
    #stone{color:transparent;-webkit-background-clip:text;background-clip:text}
    #small{top:81%;font-weight:700;font-size:${H * 0.044}px;letter-spacing:.3em;text-indent:.3em;color:#f3ead8;text-shadow:0 0 .2em #000c,0 0 1em #000c}
  </style><div class="say" id="say"></div><div id="title"><span id="dark">LAST LIGHT</span><span id="glow">LAST LIGHT</span><span id="stone">LAST LIGHT</span></div><div id="small"></div>`);
  await page.evaluate(() => Promise.all(['700 40px Cinzel', '900 40px Cinzel'].map((f) => document.fonts.load(f))).then(() => document.fonts.ready));

  /** What shows at time `t` of a shot, or null. */
  const state = (shot, t) => {
    const lines = !shot.say ? [] : Array.isArray(shot.say[0]) ? shot.say : [shot.say];
    let say = null, title = null;
    for (const [text, from, to] of lines) {
      const fade = Math.min(0.55, (to - from) / 3), a = ramp(t, from, from + fade) * (1 - ramp(t, to - fade, to));
      if (a > 0.004) say = { text, a, space: 0.34 * (1 + (0.07 * (t - from)) / (to - from)) };
    }
    if (shot.title) {
      const [from, to] = shot.title, k = Math.max(0, t - from), a = ramp(t, from - 0.02, from + 0.6) * (1 - ramp(t, to - 0.5, to));
      if (a > 0.004) title = { a, scale: 1 + 0.06 * (1 - ramp(k, 0, 2.6)), sweep: -20 + 140 * ramp(k, 0.5, 2.3), small: a * ramp(k, 1.2, 1.9), text: shot.small ?? 'Play free in your browser' };
    }
    return say || title ? { say, title } : null;
  };

  return {
    async overlay(shot, t) {
      const s = state(shot, t);
      if (!s) return null;
      await page.evaluate(({ say, title }) => {
        const $ = (id) => document.getElementById(id);
        $('say').style.opacity = say?.a ?? 0;
        if (say) { $('say').textContent = say.text; $('say').style.letterSpacing = `${say.space}em`; $('say').style.textIndent = `${say.space}em`; }
        $('title').style.opacity = title?.a ?? 0;
        $('small').style.opacity = title?.small ?? 0;
        if (!title) return;
        $('small').textContent = title.text;
        $('title').style.transform = `scale(${title.scale})`;
        const x = title.sweep;
        $('stone').style.backgroundImage = `linear-gradient(105deg, #fff0 ${x - 12}%, #fffdf4e6 ${x}%, #fff0 ${x + 12}%), linear-gradient(180deg, #b98532 18%, #d9ab55 40%, #f4dca2 62%, #fff6df 84%)`;
        $('stone').style.height = '1.2em';
      }, s);
      return page.screenshot({ omitBackground: true });
    },
    close: () => page.close(),
  };
}
