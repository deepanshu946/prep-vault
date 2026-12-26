#!/opt/anaconda3/bin/python3
"""
Generate deterministic vector figures for GATE XL0 Chemistry Ch 09:
Organic Compounds & Functional Groups.
Outputs: tools/notes/sheets/gate_xl/figs/chem-organic-compounds.mjs
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='emerald', rankdir='LR')
    f.node('HC', 'Hydrocarbons\nAlkanes · Alkenes\nAlkynes · Arenes', highlight=True)
    f.node('HA', 'Halides, Alcohols\nPhenols & Ethers\nSN1/SN2 · E1/E2')
    f.node('CB', 'Carbonyls\nAldehydes · Ketones\nAldol · Cannizzaro', highlight=True)
    f.node('CA', 'Carboxylic Acids\n& Derivatives\nEster · Amide · Claisen')
    f.node('AM', 'Amines &\nDiazonium Salts\nSandmeyer · Coupling')
    f.node('BM', 'Biomolecules\nCarbs · Amino Acids\nPeptide Tests')
    f.edge('HC', 'HA', 'HX / X₂ / H₂O')
    f.edge('HA', 'CB', '[O] / PCC / CrO₃')
    f.edge('CB', 'CA', '[O] / Tollens')
    f.edge('CA', 'AM', 'SOCl₂ → NH₃ → Br₂/OH⁻')
    f.edge('CA', 'CB', 'RMgX / LiAlH₄')
    f.edge('CB', 'BM', 'osazone / pI / ninhydrin')
    return f.to_svg(aria_label='Functional group interconversion concept map')


def make_alkene_reactions() -> str:
    f = FlowSpec(theme='emerald', rankdir='TB')
    f.node('ALK', 'Alkene  R–CH=CH–R\'', highlight=True)
    f.node('OZ', 'Ozonolysis\nO₃ / Zn, H₂O\n→ Aldehydes / Ketones')
    f.node('HBO', 'Hydroboration-Oxidation\n1. BH₃·THF  2. H₂O₂/OH⁻\n→ anti-Mark., syn -OH')
    f.node('OMD', 'Oxymercuration\n1. Hg(OAc)₂, H₂O  2. NaBH₄\n→ Mark., no rearr.')
    f.node('OSO', 'syn-Dihydroxylation\nOsO₄ (or cold KMnO₄)\n→ cis-1,2-diol')
    f.node('EPX', 'Epoxidation\nmCPBA (peroxyacid)\n→ syn epoxide ring')
    f.edge('ALK', 'OZ', 'cleavage')
    f.edge('ALK', 'HBO', 'anti-Mark.')
    f.edge('ALK', 'OMD', 'Mark.')
    f.edge('ALK', 'OSO', 'syn diol')
    f.edge('ALK', 'EPX', 'O transfer')
    return f.to_svg(aria_label='Major alkene addition and cleavage reactions')


def make_carbonyl_map() -> str:
    f = FlowSpec(theme='emerald', rankdir='TB')
    f.node('CB', 'Carbonyl Compound\nR–CHO  or  R–CO–R\'', highlight=True)
    f.node('ALD', 'Aldol Condensation\nα-H · dil. OH⁻, Δ\n→ β-hydroxy / α,β-enone')
    f.node('CAN', 'Cannizzaro Reaction\nno α-H · conc. OH⁻\n→ RCOO⁻ + RCH₂OH')
    f.node('CLA', 'Claisen Condensation\nester + α-H · RO⁻\n→ β-keto ester')
    f.node('WIT', 'Wittig\nPh₃P=CHR\n→ alkene')
    f.node('GRG', 'Grignard\nRMgX; H₃O⁺\n→ 2°/3° ROH')
    f.node('RED', 'Deoxygenation\nClemmensen (Zn-Hg/HCl)\nWolff-Kishner (N₂H₄/OH⁻)')
    f.edge('CB', 'ALD', 'α-H + base')
    f.edge('CB', 'CAN', 'no α-H')
    f.edge('CB', 'CLA', 'esters')
    f.edge('CB', 'WIT', 'C=O → C=C')
    f.edge('CB', 'GRG', 'C–C bond')
    f.edge('CB', 'RED', 'C=O → CH₂')
    return f.to_svg(aria_label='Key carbonyl reactions: Aldol, Cannizzaro, Claisen, Wittig, Grignard, Clemmensen/Wolff-Kishner')


def make_amine_diazonium() -> str:
    f = FlowSpec(theme='emerald', rankdir='LR')
    f.node('AMIDE', 'Amide\nRCONH₂')
    f.node('PHTH', 'Gabriel Phthalimide\nK-phthalimide + RX')
    f.node('AM1', '1° Amine\nRNH₂ / ArNH₂', highlight=True)
    f.node('HIN', 'Hinsberg Test\nPhSO₂Cl / NaOH\n1° sol. · 2° insol. · 3° NR')
    f.node('DIA', 'Diazonium Salt\nArN₂⁺Cl⁻\n(NaNO₂/HCl, 0–5°C)', highlight=True)
    f.node('SND', 'Sandmeyer / Gattermann\nCuCl/CuBr/CuCN\n→ ArCl, ArBr, ArCN')
    f.node('AZO', 'Azo Coupling\nPhOH / PhNMe₂\n→ Ar–N=N–Ar dye')
    f.edge('AMIDE', 'AM1', 'Br₂/NaOH\n(−1 C)')
    f.edge('PHTH', 'AM1', 'NH₂NH₂\n(1° only)')
    f.edge('AM1', 'HIN', 'distinguish')
    f.edge('AM1', 'DIA', 'ArNH₂')
    f.edge('DIA', 'SND', '−N₂')
    f.edge('DIA', 'AZO', 'electrophile')
    return f.to_svg(aria_label='Amine synthesis, Hinsberg test, and diazonium salt reactions')


def make_biomolecule_chems() -> str:
    return '''<svg viewBox="0 0 640 205" role="img" aria-label="D-Glucose mutarotation, osazone formation, and peptide chemical tests">
  <rect x="4" y="4" width="632" height="197" rx="8" fill="#F0FBF8" stroke="#0D5C4B" stroke-width="1.2"/>
  <!-- Panel 1: D-Glucose Fischer to Haworth -->
  <rect x="14" y="14" width="318" height="177" rx="6" fill="#FFFFFF" stroke="#0E7C66" stroke-width="1.0"/>
  <text x="173" y="32" font-size="11" font-weight="700" fill="#0D5C4B" text-anchor="middle">D-Glucose: Fischer ↔ Haworth Mutarotation</text>
  <!-- Fischer backbone -->
  <line x1="62" y1="54" x2="62" y2="152" stroke="#1F2937" stroke-width="1.6"/>
  <text x="62" y="49" font-size="9.5" font-weight="700" fill="#1F2937" text-anchor="middle">CHO</text>
  <line x1="46" y1="74" x2="78" y2="74" stroke="#1F2937" stroke-width="1.2"/>
  <text x="42" y="77" font-size="8.5" fill="#1F2937" text-anchor="end">H</text>
  <text x="82" y="77" font-size="8.5" fill="#0D5C4B" text-anchor="start">OH</text>
  <line x1="46" y1="94" x2="78" y2="94" stroke="#1F2937" stroke-width="1.2"/>
  <text x="42" y="97" font-size="8.5" fill="#0D5C4B" text-anchor="end">OH</text>
  <text x="82" y="97" font-size="8.5" fill="#1F2937" text-anchor="start">H</text>
  <line x1="46" y1="114" x2="78" y2="114" stroke="#1F2937" stroke-width="1.2"/>
  <text x="42" y="117" font-size="8.5" fill="#1F2937" text-anchor="end">H</text>
  <text x="82" y="117" font-size="8.5" fill="#0D5C4B" text-anchor="start">OH</text>
  <line x1="46" y1="134" x2="78" y2="134" stroke="#1F2937" stroke-width="1.2"/>
  <text x="42" y="137" font-size="8.5" fill="#1F2937" text-anchor="end">H</text>
  <text x="82" y="137" font-size="8.5" fill="#B45309" font-weight="700" text-anchor="start">OH (C5)</text>
  <text x="62" y="164" font-size="8.5" font-weight="700" fill="#1F2937" text-anchor="middle">CH₂OH</text>
  <!-- Equilibrium arrows -->
  <text x="128" y="96" font-size="11" fill="#0D5C4B" text-anchor="middle">⇌</text>
  <text x="128" y="109" font-size="7.5" fill="#374151" text-anchor="middle">eq. +52.7°</text>
  <!-- Haworth Pyranose Ring -->
  <polygon points="182,110 212,78 262,78 286,110 262,140 212,140" fill="#ECFDF5" stroke="#0D5C4B" stroke-width="1.6"/>
  <circle cx="262" cy="78" r="8" fill="#FFFFFF" stroke="#FFFFFF"/>
  <text x="262" y="81" font-size="10" font-weight="700" fill="#B45309" text-anchor="middle">O</text>
  <text x="289" y="100" font-size="8" font-weight="700" fill="#1F2937">C1</text>
  <text x="284" y="120" font-size="7.5" fill="#0D5C4B">α: OH dn</text>
  <text x="284" y="131" font-size="7.5" fill="#B45309">β: OH up</text>
  <text x="206" y="70" font-size="8" font-weight="700" fill="#1F2937" text-anchor="middle">CH₂OH</text>
  <text x="236" y="162" font-size="8.2" fill="#374151" text-anchor="middle">α (+112°) : β (+18.7°) ≈ 36 : 64</text>
  <!-- Osazone callout -->
  <rect x="24" y="170" width="298" height="16" rx="3" fill="#ECFDF5"/>
  <text x="173" y="181" font-size="8" font-weight="600" fill="#0D5C4B" text-anchor="middle">3 PhNHNH₂ → Osazone (C1 &amp; C2): Glucose = Mannose = Fructose</text>

  <!-- Panel 2: Peptide & Amino Acid Tests -->
  <rect x="342" y="14" width="284" height="177" rx="6" fill="#FFFFFF" stroke="#0E7C66" stroke-width="1.0"/>
  <text x="484" y="32" font-size="11" font-weight="700" fill="#0D5C4B" text-anchor="middle">Peptide &amp; Amino Acid Identification Tests</text>
  <!-- Ninhydrin -->
  <rect x="354" y="44" width="260" height="38" rx="4" fill="#F0FBF8" stroke="#0E7C66" stroke-width="0.9"/>
  <text x="364" y="59" font-size="9.5" font-weight="700" fill="#0D5C4B">Ninhydrin Test</text>
  <text x="364" y="73" font-size="8.2" fill="#374151">1° α-amino acids → Ruhemann's purple (570 nm); Proline → yellow</text>
  <!-- Sanger -->
  <rect x="354" y="90" width="260" height="38" rx="4" fill="#FFFBEB" stroke="#B45309" stroke-width="0.9"/>
  <text x="364" y="105" font-size="9.5" font-weight="700" fill="#B45309">Sanger's Reagent (FDNB)</text>
  <text x="364" y="119" font-size="8.2" fill="#374151">2,4-Dinitrofluorobenzene → tags N-terminal AA (destroys peptide)</text>
  <!-- Edman -->
  <rect x="354" y="136" width="260" height="38" rx="4" fill="#ECFDF5" stroke="#0D5C4B" stroke-width="0.9"/>
  <text x="364" y="151" font-size="9.5" font-weight="700" fill="#0D5C4B">Edman Degradation (PITC)</text>
  <text x="364" y="165" font-size="7.6" fill="#374151">Ph–N=C=S → PTH–AA (N-term); keeps chain intact</text>
</svg>'''


def make_halide_alcohol_svg() -> str:
    return '''<svg viewBox="0 0 600 132" role="img" aria-label="Lucas test reactivity and Victor Meyer color code for alcohols">
  <rect x="4" y="4" width="592" height="124" rx="8" fill="#F0FBF8" stroke="#0D5C4B" stroke-width="1.2"/>
  <text x="300" y="24" font-size="11" font-weight="700" fill="#0D5C4B" text-anchor="middle">Alcohol Differentiation: Lucas Test (conc. HCl / anh. ZnCl₂) &amp; Victor Meyer Test</text>
  <!-- 3° -->
  <rect x="18" y="36" width="176" height="78" rx="6" fill="#FFFFFF" stroke="#0D5C4B" stroke-width="1.2"/>
  <text x="106" y="54" font-size="10.5" font-weight="700" fill="#0D5C4B" text-anchor="middle">3° Alcohol (R₃COH)</text>
  <text x="106" y="72" font-size="8.8" fill="#1F2937" text-anchor="middle">Lucas: Immediate turbidity</text>
  <text x="106" y="86" font-size="8.2" fill="#374151" text-anchor="middle">(fast SN1 carbocation)</text>
  <text x="106" y="103" font-size="8.8" font-weight="700" fill="#6B7280" text-anchor="middle">Victor Meyer: Colorless</text>
  <!-- 2° -->
  <rect x="212" y="36" width="176" height="78" rx="6" fill="#FFFFFF" stroke="#0E7C66" stroke-width="1.2"/>
  <text x="300" y="54" font-size="10.5" font-weight="700" fill="#0E7C66" text-anchor="middle">2° Alcohol (R₂CHOH)</text>
  <text x="300" y="72" font-size="8.8" fill="#1F2937" text-anchor="middle">Lucas: Turbidity in 5–10 min</text>
  <text x="300" y="86" font-size="8.2" fill="#374151" text-anchor="middle">(moderate SN1 rate)</text>
  <text x="300" y="103" font-size="8.8" font-weight="700" fill="#1D4ED8" text-anchor="middle">Victor Meyer: Blue (pseudonitrole)</text>
  <!-- 1° -->
  <rect x="406" y="36" width="176" height="78" rx="6" fill="#FFFFFF" stroke="#B45309" stroke-width="1.2"/>
  <text x="494" y="54" font-size="10.5" font-weight="700" fill="#B45309" text-anchor="middle">1° Alcohol (RCH₂OH)</text>
  <text x="494" y="72" font-size="8.8" fill="#1F2937" text-anchor="middle">Lucas: No turbidity (RT)</text>
  <text x="494" y="86" font-size="8.2" fill="#374151" text-anchor="middle">(only on heating)</text>
  <text x="494" y="103" font-size="8.8" font-weight="700" fill="#B91C1C" text-anchor="middle">Victor Meyer: Blood Red</text>
</svg>'''


def make_chem_tests_flow() -> str:
    f = FlowSpec(theme='emerald', rankdir='TB')
    f.node('UNK', 'Unknown\nCarbonyl', highlight=True)
    f.node('DNP', '2,4-DNP\nOrange/Yellow ppt\n→ C=O confirmed')
    f.node('TOL', 'Tollens Test\nAg(NH₃)₂⁺\nSilver mirror')
    f.node('FEH', 'Fehling Test\nCu²⁺/tartrate\nRed Cu₂O ppt')
    f.node('IOD', 'Iodoform Test\nI₂ / NaOH\nYellow CHI₃')
    f.edge('UNK', 'DNP', 'all C=O')
    f.edge('DNP', 'TOL', '+: aldehyde')
    f.edge('TOL', 'FEH', '−: ArCHO')
    f.edge('DNP', 'IOD', 'CH₃CO– or\nCH₃CH(OH)–')
    return f.to_svg(aria_label='Qualitative test decision flow for carbonyl compounds')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'chem-organic-compounds.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_corgc_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(make_concept_map())}\n")
        f.write(f"export const alkeneReactions = fig({js_str(make_alkene_reactions())}, String.raw`Core alkene reactions: cleavage, Markovnikov vs anti-Markovnikov hydration, syn-dihydroxylation, and epoxidation.`)\n")
        f.write(f"export const carbonylMap = fig({js_str(make_carbonyl_map())}, String.raw`Carbonyl reaction hub: C–C bond forming (Aldol, Claisen, Wittig, Grignard), disproportionation (Cannizzaro), and deoxygenation.`)\n")
        f.write(f"export const amineDiazonium = fig({js_str(make_amine_diazonium())}, String.raw`Amine synthesis (Hoffmann −1 C, Gabriel 1° only), Hinsberg test, and aryl diazonium substitutions/coupling.`)\n")
        f.write(f"export const biomoleculeChems = fig({js_str(make_biomolecule_chems())}, String.raw`D-Glucose mutarotation (Fischer ↔ Haworth), osazone equivalence, and N-terminal/amino-acid identification tests.`)\n")
        f.write(f"export const halideAlcoholSvg = fig({js_str(make_halide_alcohol_svg())}, String.raw`Alcohol differentiation via Lucas turbidity rate (3° &gt; 2° &gt; 1°) and Victor Meyer color code.`)\n")
        f.write(f"export const chemTestsFlow = fig({js_str(make_chem_tests_flow())}, String.raw`Decision flow for distinguishing aldehydes, ketones, and methyl ketones using 2,4-DNP, Tollens, Fehling, and iodoform tests.`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
