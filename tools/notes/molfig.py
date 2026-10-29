#!/usr/bin/env python3
"""Structure and reaction-scheme figures for the Learn cheat sheets (RDKit -> inline SVG).

    /opt/anaconda3/bin/python3 tools/notes/molfig.py tools/notes/mols/<id>.json

Writes tools/notes/sheets/figs/chem-<id>-mols.mjs exporting one `fig(svg(...), caption)` per entry of the spec.
Spec (JSON):  {"figures": {"name": {"w": 520, "caption": "KaTeX caption", "rows": [[item, ...], ...], "title": "optional"}}}
Items in a row, left to right:
  {"smi": "CCO", "label": "ethanol"}           one molecule (label under it, optional; "lab2" a second small line)
  {"arrow": "reagent|second line", "below": "conditions|more", "kind": "fwd" | "eq" | "none"}
  {"plus": 1}                                   a + sign
  {"text": "free text", "cls": "lbs"}           plain text (classes lb, lbs, lbb, lbr)
  {"gap": 12}                                   blank space
Every molecule is drawn at one fixed bond length so sizes match across a figure. Colour is the theme ink (var(--ink)).
A row wider than the figure is scaled down as a whole (printed text shrinks with it): keep rows within about 480 units for w=520.
"""
import json, re, sys, os
from rdkit import Chem
from rdkit.Chem.Draw import rdMolDraw2D

BOND = 11.0      # bond length in figure units
FONT = 6.2
CH = 3.55        # approximate width of one character of class lbs (7.6 px sans)
GAP = 5.0        # space between items


def esc(t):
    return t.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')


def mol_svg(smi):
    m = Chem.MolFromSmiles(smi)
    if m is None:
        raise SystemExit(f'bad SMILES: {smi}')
    d = rdMolDraw2D.MolDraw2DSVG(-1, -1)
    o = d.drawOptions()
    o.fixedBondLength = BOND
    o.fixedFontSize = int(FONT)
    o.bondLineWidth = 1.1
    o.multipleBondOffset = 0.16
    o.useBWAtomPalette()
    o.clearBackground = False
    o.padding = 0.04
    o.additionalAtomLabelPadding = 0.05
    d.DrawMolecule(m)
    d.FinishDrawing()
    s = d.GetDrawingText()
    mm = re.search(r"width='([\d.]+)px' height='([\d.]+)px' viewBox='([^']+)'", s)
    w, h = float(mm.group(1)), float(mm.group(2))
    inner = s.split('<!-- END OF HEADER -->', 1)[1].rsplit('</svg>', 1)[0]
    inner = inner.replace('#000000', 'var(--ink)')
    inner = re.sub(r"<rect[^>]*/>\s*", '', inner, count=1) if '<rect' in inner[:200] else inner
    return w, h, mm.group(3), inner


def lines_of(t):
    return t.split('|') if t else []


def layout_row(items):
    """Return (list of placed pieces, width, height). Pieces carry x offset and vertical centre 0."""
    pieces, x, top, bottom = [], 0.0, 0.0, 0.0
    for it in items:
        if 'smi' in it:
            w, h, vb, inner = mol_svg(it['smi'])
            lab = it.get('label', '')
            lab2 = it.get('lab2', '')
            lw = max(len(lab), len(lab2)) * CH
            cw = max(w, lw)
            pieces.append(dict(kind='mol', x=x + (cw - w) / 2, w=w, h=h, vb=vb, inner=inner, label=lab, lab2=lab2, cx=x + cw / 2))
            top = max(top, h / 2)
            bottom = max(bottom, h / 2 + (9 if lab else 0) + (8 if lab2 else 0))
            x += cw + GAP
        elif 'arrow' in it:
            kind = it.get('kind', 'fwd')
            up, dn = lines_of(it.get('arrow', '')), lines_of(it.get('below', ''))
            L = max([len(t) for t in up + dn] + [6]) * CH + 10
            L = max(L, 26)
            pieces.append(dict(kind='arrow', x=x, L=L, up=up, dn=dn, ak=kind))
            top = max(top, 3 + 8.6 * len(up))
            bottom = max(bottom, 3 + 8.6 * len(dn))
            x += L + GAP
        elif 'plus' in it:
            pieces.append(dict(kind='plus', x=x))
            x += 9 + GAP
        elif 'text' in it:
            ls = lines_of(it['text'])
            tw = max(len(t) for t in ls) * CH * (1.15 if it.get('cls') in ('lb', 'lbb', 'lbr') else 1)
            pieces.append(dict(kind='text', x=x, lines=ls, cls=it.get('cls', 'lbs'), w=tw))
            top = max(top, 4.3 * len(ls))
            bottom = max(bottom, 4.3 * len(ls))
            x += tw + GAP
        elif 'gap' in it:
            x += it['gap']
    return pieces, max(0.0, x - GAP), top, bottom


def render_row(pieces, y0):
    """pieces centred vertically at y0."""
    out = []
    for p in pieces:
        k = p['kind']
        if k == 'mol':
            out.append(f'<svg x="{p["x"]:.1f}" y="{y0 - p["h"] / 2:.1f}" width="{p["w"]:.1f}" height="{p["h"]:.1f}" viewBox="{p["vb"]}" overflow="visible">{p["inner"]}</svg>')
            yy = y0 + p['h'] / 2 + 8
            if p['label']:
                out.append(f'<text x="{p["cx"]:.1f}" y="{yy:.1f}" class="lbs" text-anchor="middle">{esc(p["label"])}</text>')
                yy += 8
            if p['lab2']:
                out.append(f'<text x="{p["cx"]:.1f}" y="{yy:.1f}" class="lbs" text-anchor="middle">{esc(p["lab2"])}</text>')
        elif k == 'arrow':
            x1, x2 = p['x'], p['x'] + p['L']
            ak = p['ak']
            if ak == 'eq':
                out.append(f'<path d="M{x1:.1f} {y0 - 2.2:.1f}L{x2:.1f} {y0 - 2.2:.1f}" class="ln2"/>')
                out.append(f'<polygon points="{x2:.1f},{y0 - 2.2:.1f} {x2 - 4.5:.1f},{y0 - 4.6:.1f} {x2 - 4.5:.1f},{y0 - 2.2:.1f}" class="ahd2"/>')
                out.append(f'<path d="M{x1:.1f} {y0 + 2.2:.1f}L{x2:.1f} {y0 + 2.2:.1f}" class="ln2"/>')
                out.append(f'<polygon points="{x1:.1f},{y0 + 2.2:.1f} {x1 + 4.5:.1f},{y0 + 2.2:.1f} {x1 + 4.5:.1f},{y0 + 4.6:.1f}" class="ahd2"/>')
            elif ak != 'none':
                out.append(f'<path d="M{x1:.1f} {y0:.1f}L{x2 - 4:.1f} {y0:.1f}" class="ln2"/>')
                out.append(f'<polygon points="{x2:.1f},{y0:.1f} {x2 - 5.5:.1f},{y0 - 2.6:.1f} {x2 - 5.5:.1f},{y0 + 2.6:.1f}" class="ahd2"/>')
            cx = (x1 + x2) / 2
            for i, t in enumerate(reversed(p['up'])):
                out.append(f'<text x="{cx:.1f}" y="{y0 - 4.5 - 8.6 * i - (2 if ak == "eq" else 0):.1f}" class="lbs" text-anchor="middle">{esc(t)}</text>')
            for i, t in enumerate(p['dn']):
                out.append(f'<text x="{cx:.1f}" y="{y0 + 9.5 + 8.6 * i + (2 if ak == "eq" else 0):.1f}" class="lbs" text-anchor="middle">{esc(t)}</text>')
        elif k == 'plus':
            out.append(f'<text x="{p["x"] + 4.5:.1f}" y="{y0 + 3.2:.1f}" class="lb" text-anchor="middle">+</text>')
        elif k == 'text':
            n = len(p['lines'])
            for i, t in enumerate(p['lines']):
                yy = y0 + (i - (n - 1) / 2) * 8.6 + 2.8
                out.append(f'<text x="{p["x"]:.1f}" y="{yy:.1f}" class="{p["cls"]}">{esc(t)}</text>')
    return ''.join(out)


def wrap_rows(rows, avail):
    """Split each row at its {"gap"} items into segments and pack the segments into lines no wider than avail (no shrinking unless one segment alone is too wide)."""
    out = []
    for row in rows:
        segs, cur = [], []
        for it in row:
            if 'gap' in it:
                if cur:
                    segs.append(cur)
                cur = []
            else:
                cur.append(it)
        if cur:
            segs.append(cur)
        if len(segs) <= 1:
            out.append(row if not segs else segs[0])
            continue
        line = []
        for seg in segs:
            trial = line + ([{'gap': 16}] if line else []) + seg
            if line and layout_row(trial)[1] > avail * 1.2:
                out.append(line)
                line = list(seg)
            else:
                line = trial
        if line:
            out.append(line)
    return out


def build_figure(spec):
    W = spec.get('w', 520)
    rows = wrap_rows(spec['rows'], W - 8)
    laid = [layout_row(r) for r in rows]
    y = 4.0
    parts = []
    title = spec.get('title')
    if title:
        parts.append(f'<text x="{W / 2:.1f}" y="{y + 8:.1f}" class="lbb" text-anchor="middle">{esc(title)}</text>')
        y += 14
    for (pieces, width, top, bottom), r in zip(laid, rows):
        if not pieces:
            continue
        avail = W - 8
        sc = min(1.0, avail / width) if width else 1.0
        if sc < 0.8:
            print(f'  WARN scale {sc:.2f} in {spec.get("_name", "?")} row width {width:.0f}')
        y0 = y + top * sc + 2
        ox = (W - width * sc) / 2
        parts.append(f'<g transform="translate({ox:.1f} {y0:.1f}) scale({sc:.3f})">{render_row(pieces, 0)}</g>')
        y = y0 + bottom * sc + 7
    H = round(y + 2)
    return W, H, ''.join(parts)


def main(path):
    spec = json.load(open(path))
    base = os.path.splitext(os.path.basename(path))[0]
    out = ["// Generated by tools/notes/molfig.py from tools/notes/mols/%s.json: do not edit by hand." % base,
           "import { fig, svg } from '../../figlib.mjs'", '']
    for name, f in spec['figures'].items():
        f['_name'] = name
        W, H, inner = build_figure(f)
        cap = f.get('caption', '')
        assert '`' not in cap and '${' not in cap
        label = esc(f.get('alt', name))
        out.append(f"export const {name} = fig(svg({W}, {H}, {json.dumps(inner)}, {json.dumps(label)}), String.raw`{cap}`)")
    dest = os.path.join('tools/notes/sheets/figs', f'chem-{base}-mols.mjs')
    open(dest, 'w').write('\n'.join(out) + '\n')
    print('wrote', dest, len(spec['figures']), 'figures')


if __name__ == '__main__':
    main(sys.argv[1])
