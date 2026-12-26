#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Zoology Ch 01:
Animal Diversity & Behaviour (bio/animal-diversity-behaviour).
Outputs: tools/notes/sheets/gate_xl/figs/bio-animal-diversity-behaviour.mjs
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='rose', rankdir='LR')
    f.node('BP', 'Body Plan\nSymmetry · Germ Layers\nCoelom · Segmentation', highlight=True)
    f.node('INV', 'Invertebrates\nPorifera → Echinodermata\nLarvae & Organs')
    f.node('CH', 'Chordates\nNotochord · Nerve Cord\nHeart & Endothermy', highlight=True)
    f.node('ETH', 'Ethology\nTinbergen’s 4 Qs\nInnate vs Learned')
    f.node('BE', 'Behavioural Ecology\nHamilton rB > C\nForaging · ESS · Mating', highlight=True)
    f.edge('BP', 'INV', 'phylogeny')
    f.edge('INV', 'CH', 'deuterostomes')
    f.edge('CH', 'ETH', 'neural control')
    f.edge('ETH', 'BE', 'fitness & selection')
    return f.to_svg(aria_label='Concept map for Animal Diversity and Behaviour')


def make_metazoan_phylogeny() -> str:
    f = FlowSpec(theme='rose', rankdir='LR')
    f.node('MET', 'Metazoa\n(Multicellular)', highlight=True)
    f.node('POR', 'Porifera\n(Parazoa: no true tissues)')
    f.node('EUM', 'Eumetazoa\n(True tissues)')
    f.node('CNI', 'Cnidaria / Ctenophora\n(Radiata · Diploblastic)')
    f.node('BIL', 'Bilateria\n(Triploblastic)', highlight=True)
    f.node('PRO', 'Protostomes\n(Spiral · Determinate)')
    f.node('LOP', 'Lophotrochozoa\nPlatyhelminthes · Annelida\nMollusca')
    f.node('ECD', 'Ecdysozoa\nNematoda · Arthropoda\n(Moulting / ecdysis)')
    f.node('DEU', 'Deuterostomes\n(Radial · Indeterminate)\nEchinodermata · Hemichordata\nChordata', highlight=True)
    f.edge('MET', 'POR', 'asymmetrical')
    f.edge('MET', 'EUM', 'tissues')
    f.edge('EUM', 'CNI', 'radial')
    f.edge('EUM', 'BIL', 'bilateral')
    f.edge('BIL', 'PRO', 'blastopore→mouth')
    f.edge('BIL', 'DEU', 'blastopore→anus')
    f.edge('PRO', 'LOP', 'trochophore')
    f.edge('PRO', 'ECD', 'cuticle')
    return f.to_svg(aria_label='Metazoan phylogeny from Porifera to Protostomes and Deuterostomes')


def make_coelom_types() -> str:
    return '''<svg viewBox="0 0 600 185" role="img" aria-label="Cross sections of Acoelomate, Pseudocoelomate, and Eucoelomate body plans">
  <rect x="4" y="4" width="592" height="177" rx="8" fill="#FFF7F8" stroke="#9F1239" stroke-width="1.2"/>

  <!-- Panel 1: Acoelomate (cx=105, cy=86) -->
  <text x="105" y="24" class="lbb" text-anchor="middle" fill="#881337">Acoelomate</text>
  <circle cx="105" cy="86" r="46" fill="#BE123C" fill-opacity="0.22" stroke="#881337" stroke-width="2"/>
  <circle cx="105" cy="86" r="35" fill="#FB7185" fill-opacity="0.38" stroke="#9F1239" stroke-width="1.3"/>
  <circle cx="105" cy="86" r="14" fill="#FFFFFF" stroke="#4C0519" stroke-width="1.6"/>
  <text x="105" y="89" class="lbs" text-anchor="middle" fill="#4C0519">Gut</text>
  <text x="105" y="63" class="lbs" text-anchor="middle" fill="#881337">Mesoderm</text>
  <text x="105" y="147" class="lb" text-anchor="middle" fill="#4C0519">No body cavity</text>
  <text x="105" y="161" class="lbs" text-anchor="middle" fill="#9F1239">(Platyhelminthes)</text>

  <!-- Panel 2: Pseudocoelomate (cx=300, cy=86) -->
  <text x="300" y="24" class="lbb" text-anchor="middle" fill="#881337">Pseudocoelomate</text>
  <circle cx="300" cy="86" r="46" fill="#BE123C" fill-opacity="0.22" stroke="#881337" stroke-width="2"/>
  <circle cx="300" cy="86" r="36" fill="#FB7185" fill-opacity="0.38" stroke="#9F1239" stroke-width="1.3"/>
  <circle cx="300" cy="86" r="25" fill="#FFE4E6" stroke="#9F1239" stroke-width="1.1" stroke-dasharray="3,2"/>
  <circle cx="300" cy="86" r="13" fill="#FFFFFF" stroke="#4C0519" stroke-width="1.6"/>
  <text x="300" y="89" class="lbs" text-anchor="middle" fill="#4C0519">Gut</text>
  <text x="300" y="69" class="lbs" text-anchor="middle" fill="#881337">Pseudo</text>
  <text x="300" y="147" class="lb" text-anchor="middle" fill="#4C0519">Mesoderm outer only</text>
  <text x="300" y="161" class="lbs" text-anchor="middle" fill="#9F1239">(Nematoda / Aschelminthes)</text>

  <!-- Panel 3: Eucoelomate (cx=495, cy=86) -->
  <text x="495" y="24" class="lbb" text-anchor="middle" fill="#881337">Eucoelomate</text>
  <circle cx="495" cy="86" r="46" fill="#BE123C" fill-opacity="0.22" stroke="#881337" stroke-width="2"/>
  <circle cx="495" cy="86" r="37" fill="#FB7185" fill-opacity="0.38" stroke="#9F1239" stroke-width="1.2"/>
  <circle cx="495" cy="86" r="28" fill="#FFE4E6" stroke="#9F1239" stroke-width="1.2"/>
  <rect x="492.8" y="58" width="4.4" height="12" fill="#FB7185" stroke="#9F1239" stroke-width="0.9"/>
  <rect x="492.8" y="102" width="4.4" height="12" fill="#FB7185" stroke="#9F1239" stroke-width="0.9"/>
  <circle cx="495" cy="86" r="17" fill="#FB7185" fill-opacity="0.45" stroke="#9F1239" stroke-width="1.1"/>
  <circle cx="495" cy="86" r="11" fill="#FFFFFF" stroke="#4C0519" stroke-width="1.6"/>
  <text x="495" y="89" class="lbs" text-anchor="middle" fill="#4C0519">Gut</text>
  <text x="514" y="89" class="lbs" text-anchor="start" fill="#881337">C</text>
  <text x="495" y="147" class="lb" text-anchor="middle" fill="#4C0519">Lined by mesoderm</text>
  <text x="495" y="161" class="lbs" text-anchor="middle" fill="#9F1239">(Annelida → Chordata)</text>

  <!-- Legend -->
  <rect x="18" y="168" width="10" height="8" fill="#BE123C" fill-opacity="0.3" stroke="#881337" stroke-width="0.9"/>
  <text x="32" y="175" class="lbs" fill="#4C0519">Ectoderm</text>
  <rect x="100" y="168" width="10" height="8" fill="#FB7185" fill-opacity="0.45" stroke="#9F1239" stroke-width="0.9"/>
  <text x="114" y="175" class="lbs" fill="#4C0519">Mesoderm</text>
  <rect x="190" y="168" width="10" height="8" fill="#FFFFFF" stroke="#4C0519" stroke-width="0.9"/>
  <text x="204" y="175" class="lbs" fill="#4C0519">Endoderm (gut)</text>
  <rect x="300" y="168" width="10" height="8" fill="#FFE4E6" stroke="#9F1239" stroke-width="0.9"/>
  <text x="314" y="175" class="lbs" fill="#4C0519">Body cavity / Coelom (C)</text>
</svg>'''


def make_chordate_hallmarks() -> str:
    return '''<svg viewBox="0 0 600 175" role="img" aria-label="Generalized chordate body plan showing four diagnostic hallmarks">
  <rect x="4" y="4" width="592" height="167" rx="8" fill="#FFF7F8" stroke="#9F1239" stroke-width="1.2"/>
  <text x="300" y="23" class="lbb" text-anchor="middle" fill="#881337">Four Diagnostic Chordate Hallmarks (Generalized Embryo / Lancelet)</text>

  <!-- Body outline -->
  <path d="M 85 95 C 85 60, 175 48, 320 48 C 445 48, 520 68, 558 92 C 520 112, 445 128, 320 128 C 175 128, 85 120, 85 95 Z"
        fill="#FFE4E6" stroke="#881337" stroke-width="1.8"/>

  <!-- 1. Dorsal hollow nerve cord -->
  <path d="M 118 68 C 180 58, 320 57, 488 78" fill="none" stroke="#1D4ED8" stroke-width="6" stroke-linecap="round"/>
  <path d="M 118 68 C 180 58, 320 57, 488 78" fill="none" stroke="#DBEAFE" stroke-width="2" stroke-linecap="round"/>

  <!-- 2. Notochord -->
  <path d="M 120 80 C 180 71, 320 71, 482 88" fill="none" stroke="#9F1239" stroke-width="6.5" stroke-linecap="round"/>

  <!-- 3. Pharyngeal gill slits -->
  <g stroke="#4C0519" stroke-width="2.2" fill="#FFFFFF">
    <rect x="172" y="92" width="7" height="19" rx="2"/>
    <rect x="188" y="92" width="7" height="19" rx="2"/>
    <rect x="204" y="92" width="7" height="19" rx="2"/>
    <rect x="220" y="92" width="7" height="19" rx="2"/>
    <rect x="236" y="92" width="7" height="19" rx="2"/>
  </g>

  <!-- Gut & Anus -->
  <path d="M 112 102 L 172 102 M 243 102 L 385 102 L 385 126" fill="none" stroke="#B45309" stroke-width="4" stroke-linecap="round"/>
  <circle cx="385" cy="126" r="3" fill="#B45309"/>
  <text x="385" y="142" class="lbs" text-anchor="middle" fill="#B45309">Anus</text>
  <text x="98" y="106" class="lbs" text-anchor="end" fill="#4C0519">Mouth</text>

  <!-- 4. Post-anal tail highlight -->
  <line x1="392" y1="138" x2="548" y2="138" stroke="#881337" stroke-width="1.4" stroke-dasharray="4,2"/>
  <text x="470" y="152" class="lb" text-anchor="middle" fill="#881337">4. Post-anal tail (muscular)</text>

  <!-- Callout labels -->
  <line x1="295" y1="58" x2="295" y2="38" stroke="#1D4ED8" stroke-width="1.1"/>
  <text x="295" y="34" class="lb" text-anchor="middle" fill="#1D4ED8">1. Dorsal hollow nerve cord</text>

  <line x1="385" y1="74" x2="430" y2="41" stroke="#9F1239" stroke-width="1.1"/>
  <text x="498" y="40" class="lb" text-anchor="middle" fill="#9F1239">2. Notochord (stiff rod)</text>

  <line x1="208" y1="114" x2="208" y2="140" stroke="#4C0519" stroke-width="1.1"/>
  <text x="208" y="152" class="lb" text-anchor="middle" fill="#4C0519">3. Pharyngeal gill slits</text>
</svg>'''


def make_animal_behaviour_flow() -> str:
    f = FlowSpec(theme='rose', rankdir='TB')
    f.node('TIN', 'Tinbergen’s 4 Questions\nProximate: Mechanism · Ontogeny\nUltimate: Survival Value · Phylogeny', highlight=True)
    f.node('INN', 'Innate Behaviour\nFAP · Sign Stimulus\nKinesis & Taxis')
    f.node('LRN', 'Learned Behaviour\nHabituation · Imprinting\nClassical & Operant Cond.')
    f.node('ALT', 'Altruism & Kin Selection\nHamilton’s Rule: rB > C\nInclusive Fitness · Reciprocity', highlight=True)
    f.node('OPT', 'Foraging & Game Theory\nOptimal Foraging (E/T)\nHawk–Dove · ESS · Mating')
    f.edge('TIN', 'INN', 'hardwired')
    f.edge('TIN', 'LRN', 'experience')
    f.edge('INN', 'ALT', 'sociality')
    f.edge('LRN', 'OPT', 'decisions')
    return f.to_svg(aria_label='Flow diagram of Tinbergen questions, innate vs learned behaviour, Hamilton rule, and ESS')


def make_circulatory_hearts() -> str:
    return '''<svg viewBox="0 0 600 185" role="img" aria-label="Evolution of vertebrate heart chambers: 2-chamber fish, 3-chamber amphibian, and 4-chamber bird/mammal">
  <rect x="4" y="4" width="592" height="177" rx="8" fill="#FFF7F8" stroke="#9F1239" stroke-width="1.2"/>

  <!-- Panel 1: 2-chamber Fish (cx=105, cy=94) -->
  <text x="105" y="26" class="lbb" text-anchor="middle" fill="#881337">2-Chamber (Fish)</text>
  <rect x="79" y="52" width="52" height="36" rx="10" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>
  <text x="105" y="73" class="lbb" text-anchor="middle" fill="#1E3A8A">A</text>
  <rect x="79" y="98" width="52" height="42" rx="12" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="1.8"/>
  <text x="105" y="123" class="lbb" text-anchor="middle" fill="#1E3A8A">V</text>
  <line x1="105" y1="88" x2="105" y2="98" stroke="#1E3A8A" stroke-width="2"/>
  <text x="105" y="158" class="lb" text-anchor="middle" fill="#4C0519">Single circulation</text>
  <text x="105" y="171" class="lbs" text-anchor="middle" fill="#9F1239">Deoxy blood only</text>

  <!-- Panel 2: 3-chamber Amphibian / Reptile (cx=300, cy=94) -->
  <text x="300" y="26" class="lbb" text-anchor="middle" fill="#881337">3-Chamber (Amphibia*)</text>
  <rect x="254" y="52" width="42" height="36" rx="10" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>
  <text x="275" y="73" class="lbb" text-anchor="middle" fill="#1E3A8A">RA</text>
  <rect x="304" y="52" width="42" height="36" rx="10" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.8"/>
  <text x="325" y="73" class="lbb" text-anchor="middle" fill="#991B1B">LA</text>
  <rect x="258" y="98" width="84" height="42" rx="14" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.8"/>
  <text x="300" y="123" class="lbb" text-anchor="middle" fill="#4C1D95">V (mixed)</text>
  <text x="300" y="158" class="lb" text-anchor="middle" fill="#4C0519">Incomplete double</text>
  <text x="300" y="171" class="lbs" text-anchor="middle" fill="#9F1239">*Crocs: 4-ch + Panizza</text>

  <!-- Panel 3: 4-chamber Bird / Mammal (cx=495, cy=94) -->
  <text x="495" y="26" class="lbb" text-anchor="middle" fill="#881337">4-Chamber (Birds/Mammals)</text>
  <rect x="449" y="52" width="42" height="36" rx="10" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>
  <text x="470" y="73" class="lbb" text-anchor="middle" fill="#1E3A8A">RA</text>
  <rect x="499" y="52" width="42" height="36" rx="10" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.8"/>
  <text x="520" y="73" class="lbb" text-anchor="middle" fill="#991B1B">LA</text>
  <rect x="449" y="98" width="42" height="42" rx="12" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="1.8"/>
  <text x="470" y="123" class="lbb" text-anchor="middle" fill="#1E3A8A">RV</text>
  <rect x="499" y="98" width="42" height="42" rx="12" fill="#FECACA" stroke="#B91C1C" stroke-width="1.8"/>
  <text x="520" y="123" class="lbb" text-anchor="middle" fill="#991B1B">LV</text>
  <text x="495" y="158" class="lb" text-anchor="middle" fill="#4C0519">Complete double</text>
  <text x="495" y="171" class="lbs" text-anchor="middle" fill="#9F1239">No mixing · Endothermy</text>

  <!-- Arrows -->
  <path d="M 178 94 L 218 94" stroke="#9F1239" stroke-width="1.8" fill="none"/>
  <polygon points="222,94 214,89 214,99" fill="#9F1239"/>
  <path d="M 378 94 L 418 94" stroke="#9F1239" stroke-width="1.8" fill="none"/>
  <polygon points="422,94 414,89 414,99" fill="#9F1239"/>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    out_path = os.path.join(
        os.path.dirname(__file__),
        'sheets', 'gate_xl', 'figs', 'bio-animal-diversity-behaviour.mjs',
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_adb_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(make_concept_map())}\n")
        f.write(f"export const metazoanPhylogeny = fig({js_str(make_metazoan_phylogeny())}, String.raw`Metazoan phylogeny: Parazoa (Porifera) diverge first; Eumetazoa split into Radiata and Bilateria, which divide into Protostomes (mouth first) and Deuterostomes (anus first).`)\n")
        f.write(f"export const coelomTypes = fig({js_str(make_coelom_types())}, String.raw`Three triploblastic body-cavity plans: Acoelomate (solid mesoderm), Pseudocoelomate (mesoderm lines outer wall only), and Eucoelomate (true coelom completely lined by mesoderm).`)\n")
        f.write(f"export const chordateHallmarks = fig({js_str(make_chordate_hallmarks())}, String.raw`Four diagnostic chordate features present at some life stage: dorsal hollow nerve cord, notochord, pharyngeal gill slits, and post-anal muscular tail.`)\n")
        f.write(f"export const animalBehaviourFlow = fig({js_str(make_animal_behaviour_flow())}, String.raw`Ethology & behavioural ecology framework linking Tinbergen's proximate/ultimate questions to innate/learned responses, kin selection ($rB>C$), and ESS game theory.`)\n")
        f.write(f"export const circulatoryHearts = fig({js_str(make_circulatory_hearts())}, String.raw`Vertebrate heart evolution from 2-chamber single circulation (fish) to 3-chamber incomplete double (amphibians/most reptiles) to 4-chamber complete double circulation (birds & mammals).`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
