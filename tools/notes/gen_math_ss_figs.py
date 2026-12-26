#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 06:
Sequences & Series.
Outputs: tools/notes/sheets/figs/math-sequences-series.mjs
"""
import json
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('AP', 'AP & HP\nLinear step d\nReciprocals', highlight=True)
    f.node('GP', 'GP & Infinite\nCommon ratio r\n|r| < 1 sum', highlight=True)
    f.node('MN', 'Means & AM–GM\nA ≥ G ≥ H\nG² = AH')
    f.node('PW', 'Power Sums & AGP\nΣn, Σn², Σn³\nS − rS trick')
    f.node('TL', 'Telescoping & e\nPartial fractions\nFactorial tails')
    f.edge('AP', 'MN', 'arithmetic mean')
    f.edge('GP', 'MN', 'geometric mean')
    f.edge('AP', 'PW', 'general term Tₖ')
    f.edge('GP', 'PW', 'multiply by r')
    f.edge('PW', 'TL', 'difference method')
    return f.to_svg(aria_label='Chapter concept map: Sequences and Series')


def make_ap_gp_growth() -> str:
    pc = PlotCanvas(theme='plum', width_in=4.3, height_in=2.15, xlabel='Term index n', ylabel='Value')
    ax = pc.ax
    n = np.arange(1, 9)
    ap = 2 + 2 * (n - 1)           # linear: 2, 4, 6, ..., 16
    gp_grow = 2 * (1.48 ** (n - 1))  # exponential growth
    gp_decay = 16 * (0.62 ** (n - 1))  # decaying GP -> 0

    ax.plot(n, ap, color='#7A3B6E', lw=2.0, marker='o', ms=4, label='AP: 2 + 2(n−1)')
    ax.plot(n, gp_grow, color='#A4452C', lw=2.0, marker='s', ms=3.8, label='GP (r>1): 2·1.48ⁿ⁻¹')
    ax.plot(n, gp_decay, color='#4B47B0', lw=1.8, ls='--', marker='^', ms=3.8, label='GP (|r|<1): 16·0.62ⁿ⁻¹')

    ax.axhline(0, color='#999999', lw=0.7, alpha=0.5)
    ax.set_xlim(0.7, 8.3)
    ax.set_ylim(-1.0, 34.0)
    ax.set_xticks(n)
    ax.set_yticks([0, 10, 20, 30])
    ax.legend(loc='upper left', frameon=True, facecolor='#FAF8FC', edgecolor='#D9C8D5', fontsize=6.5)
    return pc.to_svg(aria_label='Comparison of AP linear growth, GP exponential growth, and decaying GP convergence')


def make_am_gm_hm_semicircle() -> str:
    # Semicircle on diameter AB = a + b, centered at O.
    # Choose a = 11.2, b = 3.2 in scaled units so A, G, H are clearly distinct.
    cx, cy = 180.0, 140.0
    R = 112.0  # radius = A = (a + b)/2
    # Split diameter at P with AP = a, PB = b -> ratio a/(a+b) = 0.78
    frac = 0.78
    Ax, Ay = cx - R, cy
    Bx, By = cx + R, cy
    Px = Ax + 2 * R * frac
    Py = cy

    # Point Q directly above P on semicircle: (Px-cx)^2 + (Qy-cy)^2 = R^2
    dx = Px - cx
    dy_q = math.sqrt(R * R - dx * dx)
    Qx, Qy = Px, cy - dy_q

    # Foot R of perpendicular from P onto radius OQ
    ux, uy = (Qx - cx) / R, (Qy - cy) / R
    # projection of OP onto OQ: (Px-cx)*ux + (Py-cy)*uy
    proj = dx * ux
    Rx, Ry = cx + proj * ux, cy + proj * uy

    # Right-angle tick at P (between PQ and PB)
    s = 7
    # Right-angle tick at R (between RP and RQ)
    vx, vy = (Px - Rx), (Py - Ry)
    vl = math.hypot(vx, vy)
    nvx, nvy = vx / vl, vy / vl
    r1x, r1y = Rx + s * ux, Ry + s * uy
    r2x, r2y = r1x + s * nvx, r1y + s * nvy
    r3x, r3y = Rx + s * nvx, Ry + s * nvy

    return f'''<svg viewBox="0 0 360 172" role="img" aria-label="Geometric semicircle proof that AM is greater than or equal to GM is greater than or equal to HM">
  <rect x="4" y="4" width="352" height="164" rx="6" fill="#FAF8FC" stroke="#DFCEDA" stroke-width="1"/>
  <!-- Semicircle -->
  <path d="M {Ax:.1f},{Ay:.1f} A {R:.1f},{R:.1f} 0 0 1 {Bx:.1f},{By:.1f} Z" fill="#F1E5EE" fill-opacity="0.55" stroke="#7A3B6E" stroke-width="1.8"/>
  <!-- Segments a and b -->
  <line x1="{Ax:.1f}" y1="{Ay:.1f}" x2="{Px:.1f}" y2="{Py:.1f}" stroke="#7A3B6E" stroke-width="2.6"/>
  <line x1="{Px:.1f}" y1="{Py:.1f}" x2="{Bx:.1f}" y2="{By:.1f}" stroke="#4B47B0" stroke-width="2.6"/>
  <!-- Radius OQ = AM -->
  <line x1="{cx:.1f}" y1="{cy:.1f}" x2="{Qx:.1f}" y2="{Qy:.1f}" stroke="#7A3B6E" stroke-width="2.0" stroke-dasharray="4,2"/>
  <!-- Highlight RQ = HM on top of OQ -->
  <line x1="{Rx:.1f}" y1="{Ry:.1f}" x2="{Qx:.1f}" y2="{Qy:.1f}" stroke="#4B47B0" stroke-width="3.2"/>
  <!-- Altitude PQ = GM -->
  <line x1="{Px:.1f}" y1="{Py:.1f}" x2="{Qx:.1f}" y2="{Qy:.1f}" stroke="#A4452C" stroke-width="2.4"/>
  <!-- Perpendicular PR -->
  <line x1="{Px:.1f}" y1="{Py:.1f}" x2="{Rx:.1f}" y2="{Ry:.1f}" stroke="#55284C" stroke-width="1.4" stroke-dasharray="3,2"/>
  <!-- Right angle marks -->
  <polyline points="{Px - s:.1f},{Py:.1f} {Px - s:.1f},{Py - s:.1f} {Px:.1f},{Py - s:.1f}" fill="none" stroke="#A4452C" stroke-width="1.1"/>
  <polyline points="{r1x:.1f},{r1y:.1f} {r2x:.1f},{r2y:.1f} {r3x:.1f},{r3y:.1f}" fill="none" stroke="#55284C" stroke-width="1.1"/>
  <!-- Key points -->
  <circle cx="{Ax:.1f}" cy="{Ay:.1f}" r="3" fill="#7A3B6E"/>
  <circle cx="{Bx:.1f}" cy="{By:.1f}" r="3" fill="#4B47B0"/>
  <circle cx="{cx:.1f}" cy="{cy:.1f}" r="3.2" fill="#55284C"/>
  <circle cx="{Px:.1f}" cy="{Py:.1f}" r="3.2" fill="#A4452C"/>
  <circle cx="{Qx:.1f}" cy="{Qy:.1f}" r="3.5" fill="#7A3B6E"/>
  <circle cx="{Rx:.1f}" cy="{Ry:.1f}" r="3" fill="#4B47B0"/>
  <!-- Point labels -->
  <text x="{Ax:.1f}" y="{Ay + 15:.1f}" class="lb" text-anchor="middle">A</text>
  <text x="{cx:.1f}" y="{cy + 15:.1f}" class="lbb" text-anchor="middle">O</text>
  <text x="{Px:.1f}" y="{Py + 15:.1f}" class="lbb" text-anchor="middle">P</text>
  <text x="{Bx:.1f}" y="{By + 15:.1f}" class="lb" text-anchor="middle">B</text>
  <text x="{Qx + 4:.1f}" y="{Qy - 7:.1f}" class="lbb" text-anchor="start">Q</text>
  <text x="{Rx - 11:.1f}" y="{Ry - 4:.1f}" class="lb" text-anchor="end">R</text>
  <!-- Length labels -->
  <text x="{(Ax + Px) / 2 - 14:.1f}" y="{Ay + 24:.1f}" class="lbb" text-anchor="middle" fill="#7A3B6E">a</text>
  <text x="{(Px + Bx) / 2:.1f}" y="{Ay + 24:.1f}" class="lbb" text-anchor="middle" fill="#4B47B0">b</text>
  <text x="{(cx + Rx) / 2 - 8:.1f}" y="{(cy + Ry) / 2 + 4:.1f}" class="lbs" text-anchor="end" fill="#7A3B6E">OQ = AM</text>
  <text x="{Px - 5:.1f}" y="{Py - 18:.1f}" class="lbb" text-anchor="end" fill="#A4452C" stroke="#FAF8FC" stroke-width="3" paint-order="stroke">PQ = GM</text>
  <text x="{(Rx + Qx) / 2 + 10:.1f}" y="{(Ry + Qy) / 2 - 4:.1f}" class="lbs" text-anchor="start" fill="#4B47B0">QR = HM</text>
  <!-- Summary badge -->
  <rect x="16" y="14" width="128" height="36" rx="4" fill="#FFFFFF" stroke="#D8C4D3" stroke-width="1"/>
  <text x="80" y="29" class="lbb" text-anchor="middle" fill="#55284C">OQ ≥ PQ ≥ QR</text>
  <text x="80" y="42" class="lbs" text-anchor="middle" fill="#A4452C">A ≥ G ≥ H  (G² = AH)</text>
</svg>'''


def make_means_number_line() -> str:
    return '''<svg viewBox="0 0 380 118" role="img" aria-label="Insertion of n arithmetic means on linear scale and n geometric means on ratio scale">
  <rect x="4" y="4" width="372" height="110" rx="6" fill="#FAF8FC" stroke="#DFCEDA" stroke-width="1"/>
  <!-- AP means row -->
  <text x="16" y="22" class="lbb" fill="#7A3B6E">n AMs inserted (equal step d)</text>
  <line x1="28" y1="44" x2="352" y2="44" stroke="#7A3B6E" stroke-width="1.6"/>
  <circle cx="40" cy="44" r="3.6" fill="#55284C"/>
  <circle cx="115" cy="44" r="3.2" fill="#7A3B6E"/>
  <circle cx="190" cy="44" r="3.2" fill="#7A3B6E"/>
  <circle cx="265" cy="44" r="3.2" fill="#7A3B6E"/>
  <circle cx="340" cy="44" r="3.6" fill="#55284C"/>
  <text x="40" y="59" class="lbb" text-anchor="middle">a</text>
  <text x="115" y="59" class="lb" text-anchor="middle">A₁</text>
  <text x="190" y="59" class="lb" text-anchor="middle">…</text>
  <text x="265" y="59" class="lb" text-anchor="middle">Aₙ</text>
  <text x="340" y="59" class="lbb" text-anchor="middle">b</text>
  <text x="77.5" y="37" class="lbs" text-anchor="middle" fill="#A4452C">+d</text>
  <text x="152.5" y="37" class="lbs" text-anchor="middle" fill="#A4452C">+d</text>
  <text x="227.5" y="37" class="lbs" text-anchor="middle" fill="#A4452C">+d</text>
  <text x="302.5" y="37" class="lbs" text-anchor="middle" fill="#A4452C">+d</text>
  <text x="358" y="22" class="lbs" text-anchor="end" fill="#55284C">d = (b − a)/(n + 1)</text>
  <!-- GP means row -->
  <text x="16" y="79" class="lbb" fill="#4B47B0">n GMs inserted (equal ratio r)</text>
  <line x1="28" y1="98" x2="352" y2="98" stroke="#4B47B0" stroke-width="1.6"/>
  <circle cx="40" cy="98" r="3.6" fill="#55284C"/>
  <circle cx="115" cy="98" r="3.2" fill="#4B47B0"/>
  <circle cx="190" cy="98" r="3.2" fill="#4B47B0"/>
  <circle cx="265" cy="98" r="3.2" fill="#4B47B0"/>
  <circle cx="340" cy="98" r="3.6" fill="#55284C"/>
  <text x="40" y="111" class="lbb" text-anchor="middle">a</text>
  <text x="115" y="111" class="lb" text-anchor="middle">G₁</text>
  <text x="190" y="111" class="lb" text-anchor="middle">…</text>
  <text x="265" y="111" class="lb" text-anchor="middle">Gₙ</text>
  <text x="340" y="111" class="lbb" text-anchor="middle">b</text>
  <text x="77.5" y="91" class="lbs" text-anchor="middle" fill="#A4452C">×r</text>
  <text x="152.5" y="91" class="lbs" text-anchor="middle" fill="#A4452C">×r</text>
  <text x="227.5" y="91" class="lbs" text-anchor="middle" fill="#A4452C">×r</text>
  <text x="302.5" y="91" class="lbs" text-anchor="middle" fill="#A4452C">×r</text>
  <text x="358" y="79" class="lbs" text-anchor="end" fill="#55284C">r = (b / a)^(1/(n+1))</text>
</svg>'''


def make_telescoping_diagram() -> str:
    return '''<svg viewBox="0 0 430 98" role="img" aria-label="Telescoping sum cancellation showing surviving first and last terms">
  <rect x="4" y="4" width="422" height="90" rx="6" fill="#FAF8FC" stroke="#DFCEDA" stroke-width="1"/>
  <text x="16" y="21" class="lbb" fill="#55284C">Telescoping cancellation: Σ 1 / [k(k+1)] = Σ (1/k − 1/(k+1))</text>
  <!-- Surviving first term -->
  <rect x="20" y="34" width="32" height="28" rx="5" fill="#7A3B6E" fill-opacity="0.18" stroke="#7A3B6E" stroke-width="1.6"/>
  <text x="36" y="52" class="lbb" text-anchor="middle" fill="#55284C">1</text>
  <!-- Cancelled pairs -->
  <text x="74" y="52" class="lb" text-anchor="middle" fill="#A4452C">− ½</text>
  <text x="102" y="52" class="lb" text-anchor="middle" fill="#A4452C">+ ½</text>
  <line x1="62" y1="58" x2="112" y2="39" stroke="#A4452C" stroke-width="1.2" opacity="0.75"/>

  <text x="138" y="52" class="lb" text-anchor="middle" fill="#A4452C">− ⅓</text>
  <text x="166" y="52" class="lb" text-anchor="middle" fill="#A4452C">+ ⅓</text>
  <line x1="126" y1="58" x2="176" y2="39" stroke="#A4452C" stroke-width="1.2" opacity="0.75"/>

  <text x="202" y="52" class="lb" text-anchor="middle" fill="#A4452C">− ¼</text>
  <text x="228" y="52" class="lb" text-anchor="middle" fill="#7A3B6E">+ … +</text>
  <line x1="190" y1="58" x2="213" y2="39" stroke="#A4452C" stroke-width="1.2" opacity="0.75"/>

  <text x="266" y="52" class="lb" text-anchor="middle" fill="#A4452C">− 1/n</text>
  <text x="302" y="52" class="lb" text-anchor="middle" fill="#A4452C">+ 1/n</text>
  <line x1="252" y1="58" x2="316" y2="39" stroke="#A4452C" stroke-width="1.2" opacity="0.75"/>

  <!-- Surviving last term -->
  <rect x="330" y="34" width="80" height="28" rx="5" fill="#7A3B6E" fill-opacity="0.18" stroke="#7A3B6E" stroke-width="1.6"/>
  <text x="370" y="52" class="lbb" text-anchor="middle" fill="#55284C">− 1/(n+1)</text>

  <!-- Bracket / survivor callout -->
  <text x="36" y="79" class="lbs" text-anchor="middle" fill="#7A3B6E">survives</text>
  <text x="189" y="79" class="lbs" text-anchor="middle" fill="#A4452C">all interior pairs cancel to 0</text>
  <text x="370" y="79" class="lbs" text-anchor="middle" fill="#7A3B6E">survives</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    ap_gp_growth = make_ap_gp_growth()
    am_gm_hm_semicircle = make_am_gm_hm_semicircle()
    means_number_line = make_means_number_line()
    telescoping_diagram = make_telescoping_diagram()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-sequences-series.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_ss_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const apGpGrowth = fig({js_str(ap_gp_growth)}, String.raw`AP grows linearly; GP with $r\\gt 1$ explodes exponentially, while $|r|\\lt 1$ decays toward $0$`)\n")
        f.write(f"export const amGmHmSemicircle = fig({js_str(am_gm_hm_semicircle)}, String.raw`Semicircle proof on diameter $a+b$: radius $OQ=A$, altitude $PQ=G$, projection $QR=H \\implies A\\ge G\\ge H$`)\n")
        f.write(f"export const meansNumberLine = fig({js_str(means_number_line)}, String.raw`Equal-step AMs on linear scale vs equal-ratio GMs on multiplicative scale`)\n")
        f.write(f"export const telescopingDiagram = fig({js_str(telescoping_diagram)}, String.raw`Every middle pair cancels; only the first and last boundary terms survive (for shift $m$, $m$ terms survive at each end)`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
