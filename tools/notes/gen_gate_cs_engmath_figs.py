#!/opt/anaconda3/bin/python3
"""
Generate 8 zoom-proof vector SVG diagrams for GATE CS: Engineering Mathematics.
Outputs ES module: tools/notes/sheets/gate_cs/figs/cs-engineering-mathematics.mjs
Ensures unique SVG element IDs across all embedded SVGs.
"""
import os
import re
import sys
import numpy as np
from math import comb, exp, factorial

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec
from plotfig import PlotCanvas

THEME = 'plum'
OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_cs', 'figs')
OUT_PATH = os.path.join(OUT_DIR, 'cs-engineering-mathematics.mjs')


def prefix_svg_ids(svg: str, prefix: str) -> str:
    """Prefix every id="..." and matching url(#...) / href="#..." to avoid duplicate IDs."""
    ids = set(re.findall(r'\bid="([^"]+)"', svg))
    for old_id in sorted(ids, key=len, reverse=True):
        new_id = f'{prefix}_{old_id}'
        svg = svg.replace(f'id="{old_id}"', f'id="{new_id}"')
        svg = svg.replace(f'url(#{old_id})', f'url(#{new_id})')
        svg = svg.replace(f'href="#{old_id}"', f'href="#{new_id}"')
    return svg


def make_concept_map() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr('node', margin='0.16,0.12', fontsize='9')
    f.node('EM', 'GATE CS Eng. Math · 189 PYQs', highlight=True)
    f.node('DM', 'Discrete Math · 58 PYQs (31%)')
    f.node('LA', 'Linear Algebra · 53 PYQs (28%)')
    f.node('PS', 'Probability & Stats · 49 PYQs (26%)')
    f.node('CA', 'Calculus · 29 PYQs (15%)')
    f.edge('EM', 'DM')
    f.edge('EM', 'LA')
    f.edge('EM', 'PS')
    f.edge('EM', 'CA')
    return prefix_svg_ids(f.to_svg('GATE CS Engineering Mathematics Concept Map'), 'em_cm')


def make_hasse_diagram() -> str:
    f = FlowSpec(theme=THEME, rankdir='TB')
    f.g.attr(nodesep='0.38', ranksep='0.38')
    f.g.attr('node', shape='circle', width='0.52', fixedsize='true', fontsize='9')
    f.g.attr('edge', arrowhead='none')
    for n in ['12', '4', '6', '2', '3', '1']:
        f.node(n, n, highlight=(n in ('12', '1')))
    f.edge('12', '4')
    f.edge('12', '6')
    f.edge('4', '2')
    f.edge('6', '2')
    f.edge('6', '3')
    f.edge('2', '1')
    f.edge('3', '1')
    return prefix_svg_ids(f.to_svg('Hasse diagram of divisors of 12'), 'em_hasse')


def make_graph_hierarchy() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr(nodesep='0.28', ranksep='0.42')
    f.node('G', 'Connected Graph G\n(n vertices, m edges)', highlight=True)
    f.node('T', 'Tree\nm = n − 1, acyclic\nunique path, bipartite')
    f.node('B', 'Bipartite\nno odd cycles\n2-colorable (χ ≤ 2)')
    f.node('E', 'Eulerian\nall deg(v) even\nclosed trail covers edges')
    f.node('H', 'Hamiltonian\nvisits every vertex\nDirac: deg ≥ n/2')
    f.node('P', 'Planar\nm ≤ 3n − 6\nV − E + F = 2')
    f.edge('G', 'T', 'acyclic')
    f.edge('G', 'B', 'even cycles')
    f.edge('G', 'E', 'edge-cover')
    f.edge('G', 'H', 'vertex-cover')
    f.edge('G', 'P', 'no K5/K3,3')
    return prefix_svg_ids(f.to_svg('Graph theory property hierarchy'), 'em_graph')


def make_eigen_geom() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.3, xlabel='x₁', ylabel='x₂', zero_axes=True)
    theta = np.linspace(0, 2 * np.pi, 200)
    circle = np.vstack([np.cos(theta), np.sin(theta)])
    A = np.array([[2.0, 1.0], [1.0, 2.0]])
    ellipse = A @ circle
    pc.plot(circle[0], circle[1], color='#64748B', lw=1.2, ls='--', label='Unit circle')
    pc.plot(ellipse[0], ellipse[1], color='#7A3B6E', lw=1.8, label='A·x (ellipse)')
    v1 = np.array([1.0, 1.0]) / np.sqrt(2)
    v2 = np.array([-1.0, 1.0]) / np.sqrt(2)
    pc.ax.annotate('', xy=3 * v1, xytext=(0, 0),
                   arrowprops=dict(arrowstyle='->', color='#1F7A5A', lw=1.7))
    pc.ax.text(3 * v1[0] + 0.12, 3 * v1[1] - 0.1, 'λ₁ = 3', fontsize=7.5, color='#14543E', fontweight='bold')
    pc.ax.annotate('', xy=v2, xytext=(0, 0),
                   arrowprops=dict(arrowstyle='->', color='#A4452C', lw=1.7))
    pc.ax.text(v2[0] - 0.72, v2[1] + 0.18, 'λ₂ = 1', fontsize=7.5, color='#A4452C', fontweight='bold')
    pc.ax.set_xlim(-3.3, 3.3)
    pc.ax.set_ylim(-3.1, 3.1)
    pc.ax.set_aspect('equal')
    pc.ax.legend(loc='lower right', fontsize=6.5, frameon=True)
    return prefix_svg_ids(pc.to_svg('Eigenvalue geometric transformation of unit circle'), 'em_eig')


def make_bayes_tree() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr(nodesep='0.28', ranksep='0.48')
    f.node('S', 'Urn: 1R, 1B\nStart', highlight=True)
    f.node('R1', 'Pick R\n→ (2R, 1B)')
    f.node('B1', 'Pick B\n→ (1R, 2B)')
    f.node('RR', '(3R, 1B)\nP = 1/3')
    f.node('RB', '(2R, 2B)\nP = 1/6')
    f.node('BR', '(2R, 2B)\nP = 1/6')
    f.node('BB', '(1R, 3B)\nP = 1/3')
    f.edge('S', 'R1', '1/2')
    f.edge('S', 'B1', '1/2')
    f.edge('R1', 'RR', '2/3')
    f.edge('R1', 'RB', '1/3')
    f.edge('B1', 'BR', '1/3')
    f.edge('B1', 'BB', '2/3')
    return prefix_svg_ids(f.to_svg('Polya urn probability tree for two steps'), 'em_tree')


def make_normal_rule() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.1, xlabel='z = (x − μ) / σ', ylabel='φ(z)', zero_axes=True)
    z = np.linspace(-3.8, 3.8, 400)
    phi = (1.0 / np.sqrt(2 * np.pi)) * np.exp(-0.5 * z ** 2)
    pc.plot(z, phi, color='#7A3B6E', lw=1.8)
    z1 = z[(z >= -1) & (z <= 1)]
    z2 = z[(z >= -2) & (z <= 2)]
    z3 = z[(z >= -3) & (z <= 3)]
    pc.fill_between(z3, (1/np.sqrt(2*np.pi))*np.exp(-0.5*z3**2), color='#F1E5EE', alpha=0.55)
    pc.fill_between(z2, (1/np.sqrt(2*np.pi))*np.exp(-0.5*z2**2), color='#D9BDD3', alpha=0.65)
    pc.fill_between(z1, (1/np.sqrt(2*np.pi))*np.exp(-0.5*z1**2), color='#B484AA', alpha=0.75)
    pc.ax.text(0, 0.16, '68.3%', ha='center', va='center', fontsize=7.5, color='#FFFFFF', fontweight='bold')
    pc.ax.text(-1.6, 0.045, '95%', ha='center', va='center', fontsize=6.5, color='#3B1A35', fontweight='bold')
    pc.ax.text(1.6, 0.045, '95%', ha='center', va='center', fontsize=6.5, color='#3B1A35', fontweight='bold')
    pc.ax.set_xlim(-3.8, 3.8)
    pc.ax.set_ylim(0, 0.45)
    pc.ax.set_xticks([-3, -2, -1, 0, 1, 2, 3])
    return prefix_svg_ids(pc.to_svg('Standard normal distribution empirical rule'), 'em_norm')


def make_binom_poisson() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.6, height_in=2.1, xlabel='k (events)', ylabel='P(X = k)', zero_axes=False)
    n, p = 30, 0.1
    lam = n * p
    ks = np.arange(0, 10)
    pmf_b = np.array([comb(n, k) * (p ** k) * ((1 - p) ** (n - k)) for k in ks])
    pmf_p = np.array([exp(-lam) * (lam ** k) / factorial(k) for k in ks])
    pc.ax.bar(ks, pmf_b, width=0.55, color='#E8D3E4', edgecolor='#7A3B6E', lw=0.9, label='Binomial(30, 0.1)')
    pc.plot(ks, pmf_p, color='#A4452C', lw=1.7, ls='-', label='Poisson(λ = 3)')
    pc.ax.scatter(ks, pmf_p, color='#A4452C', s=14, zorder=5)
    pc.ax.set_xticks(ks)
    pc.ax.set_ylim(0, 0.28)
    pc.ax.legend(loc='upper right', fontsize=6.8, frameon=True)
    return prefix_svg_ids(pc.to_svg('Binomial PMF vs Poisson approximation'), 'em_bp')


def make_calculus_extrema() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.6, height_in=2.15, xlabel='x', ylabel='f(x)', zero_axes=True)
    x = np.linspace(-2.35, 2.35, 300)
    y = x ** 3 - 3 * x
    pc.plot(x, y, color='#7A3B6E', lw=1.8, label='f(x) = x³ − 3x')
    pc.point(-1, 2, label='Local max (−1, 2)', dx=-42, dy=8, color='#1F7A5A')
    pc.point(1, -2, label='Local min (1, −2)', dx=-30, dy=-12, color='#A4452C')
    pc.point(0, 0, label='Inflection (0,0)', dx=6, dy=12, color='#23508A')
    pc.ax.set_xlim(-2.4, 2.4)
    pc.ax.set_ylim(-4.2, 4.2)
    pc.ax.legend(loc='upper left', fontsize=6.8, frameon=True)
    return prefix_svg_ids(pc.to_svg('Cubic function local maxima, minima, and inflection point'), 'em_calc')


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    figs = {
        'conceptMap': make_concept_map(),
        'hasseDiagram': make_hasse_diagram(),
        'graphHierarchy': make_graph_hierarchy(),
        'eigenGeom': make_eigen_geom(),
        'bayesTree': make_bayes_tree(),
        'normalRule': make_normal_rule(),
        'binomPoisson': make_binom_poisson(),
        'calculusExtrema': make_calculus_extrema(),
    }
    lines = ['// Auto-generated by tools/notes/gen_gate_cs_engmath_figs.py\n']
    for k, v in figs.items():
        escaped = v.replace('`', '\\`').replace('${', '\\${')
        lines.append(f'export const {k} = `{escaped}`;\n')
    with open(OUT_PATH, 'w', encoding='utf-8') as f:
        f.writelines(lines)
    print(f'Wrote {len(figs)} SVGs to {OUT_PATH}')


if __name__ == '__main__':
    main()
