#!/opt/anaconda3/bin/python3
"""
Generate deterministic vector figures for GATE XL0 Chemistry Ch 05:
Chemical Thermodynamics (theme: 'emerald').
Outputs: tools/notes/sheets/gate_xl/figs/chem-thermodynamics.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec

EMERALD = '#1A6B4A'
EMERALD_DARK = '#0F4630'
EMERALD_SOFT = '#E7F4EE'
EMERALD_MID = '#3E8E6E'
AMBER = '#B45309'
CRIMSON = '#A4452C'
SLATE = '#334155'


def make_concept_map() -> str:
    f = FlowSpec(theme='emerald', rankdir='LR')
    f.node('L0', '0th & 1st Law\nU · H · q · w\nCp − Cv = R', highlight=True)
    f.node('TC', 'Thermochemistry\nHess · ΔfH°\nKirchhoff Eq.')
    f.node('L2', '2nd & 3rd Law\nEntropy ΔS\nCarnot Cycle', highlight=True)
    f.node('GA', 'Free Energy\nA · G · ΔG vs T\nMaxwell Square')
    f.node('EQ', 'Equilibria\nμ · −RT ln K\nClausius–Clapeyron', highlight=True)
    f.edge('L0', 'TC', 'ΔH at const P')
    f.edge('TC', 'L2', 'direction')
    f.edge('L2', 'GA', 'T, P criteria')
    f.edge('GA', 'EQ', 'ΔG = 0')
    return f.to_svg(aria_label='Concept map for Chemical Thermodynamics')


def make_pv_work_compare() -> str:
    pc = PlotCanvas(theme='emerald', width_in=3.8, height_in=2.35, xlabel='Volume (V / L)', ylabel='Pressure (P / atm)')
    ax = pc.ax
    V1, V2 = 1.0, 4.0
    P1 = 4.0
    gamma = 1.4

    V = np.linspace(V1, V2, 200)
    P_iso = P1 * V1 / V
    P_adi = P1 * (V1 / V) ** gamma
    P_ext = np.full_like(V, P1 * V1 / V2)  # P2 of isothermal = 1.0 atm

    # Shade irreversible work rectangle first (bottom layer)
    ax.fill_between(V, 0, P_ext, color=AMBER, alpha=0.14, zorder=1)
    # Shade extra reversible isothermal work above adiabatic
    ax.fill_between(V, P_adi, P_iso, color=EMERALD, alpha=0.16, zorder=1)

    ax.plot(V, P_iso, color=EMERALD, lw=2.1, label='Isothermal rev. (PV = const)', zorder=4)
    ax.plot(V, P_adi, color=CRIMSON, lw=1.9, ls='--', label='Adiabatic rev. (PV^γ = const)', zorder=4)
    ax.plot([V1, V2], [P_ext[0], P_ext[0]], color=AMBER, lw=1.7, ls='-.', label='Irreversible (const P₂)', zorder=3)
    ax.plot([V1, V1], [P1, P_ext[0]], color=AMBER, lw=1.1, ls=':', zorder=2)

    pc.point(V1, P1, 'A (V₁, P₁)', dx=5, dy=3)
    pc.point(V2, P1 * V1 / V2, 'B (V₂, P₂)', dx=-46, dy=6)
    pc.point(V2, P1 * (V1 / V2) ** gamma, 'C (adiab.)', dx=-48, dy=-12)

    ax.set_xlim(0.75, 4.35)
    ax.set_ylim(0, 4.65)
    ax.set_xticks([1, 2, 3, 4])
    ax.set_yticks([1, 2, 3, 4])
    ax.legend(loc='upper right', fontsize=6.2, frameon=True, facecolor='#FFFFFF', edgecolor='#D1DDD7')
    return pc.to_svg(aria_label='P-V work comparison: isothermal reversible, adiabatic reversible, and irreversible expansion')


def make_carnot_cycle() -> str:
    pc = PlotCanvas(theme='emerald', width_in=3.8, height_in=2.35, xlabel='Volume (V)', ylabel='Pressure (P)')
    ax = pc.ax
    gamma = 1.4
    # Construct closed Carnot cycle: 1->2 isothermal (Th), 2->3 adiabatic, 3->4 isothermal (Tc), 4->1 adiabatic
    V1, V2 = 1.0, 2.2
    Th, Tc = 4.0, 2.2  # scaled RT values
    V3 = V2 * (Th / Tc) ** (1.0 / (gamma - 1.0))
    V4 = V1 * (Th / Tc) ** (1.0 / (gamma - 1.0))

    v12 = np.linspace(V1, V2, 100)
    p12 = Th / v12
    v23 = np.linspace(V2, V3, 100)
    p23 = (Th / V2) * (V2 / v23) ** gamma
    v34 = np.linspace(V3, V4, 100)
    p34 = Tc / v34
    v41 = np.linspace(V4, V1, 100)
    p41 = (Tc / V4) * (V4 / v41) ** gamma

    # Fill enclosed net work area
    v_loop = np.concatenate([v12, v23, v34, v41])
    p_loop = np.concatenate([p12, p23, p34, p41])
    ax.fill(v_loop, p_loop, color=EMERALD, alpha=0.14, zorder=1)

    ax.plot(v12, p12, color=CRIMSON, lw=2.0, label='1-2 Isothermal (Th, +qh)', zorder=4)
    ax.plot(v23, p23, color=SLATE, lw=1.7, ls='--', label='2-3 Adiabatic exp. (q = 0)', zorder=4)
    ax.plot(v34, p34, color=EMERALD, lw=2.0, label='3-4 Isothermal (Tc, −qc)', zorder=4)
    ax.plot(v41, p41, color=AMBER, lw=1.7, ls='--', label='4-1 Adiabatic comp. (q = 0)', zorder=4)

    pc.point(V1, Th / V1, '1', dx=-10, dy=2)
    pc.point(V2, Th / V2, '2', dx=4, dy=4)
    pc.point(V3, Tc / V3, '3', dx=4, dy=-4)
    pc.point(V4, Tc / V4, '4', dx=-10, dy=-8)

    # Net work label inside loop (well clear of axes)
    ax.text(4.8, 1.32, 'Wnet (enclosed area)', fontsize=6.2, color=EMERALD_DARK,
            fontweight='bold', ha='center', va='center')
    ax.text(4.8, 0.72, 'η = 1 − Tc / Th', fontsize=6.2, color=EMERALD_DARK,
            fontweight='bold', ha='center', va='center')

    ax.set_xlim(0.5, 10.2)
    ax.set_ylim(0, 4.55)
    ax.set_xticks([])
    ax.set_yticks([])
    ax.legend(loc='upper right', fontsize=5.8, frameon=True, facecolor='#FFFFFF', edgecolor='#D1DDD7')
    return pc.to_svg(aria_label='Carnot cycle on a P-V diagram with four reversible steps')


def make_gibbs_spontaneity() -> str:
    return '''<svg viewBox="0 0 420 205" role="img" aria-label="Four-quadrant Delta H versus Delta S spontaneity matrix and Delta G versus T sketch">
  <rect x="4" y="4" width="412" height="197" rx="6" fill="#F8FBF9" stroke="#1A6B4A" stroke-width="1.2"/>
  <!-- Left: 2x2 matrix -->
  <text x="128" y="21" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#0F4630" text-anchor="middle">ΔG = ΔH − TΔS Spontaneity Matrix</text>
  <!-- Column headers -->
  <text x="116" y="38" font-family="sans-serif" font-size="8.2" font-weight="700" fill="#334155" text-anchor="middle">ΔS &gt; 0 (disorder ↑)</text>
  <text x="200" y="38" font-family="sans-serif" font-size="8.2" font-weight="700" fill="#334155" text-anchor="middle">ΔS &lt; 0 (order ↑)</text>
  <!-- Row headers -->
  <text x="41" y="79" font-family="sans-serif" font-size="8" font-weight="700" fill="#334155" text-anchor="middle">ΔH &lt; 0</text>
  <text x="41" y="90" font-family="sans-serif" font-size="7" fill="#64748B" text-anchor="middle">(exotherm.)</text>
  <text x="41" y="147" font-family="sans-serif" font-size="8" font-weight="700" fill="#334155" text-anchor="middle">ΔH &gt; 0</text>
  <text x="41" y="158" font-family="sans-serif" font-size="7" fill="#64748B" text-anchor="middle">(endotherm.)</text>
  <!-- Cells -->
  <rect x="74" y="46" width="84" height="68" rx="4" fill="#D1FAE5" stroke="#1A6B4A" stroke-width="1.1"/>
  <text x="116" y="68" font-family="sans-serif" font-size="8.5" font-weight="700" fill="#065F46" text-anchor="middle">ALWAYS</text>
  <text x="116" y="80" font-family="sans-serif" font-size="7.6" fill="#065F46" text-anchor="middle">Spontaneous</text>
  <text x="116" y="94" font-family="sans-serif" font-size="7.2" fill="#047857" text-anchor="middle">ΔG &lt; 0 at all T</text>

  <rect x="158" y="46" width="84" height="68" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="1.1"/>
  <text x="200" y="68" font-family="sans-serif" font-size="8.5" font-weight="700" fill="#92400E" text-anchor="middle">LOW T ONLY</text>
  <text x="200" y="80" font-family="sans-serif" font-size="7.6" fill="#92400E" text-anchor="middle">Spontaneous if</text>
  <text x="200" y="94" font-family="sans-serif" font-size="7.2" fill="#92400E" text-anchor="middle">T &lt; ΔH / ΔS</text>

  <rect x="74" y="114" width="84" height="68" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="1.1"/>
  <text x="116" y="136" font-family="sans-serif" font-size="8.5" font-weight="700" fill="#92400E" text-anchor="middle">HIGH T ONLY</text>
  <text x="116" y="148" font-family="sans-serif" font-size="7.6" fill="#92400E" text-anchor="middle">Spontaneous if</text>
  <text x="116" y="162" font-family="sans-serif" font-size="7.2" fill="#92400E" text-anchor="middle">T &gt; ΔH / ΔS</text>

  <rect x="158" y="114" width="84" height="68" rx="4" fill="#FEE2E2" stroke="#A4452C" stroke-width="1.1"/>
  <text x="200" y="136" font-family="sans-serif" font-size="8.5" font-weight="700" fill="#991B1B" text-anchor="middle">NEVER</text>
  <text x="200" y="148" font-family="sans-serif" font-size="7.6" fill="#991B1B" text-anchor="middle">Non-spontaneous</text>
  <text x="200" y="162" font-family="sans-serif" font-size="7.2" fill="#991B1B" text-anchor="middle">ΔG &gt; 0 at all T</text>

  <!-- Right: ΔG vs T plot -->
  <text x="330" y="21" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#0F4630" text-anchor="middle">ΔG vs T (slope = −ΔS)</text>
  <line x1="268" y1="114" x2="398" y2="114" stroke="#334155" stroke-width="1.1"/>
  <line x1="268" y1="44" x2="268" y2="184" stroke="#334155" stroke-width="1.1"/>
  <text x="401" y="117" font-family="sans-serif" font-size="7.5" fill="#334155">T</text>
  <text x="262" y="42" font-family="sans-serif" font-size="7.5" fill="#334155" text-anchor="end">ΔG</text>
  <text x="264" y="117" font-family="sans-serif" font-size="6.8" fill="#64748B" text-anchor="end">0</text>
  <!-- ΔH<0, ΔS>0 (always below 0, negative slope) -->
  <line x1="268" y1="138" x2="390" y2="176" stroke="#1A6B4A" stroke-width="1.8"/>
  <text x="352" y="175" font-family="sans-serif" font-size="6.6" font-weight="700" fill="#1A6B4A">−ΔH, +ΔS</text>
  <!-- ΔH>0, ΔS>0 (crosses 0 going down) -->
  <line x1="268" y1="68" x2="390" y2="152" stroke="#B45309" stroke-width="1.7" stroke-dasharray="4,2"/>
  <text x="352" y="129" font-family="sans-serif" font-size="6.6" font-weight="700" fill="#B45309">+ΔH, +ΔS</text>
  <!-- ΔH<0, ΔS<0 (crosses 0 going up) -->
  <line x1="268" y1="160" x2="390" y2="76" stroke="#0F4630" stroke-width="1.6" stroke-dasharray="2,2"/>
  <text x="352" y="88" font-family="sans-serif" font-size="6.6" font-weight="700" fill="#0F4630">−ΔH, −ΔS</text>
  <!-- ΔH>0, ΔS<0 (always above 0) -->
  <line x1="268" y1="88" x2="390" y2="50" stroke="#A4452C" stroke-width="1.8"/>
  <text x="345" y="54" font-family="sans-serif" font-size="6.6" font-weight="700" fill="#A4452C">+ΔH, −ΔS</text>
</svg>'''


def make_thermo_square() -> str:
    return '''<svg viewBox="0 0 420 198" role="img" aria-label="Guggenheim-Born thermodynamic square for Maxwell relations and fundamental differentials">
  <rect x="4" y="4" width="412" height="190" rx="6" fill="#F8FBF9" stroke="#1A6B4A" stroke-width="1.2"/>
  <text x="116" y="21" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#0F4630" text-anchor="middle">Thermodynamic Square (SUV–GP)</text>
  <!-- Square -->
  <rect x="64" y="48" width="104" height="104" fill="#E7F4EE" stroke="#1A6B4A" stroke-width="1.8"/>
  <!-- Diagonal arrows (S->T and P->V pointing down-right / down-left? Classic: S->T down-right, P->V? Actually S(TL), V(BL), T(BR), P(TR) -->
  <!-- Wait: Mnemonic "Good Physicists Have Studied Under Very Fine Teachers": G, P, H, S, U, V, F/A, T -->
  <!-- Clockwise around edges/corners: -->
  <!-- Corners: TL=S, TR=P, BR=T, BL=V -->
  <!-- Edges: Top=H, Right=G, Bottom=A, Left=U -->
  <!-- Diagonals: from S to T (arrow at T), from P to V (arrow at V) -->
  <line x1="72" y1="56" x2="158" y2="142" stroke="#A4452C" stroke-width="1.4"/>
  <polygon points="161,145 153,142 158,137" fill="#A4452C"/>
  <line x1="160" y1="56" x2="74" y2="142" stroke="#B45309" stroke-width="1.4"/>
  <polygon points="71,145 79,142 74,137" fill="#B45309"/>

  <!-- Corner variables -->
  <circle cx="64" cy="48" r="13" fill="#FFFFFF" stroke="#0F4630" stroke-width="1.4"/>
  <text x="64" y="52" font-family="sans-serif" font-size="11" font-weight="700" fill="#0F4630" text-anchor="middle">S</text>

  <circle cx="168" cy="48" r="13" fill="#FFFFFF" stroke="#0F4630" stroke-width="1.4"/>
  <text x="168" y="52" font-family="sans-serif" font-size="11" font-weight="700" fill="#0F4630" text-anchor="middle">P</text>

  <circle cx="168" cy="152" r="13" fill="#FFFFFF" stroke="#0F4630" stroke-width="1.4"/>
  <text x="168" y="156" font-family="sans-serif" font-size="11" font-weight="700" fill="#0F4630" text-anchor="middle">T</text>

  <circle cx="64" cy="152" r="13" fill="#FFFFFF" stroke="#0F4630" stroke-width="1.4"/>
  <text x="64" y="156" font-family="sans-serif" font-size="11" font-weight="700" fill="#0F4630" text-anchor="middle">V</text>

  <!-- Edge potentials -->
  <rect x="104" y="34" width="24" height="16" rx="3" fill="#1A6B4A"/>
  <text x="116" y="45" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">H</text>

  <rect x="166" y="92" width="24" height="16" rx="3" fill="#1A6B4A"/>
  <text x="178" y="103" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">G</text>

  <rect x="104" y="150" width="24" height="16" rx="3" fill="#1A6B4A"/>
  <text x="116" y="161" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">A</text>

  <rect x="42" y="92" width="24" height="16" rx="3" fill="#1A6B4A"/>
  <text x="54" y="103" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">U</text>

  <text x="116" y="182" font-family="sans-serif" font-size="7.2" fill="#475569" text-anchor="middle">Arrow AWAY = +sign · Arrow TOWARD = −sign</text>

  <!-- Right panel: exact differentials & Maxwell relations -->
  <text x="308" y="21" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#0F4630" text-anchor="middle">Exact Differentials &amp; Maxwell Relations</text>
  <rect x="218" y="32" width="186" height="72" rx="4" fill="#FFFFFF" stroke="#B7D7C9" stroke-width="1"/>
  <text x="228" y="48" font-family="monospace" font-size="8.2" font-weight="700" fill="#0F4630">dU =  T dS − P dV</text>
  <text x="228" y="64" font-family="monospace" font-size="8.2" font-weight="700" fill="#0F4630">dH =  T dS + V dP</text>
  <text x="228" y="80" font-family="monospace" font-size="8.2" font-weight="700" fill="#0F4630">dA = −S dT − P dV</text>
  <text x="228" y="96" font-family="monospace" font-size="8.2" font-weight="700" fill="#0F4630">dG = −S dT + V dP</text>

  <rect x="218" y="112" width="186" height="70" rx="4" fill="#FFFFFF" stroke="#B7D7C9" stroke-width="1"/>
  <text x="228" y="128" font-family="monospace" font-size="7.8" fill="#1A6B4A">(∂T/∂V)_S = −(∂P/∂S)_V</text>
  <text x="228" y="143" font-family="monospace" font-size="7.8" fill="#1A6B4A">(∂T/∂P)_S =  (∂V/∂S)_P</text>
  <text x="228" y="158" font-family="monospace" font-size="7.8" fill="#1A6B4A">(∂S/∂V)_T =  (∂P/∂T)_V</text>
  <text x="228" y="173" font-family="monospace" font-size="7.8" fill="#1A6B4A">(∂S/∂P)_T = −(∂V/∂T)_P</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    pv_work = make_pv_work_compare()
    carnot = make_carnot_cycle()
    gibbs_spont = make_gibbs_spontaneity()
    thermo_sq = make_thermo_square()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'chem-thermodynamics.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_cthermo_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const pvWorkCompare = fig({js_str(pv_work)}, String.raw`For the same expansion $V_1\\to V_2$, $|w_{{\\text{{iso,rev}}}}| > |w_{{\\text{{adi,rev}}}}| > |w_{{\\text{{irrev}}}}|$ (area under curve).`)\n")
        f.write(f"export const carnotCycle = fig({js_str(carnot)}, String.raw`Four reversible steps: two isotherms ($T_h, T_c$) and two adiabats. Enclosed area $= W_{{\\text{{net}}}}$.`)\n")
        f.write(f"export const gibbsSpontaneity = fig({js_str(gibbs_spont)}, String.raw`Sign of $\\Delta G = \\Delta H - T\\Delta S$ across all four quadrants; on $\\Delta G$ vs $T$, slope $= -\\Delta S$ and intercept $= \\Delta H$.`)\n")
        f.write(f"export const thermoSquare = fig({js_str(thermo_sq)}, String.raw`Read adjacent corners for differentials of $U,H,A,G$; match opposite diagonal arrows for Maxwell relations.`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
