#!/opt/anaconda3/bin/python3
"""
Deterministic 2D/3D mathematical & scientific plot generator (Matplotlib + SciPy -> clean SVG).
Guarantees real x/y axes with arrowheads, ticks, axis labels, and theme-matched palette.

Usage as library:
    from plotfig import PlotCanvas
    pc = PlotCanvas(theme='plum', width_in=3.4, height_in=2.1, xlabel='x', ylabel='y')
    x = np.linspace(-3, 3, 200)
    pc.plot(x, x**2, label='y = x²')
    svg_str = pc.to_svg(aria_label='Parabola')

Self-test:
    /opt/anaconda3/bin/python3 tools/notes/plotfig.py --self-test
"""
import argparse
import hashlib
import io
import os
import re
import shutil
import subprocess
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from lxml import etree

THEMES = {
    'ocean':    {'acc': '#23508A', 'dark': '#183C6B', 'soft': '#E4ECF6', 'trap': '#A4452C'},
    'teal':     {'acc': '#0F7480', 'dark': '#0A4F58', 'soft': '#DEF0F2', 'trap': '#A4452C'},
    'indigo':   {'acc': '#4B47B0', 'dark': '#322F80', 'soft': '#E8E7F7', 'trap': '#A4452C'},
    'emerald':  {'acc': '#1F7A5A', 'dark': '#14543E', 'soft': '#E2F1EA', 'trap': '#A4452C'},
    'saffron':  {'acc': '#B4570F', 'dark': '#7C3A07', 'soft': '#FBEBDB', 'trap': '#A4452C'},
    'plum':     {'acc': '#7A3B6E', 'dark': '#55284C', 'soft': '#F1E5EE', 'trap': '#A4452C'},
    'rose':     {'acc': '#B03A5B', 'dark': '#7B2540', 'soft': '#F9E4EA', 'trap': '#A4452C'},
    'copper':   {'acc': '#8F4A25', 'dark': '#5E2F14', 'soft': '#F6E8DF', 'trap': '#A4452C'},
    'slate':    {'acc': '#46535F', 'dark': '#2B343C', 'soft': '#E6EAED', 'trap': '#A4452C'},
    'cobalt':   {'acc': '#1B4988', 'dark': '#11305C', 'soft': '#E3ECF8', 'trap': '#A4452C'},
    'pine':     {'acc': '#14664B', 'dark': '#0C4230', 'soft': '#E0F1EA', 'trap': '#A4452C'},
    'amethyst': {'acc': '#5A3685', 'dark': '#3B215C', 'soft': '#EFEAF7', 'trap': '#A4452C'},
    'garnet':   {'acc': '#7F234B', 'dark': '#541430', 'soft': '#F7E6EE', 'trap': '#A4452C'},
}


def run_svgo(svg_text: str) -> str:
    svgo = shutil.which('svgo')
    if not svgo:
        return svg_text
    p = subprocess.run([svgo, '-', '-o', '-'], input=svg_text, text=True, capture_output=True)
    return p.stdout if p.returncode == 0 and p.stdout.strip() else svg_text


def namespace_svg_ids(svg_text: str, prefix: str) -> str:
    """Prefix every SVG id and matching url(#id)/href="#id" so multiple plots never collide in one HTML/PDF."""
    ids = re.findall(r'\bid="([^"]+)"', svg_text)
    if not ids:
        return svg_text
    # Sort longest-first to avoid partial prefix replacements (e.g., patch_1 vs patch_10)
    for old_id in sorted(set(ids), key=len, reverse=True):
        new_id = f'{prefix}_{old_id}'
        svg_text = re.sub(rf'\bid="{re.escape(old_id)}"', f'id="{new_id}"', svg_text)
        svg_text = re.sub(rf'url\(#{re.escape(old_id)}\)', f'url(#{new_id})', svg_text)
        svg_text = re.sub(rf'((?:xlink:)?href="#){re.escape(old_id)}"', rf'\1{new_id}"', svg_text)
    return svg_text


class PlotCanvas:
    def __init__(self, theme='ocean', width_in=3.4, height_in=2.15, xlabel='x', ylabel='y', zero_axes=True):
        self.pal = THEMES.get(theme, THEMES['ocean'])
        plt.rcParams.update({
            'font.family': 'sans-serif',
            'font.sans-serif': ['Helvetica Neue', 'Helvetica', 'Arial'],
            'font.size': 8.0,
            'svg.fonttype': 'none',
            'axes.edgecolor': '#1D1C1A',
            'axes.linewidth': 0.9,
        })
        self.fig, self.ax = plt.subplots(figsize=(width_in, height_in), dpi=150)
        self.ax.set_facecolor('#FFFFFF')
        self.fig.patch.set_facecolor('none')
        self.zero_axes = zero_axes
        self.xlabel_text = xlabel
        self.ylabel_text = ylabel
        self.ax.grid(True, linestyle=':', linewidth=0.5, color='#D5D0C5', alpha=0.8)

    def plot(self, x, y, color=None, lw=1.8, ls='-', label=None):
        self.ax.plot(x, y, color=color or self.pal['acc'], linewidth=lw, linestyle=ls, label=label)

    def fill_between(self, x, y1, y2=0, color=None, alpha=0.35):
        self.ax.fill_between(x, y1, y2, color=color or self.pal['soft'], alpha=alpha)

    def point(self, x, y, label=None, dx=4, dy=4, color=None):
        c = color or self.pal['trap']
        self.ax.scatter([x], [y], color=c, s=18, zorder=5)
        if label:
            self.ax.annotate(label, (x, y), xytext=(dx, dy), textcoords='offset points', fontsize=7.5, color=c, fontweight='bold')

    def _style_axes(self):
        ax = self.ax
        if self.zero_axes:
            x0, x1 = ax.get_xlim()
            y0, y1 = ax.get_ylim()
            if x0 <= 0 <= x1 and y0 <= 0 <= y1:
                ax.spines['left'].set_position('zero')
                ax.spines['bottom'].set_position('zero')
        ax.spines['top'].set_visible(False)
        ax.spines['right'].set_visible(False)
        ax.tick_params(labelsize=6.8, colors='#44403B', length=2.5)
        # Axis arrowheads
        ax.plot(1, 0, '>k', transform=ax.get_yaxis_transform(), clip_on=False, markersize=3.5)
        ax.plot(0, 1, '^k', transform=ax.get_xaxis_transform(), clip_on=False, markersize=3.5)
        if self.xlabel_text:
            ax.set_xlabel(self.xlabel_text, fontsize=7.8, fontweight='bold', color='#1D1C1A', loc='right')
        if self.ylabel_text:
            ax.set_ylabel(self.ylabel_text, fontsize=7.8, fontweight='bold', color='#1D1C1A', loc='top', rotation=0)

    def to_svg(self, aria_label='Plot', legend=False) -> str:
        self._style_axes()
        if legend:
            self.ax.legend(frameon=False, fontsize=7.0, loc='best')
        self.fig.tight_layout(pad=0.35)
        buf = io.StringIO()
        self.fig.savefig(buf, format='svg', transparent=True)
        plt.close(self.fig)
        raw = run_svgo(buf.getvalue())
        root = etree.fromstring(raw.encode('utf-8'))
        root.attrib.pop('width', None)
        root.attrib.pop('height', None)
        root.attrib['role'] = 'img'
        root.attrib['aria-label'] = aria_label
        root.attrib['data-kind'] = 'plot'
        svg_out = etree.tostring(root, encoding='unicode')
        prefix = 'pf_' + hashlib.sha1((aria_label + svg_out[:400]).encode('utf-8')).hexdigest()[:8]
        return namespace_svg_ids(svg_out, prefix)


def self_test():
    os.makedirs('tools/notes/out', exist_ok=True)
    pc = PlotCanvas(theme='plum', xlabel='x', ylabel='y')
    x = np.linspace(-2.5, 2.5, 200)
    y = x ** 2
    pc.plot(x, y, label='y = x²')
    pc.plot(x, 2 * x - 1, color='#A4452C', ls='--', lw=1.3, label='tangent at (1,1)')
    pc.fill_between(x[(x >= 0) & (x <= 1.5)], x[(x >= 0) & (x <= 1.5)] ** 2)
    pc.point(1, 1, '(1, 1)')
    svg = pc.to_svg(aria_label='Parabola and tangent line', legend=True)
    out_path = 'tools/notes/out/test-plot.svg'
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(svg)
    print(f'Wrote {out_path} ({len(svg)} bytes)')


if __name__ == '__main__':
    ap = argparse.ArgumentParser()
    ap.add_argument('--self-test', action='store_true')
    args = ap.parse_args()
    if args.self_test:
        self_test()
