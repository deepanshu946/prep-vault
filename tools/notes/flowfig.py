#!/opt/anaconda3/bin/python3
"""
Deterministic flowchart, concept map, pathway, and state-machine generator (Graphviz -> clean SVG).

Usage as library:
    from flowfig import FlowSpec
    f = FlowSpec(theme='emerald', rankdir='LR')
    f.node('A', 'Glucose (6C)')
    f.node('B', '2 Pyruvate (3C)')
    f.edge('A', 'B', '10 steps')
    svg = f.to_svg(aria_label='Glycolysis overview')

Self-test:
    /opt/anaconda3/bin/python3 tools/notes/flowfig.py --self-test
"""
import argparse
import os
import shutil
import subprocess
import graphviz
from lxml import etree

THEMES = {
    'ocean':    {'acc': '#23508A', 'dark': '#183C6B', 'soft': '#E4ECF6'},
    'teal':     {'acc': '#0F7480', 'dark': '#0A4F58', 'soft': '#DEF0F2'},
    'indigo':   {'acc': '#4B47B0', 'dark': '#322F80', 'soft': '#E8E7F7'},
    'emerald':  {'acc': '#1F7A5A', 'dark': '#14543E', 'soft': '#E2F1EA'},
    'saffron':  {'acc': '#B4570F', 'dark': '#7C3A07', 'soft': '#FBEBDB'},
    'plum':     {'acc': '#7A3B6E', 'dark': '#55284C', 'soft': '#F1E5EE'},
    'rose':     {'acc': '#B03A5B', 'dark': '#7B2540', 'soft': '#F9E4EA'},
    'copper':   {'acc': '#8F4A25', 'dark': '#5E2F14', 'soft': '#F6E8DF'},
    'slate':    {'acc': '#46535F', 'dark': '#2B343C', 'soft': '#E6EAED'},
    'cobalt':   {'acc': '#1B4988', 'dark': '#11305C', 'soft': '#E3ECF8'},
    'pine':     {'acc': '#14664B', 'dark': '#0C4230', 'soft': '#E0F1EA'},
    'amethyst': {'acc': '#5A3685', 'dark': '#3B215C', 'soft': '#EFEAF7'},
    'garnet':   {'acc': '#7F234B', 'dark': '#541430', 'soft': '#F7E6EE'},
}


def run_svgo(svg_text: str) -> str:
    svgo = shutil.which('svgo')
    if not svgo:
        return svg_text
    p = subprocess.run([svgo, '-', '-o', '-'], input=svg_text, text=True, capture_output=True)
    return p.stdout if p.returncode == 0 and p.stdout.strip() else svg_text


class FlowSpec:
    def __init__(self, theme='ocean', rankdir='LR', engine='dot'):
        self.pal = THEMES.get(theme, THEMES['ocean'])
        self.g = graphviz.Digraph(engine=engine, format='svg')
        self.g.attr(rankdir=rankdir, bgcolor='transparent', pad='0.1', nodesep='0.32', ranksep='0.45')
        self.g.attr('node', shape='box', style='rounded,filled', fillcolor=self.pal['soft'],
                    color=self.pal['acc'], fontcolor=self.pal['dark'], fontname='Helvetica',
                    fontsize='9.5', penwidth='1.1', margin='0.12,0.06')
        self.g.attr('edge', color=self.pal['acc'], fontcolor='#44403B', fontname='Helvetica',
                    fontsize='8.0', penwidth='1.1', arrowsize='0.7')

    def node(self, nid: str, label: str, highlight=False, **attrs):
        kw = dict(attrs)
        if highlight:
            kw.setdefault('fillcolor', self.pal['acc'])
            kw.setdefault('fontcolor', '#FFFFFF')
        self.g.node(nid, label, **kw)

    def edge(self, src: str, dst: str, label='', **attrs):
        self.g.edge(src, dst, label=label, **attrs)

    def to_svg(self, aria_label='Flowchart') -> str:
        raw = self.g.pipe(format='svg').decode('utf-8')
        cleaned = run_svgo(raw)
        root = etree.fromstring(cleaned.encode('utf-8'))
        root.attrib.pop('width', None)
        root.attrib.pop('height', None)
        root.attrib['role'] = 'img'
        root.attrib['aria-label'] = aria_label
        root.attrib['data-kind'] = 'flow'
        return etree.tostring(root, encoding='unicode')


def self_test():
    os.makedirs('tools/notes/out', exist_ok=True)
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('L', 'Limits\nlim f(x)', highlight=True)
    f.node('C', 'Continuity\nLHL = RHL = f(a)')
    f.node('D', 'Differentiability\nLHD = RHD')
    f.node('M', 'MVT & Monotonicity')
    f.edge('L', 'C', 'exists & equals')
    f.edge('C', 'D', 'smooth')
    f.edge('D', 'M', "f'(x)")
    svg = f.to_svg(aria_label='Calculus chapter concept map')
    out_path = 'tools/notes/out/test-flow.svg'
    with open(out_path, 'w', encoding='utf-8') as fp:
        fp.write(svg)
    print(f'Wrote {out_path} ({len(svg)} bytes)')


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--self-test', action='store_true')
    args = ap.parse_args()
    if args.self_test:
        self_test()
