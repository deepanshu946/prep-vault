#!/opt/anaconda3/bin/python3
"""Generate zoom-proof SVG diagrams for GATE ME Fluid Mechanics (theme='copper')."""
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from plotfig import PlotCanvas, namespace_svg_ids
from flowfig import FlowSpec

OUT_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'figs', 'gate_me_fm')
os.makedirs(OUT_DIR, exist_ok=True)
THEME = 'copper'


def save_svg(name: str, svg: str, prefix: str):
    svg = namespace_svg_ids(svg, prefix)
    path = os.path.join(OUT_DIR, name)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(svg)
    print(f'Wrote {path} ({len(svg)} bytes)')


def gen_concept_map():
    f = FlowSpec(theme=THEME, rankdir='LR')
    f.node('FP', 'Fluid Properties\nμ, ν, σ, β, SG', highlight=True)
    f.node('FS', 'Fluid Statics\np = ρgh, Buoyancy,\nSubmerged Surfaces')
    f.node('FK', 'Fluid Kinematics\nContinuity, ψ, φ,\nVorticity, Streamlines')
    f.node('LF', 'Laminar & Pipe Flow\nBernoulli, Euler,\nHagen-Poiseuille, Couette')
    f.node('BL', 'Boundary Layer\nδ, δ*, θ, Blasius,\nSeparation & Drag')
    f.node('TF', 'Turbulent Flow\nf, Moody Chart,\nPrandtl Mixing, 1/7th Law')
    f.edge('FP', 'FS', 'ρ, γ')
    f.edge('FP', 'LF', 'μ (shear)')
    f.edge('FS', 'FK', 'Δp drives')
    f.edge('FK', 'LF', 'V(x,y,z)')
    f.edge('LF', 'BL', 'high Re near wall')
    f.edge('BL', 'TF', 'Re > Recr')
    f.edge('LF', 'TF', 'Re > 4000')
    save_svg('fm_concept_map.svg', f.to_svg(aria_label='Fluid mechanics concept map'), 'gmfm_map')


def gen_rheology():
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='du/dy', ylabel='τ', zero_axes=True)
    g = np.linspace(0, 5, 200)
    pc.plot(g, 0.9 * g, color='#8F4A25', lw=2.0, label='Newtonian (n=1)')
    pc.plot(g, 1.4 * g**0.55, color='#1F7A5A', lw=1.6, ls='--', label='Pseudoplastic (n<1)')
    pc.plot(g, 0.25 * g**1.85, color='#23508A', lw=1.6, ls='-.', label='Dilatant (n>1)')
    pc.plot(g, 1.0 + 0.75 * g, color='#A4452C', lw=1.6, label='Bingham plastic')
    pc.ax.set_xlim(0, 5.2)
    pc.ax.set_ylim(0, 5.4)
    pc.ax.set_xticks([])
    pc.ax.set_yticks([])
    save_svg('fm_rheology.svg', pc.to_svg(aria_label='Non-Newtonian fluid rheology curves', legend=True), 'gmfm_rheo')


def gen_hydrostatic_prism():
    pc = PlotCanvas(theme=THEME, width_in=3.35, height_in=2.15, xlabel='p = ρgh', ylabel='depth h', zero_axes=False)
    h = np.linspace(0, 4, 100)
    p = h
    pc.plot(p, 4 - h, color='#8F4A25', lw=2.0, label='p(h) = ρgh')
    pc.fill_between(p, 4 - h, 4, color='#F6E8DF', alpha=0.55)
    # Show centroid and CP on vertical wall (from h=1 to h=4 -> y=0 to y=3)
    pc.ax.plot([0, 0], [0, 3], color='#1D1C1A', lw=3.0)
    pc.point(2.5, 1.5, 'C (h̄=2.5)', dx=6, dy=4, color='#23508A')
    pc.point(2.8, 1.2, 'CP (h*>h̄)', dx=6, dy=-10, color='#A4452C')
    pc.ax.set_xlim(0, 4.8)
    pc.ax.set_ylim(0, 4.3)
    pc.ax.set_yticks([0, 1, 2, 3, 4])
    pc.ax.set_yticklabels(['4', '3', '2', '1', '0 (FS)'])
    save_svg('fm_hydrostatic_prism.svg', pc.to_svg(aria_label='Hydrostatic pressure prism on vertical plane'), 'gmfm_hyd')


def gen_pipe_profiles():
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='u / umax', ylabel='r / R', zero_axes=True)
    r = np.linspace(-1, 1, 250)
    u_lam = 1 - r**2
    u_turb = np.maximum(0, 1 - np.abs(r))**(1 / 7)
    pc.plot(u_lam, r, color='#8F4A25', lw=2.0, label='Laminar (parabolic)')
    pc.plot(u_turb, r, color='#23508A', lw=1.7, ls='--', label='Turbulent (1/7th)')
    pc.ax.axvline(0.5, color='#8F4A25', lw=0.8, ls=':')
    pc.ax.text(0.52, -0.82, 'uavg = 0.5 umax', fontsize=6.5, color='#5E2F14')
    pc.ax.set_xlim(0, 1.15)
    pc.ax.set_ylim(-1.05, 1.05)
    pc.ax.legend(loc='upper right', fontsize=6.2, frameon=True, facecolor='#FFFFFF', edgecolor='#E1DDD2')
    save_svg('fm_pipe_profiles.svg', pc.to_svg(aria_label='Laminar vs turbulent pipe velocity profile', legend=False), 'gmfm_pipe')


def gen_bl_growth():
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='x / L', ylabel='δ / δmax', zero_axes=True)
    x = np.linspace(0.001, 1.0, 250)
    d_lam = 0.55 * np.sqrt(x)
    d_turb = x**0.8
    pc.plot(x, d_lam, color='#8F4A25', lw=2.0, label='Laminar: δ ~ x¹/²')
    pc.plot(x, d_turb, color='#A4452C', lw=1.8, ls='--', label='Turbulent: δ ~ x⁴/⁵')
    pc.ax.axvline(0.45, color='#46535F', lw=0.9, ls=':')
    pc.ax.text(0.47, 0.08, 'Recr ≈ 5×10⁵', fontsize=6.5, color='#46535F')
    pc.ax.set_xlim(0, 1.05)
    pc.ax.set_ylim(0, 1.1)
    save_svg('fm_bl_growth.svg', pc.to_svg(aria_label='Boundary layer thickness growth over flat plate', legend=True), 'gmfm_blg')


def gen_bl_velocity():
    pc = PlotCanvas(theme=THEME, width_in=3.45, height_in=2.15, xlabel='u / U∞', ylabel='η = y√(U∞/νx)', zero_axes=True)
    eta = np.linspace(0, 6.5, 250)
    # Accurate smooth approximation to Blasius velocity profile f'(eta)
    u = np.tanh(0.332 * eta + 0.032 * eta**2)
    pc.plot(u, eta, color='#8F4A25', lw=2.0, label="Blasius f'(η)")
    pc.ax.axhline(5.0, color='#A4452C', lw=0.9, ls='--')
    pc.ax.text(0.1, 5.2, 'δ₉₉: η ≈ 5.0 (u = 0.99U∞)', fontsize=6.6, color='#A4452C', fontweight='bold')
    pc.ax.axvline(1.0, color='#46535F', lw=0.8, ls=':')
    pc.ax.set_xlim(0, 1.15)
    pc.ax.set_ylim(0, 6.8)
    save_svg('fm_bl_velocity.svg', pc.to_svg(aria_label='Blasius boundary layer velocity profile', legend=True), 'gmfm_blv')


def gen_moody_sketch():
    pc = PlotCanvas(theme=THEME, width_in=3.55, height_in=2.2, xlabel='Re (log scale)', ylabel='f (Darcy)', zero_axes=False)
    re_lam = np.logspace(2.6, 3.35, 100)
    f_lam = 64.0 / re_lam
    re_turb = np.logspace(3.6, 7.0, 200)
    for eps_d, col, lbl in [
        (0.0, '#1F7A5A', 'Smooth (ε/D=0)'),
        (0.001, '#23508A', 'ε/D = 0.001'),
        (0.01, '#A4452C', 'ε/D = 0.01'),
    ]:
        f_t = 0.25 / (np.log10(eps_d / 3.7 + 5.74 / re_turb**0.9))**2
        pc.ax.plot(np.log10(re_turb), f_t, color=col, lw=1.5, label=lbl)
    pc.ax.plot(np.log10(re_lam), f_lam, color='#8F4A25', lw=2.0, label='Laminar: 64/Re')
    pc.ax.set_xlim(2.6, 7.0)
    pc.ax.set_ylim(0.008, 0.11)
    pc.ax.set_xticks([3, 4, 5, 6, 7])
    pc.ax.set_xticklabels(['10³', '10⁴', '10⁵', '10⁶', '10⁷'])
    pc.ax.set_yticks([0.02, 0.04, 0.06, 0.08, 0.10])
    save_svg('fm_moody_sketch.svg', pc.to_svg(aria_label='Moody diagram friction factor vs Reynolds number', legend=True), 'gmfm_moody')


if __name__ == '__main__':
    gen_concept_map()
    gen_rheology()
    gen_hydrostatic_prism()
    gen_pipe_profiles()
    gen_bl_growth()
    gen_bl_velocity()
    gen_moody_sketch()
    print('All 7 GATE ME Fluid Mechanics SVGs generated.')
