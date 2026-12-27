#!/opt/anaconda3/bin/python3
"""
Generate zoom-proof SVG figures for GATE EC: Control Systems (ec/control-systems).
Uses flowfig.py (Graphviz) and plotfig.py (Matplotlib) with unique SVG IDs.
Outputs: tools/notes/sheets/gate_ec/figs/ec-control-systems.mjs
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
        old = m.group(1)
        return f'id="{id_map.get(old, old)}"'

    def repl_url(m):
        old = m.group(1)
        return f'url(#{id_map.get(old, old)})'

    def repl_href(m):
        attr, old = m.group(1), m.group(2)
        return f'{attr}="#{id_map.get(old, old)}"'

    svg = re.sub(r'\bid="([^"]+)"', repl_id, svg)
    svg = re.sub(r'url\(#([^)]+)\)', repl_url, svg)
    svg = re.sub(r'((?:xlink:)?href)="#([^"]+)"', repl_href, svg)
    return svg


def make_concept_map(theme='teal') -> str:
    f = FlowSpec(theme=theme, rankdir='LR')
    f.node('TF', 'Transfer Function\nBlock Diagrams & SFG\nMason Gain Formula', highlight=True)
    f.node('TR', 'Time Response\n& Steady-State Error\nζ, ωn, Kp, Kv, Ka')
    f.node('ST', 'Stability Analysis\nRouth-Hurwitz\nLHP / jω / RHP')
    f.node('RL', 'Root Locus\nBreakaway, Angles\nCentroid σa')
    f.node('FR', 'Frequency Response\nBode, Polar & Nyquist\nGM, PM, ωgc, ωpc')
    f.node('CP', 'Controllers &\nCompensators\nPID, Lead, Lag')
    f.node('SS', 'State-Space\nSTM e^(At), Ctrl/Obs\nA, B, C, D')
    f.edge('TF', 'TR', 'step/ramp')
    f.edge('TF', 'ST', 'char. eq.')
    f.edge('ST', 'RL', 'vary K')
    f.edge('TF', 'FR', 's = jω')
    f.edge('RL', 'CP', 'pole place')
    f.edge('FR', 'CP', 'phase boost')
    f.edge('TF', 'SS', 'realization')
    return uniquify_svg_ids(f.to_svg(aria_label='Control Systems chapter concept map'), 'ctrl_map')


def make_step_response_plot(theme='teal') -> str:
    pc = PlotCanvas(theme=theme, width_in=5.3, height_in=1.9, xlabel='ωn · t (normalized time)', ylabel='c(t)', zero_axes=False)
    t = np.linspace(0, 12, 400)
    # zeta = 0.2
    z1 = 0.2
    wd1 = np.sqrt(1 - z1 ** 2)
    y1 = 1 - np.exp(-z1 * t) * (np.cos(wd1 * t) + (z1 / wd1) * np.sin(wd1 * t))
    # zeta = 0.5
    z2 = 0.5
    wd2 = np.sqrt(1 - z2 ** 2)
    y2 = 1 - np.exp(-z2 * t) * (np.cos(wd2 * t) + (z2 / wd2) * np.sin(wd2 * t))
    # zeta = 0.707
    z3 = 0.7071
    wd3 = np.sqrt(1 - z3 ** 2)
    y3 = 1 - np.exp(-z3 * t) * (np.cos(wd3 * t) + (z3 / wd3) * np.sin(wd3 * t))
    # zeta = 1.0 (critically damped)
    y4 = 1 - np.exp(-t) * (1 + t)
    # zeta = 2.0 (overdamped)
    z5 = 2.0
    s1 = -z5 + np.sqrt(z5 ** 2 - 1)
    s2 = -z5 - np.sqrt(z5 ** 2 - 1)
    y5 = 1 + (s2 * np.exp(s1 * t) - s1 * np.exp(s2 * t)) / (s1 - s2)

    pc.plot(t, y1, color='#A4452C', lw=1.7, label='ζ = 0.2 (Mp ≈ 52.7%)')
    pc.plot(t, y2, color='#B4570F', lw=1.7, label='ζ = 0.5 (Mp ≈ 16.3%)')
    pc.plot(t, y3, color='#0F766E', lw=1.9, label='ζ = 0.707 (Mp ≈ 4.3%)')
    pc.plot(t, y4, color='#23508A', lw=1.7, ls='--', label='ζ = 1.0 (critical)')
    pc.plot(t, y5, color='#64748B', lw=1.5, ls=':', label='ζ = 2.0 (overdamped)')
    pc.ax.axhline(1.0, color='#334155', lw=0.8, ls='-.', alpha=0.6)
    pc.ax.set_xlim(0, 12)
    pc.ax.set_ylim(0, 1.65)
    return uniquify_svg_ids(pc.to_svg(aria_label='Second-order unit step response for different damping ratios', legend=True), 'ctrl_step')


def make_sfg_flow(theme='teal') -> str:
    f = FlowSpec(theme=theme, rankdir='LR')
    f.node('R', 'Input Node\nR(s)', highlight=True)
    f.node('N1', 'List Forward\nPaths Pk\n(k = 1, 2, ...)')
    f.node('N2', 'Find Loops Li\n& Non-touching\nPairs Li Lj')
    f.node('N3', 'Compute Δ & Δk\nΔ = 1 − ΣLi +\nΣLiLj − ...')
    f.node('C', 'Transfer Function\nT(s) = ΣPk Δk / Δ', fillcolor='#0F766E', fontcolor='#FFFFFF', color='#115E59')
    f.edge('R', 'N1', 'start')
    f.edge('N1', 'N2', 'no repeat nodes')
    f.edge('N2', 'N3', 'disjoint loops')
    f.edge('N3', 'C', 'Mason rule')
    return uniquify_svg_ids(f.to_svg(aria_label='Mason gain formula workflow for signal flow graphs'), 'ctrl_sfg')


def make_root_locus_plot(theme='teal') -> str:
    pc = PlotCanvas(theme=theme, width_in=4.8, height_in=2.1, xlabel='Re(s)', ylabel='Im(s)', zero_axes=True)
    # G(s)H(s) = K / [s(s+2)(s+4)]
    k_vals = np.concatenate([np.linspace(0, 10, 250), np.linspace(10, 90, 250)])
    b1, b2, b3 = [], [], []
    for k in k_vals:
        roots = np.roots([1, 6, 8, k])
        roots = sorted(roots, key=lambda z: (z.real, z.imag))
        b1.append(roots[0])
        b2.append(roots[1])
        b3.append(roots[2])
    b1, b2, b3 = np.array(b1), np.array(b2), np.array(b3)
    pc.plot(b1.real, b1.imag, color='#0F766E', lw=1.9, label='Root locus branches')
    pc.plot(b2.real, b2.imag, color='#0F766E', lw=1.9)
    pc.plot(b3.real, b3.imag, color='#0F766E', lw=1.9)

    # Asymptotes from centroid (-2, 0) at +/- 60 deg
    r_asym = np.linspace(0, 5.5, 50)
    pc.plot(-2 + r_asym * np.cos(np.pi / 3), r_asym * np.sin(np.pi / 3), color='#94A3B8', lw=1.0, ls='--', label='Asymptotes ±60°')
    pc.plot(-2 + r_asym * np.cos(np.pi / 3), -r_asym * np.sin(np.pi / 3), color='#94A3B8', lw=1.0, ls='--')

    # Poles
    poles = [0, -2, -4]
    pc.ax.scatter(poles, [0, 0, 0], marker='x', s=55, color='#A4452C', zorder=5, label='Open-loop poles')
    # Breakaway point (-0.845, 0)
    pc.ax.scatter([-0.845], [0], marker='o', s=32, color='#B4570F', zorder=5, label='Breakaway (−0.845)')
    # jw crossing (0, +/- sqrt(8))
    pc.ax.scatter([0, 0], [np.sqrt(8), -np.sqrt(8)], marker='s', s=28, color='#23508A', zorder=5, label='jω crossing (K=48)')

    pc.ax.set_xlim(-5.5, 2.0)
    pc.ax.set_ylim(-4.2, 4.2)
    return uniquify_svg_ids(pc.to_svg(aria_label='Root locus plot for G(s)H(s) = K/[s(s+2)(s+4)]', legend=True), 'ctrl_rl')


def make_bode_plot(theme='teal') -> str:
    pc = PlotCanvas(theme=theme, width_in=5.2, height_in=1.95, xlabel='ω (rad/s, log scale)', ylabel='|G(jω)| (dB)', zero_axes=False)
    w = np.logspace(-1, 2, 400)
    # G(s) = 10 / [s (1 + s) (1 + s/10)]
    mag_exact = 20 * np.log10(10.0 / (w * np.sqrt(1 + w ** 2) * np.sqrt(1 + (w / 10) ** 2)))
    mag_asym = np.zeros_like(w)
    for i, wi in enumerate(w):
        val = 20 * np.log10(10.0 / wi)
        if wi > 1:
            val -= 20 * np.log10(wi / 1.0)
        if wi > 10:
            val -= 20 * np.log10(wi / 10.0)
        mag_asym[i] = val

    pc.ax.semilogx(w, mag_exact, color='#0F766E', lw=1.9, label='Exact |G(jω)| dB')
    pc.ax.semilogx(w, mag_asym, color='#B4570F', lw=1.4, ls='--', label='Asymptotic (−20→−40→−60 dB/dec)')
    pc.ax.axhline(0, color='#334155', lw=0.8, ls=':')
    pc.ax.axvline(1, color='#94A3B8', lw=0.8, ls='-.')
    pc.ax.axvline(10, color='#94A3B8', lw=0.8, ls='-.')
    pc.ax.set_xlim(0.1, 100)
    pc.ax.set_ylim(-60, 45)
    pc.ax.set_xticks([0.1, 1, 10, 100])
    pc.ax.set_xticklabels(['0.1', '1', '10', '100'])
    pc.ax.minorticks_off()
    return uniquify_svg_ids(pc.to_svg(aria_label='Bode magnitude plot showing corner frequencies at 1 and 10 rad/s', legend=True), 'ctrl_bode')


def make_nyquist_plot(theme='teal') -> str:
    pc = PlotCanvas(theme=theme, width_in=4.6, height_in=2.0, xlabel='Re G(jω)H(jω)', ylabel='Im G(jω)H(jω)', zero_axes=True)
    w = np.logspace(-2, 2.5, 600)
    # G(s)H(s) = 10 / [(s+1)(s+2)(s+3)]
    jw = 1j * w
    G = 10.0 / ((jw + 1) * (jw + 2) * (jw + 3))
    pc.plot(G.real, G.imag, color='#0F766E', lw=1.9, label='ω: 0 → ∞')
    pc.plot(G.real, -G.imag, color='#0F766E', lw=1.3, ls='--', label='ω: −∞ → 0')
    pc.ax.scatter([-1], [0], marker='x', s=65, color='#A4452C', zorder=5, label='Critical point (−1, 0)')
    pc.ax.scatter([10/6], [0], marker='o', s=30, color='#23508A', zorder=5, label='DC gain (1.67, 0)')
    pc.ax.set_xlim(-1.4, 2.0)
    pc.ax.set_ylim(-1.4, 1.4)
    return uniquify_svg_ids(pc.to_svg(aria_label='Nyquist plot for G(s)H(s) = 10/[(s+1)(s+2)(s+3)]', legend=True), 'ctrl_nyq')


def make_compensator_flow(theme='teal') -> str:
    f = FlowSpec(theme=theme, rankdir='TB')
    f.node('Q', 'What needs\nimprovement?', highlight=True)
    f.node('LD', 'Phase Lead / PD\nZero closer to origin\n↑ PM, ↑ Bandwidth, ↓ ts')
    f.node('LG', 'Phase Lag / PI\nPole closer to origin\n↓ ess, ↑ DC gain')
    f.node('LL', 'Lead-Lag / PID\nImprove both transient\n& steady-state error')
    f.edge('Q', 'LD', 'transient / stability')
    f.edge('Q', 'LG', 'steady-state error')
    f.edge('Q', 'LL', 'both required')
    return uniquify_svg_ids(f.to_svg(aria_label='Compensator and PID controller selection flowchart'), 'ctrl_comp')


def make_state_space_flow(theme='teal') -> str:
    f = FlowSpec(theme=theme, rankdir='LR')
    f.node('DE', 'State Eqs.\nẋ = Ax + Bu\ny = Cx + Du', highlight=True)
    f.node('STM', 'STM Φ(t) = e^(At)\nL⁻¹[(sI − A)⁻¹]')
    f.node('TF', 'Transfer Fn.\nC(sI−A)⁻¹B + D')
    f.node('CO', 'Ctrl / Obs Tests\nQc=[B AB ...]\nQo=[C; CA; ...]')
    f.edge('DE', 'STM', 'zero-input')
    f.edge('STM', 'TF', 'Laplace')
    f.edge('DE', 'CO', 'full rank n')
    return uniquify_svg_ids(f.to_svg(aria_label='State-space modeling and analysis pipeline'), 'ctrl_ss')


def main():
    out_dir = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'sheets', 'gate_ec', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, 'ec-control-systems.mjs')

    figs = {
        'conceptMap': make_concept_map('teal'),
        'stepResponsePlot': make_step_response_plot('teal'),
        'sfgFlow': make_sfg_flow('teal'),
        'rootLocusPlot': make_root_locus_plot('teal'),
        'bodePlot': make_bode_plot('teal'),
        'nyquistPlot': make_nyquist_plot('teal'),
        'compensatorFlow': make_compensator_flow('teal'),
        'stateSpaceFlow': make_state_space_flow('teal'),
    }

    lines = ['// Auto-generated by tools/notes/gen_gate_ec_ctrl_figs.py — DO NOT EDIT\n']
    for name, svg in figs.items():
        lines.append(f'export const {name} = {svg!r}\n')

    with open(out_path, 'w', encoding='utf-8') as f:
        f.writelines(lines)
    print(f'Wrote {len(figs)} figures to {out_path}')


if __name__ == '__main__':
    main()
