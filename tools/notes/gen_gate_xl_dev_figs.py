#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Zoology Ch 08:
Developmental Biology (theme: 'rose').
Outputs: tools/notes/sheets/gate_xl/figs/bio-developmental-biology.mjs
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from flowfig import FlowSpec


# Rose palette accents
P = '#B03060'   # primary rose
PD = '#7A1C42'  # dark rose
PL = '#FDF2F6'  # light rose bg
PM = '#F5D6E2'  # soft rose fill
A1 = '#2D6A7E'  # teal accent
A1L = '#EDF6F8'
A2 = '#9E4B10'  # amber accent
A2L = '#FDF4EB'
A3 = '#4B47B0'  # indigo accent
A3L = '#F1F0FB'
GR = '#2E6B47'  # green accent
GRL = '#EEF7F1'
TX = '#222222'
MU = '#5A5A5A'


def make_concept_map() -> str:
    f = FlowSpec(theme='rose', rankdir='LR')
    f.node('GF', 'Gametogenesis &\nFertilization\nCapacitation · Blocks', highlight=True)
    f.node('CL', 'Cleavage &\nBlastulation\nHoloblastic / Meroblastic')
    f.node('GA', 'Gastrulation &\nGerm Layers\n5 Cell Movements')
    f.node('PF', 'Pattern Formation\nOrganizer · Drosophila\nLimb · Vulva', highlight=True)
    f.node('SC', 'Stem Cells &\nRegeneration\niPSCs · Potency')
    f.edge('GF', 'CL', 'zygote')
    f.edge('CL', 'GA', 'blastula')
    f.edge('GA', 'PF', 'axes & fates')
    f.edge('PF', 'SC', 'differentiation')
    return f.to_svg(aria_label='Developmental Biology concept map: Fertilization to Stem Cells')


def make_fertilization_steps() -> str:
    return f'''<svg viewBox="0 0 640 200" role="img" aria-label="Fertilization steps and blocks to polyspermy">
  <rect x="4" y="4" width="632" height="192" rx="8" fill="#FFFDFE" stroke="{P}" stroke-width="1.2"/>
  <text x="320" y="22" font-size="11.5" font-weight="700" fill="{PD}" text-anchor="middle">Mammalian Fertilization &amp; Polyspermy Blocks</text>

  <!-- Step 1: Capacitation -->
  <rect x="16" y="34" width="136" height="122" rx="6" fill="{PL}" stroke="{P}" stroke-width="1.1"/>
  <text x="84" y="50" font-size="9.5" font-weight="700" fill="{PD}" text-anchor="middle">1. Capacitation</text>
  <circle cx="84" cy="84" r="20" fill="{PM}" stroke="{P}" stroke-width="1.2"/>
  <path d="M40 84 Q54 74 64 84" fill="none" stroke="{A1}" stroke-width="1.6"/>
  <circle cx="64" cy="84" r="3" fill="{A1}"/>
  <text x="84" y="120" font-size="7.8" fill="{TX}" text-anchor="middle">Female tract removes</text>
  <text x="84" y="131" font-size="7.8" fill="{TX}" text-anchor="middle">cholesterol; ↑Ca²⁺ &amp;</text>
  <text x="84" y="142" font-size="7.8" fill="{MU}" text-anchor="middle">hyperactivated motility</text>

  <line x1="152" y1="95" x2="170" y2="95" stroke="{PD}" stroke-width="1.5"/>
  <polygon points="170,95 164,91 164,99" fill="{PD}"/>

  <!-- Step 2: Acrosome Reaction -->
  <rect x="172" y="34" width="136" height="122" rx="6" fill="{A1L}" stroke="{A1}" stroke-width="1.1"/>
  <text x="240" y="50" font-size="9.5" font-weight="700" fill="{A1}" text-anchor="middle">2. Acrosome Reaction</text>
  <path d="M210 66 Q240 58 270 66" fill="none" stroke="{A1}" stroke-width="2.2" stroke-dasharray="4,2"/>
  <text x="240" y="79" font-size="7.2" fill="{A1}" text-anchor="middle">Zona Pellucida (ZP3)</text>
  <circle cx="240" cy="96" r="10" fill="{PM}" stroke="{P}" stroke-width="1.2"/>
  <text x="240" y="120" font-size="7.8" fill="{TX}" text-anchor="middle">ZP3 binding triggers</text>
  <text x="240" y="131" font-size="7.8" fill="{TX}" text-anchor="middle">acrosin/hyaluronidase</text>
  <text x="240" y="142" font-size="7.8" fill="{MU}" text-anchor="middle">release → Izumo1–Juno</text>

  <line x1="308" y1="95" x2="326" y2="95" stroke="{PD}" stroke-width="1.5"/>
  <polygon points="326,95 320,91 320,99" fill="{PD}"/>

  <!-- Step 3: Fast Block -->
  <rect x="328" y="34" width="136" height="122" rx="6" fill="{A2L}" stroke="{A2}" stroke-width="1.1"/>
  <text x="396" y="50" font-size="9.5" font-weight="700" fill="{A2}" text-anchor="middle">3. Fast Block (Sec)</text>
  <rect x="348" y="64" width="96" height="32" rx="4" fill="#FFFFFF" stroke="{A2}" stroke-width="1"/>
  <text x="396" y="78" font-size="8.2" font-weight="700" fill="{A2}" text-anchor="middle">−70 mV → +20 mV</text>
  <text x="396" y="90" font-size="7.5" fill="{TX}" text-anchor="middle">Rapid Na⁺ influx</text>
  <text x="396" y="114" font-size="7.8" fill="{TX}" text-anchor="middle">Transient depolarization</text>
  <text x="396" y="126" font-size="7.8" fill="{TX}" text-anchor="middle">(strong in sea urchin;</text>
  <text x="396" y="138" font-size="7.8" fill="{MU}" text-anchor="middle">absent/weak in mammals)</text>

  <line x1="464" y1="95" x2="482" y2="95" stroke="{PD}" stroke-width="1.5"/>
  <polygon points="482,95 476,91 476,99" fill="{PD}"/>

  <!-- Step 4: Slow Cortical Block -->
  <rect x="484" y="34" width="140" height="122" rx="6" fill="{GRL}" stroke="{GR}" stroke-width="1.1"/>
  <text x="554" y="50" font-size="9.5" font-weight="700" fill="{GR}" text-anchor="middle">4. Slow Block (Min)</text>
  <circle cx="554" cy="84" r="18" fill="#FFFFFF" stroke="{GR}" stroke-width="1.5" stroke-dasharray="3,2"/>
  <circle cx="554" cy="84" r="12" fill="{GRL}" stroke="{GR}" stroke-width="1"/>
  <text x="554" y="87" font-size="7.2" font-weight="700" fill="{GR}" text-anchor="middle">Ca²⁺</text>
  <text x="554" y="116" font-size="7.8" fill="{TX}" text-anchor="middle">IP₃ → ER Ca²⁺ wave</text>
  <text x="554" y="127" font-size="7.8" fill="{TX}" text-anchor="middle">Cortical granule exocytosis</text>
  <text x="554" y="138" font-size="7.8" fill="{MU}" text-anchor="middle">ZP2 cleavage → hard envelope</text>

  <text x="320" y="178" font-size="8" fill="{MU}" text-anchor="middle">Note: Sea urchin uses bindin + EBR1 (species-specific); mammals use ZP3 + Izumo1 (sperm) / Juno (oocyte) fusion.</text>
</svg>'''


def make_cleavage_patterns() -> str:
    return f'''<svg viewBox="0 0 640 198" role="img" aria-label="Holoblastic versus meroblastic cleavage patterns">
  <rect x="4" y="4" width="632" height="190" rx="8" fill="#FFFDFE" stroke="{P}" stroke-width="1.2"/>
  <text x="320" y="21" font-size="11.5" font-weight="700" fill="{PD}" text-anchor="middle">Cleavage Patterns — Controlled by Yolk Amount &amp; Distribution</text>

  <!-- Holoblastic Group -->
  <rect x="14" y="30" width="366" height="148" rx="6" fill="{PL}" stroke="{P}" stroke-width="1.1"/>
  <text x="197" y="46" font-size="9.5" font-weight="700" fill="{PD}" text-anchor="middle">HOLOBLASTIC (Complete cleavage — little/moderate yolk)</text>

  <!-- Radial -->
  <circle cx="76" cy="96" r="28" fill="#FFFFFF" stroke="{P}" stroke-width="1.3"/>
  <line x1="48" y1="96" x2="104" y2="96" stroke="{P}" stroke-width="1.1"/>
  <line x1="76" y1="68" x2="76" y2="124" stroke="{P}" stroke-width="1.1"/>
  <circle cx="76" cy="96" r="10" fill="{PM}" stroke="{P}" stroke-width="0.9"/>
  <text x="76" y="139" font-size="8.2" font-weight="700" fill="{PD}" text-anchor="middle">Radial</text>
  <text x="76" y="151" font-size="7.2" fill="{TX}" text-anchor="middle">Isolecithal / Meso.</text>
  <text x="76" y="162" font-size="7" fill="{MU}" text-anchor="middle">Sea urchin · Frog</text>

  <!-- Spiral -->
  <circle cx="197" cy="96" r="28" fill="#FFFFFF" stroke="{A1}" stroke-width="1.3"/>
  <line x1="176" y1="78" x2="218" y2="114" stroke="{A1}" stroke-width="1.1"/>
  <line x1="218" y1="78" x2="176" y2="114" stroke="{A1}" stroke-width="1.1"/>
  <circle cx="197" cy="84" r="6" fill="{A1L}" stroke="{A1}" stroke-width="1"/>
  <circle cx="197" cy="108" r="6" fill="{A1L}" stroke="{A1}" stroke-width="1"/>
  <text x="197" y="139" font-size="8.2" font-weight="700" fill="{A1}" text-anchor="middle">Spiral</text>
  <text x="197" y="151" font-size="7.2" fill="{TX}" text-anchor="middle">Oblique spindles</text>
  <text x="197" y="162" font-size="7" fill="{MU}" text-anchor="middle">Annelids · Molluscs</text>

  <!-- Rotational -->
  <circle cx="318" cy="96" r="28" fill="#FFFFFF" stroke="{A3}" stroke-width="1.3"/>
  <line x1="290" y1="96" x2="346" y2="96" stroke="{A3}" stroke-width="1.1"/>
  <line x1="318" y1="68" x2="318" y2="96" stroke="{A3}" stroke-width="1.1"/>
  <line x1="298" y1="112" x2="338" y2="112" stroke="{A3}" stroke-width="1.1" stroke-dasharray="3,2"/>
  <text x="318" y="139" font-size="8.2" font-weight="700" fill="{A3}" text-anchor="middle">Rotational</text>
  <text x="318" y="151" font-size="7.2" fill="{TX}" text-anchor="middle">Async. · 90° plane</text>
  <text x="318" y="162" font-size="7" fill="{MU}" text-anchor="middle">Mammals · Nematodes</text>

  <!-- Meroblastic Group -->
  <rect x="392" y="30" width="234" height="148" rx="6" fill="{A2L}" stroke="{A2}" stroke-width="1.1"/>
  <text x="509" y="46" font-size="9.5" font-weight="700" fill="{A2}" text-anchor="middle">MEROBLASTIC (Incomplete — heavy yolk)</text>

  <!-- Discoidal -->
  <circle cx="454" cy="96" r="28" fill="#FFF7D6" stroke="{A2}" stroke-width="1.3"/>
  <path d="M430 82 Q454 64 478 82 Z" fill="{PM}" stroke="{P}" stroke-width="1.1"/>
  <line x1="446" y1="73" x2="446" y2="82" stroke="{P}" stroke-width="0.9"/>
  <line x1="454" y1="70" x2="454" y2="82" stroke="{P}" stroke-width="0.9"/>
  <line x1="462" y1="73" x2="462" y2="82" stroke="{P}" stroke-width="0.9"/>
  <text x="454" y="139" font-size="8.2" font-weight="700" fill="{A2}" text-anchor="middle">Discoidal</text>
  <text x="454" y="151" font-size="7.2" fill="{TX}" text-anchor="middle">Telolecithal yolk</text>
  <text x="454" y="162" font-size="7" fill="{MU}" text-anchor="middle">Birds · Fish · Reptiles</text>

  <!-- Superficial -->
  <circle cx="566" cy="96" r="28" fill="#FFF7D6" stroke="{GR}" stroke-width="1.3" stroke-dasharray="4,2"/>
  <circle cx="566" cy="96" r="16" fill="#FDE6A8" stroke="{A2}" stroke-width="0.9"/>
  <circle cx="566" cy="72" r="2.2" fill="{GR}"/>
  <circle cx="585" cy="82" r="2.2" fill="{GR}"/>
  <circle cx="585" cy="110" r="2.2" fill="{GR}"/>
  <circle cx="566" cy="120" r="2.2" fill="{GR}"/>
  <circle cx="547" cy="110" r="2.2" fill="{GR}"/>
  <circle cx="547" cy="82" r="2.2" fill="{GR}"/>
  <text x="566" y="139" font-size="8.2" font-weight="700" fill="{GR}" text-anchor="middle">Superficial</text>
  <text x="566" y="151" font-size="7.2" fill="{TX}" text-anchor="middle">Centrolecithal</text>
  <text x="566" y="162" font-size="7" fill="{MU}" text-anchor="middle">Insects (Drosophila)</text>
</svg>'''


def make_spemann_organizer() -> str:
    return f'''<svg viewBox="0 0 640 198" role="img" aria-label="Spemann-Mangold organizer and BMP4 inhibition gradient">
  <rect x="4" y="4" width="632" height="190" rx="8" fill="#FFFDFE" stroke="{P}" stroke-width="1.2"/>
  <text x="320" y="21" font-size="11.5" font-weight="700" fill="{PD}" text-anchor="middle">Amphibian Axis Induction: Nieuwkoop Center &amp; Spemann–Mangold Organizer</text>

  <!-- Embryo cross-section -->
  <circle cx="150" cy="108" r="64" fill="{PL}" stroke="{P}" stroke-width="1.5"/>
  <!-- Animal/Vegetal + Dorsal/Ventral -->
  <text x="150" y="38" font-size="8" font-weight="700" fill="{A1}" text-anchor="middle">Animal (Ectoderm)</text>
  <text x="150" y="184" font-size="8" font-weight="700" fill="{A2}" text-anchor="middle">Vegetal (Endoderm)</text>
  <text x="56" y="111" font-size="8" font-weight="700" fill="{PD}" text-anchor="middle">DORSAL</text>
  <text x="248" y="111" font-size="8" font-weight="700" fill="{A2}" text-anchor="middle">VENTRAL</text>

  <!-- Spemann organizer (Dorsal blastopore lip) -->
  <ellipse cx="104" cy="96" rx="18" ry="24" fill="{PM}" stroke="{PD}" stroke-width="1.5"/>
  <text x="104" y="94" font-size="6.8" font-weight="700" fill="{PD}" text-anchor="middle">Spemann</text>
  <text x="104" y="103" font-size="6.8" font-weight="700" fill="{PD}" text-anchor="middle">Organizer</text>

  <!-- Nieuwkoop center -->
  <ellipse cx="122" cy="138" rx="22" ry="12" fill="{GRL}" stroke="{GR}" stroke-width="1.2"/>
  <text x="122" y="141" font-size="6.8" font-weight="700" fill="{GR}" text-anchor="middle">Nieuwkoop</text>

  <!-- Neural plate arrow -->
  <path d="M106 72 Q128 52 162 56" fill="none" stroke="{A3}" stroke-width="1.6"/>
  <polygon points="162,56 155,53 157,60" fill="{A3}"/>
  <text x="148" y="69" font-size="6.8" fill="{A3}" text-anchor="middle">Neural</text>

  <!-- Right panel: BMP4 Gradient Bar -->
  <rect x="292" y="34" width="332" height="146" rx="6" fill="#FFFFFF" stroke="{P}" stroke-width="1"/>
  <text x="458" y="52" font-size="9.5" font-weight="700" fill="{PD}" text-anchor="middle">Opposing Morphogen Gradient (Dorsal → Ventral)</text>

  <defs>
    <linearGradient id="bmpGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" style="stop-color:{A3};stop-opacity:0.25"/>
      <stop offset="50%" style="stop-color:#FFFFFF;stop-opacity:0.2"/>
      <stop offset="100%" style="stop-color:{A2};stop-opacity:0.35"/>
    </linearGradient>
  </defs>
  <rect x="312" y="66" width="292" height="28" rx="4" fill="url(#bmpGrad)" stroke="{MU}" stroke-width="0.9"/>
  <text x="320" y="84" font-size="7.8" font-weight="700" fill="{A3}">Chordin · Noggin · Follistatin</text>
  <text x="596" y="84" font-size="7.8" font-weight="700" fill="{A2}" text-anchor="end">High BMP4</text>

  <text x="312" y="114" font-size="8" font-weight="700" fill="{PD}">• Dorsal (Low BMP4):</text>
  <text x="322" y="126" font-size="7.6" fill="{TX}">Antagonists bind BMP4 outside cell → Neural ectoderm (CNS)</text>
  <text x="312" y="142" font-size="8" font-weight="700" fill="{A2}">• Ventral (High BMP4):</text>
  <text x="322" y="154" font-size="7.6" fill="{TX}">BMP4 activates Smad1/5/8 → Epidermis &amp; ventral mesoderm</text>
  <text x="312" y="170" font-size="7.6" fill="{GR}" font-weight="700">• Transplant DBL to ventral → Secondary (twinned) body axis</text>
</svg>'''


def make_drosophila_cascade() -> str:
    f = FlowSpec(theme='rose', rankdir='LR')
    f.node('M', 'Maternal Effect\nBicoid · Nanos\nHunchback · Caudal', highlight=True)
    f.node('G', 'Gap Genes\nKrüppel · Knirps\nGiant · Tailless')
    f.node('PR', 'Pair-Rule Genes\neven-skipped (eve)\nfushi tarazu (ftz)')
    f.node('SP', 'Segment Polarity\nengrailed (en)\nwingless (wg) · hh')
    f.node('HX', 'Hox / Homeotic\nAntennapedia (Antp)\nBithorax (Ubx, abd)', highlight=True)
    f.edge('M', 'G', 'gradients')
    f.edge('G', 'PR', 'broad bands')
    f.edge('PR', 'SP', '14 stripes')
    f.edge('SP', 'HX', 'identity')
    return f.to_svg(aria_label='Drosophila segmentation gene hierarchy')


def make_limb_bud_axes() -> str:
    return f'''<svg viewBox="0 0 640 198" role="img" aria-label="Vertebrate limb bud three signaling axes">
  <rect x="4" y="4" width="632" height="190" rx="8" fill="#FFFDFE" stroke="{P}" stroke-width="1.2"/>
  <text x="320" y="21" font-size="11.5" font-weight="700" fill="{PD}" text-anchor="middle">Vertebrate Limb Bud — Three Orthogonal Signaling Axes</text>

  <!-- Limb bud shape -->
  <path d="M90 142 C90 66 235 66 235 142" fill="{PL}" stroke="{P}" stroke-width="1.5"/>
  <!-- AER ridge -->
  <path d="M120 84 Q162 64 204 84" fill="none" stroke="{A3}" stroke-width="4.2" stroke-linecap="round"/>
  <text x="162" y="54" font-size="8.2" font-weight="700" fill="{A3}" text-anchor="middle">AER (FGF8 / FGF4)</text>

  <!-- ZPA -->
  <ellipse cx="212" cy="126" rx="16" ry="11" fill="{A2L}" stroke="{A2}" stroke-width="1.4"/>
  <text x="212" y="129" font-size="7.5" font-weight="700" fill="{A2}" text-anchor="middle">ZPA</text>
  <text x="256" y="129" font-size="7.6" font-weight="700" fill="{A2}">Shh</text>

  <!-- Axes labels -->
  <text x="72" y="142" font-size="7.5" fill="{MU}" text-anchor="end">Proximal</text>
  <text x="162" y="158" font-size="7.5" font-weight="700" fill="{TX}" text-anchor="middle">Mesenchyme (Progress Zone)</text>
  <text x="108" y="130" font-size="7.4" fill="{A1}" font-weight="700">Anterior (Digit 2)</text>
  <text x="208" y="110" font-size="7.2" fill="{A2}" text-anchor="end">Posterior (Digit 4)</text>

  <!-- Right summary cards -->
  <rect x="298" y="36" width="326" height="42" rx="5" fill="{A3L}" stroke="{A3}" stroke-width="1"/>
  <text x="310" y="52" font-size="8.4" font-weight="700" fill="{A3}">1. Proximal–Distal (Stylopod → Zeugopod → Autopod)</text>
  <text x="310" y="66" font-size="7.6" fill="{TX}">AER secretes FGF8; early removal truncates limb proximally.</text>

  <rect x="298" y="86" width="326" height="42" rx="5" fill="{A2L}" stroke="{A2}" stroke-width="1"/>
  <text x="310" y="102" font-size="8.4" font-weight="700" fill="{A2}">2. Anterior–Posterior (Thumb/Index → Pinky)</text>
  <text x="310" y="116" font-size="7.6" fill="{TX}">ZPA secretes Shh gradient. Ectopic anterior ZPA → mirror 4-3-2-2-3-4.</text>

  <rect x="298" y="136" width="326" height="42" rx="5" fill="{GRL}" stroke="{GR}" stroke-width="1"/>
  <text x="310" y="152" font-size="8.4" font-weight="700" fill="{GR}">3. Dorsal–Ventral (Knuckles vs Palm/Pad)</text>
  <text x="310" y="166" font-size="7.6" fill="{TX}">Dorsal ectoderm: Wnt7a → Lmx1b. Ventral ectoderm: En1 blocks Wnt7a.</text>
</svg>'''


def make_vulva_stem_cells() -> str:
    return f'''<svg viewBox="0 0 640 198" role="img" aria-label="C elegans vulva induction and stem cell potency hierarchy">
  <rect x="4" y="4" width="632" height="190" rx="8" fill="#FFFDFE" stroke="{P}" stroke-width="1.2"/>
  <text x="320" y="21" font-size="11.5" font-weight="700" fill="{PD}" text-anchor="middle">C. elegans Vulva Induction (Left) &amp; Stem Cell Potency Hierarchy (Right)</text>

  <!-- Left: C. elegans Vulva -->
  <rect x="14" y="32" width="318" height="148" rx="6" fill="{PL}" stroke="{P}" stroke-width="1"/>
  <text x="173" y="48" font-size="9" font-weight="700" fill="{PD}" text-anchor="middle">Anchor Cell (AC) LIN-3 / EGF Signaling</text>
  <!-- Anchor cell -->
  <circle cx="173" cy="74" r="14" fill="{PM}" stroke="{PD}" stroke-width="1.4"/>
  <text x="173" y="77" font-size="7.8" font-weight="700" fill="{PD}" text-anchor="middle">AC</text>
  <line x1="173" y1="88" x2="173" y2="108" stroke="{PD}" stroke-width="1.4"/>
  <polygon points="173,108 169,102 177,102" fill="{PD}"/>
  <text x="200" y="100" font-size="6.8" fill="{PD}">LIN-3 (EGF)</text>

  <!-- VPC row -->
  <rect x="28" y="114" width="42" height="26" rx="4" fill="#FFFFFF" stroke="{MU}" stroke-width="1"/>
  <text x="49" y="130" font-size="7.4" fill="{MU}" text-anchor="middle">P3.p (3°)</text>
  <rect x="76" y="114" width="42" height="26" rx="4" fill="#FFFFFF" stroke="{MU}" stroke-width="1"/>
  <text x="97" y="130" font-size="7.4" fill="{MU}" text-anchor="middle">P4.p (3°)</text>
  <rect x="124" y="114" width="42" height="26" rx="4" fill="{A1L}" stroke="{A1}" stroke-width="1.2"/>
  <text x="145" y="130" font-size="7.4" font-weight="700" fill="{A1}" text-anchor="middle">P5.p (2°)</text>
  <rect x="172" y="114" width="42" height="26" rx="4" fill="{PM}" stroke="{PD}" stroke-width="1.4"/>
  <text x="193" y="130" font-size="7.4" font-weight="700" fill="{PD}" text-anchor="middle">P6.p (1°)</text>
  <rect x="220" y="114" width="42" height="26" rx="4" fill="{A1L}" stroke="{A1}" stroke-width="1.2"/>
  <text x="241" y="130" font-size="7.4" font-weight="700" fill="{A1}" text-anchor="middle">P7.p (2°)</text>
  <rect x="268" y="114" width="42" height="26" rx="4" fill="#FFFFFF" stroke="{MU}" stroke-width="1"/>
  <text x="289" y="130" font-size="7.4" fill="{MU}" text-anchor="middle">P8.p (3°)</text>

  <text x="173" y="157" font-size="7.3" fill="{TX}" text-anchor="middle">1° secretes Delta → Notch (LIN-12) in P5.p/P7.p → 2° fate</text>
  <text x="173" y="169" font-size="7.2" fill="{MU}" text-anchor="middle">AC ablated → all VPCs adopt 3° (hypodermal) fate</text>

  <!-- Right: Stem Cell Potency -->
  <rect x="344" y="32" width="282" height="148" rx="6" fill="{GRL}" stroke="{GR}" stroke-width="1"/>
  <text x="485" y="48" font-size="9" font-weight="700" fill="{GR}" text-anchor="middle">Stem Cell Potency Hierarchy</text>

  <rect x="366" y="58" width="238" height="24" rx="4" fill="{PD}"/>
  <text x="485" y="74" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">Totipotent (Zygote · 2–8 cell blastomeres)</text>

  <rect x="382" y="88" width="206" height="24" rx="4" fill="{P}"/>
  <text x="485" y="104" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">Pluripotent (ICM / ESCs · iPSCs)</text>

  <rect x="398" y="118" width="174" height="24" rx="4" fill="{A1}"/>
  <text x="485" y="134" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">Multipotent (HSC · MSC · NSC)</text>

  <rect x="418" y="148" width="134" height="24" rx="4" fill="{A2}"/>
  <text x="485" y="164" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">Unipotent (Myoblast / Skin)</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    out_dir = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs')
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, 'bio-developmental-biology.mjs')
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_dev_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(make_concept_map())}\n")
        f.write(f"export const fertilizationSteps = fig({js_str(make_fertilization_steps())}, 'Mammalian fertilization sequence: capacitation, ZP3 acrosome reaction, fast Na⁺ block, and slow cortical Ca²⁺ block.')\n")
        f.write(f"export const cleavagePatterns = fig({js_str(make_cleavage_patterns())}, 'Holoblastic (complete) vs meroblastic (incomplete) cleavage governed by yolk load and distribution.')\n")
        f.write(f"export const spemannOrganizer = fig({js_str(make_spemann_organizer())}, 'Nieuwkoop center induces the Spemann–Mangold organizer; Chordin/Noggin/Follistatin antagonize BMP4 to specify neural ectoderm.')\n")
        f.write(f"export const drosophilaCascade = fig({js_str(make_drosophila_cascade())}, 'Hierarchical Drosophila A–P segmentation cascade from maternal morphogens to Hox selector genes.')\n")
        f.write(f"export const limbBudAxes = fig({js_str(make_limb_bud_axes())}, 'Three orthogonal signaling centers (AER/FGF8, ZPA/Shh, Dorsal Wnt7a vs Ventral En1) pattern the vertebrate limb bud.')\n")
        f.write(f"export const vulvaStemCells = fig({js_str(make_vulva_stem_cells())}, 'C. elegans anchor cell LIN-3/EGF induction of 1°/2°/3° VPCs alongside the stem cell potency hierarchy.')\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
