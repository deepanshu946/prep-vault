#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Food Technology Ch 01:
Food Technology (XL5 · bio/food-technology, theme 'saffron').
Outputs: tools/notes/sheets/gate_xl/figs/bio-food-technology.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='saffron', rankdir='LR')
    f.node('FC', 'Food Chemistry\n30 PYQs · 29%\naw · Carbs · Lipids · Proteins', highlight=True)
    f.node('FM', 'Food Microbiology\n12 PYQs · 11%\nPathogens · Ferment · HACCP')
    f.node('FP', 'Food Products\n19 PYQs · 18%\nDairy · Cereals · F&V · Additives')
    f.node('FE', 'Food Engineering\n44 PYQs · 42%\nHeat · Thermal · Drying · Rheology', highlight=True)
    f.edge('FC', 'FM', 'aw, pH & nutrients')
    f.edge('FM', 'FP', 'safety & preservation')
    f.edge('FC', 'FP', 'texture, color & flavor')
    f.edge('FP', 'FE', 'unit operations')
    f.edge('FM', 'FE', 'D, Z, F₀ sterilization')
    return f.to_svg(aria_label='GATE XL Food Technology concept map linking all four syllabus pillars')


def make_water_activity_isotherm() -> str:
    pc = PlotCanvas(theme='saffron', width_in=4.7, height_in=2.45, xlabel='Water Activity (aw)', ylabel='Rel. Rate / Moisture')
    ax = pc.ax
    aw = np.linspace(0.0, 0.99, 400)

    # Moisture sorption isotherm (Type II BET/GAB-like sigmoid)
    m_sorp = 0.12 + 0.35 * (aw / (1.0 - 0.72 * aw)) * 0.48
    m_sorp = np.clip(m_sorp, 0, 0.95)

    # Lipid oxidation (minimum near aw 0.2-0.35, high at very low aw and rises again >0.55)
    ox = 0.14 + 0.58 * np.exp(-((aw - 0.02) / 0.14) ** 2) + 0.55 * np.clip((aw - 0.45) / 0.55, 0, 1) ** 1.7

    # Maillard non-enzymatic browning (peaks around aw 0.6-0.75)
    maillard = 0.78 * np.exp(-((aw - 0.68) / 0.20) ** 2) * (aw > 0.20)

    # Microbial growth curves (molds >0.70, yeasts >0.80, bacteria >0.88)
    molds = 0.85 / (1.0 + np.exp(-26 * (aw - 0.76))) * (aw >= 0.62)
    yeasts = 0.88 / (1.0 + np.exp(-32 * (aw - 0.84))) * (aw >= 0.74)
    bacteria = 0.95 / (1.0 + np.exp(-38 * (aw - 0.92))) * (aw >= 0.84)

    # Background stability zones
    ax.axvspan(0.0, 0.25, color='#FEF3C7', alpha=0.55, zorder=0)
    ax.axvspan(0.25, 0.60, color='#ECFDF5', alpha=0.65, zorder=0)
    ax.axvspan(0.60, 0.80, color='#FFF7ED', alpha=0.65, zorder=0)
    ax.axvspan(0.80, 1.00, color='#FEF2F2', alpha=0.65, zorder=0)

    ax.plot(aw, m_sorp, color='#374151', lw=1.8, ls='--', label='Sorption isotherm')
    ax.plot(aw, ox, color='#B91C1C', lw=1.8, label='Lipid oxidation')
    ax.plot(aw, maillard, color='#B45309', lw=1.8, label='Maillard browning')
    ax.plot(aw, molds, color='#0F766E', lw=1.5, label='Molds (>0.70)')
    ax.plot(aw, yeasts, color='#6D28D9', lw=1.5, label='Yeasts (>0.80)')
    ax.plot(aw, bacteria, color='#1D4ED8', lw=1.8, label='Bacteria (>0.88)')

    # Zone labels (single-line, well-spaced to avoid SVG text overlap)
    ax.text(0.125, 0.99, 'Bound', fontsize=6.1, ha='center', va='top', color='#92400E', fontweight='bold')
    ax.text(0.425, 0.99, 'BET Mono.', fontsize=6.1, ha='center', va='top', color='#065F46', fontweight='bold')
    ax.text(0.70, 0.99, 'Capillary', fontsize=6.1, ha='center', va='top', color='#9A3412', fontweight='bold')
    ax.text(0.90, 0.99, 'Free', fontsize=6.1, ha='center', va='top', color='#991B1B', fontweight='bold')

    ax.axvline(0.25, color='#9CA3AF', ls=':', lw=0.8)
    ax.axvline(0.60, color='#9CA3AF', ls=':', lw=0.8)
    ax.axvline(0.80, color='#9CA3AF', ls=':', lw=0.8)

    ax.set_xlim(0.0, 1.0)
    ax.set_ylim(0.0, 1.05)
    ax.set_xticks([0.0, 0.2, 0.4, 0.6, 0.8, 1.0])
    ax.set_yticks([0.2, 0.4, 0.6, 0.8, 1.0])
    ax.tick_params(labelsize=6.8)
    ax.legend(loc='upper center', bbox_to_anchor=(0.48, -0.21), ncol=3, fontsize=6.4, frameon=False)
    pc.fig.subplots_adjust(left=0.14, right=0.97, top=0.94, bottom=0.28)
    return pc.to_svg(aria_label='Moisture sorption isotherm and chemical/microbial deterioration rates versus water activity')


def make_maillard_caramel() -> str:
    f = FlowSpec(theme='saffron', rankdir='LR')
    f.node('A', 'Reducing Sugar\n+ Free Amino Group\n(pH 6–9, low–mid aw)', highlight=True)
    f.node('B', 'Schiff Base\n(Imine intermediate)\n−H₂O (reversible)')
    f.node('C', 'Amadori Product\n(1-amino-1-deoxy-\n2-ketose, colorless)')
    f.node('D', 'Enolization &\nStrecker Degradation\n(HMF, furfural, CO₂)')
    f.node('E', 'Melanoidins\nBrown N-polymers\n+ Roasted Aroma', highlight=True)
    f.edge('A', 'B', 'condensation')
    f.edge('B', 'C', 'rearrangement')
    f.edge('C', 'D', 'α-dicarbonyls')
    f.edge('D', 'E', 'aldol + amine')
    return f.to_svg(aria_label='Maillard non-enzymatic browning pathway from reducing sugar and amino acid to melanoidins')


def make_thermal_death_curve() -> str:
    pc = PlotCanvas(theme='saffron', width_in=4.7, height_in=2.35, xlabel='', ylabel='')
    fig_mpl = pc.fig
    fig_mpl.clear()
    ax1, ax2 = fig_mpl.subplots(1, 2)
    fig_mpl.subplots_adjust(wspace=0.38, bottom=0.22, top=0.86, left=0.14, right=0.97)

    # Panel A: Survivor curve (D-value) for C. botulinum at 121.1 C
    D = 0.21  # min at 121.1 C
    t = np.linspace(0, 2.55, 200)
    logN = 6.0 - t / D
    ax1.plot(t, logN, color='#B45309', lw=2.0)
    ax1.axhline(0, color='#374151', ls='--', lw=0.8)
    ax1.plot([0.42, 0.63, 0.63], [4, 4, 3], color='#0F766E', lw=1.3, ls=':')
    ax1.text(0.525, 4.45, 'D = 0.21', fontsize=6.0, ha='center', color='#0F766E', fontweight='bold')
    ax1.text(0.70, 3.35, '−1 log (90%)', fontsize=5.6, color='#0F766E', va='center')
    ax1.scatter([0, 2.52], [6, -6], color='#B91C1C', s=18, zorder=5)
    ax1.annotate('12D: F₀ = 2.52 min', xy=(2.52, -6), xytext=(0.45, -5.6),
                 fontsize=5.8, fontweight='bold', color='#B91C1C',
                 arrowprops=dict(arrowstyle='->', color='#B91C1C', lw=0.9))
    ax1.set_title('A. Survivor Curve (121.1 °C)', fontsize=7.5, fontweight='bold', color='#78350F', pad=5)
    ax1.set_xlabel('Time t (min) at const. T', fontsize=6.7)
    ax1.set_ylabel('log₁₀(N)', fontsize=6.7, labelpad=6)
    ax1.set_xlim(-0.08, 2.75)
    ax1.set_ylim(-6.8, 6.8)
    ax1.grid(True, alpha=0.25, lw=0.6)
    ax1.tick_params(labelsize=6.1)

    # Panel B: TDT curve (Z-value)
    Z = 10.0  # C for C. botulinum
    T = np.linspace(105, 132, 200)
    logD = np.log10(0.21) - (T - 121.1) / Z
    ax2.plot(T, logD, color='#1D4ED8', lw=2.0)
    ax2.plot([111.1, 121.1, 121.1], [np.log10(2.1), np.log10(2.1), np.log10(0.21)], color='#B45309', lw=1.3, ls=':')
    ax2.text(116.1, np.log10(2.1) + 0.16, 'Z = 10 °C', fontsize=6.0, ha='center', color='#B45309', fontweight='bold')
    ax2.text(121.9, -0.10, '÷10 in D', fontsize=5.6, color='#B45309', va='center')
    ax2.scatter([121.1], [np.log10(0.21)], color='#B91C1C', s=20, zorder=5)
    ax2.text(119.5, np.log10(0.21) - 0.36, '121.1°C: D = 0.21 min', fontsize=5.6, color='#B91C1C', ha='right')
    ax2.set_title('B. TDT Curve (Z-value)', fontsize=7.5, fontweight='bold', color='#78350F', pad=5)
    ax2.set_xlabel('Temperature T (°C)', fontsize=6.7)
    ax2.set_ylabel('log₁₀(D in min)', fontsize=6.7, labelpad=4)
    ax2.set_xlim(105, 132)
    ax2.set_ylim(-1.9, 1.1)
    ax2.grid(True, alpha=0.25, lw=0.6)
    ax2.tick_params(labelsize=6.1)

    return pc.to_svg(aria_label='Thermal death curves: D-value survivor curve showing 12D cook and Z-value TDT curve')


def make_haccp_flow() -> str:
    f = FlowSpec(theme='saffron', rankdir='LR')
    f.node('P1', '1. Hazard Analysis\nBio · Chem · Phys')
    f.node('P2', '2. Identify CCPs\nDecision Tree\n(Q1→Q2→Q3→Q4)', highlight=True)
    f.node('P3', '3. Critical Limits\ne.g. 72°C / 15 s\npH ≤ 4.6, aw ≤ 0.85')
    f.node('P4', '4. Monitoring\nContinuous / Batch\nTemp · Time · pH')
    f.node('P5', '5. Corrective Action\nIsolate · Rework\nor Dispose')
    f.node('P6', '6. Verification\nAudits · Calibration\nMicrobial Testing')
    f.node('P7', '7. Record Keeping\nLogs · SOPs · Trace\n(FSSAI / ISO 22000)', highlight=True)
    f.edge('P1', 'P2', '')
    f.edge('P2', 'P3', '')
    f.edge('P3', 'P4', '')
    f.edge('P4', 'P5', 'if deviated')
    f.edge('P5', 'P6', '')
    f.edge('P6', 'P7', '')
    return f.to_svg(aria_label='Seven HACCP principles flowchart from hazard analysis to record keeping')


def make_milk_processing_flow() -> str:
    f = FlowSpec(theme='saffron', rankdir='LR')
    f.node('R', 'Reception & Chilling\n≤ 4°C · Platform\nTests (MBR, Alcohol)')
    f.node('CL', 'Clarification\nCentrifugal\nRemove Dirt/Somatic')
    f.node('ST', 'Standardization\nPearson Square\nAdjust Fat / SNF')
    f.node('H', 'Homogenization\n15–20 MPa, 55–65°C\nGlobules < 1 µm')
    f.node('P', 'HTST / UHT\nHTST: 72°C / 15 s\nUHT: 135–150°C / 2–4 s', highlight=True)
    f.node('PK', 'Cooling & Packaging\n≤ 4°C (HTST) /\nAseptic (UHT)')
    f.edge('R', 'CL', 'filter')
    f.edge('CL', 'ST', 'cream/skim')
    f.edge('ST', 'H', 'no creaming')
    f.edge('H', 'P', 'Coxiella kill')
    f.edge('P', 'PK', 'shelf life')
    return f.to_svg(aria_label='Commercial fluid milk processing line from reception to aseptic packaging')


def make_rheology_curves() -> str:
    pc = PlotCanvas(theme='saffron', width_in=3.8, height_in=2.35, xlabel='Shear Rate γ̇ (s⁻¹)', ylabel='Shear Stress τ (Pa)')
    ax = pc.ax
    g = np.linspace(0, 10, 250)

    # Curves
    tau_newt = 0.75 * g
    tau_pseudo = 1.9 * (g ** 0.55)
    tau_dilat = 0.16 * (g ** 1.65)
    tau_bing = 2.1 + 0.68 * g
    tau_hb = 2.1 + 1.35 * (g ** 0.58)

    ax.plot(g, tau_newt, color='#374151', lw=1.9, label='Newtonian (n=1): water, milk, honey')
    ax.plot(g, tau_pseudo, color='#B45309', lw=2.0, label='Pseudoplastic (n<1): sauce, puree')
    ax.plot(g, tau_dilat, color='#1D4ED8', lw=1.9, label='Dilatant (n>1): raw starch slurry')
    ax.plot(g, tau_bing, color='#B91C1C', lw=1.9, ls='--', label='Bingham plastic: ketchup, mayo')
    ax.plot(g, tau_hb, color='#0F766E', lw=1.7, ls='-.', label='Herschel–Bulkley: chocolate, jam')

    ax.scatter([0], [2.1], color='#B91C1C', s=24, zorder=6)
    ax.annotate('Yield stress τ₀', xy=(0, 2.1), xytext=(0.9, 3.6),
                fontsize=6.3, fontweight='bold', color='#B91C1C',
                arrowprops=dict(arrowstyle='->', color='#B91C1C', lw=0.85))

    ax.set_xlim(-0.2, 10.2)
    ax.set_ylim(-0.2, 10.2)
    ax.set_xticks([0, 2, 4, 6, 8, 10])
    ax.set_yticks([0, 2, 4, 6, 8, 10])
    ax.tick_params(labelsize=6.8)
    ax.legend(loc='upper center', bbox_to_anchor=(0.48, -0.20), ncol=1, fontsize=6.3, frameon=False)
    pc.fig.subplots_adjust(left=0.14, right=0.96, top=0.95, bottom=0.33)
    return pc.to_svg(aria_label='Flow curves of shear stress versus shear rate for Newtonian and non-Newtonian foods')


def make_heat_exchanger_profile() -> str:
    pc = PlotCanvas(theme='saffron', width_in=3.8, height_in=2.3, xlabel='Normalized Heat Exchanger Length (x/L)', ylabel='Temperature T (K)')
    ax = pc.ax
    x = np.linspace(0, 1, 200)

    # Countercurrent from GATE XL 2026 Q122: Hot 410->340 K, Cold 290->330 K (entering at x=1)
    T_hot = 410 - 70 * (1 - np.exp(-1.15 * x)) / (1 - np.exp(-1.15))
    T_cold = 330 - 40 * (1 - np.exp(-1.15 * x)) / (1 - np.exp(-1.15))

    ax.plot(x, T_hot, color='#B91C1C', lw=2.1, label='Hot oil (410 to 340 K)')
    ax.plot(x, T_cold, color='#1D4ED8', lw=2.1, label='Chilled water (290 to 330 K, counter)')

    # ΔT1 and ΔT2 double-headed arrows
    ax.annotate('', xy=(0.02, 410), xytext=(0.02, 330),
                arrowprops=dict(arrowstyle='<->', color='#B45309', lw=1.3))
    ax.text(0.05, 370, 'ΔT₁ = 80 K', fontsize=6.4, fontweight='bold', color='#B45309', va='center')

    ax.annotate('', xy=(0.98, 340), xytext=(0.98, 290),
                arrowprops=dict(arrowstyle='<->', color='#0F766E', lw=1.3))
    ax.text(0.95, 315, 'ΔT₂ = 50 K', fontsize=6.4, fontweight='bold', color='#0F766E', va='center', ha='right')

    ax.text(0.5, 360, 'LMTD = 63.8 K', fontsize=6.8, ha='center', fontweight='bold',
            color='#78350F', bbox=dict(boxstyle='round,pad=0.22', facecolor='#FEF3C7', edgecolor='#B45309', lw=0.8))

    ax.set_xlim(-0.04, 1.04)
    ax.set_ylim(280, 422)
    ax.set_xticks([0, 0.25, 0.5, 0.75, 1.0])
    ax.tick_params(labelsize=6.8)
    ax.legend(loc='upper center', bbox_to_anchor=(0.48, -0.21), ncol=1, fontsize=6.4, frameon=False)
    pc.fig.subplots_adjust(left=0.16, right=0.96, top=0.95, bottom=0.28)
    return pc.to_svg(aria_label='Countercurrent double-pipe heat exchanger temperature profile with LMTD 63.8 K')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    water_iso = make_water_activity_isotherm()
    maillard = make_maillard_caramel()
    tdt = make_thermal_death_curve()
    haccp = make_haccp_flow()
    milk = make_milk_processing_flow()
    rheo = make_rheology_curves()
    hx = make_heat_exchanger_profile()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-food-technology.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_food_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const waterActivityIsotherm = fig({js_str(water_iso)}, String.raw`Stability map vs $a_w$: lipid oxidation dips near the BET monolayer ($0.2$–$0.35$), Maillard peaks near $0.6$–$0.75$, molds grow above $0.70$, yeasts above $0.80$, and most bacteria above $0.88$.`)\n")
        f.write(f"export const maillardCaramel = fig({js_str(maillard)}, String.raw`Maillard browning: reducing sugar + amino acid form a reversible Schiff base, rearrange to colorless Amadori product, then degrade via Strecker reactions to melanoidins and aroma.`)\n")
        f.write(f"export const thermalDeathCurve = fig({js_str(tdt)}, String.raw`Thermal death kinetics: $D$-value is the time for a $1\\text{{-log}}$ ($90\\%$) kill at constant $T$ ($12D$ cook for <i>C. botulinum</i> $= 2.52\\text{{ min}}$ at $121.1^\\circ\\text{{C}}$); $Z$-value is the $\\Delta T$ that changes $D$ by $10\\times$.`)\n")
        f.write(f"export const haccpFlow = fig({js_str(haccp)}, String.raw`7 HACCP principles: proactive hazard control focused on Critical Control Points (CCPs), validated limits, continuous monitoring, and auditable records.`)\n")
        f.write(f"export const milkProcessingFlow = fig({js_str(milk)}, String.raw`Commercial fluid milk line: clarification removes solids, standardization fixes fat/SNF, homogenization prevents creaming, and HTST/UHT destroys <i>Coxiella burnetii</i> and spores.`)\n")
        f.write(f"export const rheologyCurves = fig({js_str(rheo)}, String.raw`Flow curves ($\\tau$ vs $\\dot{{\\gamma}}$): power-law slope separates pseudoplastic ($n<1$), Newtonian ($n=1$), and dilatant ($n>1$) fluids; Bingham & Herschel–Bulkley require a yield stress $\\tau_0$ to flow.`)\n")
        f.write(f"export const heatExchangerProfile = fig({js_str(hx)}, String.raw`Countercurrent double-pipe heat exchanger (GATE XL 2026 Q122): hot oil cools $410\\to 340\\text{{ K}}$ against water $290\\to 330\\text{{ K}}$, giving $\\Delta T_1=80\\text{{ K}}$, $\\Delta T_2=50\\text{{ K}}$, and $\\text{{LMTD}}=63.8\\text{{ K}}$.`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
