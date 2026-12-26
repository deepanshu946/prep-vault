#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 07:
Limits, Continuity & Differentiability (with Applications of Derivatives).
Outputs: tools/notes/sheets/figs/math-limits-continuity-differentiability.mjs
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
    f.node('L', "Limits\n0/0 · ∞/∞ · 1^∞\nSeries · L'Hôpital", highlight=True)
    f.node('C', 'Continuity\nLHL = RHL = f(a)\n[x] · {x} · pieces')
    f.node('D', 'Differentiability\nLHD = RHD finite\n|x| · max/min')
    f.node('DR', "Derivatives\nChain · Implicit\nParametric · Leibniz", highlight=True)
    f.node('A', "Applications\nMonotonicity · Extrema\nRate · Optimisation")
    f.edge('L', 'C', 'equals f(a)')
    f.edge('C', 'D', 'smooth')
    f.edge('D', 'DR', 'compute f′')
    f.edge('DR', 'A', 'sign of f′')
    return f.to_svg(aria_label='Chapter concept map: Limits to Applications of Derivatives')


def make_sandwich_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.45, height_in=2.15, xlabel='x', ylabel='y')
    ax = pc.ax
    x_pos = np.linspace(0.008, 0.85, 600)
    x_neg = -x_pos[::-1]
    x = np.concatenate([x_neg, x_pos])
    y = x * np.sin(1.0 / x)
    ax.plot(x, np.abs(x), color='#A4452C', ls='--', lw=1.25, label='h(x) = |x|')
    ax.plot(x, -np.abs(x), color='#4B47B0', ls='--', lw=1.25, label='g(x) = −|x|')
    ax.plot(x, y, color='#7A3B6E', lw=1.35, label='x sin(1/x)')
    ax.scatter([0], [0], facecolor='#FFFFFF', edgecolor='#7A3B6E', s=28, linewidth=1.5, zorder=6)
    ax.set_xlim(-0.88, 0.88)
    ax.set_ylim(-0.92, 0.92)
    ax.set_xticks([-0.5, 0.5])
    ax.set_yticks([-0.5, 0.5])
    ax.text(0.46, 0.68, 'h = |x|', fontsize=6.8, color='#A4452C', fontweight='bold')
    ax.text(0.44, -0.76, 'g = −|x|', fontsize=6.8, color='#4B47B0', fontweight='bold')
    ax.text(-0.78, 0.16, 'x sin(1/x)', fontsize=6.5, color='#7A3B6E', fontweight='bold')
    ax.annotate('L = 0', xy=(0, 0), xytext=(0.24, -0.66),
                fontsize=6.8, color='#55284C', fontweight='bold',
                arrowprops=dict(arrowstyle='->', color='#55284C', lw=0.9))
    return pc.to_svg(aria_label='Sandwich theorem squeezing x sin(1/x) between -|x| and |x| to 0')


def make_removable_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=2.45, height_in=1.95, xlabel='x', ylabel='y')
    ax = pc.ax
    x1 = np.linspace(-0.6, 0.94, 80)
    x2 = np.linspace(1.06, 2.4, 80)
    ax.plot(x1, x1 + 1, color='#7A3B6E', lw=1.9)
    ax.plot(x2, x2 + 1, color='#7A3B6E', lw=1.9)
    # hole at (1, 2)
    ax.scatter([1], [2], facecolor='#FFFFFF', edgecolor='#7A3B6E', s=32, linewidth=1.6, zorder=6)
    # displaced point f(1) = 1
    ax.scatter([1], [1], color='#A4452C', s=28, zorder=6)
    ax.plot([1, 1], [0, 2], color='#7A3B6E', ls=':', lw=0.9, alpha=0.7)
    ax.set_xlim(-0.5, 2.5)
    ax.set_ylim(-0.3, 3.6)
    ax.set_xticks([1, 2])
    ax.set_yticks([1, 2, 3])
    ax.text(0.28, 2.25, 'limit = 2', fontsize=6.4, color='#55284C', fontweight='bold')
    ax.text(1.12, 0.80, 'f(1) = 1', fontsize=6.4, color='#A4452C', fontweight='bold')
    return pc.to_svg(aria_label='Removable discontinuity at x=1 where limit equals 2 but f(1)=1')


def make_jump_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=2.45, height_in=1.95, xlabel='x', ylabel='y')
    ax = pc.ax
    x1 = np.linspace(-0.6, 1.0, 80)
    x2 = np.linspace(1.0, 2.5, 80)
    ax.plot(x1, 0.7 * x1 + 0.3, color='#7A3B6E', lw=1.9)
    ax.plot(x2, 0.5 * x2 + 1.8, color='#7A3B6E', lw=1.9)
    # LHL at (1, 1) open, RHL at (1, 2.3) closed
    ax.scatter([1], [1.0], facecolor='#FFFFFF', edgecolor='#7A3B6E', s=32, linewidth=1.6, zorder=6)
    ax.scatter([1], [2.3], color='#7A3B6E', s=28, zorder=6)
    ax.annotate('', xy=(1.0, 2.2), xytext=(1.0, 1.1),
                arrowprops=dict(arrowstyle='<->', color='#A4452C', lw=1.1))
    ax.text(1.12, 1.58, 'jump', fontsize=6.4, color='#A4452C', fontweight='bold')
    ax.text(0.15, 1.25, 'LHL=1', fontsize=6.3, color='#55284C', fontweight='bold')
    ax.text(1.14, 2.65, 'RHL=2.3', fontsize=6.3, color='#55284C', fontweight='bold')
    ax.set_xlim(-0.5, 2.5)
    ax.set_ylim(-0.3, 3.6)
    ax.set_xticks([1, 2])
    ax.set_yticks([1, 2, 3])
    return pc.to_svg(aria_label='Jump discontinuity at x=1 where LHL is not equal to RHL')


def make_corner_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=2.45, height_in=1.95, xlabel='x', ylabel='y')
    ax = pc.ax
    x = np.linspace(-1.6, 1.6, 200)
    ax.plot(x, np.abs(x), color='#7A3B6E', lw=2.0, label='|x|')
    ax.plot(x, x * np.abs(x), color='#A4452C', lw=1.45, ls='--', label='x|x|')
    ax.scatter([0], [0], color='#7A3B6E', s=26, zorder=6)
    ax.set_xlim(-1.7, 1.7)
    ax.set_ylim(-2.4, 2.4)
    ax.set_xticks([-1, 1])
    ax.set_yticks([-2, -1, 1, 2])
    ax.text(-1.55, 1.72, 'slope −1', fontsize=6.1, color='#55284C', fontweight='bold')
    ax.text(0.55, 1.72, 'slope +1', fontsize=6.1, color='#55284C', fontweight='bold')
    ax.text(0.85, 0.25, 'x|x|', fontsize=6.2, color='#A4452C', fontweight='bold')
    ax.text(-0.92, -1.55, 'smooth', fontsize=6.0, color='#A4452C', fontweight='bold')
    return pc.to_svg(aria_label='Sharp corner non-differentiability of |x| vs smooth x|x| at origin')


def make_lmvt_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.45, height_in=2.15, xlabel='x', ylabel='y')
    ax = pc.ax
    # f(x) = -0.3*(x-1.2)^2 + 2.3 + 0.35*x  on [a, b] = [0.4, 3.6]
    def f(x):
        return -0.32 * (x - 1.5) ** 2 + 2.0 + 0.32 * x

    def df(x):
        return -0.64 * (x - 1.5) + 0.32

    a, b = 0.4, 3.4
    xs = np.linspace(0.15, 3.7, 200)
    ax.plot(xs, f(xs), color='#7A3B6E', lw=2.0)
    fa, fb = f(a), f(b)
    m = (fb - fa) / (b - a)
    c = 0.5 * (a + b)  # exact for quadratic!
    fc = f(c)
    # secant line
    ax.plot([a, b], [fa, fb], color='#4B47B0', ls='--', lw=1.35)
    # parallel tangent at c
    tx = np.linspace(c - 1.0, c + 1.0, 40)
    ax.plot(tx, fc + m * (tx - c), color='#A4452C', lw=1.6)
    ax.scatter([a, b, c], [fa, fb, fc], color=['#4B47B0', '#4B47B0', '#A4452C'], s=28, zorder=6)
    ax.plot([a, a], [0, fa], color='#4B47B0', ls=':', lw=0.85)
    ax.plot([c, c], [0, fc], color='#A4452C', ls=':', lw=0.85)
    ax.plot([b, b], [0, fb], color='#4B47B0', ls=':', lw=0.85)
    lbl_bg = dict(facecolor='#FFFFFF', edgecolor='none', pad=0.8, alpha=0.88)
    ax.text(a, 0.12, 'a', fontsize=7.0, color='#4B47B0', fontweight='bold', ha='center', bbox=lbl_bg)
    ax.text(c, 0.12, 'c', fontsize=7.0, color='#A4452C', fontweight='bold', ha='center', bbox=lbl_bg)
    ax.text(b, 0.12, 'b', fontsize=7.0, color='#4B47B0', fontweight='bold', ha='center', bbox=lbl_bg)
    ax.text(1.9, 2.86, 'tangent // secant', fontsize=6.5, color='#A4452C', fontweight='bold', ha='center')
    ax.text(2.15, 1.56, 'secant', fontsize=6.3, color='#4B47B0', fontweight='bold')
    ax.set_xlim(0.0, 3.85)
    ax.set_ylim(-0.1, 3.25)
    ax.set_xticks([])
    ax.set_yticks([])
    return pc.to_svg(aria_label="Lagrange Mean Value Theorem showing tangent at c parallel to secant from a to b")


def make_extrema_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.45, height_in=2.15, xlabel='x', ylabel='y')
    ax = pc.ax
    x = np.linspace(-2.12, 2.12, 260)
    y = x ** 3 - 3 * x
    # color-coded monotonic segments
    x_l = np.linspace(-2.12, -1.0, 90)
    x_m = np.linspace(-1.0, 1.0, 90)
    x_r = np.linspace(1.0, 2.12, 90)
    ax.plot(x_l, x_l ** 3 - 3 * x_l, color='#7A3B6E', lw=2.0)
    ax.plot(x_m, x_m ** 3 - 3 * x_m, color='#A4452C', lw=2.0)
    ax.plot(x_r, x_r ** 3 - 3 * x_r, color='#7A3B6E', lw=2.0)
    # horizontal tangents at max (-1, 2) and min (1, -2)
    ax.plot([-1.55, -0.45], [2, 2], color='#55284C', ls='--', lw=1.0)
    ax.plot([0.45, 1.55], [-2, -2], color='#55284C', ls='--', lw=1.0)
    ax.scatter([-1, 1], [2, -2], color='#7A3B6E', s=30, zorder=6)
    ax.scatter([0], [0], facecolor='#FFFFFF', edgecolor='#4B47B0', s=32, linewidth=1.6, zorder=6)
    ax.text(-1.0, 2.38, 'local max', fontsize=6.4, color='#55284C', fontweight='bold', ha='center')
    ax.text(1.0, -2.68, 'local min', fontsize=6.4, color='#55284C', fontweight='bold', ha='center')
    ax.text(0.22, 0.25, 'inflection', fontsize=6.1, color='#4B47B0', fontweight='bold')
    ax.text(-1.72, -1.25, "f′ > 0", fontsize=6.3, color='#7A3B6E', fontweight='bold')
    ax.text(-0.68, 0.52, "f′ < 0", fontsize=6.3, color='#A4452C', fontweight='bold')
    ax.text(1.48, 0.85, "f′ > 0", fontsize=6.3, color='#7A3B6E', fontweight='bold')
    ax.set_xlim(-2.25, 2.25)
    ax.set_ylim(-3.1, 3.1)
    ax.set_xticks([-1, 1])
    ax.set_yticks([-2, 2])
    return pc.to_svg(aria_label='Cubic curve y=x^3-3x showing local maximum, inflection point, local minimum and derivative signs')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    sandwich_plot = make_sandwich_plot()
    removable_plot = make_removable_plot()
    jump_plot = make_jump_plot()
    corner_plot = make_corner_plot()
    lmvt_plot = make_lmvt_plot()
    extrema_plot = make_extrema_plot()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-limits-continuity-differentiability.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_lcd_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const sandwichPlot = fig({js_str(sandwich_plot)}, String.raw`Sandwich theorem: $-|x|\\le x\\sin(1/x)\\le |x|$ forces limit $0$`)\n")
        f.write(f"export const removablePlot = fig({js_str(removable_plot)}, String.raw`Removable: LHL $=$ RHL $\\neq f(1)$`)\n")
        f.write(f"export const jumpPlot = fig({js_str(jump_plot)}, String.raw`Jump: LHL $\\neq$ RHL (e.g. $[x]$)`)\n")
        f.write(f"export const cornerPlot = fig({js_str(corner_plot)}, String.raw`$|x|$: corner (LHD$\\neq$RHD); $x|x|$: smooth`)\n")
        f.write(f"export const lmvtPlot = fig({js_str(lmvt_plot)}, String.raw`LMVT: $f'(c)=\\frac{{f(b)-f(a)}}{{b-a}}$; Rolle when $f(a)=f(b)$`)\n")
        f.write(f"export const extremaPlot = fig({js_str(extrema_plot)}, String.raw`$x^3-3x$: max ($+\\to-$), min ($-\\to+$), inflection at $0$`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
