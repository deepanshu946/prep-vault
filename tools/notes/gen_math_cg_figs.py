#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 10:
Coordinate Geometry.
Outputs: tools/notes/sheets/figs/math-coordinate-geometry.mjs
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
    f.node('PT', 'Points & △\nSection · Area\nH, G, O, I', highlight=True)
    f.node('SL', 'Straight Lines\nForms · Angle\nFoot & Image')
    f.node('CR', 'Circles\nChords · T=0\nRadical Axis')
    f.node('PB', 'Parabola\ny²=4ax · e=1\nFocal Chord', highlight=True)
    f.node('EH', 'Ellipse & Hyperbola\ne<1 vs e>1\nLR · Asymptotes')
    f.edge('PT', 'SL', 'slope m')
    f.edge('SL', 'CR', 'd = r')
    f.edge('CR', 'PB', 'locus SP=PM')
    f.edge('PB', 'EH', 'SP = e·PM')
    return f.to_svg(aria_label='Chapter concept map: Points to Conic Sections')


def make_euler_line() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.1, height_in=2.1, xlabel='x', ylabel='y')
    ax = pc.ax
    # Triangle with clean H, G, O coordinates
    A = np.array([0.0, 0.0])
    B = np.array([4.0, 0.0])
    C = np.array([1.0, 3.0])
    # H: intersection of x=1 and altitude from B (slope -1/3? AC has slope 3 => alt from B slope -1/3: y = -(x-4)/3)
    # At x=1, y = 1. So H = (1, 1)
    H = np.array([1.0, 1.0])
    G = (A + B + C) / 3.0  # (5/3, 1)
    # O: perp bisector of AB is x=2; perp bisector of AC passes through (0.5, 1.5) with slope -1/3: y - 1.5 = -(2-0.5)/3 => y = 1
    O = np.array([2.0, 1.0])
    tri = np.vstack([A, B, C, A])
    ax.plot(tri[:, 0], tri[:, 1], color='#55284C', lw=1.6)
    ax.fill(tri[:, 0], tri[:, 1], color='#F1E5EE', alpha=0.45)
    # Altitudes (dashed)
    ax.plot([C[0], 1.0], [C[1], 0.0], color='#7A3B6E', ls=':', lw=1.0, alpha=0.75)
    ax.plot([B[0], 0.3], [B[1], 0.9], color='#7A3B6E', ls=':', lw=1.0, alpha=0.75)
    # Euler line
    ax.plot([0.55, 2.65], [1.0, 1.0], color='#A4452C', lw=1.8, zorder=4)
    ax.scatter([H[0], G[0], O[0]], [H[1], G[1], O[1]], color='#A4452C', s=28, zorder=5)
    ax.text(H[0] - 0.1, H[1] + 0.22, 'H', fontsize=8, fontweight='bold', color='#A4452C', ha='center')
    ax.text(G[0], G[1] - 0.34, 'G', fontsize=8, fontweight='bold', color='#A4452C', ha='center')
    ax.text(O[0] + 0.08, O[1] + 0.22, 'O', fontsize=8, fontweight='bold', color='#A4452C', ha='center')
    ax.text(A[0] - 0.22, A[1] - 0.22, 'A', fontsize=7.5, color='#231F20', fontweight='bold')
    ax.text(B[0] + 0.12, B[1] - 0.22, 'B', fontsize=7.5, color='#231F20', fontweight='bold')
    ax.text(C[0], C[1] + 0.18, 'C', fontsize=7.5, color='#231F20', fontweight='bold', ha='center')
    ax.text(1.5, 1.55, 'HG : GO = 2 : 1', fontsize=6.5, color='#A4452C', fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.2', facecolor='#FFFFFF', edgecolor='#E6C7BE', lw=0.7))
    ax.set_xlim(-0.55, 4.55)
    ax.set_ylim(-0.55, 3.6)
    ax.set_aspect('equal', adjustable='box')
    ax.set_xticks([])
    ax.set_yticks([])
    return pc.to_svg(aria_label='Triangle showing Euler line through orthocentre H, centroid G, and circumcentre O')


def make_line_reflection() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.4, height_in=2.15, xlabel='x', ylabel='y')
    ax = pc.ax
    # Line L: x - 2y + 8 = 0 => y = 0.5x + 4 -> shift to compact coordinates: y = 0.5x + 1 (x - 2y + 2 = 0)
    # P = (0, 3), d = |0-6+2|/sqrt(5) = 4/sqrt(5)
    # Foot M = (0,3) - (1,-2)*(-4/5) = (0.8, 1.4); Image P' = (1.6, -0.2)
    xs = np.linspace(-2.5, 4.2, 100)
    ys = 0.5 * xs + 1.0
    ax.plot(xs, ys, color='#7A3B6E', lw=2.0)
    P = (0.0, 3.0)
    M = (0.8, 1.4)
    Pp = (1.6, -0.2)
    ax.plot([P[0], Pp[0]], [P[1], Pp[1]], color='#A4452C', ls='--', lw=1.4)
    # right angle marker at M
    u = np.array([2.0, 1.0]) / np.sqrt(5) * 0.28
    v = np.array([-1.0, 2.0]) / np.sqrt(5) * 0.28
    sq = np.array([M, np.array(M) + u, np.array(M) + u + v, np.array(M) + v])
    ax.plot(sq[:, 0], sq[:, 1], color='#231F20', lw=0.9)
    ax.scatter([P[0], M[0], Pp[0]], [P[1], M[1], Pp[1]], color=['#55284C', '#A4452C', '#55284C'], s=28, zorder=5)
    ax.text(P[0] - 0.15, P[1] + 0.18, 'P(x₁,y₁)', fontsize=7.0, fontweight='bold', color='#55284C', ha='right')
    ax.text(M[0] + 0.22, M[1] - 0.08, 'M(h,k) foot', fontsize=6.6, color='#A4452C', fontweight='bold')
    ax.text(Pp[0] + 0.18, Pp[1] - 0.12, "P′(h′,k′) image", fontsize=7.0, fontweight='bold', color='#55284C')
    ax.text(2.45, 2.75, 'L: ax+by+c=0', fontsize=6.6, color='#7A3B6E', fontweight='bold', ha='center')
    ax.text(0.1, 2.05, 'd', fontsize=7.0, color='#A4452C', fontweight='bold')
    ax.text(0.95, 0.48, 'd', fontsize=7.0, color='#A4452C', fontweight='bold')
    ax.set_xlim(-2.4, 4.3)
    ax.set_ylim(-0.9, 3.65)
    ax.set_aspect('equal', adjustable='box')
    ax.set_xticks([])
    ax.set_yticks([])
    return pc.to_svg(aria_label='Point P, its perpendicular foot M, and mirror image P prime in line L')


def make_circle_radical() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.5, height_in=1.8, xlabel='x', ylabel='y')
    ax = pc.ax
    t = np.linspace(0, 2 * np.pi, 240)
    c1, r1 = (-1.1, 0.0), 1.8
    c2, r2 = (1.2, 0.0), 1.5
    ax.plot(c1[0] + r1 * np.cos(t), c1[1] + r1 * np.sin(t), color='#7A3B6E', lw=1.8)
    ax.fill(c1[0] + r1 * np.cos(t), c1[1] + r1 * np.sin(t), color='#7A3B6E', alpha=0.06)
    ax.plot(c2[0] + r2 * np.cos(t), c2[1] + r2 * np.sin(t), color='#55284C', lw=1.8)
    ax.fill(c2[0] + r2 * np.cos(t), c2[1] + r2 * np.sin(t), color='#55284C', alpha=0.06)
    # Intersection x: (x+1.1)^2 - (x-1.2)^2 = 1.8^2 - 1.5^2 = 3.24 - 2.25 = 0.99
    # 4.6x - 0.23 = 0.99 => x = 1.22 / 4.6 = 0.2652
    xi = (r1**2 - r2**2 + c2[0]**2 - c1[0]**2) / (2 * (c2[0] - c1[0]))
    yi = np.sqrt(r1**2 - (xi - c1[0])**2)
    ax.plot([xi, xi], [-2.25, 2.25], color='#A4452C', ls='--', lw=1.5)
    ax.plot([xi, xi], [-yi, yi], color='#A4452C', lw=2.3)
    ax.plot([c1[0], c2[0]], [0, 0], color='#231F20', lw=1.1, ls=':')
    ax.scatter([c1[0], c2[0], xi, xi], [0, 0, yi, -yi], color=['#7A3B6E', '#55284C', '#A4452C', '#A4452C'], s=24, zorder=5)
    ax.text(c1[0], -0.4, 'C₁', fontsize=7.5, fontweight='bold', color='#7A3B6E', ha='center')
    ax.text(c2[0], -0.4, 'C₂', fontsize=7.5, fontweight='bold', color='#55284C', ha='center')
    ax.text(c1[0] - 1.15, 1.55, 'S₁=0', fontsize=7.2, fontweight='bold', color='#7A3B6E', ha='center')
    ax.text(c2[0] + 1.05, 1.38, 'S₂=0', fontsize=7.2, fontweight='bold', color='#55284C', ha='center')
    ax.text(xi + 0.14, 1.98, 'S₁−S₂ = 0', fontsize=6.6, color='#A4452C', fontweight='bold', va='center')
    ax.set_xlim(-3.3, 3.2)
    ax.set_ylim(-2.3, 2.4)
    ax.set_aspect('equal', adjustable='box')
    ax.set_xticks([])
    ax.set_yticks([])
    return pc.to_svg(aria_label='Two intersecting circles with common chord and radical axis S1 - S2 = 0')


def make_two_circles_cases() -> str:
    cases = [
        (0, 'd > r₁+r₂', '4 tangents',
         '<circle cx="{cx1}" cy="39" r="16" fill="#7A3B6E" fill-opacity="0.1" stroke="#7A3B6E" stroke-width="1.4"/>'
         '<circle cx="{cx2}" cy="39" r="12" fill="#55284C" fill-opacity="0.1" stroke="#55284C" stroke-width="1.4"/>'
         '<line x1="{x0_14}" y1="23" x2="{x0_94}" y2="27" stroke="#A4452C" stroke-width="0.9" stroke-dasharray="2.5,2"/>'
         '<line x1="{x0_14}" y1="55" x2="{x0_94}" y2="51" stroke="#A4452C" stroke-width="0.9" stroke-dasharray="2.5,2"/>'
         '<line x1="{x0_26}" y1="56" x2="{x0_82}" y2="24" stroke="#A4452C" stroke-width="0.8" stroke-dasharray="2.5,2"/>'
         '<line x1="{x0_26}" y1="22" x2="{x0_82}" y2="54" stroke="#A4452C" stroke-width="0.8" stroke-dasharray="2.5,2"/>',
         32, 78),
        (108, 'd = r₁+r₂', '3 tangents',
         '<circle cx="{cx1}" cy="39" r="16" fill="#7A3B6E" fill-opacity="0.1" stroke="#7A3B6E" stroke-width="1.4"/>'
         '<circle cx="{cx2}" cy="39" r="12" fill="#55284C" fill-opacity="0.1" stroke="#55284C" stroke-width="1.4"/>'
         '<line x1="{x0_56}" y1="16" x2="{x0_56}" y2="62" stroke="#A4452C" stroke-width="1.0" stroke-dasharray="2.5,2"/>'
         '<line x1="{x0_20}" y1="21" x2="{x0_88}" y2="30" stroke="#A4452C" stroke-width="0.9" stroke-dasharray="2.5,2"/>'
         '<line x1="{x0_20}" y1="57" x2="{x0_88}" y2="48" stroke="#A4452C" stroke-width="0.9" stroke-dasharray="2.5,2"/>',
         40, 68),
        (216, '|r₁−r₂|<d<r₁+r₂', '2 tangents',
         '<circle cx="{cx1}" cy="39" r="17" fill="#7A3B6E" fill-opacity="0.1" stroke="#7A3B6E" stroke-width="1.4"/>'
         '<circle cx="{cx2}" cy="39" r="13" fill="#55284C" fill-opacity="0.1" stroke="#55284C" stroke-width="1.4"/>'
         '<line x1="{x0_24}" y1="19" x2="{x0_84}" y2="30" stroke="#A4452C" stroke-width="0.9" stroke-dasharray="2.5,2"/>'
         '<line x1="{x0_24}" y1="59" x2="{x0_84}" y2="48" stroke="#A4452C" stroke-width="0.9" stroke-dasharray="2.5,2"/>',
         44, 64),
        (324, 'd = |r₁−r₂|', '1 tangent',
         '<circle cx="{cx1}" cy="39" r="21" fill="#7A3B6E" fill-opacity="0.1" stroke="#7A3B6E" stroke-width="1.4"/>'
         '<circle cx="{cx2}" cy="39" r="11" fill="#55284C" fill-opacity="0.12" stroke="#55284C" stroke-width="1.4"/>'
         '<line x1="{x0_73}" y1="15" x2="{x0_73}" y2="63" stroke="#A4452C" stroke-width="1.1" stroke-dasharray="2.5,2"/>',
         52, 62),
        (432, 'd < |r₁−r₂|', '0 tangents',
         '<circle cx="{cx1}" cy="39" r="21" fill="#7A3B6E" fill-opacity="0.1" stroke="#7A3B6E" stroke-width="1.4"/>'
         '<circle cx="{cx2}" cy="39" r="10" fill="#55284C" fill-opacity="0.12" stroke="#55284C" stroke-width="1.4"/>',
         54, 58),
    ]
    parts = ['<svg viewBox="0 0 540 94" role="img" aria-label="Five relative positions of two circles and number of common tangents">']
    for x0, lbl1, lbl2, body, c1, c2 in cases:
        lbl1_esc = lbl1.replace('<', '&lt;').replace('>', '&gt;')
        parts.append(f'<rect x="{x0 + 4}" y="4" width="100" height="86" rx="5" fill="#FAF8FC" stroke="#DDC9D9" stroke-width="1"/>')
        parts.append(body.format(
            cx1=x0 + c1, cx2=x0 + c2,
            x0_14=x0 + 14, x0_94=x0 + 94, x0_26=x0 + 26, x0_82=x0 + 82,
            x0_56=x0 + 56, x0_20=x0 + 20, x0_88=x0 + 88, x0_24=x0 + 24,
            x0_84=x0 + 84, x0_73=x0 + 73,
        ))
        parts.append(f'<text x="{x0 + 54}" y="72" class="lbb" text-anchor="middle">{lbl1_esc}</text>')
        parts.append(f'<text x="{x0 + 54}" y="84" class="lbs" text-anchor="middle">{lbl2}</text>')
    parts.append('</svg>')
    return ''.join(parts)


def make_parabola_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.7, height_in=1.85, xlabel='x', ylabel='y')
    ax = pc.ax
    a = 1.0
    t = np.linspace(-2.05, 2.05, 260)
    ax.plot(a * t**2, 2 * a * t, color='#7A3B6E', lw=2.0)
    # Directrix
    ax.axvline(-a, color='#A4452C', ls='--', lw=1.3)
    ax.text(-a - 0.12, 3.25, 'x = −a', fontsize=6.4, color='#A4452C', fontweight='bold', ha='right', va='top')
    # Latus rectum
    ax.plot([a, a], [-2 * a, 2 * a], color='#55284C', ls=':', lw=1.4)
    # Focal chord t1 = 1.5, t2 = -1/1.5 = -2/3
    t1, t2 = 1.45, -1.0 / 1.45
    P = (a * t1**2, 2 * a * t1)
    Q = (a * t2**2, 2 * a * t2)
    ax.plot([P[0], Q[0]], [P[1], Q[1]], color='#A4452C', lw=1.6)
    # Normal at P: y = -t1*x + 2a*t1 + a*t1^3
    xn = np.linspace(P[0] - 0.1, P[0] + 1.5, 50)
    ax.plot(xn, -t1 * xn + 2 * a * t1 + a * t1**3, color='#2A6E82', lw=1.2, ls='-.')
    ax.text(P[0] + 0.6, 1.6, 'normal', fontsize=6.2, color='#2A6E82', fontweight='bold')
    # Tangent at P: t1*y = x + a*t1^2
    xt = np.linspace(-1.0, P[0] + 1.0, 50)
    ax.plot(xt, (xt + a * t1**2) / t1, color='#4B47B0', lw=1.2, ls='--')
    ax.text(-0.92, 1.48, 'tangent', fontsize=6.1, color='#4B47B0', fontweight='bold', ha='right')
    # Points
    ax.scatter([a, P[0], Q[0], 0], [0, P[1], Q[1], 0], color=['#A4452C', '#55284C', '#55284C', '#231F20'], s=24, zorder=5)
    ax.text(a + 0.12, -0.52, 'S(a,0)', fontsize=6.8, color='#A4452C', fontweight='bold')
    ax.text(P[0] + 0.12, P[1] + 0.18, 'P(t₁)', fontsize=6.8, color='#55284C', fontweight='bold')
    ax.text(Q[0] - 0.08, Q[1] - 0.55, 'Q(t₂)', fontsize=6.8, color='#55284C', fontweight='bold', ha='center')
    ax.text(1.48, 0.72, 't₁t₂=−1', fontsize=6.1, color='#A4452C', fontweight='bold')
    ax.text(a + 0.12, -2.18, 'LR = 4a', fontsize=6.2, color='#55284C', fontweight='bold')
    ax.set_xlim(-2.25, 4.3)
    ax.set_ylim(-3.6, 3.85)
    ax.set_aspect('equal', adjustable='box')
    ax.set_xticks([])
    ax.set_yticks([])
    return pc.to_svg(aria_label='Parabola y^2 = 4ax showing focus, directrix, latus rectum, focal chord, tangent and normal')


def make_ellipse_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.7, height_in=2.2, xlabel='x', ylabel='y')
    ax = pc.ax
    a, b = 3.0, 2.0
    e = np.sqrt(1 - (b / a) ** 2)
    c = a * e
    d = a / e
    th = np.linspace(0, 2 * np.pi, 300)
    ax.plot(a * np.cos(th), b * np.sin(th), color='#7A3B6E', lw=2.0)
    ax.fill(a * np.cos(th), b * np.sin(th), color='#F1E5EE', alpha=0.45)
    # Directrices
    ax.axvline(d, color='#A4452C', ls='--', lw=1.1)
    ax.axvline(-d, color='#A4452C', ls='--', lw=1.1)
    # Latus rectum at x = c
    lr_y = b**2 / a
    ax.plot([c, c], [-lr_y, lr_y], color='#55284C', ls=':', lw=1.4)
    # Foci & vertices
    ax.scatter([-c, c, -a, a, 0, 0], [0, 0, 0, 0, -b, b],
               color=['#A4452C', '#A4452C', '#7A3B6E', '#7A3B6E', '#7A3B6E', '#7A3B6E'], s=22, zorder=5)
    ax.text(-c, -0.58, 'S′(−ae,0)', fontsize=6.2, color='#A4452C', fontweight='bold', ha='center')
    ax.text(c, -0.58, 'S(ae,0)', fontsize=6.2, color='#A4452C', fontweight='bold', ha='center')
    ax.text(a + 0.14, 0.25, 'a', fontsize=6.6, color='#7A3B6E', fontweight='bold')
    ax.text(0.18, b + 0.18, 'b', fontsize=6.6, color='#7A3B6E', fontweight='bold')
    ax.text(d - 0.1, 2.25, 'x=a/e', fontsize=6.1, color='#A4452C', fontweight='bold', ha='right')
    ax.text(-d + 0.1, 2.25, 'x=−a/e', fontsize=6.1, color='#A4452C', fontweight='bold', ha='left')
    ax.text(c + 0.14, 0.55, 'LR=2b²/a', fontsize=5.8, color='#55284C', fontweight='bold')
    ax.set_xlim(-4.85, 4.85)
    ax.set_ylim(-2.65, 2.85)
    ax.set_aspect('equal', adjustable='box')
    ax.set_xticks([])
    ax.set_yticks([])
    return pc.to_svg(aria_label='Ellipse x^2/a^2 + y^2/b^2 = 1 showing foci, directrices, axes and latus rectum')


def make_hyperbola_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.7, height_in=2.2, xlabel='x', ylabel='y')
    ax = pc.ax
    a, b = 1.8, 1.35
    e = np.sqrt(1 + (b / a) ** 2)
    c = a * e
    d = a / e
    t = np.linspace(-1.35, 1.35, 180)
    ax.plot(a * np.cosh(t), b * np.sinh(t), color='#7A3B6E', lw=2.0)
    ax.plot(-a * np.cosh(t), b * np.sinh(t), color='#7A3B6E', lw=2.0)
    # Asymptotes
    xa = np.linspace(-4.2, 4.2, 60)
    ax.plot(xa, (b / a) * xa, color='#4B47B0', ls='--', lw=1.0, alpha=0.85)
    ax.plot(xa, -(b / a) * xa, color='#4B47B0', ls='--', lw=1.0, alpha=0.85)
    # Directrices
    ax.axvline(d, color='#A4452C', ls=':', lw=1.1)
    ax.axvline(-d, color='#A4452C', ls=':', lw=1.1)
    # Foci & vertices
    ax.scatter([-c, c, -a, a], [0, 0, 0, 0], color=['#A4452C', '#A4452C', '#7A3B6E', '#7A3B6E'], s=22, zorder=5)
    ax.text(-c, -0.72, 'S′(−ae,0)', fontsize=6.0, color='#A4452C', fontweight='bold', ha='center')
    ax.text(c, -0.72, 'S(ae,0)', fontsize=6.0, color='#A4452C', fontweight='bold', ha='center')
    ax.text(a - 0.1, 0.34, 'a', fontsize=6.5, color='#7A3B6E', fontweight='bold', ha='right')
    ax.text(2.65, 2.28, 'y = ±(b/a)x', fontsize=6.2, color='#4B47B0', fontweight='bold', ha='center')
    ax.text(d + 0.08, -2.35, 'x=a/e', fontsize=5.8, color='#A4452C', fontweight='bold')
    ax.text(-d - 0.08, -2.35, 'x=−a/e', fontsize=5.8, color='#A4452C', fontweight='bold', ha='right')
    ax.set_xlim(-4.35, 4.35)
    ax.set_ylim(-2.65, 2.75)
    ax.set_aspect('equal', adjustable='box')
    ax.set_xticks([])
    ax.set_yticks([])
    return pc.to_svg(aria_label='Hyperbola x^2/a^2 - y^2/b^2 = 1 showing foci, directrices, vertices and asymptotes')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    euler_line = make_euler_line()
    line_reflection = make_line_reflection()
    circle_radical = make_circle_radical()
    two_circles_cases = make_two_circles_cases()
    parabola_plot = make_parabola_plot()
    ellipse_plot = make_ellipse_plot()
    hyperbola_plot = make_hyperbola_plot()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-coordinate-geometry.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_cg_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const eulerLine = fig({js_str(euler_line)}, String.raw`Euler line: $H$, $G$, $O$ collinear with $G=\\tfrac{{H+2O}}{{3}}$`)\n")
        f.write(f"export const lineReflection = fig({js_str(line_reflection)}, String.raw`Foot $M$ and image $P'$ of $P$ in line $L$; $PM=MP'$ and $PP'\\perp L$`)\n")
        f.write(f"export const circleRadical = fig({js_str(circle_radical)}, String.raw`Radical axis $S_1-S_2=0$ passes through intersections and is $\\perp C_1C_2$`)\n")
        f.write(f"export const twoCirclesCases = fig({js_str(two_circles_cases)}, String.raw`Two circles: relative distance $d=C_1C_2$ determines the number of common tangents (4 → 3 → 2 → 1 → 0)`)\n")
        f.write(f"export const parabolaPlot = fig({js_str(parabola_plot)}, String.raw`Parabola $y^2=4ax$: focal chord $PQ$ satisfies $t_1t_2=-1$; tangents at $P,Q$ meet on directrix`)\n")
        f.write(f"export const ellipsePlot = fig({js_str(ellipse_plot)}, String.raw`Ellipse ($e\\lt 1$): $b^2=a^2(1-e^2)$, focal sum $SP+S'P=2a$`)\n")
        f.write(f"export const hyperbolaPlot = fig({js_str(hyperbola_plot)}, String.raw`Hyperbola ($e\\gt 1$): $b^2=a^2(e^2-1)$, asymptotes $y=\\pm\\tfrac{{b}}{{a}}x$`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
