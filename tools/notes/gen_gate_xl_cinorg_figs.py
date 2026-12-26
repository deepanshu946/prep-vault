#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL0 Chemistry Ch 03:
Inorganic & Coordination Chemistry (theme: emerald).
Outputs: tools/notes/sheets/gate_xl/figs/chem-inorganic.mjs
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='emerald', rankdir='LR')
    f.node('SP', 's & p-Block\nInert Pair · HSAB\nBoranes & Oxyacids', highlight=True)
    f.node('D', 'd-Block\nTrends · Colour\nKMnO₄ / K₂Cr₂O₇')
    f.node('C', 'Coordination\nWerner · IUPAC\nIsomerism · VBT', highlight=True)
    f.node('CFT', 'Bonding & CFT\nCFSE · Spin State\nJahn-Teller · 18e⁻', highlight=True)
    f.node('BIO', 'Bioinorganic\nHb/Mb · Chl · B₁₂\nMetalloenzymes')
    f.edge('SP', 'D', 'd-orbitals')
    f.edge('D', 'C', 'complexation')
    f.edge('C', 'CFT', 'splitting Δ')
    f.edge('CFT', 'BIO', 'in vivo metals')
    return f.to_svg(aria_label='Chapter concept map: s/p-block to Bioinorganic chemistry')


def make_isomerism_tree() -> str:
    f = FlowSpec(theme='emerald', rankdir='TB')
    f.node('ROOT', 'Isomerism in Coordination Compounds', highlight=True)
    f.node('STR', 'Structural (Constitutional)\nDifferent connectivity')
    f.node('STE', 'Stereoisomerism\nSame connectivity, 3D arrangement', highlight=True)
    f.node('ION', 'Ionisation\n[Co(NH₃)₅Br]SO₄')
    f.node('HYD', 'Hydrate / Solvate\n[Cr(H₂O)₆]Cl₃')
    f.node('LNK', 'Linkage\nNO₂⁻ / ONO⁻')
    f.node('CRD', 'Coordination\n[Co(NH₃)₆][Cr(CN)₆]')
    f.node('GEO', 'Geometrical (cis / trans)\nMA₂B₂ · MA₄B₂ · fac/mer MA₃B₃')
    f.node('OPT', 'Optical (d / l enantiomers)\nNo plane/centre of symmetry\ncis-[M(AA)₂B₂], [M(AA)₃]')
    f.edge('ROOT', 'STR')
    f.edge('ROOT', 'STE')
    f.edge('STR', 'ION')
    f.edge('STR', 'HYD')
    f.edge('STR', 'LNK')
    f.edge('STR', 'CRD')
    f.edge('STE', 'GEO')
    f.edge('STE', 'OPT')
    return f.to_svg(aria_label='Classification tree of isomerism in coordination compounds')


def make_cft_splitting() -> str:
    """Crystal Field Splitting: Octahedral, Tetrahedral, Square Planar, Jahn-Teller z-out."""
    return '''<svg viewBox="0 0 640 230" role="img" aria-label="Crystal field splitting diagrams for octahedral, tetrahedral, Jahn-Teller distorted, and square planar complexes">
  <rect x="2" y="2" width="636" height="226" rx="8" fill="#F4FAF8" stroke="#0F6A52" stroke-width="1.2"/>
  <!-- Section headers -->
  <text x="82" y="22" font-size="11" font-weight="700" fill="#0A4A39" text-anchor="middle">Octahedral (Oₕ)</text>
  <text x="242" y="22" font-size="11" font-weight="700" fill="#0A4A39" text-anchor="middle">Tetrahedral (Td)</text>
  <text x="402" y="22" font-size="11" font-weight="700" fill="#0A4A39" text-anchor="middle">Jahn-Teller (z-out)</text>
  <text x="558" y="22" font-size="11" font-weight="700" fill="#0A4A39" text-anchor="middle">Square Planar (D₄ₕ)</text>

  <!-- Vertical dividers -->
  <line x1="162" y1="14" x2="162" y2="216" stroke="#C5DFD7" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="322" y1="14" x2="322" y2="216" stroke="#C5DFD7" stroke-width="1" stroke-dasharray="3,3"/>
  <line x1="482" y1="14" x2="482" y2="216" stroke="#C5DFD7" stroke-width="1" stroke-dasharray="3,3"/>

  <!-- Barycentre reference line -->
  <line x1="16" y1="118" x2="624" y2="118" stroke="#7A9A90" stroke-width="1" stroke-dasharray="4,3"/>
  <text x="20" y="113" font-size="8.5" fill="#5A6B65">Barycentre (0)</text>

  <!-- 1. OCTAHEDRAL -->
  <!-- eg (+0.6 Δo) -->
  <line x1="44" y1="68" x2="72" y2="68" stroke="#B85A1A" stroke-width="2.4"/>
  <line x1="88" y1="68" x2="116" y2="68" stroke="#B85A1A" stroke-width="2.4"/>
  <text x="80" y="59" font-size="9.5" font-weight="700" fill="#8C3E0E" text-anchor="middle">eg (+0.6 Δo)</text>
  <text x="80" y="80" font-size="8.2" fill="#5A6B65" text-anchor="middle">dx²-y², dz²</text>
  <!-- t2g (-0.4 Δo) -->
  <line x1="32" y1="154" x2="54" y2="154" stroke="#0F6A52" stroke-width="2.4"/>
  <line x1="68" y1="154" x2="90" y2="154" stroke="#0F6A52" stroke-width="2.4"/>
  <line x1="104" y1="154" x2="126" y2="154" stroke="#0F6A52" stroke-width="2.4"/>
  <text x="80" y="170" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">t₂g (−0.4 Δo)</text>
  <text x="80" y="182" font-size="8.2" fill="#5A6B65" text-anchor="middle">dxy, dxz, dyz</text>
  <!-- Δo arrow -->
  <line x1="138" y1="70" x2="138" y2="152" stroke="#0A4A39" stroke-width="1.2"/>
  <polygon points="138,68 135,74 141,74" fill="#0A4A39"/>
  <polygon points="138,154 135,148 141,148" fill="#0A4A39"/>
  <text x="148" y="112" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">Δo</text>

  <!-- 2. TETRAHEDRAL -->
  <!-- t2 (+0.4 Δt) -->
  <line x1="194" y1="92" x2="216" y2="92" stroke="#B85A1A" stroke-width="2.4"/>
  <line x1="230" y1="92" x2="252" y2="92" stroke="#B85A1A" stroke-width="2.4"/>
  <line x1="266" y1="92" x2="288" y2="92" stroke="#B85A1A" stroke-width="2.4"/>
  <text x="242" y="83" font-size="9.5" font-weight="700" fill="#8C3E0E" text-anchor="middle">t₂ (+0.4 Δt)</text>
  <!-- e (-0.6 Δt) -->
  <line x1="206" y1="138" x2="234" y2="138" stroke="#0F6A52" stroke-width="2.4"/>
  <line x1="250" y1="138" x2="278" y2="138" stroke="#0F6A52" stroke-width="2.4"/>
  <text x="242" y="153" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">e (−0.6 Δt)</text>
  <!-- Δt arrow -->
  <line x1="298" y1="94" x2="298" y2="136" stroke="#0A4A39" stroke-width="1.2"/>
  <polygon points="298,92 295,98 301,98" fill="#0A4A39"/>
  <polygon points="298,138 295,132 301,132" fill="#0A4A39"/>
  <text x="309" y="116" font-size="9" font-weight="700" fill="#0A4A39" text-anchor="middle">Δt</text>
  <text x="242" y="182" font-size="8.8" font-weight="700" fill="#0A4A39" text-anchor="middle">Δt = (4/9) Δo</text>
  <text x="242" y="196" font-size="8.1" fill="#5A6B65" text-anchor="middle">Always high-spin</text>

  <!-- 3. JAHN-TELLER (z-out, e.g. d⁹ Cu²⁺) -->
  <line x1="364" y1="48" x2="404" y2="48" stroke="#B85A1A" stroke-width="2.4"/>
  <text x="410" y="51" font-size="8.8" font-weight="700" fill="#8C3E0E">dx²-y²</text>
  <line x1="364" y1="88" x2="404" y2="88" stroke="#B85A1A" stroke-width="2.4"/>
  <text x="410" y="91" font-size="8.8" font-weight="700" fill="#8C3E0E">dz²</text>
  <!-- split connectors -->
  <line x1="340" y1="68" x2="364" y2="48" stroke="#B85A1A" stroke-width="0.9" stroke-dasharray="2,2"/>
  <line x1="340" y1="68" x2="364" y2="88" stroke="#B85A1A" stroke-width="0.9" stroke-dasharray="2,2"/>
  <!-- t2g split -->
  <line x1="364" y1="142" x2="404" y2="142" stroke="#0F6A52" stroke-width="2.4"/>
  <text x="410" y="145" font-size="8.8" font-weight="700" fill="#0A4A39">dxy</text>
  <line x1="354" y1="168" x2="380" y2="168" stroke="#0F6A52" stroke-width="2.4"/>
  <line x1="388" y1="168" x2="414" y2="168" stroke="#0F6A52" stroke-width="2.4"/>
  <text x="420" y="171" font-size="8.4" fill="#0A4A39">dxz, dyz</text>
  <text x="402" y="196" font-size="8.1" fill="#5A6B65" text-anchor="middle">Strong for d⁹, HS d⁴, LS d⁷</text>

  <!-- 4. SQUARE PLANAR (D4h) -->
  <line x1="514" y1="42" x2="554" y2="42" stroke="#B85A1A" stroke-width="2.4"/>
  <text x="560" y="45" font-size="8.8" font-weight="700" fill="#8C3E0E">dx²-y²</text>
  <line x1="514" y1="100" x2="554" y2="100" stroke="#0F6A52" stroke-width="2.4"/>
  <text x="560" y="103" font-size="8.8" font-weight="700" fill="#0A4A39">dxy</text>
  <line x1="514" y1="138" x2="554" y2="138" stroke="#0F6A52" stroke-width="2.4"/>
  <text x="560" y="141" font-size="8.8" font-weight="700" fill="#0A4A39">dz²</text>
  <line x1="504" y1="170" x2="530" y2="170" stroke="#0F6A52" stroke-width="2.4"/>
  <line x1="538" y1="170" x2="564" y2="170" stroke="#0F6A52" stroke-width="2.4"/>
  <text x="570" y="173" font-size="8.4" fill="#0A4A39">dxz, dyz</text>
  <text x="558" y="196" font-size="8.1" fill="#5A6B65" text-anchor="middle">d⁸: [Ni(CN)₄]²⁻, Pt(II)</text>
  <text x="558" y="210" font-size="8.1" fill="#0A4A39" text-anchor="middle">Δsp ≈ 1.3 Δo (diamag.)</text>

  <!-- Footnote -->
  <text x="82" y="210" font-size="8.1" fill="#5A6B65" text-anchor="middle">t₂g ↓ 0.4Δo · eg ↑ 0.6Δo</text>
  <text x="242" y="210" font-size="8.1" fill="#5A6B65" text-anchor="middle">No inversion centre (g/u)</text>
  <text x="402" y="210" font-size="8.1" fill="#5A6B65" text-anchor="middle">Axial bonds elongated</text>
</svg>'''


def make_spin_state_diagram() -> str:
    """High-spin vs Low-spin octahedral d4-d7 configurations, CFSE and pairing energy P."""
    return '''<svg viewBox="0 0 640 198" role="img" aria-label="High-spin versus low-spin octahedral configurations for d4 to d7 ions with CFSE and pairing energy">
  <rect x="2" y="2" width="636" height="194" rx="8" fill="#F4FAF8" stroke="#0F6A52" stroke-width="1.2"/>
  <text x="320" y="21" font-size="11" font-weight="700" fill="#0A4A39" text-anchor="middle">Octahedral d⁴–d⁷: High-Spin (Weak Field, Δo &lt; P) vs Low-Spin (Strong Field, Δo &gt; P)</text>

  <!-- Column headers -->
  <text x="52" y="42" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">Config</text>
  <text x="195" y="42" font-size="9.5" font-weight="700" fill="#8C3E0E" text-anchor="middle">High-Spin (Δo &lt; P)</text>
  <text x="405" y="42" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">Low-Spin (Δo &gt; P)</text>
  <text x="568" y="42" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">n (HS / LS)</text>
  <line x1="16" y1="48" x2="624" y2="48" stroke="#C5DFD7" stroke-width="1"/>

  <!-- d4 -->
  <text x="52" y="76" font-size="11" font-weight="700" fill="#0A4A39" text-anchor="middle">d⁴</text>
  <rect x="108" y="57" width="174" height="26" rx="5" fill="#FDF2EC" stroke="#B85A1A" stroke-width="1"/>
  <text x="195" y="74" font-size="9.2" fill="#8C3E0E" text-anchor="middle">t₂g³ eg¹ · CFSE = −0.6 Δo</text>
  <rect x="308" y="57" width="194" height="26" rx="5" fill="#E3F2ED" stroke="#0F6A52" stroke-width="1"/>
  <text x="405" y="74" font-size="9.2" fill="#0A4A39" text-anchor="middle">t₂g⁴ eg⁰ · CFSE = −1.6 Δo + P</text>
  <text x="568" y="74" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">4 / 2</text>

  <!-- d5 -->
  <text x="52" y="110" font-size="11" font-weight="700" fill="#0A4A39" text-anchor="middle">d⁵</text>
  <rect x="108" y="91" width="174" height="26" rx="5" fill="#FDF2EC" stroke="#B85A1A" stroke-width="1"/>
  <text x="195" y="108" font-size="9.2" fill="#8C3E0E" text-anchor="middle">t₂g³ eg² · CFSE = 0.0 Δo</text>
  <rect x="308" y="91" width="194" height="26" rx="5" fill="#E3F2ED" stroke="#0F6A52" stroke-width="1"/>
  <text x="405" y="108" font-size="9.2" fill="#0A4A39" text-anchor="middle">t₂g⁵ eg⁰ · CFSE = −2.0 Δo + 2P</text>
  <text x="568" y="108" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">5 / 1</text>

  <!-- d6 -->
  <text x="52" y="144" font-size="11" font-weight="700" fill="#0A4A39" text-anchor="middle">d⁶</text>
  <rect x="108" y="125" width="174" height="26" rx="5" fill="#FDF2EC" stroke="#B85A1A" stroke-width="1"/>
  <text x="195" y="142" font-size="9.2" fill="#8C3E0E" text-anchor="middle">t₂g⁴ eg² · CFSE = −0.4 Δo</text>
  <rect x="308" y="125" width="194" height="26" rx="5" fill="#E3F2ED" stroke="#0F6A52" stroke-width="1"/>
  <text x="405" y="142" font-size="9.2" fill="#0A4A39" text-anchor="middle">t₂g⁶ eg⁰ · CFSE = −2.4 Δo + 2P</text>
  <text x="568" y="142" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">4 / 0 (diamag.)</text>

  <!-- d7 -->
  <text x="52" y="178" font-size="11" font-weight="700" fill="#0A4A39" text-anchor="middle">d⁷</text>
  <rect x="108" y="159" width="174" height="26" rx="5" fill="#FDF2EC" stroke="#B85A1A" stroke-width="1"/>
  <text x="195" y="176" font-size="9.2" fill="#8C3E0E" text-anchor="middle">t₂g⁵ eg² · CFSE = −0.8 Δo</text>
  <rect x="308" y="159" width="194" height="26" rx="5" fill="#E3F2ED" stroke="#0F6A52" stroke-width="1"/>
  <text x="405" y="176" font-size="9.2" fill="#0A4A39" text-anchor="middle">t₂g⁶ eg¹ · CFSE = −1.8 Δo + P</text>
  <text x="568" y="176" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">3 / 1</text>
</svg>'''


def make_bioinorganic_sites() -> str:
    """Schematic active sites of Hb/Mb, Chlorophyll, Vitamin B12, Carbonic Anhydrase / Nitrogenase."""
    return '''<svg viewBox="0 0 640 164" role="img" aria-label="Bioinorganic metal active sites: Hemoglobin heme Fe2+, Chlorophyll Mg2+, Vitamin B12 Co, and Carbonic Anhydrase Zn2+">
  <rect x="2" y="2" width="636" height="160" rx="8" fill="#F4FAF8" stroke="#0F6A52" stroke-width="1.2"/>

  <!-- Card 1: Heme (Hb / Mb) -->
  <rect x="14" y="14" width="144" height="136" rx="6" fill="#FFFFFF" stroke="#0F6A52" stroke-width="1"/>
  <text x="86" y="30" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">Hemoglobin / Myoglobin</text>
  <circle cx="86" cy="76" r="24" fill="#FDF2EC" stroke="#B85A1A" stroke-width="1.5"/>
  <text x="86" y="80" font-size="10.5" font-weight="700" fill="#8C3E0E" text-anchor="middle">Fe²⁺</text>
  <text x="86" y="48" font-size="8" fill="#5A6B65" text-anchor="middle">N</text>
  <text x="86" y="110" font-size="8" fill="#5A6B65" text-anchor="middle">N</text>
  <text x="55" y="79" font-size="8" fill="#5A6B65" text-anchor="middle">N</text>
  <text x="117" y="79" font-size="8" fill="#5A6B65" text-anchor="middle">N</text>
  <text x="86" y="128" font-size="8.2" fill="#0A4A39" text-anchor="middle">Porphyrin + prox. His</text>
  <text x="86" y="141" font-size="8" fill="#5A6B65" text-anchor="middle">O₂ transport / storage</text>

  <!-- Card 2: Chlorophyll -->
  <rect x="170" y="14" width="144" height="136" rx="6" fill="#FFFFFF" stroke="#0F6A52" stroke-width="1"/>
  <text x="242" y="30" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">Chlorophyll (a / b)</text>
  <circle cx="242" cy="76" r="24" fill="#E3F2ED" stroke="#0F6A52" stroke-width="1.5"/>
  <text x="242" y="80" font-size="10.5" font-weight="700" fill="#0A4A39" text-anchor="middle">Mg²⁺</text>
  <text x="242" y="48" font-size="8" fill="#5A6B65" text-anchor="middle">N</text>
  <text x="242" y="110" font-size="8" fill="#5A6B65" text-anchor="middle">N</text>
  <text x="211" y="79" font-size="8" fill="#5A6B65" text-anchor="middle">N</text>
  <text x="273" y="79" font-size="8" fill="#5A6B65" text-anchor="middle">N</text>
  <text x="242" y="128" font-size="8.2" fill="#0A4A39" text-anchor="middle">Chlorin ring (reduced)</text>
  <text x="242" y="141" font-size="8" fill="#5A6B65" text-anchor="middle">Light harvesting (PS I/II)</text>

  <!-- Card 3: Vitamin B12 -->
  <rect x="326" y="14" width="144" height="136" rx="6" fill="#FFFFFF" stroke="#0F6A52" stroke-width="1"/>
  <text x="398" y="30" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">Vitamin B₁₂ (Cobalamin)</text>
  <circle cx="398" cy="76" r="24" fill="#EEF2FC" stroke="#3657B8" stroke-width="1.5"/>
  <text x="398" y="80" font-size="10.5" font-weight="700" fill="#233C85" text-anchor="middle">Co</text>
  <text x="398" y="48" font-size="8" fill="#5A6B65" text-anchor="middle">N</text>
  <text x="398" y="110" font-size="8" fill="#5A6B65" text-anchor="middle">N</text>
  <text x="367" y="79" font-size="8" fill="#5A6B65" text-anchor="middle">N</text>
  <text x="429" y="79" font-size="8" fill="#5A6B65" text-anchor="middle">N</text>
  <text x="398" y="128" font-size="8.2" fill="#0A4A39" text-anchor="middle">Corrin ring (Co⁺/²⁺/³⁺)</text>
  <text x="398" y="141" font-size="8" fill="#5A6B65" text-anchor="middle">Organometallic Co–C bond</text>

  <!-- Card 4: Carbonic Anhydrase / Nitrogenase -->
  <rect x="482" y="14" width="144" height="136" rx="6" fill="#FFFFFF" stroke="#0F6A52" stroke-width="1"/>
  <text x="554" y="30" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">Metalloenzymes</text>
  <rect x="498" y="44" width="112" height="36" rx="5" fill="#E3F2ED" stroke="#0F6A52" stroke-width="1"/>
  <text x="554" y="59" font-size="8.6" font-weight="700" fill="#0A4A39" text-anchor="middle">Zn²⁺ (Carbonic Anhydrase)</text>
  <text x="554" y="72" font-size="7.8" fill="#5A6B65" text-anchor="middle">His₃–Zn–OH₂ · CO₂ ↔ HCO₃⁻</text>
  <rect x="498" y="88" width="112" height="36" rx="5" fill="#FDF2EC" stroke="#B85A1A" stroke-width="1"/>
  <text x="554" y="103" font-size="8.6" font-weight="700" fill="#8C3E0E" text-anchor="middle">FeMoCo (Nitrogenase)</text>
  <text x="554" y="116" font-size="7.8" fill="#5A6B65" text-anchor="middle">N₂ + 8H⁺ + 8e⁻ → 2NH₃ + H₂</text>
  <text x="554" y="141" font-size="8" fill="#5A6B65" text-anchor="middle">d¹⁰ Lewis acid · Fe–S cluster</text>
</svg>'''


def make_pt_isomers() -> str:
    """Three geometrical isomers of square-planar [PtBrCl(NH3)(py)] (GATE XL 2021 PYQ)."""
    return '''<svg viewBox="0 0 600 132" role="img" aria-label="Three geometrical isomers of square planar PtBrCl(NH3)(py)">
  <rect x="2" y="2" width="596" height="128" rx="8" fill="#F4FAF8" stroke="#0F6A52" stroke-width="1.2"/>
  <text x="300" y="20" font-size="10.2" font-weight="700" fill="#0A4A39" text-anchor="middle">Three Geometrical Isomers of Square-Planar [PtBrCl(NH₃)(py)] — MABCD</text>

  <!-- Isomer 1: Br trans to Cl (center 100,72) -->
  <line x1="62" y1="50" x2="138" y2="94" stroke="#5A6B65" stroke-width="1.2"/>
  <line x1="62" y1="94" x2="138" y2="50" stroke="#5A6B65" stroke-width="1.2"/>
  <circle cx="100" cy="72" r="14" fill="#E3F2ED" stroke="#0F6A52" stroke-width="1.4"/>
  <text x="100" y="76" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">Pt</text>
  <text x="52" y="50" font-size="9" font-weight="700" fill="#8C3E0E" text-anchor="middle">Br</text>
  <text x="148" y="99" font-size="9" font-weight="700" fill="#8C3E0E" text-anchor="middle">Cl</text>
  <text x="150" y="50" font-size="9" fill="#0A4A39" text-anchor="middle">NH₃</text>
  <text x="52" y="99" font-size="9" fill="#0A4A39" text-anchor="middle">py</text>
  <text x="100" y="119" font-size="8.2" fill="#5A6B65" text-anchor="middle">Isomer 1: Br trans to Cl</text>

  <!-- Isomer 2: Br trans to NH3 (center 300,72) -->
  <line x1="262" y1="50" x2="338" y2="94" stroke="#5A6B65" stroke-width="1.2"/>
  <line x1="262" y1="94" x2="338" y2="50" stroke="#5A6B65" stroke-width="1.2"/>
  <circle cx="300" cy="72" r="14" fill="#E3F2ED" stroke="#0F6A52" stroke-width="1.4"/>
  <text x="300" y="76" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">Pt</text>
  <text x="252" y="50" font-size="9" font-weight="700" fill="#8C3E0E" text-anchor="middle">Br</text>
  <text x="350" y="99" font-size="9" font-weight="700" fill="#8C3E0E" text-anchor="middle">NH₃</text>
  <text x="348" y="50" font-size="9" fill="#0A4A39" text-anchor="middle">Cl</text>
  <text x="252" y="99" font-size="9" fill="#0A4A39" text-anchor="middle">py</text>
  <text x="300" y="119" font-size="8.2" fill="#5A6B65" text-anchor="middle">Isomer 2: Br trans to NH₃</text>

  <!-- Isomer 3: Br trans to py (center 500,72) -->
  <line x1="462" y1="50" x2="538" y2="94" stroke="#5A6B65" stroke-width="1.2"/>
  <line x1="462" y1="94" x2="538" y2="50" stroke="#5A6B65" stroke-width="1.2"/>
  <circle cx="500" cy="72" r="14" fill="#E3F2ED" stroke="#0F6A52" stroke-width="1.4"/>
  <text x="500" y="76" font-size="9.5" font-weight="700" fill="#0A4A39" text-anchor="middle">Pt</text>
  <text x="452" y="50" font-size="9" font-weight="700" fill="#8C3E0E" text-anchor="middle">Br</text>
  <text x="548" y="99" font-size="9" font-weight="700" fill="#8C3E0E" text-anchor="middle">py</text>
  <text x="548" y="50" font-size="9" fill="#0A4A39" text-anchor="middle">Cl</text>
  <text x="450" y="99" font-size="9" fill="#0A4A39" text-anchor="middle">NH₃</text>
  <text x="500" y="119" font-size="8.2" fill="#5A6B65" text-anchor="middle">Isomer 3: Br trans to py</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    isomerism_tree = make_isomerism_tree()
    cft_splitting = make_cft_splitting()
    spin_state_diagram = make_spin_state_diagram()
    bioinorganic_sites = make_bioinorganic_sites()
    pt_isomers = make_pt_isomers()

    out_path = os.path.join(
        os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'chem-inorganic.mjs'
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_cinorg_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const isomerismTree = fig({js_str(isomerism_tree)}, String.raw`Coordination isomerism: structural vs stereoisomerism (geometrical & optical)`)\n")
        f.write(f"export const cftSplitting = fig({js_str(cft_splitting)}, String.raw`Crystal field splitting: $O_h$ ($\\Delta_o$), $T_d$ ($\\Delta_t=\\frac{{4}}{{9}}\\Delta_o$), Jahn–Teller $z$-out, and square planar ($D_{{4h}}$)`)\n")
        f.write(f"export const spinStateDiagram = fig({js_str(spin_state_diagram)}, String.raw`Octahedral $d^4$–$d^7$: weak-field high-spin ($\\Delta_o < P$) vs strong-field low-spin ($\\Delta_o > P$)`)\n")
        f.write(f"export const bioinorganicSites = fig({js_str(bioinorganic_sites)}, String.raw`Key bioinorganic active sites: heme $\\mathrm{{Fe^{{2+}}}}$, chlorin $\\mathrm{{Mg^{{2+}}}}$, corrin $\\mathrm{{Co}}$, $\\mathrm{{Zn^{{2+}}}}$, and $\\mathrm{{FeMoCo}}$`)\n")
        f.write(f"export const ptIsomers = fig({js_str(pt_isomers)}, String.raw`Square-planar $\\mathrm{{MABCD}}$ has exactly 3 geometrical isomers (fix one ligand, vary its trans partner)`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
