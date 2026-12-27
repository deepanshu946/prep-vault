#!/opt/anaconda3/bin/python3
"""
Generate zoom-proof SVG figures for GATE ME: Heat Transfer (me/me-heat-transfer).
Uses flowfig.py (Graphviz) and plotfig.py (Matplotlib) with theme='copper' and unique SVG IDs.
Outputs: tools/notes/sheets/gate_me/figs/me-me-heat-transfer.mjs
"""
import os
import re
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from flowfig import FlowSpec
from plotfig import PlotCanvas


def uniquify_svg_ids(svg: str, prefix: str) -> str:
    """Prefix all id="..." and matching url(#...) / href="#..." references."""
    ids = re.findall(r'\bid="([^"]+)"', svg)
    if not ids:
        return svg
    id_map = {old: f"{prefix}_{i}_{old}" for i, old in enumerate(sorted(set(ids)))}

    def repl_id(m):
        return f'id="{id_map.get(m.group(1), m.group(1))}"'

    def repl_url(m):
        return f'url(#{id_map.get(m.group(1), m.group(1))})'

    def repl_href(m):
        return f'{m.group(1)}="#{id_map.get(m.group(2), m.group(2))}"'

    svg = re.sub(r'\bid="([^"]+)"', repl_id, svg)
    svg = re.sub(r'url\(#([^)]+)\)', repl_url, svg)
    svg = re.sub(r'((?:xlink:)?href)="#([^"]+)"', repl_href, svg)
    return svg


def make_concept_map(theme='copper') -> str:
    f = FlowSpec(theme=theme, rankdir='LR')
    f.node('HT', 'Heat Transfer\nGATE ME (80 PYQs)\n3 Modes', highlight=True)
    f.node('CD', 'Conduction\nFourier Law, k(x)\nSlab/Cyl/Sphere\nCritical Radius')
    f.node('FT', 'Fins & Transient\nFin Eff. & Perf.\nLumped Capacitance\nBi < 0.1, Fo')
    f.node('CV', 'Convection\nBL Theory, Re/Pr/Nu\nForced & Free\nBoiling/Cond.')
    f.node('HX', 'Heat Exchangers\n(53 PYQs — 66%!)\nLMTD, ε-NTU\nFouling & U')
    f.node('RD', 'Radiation\nPlanck, Wien, S-B\nView Factor Fij\nGray Enclosure')
    f.edge('HT', 'CD', '∇T in solids')
    f.edge('CD', 'FT', 'extended / t')
    f.edge('HT', 'CV', 'fluid motion')
    f.edge('CD', 'HX', 'wall R')
    f.edge('CV', 'HX', 'hi, ho')
    f.edge('HT', 'RD', 'EM waves')
    return uniquify_svg_ids(f.to_svg(aria_label='GATE ME Heat Transfer concept map'), 'ht_map')


def make_conduction_profiles(theme='copper') -> str:
    pc = PlotCanvas(
        theme=theme, width_in=5.2, height_in=2.0,
        xlabel='Normalized position x / L',
        ylabel='Normalized temp (T − T₂) / (T₁ − T₂)',
        zero_axes=False,
    )
    x = np.linspace(0, 1, 300)
    t_lin = 1 - x
    t_pos = 1 - x + 0.35 * (x - x ** 2) * 4 / 1.0  # heat generation q̇ > 0
    t_var_inc = 1 - (np.log(1 + 2.0 * x) / np.log(3.0))  # k(x) = A + Bx (B > 0)
    t_var_dec = 1 - (np.exp(1.2 * x) - 1) / (np.exp(1.2) - 1)  # k decreasing with x

    pc.plot(x, t_pos, color='#B45309', lw=1.9, label='Heat gen. q̇ > 0 (parabolic)')
    pc.plot(x, t_lin, color='#334155', lw=1.6, ls='--', label='Constant k (linear)')
    pc.plot(x, t_var_inc, color='#0F766E', lw=1.7, label='k(x) = A + Bx, B > 0 (convex down)')
    pc.plot(x, t_var_dec, color='#991B1B', lw=1.6, ls=':', label='k(x) decreasing (concave up)')
    pc.ax.set_xlim(0, 1)
    pc.ax.set_ylim(0, 1.45)
    return uniquify_svg_ids(
        pc.to_svg(aria_label='1D steady conduction temperature profiles for different k(x) and heat generation', legend=True),
        'ht_cond',
    )


def make_critical_radius_plot(theme='copper') -> str:
    pc = PlotCanvas(
        theme=theme, width_in=5.1, height_in=2.0,
        xlabel='Outer insulation radius r0 (cm)',
        ylabel='Total resistance Rtot (K/W)',
        zero_axes=False,
    )
    ri = 1.0  # cm
    k = 0.20  # W/m·K
    h = 10.0  # W/m²·K => r_cr = k/h = 2.0 cm
    r_cr = (k / h) * 100  # 2.0 cm
    r = np.linspace(ri, 5.5, 300)
    L = 1.0
    r_cond = np.log(r / ri) / (2 * np.pi * k * L)
    r_conv = 1.0 / (2 * np.pi * (r / 100.0) * L * h)
    r_tot = r_cond + r_conv

    pc.plot(r, r_tot, color='#B45309', lw=2.0, label='Rtot = Rcond + Rconv')
    pc.plot(r, r_cond, color='#0F766E', lw=1.5, ls='--', label='Rcond (increases)')
    pc.plot(r, r_conv, color='#23508A', lw=1.5, ls=':', label='Rconv (decreases)')
    r_min_y = float(np.interp(r_cr, r, r_tot))
    pc.ax.axvline(r_cr, color='#991B1B', lw=1.2, ls='-.')
    pc.ax.plot([r_cr], [r_min_y], 'o', color='#991B1B', ms=5)
    pc.ax.annotate('rcr = k/h (Qmax)', xy=(r_cr, r_min_y), xytext=(r_cr + 0.55, r_min_y + 0.50),
                   fontsize=7.5, color='#991B1B', fontweight='bold')
    pc.ax.set_xlim(1.0, 5.5)
    pc.ax.set_ylim(0, 2.5)
    return uniquify_svg_ids(
        pc.to_svg(aria_label='Critical radius of insulation for a cylinder showing minimum thermal resistance', legend=True),
        'ht_rcr',
    )


def make_lumped_transient_plot(theme='copper') -> str:
    pc = PlotCanvas(
        theme=theme, width_in=5.1, height_in=1.95,
        xlabel='Fourier number Fo = αt / Lc²',
        ylabel='Dimensionless temp θ = (T − T∞)/(Ti − T∞)',
        zero_axes=False,
    )
    fo = np.linspace(0, 5, 300)
    for bi, color, ls in [
        (0.05, '#0F766E', '-'),
        (0.10, '#B45309', '-'),
        (0.50, '#991B1B', '--'),
        (1.00, '#334155', ':'),
    ]:
        theta = np.exp(-bi * fo)
        pc.plot(fo, theta, color=color, lw=1.7, ls=ls, label=f'Bi = {bi:.2f}')
    pc.ax.axhline(np.exp(-1), color='#64748B', lw=0.8, ls='-.', alpha=0.7)
    pc.ax.text(4.05, 0.39, 'θ = e⁻¹ (t = τ)', fontsize=7, color='#475569')
    pc.ax.set_xlim(0, 5)
    pc.ax.set_ylim(0, 1.05)
    return uniquify_svg_ids(
        pc.to_svg(aria_label='Lumped capacitance transient temperature decay versus Fourier number', legend=True),
        'ht_lump',
    )


def make_boundary_layer_plot(theme='copper') -> str:
    pc = PlotCanvas(
        theme=theme, width_in=5.1, height_in=1.95,
        xlabel='Distance along flat plate x (normalized)',
        ylabel='Boundary layer thickness δ, δt',
        zero_axes=False,
    )
    x = np.linspace(0.01, 1.0, 250)
    delta_h = 0.65 * np.sqrt(x)
    delta_t_low_pr = 1.10 * np.sqrt(x)   # Pr < 1 (liquid metals)
    delta_t_unit = 0.65 * np.sqrt(x)     # Pr = 1 (gases)
    delta_t_high_pr = 0.33 * np.sqrt(x)  # Pr > 1 (oils/water)

    pc.plot(x, delta_t_low_pr, color='#991B1B', lw=1.8, ls='--', label='δt (Pr < 1, liquid metal)')
    pc.plot(x, delta_h, color='#334155', lw=2.0, label='δ ≈ δt (Pr ≈ 1, gas)')
    pc.plot(x, delta_t_high_pr, color='#0F766E', lw=1.8, ls=':', label='δt (Pr > 1, oil / water)')
    pc.ax.set_xlim(0, 1.0)
    pc.ax.set_ylim(0, 1.2)
    return uniquify_svg_ids(
        pc.to_svg(aria_label='Hydrodynamic versus thermal boundary layer growth for different Prandtl numbers', legend=True),
        'ht_bl',
    )


def make_hx_temp_plot(theme='copper') -> str:
    pc = PlotCanvas(
        theme=theme, width_in=5.2, height_in=2.0,
        xlabel='Heat exchanger length x / L',
        ylabel='Fluid temperature T (°C)',
        zero_axes=False,
    )
    x = np.linspace(0, 1, 250)
    # Counter-flow: Th drops 140 -> 80, Tc rises 40 -> 105 (crosses Th,out!)
    th_cf = 140 - 60 * x
    tc_cf = 40 + 65 * x
    # Parallel-flow: Th drops 140 -> 95, Tc rises 40 -> 85
    th_pf = 140 - 45 * (1 - np.exp(-1.5 * x)) / (1 - np.exp(-1.5))
    tc_pf = 40 + 45 * (1 - np.exp(-1.5 * x)) / (1 - np.exp(-1.5))

    pc.plot(x, th_cf, color='#B45309', lw=2.0, label='Hot (counter-flow)')
    pc.plot(x, tc_cf, color='#0F766E', lw=2.0, label='Cold (counter-flow, Tcout > Thout)')
    pc.plot(x, th_pf, color='#D97706', lw=1.4, ls='--', label='Hot (parallel-flow)')
    pc.plot(x, tc_pf, color='#14B8A6', lw=1.4, ls='--', label='Cold (parallel-flow)')
    pc.ax.set_xlim(0, 1)
    pc.ax.set_ylim(30, 155)
    return uniquify_svg_ids(
        pc.to_svg(aria_label='Parallel-flow versus counter-flow heat exchanger temperature profiles', legend=True),
        'ht_hx',
    )


def make_planck_plot(theme='copper') -> str:
    pc = PlotCanvas(
        theme=theme, width_in=5.2, height_in=1.95,
        xlabel='Wavelength λ (μm)',
        ylabel='Spectral emissive power Ebλ (arb.)',
        zero_axes=False,
    )
    lam = np.linspace(0.4, 8.0, 400)
    c1 = 3.742e8
    c2 = 1.4388e4
    for T, color, ls in [
        (2000, '#991B1B', '-'),
        (1500, '#B45309', '--'),
        (1000, '#0F766E', ':'),
    ]:
        eb = c1 / (lam ** 5 * (np.exp(c2 / (lam * T)) - 1))
        eb_norm = eb / 1.0e5
        pc.plot(lam, eb_norm, color=color, lw=1.8, ls=ls, label=f'T = {T} K (λmax = {2898/T:.2f} μm)')
    pc.ax.set_xlim(0.4, 8.0)
    pc.ax.set_ylim(0, 1.35)
    return uniquify_svg_ids(
        pc.to_svg(aria_label='Planck spectral emissive power curves showing Wien displacement shift', legend=True),
        'ht_planck',
    )


def main():
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_me', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, 'me-me-heat-transfer.mjs')

    figs = {
        'conceptMap': make_concept_map('copper'),
        'conductionProfiles': make_conduction_profiles('copper'),
        'criticalRadiusPlot': make_critical_radius_plot('copper'),
        'lumpedTransientPlot': make_lumped_transient_plot('copper'),
        'boundaryLayerPlot': make_boundary_layer_plot('copper'),
        'hxTempPlot': make_hx_temp_plot('copper'),
        'planckPlot': make_planck_plot('copper'),
    }

    lines = [
        '// Auto-generated by tools/notes/gen_gate_me_ht_figs.py — do not edit by hand.',
    ]
    for name, svg in figs.items():
        lines.append(f'export const {name} = {svg!r};')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('\n'.join(lines) + '\n')
    print(f'Wrote {len(figs)} figures to {out_path}')


if __name__ == '__main__':
    main()
