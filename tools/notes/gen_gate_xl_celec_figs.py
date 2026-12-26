#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL0 Chemistry Ch 07:
Electrochemistry (theme: emerald).
Outputs: tools/notes/sheets/gate_xl/figs/chem-electrochemistry.mjs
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
    f.node('C', 'Conductance\nκ · Λm · Λeq\nKohlrausch Law', highlight=True)
    f.node('T', 'Transport &\nDilution\nOstwald · DHO')
    f.node('G', 'Galvanic Cells\nDaniell · Conc.\nE°cell = E°c − E°a', highlight=True)
    f.node('N', 'Nernst & Thermo\nΔG° = −nFE°\nKeq · dE/dT')
    f.node('R', 'Faraday & Redox\nElectrolysis\nLatimer · Frost')
    f.edge('C', 'T', 'c → 0')
    f.edge('T', 'G', 'half-cells')
    f.edge('G', 'N', 'Q, T, pH')
    f.edge('N', 'R', 'nFE° = −ΔG°')
    return f.to_svg(aria_label='Chapter concept map: Conductance to Faraday and Redox')


def make_kohlrausch_plot() -> str:
    pc = PlotCanvas(theme='emerald', width_in=3.45, height_in=2.2,
                    xlabel='√c  (mol¹/² L⁻¹/²)', ylabel='Λm  (S cm² mol⁻¹)')
    ax = pc.ax
    sc = np.linspace(0.0, 0.35, 120)
    # Strong electrolyte: KCl (linear DHO decay)
    lam_strong = 150.0 - 90.0 * sc
    ax.plot(sc, lam_strong, color='#0F6B56', lw=2.1, label='KCl (strong)')
    ax.scatter([0.0], [150.0], color='#0F6B56', s=28, zorder=5)
    ax.annotate('Λ°m (extrapolated)', xy=(0.0, 150.0), xytext=(0.04, 162),
                fontsize=6.6, color='#0F6B56', fontweight='bold',
                arrowprops=dict(arrowstyle='->', color='#0F6B56', lw=0.9))

    # Weak electrolyte: CH3COOH (steep curve near c -> 0)
    sc_w = np.linspace(0.015, 0.35, 140)
    lam_weak = 390.0 * (np.sqrt(1.8e-5 / (sc_w**2) + (0.5 * 1.8e-5 / (sc_w**2))**2) - 0.5 * 1.8e-5 / (sc_w**2))
    lam_weak = np.clip(lam_weak * 0.45 + 10.0 / (sc_w + 0.045), 0, 195)
    # Smooth, textbook-clean weak electrolyte curve
    lam_weak = 12.0 + 185.0 * np.exp(-sc_w / 0.055)
    ax.plot(sc_w, lam_weak, color='#B45309', lw=2.0, ls='--', label='CH₃COOH (weak)')

    ax.text(0.20, 138, 'KCl (strong)', fontsize=6.8, color='#0F6B56', fontweight='bold')
    ax.text(0.11, 56, 'CH₃COOH (weak)', fontsize=6.8, color='#B45309', fontweight='bold')
    ax.set_xlim(-0.01, 0.36)
    ax.set_ylim(0, 210)
    ax.set_xticks([0, 0.1, 0.2, 0.3])
    ax.set_yticks([50, 100, 150, 200])
    return pc.to_svg(aria_label='Molar conductivity vs square root of concentration for strong and weak electrolytes')


def make_conductometric_titration() -> str:
    pc = PlotCanvas(theme='emerald', width_in=3.45, height_in=2.2,
                    xlabel='Volume of NaOH added (mL)', ylabel='Conductance (κ)')
    ax = pc.ax
    v1 = np.linspace(0, 10, 40)
    v2 = np.linspace(10, 20, 40)
    # SA-SB: HCl vs NaOH (sharp V)
    k_sa1 = 4.2 - 0.30 * v1
    k_sa2 = 1.2 + 0.22 * (v2 - 10)
    ax.plot(v1, k_sa1, color='#0F6B56', lw=2.1)
    ax.plot(v2, k_sa2, color='#0F6B56', lw=2.1)
    ax.axvline(10, color='#64748B', ls=':', lw=1.0)
    ax.scatter([10], [1.2], color='#0F6B56', s=26, zorder=5)

    # WA-SB: CH3COOH vs NaOH (slight dip, gentle rise, sharp rise after EP)
    v_w0 = np.linspace(0, 1.8, 12)
    v_w1 = np.linspace(1.8, 10, 28)
    k_w0 = 0.72 - 0.16 * v_w0
    k_w1 = 0.43 + 0.08 * (v_w1 - 1.8)
    k_w2 = 1.09 + 0.22 * (v2 - 10)
    ax.plot(v_w0, k_w0, color='#B45309', lw=2.0, ls='--')
    ax.plot(v_w1, k_w1, color='#B45309', lw=2.0, ls='--')
    ax.plot(v2, k_w2, color='#B45309', lw=2.0, ls='--')

    ax.text(1.0, 3.85, 'HCl + NaOH', fontsize=6.6, color='#0F6B56', fontweight='bold')
    ax.text(2.4, 0.92, 'CH₃COOH + NaOH', fontsize=6.5, color='#B45309', fontweight='bold')
    ax.text(10.0, 0.25, 'EP', fontsize=6.6, color='#334155', ha='center', fontweight='bold')
    ax.set_xlim(0, 20.5)
    ax.set_ylim(0, 4.6)
    ax.set_xticks([0, 5, 10, 15, 20])
    ax.set_yticks([1, 2, 3, 4])
    return pc.to_svg(aria_label='Conductometric titration curves for strong acid-strong base and weak acid-strong base')


def make_galvanic_cell() -> str:
    return '''<svg viewBox="0 0 360 165" role="img" aria-label="Daniell galvanic cell Zn/Zn2+ || Cu2+/Cu with salt bridge and electron flow">
  <rect x="4" y="4" width="352" height="157" rx="6" fill="#F4FBF8" stroke="#0F6B56" stroke-width="1.1"/>
  <!-- Left beaker: Zn -->
  <rect x="28" y="64" width="110" height="74" rx="4" fill="#E6F4EF" stroke="#0F6B56" stroke-width="1.3"/>
  <rect x="29" y="82" width="108" height="55" rx="3" fill="#B7E1D1" fill-opacity="0.45"/>
  <rect x="52" y="42" width="16" height="76" rx="2" fill="#94A3B8" stroke="#334155" stroke-width="1.1"/>
  <text x="60" y="130" class="lb" text-anchor="middle">Zn²⁺(aq)</text>
  <text x="42" y="57" class="lbb" text-anchor="end">Zn(s)</text>
  <text x="83" y="152" class="lbb" text-anchor="middle">Anode (−) · Oxidation</text>
  <!-- Right beaker: Cu -->
  <rect x="222" y="64" width="110" height="74" rx="4" fill="#E6F4EF" stroke="#0F6B56" stroke-width="1.3"/>
  <rect x="223" y="82" width="108" height="55" rx="3" fill="#60A5FA" fill-opacity="0.28"/>
  <rect x="292" y="42" width="16" height="76" rx="2" fill="#C26A3A" stroke="#7C2D12" stroke-width="1.1"/>
  <text x="277" y="130" class="lb" text-anchor="middle">Cu²⁺(aq)</text>
  <text x="318" y="57" class="lbb" text-anchor="start">Cu(s)</text>
  <text x="277" y="152" class="lbb" text-anchor="middle">Cathode (+) · Reduction</text>
  <!-- Salt bridge -->
  <path d="M 110 96 L 110 62 Q 110 48 124 48 L 236 48 Q 250 48 250 62 L 250 96" fill="none" stroke="#CBD5E1" stroke-width="11" stroke-linecap="round"/>
  <path d="M 110 96 L 110 62 Q 110 48 124 48 L 236 48 Q 250 48 250 62 L 250 96" fill="none" stroke="#0F6B56" stroke-width="1.1" stroke-dasharray="3,2"/>
  <text x="180" y="65" class="lbs" text-anchor="middle">Salt bridge (KCl)</text>
  <text x="148" y="51" class="lbs" text-anchor="middle">← Cl⁻</text>
  <text x="212" y="51" class="lbs" text-anchor="middle">K⁺ →</text>
  <!-- External wire & voltmeter -->
  <path d="M 60 42 L 60 22 L 154 22" fill="none" stroke="#1E293B" stroke-width="1.5"/>
  <path d="M 206 22 L 300 22 L 300 42" fill="none" stroke="#1E293B" stroke-width="1.5"/>
  <circle cx="180" cy="22" r="13" fill="#FFFFFF" stroke="#0F6B56" stroke-width="1.5"/>
  <text x="180" y="26" class="lbb" text-anchor="middle">V</text>
  <!-- Electron flow arrows -->
  <polygon points="118,22 110,18 110,26" fill="#B45309"/>
  <polygon points="248,22 240,18 240,26" fill="#B45309"/>
  <text x="108" y="15" class="lbs" text-anchor="middle">e⁻ flow</text>
  <text x="252" y="15" class="lbs" text-anchor="middle">e⁻ flow</text>
</svg>'''


def make_latimer_frost() -> str:
    pc = PlotCanvas(theme='emerald', width_in=3.55, height_in=2.25,
                    xlabel='Oxidation State (N)', ylabel='nE° (V)')
    ax = pc.ax
    # Manganese Frost diagram (acidic medium, approximate textbook values)
    # Mn(0)=0, Mn2+=-2.36, Mn3+=-0.85, MnO2=+0.10, MnO4^2-=+2.56, MnO4-=+3.12 (relative to Mn(0))
    ns = np.array([0, 2, 3, 4, 6, 7])
    ne = np.array([0.0, -2.36, -0.85, 0.10, 2.56, 3.12])

    ax.plot(ns, ne, color='#0F6B56', lw=2.0, marker='o', markersize=5.2, zorder=4)
    # Highlight tie-line showing Mn3+ disproportionation (above Mn2+ -- MnO2 tie-line)
    ax.plot([2, 4], [-2.36, 0.10], color='#B45309', lw=1.2, ls='--', zorder=3)
    ax.text(2.85, 0.55, 'Mn³⁺ (disprop.)', fontsize=6.4, color='#B45309', ha='center', fontweight='bold')
    ax.text(2.0, -2.85, 'Mn²⁺ (min)', fontsize=6.3, color='#0F6B56', ha='center', fontweight='bold')
    ax.text(0.0, 0.35, 'Mn', fontsize=6.5, color='#0F6B56', ha='center')
    ax.text(4.35, -0.15, 'MnO₂', fontsize=6.4, color='#0F6B56', ha='left')
    ax.text(5.75, 2.68, 'MnO₄²⁻', fontsize=6.2, color='#0F6B56', ha='right')
    ax.text(6.95, 3.45, 'MnO₄⁻', fontsize=6.4, color='#0F6B56', ha='right', fontweight='bold')

    ax.set_xlim(-0.5, 7.6)
    ax.set_ylim(-3.2, 4.1)
    ax.set_xticks([0, 2, 3, 4, 6, 7])
    ax.set_yticks([-2, 0, 2, 4])
    return pc.to_svg(aria_label='Frost diagram of manganese in acidic medium showing disproportionation')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    kohlrausch_plot = make_kohlrausch_plot()
    conductometric_titration = make_conductometric_titration()
    galvanic_cell = make_galvanic_cell()
    latimer_frost = make_latimer_frost()

    out_path = os.path.join(
        os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'chem-electrochemistry.mjs'
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_celec_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const kohlrauschPlot = fig({js_str(kohlrausch_plot)}, String.raw`Strong (KCl) follows linear Debye–Hückel–Onsager decay; weak ($\\mathrm{{CH_3COOH}}$) curves sharply near $c\\to 0$`)\n")
        f.write(f"export const conductometricTitration = fig({js_str(conductometric_titration)}, String.raw`SA–SB shows a sharp V-minimum at equivalence; WA–SB dips briefly, rises gently, then spikes after EP`)\n")
        f.write(f"export const galvanicCell = fig({js_str(galvanic_cell)}, String.raw`Daniell cell: electrons flow Zn $\\to$ Cu externally; salt bridge maintains electroneutrality`)\n")
        f.write(f"export const latimerFrost = fig({js_str(latimer_frost)}, String.raw`Frost diagram ($nE^\\circ$ vs oxidation state $N$): convex peaks disproportionate; $\\mathrm{{Mn^{{2+}}}}$ is the thermodynamic sink`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
