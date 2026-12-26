#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 09:
Differential Equations.
Outputs: tools/notes/sheets/figs/math-differential-equations.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('OD', 'Order & Degree\nHighest derivative\nPolynomial check', highlight=True)
    f.node('FM', 'Formation\nn constants →\norder-n DE')
    f.node('SL', '1st-Order Solving\nSep · Homog · Linear\nBernoulli · Exact', highlight=True)
    f.node('AP', 'Applications\nSlope · Curve pt\nGrowth · Cooling')
    f.edge('OD', 'FM', 'eliminate C')
    f.edge('FM', 'SL', 'integrate')
    f.edge('SL', 'AP', 'initial cond.')
    return f.to_svg(aria_label='Chapter concept map: Order and Degree to Applications')


def make_decision_tree() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('S0', '1st-Order\nDE', highlight=True)
    f.node('S1', 'Separable\n∫dy/g = ∫f dx')
    f.node('S2', 'Linear in y\nIF = e^∫P(x)dx')
    f.node('S3', 'Linear in x\nIF = e^∫P(y)dy')
    f.node('S4', 'Homogeneous\nput y = vx')
    f.node('S5', 'Bernoulli / f(y)\nz = y¹⁻ⁿ')
    f.node('S6', 'Exact Group\nd(xy), d(y/x)')
    f.edge('S0', 'S1', '1. f(x)g(y)?')
    f.edge('S1', 'S2', 'no')
    f.edge('S2', 'S3', 'no')
    f.edge('S3', 'S4', 'no')
    f.edge('S4', 'S5', 'no')
    f.edge('S5', 'S6', 'no')
    return f.to_svg(aria_label='Solver decision flowchart for first-order differential equations')


def make_family_ortho_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.7, height_in=1.9, xlabel='x', ylabel='y')
    ax = pc.ax
    th = np.linspace(0, 2 * np.pi, 320)
    # Family: circles through origin with centre (a, a) on y = x: x^2 + y^2 - 2a(x+y) = 0
    for a, alpha in [(0.75, 0.55), (1.15, 0.8), (1.55, 1.0)]:
        r = a * np.sqrt(2.0)
        x = a + r * np.cos(th)
        y = a + r * np.sin(th)
        ax.plot(x, y, color='#7A3B6E', lw=1.6, alpha=alpha)
    # Orthogonal family: circles through origin with centre (b, -b) on y = -x
    for b, alpha in [(0.8, 0.65), (1.25, 0.95)]:
        r = b * np.sqrt(2.0)
        x = b + r * np.cos(th)
        y = b * -1.0 + r * np.sin(th)
        ax.plot(x, y, color='#A4452C', lw=1.35, ls='--', alpha=alpha)
    # Centre locus y = x
    t = np.linspace(-1.0, 2.8, 100)
    ax.plot(t, t, color='#55284C', lw=0.95, ls=':', alpha=0.8)
    ax.scatter([0], [0], color='#55284C', s=24, zorder=6)
    ax.text(2.55, 2.85, 'y = x', fontsize=6.4, color='#55284C', fontweight='bold')
    ax.text(2.45, 0.35, 'family', fontsize=6.2, color='#7A3B6E', fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.12', facecolor='white', edgecolor='none', alpha=0.85))
    ax.text(2.05, -2.25, 'ortho.', fontsize=6.2, color='#A4452C', fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.12', facecolor='white', edgecolor='none', alpha=0.85))
    ax.set_xlim(-1.1, 3.65)
    ax.set_ylim(-2.5, 3.65)
    ax.set_aspect('equal', adjustable='box')
    ax.set_xticks([-1, 1, 2, 3])
    ax.set_yticks([-2, -1, 1, 2, 3])
    return pc.to_svg(aria_label='Family of circles through origin with centre on y=x and orthogonal trajectories')


def make_slope_field_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.7, height_in=1.9, xlabel='x', ylabel='y')
    ax = pc.ax
    # Slope field for y' + y = 1 => y' = 1 - y
    xs = np.linspace(-0.2, 3.2, 12)
    ys = np.linspace(-0.2, 2.2, 9)
    seg = 0.115
    for x0 in xs:
        for y0 in ys:
            m = 1.0 - y0
            ang = np.arctan(m)
            dx = seg * np.cos(ang)
            dy = seg * np.sin(ang)
            ax.plot([x0 - dx, x0 + dx], [y0 - dy, y0 + dy], color='#7A3B6E', lw=0.85, alpha=0.42)
    # Particular solutions y = 1 + C e^(-x)
    x = np.linspace(-0.25, 3.35, 220)
    y_lo = 1.0 - np.exp(-x)       # y(0) = 0
    y_hi = 1.0 + np.exp(-x)       # y(0) = 2
    ax.axhline(1.0, color='#55284C', lw=1.1, ls='--')
    ax.plot(x, y_lo, color='#7A3B6E', lw=2.0)
    ax.plot(x, y_hi, color='#A4452C', lw=2.0)
    pc.point(0, 0, '(0,0)', dx=7, dy=-10)
    pc.point(0, 2, '(0,2)', dx=7, dy=5)
    ax.text(2.15, 1.32, 'y = 1 (steady)', fontsize=6.0, color='#55284C', fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.12', facecolor='white', edgecolor='none', alpha=0.88))
    ax.text(1.35, 0.38, '1 − e⁻ˣ', fontsize=6.2, color='#7A3B6E', fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.12', facecolor='white', edgecolor='none', alpha=0.88))
    ax.text(1.15, 1.62, '1 + e⁻ˣ', fontsize=6.2, color='#A4452C', fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.12', facecolor='white', edgecolor='none', alpha=0.88))
    ax.set_xlim(-0.4, 3.45)
    ax.set_ylim(-0.35, 2.45)
    ax.set_xticks([0, 1, 2, 3])
    ax.set_yticks([0, 1, 2])
    return pc.to_svg(aria_label='Slope field for dy/dx + y = 1 with two particular solutions')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    decision_tree = make_decision_tree()
    family_ortho = make_family_ortho_plot()
    slope_field = make_slope_field_plot()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-differential-equations.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_de_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const decisionTree = {js_str(decision_tree)}\n")
        f.write(f"export const familyOrthoPlot = fig({js_str(family_ortho)}, String.raw`Circles $x^2+y^2-2a(x+y)=0$ ($n=1$, order $1$) & orthogonal family (dashed)`)\n")
        f.write(f"export const slopeFieldPlot = fig({js_str(slope_field)}, String.raw`Slope field of $y'+y=1$: particular curves $y=1+Ce^{{-x}}$ converge to $y=1$`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
