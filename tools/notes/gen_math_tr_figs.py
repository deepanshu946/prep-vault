#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 14:
Trigonometry (Identities, Equations & Triangle Toolkit).
Outputs: tools/notes/sheets/figs/math-trigonometry.mjs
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
    f.node('R', 'Ratios & Signs\nASTC · Allied Angles', highlight=True)
    f.node('C', 'Compound & Multiple\n2A · 3A · A/2 · AP Sums')
    f.node('T', 'Transformations\nSum ↔ Product\nStandard 15°/18°/36°')
    f.node('E', 'Equations & Ranges\na sin x + b cos x\nGeneral Solutions', highlight=True)
    f.node('TR', 'Triangle Toolkit\nSine · Cosine · R, r\n(Low Priority)')
    f.edge('R', 'C', 'identities')
    f.edge('C', 'T', 'factor / collapse')
    f.edge('T', 'E', 'count roots')
    f.edge('E', 'TR', 'angles & sides')
    return f.to_svg(aria_label='Chapter concept map: Ratios and ASTC to Equations and Triangle Toolkit')


def make_astc_unit_circle() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.15, height_in=2.75, xlabel='', ylabel='')
    ax = pc.ax
    t = np.linspace(0, 2 * np.pi, 360)
    ax.plot(np.cos(t), np.sin(t), color='#7A3B6E', lw=1.8)
    ax.axhline(0, color='#55284C', lw=1.0, zorder=2)
    ax.axvline(0, color='#55284C', lw=1.0, zorder=2)

    # Shaded quadrants lightly
    ax.fill_between(np.cos(t[t <= np.pi / 2]), 0, np.sin(t[t <= np.pi / 2]), color='#7A3B6E', alpha=0.08)
    ax.fill_between(np.cos(t[(t >= np.pi / 2) & (t <= np.pi)]), 0, np.sin(t[(t >= np.pi / 2) & (t <= np.pi)]), color='#B03A5B', alpha=0.06)

    # Sample angle vector theta = 35 deg
    ang = np.deg2rad(35)
    cx, sy = np.cos(ang), np.sin(ang)
    ax.plot([0, cx], [0, sy], color='#A4452C', lw=1.7, zorder=4)
    ax.plot([cx, cx], [0, sy], color='#A4452C', ls='--', lw=1.0, zorder=3)
    ax.scatter([cx], [sy], color='#A4452C', s=22, zorder=5)
    arc_t = np.linspace(0, ang, 40)
    ax.plot(0.28 * np.cos(arc_t), 0.28 * np.sin(arc_t), color='#A4452C', lw=1.1)
    ax.text(0.32, 0.11, 'θ', fontsize=7.5, color='#A4452C', fontweight='bold')

    # ASTC labels inside quadrants
    quads = [
        (0.42, 0.56, 'A (I)', 'All +', '#55284C'),
        (-0.44, 0.56, 'S (II)', 'sin, csc +', '#B03A5B'),
        (-0.44, -0.46, 'T (III)', 'tan, cot +', '#4B47B0'),
        (0.44, -0.46, 'C (IV)', 'cos, sec +', '#7A3B6E'),
    ]
    for qx, qy, title, sub, col in quads:
        ax.text(qx, qy, title, fontsize=8.0, color=col, fontweight='bold', ha='center', va='center')
        ax.text(qx, qy - 0.17, sub, fontsize=6.4, color='#3A2A35', ha='center', va='center')

    # Axis angle markers
    ax.text(1.06, -0.14, '0, 2π', fontsize=6.2, color='#55284C', ha='left')
    ax.text(0.06, 1.08, 'π/2', fontsize=6.4, color='#55284C', ha='left')
    ax.text(-1.08, -0.14, 'π', fontsize=6.4, color='#55284C', ha='right')
    ax.text(0.06, -1.16, '3π/2', fontsize=6.4, color='#55284C', ha='left')
    ax.text(0.0, -1.35, 'x = cos θ · y = sin θ', fontsize=6.0, color='#7A3B6E', ha='center', va='bottom',
            bbox=dict(facecolor='#FFFFFF', edgecolor='none', pad=1.0, alpha=0.92))

    ax.set_xlim(-1.42, 1.50)
    ax.set_ylim(-1.42, 1.32)
    ax.set_xticks([])
    ax.set_yticks([])
    ax.set_aspect('equal')
    return pc.to_svg(aria_label='ASTC unit circle with quadrant signs and reference angle')


def _style_trig_axes(ax, ylim):
    ax.set_xlim(-np.pi - 0.25, 2 * np.pi + 0.25)
    ax.set_ylim(*ylim)
    ax.set_xticks([-np.pi, -np.pi / 2, 0, np.pi / 2, np.pi, 1.5 * np.pi, 2 * np.pi])
    ax.set_xticklabels(['-π', '-π/2', '0', 'π/2', 'π', '3π/2', '2π'], fontsize=6.1)
    ax.axhline(0, color='#55284C', lw=0.7, zorder=1)
    ax.axvline(0, color='#55284C', lw=0.7, zorder=1)


def make_sin_graph() -> str:
    pc = PlotCanvas(theme='plum', width_in=2.5, height_in=1.48, xlabel='x', ylabel='y')
    ax = pc.ax
    x = np.linspace(-np.pi, 2 * np.pi, 400)
    pc.plot(x, np.sin(x))
    k = 0.5
    ax.axhline(k, color='#A4452C', ls='--', lw=1.0, zorder=2)
    roots = [np.pi / 6, 5 * np.pi / 6]
    ax.scatter(roots, [k, k], color='#A4452C', s=20, zorder=5)
    ax.text(-2.95, 0.68, 'y = 1/2', fontsize=6.2, color='#A4452C', fontweight='bold',
            bbox=dict(facecolor='#FFFFFF', edgecolor='none', pad=0.6, alpha=0.88))
    _style_trig_axes(ax, (-1.35, 1.35))
    ax.set_yticks([-1, 0.5, 1])
    ax.set_yticklabels(['-1', '1/2', '1'], fontsize=6.2)
    return pc.to_svg(aria_label='Graph of sin x over [-pi, 2pi] intersecting y = 1/2')


def make_cos_graph() -> str:
    pc = PlotCanvas(theme='plum', width_in=2.5, height_in=1.48, xlabel='x', ylabel='y')
    ax = pc.ax
    x = np.linspace(-np.pi, 2 * np.pi, 400)
    pc.plot(x, np.cos(x))
    k = 0.5
    ax.axhline(k, color='#A4452C', ls='--', lw=1.0, zorder=2)
    roots = [-np.pi / 3, np.pi / 3, 5 * np.pi / 3]
    ax.scatter(roots, [k, k, k], color='#A4452C', s=20, zorder=5)
    ax.text(-2.95, 0.68, 'y = 1/2', fontsize=6.2, color='#A4452C', fontweight='bold',
            bbox=dict(facecolor='#FFFFFF', edgecolor='none', pad=0.6, alpha=0.88))
    _style_trig_axes(ax, (-1.35, 1.35))
    ax.set_yticks([-1, 0.5, 1])
    ax.set_yticklabels(['-1', '1/2', '1'], fontsize=6.2)
    return pc.to_svg(aria_label='Graph of cos x over [-pi, 2pi] intersecting y = 1/2')


def make_tan_graph() -> str:
    pc = PlotCanvas(theme='plum', width_in=2.5, height_in=1.48, xlabel='x', ylabel='y')
    ax = pc.ax
    branches = [
        (-np.pi, -np.pi / 2 - 0.14),
        (-np.pi / 2 + 0.14, np.pi / 2 - 0.14),
        (np.pi / 2 + 0.14, 1.5 * np.pi - 0.14),
        (1.5 * np.pi + 0.14, 2 * np.pi),
    ]
    for a, b in branches:
        xb = np.linspace(a, b, 150)
        yb = np.tan(xb)
        yb = np.where(np.abs(yb) > 3.6, np.nan, yb)
        ax.plot(xb, yb, color='#7A3B6E', lw=1.8)
    for asym in [-np.pi / 2, np.pi / 2, 1.5 * np.pi]:
        ax.axvline(asym, color='#B03A5B', ls=':', lw=0.9, alpha=0.8)
    k = 1.0
    ax.axhline(k, color='#A4452C', ls='--', lw=1.0, zorder=2)
    roots = [-3 * np.pi / 4, np.pi / 4, 5 * np.pi / 4]
    ax.scatter(roots, [k, k, k], color='#A4452C', s=20, zorder=5)
    ax.text(-3.05, 1.60, 'y = 1', fontsize=6.2, color='#A4452C', fontweight='bold',
            bbox=dict(facecolor='#FFFFFF', edgecolor='none', pad=0.6, alpha=0.90))
    _style_trig_axes(ax, (-3.4, 3.4))
    ax.set_yticks([-2, 1, 2])
    ax.set_yticklabels(['-2', '1', '2'], fontsize=6.2)
    return pc.to_svg(aria_label='Graph of tan x over [-pi, 2pi] with asymptotes and y = 1')


def make_phasor_triangle() -> str:
    return '''<svg viewBox="0 0 265 138" role="img" aria-label="Phasor right triangle for a sin x + b cos x = R sin(x + phi)">
  <rect x="4" y="4" width="257" height="130" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.1"/>
  <polygon points="36,104 166,104 166,32" fill="#7A3B6E" fill-opacity="0.11" stroke="#7A3B6E" stroke-width="1.6"/>
  <polyline points="155,104 155,93 166,93" fill="none" stroke="#55284C" stroke-width="1.1"/>
  <line x1="36" y1="104" x2="166" y2="32" stroke="#A4452C" stroke-width="2.1"/>
  <path d="M 67,104 A 31,31 0 0 0 63,89" fill="none" stroke="#A4452C" stroke-width="1.3"/>
  <text x="74" y="96" class="lbb" fill="#A4452C">φ</text>
  <text x="101" y="119" class="lbb" text-anchor="middle">a (cos φ = a/R)</text>
  <text x="174" y="70" class="lbb" text-anchor="start">b</text>
  <text x="174" y="83" class="lbs" text-anchor="start">(sin φ = b/R)</text>
  <text x="88" y="57" class="lbb" fill="#A4452C" text-anchor="middle" transform="rotate(-29 88 57)">R = √(a² + b²)</text>
  <text x="18" y="21" class="lbb">a sin x + b cos x = R sin(x + φ)</text>
  <text x="18" y="34" class="lbs">Range: [−R, R] · tan φ = b/a</text>
</svg>'''


def make_triangle_toolkit() -> str:
    return '''<svg viewBox="0 0 265 152" role="img" aria-label="Triangle ABC with sides a, b, c, circumcircle R and incircle r">
  <rect x="4" y="4" width="257" height="144" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.1"/>
  <circle cx="112" cy="79" r="56" fill="none" stroke="#4B47B0" stroke-width="1.1" stroke-dasharray="4,3"/>
  <polygon points="112,23 64,108 164,99" fill="#7A3B6E" fill-opacity="0.09" stroke="#7A3B6E" stroke-width="1.7"/>
  <circle cx="113" cy="82" r="21.5" fill="#B03A5B" fill-opacity="0.09" stroke="#B03A5B" stroke-width="1.2"/>
  <circle cx="113" cy="82" r="2" fill="#B03A5B"/>
  <line x1="113" y1="82" x2="115" y2="103.5" stroke="#B03A5B" stroke-width="1.1"/>
  <text x="120" y="96" class="lbs" fill="#B03A5B">r</text>
  <circle cx="112" cy="79" r="1.8" fill="#4B47B0"/>
  <line x1="112" y1="79" x2="112" y2="23" stroke="#4B47B0" stroke-width="1.0" stroke-dasharray="2.5,2.5"/>
  <text x="116" y="49" class="lbs" fill="#4B47B0">R</text>
  <text x="112" y="17" class="lbb" text-anchor="middle">A</text>
  <text x="53" y="114" class="lbb" text-anchor="end">B</text>
  <text x="173" y="104" class="lbb" text-anchor="start">C</text>
  <text x="80" y="64" class="lb" text-anchor="end">c</text>
  <text x="145" y="59" class="lb" text-anchor="start">b</text>
  <text x="115" y="116" class="lb" text-anchor="middle">a</text>
  <text x="190" y="34" class="lbb">R = abc / 4Δ</text>
  <text x="190" y="52" class="lbb">r = Δ / s</text>
  <text x="190" y="70" class="lbs">s = (a+b+c)/2</text>
  <text x="190" y="88" class="lbs">a/sin A = 2R</text>
</svg>'''


def make_two_poles() -> str:
    return '''<svg viewBox="0 0 255 124" role="img" aria-label="Two vertical poles of heights a and b with crossing lines intersecting at height ab/(a+b)">
  <rect x="4" y="4" width="247" height="116" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.1"/>
  <line x1="22" y1="98" x2="234" y2="98" stroke="#55284C" stroke-width="1.4"/>
  <line x1="48" y1="98" x2="48" y2="62" stroke="#7A3B6E" stroke-width="2.6"/>
  <line x1="192" y1="98" x2="192" y2="24" stroke="#7A3B6E" stroke-width="2.6"/>
  <line x1="48" y1="62" x2="192" y2="98" stroke="#A4452C" stroke-width="1.4"/>
  <line x1="192" y1="24" x2="48" y2="98" stroke="#4B47B0" stroke-width="1.4"/>
  <line x1="94.6" y1="98" x2="94.6" y2="73.7" stroke="#B03A5B" stroke-width="1.3" stroke-dasharray="3,2"/>
  <circle cx="94.6" cy="73.7" r="3" fill="#B03A5B"/>
  <text x="41" y="81" class="lbb" text-anchor="end">a</text>
  <text x="199" y="61" class="lbb" text-anchor="start">b</text>
  <rect x="57" y="42" width="76" height="14" rx="2" fill="#FAF8FC" fill-opacity="0.92"/>
  <text x="95" y="52" class="lbb" fill="#B03A5B" text-anchor="middle">h = ab/(a+b)</text>
  <text x="120" y="112" class="lbs" text-anchor="middle">distance d cancels out</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    astc_circle = make_astc_unit_circle()
    sin_graph = make_sin_graph()
    cos_graph = make_cos_graph()
    tan_graph = make_tan_graph()
    phasor_tri = make_phasor_triangle()
    tri_toolkit = make_triangle_toolkit()
    two_poles = make_two_poles()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-trigonometry.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_tr_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const astcUnitCircle = fig({js_str(astc_circle)}, String.raw`ASTC quadrant wheel: signs of ratios and odd/even multiples of $\\tfrac{{\\pi}}{{2}}$`)\n")
        f.write(f"export const sinGraph = fig({js_str(sin_graph)}, String.raw`$y=\\sin x$ over $[-\\pi,2\\pi]$: line $y=\\tfrac{{1}}{{2}}$ cuts twice in $[0,2\\pi]$`)\n")
        f.write(f"export const cosGraph = fig({js_str(cos_graph)}, String.raw`$y=\\cos x$ over $[-\\pi,2\\pi]$: line $y=\\tfrac{{1}}{{2}}$ cuts 3 times`)\n")
        f.write(f"export const tanGraph = fig({js_str(tan_graph)}, String.raw`$y=\\tan x$: undefined at odd multiples of $\\tfrac{{\\pi}}{{2}}$ (dotted)`)\n")
        f.write(f"export const phasorTriangle = fig({js_str(phasor_tri)}, String.raw`Phasor form: $a\\sin x+b\\cos x=R\\sin(x+\\phi)$ with $R=\\sqrt{{a^2+b^2}}$`)\n")
        f.write(f"export const triangleToolkit = fig({js_str(tri_toolkit)}, String.raw`Triangle $ABC$: circumradius $R$, inradius $r$, semiperimeter $s$`)\n")
        f.write(f"export const twoPoles = fig({js_str(two_poles)}, String.raw`Two poles shortcut: crossing height $h=\\tfrac{{ab}}{{a+b}}$, independent of $d$`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
