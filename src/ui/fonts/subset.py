# Writes fonts.css: Cinzel cut down to the characters the headings and story use, inline,
# because the web address serves no font files. Needs: pip install fonttools brotli
import base64
from pathlib import Path
from fontTools.subset import Options, Subsetter, load_font, save_font
import io, string

HERE = Path(__file__).parent
TEXT = string.ascii_letters + string.digits + ".,'!?:- "
css = ['/* Cinzel, Copyright 2020 The Cinzel Project Authors, SIL OFL 1.1: see LICENSE. Made by subset.py. */']
for weight in (700, 900):
    options = Options(flavor='woff2', hinting=False, desubroutinize=True, name_IDs=[0, 1, 2, 3, 4, 5, 6, 13, 14])
    font = load_font(HERE / f'cinzel-latin-{weight}-normal.woff2', options)
    subsetter = Subsetter(options)
    subsetter.populate(text=TEXT)
    subsetter.subset(font)
    out = io.BytesIO()
    save_font(font, out, options)
    print(weight, len(out.getvalue()), 'bytes')
    data = base64.b64encode(out.getvalue()).decode()
    css.append(f"@font-face {{ font-family: 'LL Cinzel'; font-weight: {weight}; font-display: swap; src: url(data:font/woff2;base64,{data}) format('woff2'); }}")
css.append(":root { --font-cut: 'LL Cinzel', 'Trajan Pro', Georgia, serif; }")
(HERE / 'fonts.css').write_text('\n'.join(css) + '\n')
