#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL0 Chemistry Ch 08:
Organic Chemistry: Structure & Mechanisms (chem/organic-basics).
Outputs: tools/notes/sheets/gate_xl/figs/chem-organic-basics.mjs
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
    f.node('E', 'Electronic Effects\nI · M/R · H\npKa & Basicity', highlight=True)
    f.node('I', 'Intermediates\nC⁺ · C⁻ · R• · :CR₂\nStability Order')
    f.node('S', 'Stereochemistry\nR/S · E/Z · Meso\nConformers', highlight=True)
    f.node('A', 'Aromaticity\nHückel 4n+2\nAnti vs Non-Arom.')
    f.node('M', 'Mechanisms\nSN1/SN2 · E1/E2\nNGP · Add. · EAS', highlight=True)
    f.edge('E', 'I', 'stabilizes')
    f.edge('I', 'M', 'drives rate')
    f.edge('S', 'M', 'controls path')
    f.edge('A', 'M', 'EAS vs add.')
    return f.to_svg(aria_label='Concept map linking electronic effects, intermediates, stereochemistry, aromaticity, and organic mechanisms')


def make_newman_chair() -> str:
    return '''<svg viewBox="0 0 640 205" role="img" aria-label="Butane Newman conformational energy profile and cyclohexane chair flip">
  <rect x="4" y="4" width="632" height="197" rx="6" fill="#F2F9F6" stroke="#0E6B53" stroke-width="1.2"/>

  <!-- Left panel: Newman energy profile -->
  <text x="165" y="23" class="lbb" text-anchor="middle" fill="#0B4F3E">Butane Torsional Energy vs Dihedral Angle (θ)</text>
  <!-- Axes -->
  <line x1="36" y1="158" x2="306" y2="158" stroke="#1E3A32" stroke-width="1.2"/>
  <line x1="36" y1="158" x2="36" y2="38" stroke="#1E3A32" stroke-width="1.2"/>
  <text x="20" y="96" class="lbs" text-anchor="middle" transform="rotate(-90 20 96)">E (kJ/mol)</text>
  <!-- Curve: 0° fully eclipsed (high), 60° gauche (3.8), 120° eclipsed (16), 180° anti (0), 240° eclipsed (16), 300° gauche (3.8), 360° fully eclipsed (19) -->
  <path d="M 46,48 C 62,48 72,132 88,132 C 104,132 114,68 130,68 C 146,68 156,148 172,148 C 188,148 198,68 214,68 C 230,68 240,132 256,132 C 272,132 282,48 298,48"
        fill="none" stroke="#0E6B53" stroke-width="2.2"/>
  <!-- Key points -->
  <circle cx="46" cy="48" r="3.4" fill="#B45309"/>
  <circle cx="88" cy="132" r="3.4" fill="#0E6B53"/>
  <circle cx="130" cy="68" r="3.4" fill="#B45309"/>
  <circle cx="172" cy="148" r="3.8" fill="#0B4F3E"/>
  <circle cx="214" cy="68" r="3.4" fill="#B45309"/>
  <circle cx="256" cy="132" r="3.4" fill="#0E6B53"/>
  <circle cx="298" cy="48" r="3.4" fill="#B45309"/>
  <!-- Labels -->
  <text x="46" y="39" class="lbs" text-anchor="middle" fill="#B45309">19</text>
  <text x="88" y="124" class="lbs" text-anchor="middle">Gauche</text>
  <text x="88" y="143" class="lbs" text-anchor="middle" fill="#0E6B53">3.8</text>
  <text x="130" y="59" class="lbs" text-anchor="middle" fill="#B45309">Ecl. (16)</text>
  <text x="172" y="139" class="lbb" text-anchor="middle" fill="#0B4F3E">Anti (0)</text>
  <text x="214" y="59" class="lbs" text-anchor="middle" fill="#B45309">Ecl. (16)</text>
  <text x="256" y="124" class="lbs" text-anchor="middle">Gauche</text>
  <text x="298" y="39" class="lbs" text-anchor="middle" fill="#B45309">19</text>
  <!-- x-ticks -->
  <text x="46" y="170" class="lbs" text-anchor="middle">0°</text>
  <text x="88" y="170" class="lbs" text-anchor="middle">60°</text>
  <text x="130" y="170" class="lbs" text-anchor="middle">120°</text>
  <text x="172" y="170" class="lbs" text-anchor="middle">180°</text>
  <text x="214" y="170" class="lbs" text-anchor="middle">240°</text>
  <text x="256" y="170" class="lbs" text-anchor="middle">300°</text>
  <text x="298" y="170" class="lbs" text-anchor="middle">360°</text>
  <text x="172" y="187" class="lbs" text-anchor="middle" fill="#3B5B50">Anti (θ=180°) most stable; syn-periplanar (0°) highest energy</text>

  <!-- Divider -->
  <line x1="326" y1="18" x2="326" y2="188" stroke="#A7D4C5" stroke-width="1.2" stroke-dasharray="4,3"/>

  <!-- Right panel: Cyclohexane Chair Flip -->
  <text x="482" y="23" class="lbb" text-anchor="middle" fill="#0B4F3E">Cyclohexane Chair Flip (ax ⇌ eq)</text>

  <!-- Chair 1 (left) -->
  <polygon points="354,116 382,92 426,102 454,78 426,126 382,116" fill="none" stroke="none"/>
  <polyline points="356,118 386,92 426,100 452,78 422,126 382,118 356,118" fill="#E3F3ED" stroke="#0E6B53" stroke-width="2" stroke-linejoin="round"/>
  <!-- Axial UP substituent on C1 (452,78) -->
  <line x1="452" y1="78" x2="452" y2="48" stroke="#B45309" stroke-width="2.2"/>
  <circle cx="452" cy="48" r="3.2" fill="#B45309"/>
  <text x="452" y="40" class="lbb" text-anchor="middle" fill="#B45309">R (ax)</text>
  <!-- Equatorial DOWN H -->
  <line x1="452" y1="78" x2="474" y2="86" stroke="#475569" stroke-width="1.3"/>
  <text x="478" y="89" class="lbs" fill="#475569">H (eq)</text>
  <!-- Axial 1,3-diaxial clash marker -->
  <line x1="386" y1="92" x2="386" y2="62" stroke="#B45309" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="386" y="56" class="lbs" text-anchor="middle" fill="#B45309">H</text>
  <line x1="391" y1="62" x2="446" y2="50" stroke="#DC2626" stroke-width="1.1" stroke-dasharray="2,2"/>
  <text x="418" y="50" class="lbs" text-anchor="middle" fill="#DC2626">1,3-diaxial</text>
  <text x="404" y="148" class="lbs" text-anchor="middle" fill="#B45309">Less stable (higher E)</text>

  <!-- Equilibrium arrow -->
  <line x1="472" y1="112" x2="506" y2="112" stroke="#0B4F3E" stroke-width="1.5"/>
  <polygon points="506,112 500,108 500,116" fill="#0B4F3E"/>
  <line x1="506" y1="120" x2="472" y2="120" stroke="#0B4F3E" stroke-width="1.5"/>
  <polygon points="472,120 478,116 478,124" fill="#0B4F3E"/>
  <text x="489" y="106" class="lbs" text-anchor="middle">ring</text>
  <text x="489" y="133" class="lbs" text-anchor="middle">flip</text>

  <!-- Chair 2 (right) -->
  <polyline points="518,86 544,114 584,106 614,130 584,82 544,90 518,86" fill="#E3F3ED" stroke="#0E6B53" stroke-width="2" stroke-linejoin="round"/>
  <!-- Equatorial UP substituent on C1 (614,130) -->
  <line x1="614" y1="130" x2="626" y2="112" stroke="#0E6B53" stroke-width="2.2"/>
  <circle cx="626" cy="112" r="3.2" fill="#0E6B53"/>
  <text x="615" y="102" class="lbb" text-anchor="middle" fill="#0E6B53">R (eq)</text>
  <!-- Axial DOWN H -->
  <line x1="614" y1="130" x2="614" y2="156" stroke="#475569" stroke-width="1.3"/>
  <text x="614" y="166" class="lbs" text-anchor="middle" fill="#475569">H (ax)</text>
  <text x="566" y="148" class="lbs" text-anchor="middle" fill="#0E6B53">More stable (eq)</text>

  <text x="482" y="187" class="lbs" text-anchor="middle" fill="#3B5B50">Up stays UP &amp; down stays DOWN; ax ⇌ eq interconverts; bulky −t-Bu locks in eq</text>
</svg>'''


def make_sn1_sn2_energy() -> str:
    return '''<svg viewBox="0 0 640 205" role="img" aria-label="Potential energy diagram comparing SN2 concerted one-step transition state and SN1 two-step carbocation intermediate">
  <rect x="4" y="4" width="632" height="197" rx="6" fill="#F2F9F6" stroke="#0E6B53" stroke-width="1.2"/>
  <text x="320" y="23" class="lbb" text-anchor="middle" fill="#0B4F3E">Potential Energy Profile: SN2 (1-Step Concerted) vs SN1 (2-Step via R⁺)</text>

  <!-- Axes -->
  <line x1="60" y1="168" x2="606" y2="168" stroke="#1E3A32" stroke-width="1.3"/>
  <line x1="60" y1="168" x2="60" y2="34" stroke="#1E3A32" stroke-width="1.3"/>
  <text x="26" y="102" class="lbs" text-anchor="middle" transform="rotate(-90 26 102)">Free Energy (G)</text>
  <text x="333" y="189" class="lbs" text-anchor="middle">Reaction Coordinate</text>

  <!-- SN2 curve (solid emerald) -->
  <path d="M 80,128 C 145,128 215,52 318,52 C 420,52 485,146 584,146" fill="none" stroke="#0E6B53" stroke-width="2.5"/>
  <circle cx="318" cy="52" r="4" fill="#0E6B53"/>
  <text x="318" y="41" class="lbb" text-anchor="middle" fill="#0B4F3E">TS‡ (SN2 concerted)</text>

  <!-- SN1 curve (dashed amber) -->
  <path d="M 80,128 C 130,128 168,42 214,42 C 258,42 284,116 328,116 C 372,116 402,74 446,74 C 492,74 528,146 584,146" fill="none" stroke="#B45309" stroke-width="2.3" stroke-dasharray="6,3.5"/>
  <circle cx="214" cy="42" r="4" fill="#B45309"/>
  <text x="190" y="34" class="lbs" text-anchor="end" fill="#92400E">TS₁‡ (RDS: C–X breaks)</text>

  <circle cx="328" cy="116" r="4" fill="#B45309"/>
  <text x="328" y="135" class="lbs" text-anchor="middle" fill="#92400E">R⁺ intermediate (sp² planar)</text>

  <circle cx="446" cy="74" r="4" fill="#B45309"/>
  <text x="456" y="94" class="lbs" text-anchor="start" fill="#92400E">TS₂‡ (Nu⁻ attacks)</text>

  <!-- Reactants / Products -->
  <text x="80" y="146" class="lbb" text-anchor="middle" fill="#1E3A32">R–X</text>
  <text x="584" y="162" class="lbb" text-anchor="middle" fill="#1E3A32">R–Nu</text>

  <!-- Legend -->
  <rect x="470" y="32" width="152" height="36" rx="4" fill="#FFFFFF" stroke="#A7D4C5" stroke-width="1"/>
  <line x1="480" y1="45" x2="508" y2="45" stroke="#0E6B53" stroke-width="2.4"/>
  <text x="514" y="48" class="lbs" fill="#0B4F3E">SN2 (1-step)</text>
  <line x1="480" y1="59" x2="508" y2="59" stroke="#B45309" stroke-width="2.2" stroke-dasharray="5,3"/>
  <text x="514" y="62" class="lbs" fill="#92400E">SN1 (2-step)</text>
</svg>'''


def make_sub_elim_decision() -> str:
    f = FlowSpec(theme='emerald', rankdir='TB')
    f.node('SUB', 'Substrate Class (R–X)')
    f.node('M1', 'CH₃ or 1° Halide\nLow steric hindrance')
    f.node('M2', '2° Halide\nBorderline — reagent decides')
    f.node('M3', '3° Halide / Allylic / Benzylic\nStable R⁺, bulky')
    f.node('R1', 'SN2 (polar aprotic)\nStrong Nu⁻, weak base', highlight=True)
    f.node('R2', 'E2 (bulky base)\nt-BuO⁻ / DBU → Hofmann', highlight=True)
    f.node('R3', 'SN2: strong Nu⁻/weak base\nE2: strong base / heat', highlight=True)
    f.node('R4', 'SN1 / E1 (weak Nu⁻/base)\nPolar protic, solvolysis', highlight=True)
    f.node('R5', 'E2 exclusively\nStrong base (no SN2 on 3°!)', highlight=True)
    f.edge('SUB', 'M1', 'unhindered')
    f.edge('SUB', 'M2', 'moderate')
    f.edge('SUB', 'M3', 'hindered')
    f.edge('M1', 'R1', 'CN⁻, I⁻, N₃⁻')
    f.edge('M1', 'R2', 't-BuO⁻')
    f.edge('M2', 'R3', 'check base/Δ')
    f.edge('M3', 'R4', 'H₂O / EtOH')
    f.edge('M3', 'R5', 'EtO⁻ / t-BuO⁻')
    return f.to_svg(aria_label='Decision tree for SN2, SN1, E2, and E1 competition by substrate and reagent')


def make_aromaticity_grid() -> str:
    return '''<svg viewBox="0 0 640 165" role="img" aria-label="Huckel aromaticity classification: 4n+2 aromatic, 4n antiaromatic, and non-aromatic examples">
  <rect x="4" y="4" width="632" height="157" rx="6" fill="#F2F9F6" stroke="#0E6B53" stroke-width="1.2"/>

  <!-- Column 1: Aromatic -->
  <rect x="14" y="14" width="196" height="137" rx="5" fill="#E3F3ED" stroke="#0E6B53" stroke-width="1.3"/>
  <text x="112" y="32" class="lbb" text-anchor="middle" fill="#0B4F3E">AROMATIC (4n + 2 π e⁻)</text>
  <text x="112" y="46" class="lbs" text-anchor="middle" fill="#0E6B53">Cyclic · Planar · Fully Conj.</text>
  <!-- Benzene hexagon -->
  <polygon points="50,74 68,64 86,74 86,94 68,104 50,94" fill="none" stroke="#0B4F3E" stroke-width="1.8"/>
  <circle cx="68" cy="84" r="10" fill="none" stroke="#0E6B53" stroke-width="1.3" stroke-dasharray="3,2"/>
  <text x="68" y="120" class="lb" text-anchor="middle">Benzene</text>
  <text x="68" y="133" class="lbs" text-anchor="middle">6 π (n=1)</text>
  <!-- Cp anion pentagon -->
  <polygon points="152,65 170,79 163,100 141,100 134,79" fill="none" stroke="#0B4F3E" stroke-width="1.8"/>
  <circle cx="152" cy="86" r="8" fill="none" stroke="#0E6B53" stroke-width="1.2"/>
  <text x="169" y="71" class="lbb" fill="#0B4F3E">−</text>
  <text x="152" y="120" class="lb" text-anchor="middle">Cp⁻ anion</text>
  <text x="152" y="133" class="lbs" text-anchor="middle">6 π (n=1)</text>
  <text x="112" y="146" class="lbs" text-anchor="middle" fill="#0B4F3E">Also: C₃H₃⁺ (2π), C₇H₇⁺ (6π)</text>

  <!-- Column 2: Antiaromatic -->
  <rect x="222" y="14" width="196" height="137" rx="5" fill="#FEF2F2" stroke="#B91C1C" stroke-width="1.3"/>
  <text x="320" y="32" class="lbb" text-anchor="middle" fill="#991B1B">ANTIAROMATIC (4n π e⁻)</text>
  <text x="320" y="46" class="lbs" text-anchor="middle" fill="#B91C1C">Cyclic · Planar · Fully Conj.</text>
  <!-- Cyclobutadiene -->
  <rect x="260" y="68" width="34" height="34" fill="none" stroke="#991B1B" stroke-width="1.8"/>
  <line x1="264" y1="73" x2="290" y2="73" stroke="#991B1B" stroke-width="1.4"/>
  <line x1="264" y1="97" x2="290" y2="97" stroke="#991B1B" stroke-width="1.4"/>
  <text x="277" y="120" class="lb" text-anchor="middle">C₄H₄</text>
  <text x="277" y="133" class="lbs" text-anchor="middle">4 π (n=1)</text>
  <!-- Cp cation -->
  <polygon points="362,65 380,79 373,100 351,100 344,79" fill="none" stroke="#991B1B" stroke-width="1.8"/>
  <line x1="349" y1="81" x2="354" y2="96" stroke="#991B1B" stroke-width="1.3"/>
  <line x1="375" y1="81" x2="370" y2="96" stroke="#991B1B" stroke-width="1.3"/>
  <text x="379" y="71" class="lbb" fill="#991B1B">+</text>
  <text x="362" y="120" class="lb" text-anchor="middle">Cp⁺ cation</text>
  <text x="362" y="133" class="lbs" text-anchor="middle">4 π (n=1)</text>
  <text x="320" y="146" class="lbs" text-anchor="middle" fill="#991B1B">Destabilized; also C₃H₃⁻ (4π)</text>

  <!-- Column 3: Non-aromatic -->
  <rect x="430" y="14" width="196" height="137" rx="5" fill="#FFFBEB" stroke="#B45309" stroke-width="1.3"/>
  <text x="528" y="32" class="lbb" text-anchor="middle" fill="#92400E">NON-AROMATIC</text>
  <text x="528" y="46" class="lbs" text-anchor="middle" fill="#B45309">Non-planar or sp³ break</text>
  <!-- COT tub -->
  <polyline points="452,92 468,78 492,78 508,92 496,102 464,102 452,92" fill="none" stroke="#92400E" stroke-width="1.8"/>
  <line x1="468" y1="82" x2="492" y2="82" stroke="#92400E" stroke-width="1.3"/>
  <line x1="464" y1="98" x2="496" y2="98" stroke="#92400E" stroke-width="1.3"/>
  <text x="480" y="120" class="lb" text-anchor="middle">COT (C₈H₈)</text>
  <text x="480" y="133" class="lbs" text-anchor="middle">8 π, tub shape</text>
  <!-- Cyclohexadiene -->
  <polygon points="552,74 570,64 588,74 588,94 570,104 552,94" fill="none" stroke="#92400E" stroke-width="1.8"/>
  <line x1="556" y1="76" x2="570" y2="68" stroke="#92400E" stroke-width="1.3"/>
  <line x1="584" y1="77" x2="584" y2="92" stroke="#92400E" stroke-width="1.3"/>
  <circle cx="570" cy="104" r="3" fill="#B45309"/>
  <text x="570" y="120" class="lb" text-anchor="middle">1,3-CHD</text>
  <text x="570" y="133" class="lbs" text-anchor="middle">sp³ C breaks conj.</text>
  <text x="528" y="146" class="lbs" text-anchor="middle" fill="#92400E">Ordinary alkene-like stability</text>
</svg>'''


def make_eas_directing() -> str:
    return '''<svg viewBox="0 0 640 165" role="img" aria-label="Electrophilic aromatic substitution: ortho-para activating versus meta deactivating resonance patterns">
  <rect x="4" y="4" width="632" height="157" rx="6" fill="#F2F9F6" stroke="#0E6B53" stroke-width="1.2"/>

  <!-- Left: EDG (o/p director) -->
  <rect x="14" y="14" width="298" height="137" rx="5" fill="#E3F3ED" stroke="#0E6B53" stroke-width="1.3"/>
  <text x="163" y="32" class="lbb" text-anchor="middle" fill="#0B4F3E">EDG: Ortho / Para Director (+M / +I)</text>
  <!-- Benzene + OMe -->
  <polygon points="108,74 134,59 160,74 160,104 134,119 108,104" fill="#FFFFFF" stroke="#0B4F3E" stroke-width="1.8"/>
  <circle cx="134" cy="89" r="15" fill="none" stroke="#0E6B53" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="134" y1="59" x2="134" y2="44" stroke="#0B4F3E" stroke-width="1.8"/>
  <text x="134" y="42" class="lbb" text-anchor="middle" fill="#0B4F3E">:OCH₃</text>
  <!-- δ- badges at o, o, p -->
  <circle cx="105" cy="72" r="9" fill="#0E6B53"/>
  <text x="105" y="75" class="lbs" text-anchor="middle" fill="#FFFFFF">δ−</text>
  <circle cx="163" cy="72" r="9" fill="#0E6B53"/>
  <text x="163" y="75" class="lbs" text-anchor="middle" fill="#FFFFFF">δ−</text>
  <circle cx="134" cy="121" r="9" fill="#0E6B53"/>
  <text x="134" y="124" class="lbs" text-anchor="middle" fill="#FFFFFF">δ−</text>
  <!-- Explanation -->
  <text x="242" y="66" class="lb" text-anchor="middle" fill="#0B4F3E">Resonance pushes</text>
  <text x="242" y="80" class="lb" text-anchor="middle" fill="#0B4F3E">e⁻ to ortho &amp; para</text>
  <text x="242" y="100" class="lbs" text-anchor="middle" fill="#3B5B50">−OH, −OR, −NH₂,</text>
  <text x="242" y="113" class="lbs" text-anchor="middle" fill="#3B5B50">−R (activating)</text>
  <text x="242" y="130" class="lbs" text-anchor="middle" fill="#B45309">−F/Cl/Br/I: o/p deact.</text>

  <!-- Right: EWG (meta director) -->
  <rect x="328" y="14" width="298" height="137" rx="5" fill="#FEF2F2" stroke="#B91C1C" stroke-width="1.3"/>
  <text x="477" y="32" class="lbb" text-anchor="middle" fill="#991B1B">EWG: Meta Director (−M / −I)</text>
  <!-- Benzene + NO2 -->
  <polygon points="422,74 448,59 474,74 474,104 448,119 422,104" fill="#FFFFFF" stroke="#991B1B" stroke-width="1.8"/>
  <circle cx="448" cy="89" r="15" fill="none" stroke="#B91C1C" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="448" y1="59" x2="448" y2="44" stroke="#991B1B" stroke-width="1.8"/>
  <text x="448" y="42" class="lbb" text-anchor="middle" fill="#991B1B">−NO₂</text>
  <!-- δ+ badges at o, o, p -->
  <circle cx="419" cy="72" r="9" fill="#B91C1C"/>
  <text x="419" y="75" class="lbs" text-anchor="middle" fill="#FFFFFF">δ+</text>
  <circle cx="477" cy="72" r="9" fill="#B91C1C"/>
  <text x="477" y="75" class="lbs" text-anchor="middle" fill="#FFFFFF">δ+</text>
  <circle cx="448" cy="121" r="9" fill="#B91C1C"/>
  <text x="448" y="124" class="lbs" text-anchor="middle" fill="#FFFFFF">δ+</text>
  <!-- Explanation -->
  <text x="556" y="66" class="lb" text-anchor="middle" fill="#991B1B">o/p attack puts +</text>
  <text x="556" y="80" class="lb" text-anchor="middle" fill="#991B1B">next to EWG (bad!)</text>
  <text x="556" y="100" class="lbs" text-anchor="middle" fill="#7F1D1D">−NO₂, −CN, −SO₃H,</text>
  <text x="556" y="113" class="lbs" text-anchor="middle" fill="#7F1D1D">−CHO, −COR, −CF₃</text>
  <text x="556" y="130" class="lbs" text-anchor="middle" fill="#991B1B">Meta σ-complex favored</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    newman_chair = make_newman_chair()
    sn1_sn2_energy = make_sn1_sn2_energy()
    sub_elim_decision = make_sub_elim_decision()
    aromaticity_grid = make_aromaticity_grid()
    eas_directing = make_eas_directing()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'chem-organic-basics.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_corgb_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const newmanChair = fig({js_str(newman_chair)}, String.raw`Left: butane torsional energy profile showing anti ($180^\\circ$) global minimum and gauche ($60^\\circ/300^\\circ$). Right: cyclohexane chair flip interconverting axial and equatorial bonds.`)\n")
        f.write(f"export const sn1Sn2Energy = fig({js_str(sn1_sn2_energy)}, String.raw`Potential energy comparison: $\\mathrm{{S_N2}}$ proceeds through one concerted $\\mathrm{{TS^\\ddagger}}$ (bimolecular rate), while $\\mathrm{{S_N1}}$ forms a planar $R^+$ intermediate via rate-determining $\\mathrm{{TS_1^\\ddagger}}$.`)\n")
        f.write(f"export const subElimDecision = fig({js_str(sub_elim_decision)}, String.raw`Quick $\\mathrm{{S_N2/S_N1/E2/E1}}$ decision tree based on substrate class, nucleophile/base strength, and solvent.`)\n")
        f.write(f"export const aromaticityGrid = fig({js_str(aromaticity_grid)}, String.raw`Hückel classification: aromatic ($4n+2\\,\\pi$), antiaromatic ($4n\\,\\pi$, planar conjugated), and non-aromatic (non-planar or $sp^3$-interrupted).`)\n")
        f.write(f"export const easDirecting = fig({js_str(eas_directing)}, String.raw`EAS orientation: EDGs stabilize $o/p$ $\\sigma$-complexes (activating; halogens are $o/p$ deactivating), whereas EWGs destabilize $o/p$ and direct meta.`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
