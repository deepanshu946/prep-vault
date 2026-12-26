#!/opt/anaconda3/bin/python3
"""
Deterministic electronic & electrical circuit generator (Schemdraw -> clean SVG).

Usage as library:
    from circuitfig import make_drawing
    with make_drawing(theme='ocean') as d:
        ...

Self-test:
    /opt/anaconda3/bin/python3 tools/notes/circuitfig.py --self-test
"""
import argparse
import contextlib
import os
import shutil
import subprocess
import schemdraw
import schemdraw.elements as elm
from lxml import etree

THEMES = {
    'ocean':   '#23508A', 'teal': '#0F7480', 'indigo': '#4B47B0',
    'emerald': '#1F7A5A', 'saffron': '#B4570F', 'plum': '#7A3B6E',
    'rose':    '#B03A5B', 'copper': '#8F4A25', 'slate': '#46535F',
    'cobalt':  '#1B4988', 'pine': '#14664B', 'amethyst': '#5A3685', 'garnet': '#7F234B',
}


def run_svgo(svg_text: str) -> str:
    svgo = shutil.which('svgo')
    if not svgo:
        return svg_text
    p = subprocess.run([svgo, '-', '-o', '-'], input=svg_text, text=True, capture_output=True)
    return p.stdout if p.returncode == 0 and p.stdout.strip() else svg_text


@contextlib.contextmanager
def make_drawing(theme='ocean', unit=2.6, fontsize=10):
    color = THEMES.get(theme, '#23508A')
    d = schemdraw.Drawing(show=False, unit=unit, lw=1.4, color=color, fontsize=fontsize, font='sans-serif')
    yield d


def drawing_to_svg(d: schemdraw.Drawing, aria_label='Circuit diagram') -> str:
    raw = d.get_imagedata('svg').decode('utf-8')
    cleaned = run_svgo(raw)
    root = etree.fromstring(cleaned.encode('utf-8'))
    root.attrib.pop('width', None)
    root.attrib.pop('height', None)
    root.attrib['role'] = 'img'
    root.attrib['aria-label'] = aria_label
    root.attrib['data-kind'] = 'circuit'
    return etree.tostring(root, encoding='unicode')


def self_test():
    os.makedirs('tools/notes/out', exist_ok=True)
    with make_drawing(theme='ocean') as d:
        V = d.add(elm.SourceV().up().label('V₀'))
        d.add(elm.Resistor().right().label('R'))
        d.add(elm.Capacitor().down().label('C'))
        d.add(elm.Line().left().tox(V.start))
        svg = drawing_to_svg(d, aria_label='Series RC circuit')
    out_path = 'tools/notes/out/test-circuit.svg'
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(svg)
    print(f'Wrote {out_path} ({len(svg)} bytes)')


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--self-test', action='store_true')
    args = ap.parse_args()
    if args.self_test:
        self_test()
