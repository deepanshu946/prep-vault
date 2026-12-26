#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 01:
Sets, Relations & Functions (with Inverse Trigonometric Functions).
Outputs: tools/notes/sheets/figs/math-sets-relations-functions.mjs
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
    f.node('S', 'Sets & Algebra\nUnion · Venn · P(A)', highlight=True)
    f.node('P', 'Cartesian Product\nA × B (mn pairs)')
    f.node('R', 'Relations\nRefl · Sym · Trans\nEquivalence Classes')
    f.node('F', 'Functions\nDomain · Range\n1-1 · Onto · Inverse', highlight=True)
    f.node('SP', 'Special & ITF\n[x] · {x} · sin⁻¹x')
    f.edge('S', 'P', 'ordered pairs')
    f.edge('P', 'R', 'subset of A×B')
    f.edge('R', 'F', 'unique output')
    f.edge('F', 'SP', 'restrict domain')
    return f.to_svg(aria_label='Chapter concept map: Sets to Inverse Trig')


def make_venn3() -> str:
    return '''<svg viewBox="0 0 260 175" role="img" aria-label="Three-set Venn diagram with seven regions labelled">
  <rect x="6" y="6" width="248" height="163" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.2"/>
  <text x="16" y="22" class="lbb">U</text>
  <circle cx="102" cy="70" r="46" fill="#7A3B6E" fill-opacity="0.14" stroke="#7A3B6E" stroke-width="1.5"/>
  <circle cx="158" cy="70" r="46" fill="#B03A5B" fill-opacity="0.12" stroke="#B03A5B" stroke-width="1.5"/>
  <circle cx="130" cy="116" r="46" fill="#4B47B0" fill-opacity="0.12" stroke="#4B47B0" stroke-width="1.5"/>
  <text x="58" y="34" class="lbb">A</text>
  <text x="196" y="34" class="lbb">B</text>
  <text x="176" y="154" class="lbb">C</text>
  <text x="82" y="62" class="lbs" text-anchor="middle">A only</text>
  <text x="178" y="62" class="lbs" text-anchor="middle">B only</text>
  <text x="130" y="144" class="lbs" text-anchor="middle">C only</text>
  <text x="130" y="53" class="lb" text-anchor="middle">A∩B</text>
  <text x="101" y="102" class="lb" text-anchor="middle">A∩C</text>
  <text x="159" y="102" class="lb" text-anchor="middle">B∩C</text>
  <text x="130" y="87" class="lbb" text-anchor="middle">A∩B∩C</text>
</svg>'''


def make_arrow_map(title_a, title_b, a_pts, b_pts, edges, aria):
    elems = [
        f'<ellipse cx="44" cy="64" rx="28" ry="48" fill="#F1E5EE" stroke="#7A3B6E" stroke-width="1.3"/>',
        f'<ellipse cx="136" cy="64" rx="28" ry="48" fill="#F1E5EE" stroke="#55284C" stroke-width="1.3"/>',
        f'<text x="44" y="12" class="lbb" text-anchor="middle">{title_a}</text>',
        f'<text x="136" y="12" class="lbb" text-anchor="middle">{title_b}</text>',
    ]
    for x, y, lbl in a_pts:
        elems.append(f'<circle cx="{x}" cy="{y}" r="2.6" fill="#7A3B6E"/>')
        elems.append(f'<text x="{x - 7}" y="{y + 3}" class="lb" text-anchor="end">{lbl}</text>')
    for x, y, lbl in b_pts:
        elems.append(f'<circle cx="{x}" cy="{y}" r="2.6" fill="#55284C"/>')
        elems.append(f'<text x="{x + 7}" y="{y + 3}" class="lb" text-anchor="start">{lbl}</text>')
    for (x1, y1), (x2, y2) in edges:
        dx, dy = x2 - x1, y2 - y1
        L = (dx * dx + dy * dy) ** 0.5
        ux, uy = dx / L, dy / L
        sx, sy = x1 + 4 * ux, y1 + 4 * uy
        ex, ey = x2 - 5 * ux, y2 - 5 * uy
        elems.append(f'<line x1="{sx:.1f}" y1="{sy:.1f}" x2="{ex:.1f}" y2="{ey:.1f}" stroke="#A4452C" stroke-width="1.4"/>')
        # arrowhead
        ang = np.arctan2(dy, dx)
        p1x, p1y = ex - 4.5 * np.cos(ang - 0.42), ey - 4.5 * np.sin(ang - 0.42)
        p2x, p2y = ex - 4.5 * np.cos(ang + 0.42), ey - 4.5 * np.sin(ang + 0.42)
        elems.append(f'<polygon points="{ex:.1f},{ey:.1f} {p1x:.1f},{p1y:.1f} {p2x:.1f},{p2y:.1f}" fill="#A4452C"/>')
    return f'<svg viewBox="0 0 180 120" role="img" aria-label="{aria}">' + ''.join(elems) + '</svg>'


def make_gif_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.4, height_in=2.15, xlabel='x', ylabel='y')
    ax = pc.ax
    for k in range(-3, 3):
        ax.plot([k, k + 1], [k, k], color='#7A3B6E', lw=2.0)
        ax.scatter([k], [k], color='#7A3B6E', s=22, zorder=5)
        ax.scatter([k + 1], [k], facecolor='#FFFFFF', edgecolor='#7A3B6E', s=22, linewidth=1.3, zorder=5)
    ax.set_xlim(-3.3, 3.4)
    ax.set_ylim(-3.3, 3.4)
    ax.set_xticks([-2, -1, 1, 2])
    ax.set_yticks([-2, -1, 1, 2])
    return pc.to_svg(aria_label='Graph of greatest integer function y = [x]')


def make_frac_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.4, height_in=2.15, xlabel='x', ylabel='y')
    ax = pc.ax
    for k in range(-3, 3):
        ax.plot([k, k + 1], [0, 1], color='#7A3B6E', lw=2.0)
        ax.scatter([k], [0], color='#7A3B6E', s=22, zorder=5)
        ax.scatter([k + 1], [1], facecolor='#FFFFFF', edgecolor='#7A3B6E', s=22, linewidth=1.3, zorder=5)
    ax.axhline(1, color='#A4452C', ls='--', lw=0.9, alpha=0.8)
    ax.set_xlim(-3.2, 3.3)
    ax.set_ylim(-0.35, 1.45)
    ax.set_xticks([-2, -1, 1, 2])
    ax.set_yticks([1])
    return pc.to_svg(aria_label='Graph of fractional part function y = {x}')


def make_arcsin_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=2.4, height_in=1.95, xlabel='x', ylabel='y')
    x = np.linspace(-1, 1, 200)
    pc.plot(x, np.arcsin(x))
    pc.point(-1, -np.pi / 2, '(-1, -π/2)', dx=4, dy=-2)
    pc.point(1, np.pi / 2, '(1, π/2)', dx=-34, dy=-4)
    pc.ax.set_xlim(-1.45, 1.45)
    pc.ax.set_ylim(-2.1, 2.1)
    pc.ax.set_xticks([-1, 1])
    pc.ax.set_yticks([-np.pi / 2, np.pi / 2])
    pc.ax.set_yticklabels(['-π/2', 'π/2'])
    return pc.to_svg(aria_label='Principal branch of arcsin(x)')


def make_arccos_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=2.4, height_in=1.95, xlabel='x', ylabel='y')
    x = np.linspace(-1, 1, 200)
    pc.plot(x, np.arccos(x))
    pc.point(-1, np.pi, '(-1, π)', dx=4, dy=-4)
    pc.point(1, 0, '(1, 0)', dx=-26, dy=9)
    pc.ax.set_xlim(-1.45, 1.45)
    pc.ax.set_ylim(-0.4, 3.65)
    pc.ax.set_xticks([-1, 1])
    pc.ax.set_yticks([np.pi / 2, np.pi])
    pc.ax.set_yticklabels(['π/2', 'π'])
    return pc.to_svg(aria_label='Principal branch of arccos(x)')


def make_arctan_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=2.4, height_in=1.95, xlabel='x', ylabel='y')
    x = np.linspace(-4, 4, 240)
    pc.plot(x, np.arctan(x))
    pc.ax.axhline(np.pi / 2, color='#A4452C', ls='--', lw=1.0)
    pc.ax.axhline(-np.pi / 2, color='#A4452C', ls='--', lw=1.0)
    pc.ax.set_xlim(-4.3, 4.3)
    pc.ax.set_ylim(-2.15, 2.15)
    pc.ax.set_xticks([-2, 2])
    pc.ax.set_yticks([-np.pi / 2, np.pi / 2])
    pc.ax.set_yticklabels(['-π/2', 'π/2'])
    return pc.to_svg(aria_label='Principal branch of arctan(x)')


def make_arcsin_sin_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.8, height_in=2.1, xlabel='x', ylabel='y')
    x = np.linspace(-2 * np.pi, 2 * np.pi, 500)
    y = np.arcsin(np.sin(x))
    pc.plot(x, y)
    ax = pc.ax
    ax.set_xlim(-6.8, 6.8)
    ax.set_ylim(-2.25, 2.25)
    ax.set_xticks([-2 * np.pi, -1.5 * np.pi, -np.pi, -0.5 * np.pi, 0.5 * np.pi, np.pi, 1.5 * np.pi, 2 * np.pi])
    ax.set_xticklabels(['-2π', '-3π/2', '-π', '-π/2', 'π/2', 'π', '3π/2', '2π'], fontsize=6.2)
    ax.set_yticks([-np.pi / 2, np.pi / 2])
    ax.set_yticklabels(['-π/2', 'π/2'])
    ax.text(0.75, 0.25, 'y = x', fontsize=7.0, color='#55284C', fontweight='bold')
    ax.text(2.65, 1.05, 'π − x', fontsize=7.0, color='#A4452C', fontweight='bold')
    ax.text(4.85, -0.95, 'x − 2π', fontsize=7.0, color='#55284C', fontweight='bold')
    return pc.to_svg(aria_label='Sawtooth graph of arcsin(sin x)')


def make_arccos_cos_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.8, height_in=2.1, xlabel='x', ylabel='y')
    x = np.linspace(-2 * np.pi, 2 * np.pi, 500)
    y = np.arccos(np.cos(x))
    pc.plot(x, y)
    ax = pc.ax
    ax.set_xlim(-6.8, 6.8)
    ax.set_ylim(-0.45, 3.8)
    ax.set_xticks([-2 * np.pi, -np.pi, np.pi, 2 * np.pi])
    ax.set_xticklabels(['-2π', '-π', 'π', '2π'], fontsize=6.8)
    ax.set_yticks([np.pi / 2, np.pi])
    ax.set_yticklabels(['π/2', 'π'])
    ax.text(0.7, 1.85, 'y = x', fontsize=7.0, color='#55284C', fontweight='bold')
    ax.text(4.55, 2.25, '2π − x', fontsize=7.0, color='#A4452C', fontweight='bold')
    ax.text(-2.95, 1.95, '−x', fontsize=7.0, color='#55284C', fontweight='bold')
    return pc.to_svg(aria_label='Triangle wave graph of arccos(cos x)')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    venn3 = make_venn3()
    map_11_into = make_arrow_map(
        'A', 'B',
        [(46, 40, '1'), (46, 64, '2'), (46, 88, '3')],
        [(134, 34, 'a'), (134, 54, 'b'), (134, 74, 'c'), (134, 94, 'd')],
        [((46, 40), (134, 34)), ((46, 64), (134, 74)), ((46, 88), (134, 54))],
        'One-one into function diagram',
    )
    map_many_onto = make_arrow_map(
        'A', 'B',
        [(46, 34, '1'), (46, 54, '2'), (46, 74, '3'), (46, 94, '4')],
        [(134, 46, 'a'), (134, 82, 'b')],
        [((46, 34), (134, 46)), ((46, 54), (134, 46)), ((46, 74), (134, 82)), ((46, 94), (134, 82))],
        'Many-one onto function diagram',
    )
    map_bijection = make_arrow_map(
        'A', 'B',
        [(46, 40, '1'), (46, 64, '2'), (46, 88, '3')],
        [(134, 40, 'a'), (134, 64, 'b'), (134, 88, 'c')],
        [((46, 40), (134, 64)), ((46, 64), (134, 40)), ((46, 88), (134, 88))],
        'Bijection one-one onto diagram',
    )
    gif_plot = make_gif_plot()
    frac_plot = make_frac_plot()
    arcsin_plot = make_arcsin_plot()
    arccos_plot = make_arccos_plot()
    arctan_plot = make_arctan_plot()
    arcsin_sin_plot = make_arcsin_sin_plot()
    arccos_cos_plot = make_arccos_cos_plot()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-sets-relations-functions.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_srf_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const venn3 = fig({js_str(venn3)}, String.raw`Three-set Venn: inclusion–exclusion sums singles, subtracts doubles, adds back $A\\cap B\\cap C$`)\n")
        f.write(f"export const mapOneOneInto = fig({js_str(map_11_into)}, String.raw`One-one into: distinct inputs, $d$ left unmapped`)\n")
        f.write(f"export const mapManyOneOnto = fig({js_str(map_many_onto)}, String.raw`Many-one onto: every element of $B$ is hit`)\n")
        f.write(f"export const mapBijection = fig({js_str(map_bijection)}, String.raw`Bijection: one-one & onto $\\iff$ invertible`)\n")
        f.write(f"export const gifPlot = fig({js_str(gif_plot)}, String.raw`$y=[x]$: left-closed, right-open unit steps; jumps at $x\\in\\mathbb{{Z}}$`)\n")
        f.write(f"export const fracPlot = fig({js_str(frac_plot)}, String.raw`$y=\\{{x\\}}=x-[x]$: periodic with $T=1$, range $[0,1)$`)\n")
        f.write(f"export const arcsinPlot = fig({js_str(arcsin_plot)}, String.raw`$\\sin^{{-1}}x$: strictly increasing, odd`)\n")
        f.write(f"export const arccosPlot = fig({js_str(arccos_plot)}, String.raw`$\\cos^{{-1}}x$: strictly decreasing on $[-1,1]$`)\n")
        f.write(f"export const arctanPlot = fig({js_str(arctan_plot)}, String.raw`$\\tan^{{-1}}x$: odd, bounded in $(-\\tfrac{{\\pi}}{{2}},\\tfrac{{\\pi}}{{2}})$`)\n")
        f.write(f"export const arcsinSinPlot = fig({js_str(arcsin_sin_plot)}, String.raw`$\\sin^{{-1}}(\\sin x)$: $2\\pi$-periodic sawtooth wave; slope $+1$ or $-1$`)\n")
        f.write(f"export const arccosCosPlot = fig({js_str(arccos_cos_plot)}, String.raw`$\\cos^{{-1}}(\\cos x)$: $2\\pi$-periodic even triangle wave in $[0,\\pi]$`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
