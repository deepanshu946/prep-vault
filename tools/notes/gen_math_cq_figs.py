#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 02:
Complex Numbers & Quadratic Equations.
Outputs: tools/notes/sheets/figs/math-complex-quadratic.mjs
"""
import json
import os
import sys
import numpy as np
from matplotlib.patches import Arc, Circle, Polygon

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


PLUM = '#7A3B6E'
PLUM_DARK = '#55284C'
PLUM_SOFT = '#F1E5EE'
TRAP = '#A4452C'
INDIGO = '#4B47B0'
TEAL = '#0F7480'
MUTED = '#6E675F'


def make_concept_map() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('A', 'Complex Plane\na + ib · Argand\n|z| · z̄ · arg(z)', highlight=True)
    f.node('B', 'Polar / Euler\n& De Moivre\nr·e^(iθ) · Powers')
    f.node('C', 'Roots of Unity\n& Loci\nω · Circles · Ellipse')
    f.node('D', 'Quadratics\n& Vieta\nD · Sₙ · Transforms', highlight=True)
    f.node('E', 'Location of Roots\n& Range\nf(k) · Δ ≥ 0')
    f.edge('A', 'B', 'convert')
    f.edge('B', 'C', 'rotate')
    f.edge('C', 'D', 'z²+bz+c=0')
    f.edge('D', 'E', 'inequalities')
    return f.to_svg(aria_label='Chapter concept map: Complex Plane to Location of Roots and Range')


def make_argand_plane() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.55, height_in=2.7, xlabel='Re(z)', ylabel='Im(z)')
    ax = pc.ax
    ax.set_aspect('equal')

    r = 2.5
    circ = Circle((0, 0), r, fill=False, edgecolor='#C9B2C4', linestyle='--', linewidth=0.95, zorder=1)
    ax.add_patch(circ)

    pts = [
        (2.0, 1.5, PLUM, 'z = 2 + 1.5i', (6, 5), 'left', 'bottom'),
        (2.0, -1.5, TEAL, 'z̄ = 2 − 1.5i', (6, -5), 'left', 'top'),
        (-2.0, -1.5, MUTED, '−z = −2 − 1.5i', (-6, -5), 'right', 'top'),
        (-1.5, 2.0, TRAP, 'iz = −1.5 + 2i', (-12, 8), 'center', 'bottom'),
    ]
    for x, y, col, lbl, (dx, dy), ha, va in pts:
        ax.annotate('', xy=(x, y), xytext=(0, 0),
                    arrowprops=dict(arrowstyle='-|>', color=col, lw=1.45, shrinkA=0, shrinkB=0), zorder=3)
        ax.scatter([x], [y], color=col, s=22, zorder=5)
        ax.annotate(lbl, (x, y), xytext=(dx, dy), textcoords='offset points',
                    fontsize=6.5, color=col, fontweight='bold', ha=ha, va=va,
                    bbox=dict(boxstyle='round,pad=0.14', fc='white', ec='none', alpha=0.9))

    th = np.degrees(np.arctan2(1.5, 2.0))
    arc_th = Arc((0, 0), 1.55, 1.55, angle=0, theta1=0, theta2=th, color=PLUM_DARK, lw=1.2, zorder=4)
    ax.add_patch(arc_th)
    ax.text(0.88, 0.25, 'θ', fontsize=7.6, color=PLUM_DARK, fontweight='bold')

    arc_90 = Arc((0, 0), 1.05, 1.05, angle=0, theta1=th, theta2=th + 90, color=TRAP, lw=1.1, zorder=4)
    ax.add_patch(arc_90)
    mid_ang = np.radians(th + 45)
    ax.text(0.77 * np.cos(mid_ang), 0.77 * np.sin(mid_ang), '90°', fontsize=5.8,
            color=TRAP, fontweight='bold', ha='center', va='center',
            bbox=dict(boxstyle='round,pad=0.08', fc='white', ec='none', alpha=0.85))

    ax.plot([2.0, 2.0], [-1.5, 1.5], color='#B4A9B2', ls=':', lw=0.9, zorder=2)

    ax.set_xlim(-4.2, 4.3)
    ax.set_ylim(-3.0, 3.35)
    ax.set_xticks([-2, 2])
    ax.set_yticks([-2, 2])
    ax.tick_params(labelsize=6.3)
    return pc.to_svg(aria_label='Argand plane showing z, conjugate, negative z, and 90 degree rotation iz')


def make_roots_of_unity() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.45, height_in=2.65, xlabel='Re', ylabel='Im')
    ax = pc.ax
    ax.set_aspect('equal')

    circ = Circle((0, 0), 1.0, fill=False, edgecolor='#B89BB2', linewidth=1.2, linestyle='--', zorder=1)
    ax.add_patch(circ)

    ang = [0, 2 * np.pi / 3, 4 * np.pi / 3]
    verts = np.array([[np.cos(a), np.sin(a)] for a in ang])
    tri = Polygon(verts, closed=True, facecolor=PLUM_SOFT, edgecolor=PLUM, linewidth=1.55, alpha=0.65, zorder=2)
    ax.add_patch(tri)

    ax.plot([0, 1], [0, 0], color=PLUM_DARK, lw=1.0, zorder=3)
    ax.plot([0, verts[1, 0]], [0, verts[1, 1]], color=PLUM_DARK, lw=1.0, zorder=3)
    ax.plot([0, verts[2, 0]], [0, verts[2, 1]], color='#9C8B98', lw=0.85, ls=':', zorder=3)

    arc = Arc((0, 0), 0.62, 0.62, angle=0, theta1=0, theta2=120, color=TRAP, lw=1.25, zorder=4)
    ax.add_patch(arc)
    ax.text(0.24, 0.36, '2π/3', fontsize=6.5, color=TRAP, fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.08', fc='white', ec='none', alpha=0.9))

    labels = [
        (verts[0, 0], verts[0, 1], '1', (6, 6), 'left', 'bottom'),
        (verts[1, 0], verts[1, 1], 'ω = (−1+i√3)/2', (-6, 8), 'right', 'bottom'),
        (verts[2, 0], verts[2, 1], 'ω² = (−1−i√3)/2', (-6, -8), 'right', 'top'),
    ]
    for x, y, lbl, (dx, dy), ha, va in labels:
        ax.scatter([x], [y], color=PLUM_DARK, s=26, zorder=5)
        ax.annotate(lbl, (x, y), xytext=(dx, dy), textcoords='offset points',
                    fontsize=6.3, color=PLUM_DARK, fontweight='bold', ha=ha, va=va,
                    bbox=dict(boxstyle='round,pad=0.12', fc='white', ec='none', alpha=0.9))

    ax.set_xlim(-2.15, 1.55)
    ax.set_ylim(-1.55, 1.55)
    ax.set_xticks([-1, 1])
    ax.set_yticks([-1, 1])
    ax.tick_params(labelsize=6.3)
    return pc.to_svg(aria_label='Unit circle with cube roots of unity forming an equilateral triangle')


def make_two_discs() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.55, height_in=2.05, xlabel='Re', ylabel='Im')
    ax = pc.ax
    ax.set_aspect('equal')

    c1 = np.array([8.0, 2.0])
    r1 = 1.0
    c2 = np.array([2.0, -6.0])
    r2 = 2.0
    u = (c1 - c2) / np.linalg.norm(c1 - c2)  # (0.6, 0.8)
    p1 = c1 - r1 * u  # (7.4, 1.2)
    p2 = c2 + r2 * u  # (3.2, -4.4)

    d1 = Circle(c1, r1, facecolor=PLUM_SOFT, edgecolor=PLUM, linewidth=1.5, alpha=0.85, zorder=2)
    d2 = Circle(c2, r2, facecolor='#E8E7F7', edgecolor=INDIGO, linewidth=1.5, alpha=0.85, zorder=2)
    ax.add_patch(d1)
    ax.add_patch(d2)

    ax.plot([c2[0], c1[0]], [c2[1], c1[1]], color=MUTED, ls='--', lw=1.0, zorder=3)
    ax.plot([p2[0], p1[0]], [p2[1], p1[1]], color=TRAP, lw=2.3, zorder=4)

    ax.scatter([c1[0], c2[0]], [c1[1], c2[1]], color=[PLUM_DARK, INDIGO], s=22, zorder=5)
    ax.scatter([p1[0], p2[0]], [p1[1], p2[1]], color=TRAP, s=20, zorder=6)

    ax.annotate('C₁(8, 2), r₁ = 1', c1, xytext=(-8, 16), textcoords='offset points',
                fontsize=6.4, color=PLUM_DARK, fontweight='bold', ha='center',
                bbox=dict(boxstyle='round,pad=0.12', fc='white', ec='none', alpha=0.9))
    ax.annotate('C₂(2, −6), r₂ = 2', c2, xytext=(36, -20), textcoords='offset points',
                fontsize=6.4, color=INDIGO, fontweight='bold', ha='left',
                bbox=dict(boxstyle='round,pad=0.12', fc='white', ec='none', alpha=0.9))

    mid = (p1 + p2) / 2
    ax.annotate('min = d − r₁ − r₂ = 7', mid, xytext=(18, -16), textcoords='offset points',
                fontsize=6.2, color=TRAP, fontweight='bold', ha='left', va='top',
                arrowprops=dict(arrowstyle='->', color=TRAP, lw=0.9),
                bbox=dict(boxstyle='round,pad=0.14', fc='#FFF7F4', ec='#E4B5A7', lw=0.6))
    ax.text(3.75, -0.95, 'd = 10', fontsize=6.1, color=MUTED, fontweight='bold', ha='right',
            bbox=dict(boxstyle='round,pad=0.08', fc='white', ec='none', alpha=0.95))

    ax.set_xlim(-1.6, 12.2)
    ax.set_ylim(-9.4, 4.9)
    ax.set_xticks([4, 8, 11])
    ax.set_yticks([-6, -3, 2])
    ax.tick_params(labelsize=6.2)
    return pc.to_svg(aria_label='Minimum distance between two shaded discs in the Argand plane')


def make_locus_apollonius() -> str:
    pc = PlotCanvas(theme='plum', width_in=4.05, height_in=1.82, xlabel='Re', ylabel='Im')
    ax = pc.ax
    ax.set_aspect('equal')

    # Perpendicular bisector x = 0
    ax.plot([0, 0], [-1.8, 1.95], color=TEAL, lw=2.0, zorder=3)
    ax.annotate('x = 0: |z−1| = |z+1|', (0, 1.55), xytext=(8, 0), textcoords='offset points',
                fontsize=6.1, color=TEAL, fontweight='bold', va='center', ha='left',
                bbox=dict(boxstyle='round,pad=0.1', fc='white', ec='none', alpha=0.92))

    # Apollonius circle: centre (-5/3, 0), radius 4/3
    cx, rad = -5.0 / 3.0, 4.0 / 3.0
    ap = Circle((cx, 0), rad, facecolor=PLUM_SOFT, edgecolor=PLUM, linewidth=1.75, alpha=0.55, zorder=2)
    ax.add_patch(ap)
    ax.scatter([cx], [0], color=PLUM_DARK, s=16, zorder=5)
    ax.annotate('(−5/3, 0)', (cx, 0), xytext=(-2, -13), textcoords='offset points',
                fontsize=6.0, color=PLUM_DARK, fontweight='bold', ha='center',
                bbox=dict(boxstyle='round,pad=0.08', fc='white', ec='none', alpha=0.9))
    ax.annotate('|z−1| = 2|z+1| (r = 4/3)', (cx - 0.1, rad), xytext=(-8, 11), textcoords='offset points',
                fontsize=6.0, color=PLUM_DARK, fontweight='bold', ha='center', va='bottom',
                bbox=dict(boxstyle='round,pad=0.12', fc='white', ec='none', alpha=0.96))

    ax.scatter([-1, 1], [0, 0], color=TRAP, s=26, zorder=6)
    ax.annotate('−1', (-1, 0), xytext=(3, 6), textcoords='offset points',
                fontsize=6.4, color=TRAP, fontweight='bold', ha='left')
    ax.annotate('1', (1, 0), xytext=(3, 6), textcoords='offset points',
                fontsize=6.4, color=TRAP, fontweight='bold', ha='left')

    ax.set_xlim(-3.75, 2.75)
    ax.set_ylim(-1.95, 2.65)
    ax.set_xticks([-3, -1, 1, 2])
    ax.set_yticks([-1, 1])
    ax.tick_params(labelsize=6.1)
    return pc.to_svg(aria_label='Perpendicular bisector and Apollonius circle loci')


def make_locus_ellipse() -> str:
    pc = PlotCanvas(theme='plum', width_in=4.05, height_in=1.82, xlabel='Re', ylabel='Im')
    ax = pc.ax
    ax.set_aspect('equal')

    a, c = 3.0, 2.0
    b = np.sqrt(a * a - c * c)
    t = np.linspace(0, 2 * np.pi, 300)
    ex, ey = a * np.cos(t), b * np.sin(t)
    ax.fill(ex, ey, facecolor=PLUM_SOFT, alpha=0.55, zorder=1)
    ax.plot(ex, ey, color=PLUM, lw=1.75, zorder=2)

    tp = 1.08
    px, py = a * np.cos(tp), b * np.sin(tp)
    f1 = (c, 0.0)
    f2 = (-c, 0.0)

    ax.plot([f2[0], px], [f2[1], py], color=TRAP, ls='--', lw=1.35, zorder=3)
    ax.plot([f1[0], px], [f1[1], py], color=TRAP, ls='--', lw=1.35, zorder=3)
    ax.scatter([f2[0], f1[0]], [f2[1], f1[1]], color=PLUM_DARK, s=24, zorder=5)
    ax.scatter([px], [py], color=TRAP, s=26, zorder=6)

    ax.annotate('z₂(−c, 0)', f2, xytext=(-2, -13), textcoords='offset points',
                fontsize=6.1, color=PLUM_DARK, fontweight='bold', ha='center',
                bbox=dict(boxstyle='round,pad=0.08', fc='white', ec='none', alpha=0.9))
    ax.annotate('z₁(c, 0)', f1, xytext=(2, -13), textcoords='offset points',
                fontsize=6.1, color=PLUM_DARK, fontweight='bold', ha='center',
                bbox=dict(boxstyle='round,pad=0.08', fc='white', ec='none', alpha=0.9))
    ax.annotate('z', (px, py), xytext=(6, 4), textcoords='offset points',
                fontsize=6.8, color=TRAP, fontweight='bold')

    ax.text(-0.55, 1.25, 'r₂', fontsize=6.6, color=TRAP, fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.06', fc='white', ec='none', alpha=0.88))
    ax.text(1.85, 1.15, 'r₁', fontsize=6.6, color=TRAP, fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.06', fc='white', ec='none', alpha=0.88))
    ax.text(0.0, -1.52, 'r₁ + r₂ = 2a  (2a > |z₁ − z₂|)', fontsize=6.0,
            color=PLUM_DARK, fontweight='bold', ha='center', zorder=7,
            bbox=dict(boxstyle='round,pad=0.14', fc='white', ec='#D8C3D3', lw=0.6))

    ax.set_xlim(-3.7, 3.9)
    ax.set_ylim(-2.8, 3.0)
    ax.set_xticks([-3, 3])
    ax.set_yticks([-2, 2])
    ax.tick_params(labelsize=6.1)
    return pc.to_svg(aria_label='Ellipse locus with foci z1, z2 and focal radii summing to 2a')


def make_parabola_disc() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.45, height_in=2.45, xlabel='x', ylabel='y')
    ax = pc.ax

    x = np.linspace(-2.55, 2.55, 260)
    y1 = 0.65 * x * x - 1.45
    y2 = 0.65 * x * x
    y3 = 0.65 * x * x + 1.45

    pc.plot(x, y1, color=PLUM, lw=1.75)
    pc.plot(x, y2, color=TEAL, lw=1.65, ls='--')
    pc.plot(x, y3, color=TRAP, lw=1.65, ls='-.')

    ax.scatter([0, 0, 0], [-1.45, 0.0, 1.45], color=[PLUM, TEAL, TRAP], s=22, zorder=6)

    ax.annotate('D > 0 (2 roots)', (2.15, 0.65 * 2.15**2 - 1.45), xytext=(8, -6),
                textcoords='offset points', fontsize=5.9, color=PLUM_DARK, fontweight='bold', ha='left',
                bbox=dict(boxstyle='round,pad=0.1', fc='white', ec='none', alpha=0.96))
    ax.annotate('D = 0 (tangent)', (-1.85, 0.65 * 1.85**2), xytext=(-10, 8),
                textcoords='offset points', fontsize=5.9, color=TEAL, fontweight='bold', ha='right',
                arrowprops=dict(arrowstyle='->', color=TEAL, lw=0.8),
                bbox=dict(boxstyle='round,pad=0.1', fc='white', ec='none', alpha=0.96))
    ax.annotate('D < 0 (always > 0)', (1.05, 0.65 * 1.05**2 + 1.45), xytext=(14, 16),
                textcoords='offset points', fontsize=5.9, color=TRAP, fontweight='bold', ha='left',
                arrowprops=dict(arrowstyle='->', color=TRAP, lw=0.8),
                bbox=dict(boxstyle='round,pad=0.1', fc='white', ec='none', alpha=0.96))
    ax.annotate('vertex (−b/2a, −D/4a)', (0, -1.45), xytext=(0, -18),
                textcoords='offset points', fontsize=5.8, color=PLUM_DARK, ha='center',
                bbox=dict(boxstyle='round,pad=0.1', fc='white', ec='none', alpha=0.96))

    ax.set_xlim(-3.25, 4.35)
    ax.set_ylim(-2.55, 4.4)
    ax.set_xticks([-2, -1, 1, 2])
    ax.set_yticks([-1, 1, 2, 3])
    ax.tick_params(labelsize=6.1)
    return pc.to_svg(aria_label='Three parabolas for a greater than 0 showing D greater than 0, equal to 0, and less than 0')


def make_root_location() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.45, height_in=2.45, xlabel='x', ylabel='f(x)')
    ax = pc.ax

    def f(x):
        return 0.55 * (x - 1.0) * (x - 4.0)

    x = np.linspace(-0.8, 5.2, 280)
    pc.plot(x, f(x), color=PLUM, lw=1.85)

    alpha, beta = 1.0, 4.0
    vx, vy = 2.5, f(2.5)
    k1, fk1 = -0.35, f(-0.35)
    k2, fk2 = 1.75, f(1.75)

    ax.plot([k1, k1], [0, fk1], color=TEAL, ls='--', lw=1.2, zorder=3)
    ax.plot([k2, k2], [0, fk2], color=TRAP, ls='--', lw=1.2, zorder=3)
    ax.plot([vx, vx], [0, vy], color=MUTED, ls=':', lw=1.05, zorder=3)

    ax.scatter([alpha, beta], [0, 0], color=PLUM_DARK, s=26, zorder=6)
    ax.scatter([k1, k2], [fk1, fk2], color=[TEAL, TRAP], s=24, zorder=6)
    ax.scatter([k1, k2], [0, 0], color=[TEAL, TRAP], s=14, marker='s', zorder=6)
    ax.scatter([vx], [vy], color=MUTED, s=18, zorder=5)

    ax.annotate('α', (alpha, 0), xytext=(0, 7), textcoords='offset points',
                fontsize=7.0, color=PLUM_DARK, fontweight='bold', ha='center')
    ax.annotate('β', (beta, 0), xytext=(-1, 7), textcoords='offset points',
                fontsize=7.0, color=PLUM_DARK, fontweight='bold', ha='center')

    ax.annotate('k₁', (k1, 0), xytext=(0, -11), textcoords='offset points',
                fontsize=6.8, color=TEAL, fontweight='bold', ha='center')
    ax.annotate('f(k₁) > 0', (k1, fk1), xytext=(10, 8), textcoords='offset points',
                fontsize=6.2, color=TEAL, fontweight='bold', va='center',
                bbox=dict(boxstyle='round,pad=0.1', fc='white', ec='none', alpha=0.96))

    ax.annotate('k₂', (k2, 0), xytext=(0, 7), textcoords='offset points',
                fontsize=6.8, color=TRAP, fontweight='bold', ha='center')
    ax.annotate('f(k₂) < 0', (k2, fk2), xytext=(-14, -14), textcoords='offset points',
                fontsize=6.2, color=TRAP, fontweight='bold', ha='center',
                bbox=dict(boxstyle='round,pad=0.08', fc='white', ec='none', alpha=0.92))

    ax.annotate('vertex −b/2a', (vx, vy), xytext=(12, -8), textcoords='offset points',
                fontsize=5.8, color=MUTED, fontweight='bold', ha='left',
                bbox=dict(boxstyle='round,pad=0.08', fc='white', ec='none', alpha=0.9))

    ax.annotate('', xy=(vx, 2.35), xytext=(k1, 2.35),
                arrowprops=dict(arrowstyle='<->', color=PLUM_DARK, lw=0.9))
    ax.text((vx + k1) / 2, 2.55, '−b/2a > k₁', fontsize=6.0, color=PLUM_DARK,
            fontweight='bold', ha='center',
            bbox=dict(boxstyle='round,pad=0.06', fc='white', ec='none', alpha=0.9))

    ax.set_xlim(-1.05, 5.45)
    ax.set_ylim(-2.2, 4.2)
    ax.set_xticks([1, 2, 3, 4])
    ax.set_yticks([-1, 1, 2, 3])
    ax.tick_params(labelsize=6.1)
    return pc.to_svg(aria_label='Location of roots for upward parabola showing k1 left of both roots and k2 between roots')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    argand_plane = make_argand_plane()
    roots_of_unity = make_roots_of_unity()
    two_discs = make_two_discs()
    locus_apollonius = make_locus_apollonius()
    locus_ellipse = make_locus_ellipse()
    parabola_disc = make_parabola_disc()
    root_location = make_root_location()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-complex-quadratic.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_cq_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const argandPlane = fig({js_str(argand_plane)}, String.raw`Argand plane: $z$, $\\bar z$ (mirror in real axis), $-z$ (origin reflection), $iz$ ($90^\\circ$ CCW rotation)`)\n")
        f.write(f"export const rootsOfUnity = fig({js_str(roots_of_unity)}, String.raw`Cube roots of unity $1,\\omega,\\omega^2$ on $|z|=1$: equilateral triangle, $1+\\omega+\\omega^2=0$`)\n")
        f.write(f"export const twoDiscs = fig({js_str(two_discs)}, String.raw`Two discs ($r_1=1,\\,r_2=2$, $d=10$): $\\min|z_1-z_2|=d-r_1-r_2=7$`)\n")
        f.write(f"export const locusApollonius = fig({js_str(locus_apollonius)}, String.raw`Bisector $|z-1|=|z+1|$ ($x=0$) and Apollonius circle $|z-1|=2|z+1|$`)\n")
        f.write(f"export const locusEllipse = fig({js_str(locus_ellipse)}, String.raw`Ellipse $|z-z_1|+|z-z_2|=2a$ with $2a\\gt|z_1-z_2|$`)\n")
        f.write(f"export const parabolaDisc = fig({js_str(parabola_disc)}, String.raw`Upward parabola ($a\\gt 0$): sign of $D=b^2-4ac$ controls real roots`)\n")
        f.write(f"export const rootLocation = fig({js_str(root_location)}, String.raw`Location of roots ($a\\gt 0$): $k_1$ left of both vs $k_2$ between $\\alpha$ and $\\beta$`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
