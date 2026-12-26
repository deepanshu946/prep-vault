#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Biochemistry Ch 02:
Enzymes & Bioenergetics.
Outputs: tools/notes/sheets/gate_xl/figs/bio-enzymes-bioenergetics.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec

# Teal palette (matches theme='teal')
TEAL = '#0F6B6E'
TEAL_DK = '#0A4A4C'
TEAL_LT = '#E6F2F2'
ACCENT = '#B85233'
GOLD = '#B07B1E'
PURPLE = '#664B8E'
GREEN = '#2E7D52'
SLATE = '#4A5A60'
MUTED = '#6E7F85'


def make_concept_map() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('CAT', 'Catalysis\n6 EC Classes\nΔG‡ Lowered', highlight=True)
    f.node('KIN', 'MM & LB Kinetics\nKm · Vmax · kcat\nkcat/Km Efficiency', highlight=True)
    f.node('INH', 'Inhibition\nComp · Uncomp\nNon-comp · Irrev')
    f.node('REG', 'Regulation\nMWC/KNF · Hill n\nCovalent · Zymogen')
    f.node('BIO', 'Bioenergetics\nΔG°′ · Keq · ΔE°′\nATP Coupling', highlight=True)
    f.edge('CAT', 'KIN', 'rate law')
    f.edge('KIN', 'INH', 'α, α′ shifts')
    f.edge('INH', 'REG', 'control')
    f.edge('REG', 'BIO', 'energy flux')
    return f.to_svg(aria_label='Chapter concept map: Catalysis to Bioenergetics')


def make_reaction_coord() -> str:
    pc = PlotCanvas(theme='teal', width_in=4.3, height_in=2.45,
                    xlabel='Reaction Coordinate', ylabel="Free Energy (G)")
    ax = pc.ax
    x = np.linspace(0, 10, 600)

    # Uncatalyzed curve: peak at x=5, G=8.8
    G_s = 4.6
    G_p = 2.0
    base = G_s + (G_p - G_s) * (1 / (1 + np.exp(-1.1 * (x - 5.0))))
    uncat = base + 5.6 * np.exp(-((x - 5.0) / 1.55) ** 2)

    # Catalyzed curve: E+S -> ES well -> TS‡ -> EP -> E+P
    es_well = -1.25 * np.exp(-((x - 2.9) / 0.72) ** 2)
    ep_well = -0.55 * np.exp(-((x - 7.1) / 0.70) ** 2)
    ts1 = 2.15 * np.exp(-((x - 2.0) / 0.48) ** 2)
    ts_main = 2.55 * np.exp(-((x - 5.0) / 0.85) ** 2)
    ts3 = 1.45 * np.exp(-((x - 8.0) / 0.48) ** 2)
    cat = base + ts1 + es_well + ts_main + ep_well + ts3

    ax.plot(x, uncat, color=ACCENT, lw=1.9, ls='--', label='Uncatalyzed')
    ax.plot(x, cat, color=TEAL, lw=2.2, label='Enzyme-catalyzed')

    # Reference horizontals
    ax.plot([0, 9.6], [G_s, G_s], color=MUTED, lw=0.7, ls=':')
    ax.plot([0, 9.6], [G_p, G_p], color=MUTED, lw=0.7, ls=':')

    # Uncatalyzed ΔG‡ arrow
    y_uncat_pk = float(np.max(uncat))
    y_cat_pk = float(np.max(cat[(x > 3.8) & (x < 6.2)]))
    ax.annotate('', xy=(5.0, y_uncat_pk), xytext=(5.0, G_s),
                arrowprops=dict(arrowstyle='<->', color=ACCENT, lw=1.1))
    ax.text(5.2, 0.5 * (y_uncat_pk + G_s) + 0.65, 'ΔG‡ uncat', fontsize=6.4,
            color=ACCENT, fontweight='bold', va='center')

    # Catalyzed ΔG‡ arrow
    ax.annotate('', xy=(4.35, y_cat_pk), xytext=(4.35, G_s),
                arrowprops=dict(arrowstyle='<->', color=TEAL_DK, lw=1.1))
    ax.text(3.1, 6.05, 'ΔG‡ cat', fontsize=6.3,
            color=TEAL_DK, fontweight='bold', va='center', ha='center')

    # ΔG°' arrow (unchanged)
    ax.annotate('', xy=(9.35, G_p), xytext=(9.35, G_s),
                arrowprops=dict(arrowstyle='<->', color=GREEN, lw=1.3))
    ax.text(9.12, 0.5 * (G_s + G_p), "ΔG°′ (same)", fontsize=6.3,
            color=GREEN, fontweight='bold', ha='right', va='center')

    # Labels
    ax.text(0.45, G_s + 0.35, 'S (or E+S)', fontsize=6.6, color=SLATE, fontweight='bold')
    ax.text(7.7, G_p - 0.72, 'P (or E+P)', fontsize=6.6, color=SLATE, fontweight='bold')
    y_es = float(np.min(cat[(x > 2.3) & (x < 3.5)]))
    y_ep = float(np.min(cat[(x > 6.5) & (x < 7.7)]))
    ax.annotate('ES', xy=(2.9, y_es), xytext=(2.9, y_es - 1.15),
                fontsize=6.6, fontweight='bold', color=TEAL_DK, ha='center',
                arrowprops=dict(arrowstyle='->', color=TEAL_DK, lw=0.8))
    ax.annotate('EP', xy=(7.1, y_ep), xytext=(7.1, y_ep - 1.10),
                fontsize=6.6, fontweight='bold', color=TEAL_DK, ha='center',
                arrowprops=dict(arrowstyle='->', color=TEAL_DK, lw=0.8))
    ax.text(5.0, y_uncat_pk + 0.35, '‡', fontsize=8.0, color=ACCENT, fontweight='bold', ha='center')

    ax.set_xlim(0, 10.0)
    ax.set_ylim(0.5, 10.2)
    ax.set_xticks([])
    ax.set_yticks([])
    ax.legend(loc='upper right', fontsize=6.4, frameon=True, facecolor='#FFFFFF', edgecolor='#D0DFDF')
    return pc.to_svg(aria_label='Reaction coordinate diagram comparing uncatalyzed and enzyme-catalyzed activation energy')


def make_mm_curve() -> str:
    pc = PlotCanvas(theme='teal', width_in=4.3, height_in=2.45,
                    xlabel='Substrate Concentration [S]', ylabel='Initial Velocity v₀')
    ax = pc.ax
    Vmax = 10.0
    Km = 18.0
    s = np.linspace(0, 120, 400)
    v = Vmax * s / (Km + s)

    # Shaded kinetic regimes
    ax.axvspan(0, 8, color=TEAL_LT, alpha=0.85, zorder=0)
    ax.axvspan(80, 120, color='#F8ECE6', alpha=0.75, zorder=0)
    ax.text(4.0, 9.0, '1st order', fontsize=5.8, color=TEAL_DK, ha='left', va='top', fontweight='bold')
    ax.text(100, 1.35, 'Zero-order', fontsize=6.1, color=ACCENT, ha='center', va='bottom', fontweight='bold')

    # Vmax asymptote and Km construction
    ax.axhline(Vmax, color=ACCENT, ls='--', lw=1.2)
    ax.text(118, Vmax + 0.3, 'Vmax', fontsize=6.9, color=ACCENT, fontweight='bold', ha='right')

    ax.plot([0, Km], [Vmax / 2, Vmax / 2], color=SLATE, ls=':', lw=1.1)
    ax.plot([Km, Km], [0, Vmax / 2], color=SLATE, ls=':', lw=1.1)

    # Initial slope line v = (Vmax/Km)[S]
    s_tan = np.linspace(0, 17, 50)
    ax.plot(s_tan, (Vmax / Km) * s_tan, color=GOLD, ls='--', lw=1.1)
    ax.text(13.5, 8.2, 'slope ≈ Vmax/Km', fontsize=5.9, color=GOLD, fontweight='bold', ha='left')

    ax.plot(s, v, color=TEAL, lw=2.3, zorder=4)
    ax.scatter([Km], [Vmax / 2], color=ACCENT, s=34, zorder=6)
    ax.text(Km + 2.5, Vmax / 2 - 0.55, '(Km, Vmax/2)', fontsize=6.3, color=TEAL_DK, fontweight='bold')

    ax.text(-2.0, Vmax / 2, 'Vmax/2', fontsize=6.2, color=SLATE, ha='right', va='center', fontweight='bold')
    ax.text(Km, -0.8, 'Km', fontsize=6.6, color=TEAL_DK, ha='center', va='top', fontweight='bold')

    ax.set_xlim(0, 120)
    ax.set_ylim(0, 11.4)
    ax.set_xticks([])
    ax.set_yticks([])
    return pc.to_svg(aria_label='Michaelis-Menten hyperbolic curve showing Vmax, Vmax/2, Km, first-order and zero-order regions')


def make_lb_inhibition() -> str:
    pc = PlotCanvas(theme='teal', width_in=4.3, height_in=2.55,
                    xlabel='1 / [S]', ylabel='1 / v₀')
    ax = pc.ax
    # Base: 1/Vmax = 1.0, Km/Vmax = 1.2 => x-intercept = -1/Km = -0.833
    inv_vmax = 1.0
    slope = 1.2
    x = np.linspace(-1.25, 2.2, 200)

    y_un = inv_vmax + slope * x
    y_comp = inv_vmax + (2.0 * slope) * x        # same y-int, steeper slope
    y_uncomp = 1.85 * inv_vmax + slope * x       # parallel, higher y-int
    y_noncomp = 1.85 * inv_vmax + (1.85 * slope) * x  # same x-int (-0.833), higher y-int

    ax.axhline(0, color='#334146', lw=0.9)
    ax.axvline(0, color='#334146', lw=0.9)

    ax.plot(x[x >= -0.95], y_un[x >= -0.95], color=TEAL, lw=2.2, label='Uninhibited')
    ax.plot(x[x >= -0.52], y_comp[x >= -0.52], color=ACCENT, lw=1.9, ls='--', label='Competitive (α>1)')
    ax.plot(x[x >= -1.25], y_uncomp[x >= -1.25], color=PURPLE, lw=1.9, ls='-.', label='Uncompetitive (α′>1)')
    ax.plot(x[x >= -0.95], y_noncomp[x >= -0.95], color=GOLD, lw=1.9, ls=':', label='Non-comp (pure)')

    # Mark shared intercepts
    ax.scatter([0], [inv_vmax], color=TEAL_DK, s=26, zorder=6)
    ax.text(0.06, inv_vmax - 0.32, '1/Vmax', fontsize=6.0, color=TEAL_DK, fontweight='bold')
    ax.scatter([-inv_vmax / slope], [0], color=GOLD, s=26, zorder=6)
    ax.text(-inv_vmax / slope - 0.04, -0.45, '-1/Km', fontsize=6.0, color=SLATE, fontweight='bold', ha='center')

    ax.set_xlim(-1.3, 2.25)
    ax.set_ylim(-0.7, 5.2)
    ax.set_xticks([])
    ax.set_yticks([])
    ax.legend(loc='upper left', fontsize=5.8, frameon=True, facecolor='#FFFFFF', edgecolor='#D0DFDF')
    return pc.to_svg(aria_label='Lineweaver-Burk double-reciprocal plot comparing inhibition types')


def make_eh_uncomp() -> str:
    pc = PlotCanvas(theme='teal', width_in=3.8, height_in=2.2,
                    xlabel='v₀ / [S]', ylabel='v₀')
    ax = pc.ax
    # Eadie-Hofstee: v0 = Vmax - Km * (v0/[S])
    Vmax = 10.0
    Km = 1.6
    alpha_p = 1.7
    x_un = np.linspace(0, Vmax / Km, 100)
    y_un = Vmax - Km * x_un

    x_uc = np.linspace(0, (Vmax / alpha_p) / (Km / alpha_p), 100)
    y_uc = (Vmax / alpha_p) - (Km / alpha_p) * x_uc

    ax.plot(x_un, y_un, color=TEAL, lw=2.1, ls='--', label='−I (uninhibited)')
    ax.plot(x_uc, y_uc, color=PURPLE, lw=2.2, label='+I (uncompetitive)')

    ax.text(0.25, Vmax - 0.15, 'Vmax', fontsize=6.3, color=TEAL_DK, fontweight='bold', va='top')
    ax.text(0.25, Vmax / alpha_p - 0.2, "Vmax/α′", fontsize=6.2, color=PURPLE, fontweight='bold', va='top')
    ax.text(Vmax / Km, 0.55, 'Vmax/Km', fontsize=5.9, color=SLATE, fontweight='bold', ha='center')

    # Note slope (horizontal so SVG linter bounding boxes stay disjoint)
    ax.text(3.75, 5.75, 'slope = −Km', fontsize=5.8, color=TEAL_DK, fontweight='bold')
    ax.text(1.55, 2.05, "slope = −Km/α′", fontsize=5.8, color=PURPLE, fontweight='bold')

    ax.set_xlim(0, 7.2)
    ax.set_ylim(0, 11.4)
    ax.set_xticks([])
    ax.set_yticks([])
    ax.legend(loc='upper right', fontsize=5.9, frameon=True, facecolor='#FFFFFF', edgecolor='#D0DFDF')
    return pc.to_svg(aria_label='Eadie-Hofstee plot for uncompetitive inhibition showing shared x-intercept')


def make_allosteric_plot() -> str:
    pc = PlotCanvas(theme='teal', width_in=4.3, height_in=2.45,
                    xlabel='Substrate Concentration [S]', ylabel='Fractional Velocity v₀/Vmax')
    ax = pc.ax
    s = np.linspace(0, 12, 400)

    def hill(s_arr, K05, n):
        return (s_arr ** n) / (K05 ** n + s_arr ** n)

    ax.plot(s, hill(s, 3.0, 1.0), color=SLATE, lw=1.6, ls=':', label='Hyperbolic (n = 1)')
    ax.plot(s, hill(s, 2.7, 3.0), color=GREEN, lw=2.0, ls='--', label='+ Activator (R-state)')
    ax.plot(s, hill(s, 4.5, 3.0), color=TEAL, lw=2.3, label='Allosteric (n = 3)')
    ax.plot(s, hill(s, 6.8, 3.0), color=ACCENT, lw=2.0, ls='-.', label='+ Inhibitor (T-state)')

    ax.axhline(0.5, color='#99A8AE', ls='--', lw=0.8)
    ax.text(0.2, 0.525, '0.5', fontsize=5.9, color=SLATE, fontweight='bold')

    # Shift arrows at v=0.5
    ax.annotate('', xy=(2.85, 0.5), xytext=(4.35, 0.5),
                arrowprops=dict(arrowstyle='->', color=GREEN, lw=1.2))
    ax.annotate('', xy=(6.65, 0.5), xytext=(4.65, 0.5),
                arrowprops=dict(arrowstyle='->', color=ACCENT, lw=1.2))
    ax.text(4.5, 0.06, 'K₀.₅', fontsize=6.5, color=TEAL_DK, fontweight='bold', ha='center')
    ax.plot([4.5, 4.5], [0, 0.5], color=TEAL_DK, ls=':', lw=0.9)

    ax.set_xlim(0, 12)
    ax.set_ylim(0, 1.12)
    ax.set_xticks([])
    ax.set_yticks([0, 0.5, 1.0])
    ax.legend(loc='lower right', fontsize=5.8, frameon=True, facecolor='#FFFFFF', edgecolor='#D0DFDF')
    return pc.to_svg(aria_label='Allosteric sigmoidal Hill curve with R-state activator and T-state inhibitor shifts')


def make_ph_temp_curve() -> str:
    pc = PlotCanvas(theme='teal', width_in=4.3, height_in=2.35,
                    xlabel='pH (bottom) / Temperature °C (top)', ylabel='Relative Activity (%)')
    ax = pc.ax
    # Normalized curves plotted on dual-labelled conceptual x-axis (0..14)
    x = np.linspace(0, 14, 400)
    # pH bell curve (e.g., pepsin pH~2, trypsin pH~7.8)
    pepsin = 96 * np.exp(-((x - 2.2) / 1.35) ** 2)
    trypsin = 98 * np.exp(-((x - 7.8) / 1.9) ** 2)
    # Temperature curve (asymmetric: Q10 rise, sharp denaturation drop)
    temp_x = np.linspace(0, 14, 400)
    rise = 100 * np.exp(-((temp_x - 8.2) / 4.2) ** 2)
    drop = np.where(temp_x > 8.2, 100 * np.exp(-((temp_x - 8.2) / 1.25) ** 2), rise)

    ax.plot(x, pepsin, color=PURPLE, lw=1.9, label='Pepsin (pH opt ≈ 2)')
    ax.plot(x, trypsin, color=TEAL, lw=2.2, label='Most enzymes (pH opt ≈ 7.5)')
    ax.plot(temp_x, drop, color=ACCENT, lw=2.0, ls='--', label='Temp profile (T opt ≈ 37 °C)')

    ax.text(9.85, 72, 'Denaturation', fontsize=5.9, color=ACCENT, fontweight='bold')
    ax.text(4.8, 36, 'Q₁₀ ≈ 2', fontsize=5.9, color=ACCENT, fontweight='bold', ha='center')

    ax.set_xlim(0, 14)
    ax.set_ylim(0, 114)
    ax.set_xticks([2, 4, 6, 8, 10, 12])
    ax.set_yticks([0, 50, 100])
    ax.legend(loc='upper right', fontsize=5.7, frameon=True, facecolor='#FFFFFF', edgecolor='#D0DFDF')
    return pc.to_svg(aria_label='Enzyme activity bell curves versus pH and asymmetric temperature profile')


def make_atp_hydrolysis() -> str:
    return '''<svg viewBox="0 0 540 165" role="img" aria-label="ATP hydrolysis resonance stabilization and energy coupling diagram">
  <rect x="4" y="4" width="532" height="157" rx="8" fill="#F6FAFA" stroke="#0F6B6E" stroke-width="1.2"/>
  <!-- Left: Exergonic ATP hydrolysis -->
  <rect x="18" y="20" width="108" height="44" rx="6" fill="#0F6B6E"/>
  <text x="72" y="39" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">ATP⁴⁻ + H₂O</text>
  <text x="72" y="54" font-size="8.5" fill="#D4ECEC" text-anchor="middle">4 close (−) charges</text>

  <line x1="126" y1="42" x2="178" y2="42" stroke="#B85233" stroke-width="2.2"/>
  <polygon points="178,42 169,37 169,47" fill="#B85233"/>
  <text x="152" y="33" font-size="8.2" font-weight="700" fill="#B85233" text-anchor="middle">−30.5 kJ/mol</text>
  <text x="152" y="56" font-size="7.5" fill="#4A5A60" text-anchor="middle">(ΔG°′)</text>

  <rect x="182" y="20" width="118" height="44" rx="6" fill="#E6F2F2" stroke="#0F6B6E" stroke-width="1.3"/>
  <text x="241" y="39" font-size="10.5" font-weight="700" fill="#0A4A4C" text-anchor="middle">ADP³⁻ + Pᵢ²⁻ + H⁺</text>
  <text x="241" y="54" font-size="8" fill="#4A5A60" text-anchor="middle">Resonance + solvation</text>

  <!-- Bottom Left: 3 reasons -->
  <rect x="18" y="78" width="282" height="69" rx="6" fill="#FFFFFF" stroke="#C5DADA" stroke-width="1"/>
  <text x="28" y="94" font-size="8.8" font-weight="700" fill="#0A4A4C">Why ATP Hydrolysis Is Highly Exergonic:</text>
  <text x="28" y="109" font-size="8" fill="#334146">1. Electrostatic repulsion relieved between adjacent −ve oxygens.</text>
  <text x="28" y="123" font-size="8" fill="#334146">2. Resonance stabilization of free Pᵢ (4 equivalent forms) &amp; ADP.</text>
  <text x="28" y="137" font-size="8" fill="#334146">3. Better hydration + ionization (pH 7 pulls H⁺ release forward).</text>

  <!-- Right: Coupled reaction -->
  <rect x="318" y="20" width="202" height="127" rx="6" fill="#FFFFFF" stroke="#B85233" stroke-width="1.2"/>
  <text x="419" y="37" font-size="9.2" font-weight="700" fill="#B85233" text-anchor="middle">Energy Coupling (Add ΔG°′)</text>
  <rect x="332" y="48" width="174" height="24" rx="4" fill="#FBEFE9"/>
  <text x="419" y="63" font-size="8" fill="#7A311A" text-anchor="middle">Glu + Pᵢ → G6P   (+13.8 kJ/mol)</text>
  <rect x="332" y="78" width="174" height="24" rx="4" fill="#E6F2F2"/>
  <text x="419" y="93" font-size="8" fill="#0A4A4C" text-anchor="middle">ATP → ADP + Pᵢ   (−30.5 kJ/mol)</text>
  <line x1="332" y1="110" x2="506" y2="110" stroke="#4A5A60" stroke-width="1"/>
  <rect x="332" y="116" width="174" height="24" rx="4" fill="#E7F4EC" stroke="#2E7D52" stroke-width="1"/>
  <text x="419" y="131" font-size="8.2" font-weight="700" fill="#1F5B3A" text-anchor="middle">Net: −16.7 kJ/mol (spontaneous!)</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    reaction_coord = make_reaction_coord()
    mm_curve = make_mm_curve()
    lb_inhibition = make_lb_inhibition()
    eh_uncomp = make_eh_uncomp()
    allosteric_plot = make_allosteric_plot()
    ph_temp_curve = make_ph_temp_curve()
    atp_hydrolysis = make_atp_hydrolysis()

    out_path = os.path.join(
        os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-enzymes-bioenergetics.mjs'
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_enz_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const reactionCoord = fig({js_str(reaction_coord)}, String.raw`Enzymes stabilize the transition state ($\\ddagger$) via ES/EP intermediates, lowering $\\Delta G^\\ddagger$ while keeping $\\Delta G^{{\\circ\\prime}}$ and $K_{{\\text{{eq}}}}$ strictly unchanged.`)\n")
        f.write(f"export const mmCurve = fig({js_str(mm_curve)}, String.raw`Michaelis–Menten hyperbola: first-order at $[S]\\ll K_m$ (slope $\\approx V_{{\\max}}/K_m$), zero-order plateau at $[S]\\gg K_m$, and $v_0=V_{{\\max}}/2$ at $[S]=K_m$.`)\n")
        f.write(f"export const lbInhibition = fig({js_str(lb_inhibition)}, String.raw`Lineweaver–Burk plots: competitive shares the $y$-intercept ($1/V_{{\\max}}$); uncompetitive gives parallel lines; pure non-competitive shares the $x$-intercept ($-1/K_m$).`)\n")
        f.write(f"export const ehUncomp = fig({js_str(eh_uncomp)}, String.raw`Eadie–Hofstee ($v_0$ vs $v_0/[S]$): uncompetitive inhibition lowers both $V_{{\\max}}$ and $K_m$ by $\\alpha'$, leaving the $x$-intercept $V_{{\\max}}/K_m$ unchanged.`)\n")
        f.write(f"export const allostericPlot = fig({js_str(allosteric_plot)}, String.raw`Allosteric sigmoidal kinetics ($n_H\\gt 1$): positive effectors stabilize the R-state (left shift, lower $K_{{0.5}}$); negative effectors stabilize the T-state (right shift).`)\n")
        f.write(f"export const phTempCurve = fig({js_str(ph_temp_curve)}, String.raw`pH optima reflect catalytic residue ionization (pepsin $\\approx 2$, most enzymes $\\approx 7.5$); temperature rises by $Q_{{10}}\\approx 2$ before sharp thermal denaturation.`)\n")
        f.write(f"export const atpHydrolysis = fig({js_str(atp_hydrolysis)}, String.raw`ATP hydrolysis ($\\Delta G^{{\\circ\\prime}}=-30.5\\,\\text{{kJ mol}}^{{-1}}$) drives endergonic reactions when coupled; intracellular $\\Delta G_p\\approx -50$ to $-65\\,\\text{{kJ mol}}^{{-1}}$.`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
