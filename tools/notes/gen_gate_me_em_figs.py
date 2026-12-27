#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG figures for GATE ME: Engineering Mechanics (me/me-engineering-mechanics)."""
import json
import os
import re
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as patches
import numpy as np

from flowfig import FlowSpec
from plotfig import PlotCanvas

THEME = 'copper'
ACC = '#8F4A25'
DARK = '#5E2F14'
SOFT = '#F6E8DF'
TINT = '#D9A383'
TRAP = '#A4452C'
SLATE = '#46535F'
TEAL = '#0F7480'


def uniquify_svg_ids(svg_text: str, prefix: str) -> str:
    """Prefix all id='...' and url(#...) / href='#...' references so multiple SVGs never collide."""
    ids = set(re.findall(r'\bid="([^"]+)"', svg_text))
    for oid in ids:
        nid = f'{prefix}_{oid}'
        svg_text = svg_text.replace(f'id="{oid}"', f'id="{nid}"')
        svg_text = svg_text.replace(f'url(#{oid})', f'url(#{nid})')
        svg_text = svg_text.replace(f'href="#{oid}"', f'href="#{nid}"')
    return svg_text


def _fig_to_svg(fig, aria_label: str, prefix: str) -> str:
    import io
    buf = io.StringIO()
    fig.savefig(buf, format='svg', bbox_inches='tight', pad_inches=0.06, transparent=True)
    plt.close(fig)
    svg = buf.getvalue()
    # Strip XML declaration and DOCTYPE if present
    svg = re.sub(r'<\?xml[^>]*\?>\s*', '', svg)
    svg = re.sub(r'<!DOCTYPE[^>]*>\s*', '', svg)
    svg = svg.replace('<svg ', f'<svg role="img" aria-label="{aria_label}" ', 1)
    return uniquify_svg_ids(svg, prefix)


def make_concept_map() -> str:
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('EQ', 'Statics & Equilibrium\nΣF = 0 · ΣM = 0 · Lami\nFBDs & Supports', highlight=True)
    f.node('TR', 'Trusses & Frames\nJoints · Sections\nZero-Force Members')
    f.node('FR', 'Dry & Belt Friction\nWedge · Ladder\nT₂/T₁ = e^(μθ)')
    f.node('MI', 'Centroids & Inertia\nParallel / Perp. Axis\nVirtual Work (δW = 0)')
    f.node('KN', 'Kinematics\nProjectile · v–a\nRigid Body & ICR')
    f.node('KT', 'Kinetics & Impact\nWork–Energy · D\'Alembert\nImpulse · e (Restitution)')
    f.node('VB', 'SDOF Vibrations\nωₙ = √(k/m) · ζ\nMagnification M(r)')
    f.edge('EQ', 'TR', 'joints')
    f.edge('EQ', 'FR', 'μN')
    f.edge('EQ', 'MI', 'area/mass')
    f.edge('EQ', 'KN', 'motion')
    f.edge('KN', 'KT', 'F = ma')
    f.edge('MI', 'KT', 'Iα')
    f.edge('KT', 'VB', 'SHM')
    return uniquify_svg_ids(
        f.to_svg(aria_label='GATE ME Engineering Mechanics concept map connecting statics, trusses, friction, inertia, kinematics, kinetics, and vibrations'),
        'em_map'
    )


def make_inclined_fbd() -> str:
    fig, ax = plt.subplots(figsize=(3.7, 2.35))
    ax.set_aspect('equal')
    ax.axis('off')
    theta = np.deg2rad(28)
    c, s = np.cos(theta), np.sin(theta)

    # Inclined plane triangle
    L = 4.2
    ax.fill([0, L, 0], [0, 0, L * np.tan(theta)], color='#EFECE8', edgecolor=DARK, lw=1.4)
    # Angle arc
    arc_t = np.linspace(0, theta, 30)
    ax.plot(L - 0.75 * np.cos(arc_t), 0.75 * np.sin(arc_t), color=DARK, lw=1.0)
    ax.text(L - 1.02, 0.22, 'θ', fontsize=9.5, color=DARK, fontweight='bold')

    # Block center along slope (from bottom-right corner)
    d = 2.0
    bx = L - d * c
    by = d * s
    bw, bh = 1.05, 0.62
    # Normal unit vector (pointing up-right) and tangent up-slope (pointing up-left)
    nx, ny = s, c
    tx, ty = -c, s
    # Block corners
    cx = bx + (bh / 2) * nx
    cy = by + (bh / 2) * ny
    corners = np.array([
        [cx - bw / 2 * tx - bh / 2 * nx, cy - bw / 2 * ty - bh / 2 * ny],
        [cx + bw / 2 * tx - bh / 2 * nx, cy + bw / 2 * ty - bh / 2 * ny],
        [cx + bw / 2 * tx + bh / 2 * nx, cy + bw / 2 * ty + bh / 2 * ny],
        [cx - bw / 2 * tx + bh / 2 * nx, cy - bw / 2 * ty + bh / 2 * ny],
    ])
    ax.add_patch(patches.Polygon(corners, closed=True, facecolor=SOFT, edgecolor=ACC, lw=1.6, zorder=3))
    ax.plot(cx, cy, 'o', color=DARK, ms=3.5, zorder=4)

    # Force arrows
    kw = dict(arrowstyle='-|>,head_width=0.22,head_length=0.3', lw=1.6, zorder=5)
    # Weight mg (straight down)
    ax.annotate('', xy=(cx, cy - 1.35), xytext=(cx, cy), arrowprops=dict(color=TRAP, **kw))
    ax.text(cx + 0.08, cy - 1.42, 'mg', fontsize=8.8, color=TRAP, fontweight='bold')
    # Normal N (along +n)
    ax.annotate('', xy=(cx + 1.15 * nx, cy + 1.15 * ny), xytext=(cx, cy), arrowprops=dict(color=TEAL, **kw))
    ax.text(cx + 1.18 * nx + 0.05, cy + 1.18 * ny + 0.02, 'N', fontsize=8.8, color=TEAL, fontweight='bold')
    # Friction f (up slope along +t)
    ax.annotate('', xy=(bx + 0.92 * tx, by + 0.92 * ty), xytext=(bx, by), arrowprops=dict(color=ACC, **kw))
    ax.text(bx + 0.95 * tx - 0.15, by + 0.95 * ty + 0.12, 'f = μN', fontsize=8.2, color=ACC, fontweight='bold')
    # Components dashed
    ax.plot([cx, cx - 1.15 * nx], [cy, cy - 1.15 * ny], color=SLATE, lw=0.95, ls='--', zorder=2)
    ax.text(cx - 1.18 * nx - 0.72, cy - 1.18 * ny - 0.08, 'mg cosθ', fontsize=7.5, color=SLATE)
    ax.plot([cx, cx - 0.65 * tx], [cy, cy - 0.65 * ty], color=SLATE, lw=0.95, ls='--', zorder=2)
    ax.text(cx - 0.68 * tx + 0.08, cy - 0.68 * ty - 0.12, 'mg sinθ', fontsize=7.5, color=SLATE)

    ax.set_xlim(-0.2, 4.45)
    ax.set_ylim(-0.3, 3.05)
    return _fig_to_svg(fig, 'Free-body diagram of a block on an inclined plane showing mg, N, friction f, and components', 'em_inc')


def make_belt_friction() -> str:
    fig, ax = plt.subplots(figsize=(3.5, 2.25))
    ax.set_aspect('equal')
    ax.axis('off')
    R = 1.0
    ang = np.linspace(0, 2 * np.pi, 100)
    ax.add_patch(patches.Circle((0, 0), R, facecolor=SOFT, edgecolor=ACC, lw=1.6, zorder=2))
    ax.plot(0, 0, 'o', color=DARK, ms=4, zorder=4)

    # Wrap arc from -15 deg to +195 deg (contact angle theta = 210 deg)
    t_wrap = np.linspace(np.deg2rad(-15), np.deg2rad(195), 80)
    ax.plot(R * np.cos(t_wrap), R * np.sin(t_wrap), color=DARK, lw=2.8, zorder=3)

    # Tangent lines for T2 (tight, left side) and T1 (slack, right side)
    ax.annotate('', xy=(-1.12, -1.35), xytext=(-0.97, -0.26), arrowprops=dict(arrowstyle='-|>,head_width=0.22,head_length=0.3', color=TRAP, lw=2.0))
    ax.text(-1.72, -1.15, 'T₂ (tight)', fontsize=8.5, color=TRAP, fontweight='bold')
    ax.annotate('', xy=(1.12, -1.35), xytext=(0.97, -0.26), arrowprops=dict(arrowstyle='-|>,head_width=0.22,head_length=0.3', color=TEAL, lw=2.0))
    ax.text(1.18, -1.15, 'T₁ (slack)', fontsize=8.5, color=TEAL, fontweight='bold')

    # Contact angle arc inside pulley
    r_in = 0.45
    ax.plot(r_in * np.cos(t_wrap), r_in * np.sin(t_wrap), color=SLATE, lw=1.1, ls='--')
    ax.text(-0.08, 0.56, 'θ', fontsize=10, color=DARK, fontweight='bold', ha='center')
    ax.text(0, -1.55, 'T₂ / T₁ = e^(μθ)', fontsize=9, color=DARK, fontweight='bold', ha='center')

    ax.set_xlim(-1.95, 2.05)
    ax.set_ylim(-1.78, 1.32)
    return _fig_to_svg(fig, 'Flat belt wrapped over a pulley showing tight side T2, slack side T1, and contact angle theta', 'em_belt')


def make_projectile_plot() -> str:
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.25, xlabel='Horizontal range x (m)', ylabel='Height y (m)', zero_axes=False)
    v0, g = 20.0, 10.0
    for deg, col, ls in [(30, SLATE, '--'), (45, ACC, '-'), (60, TEAL, '-.')]:
        th = np.deg2rad(deg)
        R = v0**2 * np.sin(2 * th) / g
        x = np.linspace(0, R, 200)
        y = x * np.tan(th) - (g * x**2) / (2 * v0**2 * np.cos(th)**2)
        pc.plot(x, y, color=col, lw=1.7, ls=ls, label=f'θ = {deg}°')
    pc.point(20.0, 10.0, label='Max R (45°)', dx=4, dy=4, color=TRAP)
    pc.ax.set_xlim(0, 44)
    pc.ax.set_ylim(0, 17.5)
    return uniquify_svg_ids(
        pc.to_svg(aria_label='Projectile trajectories for 30, 45, and 60 degrees showing maximum range at 45 degrees', legend=True),
        'em_proj'
    )


def make_impact_plot() -> str:
    e = np.linspace(0, 1, 200)
    # Fractional KE loss for equal-mass direct central impact: ΔKE/KE0 = (1 - e^2)/2
    loss_pct = 50.0 * (1.0 - e**2)
    pc = PlotCanvas(theme=THEME, width_in=3.6, height_in=2.15, xlabel='Coefficient of restitution (e)', ylabel='KE loss (%)', zero_axes=False)
    pc.plot(e, loss_pct, color=ACC, lw=2.0, label='Equal masses (m₁ = m₂)')
    pc.point(0.0, 50.0, label='Plastic (e=0)', dx=6, dy=-12, color=TRAP)
    pc.point(1.0, 0.0, label='Elastic (e=1)', dx=-58, dy=8, color=TEAL)
    pc.ax.set_xlim(-0.02, 1.05)
    pc.ax.set_ylim(-3, 56)
    return uniquify_svg_ids(
        pc.to_svg(aria_label='Fractional kinetic energy loss vs coefficient of restitution for equal-mass direct central impact', legend=True),
        'em_imp'
    )


def make_damped_vib_plot() -> str:
    tau = np.linspace(0, 10, 400)  # τ = ωₙ t
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.25, xlabel='Dimensionless time (ωn·t)', ylabel='x(t) / x₀', zero_axes=False)
    # Underdamped ζ = 0.15
    z1 = 0.15
    wd1 = np.sqrt(1 - z1**2)
    x1 = np.exp(-z1 * tau) * (np.cos(wd1 * tau) + (z1 / wd1) * np.sin(wd1 * tau))
    # Critically damped ζ = 1.0
    x2 = (1 + tau) * np.exp(-tau)
    # Overdamped ζ = 1.8
    z3 = 1.8
    sq = np.sqrt(z3**2 - 1)
    r1, r2 = -z3 + sq, -z3 - sq
    x3 = (r2 * np.exp(r1 * tau) - r1 * np.exp(r2 * tau)) / (r2 - r1)
    pc.plot(tau, x1, color=ACC, lw=1.7, ls='-', label='Underdamped (ζ=0.15)')
    pc.plot(tau, x2, color=TEAL, lw=1.7, ls='--', label='Critical (ζ=1.0)')
    pc.plot(tau, x3, color=SLATE, lw=1.5, ls='-.', label='Overdamped (ζ=1.8)')
    pc.ax.axhline(0, color='#888888', lw=0.8, ls=':')
    pc.ax.set_xlim(0, 10)
    pc.ax.set_ylim(-0.72, 1.12)
    return uniquify_svg_ids(
        pc.to_svg(aria_label='SDOF free vibration response for underdamped, critically damped, and overdamped systems', legend=True),
        'em_dvib'
    )


def make_freq_resp_plot() -> str:
    r = np.linspace(0, 2.5, 400)
    pc = PlotCanvas(theme=THEME, width_in=3.8, height_in=2.25, xlabel='Frequency ratio r = ω / ωn', ylabel='Magnification M = X / Xst', zero_axes=False)
    for z, col, ls in [(0.15, TRAP, '-'), (0.3, ACC, '--'), (0.707, TEAL, '-.'), (1.0, SLATE, ':')]:
        M = 1.0 / np.sqrt((1.0 - r**2)**2 + (2 * z * r)**2)
        pc.plot(r, M, color=col, lw=1.7, ls=ls, label=f'ζ = {z}')
    pc.ax.axvline(1.0, color='#888888', lw=0.8, ls=':')
    pc.ax.set_xlim(0, 2.5)
    pc.ax.set_ylim(0, 3.8)
    return uniquify_svg_ids(
        pc.to_svg(aria_label='Forced harmonic vibration magnification factor M vs frequency ratio r for various damping ratios', legend=True),
        'em_frsp'
    )


def main():
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_me', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, 'me-me-engineering-mechanics.mjs')

    figs = {
        'conceptMap': make_concept_map(),
        'inclinedFbd': make_inclined_fbd(),
        'beltFriction': make_belt_friction(),
        'projectilePlot': make_projectile_plot(),
        'impactPlot': make_impact_plot(),
        'dampedVibPlot': make_damped_vib_plot(),
        'freqRespPlot': make_freq_resp_plot(),
    }

    lines = ['// Auto-generated zoom-proof SVG figures for GATE ME: Engineering Mechanics\n']
    for name, svg in figs.items():
        lines.append(f'export const {name} = {json.dumps(svg)}\n')

    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines))
    print(f'Wrote {len(figs)} figures to {out_path}')


if __name__ == '__main__':
    main()
