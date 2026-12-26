#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 08:
Integral Calculus (Indefinite, Definite, Application of Integrals).
Outputs: tools/notes/sheets/figs/math-integral-calculus.mjs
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
    f.node('IND', 'Indefinite\nSub · Parts · PF\nTrig · eˣ(f+f′)', highlight=True)
    f.node('DEF', 'Definite\nFTC · King’s\nEven/Odd · Periodic', highlight=True)
    f.node('SPC', 'Special Forms\n|x| · [x] · Leibniz\nLimit of Sum · Beta')
    f.node('ARE', 'Area Between\nCurves\ndx vs dy Strips', highlight=True)
    f.edge('IND', 'DEF', 'FTC: F(b)−F(a)')
    f.edge('DEF', 'SPC', 'symmetry & limits')
    f.edge('DEF', 'ARE', 'signed → |y|')
    return f.to_svg(aria_label='Chapter concept map: Indefinite to Definite to Area')


def make_riemann_signed_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.85, height_in=2.15, xlabel='x', ylabel='y')
    ax = pc.ax
    x = np.linspace(0, 2 * np.pi, 300)
    y = np.sin(x)
    # Riemann rectangles on [0, pi]
    n = 6
    dx = np.pi / n
    for k in range(n):
        xm = (k + 0.5) * dx
        h = np.sin(xm)
        rect = ax.bar(k * dx, h, width=dx, align='edge',
                      facecolor='#7A3B6E', alpha=0.18, edgecolor='#7A3B6E', lw=0.9, zorder=2)
    # Signed area shading
    x1 = np.linspace(0, np.pi, 150)
    x2 = np.linspace(np.pi, 2 * np.pi, 150)
    ax.fill_between(x1, 0, np.sin(x1), color='#7A3B6E', alpha=0.12, zorder=1)
    ax.fill_between(x2, 0, np.sin(x2), color='#A4452C', alpha=0.22, zorder=1)
    pc.plot(x, y, lw=2.0)
    ax.text(np.pi / 2, 0.42, '+2 (area)', ha='center', fontsize=7.0, fontweight='bold', color='#55284C')
    ax.text(1.5 * np.pi, -0.52, '−2 (signed)', ha='center', fontsize=7.0, fontweight='bold', color='#A4452C')
    ax.set_xlim(-0.25, 2 * np.pi + 0.35)
    ax.set_ylim(-1.32, 1.32)
    ax.set_xticks([0, np.pi / 2, np.pi, 1.5 * np.pi, 2 * np.pi])
    ax.set_xticklabels(['0', 'π/2', 'π', '3π/2', '2π'], fontsize=6.8)
    ax.set_yticks([-1, 1])
    return pc.to_svg(aria_label='Riemann rectangles and signed area for y = sin(x) on [0, 2pi]')


def make_kings_sym_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.85, height_in=2.15, xlabel='x', ylabel='y')
    ax = pc.ax
    a, b = 0.5, 4.5
    mid = 0.5 * (a + b)
    x = np.linspace(a, b, 240)
    f = lambda t: 0.35 + 0.42 * np.sin(0.95 * (t - 0.5)) + 0.22 * (t - 0.5)
    y1 = f(x)
    y2 = f(a + b - x)
    ax.fill_between(x, 0, y1, color='#7A3B6E', alpha=0.14, zorder=1)
    pc.plot(x, y1, color='#7A3B6E', lw=2.0, label='f(x)')
    pc.plot(x, y2, color='#A4452C', lw=1.7, ls='--', label='f(a+b−x)')
    ax.axvline(mid, color='#55284C', ls=':', lw=1.1, zorder=2)
    ax.text(mid, 1.37, 'x = (a+b)/2', ha='center', fontsize=6.6, color='#55284C', fontweight='bold')
    ax.text(0.85, 1.18, 'f(a+b−x)', fontsize=6.7, color='#A4452C', fontweight='bold')
    ax.text(3.55, 1.24, 'f(x)', fontsize=6.8, color='#7A3B6E', fontweight='bold')
    ax.set_xlim(0.0, 5.0)
    ax.set_ylim(-0.1, 1.52)
    ax.set_xticks([a, mid, b])
    ax.set_xticklabels(['a', '(a+b)/2', 'b'], fontsize=7.0)
    ax.set_yticks([])
    return pc.to_svg(aria_label='King property symmetry: f(x) and f(a+b-x) enclose equal area')


def make_area_two_curves_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.85, height_in=2.2, xlabel='x', ylabel='y')
    ax = pc.ax
    x = np.linspace(0, 4.4, 240)
    y_top = 2 * np.sqrt(x)      # y^2 = 4x (a=1)
    y_bot = x**2 / 4            # x^2 = 4y (a=1)
    xf = np.linspace(0, 4, 200)
    ax.fill_between(xf, xf**2 / 4, 2 * np.sqrt(xf), color='#7A3B6E', alpha=0.18, zorder=1)
    pc.plot(x, y_top, color='#7A3B6E', lw=2.0)
    pc.plot(x, y_bot, color='#55284C', lw=1.9)
    # Vertical dx strip
    xs = 1.9
    ax.bar(xs, 2 * np.sqrt(xs) - xs**2 / 4, bottom=xs**2 / 4, width=0.22,
           facecolor='#A4452C', alpha=0.55, edgecolor='#A4452C', lw=0.8, zorder=3)
    ax.text(xs + 0.14, 1.85, 'dx', fontsize=6.8, color='#A4452C', fontweight='bold')
    pc.point(0, 0, '(0,0)', dx=6, dy=-12)
    pc.point(4, 4, '(4,4)', dx=-28, dy=6)
    ax.text(1.15, 3.25, 'y² = 4x', fontsize=7.0, color='#7A3B6E', fontweight='bold')
    ax.text(2.95, 1.35, 'x² = 4y', fontsize=7.0, color='#55284C', fontweight='bold')
    ax.text(1.02, 1.32, 'A = 16/3', fontsize=6.6, color='#55284C', fontweight='bold', ha='center')
    ax.set_xlim(-0.45, 4.8)
    ax.set_ylim(-0.55, 4.95)
    ax.set_xticks([2, 4])
    ax.set_yticks([2, 4])
    return pc.to_svg(aria_label='Area between y squared = 4x and x squared = 4y with vertical dx strip')


def make_strip_vertical_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.6, height_in=2.1, xlabel='x', ylabel='y')
    ax = pc.ax
    y = np.linspace(-1.4, 2.35, 200)
    x_par = y**2
    x_lin = y + 2
    # Shade region between y=-1 and y=2
    yf = np.linspace(-1, 2, 160)
    ax.fill_betweenx(yf, yf**2, yf + 2, color='#7A3B6E', alpha=0.14, zorder=1)
    pc.plot(x_par, y, color='#7A3B6E', lw=1.9)
    pc.plot(x_lin, y, color='#55284C', lw=1.8)
    # Split line at x=1
    ax.axvline(1, color='#A4452C', ls='--', lw=1.2, zorder=3)
    # Two vertical strips
    ax.bar(0.45, 2 * np.sqrt(0.45), bottom=-np.sqrt(0.45), width=0.18,
           facecolor='#A4452C', alpha=0.45, edgecolor='#A4452C', lw=0.7, zorder=3)
    ax.bar(2.45, np.sqrt(2.45) - (2.45 - 2), bottom=2.45 - 2, width=0.18,
           facecolor='#A4452C', alpha=0.45, edgecolor='#A4452C', lw=0.7, zorder=3)
    pc.point(1, -1, '(1,−1)', dx=8, dy=-12)
    pc.point(4, 2, '(4,2)', dx=-26, dy=6)
    ax.text(1.08, 2.22, 'split at x=1', fontsize=6.2, color='#A4452C', fontweight='bold')
    ax.set_xlim(-0.35, 4.7)
    ax.set_ylim(-1.75, 2.7)
    ax.set_xticks([1, 4])
    ax.set_yticks([-1, 2])
    return pc.to_svg(aria_label='Vertical dx strips requiring two integrals split at x = 1')


def make_strip_horizontal_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.6, height_in=2.1, xlabel='x', ylabel='y')
    ax = pc.ax
    y = np.linspace(-1.4, 2.35, 200)
    x_par = y**2
    x_lin = y + 2
    yf = np.linspace(-1, 2, 160)
    ax.fill_betweenx(yf, yf**2, yf + 2, color='#7A3B6E', alpha=0.14, zorder=1)
    pc.plot(x_par, y, color='#7A3B6E', lw=1.9)
    pc.plot(x_lin, y, color='#55284C', lw=1.8)
    # Single horizontal strip at y=0.7
    ys = 0.7
    ax.barh(ys, (ys + 2) - ys**2, left=ys**2, height=0.22,
            facecolor='#2F7A52', alpha=0.55, edgecolor='#2F7A52', lw=0.8, zorder=3)
    ax.text(1.6, ys + 0.25, 'right − left', fontsize=6.2, color='#2F7A52', fontweight='bold', ha='center')
    pc.point(1, -1, '(1,−1)', dx=8, dy=-12)
    pc.point(4, 2, '(4,2)', dx=-26, dy=6)
    ax.set_xlim(-0.35, 4.7)
    ax.set_ylim(-1.75, 2.7)
    ax.set_xticks([1, 4])
    ax.set_yticks([-1, 2])
    return pc.to_svg(aria_label='Single horizontal dy strip for x = y squared and x = y + 2')


def make_gif_staircase_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.6, height_in=1.95, xlabel='x', ylabel='y')
    ax = pc.ax
    for k in range(5):
        if k > 0:
            ax.bar(k, k, width=1.0, align='edge', facecolor='#7A3B6E',
                   alpha=0.18 + 0.05 * k, edgecolor='#7A3B6E', lw=1.0, zorder=2)
            ax.text(k + 0.5, k / 2, str(k), ha='center', va='center',
                    fontsize=7.2, color='#55284C', fontweight='bold')
        ax.plot([k, k + 1], [k, k], color='#7A3B6E', lw=2.0, zorder=4)
        ax.scatter([k], [k], color='#7A3B6E', s=18, zorder=5)
        ax.scatter([k + 1], [k], facecolor='#FFFFFF', edgecolor='#7A3B6E', s=18, lw=1.1, zorder=5)
    ax.set_xlim(-0.2, 5.4)
    ax.set_ylim(-0.3, 4.7)
    ax.set_xticks([1, 2, 3, 4, 5])
    ax.set_yticks([1, 2, 3, 4])
    return pc.to_svg(aria_label='Staircase area under greatest integer function [x] from 0 to 5')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    riemann_signed = make_riemann_signed_plot()
    kings_sym = make_kings_sym_plot()
    area_two_curves = make_area_two_curves_plot()
    strip_vertical = make_strip_vertical_plot()
    strip_horizontal = make_strip_horizontal_plot()
    gif_staircase = make_gif_staircase_plot()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-integral-calculus.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_ic_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const riemannSigned = fig({js_str(riemann_signed)}, String.raw`Riemann sum & signed area: $\\int_0^{{2\\pi}}\\sin x\\,dx=0$, while total area $=\\int_0^{{2\\pi}}|\\sin x|\\,dx=4$`)\n")
        f.write(f"export const kingsSym = fig({js_str(kings_sym)}, String.raw`King’s reflection $x\\mapsto a+b-x$ flips the curve across $x=\\tfrac{{a+b}}{{2}}$, preserving the area`)\n")
        f.write(f"export const areaTwoCurves = fig({js_str(area_two_curves)}, String.raw`Overlap of $y^2=4x$ and $x^2=4y$ ($a=1$): vertical $dx$ strip gives $A=\\tfrac{{16}}{{3}}$`)\n")
        f.write(f"export const stripVertical = fig({js_str(strip_vertical)}, String.raw`Vertical $dx$ strips: bottom curve switches at $x=1$, forcing two integrals`)\n")
        f.write(f"export const stripHorizontal = fig({js_str(strip_horizontal)}, String.raw`Horizontal $dy$ strip: one integral $\\int_{{-1}}^{{2}}[(y+2)-y^2]\\,dy=\\tfrac{{9}}{{2}}$`)\n")
        f.write(f"export const gifStaircase = fig({js_str(gif_staircase)}, String.raw`Area under $[x]$ from $0$ to $n$ sums unit-width steps: $0+1+\\cdots+(n-1)=\\tfrac{{n(n-1)}}{{2}}$`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
