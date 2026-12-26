#!/opt/anaconda3/bin/python3
"""
Hybrid Biology / Anatomy Vector Diagram Pipeline (Option 1):
1. Loads an open-license scientific SVG (BioIcons, Servier Medical Art, OpenStax, Wikimedia CC0/CC-BY).
2. Normalizes viewBox, remaps harsh colors into the sheet's theme palette (optional), and runs SVGO.
3. Overlays crisp vector leader lines, anchor dots, and pure SVG <text> callout labels so diagrams stay
   100% razor-sharp at any zoom level.

Usage:
    /opt/anaconda3/bin/python3 tools/notes/biofig.py --svg base.svg --spec labels.json --out out.svg --theme rose
    /opt/anaconda3/bin/python3 tools/notes/biofig.py --self-test
"""
import argparse
import json
import os
import shutil
import subprocess
from lxml import etree

THEMES = {
    'rose':    {'acc': '#B03A5B', 'dark': '#7B2540', 'soft': '#F9E4EA'},
    'emerald': {'acc': '#1F7A5A', 'dark': '#14543E', 'soft': '#E2F1EA'},
    'ocean':   {'acc': '#23508A', 'dark': '#183C6B', 'soft': '#E4ECF6'},
    'teal':    {'acc': '#0F7480', 'dark': '#0A4F58', 'soft': '#DEF0F2'},
}
SVG_NS = 'http://www.w3.org/2000/svg'


def run_svgo(svg_text: str) -> str:
    svgo = shutil.which('svgo')
    if not svgo:
        return svg_text
    p = subprocess.run([svgo, '-', '-o', '-'], input=svg_text, text=True, capture_output=True)
    return p.stdout if p.returncode == 0 and p.stdout.strip() else svg_text


def build_bio_svg(base_svg: str, spec: dict, theme='rose') -> str:
    pal = THEMES.get(theme, THEMES['rose'])
    root = etree.fromstring(base_svg.encode('utf-8'))
    root.attrib.pop('width', None)
    root.attrib.pop('height', None)
    if 'viewBox' in spec:
        root.attrib['viewBox'] = spec['viewBox']
    root.attrib['role'] = 'img'
    root.attrib['aria-label'] = spec.get('aria_label', 'Biological diagram')
    root.attrib['data-kind'] = 'bio'

    # Optional color remapping
    color_map = spec.get('color_map', {})
    if color_map:
        for el in root.iter():
            for attr in ('fill', 'stroke'):
                val = el.attrib.get(attr)
                if val and val.lower() in color_map:
                    el.attrib[attr] = color_map[val.lower()]

    # Overlay crisp vector callouts
    layer = etree.SubElement(root, f'{{{SVG_NS}}}g', id='bio-callouts')
    for lbl in spec.get('labels', []):
        tx, ty = lbl['target']
        px, py = lbl['pos']
        anchor = lbl.get('align', 'start' if px >= tx else 'end')
        # White halo line for contrast + thin leader line
        etree.SubElement(layer, f'{{{SVG_NS}}}line', x1=str(tx), y1=str(ty), x2=str(px), y2=str(py),
                         stroke='#FFFFFF', **{'stroke-width': '2.4', 'stroke-linecap': 'round'})
        etree.SubElement(layer, f'{{{SVG_NS}}}line', x1=str(tx), y1=str(ty), x2=str(px), y2=str(py),
                         stroke=pal['dark'], **{'stroke-width': '1.0', 'stroke-linecap': 'round'})
        etree.SubElement(layer, f'{{{SVG_NS}}}circle', cx=str(tx), cy=str(ty), r='2.2', fill=pal['acc'], stroke='#FFFFFF', **{'stroke-width': '0.8'})
        t_el = etree.SubElement(layer, f'{{{SVG_NS}}}text', x=str(px + (3 if anchor == 'start' else -3)), y=str(py + 3),
                                **{'text-anchor': anchor, 'font-family': 'Helvetica, Arial, sans-serif', 'font-size': '8.5', 'font-weight': '600', 'fill': '#1D1C1A'})
        t_el.text = lbl['text']

    raw = etree.tostring(root, encoding='unicode')
    return run_svgo(raw)


def self_test():
    os.makedirs('tools/notes/out', exist_ok=True)
    sample_svg = '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 150">
      <ellipse cx="110" cy="75" rx="68" ry="44" fill="#F9E4EA" stroke="#B03A5B" stroke-width="2"/>
      <circle cx="105" cy="75" r="18" fill="#E8B4C4" stroke="#7B2540" stroke-width="1.5"/>
      <ellipse cx="145" cy="65" rx="14" ry="7" fill="#FFFFFF" stroke="#7B2540" stroke-width="1.2"/>
    </svg>'''
    spec = {
        'viewBox': '0 0 260 150',
        'aria_label': 'Eukaryotic cell schematic',
        'labels': [
            {'text': 'Plasma membrane', 'target': [45, 62], 'pos': [22, 30], 'align': 'start'},
            {'text': 'Nucleus', 'target': [105, 75], 'pos': [192, 32], 'align': 'start'},
            {'text': 'Mitochondrion', 'target': [145, 65], 'pos': [192, 96], 'align': 'start'},
        ],
    }
    out_svg = build_bio_svg(sample_svg, spec, theme='rose')
    out_path = 'tools/notes/out/test-bio.svg'
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(out_svg)
    print(f'Wrote {out_path} ({len(out_svg)} bytes)')


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--svg')
    ap.add_argument('--spec')
    ap.add_argument('--out')
    ap.add_argument('--theme', default='rose')
    ap.add_argument('--self-test', action='store_true')
    args = ap.parse_args()
    if args.self_test:
        self_test()
    elif args.svg and args.spec and args.out:
        with open(args.svg, encoding='utf-8') as f1, open(args.spec, encoding='utf-8') as f2:
            res = build_bio_svg(f1.read(), json.load(f2), theme=args.theme)
        with open(args.out, 'w', encoding='utf-8') as f3:
            f3.write(res)
        print(f'Wrote {args.out}')
