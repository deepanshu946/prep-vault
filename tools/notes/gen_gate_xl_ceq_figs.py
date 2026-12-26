#!/opt/anaconda3/bin/python3
"""
Generate deterministic vector figures for GATE XL0 Chemistry Ch 04:
Equilibria & Solutions (theme: 'emerald').
Outputs: tools/notes/sheets/gate_xl/figs/chem-equilibrium.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='emerald', rankdir='LR')
    f.node('C', 'Concentration (M, m, X)', highlight=True)
    f.node('E', 'Chem. Equilibrium (Kp, Kc)')
    f.node('A', 'Acids, Bases & Buffers', highlight=True)
    f.node('S', 'Solubility (Ksp)')
    f.node('P', 'Colligative (ΔTb, ΔTf, π)')
    f.edge('C', 'E', 'activity')
    f.edge('E', 'A', 'Ka · Kw')
    f.edge('A', 'S', 'pH · Ksp')
    f.edge('C', 'P', 'm · X')
    return f.to_svg(aria_label='Concept map for Equilibria and Solutions')


def make_titration_curves() -> str:
    pc = PlotCanvas(theme='emerald', width_in=4.6, height_in=2.7,
                    xlabel='Volume of 0.10 M NaOH added (mL)', ylabel='pH')
    ax = pc.ax
    va = 25.0  # mL of 0.10 M acid
    ca = 0.10
    cb = 0.10
    pka = 4.76
    kw = 1e-14

    v = np.linspace(0.0, 50.0, 500)

    # Strong acid (HCl) vs strong base (NaOH)
    ph_sa = np.zeros_like(v)
    for i, vb in enumerate(v):
        if vb < va:
            h = (ca * va - cb * vb) / (va + vb)
            ph_sa[i] = -np.log10(max(h, 1e-14))
        elif abs(vb - va) < 1e-6:
            ph_sa[i] = 7.0
        else:
            oh = (cb * vb - ca * va) / (va + vb)
            ph_sa[i] = 14.0 + np.log10(max(oh, 1e-14))

    # Weak acid (CH3COOH, pKa = 4.76) vs strong base (NaOH)
    ka = 10 ** (-pka)
    ph_wa = np.zeros_like(v)
    for i, vb in enumerate(v):
        vt = va + vb
        if vb == 0.0:
            h = (-ka + np.sqrt(ka * ka + 4 * ka * ca)) / 2
            ph_wa[i] = -np.log10(h)
        elif vb < va:
            # Henderson-Hasselbalch (accurate in main region)
            na = (ca * va - cb * vb) / vt
            nb = (cb * vb) / vt
            ph_wa[i] = pka + np.log10(nb / na)
        elif abs(vb - va) < 1e-6:
            cs = (ca * va) / vt
            kb = kw / ka
            oh = np.sqrt(kb * cs)
            ph_wa[i] = 14.0 + np.log10(oh)
        else:
            oh = (cb * vb - ca * va) / vt
            ph_wa[i] = 14.0 + np.log10(max(oh, 1e-14))

    # Buffer region shading around half-equivalence
    ax.axvspan(5.0, 20.0, color='#0D7A5F', alpha=0.09, label='Buffer region')

    ax.plot(v, ph_sa, color='#2B4C7E', lw=2.0, ls='--', label='Strong acid–strong base')
    ax.plot(v, ph_wa, color='#0D7A5F', lw=2.2, label='Weak acid (pKa 4.76)–strong base')

    # Key points
    ax.axvline(25.0, color='#888888', ls=':', lw=1.0)
    ax.scatter([12.5], [pka], color='#0D7A5F', s=28, zorder=6)
    ax.annotate('pH = pKa = 4.76', xy=(12.5, pka), xytext=(4.0, 8.2),
                fontsize=6.5, fontweight='bold', color='#064E3B',
                arrowprops=dict(arrowstyle='->', color='#0D7A5F', lw=0.9))

    ax.scatter([25.0], [7.0], color='#2B4C7E', s=28, zorder=6)
    ax.annotate('SA Eq. pH = 7.0', xy=(25.0, 7.0), xytext=(28.0, 5.2),
                fontsize=6.3, color='#2B4C7E', fontweight='bold',
                arrowprops=dict(arrowstyle='->', color='#2B4C7E', lw=0.8))

    ax.scatter([25.0], [8.73], color='#B45309', s=28, zorder=6)
    ax.annotate('WA Eq. pH ≈ 8.7', xy=(25.0, 8.73), xytext=(28.0, 9.8),
                fontsize=6.3, color='#B45309', fontweight='bold',
                arrowprops=dict(arrowstyle='->', color='#B45309', lw=0.8))

    ax.text(12.5, 1.8, 'Buffer region', fontsize=6.4, color='#064E3B',
            ha='center', fontweight='bold')

    ax.set_xlim(0, 50)
    ax.set_ylim(0.5, 13.8)
    ax.set_xticks([0, 12.5, 25, 37.5, 50])
    ax.set_yticks([1, 4, 7, 10, 13])
    ax.legend(loc='lower right', fontsize=6.1, frameon=True, framealpha=0.9)
    return pc.to_svg(aria_label='Acid-base titration curves: strong acid vs weak acid with strong base')


def make_bjerrum_speciation() -> str:
    pc = PlotCanvas(theme='emerald', width_in=4.5, height_in=2.55,
                    xlabel='pH', ylabel='Fractional abundance (α)')
    ax = pc.ax
    pka1, pka2 = 2.15, 7.20
    ka1 = 10 ** (-pka1)
    ka2 = 10 ** (-pka2)

    ph = np.linspace(0, 12, 400)
    h = 10 ** (-ph)
    denom = h * h + ka1 * h + ka1 * ka2
    a0 = (h * h) / denom
    a1 = (ka1 * h) / denom
    a2 = (ka1 * ka2) / denom

    ax.plot(ph, a0, color='#B45309', lw=2.0, label='α₀ (H₂A)')
    ax.plot(ph, a1, color='#0D7A5F', lw=2.2, label='α₁ (HA⁻)')
    ax.plot(ph, a2, color='#2B4C7E', lw=2.0, label='α₂ (A²⁻)')

    ax.axvline(pka1, color='#666666', ls=':', lw=0.9)
    ax.axvline(pka2, color='#666666', ls=':', lw=0.9)
    ax.scatter([pka1, pka2], [0.5, 0.5], color='#111111', s=20, zorder=6)

    ax.text(pka1 + 0.15, 0.90, f'pKa₁={pka1}', fontsize=6.4, color='#333333', fontweight='bold')
    ax.text(pka2 + 0.15, 0.90, f'pKa₂={pka2}', fontsize=6.4, color='#333333', fontweight='bold')
    ax.text(0.85, 0.62, 'H₂A', fontsize=6.6, color='#B45309', ha='center', fontweight='bold')
    ax.text(4.65, 0.85, 'HA⁻ dominates', fontsize=6.2, color='#064E3B', ha='center', fontweight='bold')
    ax.text(10.0, 0.68, 'A²⁻', fontsize=6.6, color='#2B4C7E', ha='center', fontweight='bold')

    ax.set_xlim(0, 12)
    ax.set_ylim(-0.04, 1.08)
    ax.set_xticks([0, 2, 4, 6, 8, 10, 12])
    ax.set_yticks([0.0, 0.25, 0.5, 0.75, 1.0])
    ax.legend(loc='center right', fontsize=6.3, frameon=True, framealpha=0.92,
              bbox_to_anchor=(0.99, 0.30))
    return pc.to_svg(aria_label='Bjerrum speciation plot for a diprotic acid H2A')


def make_phase_colligative() -> str:
    pc = PlotCanvas(theme='emerald', width_in=4.5, height_in=2.55,
                    xlabel='Temperature T', ylabel='Vapor pressure P')
    ax = pc.ax

    # Pure solvent curves (schematic)
    t_sub = np.linspace(0.5, 2.2, 80)
    p_sub = 0.08 + 0.16 * ((t_sub - 0.5) / 1.7) ** 2.2

    t_liq = np.linspace(2.2, 6.2, 120)
    p_liq = 0.24 + 0.86 * ((t_liq - 2.2) / 4.0) ** 1.65

    # Solid-liquid equilibrium line (steep, pure solvent)
    t_sl = np.array([2.2, 2.02])
    p_sl = np.array([0.24, 1.25])

    # Solution vapor pressure curve (lowered by ΔP)
    t_sol = np.linspace(1.65, 6.8, 120)
    p_sol = 0.14 + 0.86 * ((t_sol - 1.65) / 4.4) ** 1.72
    mask = p_sol <= 1.15
    t_sol, p_sol = t_sol[mask], p_sol[mask]

    # Solution triple point approx intersection with sublimation curve
    tf_pure = 2.2
    tf_sol = 1.65
    tb_pure = 5.95
    tb_sol = 6.55

    # Horizontal 1 atm reference line
    p_atm = 1.0
    ax.axhline(p_atm, color='#666666', ls=':', lw=1.0)
    ax.text(0.55, 1.03, '1 atm', fontsize=6.4, color='#444444', fontweight='bold')

    ax.plot(t_sub, p_sub, color='#2B4C7E', lw=2.0)
    ax.plot(t_liq, p_liq, color='#2B4C7E', lw=2.1, label='Pure solvent')
    ax.plot(t_sl, p_sl, color='#2B4C7E', lw=2.0)

    ax.plot(t_sol, p_sol, color='#0D7A5F', lw=2.1, ls='--', label='Solution (non-volatile solute)')
    ax.plot([tf_sol, tf_sol - 0.16], [0.15, 1.25], color='#0D7A5F', lw=1.8, ls='--')

    # Phase region labels
    ax.text(1.05, 0.72, 'Solid', fontsize=6.8, color='#334155', fontweight='bold')
    ax.text(3.7, 0.88, 'Liquid', fontsize=6.8, color='#334155', fontweight='bold')
    ax.text(5.2, 0.28, 'Vapor', fontsize=6.8, color='#334155', fontweight='bold')

    # ΔTf and ΔTb double arrows
    ax.annotate('', xy=(tf_sol, 1.0), xytext=(tf_pure, 1.0),
                arrowprops=dict(arrowstyle='<->', color='#B45309', lw=1.3))
    ax.text((tf_sol + tf_pure) / 2, 1.06, 'ΔTf', fontsize=6.7, color='#B45309',
            ha='center', fontweight='bold')

    ax.annotate('', xy=(tb_pure, 1.0), xytext=(tb_sol, 1.0),
                arrowprops=dict(arrowstyle='<->', color='#B45309', lw=1.3))
    ax.text((tb_pure + tb_sol) / 2, 1.06, 'ΔTb', fontsize=6.7, color='#B45309',
            ha='center', fontweight='bold')

    # Tick annotations on x-axis
    ax.axvline(tb_pure, color='#2B4C7E', ls=':', lw=0.7, alpha=0.6)
    ax.axvline(tb_sol, color='#0D7A5F', ls=':', lw=0.7, alpha=0.6)
    ax.set_xticks([tf_sol, tf_pure, tb_pure, tb_sol])
    ax.set_xticklabels(["Tf'", 'Tf', 'Tb', "Tb'"], fontsize=6.8)
    ax.set_yticks([])
    ax.set_xlim(0.4, 7.1)
    ax.set_ylim(0.0, 1.32)
    ax.legend(loc='lower right', fontsize=6.2, frameon=True, framealpha=0.92)
    return pc.to_svg(aria_label='P-T phase diagram showing boiling point elevation and freezing point depression')


def make_vant_hoff_plot() -> str:
    pc = PlotCanvas(theme='emerald', width_in=4.4, height_in=2.45,
                    xlabel='1 / T  (× 10⁻³ K⁻¹)', ylabel='ln K')
    ax = pc.ax
    inv_t = np.linspace(2.6, 3.6, 100)  # 1000/T

    # Endothermic: ΔH° > 0 -> negative slope = -ΔH°/R
    ln_k_endo = 9.5 - 3.0 * inv_t
    # Exothermic: ΔH° < 0 -> positive slope = -ΔH°/R
    ln_k_exo = -8.5 + 2.8 * inv_t

    ax.plot(inv_t, ln_k_endo, color='#B45309', lw=2.2, label='Endothermic (ΔH° > 0)')
    ax.plot(inv_t, ln_k_exo, color='#0D7A5F', lw=2.2, label='Exothermic (ΔH° < 0)')

    ax.text(2.68, 1.55, 'Endo: slope = −ΔH°/R < 0', fontsize=6.2, color='#B45309',
            fontweight='bold')
    ax.text(2.68, -1.55, 'Exo: slope = −ΔH°/R > 0', fontsize=6.2, color='#064E3B',
            fontweight='bold')

    ax.set_xlim(2.55, 3.65)
    ax.set_ylim(-2.2, 2.4)
    ax.set_xticks([2.6, 2.8, 3.0, 3.2, 3.4, 3.6])
    ax.set_yticks([-2, -1, 0, 1, 2])
    ax.legend(loc='upper right', fontsize=6.2, frameon=True, framealpha=0.92)
    return pc.to_svg(aria_label='van t Hoff plot of ln K versus 1/T')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    titration_curves = make_titration_curves()
    bjerrum_speciation = make_bjerrum_speciation()
    phase_colligative = make_phase_colligative()
    vant_hoff_plot = make_vant_hoff_plot()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'chem-equilibrium.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_ceq_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const titrationCurves = fig({js_str(titration_curves)}, String.raw`Titration curves (0.10 M acid vs 0.10 M NaOH): strong acid jumps through pH 7.0; weak acid shows a buffer region centered at half-equivalence ($\\text{{pH}}=\\text{{p}}K_a=4.76$) and basic equivalence pH $\\approx 8.7$.`)\n")
        f.write(f"export const bjerrumSpeciation = fig({js_str(bjerrum_speciation)}, String.raw`Fractional species diagram ($\\alpha_0,\\alpha_1,\\alpha_2$) for a diprotic acid $\\text{{H}}_2\\text{{A}}$ ($\\text{{p}}K_{{a1}}=2.15$, $\\text{{p}}K_{{a2}}=7.20$): crossovers occur exactly at $\\text{{pH}}=\\text{{p}}K_{{a1}}$ and $\\text{{pH}}=\\text{{p}}K_{{a2}}$.`)\n")
        f.write(f"export const phaseColligative = fig({js_str(phase_colligative)}, String.raw`Phase diagram shift for a non-volatile solute: vapor-pressure lowering depresses freezing point ($\\Delta T_f = T_f - T_f'$) and elevates boiling point ($\\Delta T_b = T_b' - T_b$) at 1 atm.`)\n")
        f.write(f"export const vantHoffPlot = fig({js_str(vant_hoff_plot)}, String.raw`van ’t Hoff plot ($\\ln K$ vs $1/T$): slope $= -\\Delta H^\\circ/R$. Increasing $T$ increases $K$ for endothermic reactions ($\\Delta H^\\circ > 0$) and decreases $K$ for exothermic reactions ($\\Delta H^\\circ < 0$).`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
