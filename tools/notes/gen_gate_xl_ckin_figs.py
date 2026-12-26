#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL0 Chemistry Ch 06:
Chemical Kinetics.
Outputs: tools/notes/sheets/gate_xl/figs/chem-kinetics.mjs
"""
import io
import json
import os
import sys
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def _fig_to_svg(fig) -> str:
    buf = io.StringIO()
    fig.savefig(buf, format='svg', bbox_inches='tight', pad_inches=0.06, facecolor='white')
    plt.close(fig)
    svg = buf.getvalue()
    # Strip XML declaration and DOCTYPE if present
    start = svg.find('<svg')
    return svg[start:] if start != -1 else svg


def make_concept_map() -> str:
    f = FlowSpec(theme='emerald', rankdir='LR')
    f.node('RL', 'Rate Laws\nr = k[A]^m[B]^n\nOrder vs Molec.', highlight=True)
    f.node('INT', 'Integrated Laws\n0th · 1st · 2nd · nth\nHalf-life t₁/₂')
    f.node('CX', 'Complex Rxns\nParallel · Consec.\nReversible · SSA')
    f.node('ARR', 'T-Dependence\nArrhenius · Ea\nCollision · Eyring', highlight=True)
    f.node('CAT', 'Catalysis\nHomog. · Heterog.\nLangmuir · Enzyme')
    f.edge('RL', 'INT', 'integrate')
    f.edge('INT', 'CX', 'multi-step')
    f.edge('CX', 'ARR', 'k(T)')
    f.edge('ARR', 'CAT', 'lower Ea')
    return f.to_svg(aria_label='Chemical Kinetics concept map')


def make_order_plots() -> str:
    fig, axes = plt.subplots(1, 3, figsize=(6.8, 2.25), dpi=150)
    fig.subplots_adjust(wspace=0.34, left=0.07, right=0.98, top=0.80, bottom=0.21)
    t = np.linspace(0, 4.0, 100)
    primary = '#0F766E'
    accent = '#B45309'
    muted = '#64748B'

    # 0th order: [A] = [A]0 - kt
    ax = axes[0]
    A0, k0 = 1.0, 0.20
    ax.plot(t, A0 - k0 * t, color=primary, lw=2.0)
    ax.scatter([0], [A0], color=accent, s=22, zorder=5)
    ax.text(0.18, A0 - 0.04, '[A]₀', fontsize=7.2, color=accent, fontweight='bold')
    ax.text(1.75, 0.72, 'slope = −k', fontsize=7.0, color=primary, fontweight='bold')
    ax.set_title('0th Order: [A] vs t', fontsize=8.0, fontweight='bold', color='#1E293B', pad=6)
    ax.set_xlabel('Time (t)', fontsize=7.2)
    ax.set_ylabel('[A]', fontsize=7.2)
    ax.set_xlim(0, 4.2)
    ax.set_ylim(0, 1.15)
    ax.text(0.08, 0.08, 't₁/₂ = [A]₀/2k', fontsize=6.5, color='#334155',
            bbox=dict(boxstyle='round,pad=0.2', fc='#F0FDFA', ec='#99F6E4', lw=0.7))

    # 1st order: ln[A] = ln[A]0 - kt
    ax = axes[1]
    lnA0, k1 = 0.0, 0.55
    ax.plot(t, lnA0 - k1 * t, color=primary, lw=2.0)
    ax.scatter([0], [lnA0], color=accent, s=22, zorder=5)
    ax.text(0.18, -0.15, 'ln[A]₀', fontsize=7.2, color=accent, fontweight='bold')
    ax.text(1.65, -0.65, 'slope = −k', fontsize=7.0, color=primary, fontweight='bold')
    ax.set_title('1st Order: ln[A] vs t', fontsize=8.0, fontweight='bold', color='#1E293B', pad=6)
    ax.set_xlabel('Time (t)', fontsize=7.2)
    ax.set_ylabel('ln[A]', fontsize=7.2)
    ax.set_xlim(0, 4.2)
    ax.set_ylim(-2.5, 0.35)
    ax.text(0.08, -2.28, 't₁/₂ = ln 2 / k', fontsize=6.5, color='#334155',
            bbox=dict(boxstyle='round,pad=0.2', fc='#F0FDFA', ec='#99F6E4', lw=0.7))

    # 2nd order: 1/[A] = 1/[A]0 + kt
    ax = axes[2]
    invA0, k2 = 1.0, 0.85
    ax.plot(t, invA0 + k2 * t, color=primary, lw=2.0)
    ax.scatter([0], [invA0], color=accent, s=22, zorder=5)
    ax.text(0.20, 1.05, '1/[A]₀', fontsize=7.2, color=accent, fontweight='bold')
    ax.text(1.35, 3.25, 'slope = +k', fontsize=7.0, color=primary, fontweight='bold')
    ax.set_title('2nd Order: 1/[A] vs t', fontsize=8.0, fontweight='bold', color='#1E293B', pad=6)
    ax.set_xlabel('Time (t)', fontsize=7.2)
    ax.set_ylabel('1/[A]', fontsize=7.2)
    ax.set_xlim(0, 4.2)
    ax.set_ylim(0.5, 4.8)
    ax.text(1.55, 0.85, 't₁/₂ = 1/(k[A]₀)', fontsize=6.5, color='#334155',
            bbox=dict(boxstyle='round,pad=0.2', fc='#F0FDFA', ec='#99F6E4', lw=0.7))

    for ax in axes:
        ax.spines['top'].set_visible(False)
        ax.spines['right'].set_visible(False)
        ax.spines['left'].set_color(muted)
        ax.spines['bottom'].set_color(muted)
        ax.tick_params(labelsize=6.5, colors='#475569')
        ax.grid(True, ls=':', lw=0.5, color='#CBD5E1', alpha=0.8)

    return _fig_to_svg(fig)


def make_arrhenius_plot() -> str:
    fig, axes = plt.subplots(1, 2, figsize=(6.2, 2.3), dpi=150)
    fig.subplots_adjust(wspace=0.32, left=0.08, right=0.97, top=0.82, bottom=0.20)
    primary = '#0F766E'
    accent = '#B45309'
    muted = '#64748B'

    # Left: ln k vs 1/T
    ax = axes[0]
    invT = np.linspace(0.0, 3.6, 100)  # in 10^-3 K^-1
    ln_uncat = 8.0 - 2.4 * invT
    ln_cat = 8.0 - 1.35 * invT
    ax.plot(invT, ln_uncat, color=accent, lw=2.0, label='Uncatalyzed')
    ax.plot(invT, ln_cat, color=primary, lw=2.0, ls='--', label='Catalyzed')
    ax.scatter([0], [8.0], color='#1E293B', s=20, zorder=5)
    ax.text(0.14, 8.15, 'ln A', fontsize=7.0, fontweight='bold', color='#1E293B')
    ax.text(1.05, 1.85, 'slope = −Ea/R', fontsize=6.8, color=accent, fontweight='bold')
    ax.text(1.75, 6.25, "slope = −Ea'/R", fontsize=6.8, color=primary, fontweight='bold')
    ax.set_title('Arrhenius Plot: ln k vs 1/T', fontsize=8.0, fontweight='bold', color='#1E293B', pad=6)
    ax.set_xlabel('1/T (×10⁻³ K⁻¹)', fontsize=7.2)
    ax.set_ylabel('ln k', fontsize=7.2)
    ax.set_xlim(0, 3.8)
    ax.set_ylim(-1.0, 9.2)
    ax.legend(fontsize=6.5, frameon=False, loc='lower left')

    # Right: Energy barrier diagram
    ax = axes[1]
    x = np.linspace(0, 10, 300)
    base = 2.0 - 1.2 * (1 / (1 + np.exp(-2.2 * (x - 5.0))))
    uncat = base + 3.8 * np.exp(-((x - 5.0) ** 2) / 2.2)
    cat = base + 2.0 * np.exp(-((x - 5.0) ** 2) / 2.2)
    ax.plot(x, uncat, color=accent, lw=2.0, label='Uncatalyzed')
    ax.plot(x, cat, color=primary, lw=2.0, ls='--', label='Catalyzed')
    ax.hlines(2.0, 0.2, 3.0, colors='#94A3B8', linestyles=':', lw=1.0)
    ax.hlines(0.8, 7.0, 9.8, colors='#94A3B8', linestyles=':', lw=1.0)
    # Arrows for Ea and Ea'
    ax.annotate('', xy=(4.55, 5.2), xytext=(4.55, 2.0),
                arrowprops=dict(arrowstyle='<->', color=accent, lw=1.1))
    ax.text(3.05, 3.85, 'Ea', fontsize=7.2, color=accent, fontweight='bold')
    ax.annotate('', xy=(5.45, 3.35), xytext=(5.45, 2.0),
                arrowprops=dict(arrowstyle='<->', color=primary, lw=1.1))
    ax.text(5.65, 2.65, "Ea'", fontsize=7.2, color=primary, fontweight='bold')
    # ΔH arrow
    ax.annotate('', xy=(8.6, 0.8), xytext=(8.6, 2.0),
                arrowprops=dict(arrowstyle='<->', color='#475569', lw=1.0))
    ax.text(8.8, 1.32, 'ΔH', fontsize=6.8, color='#475569', fontweight='bold')
    ax.text(0.4, 2.2, 'Reactants', fontsize=6.5, color='#334155')
    ax.text(7.2, 0.38, 'Products', fontsize=6.5, color='#334155')
    ax.set_title('Reaction Coordinate & Barrier', fontsize=8.0, fontweight='bold', color='#1E293B', pad=6)
    ax.set_xlabel('Reaction Coordinate', fontsize=7.2)
    ax.set_ylabel('Potential Energy', fontsize=7.2)
    ax.set_xlim(0, 10)
    ax.set_ylim(0, 6.0)
    ax.set_xticks([])
    ax.set_yticks([])

    for ax in axes:
        ax.spines['top'].set_visible(False)
        ax.spines['right'].set_visible(False)
        ax.spines['left'].set_color(muted)
        ax.spines['bottom'].set_color(muted)
        ax.tick_params(labelsize=6.5, colors='#475569')
    axes[0].grid(True, ls=':', lw=0.5, color='#CBD5E1', alpha=0.8)

    return _fig_to_svg(fig)


def make_consecutive_plot() -> str:
    pc = PlotCanvas(theme='emerald', width_in=3.8, height_in=2.25, xlabel='Time (t)', ylabel='Conc. / [A]₀')
    k1, k2 = 1.0, 0.4
    t = np.linspace(0, 8.0, 300)
    A = np.exp(-k1 * t)
    B = (k1 / (k2 - k1)) * (np.exp(-k1 * t) - np.exp(-k2 * t))
    C = 1.0 - A - B
    tmax = np.log(k1 / k2) / (k1 - k2)
    Bmax = (k1 / (k2 - k1)) * (np.exp(-k1 * tmax) - np.exp(-k2 * tmax))

    ax = pc.ax
    ax.plot(t, A, color='#0F766E', lw=2.0, label='[A] reactant')
    ax.plot(t, B, color='#B45309', lw=2.0, label='[B] intermediate')
    ax.plot(t, C, color='#334155', lw=2.0, ls='--', label='[C] product')
    ax.scatter([tmax], [Bmax], color='#B45309', s=24, zorder=5)
    ax.vlines(tmax, 0, Bmax, color='#B45309', ls=':', lw=1.0)
    ax.text(tmax + 0.25, Bmax + 0.11, f'Peak t = {tmax:.2f}', fontsize=6.6, color='#B45309', fontweight='bold')
    ax.set_xlim(0, 8.2)
    ax.set_ylim(0, 1.08)
    ax.legend(fontsize=6.5, frameon=False, loc='center right')
    ax.set_title('Consecutive 1st-Order Kinetics', fontsize=8.0, fontweight='bold', color='#1E293B', pad=6)
    return pc.to_svg(aria_label='Consecutive first-order reaction concentration curves')


def make_langmuir_isotherm() -> str:
    pc = PlotCanvas(theme='emerald', width_in=3.8, height_in=2.25, xlabel='Pressure (P)', ylabel='Surface coverage (θ)')
    P = np.linspace(0, 10.0, 250)
    theta_hi = (1.5 * P) / (1.0 + 1.5 * P)
    theta_lo = (0.3 * P) / (1.0 + 0.3 * P)

    ax = pc.ax
    ax.plot(P, theta_hi, color='#0F766E', lw=2.0, label='High K (strong ads.)')
    ax.plot(P, theta_lo, color='#B45309', lw=2.0, ls='--', label='Low K (weak ads.)')
    ax.axhline(1.0, color='#64748B', ls=':', lw=1.0)
    ax.text(6.6, 1.04, 'θ = 1 (saturation)', fontsize=6.4, color='#475569')
    ax.text(0.85, 0.50, 'Low P: 1st order', fontsize=6.4, color='#0F766E', fontweight='bold')
    ax.text(5.2, 0.72, 'High P: 0th order', fontsize=6.4, color='#0F766E', fontweight='bold')
    ax.set_xlim(0, 10.2)
    ax.set_ylim(0, 1.15)
    ax.legend(fontsize=6.5, frameon=False, loc='lower right')
    ax.set_title('Langmuir Isotherm: θ = KP / (1 + KP)', fontsize=8.0, fontweight='bold', color='#1E293B', pad=6)
    return pc.to_svg(aria_label='Langmuir adsorption isotherm curve')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    order_plots = make_order_plots()
    arrhenius_plot = make_arrhenius_plot()
    consecutive_plot = make_consecutive_plot()
    langmuir_isotherm = make_langmuir_isotherm()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'chem-kinetics.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_ckin_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const orderPlots = fig({js_str(order_plots)}, String.raw`Linearized integrated rate plots for 0th ($[A]$ vs $t$), 1st ($\\ln[A]$ vs $t$), and 2nd ($1/[A]$ vs $t$) order reactions with their half-life expressions.`)\n")
        f.write(f"export const arrheniusPlot = fig({js_str(arrhenius_plot)}, String.raw`Arrhenius plot ($\\ln k$ vs $1/T$, slope $-E_a/R$) and reaction coordinate diagram showing a catalyst lowering $E_a$ without changing $\\Delta H$.`)\n")
        f.write(f"export const consecutivePlot = fig({js_str(consecutive_plot)}, String.raw`Consecutive first-order kinetics $A\\xrightarrow{{k_1}}B\\xrightarrow{{k_2}}C$ ($k_1=1.0$, $k_2=0.4$): $[B]$ peaks at $t_{{\\max}}=\\frac{{\\ln(k_1/k_2)}}{{k_1-k_2}}$.`)\n")
        f.write(f"export const langmuirIsotherm = fig({js_str(langmuir_isotherm)}, String.raw`Langmuir adsorption isotherm $\\theta = \\frac{{KP}}{{1+KP}}$: linear (1st order) at low $P$, saturates to $\\theta\\to 1$ (0th order) at high $P$.`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
