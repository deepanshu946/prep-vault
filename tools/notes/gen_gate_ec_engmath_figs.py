#!/opt/anaconda3/bin/python3
"""
Generate 8 zoom-proof vector SVG diagrams for GATE EC: Engineering Mathematics.
Outputs ES module: tools/notes/sheets/gate_ec/figs/ec-engineering-mathematics.mjs
Theme: teal. Ensures unique SVG element IDs across all embedded SVGs.
"""
import os
import re
import sys
import numpy as np
from math import comb, exp, factorial

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec
from plotfig import PlotCanvas

THEME = 'teal'
TEAL_DARK = '#0F5E5B'
TEAL_MID = '#0D7A75'
TEAL_LIGHT = '#D5EEEC'
TEAL_SOFT = '#B2DFDB'
TEAL_PALE = '#E6F4F3'
ACCENT_RED = '#A4452C'
ACCENT_BLUE = '#23508A'
ACCENT_GREEN = '#1F7A5A'

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_ec', 'figs')
OUT_PATH = os.path.join(OUT_DIR, 'ec-engineering-mathematics.mjs')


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
    f.g.attr('node', margin='0.16,0.11', fontsize='9')
    f.node('EM', 'GATE EC Eng. Math · 242 PYQs', highlight=True)
    f.node('PS', 'Probability & Stats · 81 PYQs (33%)')
    f.node('LA', 'Linear Algebra · 57 PYQs (24%)')
    f.node('CA', 'Calculus & Vector · 51 PYQs (21%)')
    f.node('DE', 'Differential Eqns · 35 PYQs (14%)')
    f.node('CX', 'Complex Analysis · 18 PYQs (7%)')
    f.edge('EM', 'PS')
    f.edge('EM', 'LA')
    f.edge('EM', 'CA')
    f.edge('EM', 'DE')
    f.edge('EM', 'CX')
    return prefix_svg_ids(f.to_svg('GATE EC Engineering Mathematics Concept Map'), 'ece_em_cm')


def make_eigen_geom() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.3, xlabel='x₁', ylabel='x₂', zero_axes=True)
    theta = np.linspace(0, 2 * np.pi, 200)
    circle = np.vstack([np.cos(theta), np.sin(theta)])
    A = np.array([[2.0, 1.0], [1.0, 2.0]])
    ellipse = A @ circle
    pc.plot(circle[0], circle[1], color='#64748B', lw=1.2, ls='--', label='Unit circle')
    pc.plot(ellipse[0], ellipse[1], color=TEAL_MID, lw=1.8, label='A·x (ellipse)')
    v1 = np.array([1.0, 1.0]) / np.sqrt(2)
    v2 = np.array([-1.0, 1.0]) / np.sqrt(2)
    pc.ax.annotate('', xy=3 * v1, xytext=(0, 0),
                   arrowprops=dict(arrowstyle='->', color=ACCENT_GREEN, lw=1.7))
    pc.ax.text(3 * v1[0] + 0.12, 3 * v1[1] - 0.1, 'λ₁ = 3', fontsize=7.5, color='#14543E', fontweight='bold')
    pc.ax.annotate('', xy=v2, xytext=(0, 0),
                   arrowprops=dict(arrowstyle='->', color=ACCENT_RED, lw=1.7))
    pc.ax.text(v2[0] - 0.72, v2[1] + 0.18, 'λ₂ = 1', fontsize=7.5, color=ACCENT_RED, fontweight='bold')
    pc.ax.set_xlim(-3.3, 3.3)
    pc.ax.set_ylim(-3.1, 3.1)
    pc.ax.set_aspect('equal')
    pc.ax.legend(loc='lower right', fontsize=6.5, frameon=True)
    return prefix_svg_ids(pc.to_svg('Eigenvalue geometric transformation of unit circle'), 'ece_em_eig')


def make_bayes_tree() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.g.attr(nodesep='0.28', ranksep='0.48')
    f.node('S', 'Pot: 2R, 2B\nDraw 1 (no repl.)', highlight=True)
    f.node('R1', 'Draw R\n→ (1R, 2B)')
    f.node('B1', 'Draw B\n→ (2R, 1B)')
    f.node('RR', 'R,R (same)\nP = 1/6')
    f.node('RB', 'R,B (diff)\nP = 1/3')
    f.node('BR', 'B,R (diff)\nP = 1/3')
    f.node('BB', 'B,B (same)\nP = 1/6')
    f.edge('S', 'R1', '1/2')
    f.edge('S', 'B1', '1/2')
    f.edge('R1', 'RR', '1/3')
    f.edge('R1', 'RB', '2/3')
    f.edge('B1', 'BR', '2/3')
    f.edge('B1', 'BB', '1/3')
    return prefix_svg_ids(f.to_svg('Two-draw without replacement probability tree'), 'ece_em_tree')


def make_normal_rule() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.1, xlabel='z = (x − μ) / σ', ylabel='φ(z)', zero_axes=True)
    z = np.linspace(-3.8, 3.8, 400)
    phi = (1.0 / np.sqrt(2 * np.pi)) * np.exp(-0.5 * z ** 2)
    pc.plot(z, phi, color=TEAL_DARK, lw=1.8)
    z1 = z[(z >= -1) & (z <= 1)]
    z2 = z[(z >= -2) & (z <= 2)]
    z3 = z[(z >= -3) & (z <= 3)]
    pc.fill_between(z3, (1/np.sqrt(2*np.pi))*np.exp(-0.5*z3**2), color=TEAL_PALE, alpha=0.7)
    pc.fill_between(z2, (1/np.sqrt(2*np.pi))*np.exp(-0.5*z2**2), color=TEAL_SOFT, alpha=0.7)
    pc.fill_between(z1, (1/np.sqrt(2*np.pi))*np.exp(-0.5*z1**2), color=TEAL_MID, alpha=0.65)
    pc.ax.text(0, 0.16, '68.3%', ha='center', va='center', fontsize=7.5, color='#FFFFFF', fontweight='bold')
    pc.ax.text(-1.6, 0.045, '95%', ha='center', va='center', fontsize=6.5, color=TEAL_DARK, fontweight='bold')
    pc.ax.text(1.6, 0.045, '95%', ha='center', va='center', fontsize=6.5, color=TEAL_DARK, fontweight='bold')
    pc.ax.set_xlim(-3.8, 3.8)
    pc.ax.set_ylim(0, 0.45)
    pc.ax.set_xticks([-3, -2, -1, 0, 1, 2, 3])
    return prefix_svg_ids(pc.to_svg('Standard normal distribution empirical rule'), 'ece_em_norm')


def make_binom_poisson() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.6, height_in=2.1, xlabel='k (events)', ylabel='P(X = k)', zero_axes=False)
    n, p = 30, 0.1
    lam = n * p
    ks = np.arange(0, 10)
    pmf_b = np.array([comb(n, k) * (p ** k) * ((1 - p) ** (n - k)) for k in ks])
    pmf_p = np.array([exp(-lam) * (lam ** k) / factorial(k) for k in ks])
    pc.ax.bar(ks, pmf_b, width=0.55, color=TEAL_LIGHT, edgecolor=TEAL_DARK, lw=0.9, label='Binomial(30, 0.1)')
    pc.plot(ks, pmf_p, color=ACCENT_RED, lw=1.7, ls='-', label='Poisson(λ = 3)')
    pc.ax.scatter(ks, pmf_p, color=ACCENT_RED, s=14, zorder=5)
    pc.ax.set_xticks(ks)
    pc.ax.set_ylim(0, 0.28)
    pc.ax.legend(loc='upper right', fontsize=6.8, frameon=True)
    return prefix_svg_ids(pc.to_svg('Binomial PMF vs Poisson approximation'), 'ece_em_bp')


def make_calculus_extrema() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.6, height_in=2.15, xlabel='x', ylabel='f(x)', zero_axes=True)
    x = np.linspace(-2.35, 2.35, 300)
    y = x ** 3 - 3 * x
    pc.plot(x, y, color=TEAL_MID, lw=1.8, label='f(x) = x³ − 3x')
    pc.point(-1, 2, label='Local max (−1, 2)', dx=-42, dy=8, color=ACCENT_GREEN)
    pc.point(1, -2, label='Local min (1, −2)', dx=-30, dy=-12, color=ACCENT_RED)
    pc.point(0, 0, label='Inflection (0,0)', dx=6, dy=12, color=ACCENT_BLUE)
    pc.ax.set_xlim(-2.4, 2.4)
    pc.ax.set_ylim(-4.2, 4.2)
    pc.ax.legend(loc='upper left', fontsize=6.8, frameon=True)
    return prefix_svg_ids(pc.to_svg('Cubic function local maxima, minima, and inflection point'), 'ece_em_calc')


def make_ode_response() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.5, height_in=2.15, xlabel='t (s)', ylabel='y(t)', zero_axes=True)
    t = np.linspace(0, 8, 300)
    y_under = np.exp(-0.5 * t) * np.cos(2.5 * t)
    y_crit = (1 + t) * np.exp(-t)
    y_over = 1.5 * np.exp(-0.5 * t) - 0.5 * np.exp(-2.0 * t)
    pc.plot(t, y_under, color=TEAL_MID, lw=1.8, label='Underdamped (ζ < 1)')
    pc.plot(t, y_crit, color=ACCENT_RED, lw=1.5, ls='--', label='Critical (ζ = 1)')
    pc.plot(t, y_over, color=ACCENT_BLUE, lw=1.5, ls=':', label='Overdamped (ζ > 1)')
    pc.ax.set_xlim(0, 8)
    pc.ax.set_ylim(-0.65, 1.25)
    pc.ax.legend(loc='upper right', fontsize=6.5, frameon=True)
    return prefix_svg_ids(pc.to_svg('Second-order linear ODE damping regimes'), 'ece_em_ode')


def make_contour_residue() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.2, xlabel='Re(z)', ylabel='Im(z)', zero_axes=True)
    theta = np.linspace(0, 2 * np.pi, 240)
    pc.plot(np.cos(theta), np.sin(theta), color=TEAL_MID, lw=1.8, label='Contour C: |z| = 1')
    # Counter-clockwise arrow on contour
    pc.ax.annotate('', xy=(0.0, 1.0), xytext=(0.22, 0.975),
                   arrowprops=dict(arrowstyle='->', color=TEAL_DARK, lw=1.7))
    pc.ax.scatter([0.45, -0.35], [0.25, -0.3], color=ACCENT_GREEN, marker='x', s=42, lw=1.8, zorder=5, label='Poles inside C')
    pc.ax.scatter([1.45], [0.4], color=ACCENT_RED, marker='x', s=42, lw=1.8, zorder=5, label='Pole outside C')
    pc.ax.text(0.5, 0.14, 'z₁', fontsize=7.5, color='#14543E', fontweight='bold')
    pc.ax.text(-0.55, -0.45, 'z₂', fontsize=7.5, color='#14543E', fontweight='bold')
    pc.ax.text(1.5, 0.3, 'z₃', fontsize=7.5, color=ACCENT_RED, fontweight='bold')
    pc.ax.text(-1.18, 0.98, r'$\oint = 2\pi i\,\Sigma\mathrm{Res}(\mathrm{in})$', fontsize=6.8, color=TEAL_DARK, fontweight='bold')
    pc.ax.set_xlim(-1.6, 1.9)
    pc.ax.set_ylim(-1.35, 1.35)
    pc.ax.set_aspect('equal')
    pc.ax.legend(loc='lower right', fontsize=6.2, frameon=True)
    return prefix_svg_ids(pc.to_svg('Complex plane unit circle contour with poles inside and outside'), 'ece_em_res')


def main():
    os.makedirs(OUT_DIR, exist_ok=True)
    figs = {
        'conceptMap': make_concept_map(),
        'eigenGeom': make_eigen_geom(),
        'bayesTree': make_bayes_tree(),
        'normalRule': make_normal_rule(),
        'binomPoisson': make_binom_poisson(),
        'calculusExtrema': make_calculus_extrema(),
        'odeResponse': make_ode_response(),
        'contourResidue': make_contour_residue(),
    }
    lines = ['// Auto-generated by tools/notes/gen_gate_ec_engmath_figs.py\n']
    for k, v in figs.items():
        escaped = v.replace('`', '\\`').replace('${', '\\${')
        lines.append(f'export const {k} = `{escaped}`;\n')
    with open(OUT_PATH, 'w', encoding='utf-8') as f:
        f.writelines(lines)
    print(f'Wrote {len(figs)} SVGs to {OUT_PATH}')


if __name__ == '__main__':
    main()
