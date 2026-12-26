#!/opt/anaconda3/bin/python3
"""
Generate deterministic vector figures for GATE XL Zoology Ch 06:
Animal Anatomy & Physiology (bio/animal-physiology, theme 'rose').
Outputs: tools/notes/sheets/gate_xl/figs/bio-animal-physiology.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='rose', rankdir='LR')
    f.node('D', 'Digestion &\nAbsorption\nEnzymes · Villi')
    f.node('C', 'Circulation\nHeart · ECG\nCO = HR × SV', highlight=True)
    f.node('R', 'Respiration\nLung Volumes\nHb–O₂ · Bohr')
    f.node('E', 'Excretion\nGFR · Nephron\nCountercurrent')
    f.node('N', 'Nervous &\nMuscular\nAP · Sarcomere')
    f.node('H', 'Endocrine &\nReproduction\nHPA/HPT/HPG', highlight=True)
    f.edge('D', 'C', 'nutrients')
    f.edge('C', 'R', 'O₂ / CO₂')
    f.edge('C', 'E', 'renal flow')
    f.edge('N', 'C', 'ANS control')
    f.edge('H', 'E', 'ADH / Aldo')
    return f.to_svg(aria_label='Concept map of Animal Anatomy and Physiology systems')


def make_heart_wiggers() -> str:
    return '''<svg viewBox="0 0 540 205" role="img" aria-label="Heart electrical conduction pathway and ECG P-QRS-T waveform">
  <rect x="2" y="2" width="536" height="201" rx="8" fill="#FFF7F8" stroke="#9D174D" stroke-width="1.2"/>
  <!-- Left panel: Schematic 4-chamber heart + conduction -->
  <text x="128" y="20" class="lbb" text-anchor="middle" fill="#831843">4-Chamber Heart &amp; Conduction</text>
  <!-- Atria -->
  <rect x="52" y="34" width="68" height="46" rx="14" fill="#FDE2E7" stroke="#9D174D" stroke-width="1.4"/>
  <rect x="136" y="34" width="68" height="46" rx="14" fill="#FCE7F3" stroke="#BE185D" stroke-width="1.4"/>
  <text x="86" y="53" class="lbb" text-anchor="middle">RA</text>
  <text x="86" y="66" class="lbs" text-anchor="middle">SA / AV</text>
  <text x="170" y="53" class="lbb" text-anchor="middle">LA</text>
  <text x="170" y="66" class="lbs" text-anchor="middle">O₂-rich</text>
  <!-- Ventricles -->
  <path d="M52 88 L124 88 L124 166 Q88 182 52 152 Z" fill="#F9C6D0" stroke="#9D174D" stroke-width="1.4"/>
  <path d="M132 88 L204 88 L204 152 Q168 182 132 166 Z" fill="#FBCFE8" stroke="#BE185D" stroke-width="1.4"/>
  <text x="88" y="124" class="lbb" text-anchor="middle">RV</text>
  <text x="88" y="138" class="lbs" text-anchor="middle">→ Lungs</text>
  <text x="168" y="124" class="lbb" text-anchor="middle">LV</text>
  <text x="168" y="138" class="lbs" text-anchor="middle">→ Aorta</text>
  <!-- Valves -->
  <line x1="68" y1="84" x2="108" y2="84" stroke="#831843" stroke-width="3.2" stroke-linecap="round"/>
  <line x1="148" y1="84" x2="188" y2="84" stroke="#831843" stroke-width="3.2" stroke-linecap="round"/>
  <text x="32" y="87" class="lbs" text-anchor="middle">TV</text>
  <text x="224" y="87" class="lbs" text-anchor="middle">MV</text>
  <!-- Conduction nodes -->
  <circle cx="66" cy="48" r="5" fill="#BE123C"/>
  <circle cx="110" cy="70" r="4.5" fill="#881337"/>
  <path d="M66 48 L110 70 L128 96 L128 156" fill="none" stroke="#BE123C" stroke-width="1.6" stroke-dasharray="3,2"/>
  <path d="M128 156 Q96 172 64 148 M128 156 Q160 172 192 148" fill="none" stroke="#BE123C" stroke-width="1.4" stroke-dasharray="3,2"/>
  <text x="128" y="191" class="lbs" text-anchor="middle">SA → AV → Bundle of His → Purkinje</text>
  <!-- Divider -->
  <line x1="252" y1="16" x2="252" y2="189" stroke="#E5B7C5" stroke-width="1.2"/>
  <!-- Right panel: ECG P-QRS-T -->
  <text x="394" y="20" class="lbb" text-anchor="middle" fill="#831843">ECG Waveform (Lead II)</text>
  <line x1="274" y1="132" x2="516" y2="132" stroke="#D1A3B4" stroke-width="1" stroke-dasharray="3,3"/>
  <path d="M276 132 L302 132 Q314 112 326 132 L348 132 L356 144 L370 50 L384 154 L394 132 L428 132 Q448 98 468 132 L512 132"
        fill="none" stroke="#9D174D" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>
  <!-- Peak labels -->
  <text x="314" y="106" class="lbb" text-anchor="middle" fill="#9D174D">P</text>
  <text x="352" y="160" class="lbb" text-anchor="middle" fill="#9D174D">Q</text>
  <text x="370" y="42" class="lbb" text-anchor="middle" fill="#BE123C">R</text>
  <text x="387" y="168" class="lbb" text-anchor="middle" fill="#9D174D">S</text>
  <text x="448" y="96" class="lbb" text-anchor="middle" fill="#9D174D">T</text>
  <!-- Brackets / annotations -->
  <text x="314" y="182" class="lbs" text-anchor="middle">Atrial depol.</text>
  <text x="372" y="182" class="lbs" text-anchor="middle">Ventric. depol.</text>
  <text x="448" y="182" class="lbs" text-anchor="middle">Ventric. repol.</text>
  <line x1="302" y1="168" x2="348" y2="168" stroke="#6B7280" stroke-width="1"/>
  <text x="325" y="164" class="lbs" text-anchor="middle">PR</text>
  <line x1="394" y1="118" x2="428" y2="118" stroke="#6B7280" stroke-width="1"/>
  <text x="411" y="114" class="lbs" text-anchor="middle">ST</text>
</svg>'''


def make_o2_dissociation() -> str:
    pc = PlotCanvas(theme='rose', width_in=4.4, height_in=2.45, xlabel='PO₂ (mmHg)', ylabel='O₂ Saturation (%)')
    p = np.linspace(0, 100, 300)
    # Hill equation: Y = P^n / (P^n + P50^n)
    mb = 100 * (p ** 1.0) / (p ** 1.0 + 2.8 ** 1.0)
    hbf = 100 * (p ** 2.8) / (p ** 2.8 + 19.0 ** 2.8)
    hba = 100 * (p ** 2.8) / (p ** 2.8 + 26.8 ** 2.8)
    bohr = 100 * (p ** 2.8) / (p ** 2.8 + 36.0 ** 2.8)
    ax = pc.ax
    ax.plot(p, mb, color='#0F766E', lw=1.9, ls='-.', label='Myoglobin (n≈1, P50≈3)')
    ax.plot(p, hbf, color='#7C3AED', lw=1.9, ls='--', label='Fetal HbF (left shift)')
    ax.plot(p, hba, color='#9D174D', lw=2.3, label='Adult HbA (P50≈27)')
    ax.plot(p, bohr, color='#C2410C', lw=1.9, ls=':', label='Bohr right shift')
    ax.axhline(50, color='#9CA3AF', lw=0.9, ls='--')
    ax.scatter([26.8, 36.0], [50, 50], color=['#9D174D', '#C2410C'], s=24, zorder=5)
    ax.annotate('P50 ≈ 27', xy=(26.8, 50), xytext=(10, 32), fontsize=6.5, color='#9D174D',
                arrowprops=dict(arrowstyle='->', color='#9D174D', lw=0.8))
    ax.annotate('Bohr: H+, CO2, BPG, T', xy=(56, 76), xytext=(44, 38), fontsize=6.0, color='#C2410C',
                arrowprops=dict(arrowstyle='->', color='#C2410C', lw=0.8))
    ax.set_xlim(0, 102)
    ax.set_ylim(0, 106)
    ax.legend(loc='lower right', fontsize=6.4, frameon=True, facecolor='#FFFFFF', framealpha=0.9, edgecolor='#E5E7EB')
    return pc.to_svg(aria_label='Oxygen dissociation curves for myoglobin, fetal HbF, adult HbA, and Bohr right-shifted Hb')


def make_nephron_countercurrent() -> str:
    return '''<svg viewBox="0 0 540 205" role="img" aria-label="Nephron countercurrent multiplier showing Bowman capsule, PCT, Loop of Henle, DCT, and collecting duct">
  <rect x="2" y="2" width="536" height="201" rx="8" fill="#FFF7F8" stroke="#9D174D" stroke-width="1.2"/>
  <!-- Cortex / Medulla bands -->
  <rect x="8" y="8" width="524" height="74" rx="4" fill="#FCE7F3" fill-opacity="0.45"/>
  <rect x="8" y="82" width="524" height="113" rx="4" fill="#FBCFE8" fill-opacity="0.45"/>
  <line x1="8" y1="82" x2="532" y2="82" stroke="#9D174D" stroke-width="0.9" stroke-dasharray="4,3"/>
  <text x="18" y="24" class="lbs" fill="#831843">CORTEX (≈300 mOsm/L)</text>
  <text x="18" y="100" class="lbs" fill="#831843">MEDULLA (600 → 1200 mOsm/L)</text>
  <!-- Bowman's capsule -->
  <circle cx="72" cy="54" r="20" fill="#FDE2E7" stroke="#9D174D" stroke-width="1.8"/>
  <text x="72" y="51" class="lbs" text-anchor="middle">Glomer.</text>
  <text x="72" y="62" class="lbs" text-anchor="middle">GFR</text>
  <!-- PCT -->
  <path d="M92 54 L188 54" fill="none" stroke="#9D174D" stroke-width="8" stroke-linecap="round"/>
  <text x="140" y="38" class="lbb" text-anchor="middle" fill="#831843">PCT (65% reabs.)</text>
  <text x="140" y="72" class="lbs" text-anchor="middle">Glucose, AA, Na⁺, H₂O</text>
  <!-- Descending Loop of Henle -->
  <path d="M188 54 L188 158 Q188 178 214 178 Q240 178 240 158 L240 54" fill="none" stroke="#BE185D" stroke-width="7" stroke-linecap="round"/>
  <text x="174" y="132" class="lbs" text-anchor="end" fill="#831843">H₂O out (thin)</text>
  <text x="174" y="144" class="lbs" text-anchor="end" fill="#831843">permeable</text>
  <!-- Ascending Loop of Henle -->
  <text x="252" y="128" class="lbs" text-anchor="start" fill="#831843">Na⁺Cl⁻ out</text>
  <text x="252" y="140" class="lbs" text-anchor="start" fill="#831843">impermeable</text>
  <text x="252" y="152" class="lbs" text-anchor="start" fill="#831843">to H₂O (NKCC2)</text>
  <!-- Osmolarity label at bottom -->
  <text x="214" y="191" class="lbb" text-anchor="middle" fill="#9D174D">≈1200 mOsm/L</text>
  <!-- DCT -->
  <path d="M240 54 L364 54" fill="none" stroke="#9D174D" stroke-width="8" stroke-linecap="round"/>
  <text x="302" y="38" class="lbb" text-anchor="middle" fill="#831843">DCT</text>
  <text x="302" y="72" class="lbs" text-anchor="middle">Aldosterone: ↑Na⁺, ↑K⁺ secr.</text>
  <!-- Collecting Duct -->
  <path d="M364 54 L424 54 Q436 54 436 66 L436 178" fill="none" stroke="#881337" stroke-width="9" stroke-linecap="round"/>
  <text x="450" y="114" class="lbb" text-anchor="start" fill="#881337">Collecting</text>
  <text x="450" y="127" class="lbb" text-anchor="start" fill="#881337">Duct</text>
  <text x="450" y="144" class="lbs" text-anchor="start" fill="#831843">ADH → AQP2</text>
  <text x="450" y="156" class="lbs" text-anchor="start" fill="#831843">H₂O reabs.</text>
  <text x="450" y="176" class="lbs" text-anchor="start" fill="#9D174D">→ Urine</text>
</svg>'''


def make_sarcomere_sliding() -> str:
    return '''<svg viewBox="0 0 540 175" role="img" aria-label="Sarcomere structure showing Z-discs, I-band, A-band, H-zone, M-line, actin and myosin filaments">
  <rect x="2" y="2" width="536" height="171" rx="8" fill="#FFF7F8" stroke="#9D174D" stroke-width="1.2"/>
  <text x="270" y="15" class="lbb" text-anchor="middle" fill="#831843">Sarcomere: Sliding Filament Model (Z-disc to Z-disc)</text>
  <!-- Z discs -->
  <line x1="62" y1="42" x2="62" y2="128" stroke="#881337" stroke-width="5"/>
  <line x1="478" y1="42" x2="478" y2="128" stroke="#881337" stroke-width="5"/>
  <text x="62" y="142" class="lbb" text-anchor="middle" fill="#881337">Z-disc</text>
  <text x="478" y="142" class="lbb" text-anchor="middle" fill="#881337">Z-disc</text>
  <!-- M line -->
  <line x1="270" y1="42" x2="270" y2="122" stroke="#6B7280" stroke-width="1.8" stroke-dasharray="3,2"/>
  <text x="270" y="142" class="lbb" text-anchor="middle" fill="#4B5563">M-line</text>
  <!-- Thin filaments (Actin) -->
  <g stroke="#0F766E" stroke-width="2.6">
    <line x1="64" y1="50" x2="215" y2="50"/>
    <line x1="64" y1="82" x2="215" y2="82"/>
    <line x1="64" y1="114" x2="215" y2="114"/>
    <line x1="325" y1="50" x2="476" y2="50"/>
    <line x1="325" y1="82" x2="476" y2="82"/>
    <line x1="325" y1="114" x2="476" y2="114"/>
  </g>
  <!-- Thick filaments (Myosin) -->
  <g stroke="#9D174D" stroke-width="5.6" stroke-linecap="round">
    <line x1="145" y1="66" x2="395" y2="66"/>
    <line x1="145" y1="98" x2="395" y2="98"/>
  </g>
  <!-- Dimension bars -->
  <line x1="62" y1="38" x2="145" y2="38" stroke="#0F766E" stroke-width="1.5"/>
  <text x="103" y="34" class="lbs" text-anchor="middle" fill="#0F766E">I-band (↓)</text>
  <line x1="145" y1="154" x2="395" y2="154" stroke="#9D174D" stroke-width="1.6"/>
  <text x="270" y="166" class="lbs" text-anchor="middle" fill="#9D174D">A-band (CONSTANT length during contraction)</text>
  <line x1="215" y1="38" x2="325" y2="38" stroke="#BE123C" stroke-width="1.5"/>
  <text x="270" y="34" class="lbs" text-anchor="middle" fill="#BE123C">H-zone (↓ / vanishes)</text>
  <line x1="395" y1="38" x2="478" y2="38" stroke="#0F766E" stroke-width="1.5"/>
  <text x="436" y="34" class="lbs" text-anchor="middle" fill="#0F766E">I-band (↓)</text>
  <!-- Legend -->
  <text x="28" y="68" class="lbs" fill="#0F766E" text-anchor="middle">Actin</text>
  <text x="28" y="100" class="lbs" fill="#9D174D" text-anchor="middle">Myosin</text>
</svg>'''


def make_synapse_action() -> str:
    pc = PlotCanvas(theme='rose', width_in=4.4, height_in=2.3, xlabel='Time (ms)', ylabel='Membrane Potential (mV)')
    t = np.linspace(0, 6, 400)
    # Action potential waveform
    v = np.full_like(t, -70.0)
    mask_up = (t >= 1.2) & (t < 2.0)
    v[mask_up] = -70.0 + 100.0 * np.sin((t[mask_up] - 1.2) / 0.8 * np.pi / 2) ** 1.4
    mask_dn = (t >= 2.0) & (t < 3.4)
    v[mask_dn] = 30.0 - 115.0 * ((t[mask_dn] - 2.0) / 1.4)
    mask_ahp = (t >= 3.4) & (t <= 5.5)
    v[mask_ahp] = -85.0 + 15.0 * (1.0 - np.exp(-(t[mask_ahp] - 3.4) / 0.7))
    # Graded EPSP
    epsp = -70.0 + 12.0 * np.exp(-((t - 1.6) / 0.45) ** 2)
    ax = pc.ax
    ax.plot(t, v, color='#9D174D', lw=2.3, label='Action potential (all-or-none)')
    ax.plot(t, epsp, color='#0F766E', lw=1.6, ls='--', label='Graded EPSP (sub-threshold)')
    ax.axhline(-55, color='#C2410C', lw=1.0, ls=':', label='Threshold (−55 mV)')
    ax.axhline(-70, color='#9CA3AF', lw=0.8, ls='--')
    ax.text(2.0, 35, '+30 mV (Na+ in)', fontsize=6.0, ha='center', color='#9D174D', fontweight='bold')
    ax.text(3.7, -30, 'K+ out (repol.)', fontsize=6.0, ha='left', color='#831843')
    ax.text(4.3, -92, 'Hyperpol. (−85 mV)', fontsize=5.9, ha='center', color='#6B7280')
    ax.set_xlim(0, 6.0)
    ax.set_ylim(-98, 48)
    ax.set_yticks([-70, -55, 0, 30])
    ax.legend(loc='upper right', fontsize=6.1, frameon=True, facecolor='#FFFFFF', framealpha=0.9, edgecolor='#E5E7EB')
    return pc.to_svg(aria_label='Action potential and sub-threshold graded EPSP waveform')


def make_endocrine_axes() -> str:
    f = FlowSpec(theme='rose', rankdir='LR')
    f.node('HYP', 'Hypothalamus\nTRH · CRH · GnRH', highlight=True)
    f.node('ANT', 'Anterior Pituitary\nTSH · ACTH · LH/FSH')
    f.node('TAR', 'Target Gland\nThyroid · Adrenal · Gonad', highlight=True)
    f.node('EFF', 'Physiological Effect\nBMR · Cortisol · Gametes')
    f.edge('HYP', 'ANT', 'portal blood (+)')
    f.edge('ANT', 'TAR', 'tropic hormone (+)')
    f.edge('TAR', 'EFF', 'T₃/T₄ · cortisol · E₂/T')
    f.edge('TAR', 'HYP', 'negative feedback (−)')
    return f.to_svg(aria_label='Hypothalamus-Pituitary-Target negative feedback endocrine axes')


def make_menstrual_cycle() -> str:
    pc = PlotCanvas(theme='rose', width_in=4.6, height_in=2.35, xlabel='Cycle Day', ylabel='Relative Hormone Level')
    d = np.linspace(1, 28, 300)
    lh = 1.2 + 8.5 * np.exp(-((d - 14.0) / 0.85) ** 2)
    fsh = 2.0 + 2.2 * np.exp(-((d - 4.0) / 3.0) ** 2) + 3.4 * np.exp(-((d - 14.0) / 1.0) ** 2)
    e2 = 1.0 + 5.6 * np.exp(-((d - 12.6) / 2.2) ** 2) + 2.8 * np.exp(-((d - 21.5) / 3.2) ** 2)
    prog = 0.4 + 6.4 * np.exp(-((d - 21.5) / 3.4) ** 2)
    ax = pc.ax
    ax.plot(d, lh, color='#9D174D', lw=2.2, label='LH (surge day 14)')
    ax.plot(d, fsh, color='#0F766E', lw=1.7, ls='--', label='FSH')
    ax.plot(d, e2, color='#C2410C', lw=1.8, label='Estrogen (E₂)')
    ax.plot(d, prog, color='#7C3AED', lw=1.9, ls='-.', label='Progesterone (luteal)')
    ax.axvline(14, color='#6B7280', lw=0.9, ls=':')
    ax.text(6.5, 6.0, 'Follicular', fontsize=6.3, ha='center', color='#6B7280')
    ax.text(21.5, 9.8, 'Luteal Phase', fontsize=6.3, ha='center', color='#6B7280')
    ax.text(14.0, 10.3, 'Ovulation', fontsize=6.3, ha='center', color='#9D174D', fontweight='bold')
    ax.set_xlim(1, 28)
    ax.set_ylim(0, 11.4)
    ax.set_xticks([1, 7, 14, 21, 28])
    ax.set_yticks([])
    ax.legend(loc='upper left', fontsize=5.6, frameon=True, facecolor='#FFFFFF', framealpha=0.92, edgecolor='#E5E7EB')
    return pc.to_svg(aria_label='Menstrual cycle hormone profile: FSH, LH surge, Estrogen, and Progesterone')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    heart_wiggers = make_heart_wiggers()
    o2_dissociation = make_o2_dissociation()
    nephron = make_nephron_countercurrent()
    sarcomere = make_sarcomere_sliding()
    synapse_action = make_synapse_action()
    endocrine_axes = make_endocrine_axes()
    menstrual_cycle = make_menstrual_cycle()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-animal-physiology.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_phys_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const heartWiggers = fig({js_str(heart_wiggers)}, String.raw`4-chamber heart valves, conduction pathway (SA → AV → Bundle of His → Purkinje), and ECG P–QRS–T waveform.`)\n")
        f.write(f"export const o2Dissociation = fig({js_str(o2_dissociation)}, String.raw`Sigmoidal Hb–O₂ binding curve vs hyperbolic myoglobin; right-shift (Bohr effect: ↑H⁺, ↑CO₂, ↑2,3-BPG, ↑T) lowers affinity; fetal HbF shifts left.`)\n")
        f.write(f"export const nephronCountercurrent = fig({js_str(nephron)}, String.raw`Nephron segments & countercurrent multiplier: PCT (obligatory reabs.), descending limb (H₂O out), ascending limb (NaCl out), DCT (aldosterone), collecting duct (ADH).`)\n")
        f.write(f"export const sarcomereSliding = fig({js_str(sarcomere)}, String.raw`Sarcomere sliding filament model: during contraction, I-band & H-zone shorten while the A-band stays constant.`)\n")
        f.write(f"export const synapseAction = fig({js_str(synapse_action)}, String.raw`All-or-none action potential (Na⁺ influx depolarization, K⁺ efflux repolarization, after-hyperpolarization) vs sub-threshold graded EPSP.`)\n")
        f.write(f"export const endocrineAxes = {js_str(endocrine_axes)}\n")
        f.write(f"export const menstrualCycle = fig({js_str(menstrual_cycle)}, String.raw`28-day menstrual cycle: mid-cycle LH surge triggers ovulation (~day 14); corpus luteum drives the luteal progesterone peak.`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
