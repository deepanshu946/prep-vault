#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Biochemistry Ch 05:
Cell Biology (bio/cell-biology, theme 'teal').
Outputs: tools/notes/sheets/gate_xl/figs/bio-cell-biology.mjs
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('CS', 'Cell Structure\nProk vs Euk\nEndosymbiosis')
    f.node('OR', 'Organelles &\nEndomembrane\nER · Golgi · Mito', highlight=True)
    f.node('MT', 'Membranes &\nTransport\nNernst · Pumps', highlight=True)
    f.node('CY', 'Cytoskeleton\nMT · Actin · IF\nMotors & Drugs')
    f.node('PT', 'Protein Targeting\nSRP · KDEL · M6P\nNLS · MTS · PTS')
    f.node('CC', 'Cell Cycle\nCDK · Rb · p53\nMitosis/Meiosis', highlight=True)
    f.node('AP', 'Apoptosis & ECM\nCaspases · Collagen\nCell Junctions')
    f.node('CH', 'Chromatin\nNucleosome 147 bp\nHAT/HDAC/HMT')
    f.edge('CS', 'OR', 'compartmentalize')
    f.edge('CS', 'MT', 'boundary')
    f.edge('OR', 'PT', 'signals')
    f.edge('MT', 'PT', 'vesicles')
    f.edge('OR', 'CY', 'trafficking')
    f.edge('CY', 'CC', 'spindle')
    f.edge('CC', 'AP', 'damage')
    f.edge('CC', 'CH', 'condense')
    return f.to_svg(aria_label='Cell Biology concept map connecting structure, organelles, membranes, cytoskeleton, targeting, cycle, apoptosis, and chromatin')


def make_eukaryotic_cell() -> str:
    return '''<svg viewBox="0 0 600 300" role="img" aria-label="Labeled eukaryotic animal cell diagram showing plasma membrane, nucleus, rough and smooth ER, Golgi apparatus, mitochondrion, lysosome, peroxisome, and centrosome">
  <defs>
    <marker id="ec-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,1 L7,4 L0,7 z" fill="#0F6E6E"/>
    </marker>
  </defs>
  <!-- Background -->
  <rect x="4" y="4" width="592" height="292" rx="8" fill="#F4FAFA" stroke="#B7DCDB" stroke-width="1.2"/>
  <text x="16" y="23" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#094040">Eukaryotic Cell — Major Organelles &amp; Endomembrane System</text>

  <!-- Plasma membrane outer ellipse -->
  <ellipse cx="290" cy="160" rx="178" ry="112" fill="#E3F2F1" stroke="#0F6E6E" stroke-width="3.2"/>
  <ellipse cx="290" cy="160" rx="172" ry="106" fill="#F9FCFC" stroke="#2A9D8F" stroke-width="1" stroke-dasharray="4 3"/>

  <!-- Nucleus -->
  <circle cx="235" cy="152" r="52" fill="#D4ECEB" stroke="#094040" stroke-width="2.4"/>
  <circle cx="235" cy="152" r="46" fill="#EAF5F4" stroke="#0F6E6E" stroke-width="1" stroke-dasharray="5 4"/>
  <!-- Nuclear pores -->
  <circle cx="187" cy="134" r="3" fill="#F9FCFC" stroke="#094040" stroke-width="1"/>
  <circle cx="204" cy="110" r="3" fill="#F9FCFC" stroke="#094040" stroke-width="1"/>
  <circle cx="268" cy="112" r="3" fill="#F9FCFC" stroke="#094040" stroke-width="1"/>
  <circle cx="283" cy="164" r="3" fill="#F9FCFC" stroke="#094040" stroke-width="1"/>
  <!-- Nucleolus -->
  <circle cx="228" cy="145" r="19" fill="#0F6E6E" fill-opacity="0.24" stroke="#094040" stroke-width="1.2"/>
  <text x="228" y="148" font-family="system-ui,sans-serif" font-size="7" font-weight="700" fill="#094040" text-anchor="middle">Nucleolus</text>
  <!-- Chromatin squiggles -->
  <path d="M210,174 Q225,168 238,175 T262,169" fill="none" stroke="#0F6E6E" stroke-width="1.2"/>
  <path d="M216,182 Q232,177 248,182" fill="none" stroke="#0F6E6E" stroke-width="1.1"/>
  <text x="235" y="196" font-family="system-ui,sans-serif" font-size="7.3" font-weight="600" fill="#094040" text-anchor="middle">Chromatin</text>

  <!-- Rough ER wrapping around left/bottom of nucleus -->
  <path d="M180,150 Q158,150 158,170 Q158,195 190,206 Q220,217 252,208" fill="none" stroke="#1E7B7B" stroke-width="6" stroke-linecap="round"/>
  <path d="M180,150 Q158,150 158,170 Q158,195 190,206 Q220,217 252,208" fill="none" stroke="#CBE7E6" stroke-width="3" stroke-linecap="round"/>
  <path d="M170,138 Q144,142 144,174 Q144,207 184,221 Q220,232 260,220" fill="none" stroke="#1E7B7B" stroke-width="5.5" stroke-linecap="round"/>
  <path d="M170,138 Q144,142 144,174 Q144,207 184,221 Q220,232 260,220" fill="none" stroke="#CBE7E6" stroke-width="2.6" stroke-linecap="round"/>
  <!-- Ribosome dots on RER -->
  <g fill="#094040">
    <circle cx="155" cy="156" r="1.8"/><circle cx="154" cy="170" r="1.8"/><circle cx="163" cy="188" r="1.8"/>
    <circle cx="182" cy="203" r="1.8"/><circle cx="204" cy="212" r="1.8"/><circle cx="232" cy="212" r="1.8"/>
    <circle cx="141" cy="152" r="1.8"/><circle cx="140" cy="172" r="1.8"/><circle cx="149" cy="196" r="1.8"/>
    <circle cx="172" cy="217" r="1.8"/><circle cx="198" cy="227" r="1.8"/><circle cx="242" cy="226" r="1.8"/>
  </g>

  <!-- Smooth ER (upper-left branch) -->
  <path d="M168,124 Q150,114 162,98 Q174,84 190,94" fill="none" stroke="#2A9D8F" stroke-width="5" stroke-linecap="round"/>
  <path d="M168,124 Q150,114 162,98 Q174,84 190,94" fill="none" stroke="#DFF2EF" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M148,118 Q134,106 146,92" fill="none" stroke="#2A9D8F" stroke-width="4.5" stroke-linecap="round"/>
  <path d="M148,118 Q134,106 146,92" fill="none" stroke="#DFF2EF" stroke-width="2" stroke-linecap="round"/>

  <!-- Golgi Apparatus (right of nucleus) -->
  <g transform="translate(318,128)">
    <path d="M0,4 Q20,-4 42,4" fill="none" stroke="#B45309" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M0,4 Q20,-4 42,4" fill="none" stroke="#FDE8CE" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M-4,15 Q22,7 48,15" fill="none" stroke="#B45309" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M-4,15 Q22,7 48,15" fill="none" stroke="#FDE8CE" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M0,26 Q22,18 46,26" fill="none" stroke="#B45309" stroke-width="5.5" stroke-linecap="round"/>
    <path d="M0,26 Q22,18 46,26" fill="none" stroke="#FDE8CE" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M5,37 Q22,30 40,37" fill="none" stroke="#B45309" stroke-width="5" stroke-linecap="round"/>
    <path d="M5,37 Q22,30 40,37" fill="none" stroke="#FDE8CE" stroke-width="2.2" stroke-linecap="round"/>
    <!-- Vesicles -->
    <circle cx="-10" cy="8" r="4" fill="#FDE8CE" stroke="#B45309" stroke-width="1.2"/>
    <circle cx="54" cy="24" r="4.5" fill="#FDE8CE" stroke="#B45309" stroke-width="1.2"/>
    <circle cx="52" cy="40" r="3.5" fill="#FDE8CE" stroke="#B45309" stroke-width="1.2"/>
    <text x="22" y="-5" font-family="system-ui,sans-serif" font-size="7" font-weight="600" fill="#92400E" text-anchor="middle">cis</text>
    <text x="22" y="48" font-family="system-ui,sans-serif" font-size="7" font-weight="600" fill="#92400E" text-anchor="middle">trans</text>
  </g>

  <!-- Mitochondrion (upper right) -->
  <g transform="translate(362,92) rotate(-18)">
    <ellipse cx="0" cy="0" rx="34" ry="17" fill="#C24D3A" fill-opacity="0.18" stroke="#9E3524" stroke-width="2"/>
    <path d="M-26,0 Q-20,-10 -14,0 T-2,0 T10,0 T22,0 T28,0" fill="none" stroke="#9E3524" stroke-width="1.6"/>
    <path d="M-22,6 Q-14,13 -6,6 T12,6 T24,5" fill="none" stroke="#9E3524" stroke-width="1.3"/>
  </g>

  <!-- Mitochondrion (bottom right) -->
  <g transform="translate(352,226) rotate(12)">
    <ellipse cx="0" cy="0" rx="30" ry="14" fill="#C24D3A" fill-opacity="0.18" stroke="#9E3524" stroke-width="1.8"/>
    <path d="M-22,0 Q-15,-8 -9,0 T4,0 T17,0 T24,0" fill="none" stroke="#9E3524" stroke-width="1.5"/>
  </g>

  <!-- Lysosome -->
  <circle cx="412" cy="176" r="14" fill="#FCE7E1" stroke="#A4452C" stroke-width="1.8"/>
  <text x="412" y="179" font-family="system-ui,sans-serif" font-size="6.8" font-weight="700" fill="#7C2D12" text-anchor="middle">pH 4.8</text>

  <!-- Peroxisome -->
  <circle cx="294" cy="86" r="12" fill="#E8E4F8" stroke="#4B47B0" stroke-width="1.8"/>
  <rect x="289" y="81" width="10" height="10" rx="1.5" fill="#4B47B0" fill-opacity="0.3" stroke="#4B47B0" stroke-width="0.9"/>

  <!-- Centrosome -->
  <g transform="translate(294,205)">
    <rect x="-8" y="-3" width="10" height="4.5" rx="1" fill="#0F6E6E"/>
    <rect x="-1" y="-10" width="4.5" height="10" rx="1" fill="#0F6E6E"/>
    <line x1="0" y1="0" x2="18" y2="-10" stroke="#0F6E6E" stroke-width="0.9" stroke-dasharray="2 2"/>
    <line x1="0" y1="0" x2="20" y2="6" stroke="#0F6E6E" stroke-width="0.9" stroke-dasharray="2 2"/>
    <line x1="0" y1="0" x2="-14" y2="14" stroke="#0F6E6E" stroke-width="0.9" stroke-dasharray="2 2"/>
  </g>

  <!-- Left callout labels -->
  <g font-family="system-ui,sans-serif" font-size="8.6" fill="#0F2C2C">
    <text x="16" y="76" font-weight="700">Smooth ER</text>
    <text x="16" y="87" font-size="7.3" fill="#3B5D5D">Lipid / steroid synth, Ca²⁺</text>
    <line x1="112" y1="81" x2="148" y2="96" stroke="#0F6E6E" stroke-width="1.1" marker-end="url(#ec-arr)"/>

    <text x="16" y="136" font-weight="700">Nucleus + Envelope</text>
    <text x="16" y="147" font-size="7.3" fill="#3B5D5D">Pores, chromatin, rRNA</text>
    <line x1="112" y1="141" x2="184" y2="146" stroke="#0F6E6E" stroke-width="1.1" marker-end="url(#ec-arr)"/>

    <text x="16" y="206" font-weight="700">Rough ER</text>
    <text x="16" y="217" font-size="7.3" fill="#3B5D5D">80S ribosomes, N-glycan</text>
    <line x1="112" y1="210" x2="152" y2="196" stroke="#0F6E6E" stroke-width="1.1" marker-end="url(#ec-arr)"/>

    <text x="16" y="256" font-weight="700">Plasma Membrane</text>
    <text x="16" y="267" font-size="7.3" fill="#3B5D5D">Fluid lipid bilayer</text>
    <line x1="112" y1="258" x2="190" y2="251" stroke="#0F6E6E" stroke-width="1.1" marker-end="url(#ec-arr)"/>
  </g>

  <!-- Right callout labels -->
  <g font-family="system-ui,sans-serif" font-size="8.6" fill="#0F2C2C">
    <text x="480" y="68" font-weight="700">Peroxisome</text>
    <text x="480" y="79" font-size="7.3" fill="#3B5D5D">Catalase, H₂O₂, VLCFA</text>
    <line x1="476" y1="73" x2="307" y2="85" stroke="#0F6E6E" stroke-width="1.1" marker-end="url(#ec-arr)"/>

    <text x="480" y="108" font-weight="700">Mitochondrion</text>
    <text x="480" y="119" font-size="7.3" fill="#3B5D5D">ATP, TCA, β-ox, cristae</text>
    <line x1="476" y1="112" x2="394" y2="96" stroke="#0F6E6E" stroke-width="1.1" marker-end="url(#ec-arr)"/>

    <text x="480" y="148" font-weight="700">Golgi Apparatus</text>
    <text x="480" y="159" font-size="7.3" fill="#3B5D5D">Sorting, O-glycan, M6P</text>
    <line x1="476" y1="152" x2="371" y2="146" stroke="#0F6E6E" stroke-width="1.1" marker-end="url(#ec-arr)"/>

    <text x="480" y="188" font-weight="700">Lysosome</text>
    <text x="480" y="199" font-size="7.3" fill="#3B5D5D">Acid hydrolases (V-ATPase)</text>
    <line x1="476" y1="191" x2="428" y2="179" stroke="#0F6E6E" stroke-width="1.1" marker-end="url(#ec-arr)"/>

    <text x="480" y="232" font-weight="700">Centrosome</text>
    <text x="480" y="243" font-size="7.3" fill="#3B5D5D">MTOC, 9×3 centrioles</text>
    <line x1="476" y1="236" x2="306" y2="210" stroke="#0F6E6E" stroke-width="1.1" marker-end="url(#ec-arr)"/>
  </g>
</svg>'''


def make_fluid_mosaic() -> str:
    heads_top = []
    heads_bot = []
    tails = []
    for i in range(36):
        x = 34 + i * 15
        # skip gaps for transmembrane proteins
        if (150 <= x <= 212) or (310 <= x <= 372) or (442 <= x <= 504):
            continue
        heads_top.append(f'<circle cx="{x}" cy="96" r="5.2" fill="#0F6E6E" stroke="#094040" stroke-width="0.9"/>')
        heads_bot.append(f'<circle cx="{x}" cy="158" r="5.2" fill="#0F6E6E" stroke="#094040" stroke-width="0.9"/>')
        tails.append(f'<path d="M{x-2},101 L{x-3},124 M{x+2},101 L{x+3},124" stroke="#5FA9A8" stroke-width="1.2"/>')
        tails.append(f'<path d="M{x-2},153 L{x-3},130 M{x+2},153 L{x+3},130" stroke="#5FA9A8" stroke-width="1.2"/>')
    # Cholesterol molecules intercalated in bilayer
    chol = [
        '<polygon points="86,108 91,115 91,126 86,130 81,126 81,115" fill="#F59E0B" stroke="#92400E" stroke-width="1"/>',
        '<polygon points="266,125 271,132 271,143 266,147 261,143 261,132" fill="#F59E0B" stroke="#92400E" stroke-width="1"/>',
        '<polygon points="416,108 421,115 421,126 416,130 411,126 411,115" fill="#F59E0B" stroke="#92400E" stroke-width="1"/>',
    ]
    return f'''<svg viewBox="0 0 600 228" role="img" aria-label="Fluid mosaic model of plasma membrane showing phospholipid bilayer, integral proteins, channel, active pump, peripheral protein, cholesterol, and glycocalyx">
  <rect x="4" y="4" width="592" height="220" rx="8" fill="#F4FAFA" stroke="#B7DCDB" stroke-width="1.2"/>
  <text x="16" y="23" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#094040">Fluid Mosaic Model — Plasma Membrane Architecture</text>
  <text x="584" y="42" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700" fill="#0F6E6E" text-anchor="end">EXTRACELLULAR SIDE (high Na⁺, Cl⁻, Ca²⁺)</text>
  <text x="584" y="213" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700" fill="#0F6E6E" text-anchor="end">CYTOSOLIC SIDE (high K⁺, PS lipid)</text>

  <!-- Hydrophobic core band -->
  <rect x="24" y="96" width="552" height="62" fill="#DCEFEF" fill-opacity="0.6"/>
  {''.join(tails)}
  {''.join(heads_top)}
  {''.join(heads_bot)}
  {''.join(chol)}

  <!-- Glycocalyx (glycolipid chain on left lipid) -->
  <g stroke="#B45309" stroke-width="1.5" fill="#FCD34D">
    <line x1="64" y1="91" x2="64" y2="74"/><line x1="64" y1="74" x2="54" y2="62"/><line x1="64" y1="74" x2="74" y2="62"/>
    <circle cx="64" cy="74" r="3.2"/><circle cx="54" cy="62" r="3.2"/><circle cx="74" cy="62" r="3.2"/>
  </g>

  <!-- Integral Transmembrane Ion Channel (x=152..210) -->
  <rect x="152" y="80" width="22" height="94" rx="8" fill="#1D6F6F" stroke="#094040" stroke-width="1.4"/>
  <rect x="188" y="80" width="22" height="94" rx="8" fill="#1D6F6F" stroke="#094040" stroke-width="1.4"/>
  <line x1="181" y1="60" x2="181" y2="185" stroke="#C24D3A" stroke-width="1.8" stroke-dasharray="4 3"/>
  <polygon points="181,188 177,180 185,180" fill="#C24D3A"/>
  <text x="181" y="55" font-family="system-ui,sans-serif" font-size="7.5" font-weight="700" fill="#9E3524" text-anchor="middle">Ions</text>

  <!-- Glycoprotein α-helical receptor (x=314..368) -->
  <rect x="316" y="76" width="50" height="102" rx="14" fill="#2A9D8F" stroke="#094040" stroke-width="1.4"/>
  <path d="M326,95 Q341,105 326,115 T326,135 T326,155" fill="none" stroke="#E6F4F3" stroke-width="1.8"/>
  <path d="M352,95 Q341,105 352,115 T352,135 T352,155" fill="none" stroke="#E6F4F3" stroke-width="1.8"/>
  <g stroke="#B45309" stroke-width="1.4" fill="#FCD34D">
    <line x1="341" y1="76" x2="341" y2="58"/><line x1="341" y1="64" x2="328" y2="52"/><line x1="341" y1="64" x2="354" y2="52"/>
    <circle cx="341" cy="58" r="3.2"/><circle cx="328" cy="52" r="3.2"/><circle cx="354" cy="52" r="3.2"/>
  </g>

  <!-- Active Pump (ATP-driven transporter x=446..500) -->
  <path d="M446,84 Q446,74 460,74 L468,74 Q473,108 468,142 L460,180 Q446,180 446,168 Z" fill="#4B47B0" stroke="#2D2A70" stroke-width="1.3"/>
  <path d="M500,84 Q500,74 486,74 L478,74 Q473,108 478,142 L486,180 Q500,180 500,168 Z" fill="#4B47B0" stroke="#2D2A70" stroke-width="1.3"/>
  <rect x="442" y="182" width="62" height="15" rx="4" fill="#EDE9FE" stroke="#4B47B0" stroke-width="1"/>
  <text x="473" y="192.5" font-family="system-ui,sans-serif" font-size="7.2" font-weight="700" fill="#2D2A70" text-anchor="middle">ATP → ADP + Pi</text>

  <!-- Peripheral Protein (cytosolic) -->
  <ellipse cx="250" cy="176" rx="28" ry="12" fill="#D97706" fill-opacity="0.28" stroke="#92400E" stroke-width="1.4"/>
  <text x="250" y="179" font-family="system-ui,sans-serif" font-size="7.2" font-weight="700" fill="#78350F" text-anchor="middle">Peripheral</text>

  <!-- Labels -->
  <rect x="97" y="117" width="50" height="23" rx="3" fill="#F4FAFA" fill-opacity="0.92" stroke="#B7DCDB" stroke-width="0.6"/>
  <rect x="61" y="138" width="50" height="13" rx="3" fill="#FEF3C7" fill-opacity="0.95" stroke="#D97706" stroke-width="0.6"/>
  <g font-family="system-ui,sans-serif" font-size="8" font-weight="700" fill="#094040">
    <text x="64" y="48" text-anchor="middle">Glycolipid</text>
    <text x="86" y="147.5" font-size="7.3" text-anchor="middle" fill="#92400E">Cholesterol</text>
    <text x="181" y="198" text-anchor="middle">Channel Protein</text>
    <text x="341" y="42" text-anchor="middle">Glycocalyx / Receptor</text>
    <text x="473" y="64" text-anchor="middle" fill="#2D2A70">Active Pump</text>
    <text x="122" y="127" font-size="6.9" fill="#094040" text-anchor="middle">Hydrophobic</text>
    <text x="122" y="135.5" font-size="6.9" fill="#094040" text-anchor="middle">acyl tails</text>
  </g>
</svg>'''


def make_vesicular_trafficking() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('ER', 'Rough ER\nFolding · N-glycan\nKDEL retention', highlight=True)
    f.node('CG', 'cis-Golgi\nM6P tagging\nCisternal sorting')
    f.node('TG', 'trans-Golgi (TGN)\nO-glycan · Cleavage\nSorting hub', highlight=True)
    f.node('LY', 'Lysosome\nAcid hydrolases\n(pH 4.8)')
    f.node('PM', 'Plasma Membrane\nConstitutive / Reg.\nExocytosis')
    f.node('EE', 'Early Endosome\nReceptor recycling\nClathrin intake')
    f.edge('ER', 'CG', 'COPII (Sar1)')
    f.edge('CG', 'ER', 'COPI (Arf1)')
    f.edge('CG', 'TG', 'maturation')
    f.edge('TG', 'LY', 'M6P + Clathrin')
    f.edge('TG', 'PM', 'secretory')
    f.edge('PM', 'EE', 'Clathrin / AP2')
    f.edge('EE', 'LY', 'degrade')
    return f.to_svg(aria_label='Vesicular trafficking: ER via COPII to cis-Golgi and trans-Golgi, retrograde COPI, M6P to lysosome, exocytosis, and clathrin endocytosis')


def make_cytoskeleton_grid() -> str:
    return '''<svg viewBox="0 0 600 218" role="img" aria-label="Comparison of Microtubules, Actin Microfilaments, and Intermediate Filaments with diameters, subunits, polarity, and motor proteins">
  <rect x="4" y="4" width="592" height="210" rx="8" fill="#F4FAFA" stroke="#B7DCDB" stroke-width="1.2"/>
  <text x="16" y="23" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#094040">Cytoskeletal Filaments — Structure, Polarity &amp; Motor Proteins</text>

  <!-- Panel 1: Microtubule -->
  <rect x="14" y="34" width="184" height="168" rx="6" fill="#FFFFFF" stroke="#0F6E6E" stroke-width="1.3"/>
  <rect x="14" y="34" width="184" height="24" rx="5" fill="#0F6E6E"/>
  <text x="106" y="50" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Microtubule (25 nm)</text>
  <!-- Hollow tube with 13 protofilaments hint -->
  <ellipse cx="44" cy="94" rx="10" ry="20" fill="#D4ECEB" stroke="#094040" stroke-width="1.4"/>
  <rect x="44" y="74" width="124" height="40" fill="#0F6E6E" fill-opacity="0.16" stroke="none"/>
  <line x1="44" y1="74" x2="168" y2="74" stroke="#094040" stroke-width="1.4"/>
  <line x1="44" y1="84" x2="168" y2="84" stroke="#0F6E6E" stroke-width="0.9"/>
  <line x1="44" y1="94" x2="168" y2="94" stroke="#0F6E6E" stroke-width="0.9"/>
  <line x1="44" y1="104" x2="168" y2="104" stroke="#0F6E6E" stroke-width="0.9"/>
  <line x1="44" y1="114" x2="168" y2="114" stroke="#094040" stroke-width="1.4"/>
  <ellipse cx="168" cy="94" rx="10" ry="20" fill="#A7D8D6" stroke="#094040" stroke-width="1.4"/>
  <ellipse cx="168" cy="94" rx="4.5" ry="10" fill="#FFFFFF" stroke="#094040" stroke-width="0.9"/>
  <text x="34" y="128" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#9E3524">− end</text>
  <text x="150" y="128" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#0F6E6E">+ end</text>
  <text x="106" y="146" font-family="system-ui,sans-serif" font-size="8" font-weight="600" fill="#094040" text-anchor="middle">13 protofilaments (α/β-tubulin)</text>
  <text x="106" y="160" font-family="system-ui,sans-serif" font-size="7.8" fill="#3B5D5D" text-anchor="middle">GTP cap · Dynamic instability</text>
  <text x="106" y="176" font-family="system-ui,sans-serif" font-size="7.8" font-weight="700" fill="#0F6E6E" text-anchor="middle">Kinesin → (+) | Dynein → (−)</text>
  <text x="106" y="191" font-family="system-ui,sans-serif" font-size="7.3" fill="#526E6E" text-anchor="middle">Spindle · Cilia (9+2) · Axons</text>

  <!-- Panel 2: Actin -->
  <rect x="208" y="34" width="184" height="168" rx="6" fill="#FFFFFF" stroke="#B45309" stroke-width="1.3"/>
  <rect x="208" y="34" width="184" height="24" rx="5" fill="#B45309"/>
  <text x="300" y="50" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Actin Filament (7 nm)</text>
  <!-- Double helix beads -->
  <g fill="#F59E0B" stroke="#92400E" stroke-width="1">
    <circle cx="240" cy="88" r="6"/><circle cx="254" cy="94" r="6"/><circle cx="268" cy="100" r="6"/>
    <circle cx="282" cy="94" r="6"/><circle cx="296" cy="88" r="6"/><circle cx="310" cy="94" r="6"/>
    <circle cx="324" cy="100" r="6"/><circle cx="338" cy="94" r="6"/><circle cx="352" cy="88" r="6"/>
  </g>
  <g fill="#FDE68A" stroke="#92400E" stroke-width="1">
    <circle cx="240" cy="100" r="6"/><circle cx="254" cy="94" r="6"/><circle cx="268" cy="88" r="6"/>
    <circle cx="282" cy="94" r="6"/><circle cx="296" cy="100" r="6"/><circle cx="310" cy="94" r="6"/>
    <circle cx="324" cy="88" r="6"/><circle cx="338" cy="94" r="6"/><circle cx="352" cy="100" r="6"/>
  </g>
  <text x="228" y="128" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#9E3524">− (pointed)</text>
  <text x="328" y="128" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#B45309">+ (barbed)</text>
  <text x="300" y="146" font-family="system-ui,sans-serif" font-size="8" font-weight="600" fill="#78350F" text-anchor="middle">2-stranded G/F-actin helix</text>
  <text x="300" y="160" font-family="system-ui,sans-serif" font-size="7.8" fill="#5C4033" text-anchor="middle">ATP hydrolysis · Treadmilling</text>
  <text x="300" y="176" font-family="system-ui,sans-serif" font-size="7.8" font-weight="700" fill="#B45309" text-anchor="middle">Myosin motors (mostly → +)</text>
  <text x="300" y="191" font-family="system-ui,sans-serif" font-size="7.3" fill="#5C4033" text-anchor="middle">Muscle · Cortex · Microvilli</text>

  <!-- Panel 3: Intermediate Filament -->
  <rect x="402" y="34" width="184" height="168" rx="6" fill="#FFFFFF" stroke="#4B47B0" stroke-width="1.3"/>
  <rect x="402" y="34" width="184" height="24" rx="5" fill="#4B47B0"/>
  <text x="494" y="50" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Intermediate Fil. (10 nm)</text>
  <!-- Rope-like braided strands -->
  <g fill="none" stroke-width="4" stroke-linecap="round">
    <path d="M428,84 L558,84" stroke="#6D6AE0"/>
    <path d="M428,91 L558,91" stroke="#4B47B0"/>
    <path d="M428,98 L558,98" stroke="#8B89EC"/>
    <path d="M428,105 L558,105" stroke="#3730A3"/>
  </g>
  <line x1="452" y1="81" x2="452" y2="108" stroke="#FFFFFF" stroke-width="1.4"/>
  <line x1="494" y1="81" x2="494" y2="108" stroke="#FFFFFF" stroke-width="1.4"/>
  <line x1="536" y1="81" x2="536" y2="108" stroke="#FFFFFF" stroke-width="1.4"/>
  <text x="494" y="128" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#4B47B0" text-anchor="middle">NONPOLAR (symmetric)</text>
  <text x="494" y="146" font-family="system-ui,sans-serif" font-size="8" font-weight="600" fill="#2D2A70" text-anchor="middle">8 protofilaments · Antiparallel</text>
  <text x="494" y="160" font-family="system-ui,sans-serif" font-size="7.8" fill="#433F6B" text-anchor="middle">No ATP/GTP needed · No motors</text>
  <text x="494" y="176" font-family="system-ui,sans-serif" font-size="7.8" font-weight="700" fill="#4B47B0" text-anchor="middle">Keratin · Vimentin · Lamin</text>
  <text x="494" y="191" font-family="system-ui,sans-serif" font-size="7.3" fill="#433F6B" text-anchor="middle">Tensile strength · Desmosomes</text>
</svg>'''


def make_cell_cycle_checkpoints() -> str:
    return '''<svg viewBox="0 0 600 282" role="img" aria-label="Eukaryotic cell cycle diagram showing G1, S, G2, M, and G0 phases with Cyclin-CDK pairs, Rb-E2F restriction point, p53/p21, and SAC APC/C checkpoints">
  <rect x="4" y="4" width="592" height="274" rx="8" fill="#F4FAFA" stroke="#B7DCDB" stroke-width="1.2"/>
  <text x="16" y="22" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#094040">Cell Cycle Phases, Cyclin–CDK Complexes &amp; Major Checkpoints</text>

  <!-- Center circle ring (direct coords, r=74 centered at 286,158 so callout boxes never overlap) -->
  <!-- G1: 25 deg to 180 deg -->
  <path d="M 353,189 A 74,74 0 0,1 212,158" fill="none" stroke="#0F6E6E" stroke-width="26"/>
  <!-- S: 180 deg to 285 deg -->
  <path d="M 212,158 A 74,74 0 0,1 305,87" fill="none" stroke="#2A9D8F" stroke-width="26"/>
  <!-- G2: 285 deg to 345 deg -->
  <path d="M 305,87 A 74,74 0 0,1 357,139" fill="none" stroke="#B45309" stroke-width="26"/>
  <!-- M: 345 deg to 25 deg -->
  <path d="M 357,139 A 74,74 0 0,1 353,189" fill="none" stroke="#C24D3A" stroke-width="26"/>

  <!-- Inner white hole -->
  <circle cx="286" cy="158" r="56" fill="#F4FAFA"/>
  <text x="286" y="148" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#094040" text-anchor="middle">Interphase</text>
  <text x="286" y="160" font-family="system-ui,sans-serif" font-size="7.8" fill="#3B5D5D" text-anchor="middle">G1+S+G2 (~90%)</text>
  <text x="286" y="174" font-family="system-ui,sans-serif" font-size="7.8" font-weight="700" fill="#C24D3A" text-anchor="middle">M phase (~10%)</text>

  <!-- Phase labels neatly centered inside arcs -->
  <text x="272" y="236" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">G1 (2C)</text>
  <text x="252" y="96" font-family="system-ui,sans-serif" font-size="8.0" font-weight="700" fill="#FFFFFF" text-anchor="middle">S (2→4C)</text>
  <text x="336" y="114" font-family="system-ui,sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">G2</text>
  <text x="360" y="167" font-family="system-ui,sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">M</text>

  <!-- Checkpoint bars -->
  <line x1="196" y1="158" x2="228" y2="158" stroke="#991B1B" stroke-width="3.2"/>
  <line x1="352" y1="140" x2="379" y2="132" stroke="#991B1B" stroke-width="3.2"/>
  <line x1="350" y1="187" x2="379" y2="196" stroke="#991B1B" stroke-width="3.2"/>

  <!-- G0 exit bubble -->
  <circle cx="212" cy="238" r="22" fill="#E6F4F3" stroke="#0F6E6E" stroke-width="1.4" stroke-dasharray="4 2"/>
  <text x="212" y="236" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#094040" text-anchor="middle">G0</text>
  <text x="212" y="246" font-family="system-ui,sans-serif" font-size="6.4" fill="#3B5D5D" text-anchor="middle">quiescent</text>
  <line x1="230" y1="226" x2="246" y2="218" stroke="#0F6E6E" stroke-width="1.2"/>

  <!-- Left callouts: G1/S Restriction & S phase -->
  <rect x="14" y="48" width="160" height="58" rx="5" fill="#FFFFFF" stroke="#2A9D8F" stroke-width="1.2"/>
  <text x="22" y="63" font-family="system-ui,sans-serif" font-size="8.4" font-weight="700" fill="#0F6E6E">S-Phase Entry</text>
  <text x="22" y="76" font-family="system-ui,sans-serif" font-size="7.5" fill="#0F2C2C">Cyclin E–CDK2 → G1/S</text>
  <text x="22" y="88" font-family="system-ui,sans-serif" font-size="7.5" fill="#0F2C2C">Cyclin A–CDK2 → DNA repl.</text>
  <text x="22" y="100" font-family="system-ui,sans-serif" font-size="7.1" fill="#526E6E">Histones &amp; cohesin loading</text>

  <rect x="14" y="124" width="160" height="62" rx="5" fill="#FEF2F2" stroke="#B91C1C" stroke-width="1.2"/>
  <text x="22" y="139" font-family="system-ui,sans-serif" font-size="8.4" font-weight="700" fill="#991B1B">G1/S Checkpoint (R-point)</text>
  <text x="22" y="152" font-family="system-ui,sans-serif" font-size="7.5" fill="#0F2C2C">Cyclin D–CDK4/6 → p-Rb</text>
  <text x="22" y="164" font-family="system-ui,sans-serif" font-size="7.5" fill="#0F2C2C">Releases E2F → S genes</text>
  <text x="22" y="177" font-family="system-ui,sans-serif" font-size="7.2" font-weight="600" fill="#991B1B">DNA damage → p53 → p21</text>

  <!-- Right callouts: G2/M & SAC / APC/C -->
  <rect x="412" y="48" width="174" height="60" rx="5" fill="#FFFBEB" stroke="#B45309" stroke-width="1.2"/>
  <text x="420" y="63" font-family="system-ui,sans-serif" font-size="8.4" font-weight="700" fill="#92400E">G2/M Checkpoint (MPF)</text>
  <text x="420" y="76" font-family="system-ui,sans-serif" font-size="7.5" fill="#0F2C2C">Cyclin B–CDK1 (MPF) triggers M</text>
  <text x="420" y="88" font-family="system-ui,sans-serif" font-size="7.5" fill="#0F2C2C">Wee1 inhibits · Cdc25 activates</text>
  <text x="420" y="100" font-family="system-ui,sans-serif" font-size="7.1" fill="#78350F">Verifies complete DNA replication</text>

  <rect x="412" y="122" width="174" height="64" rx="5" fill="#FEF2F2" stroke="#C24D3A" stroke-width="1.2"/>
  <text x="420" y="137" font-family="system-ui,sans-serif" font-size="8.4" font-weight="700" fill="#9E3524">M Checkpoint (SAC)</text>
  <text x="420" y="150" font-family="system-ui,sans-serif" font-size="7.5" fill="#0F2C2C">Unattached kinetochore → Mad2</text>
  <text x="420" y="162" font-family="system-ui,sans-serif" font-size="7.5" fill="#0F2C2C">Blocks APC/C–Cdc20 activation</text>
  <text x="420" y="175" font-family="system-ui,sans-serif" font-size="7.2" font-weight="600" fill="#9E3524">Aligned → Securin cleaved</text>

  <rect x="412" y="200" width="174" height="54" rx="5" fill="#FFFFFF" stroke="#0F6E6E" stroke-width="1.2"/>
  <text x="420" y="215" font-family="system-ui,sans-serif" font-size="8.2" font-weight="700" fill="#0F6E6E">Mitotic Exit (Anaphase → G1)</text>
  <text x="420" y="228" font-family="system-ui,sans-serif" font-size="7.4" fill="#0F2C2C">Separase cleaves cohesin rings</text>
  <text x="420" y="241" font-family="system-ui,sans-serif" font-size="7.4" fill="#0F2C2C">APC/C degrades Cyclin B → 2C</text>

  <!-- Connector lines -->
  <line x1="174" y1="158" x2="196" y2="158" stroke="#B91C1C" stroke-width="1.2"/>
  <line x1="379" y1="132" x2="412" y2="82" stroke="#B45309" stroke-width="1.2"/>
  <line x1="379" y1="196" x2="412" y2="158" stroke="#C24D3A" stroke-width="1.2"/>
</svg>'''


def make_apoptosis_pathways() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('EX1', 'Death Ligand\nFasL / TNF-α')
    f.node('EX2', 'Death Receptor\nFas / TNFR → FADD')
    f.node('C8', 'Initiator\nCaspase-8', highlight=True)
    f.node('IN1', 'Cell Stress\nDNA damage / ROS')
    f.node('IN2', 'MOMP (Bax/Bak)\nvs Bcl-2 / Bcl-xL')
    f.node('APF', 'Apoptosome\nCyt c + Apaf-1 + dATP')
    f.node('C9', 'Initiator\nCaspase-9', highlight=True)
    f.node('C3', 'Executioner Caspase-3 / 7\nCAD DNA ladder · Lamin cleavage\nBlebbing · PS externalization', highlight=True)
    f.edge('EX1', 'EX2', 'trimers')
    f.edge('EX2', 'C8', 'DISC')
    f.edge('IN1', 'IN2', 'p53/BH3')
    f.edge('IN2', 'APF', 'Cyt c release')
    f.edge('APF', 'C9', 'procasp-9')
    f.edge('C8', 'C3', 'cleave')
    f.edge('C9', 'C3', 'cleave')
    return f.to_svg(aria_label='Apoptosis pathways: Extrinsic Fas/Caspase-8 and Intrinsic Cytochrome c/Apaf-1/Caspase-9 converging on Caspase-3/7')


def make_chromatin_levels() -> str:
    return '''<svg viewBox="0 0 600 218" role="img" aria-label="Hierarchy of eukaryotic chromatin compaction from 2 nm DNA double helix to 11 nm nucleosome, 30 nm fiber, 300 nm loops, and 1400 nm metaphase chromosome">
  <rect x="4" y="4" width="592" height="210" rx="8" fill="#F4FAFA" stroke="#B7DCDB" stroke-width="1.2"/>
  <text x="16" y="23" font-family="system-ui,sans-serif" font-size="11" font-weight="700" fill="#094040">Chromatin Architecture — Levels of DNA Compaction (~10,000-fold total)</text>

  <!-- Step 1: 2 nm DNA -->
  <rect x="14" y="38" width="98" height="162" rx="6" fill="#FFFFFF" stroke="#0F6E6E" stroke-width="1.1"/>
  <path d="M26,76 Q40,56 54,76 T82,76 T102,76" fill="none" stroke="#0F6E6E" stroke-width="2.2"/>
  <path d="M26,76 Q40,96 54,76 T82,76 T102,76" fill="none" stroke="#2A9D8F" stroke-width="2.2"/>
  <text x="63" y="120" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#094040" text-anchor="middle">2 nm</text>
  <text x="63" y="135" font-family="system-ui,sans-serif" font-size="8" font-weight="600" fill="#0F6E6E" text-anchor="middle">DNA Duplex</text>
  <text x="63" y="152" font-family="system-ui,sans-serif" font-size="7.2" fill="#3B5D5D" text-anchor="middle">0.34 nm / bp</text>
  <text x="63" y="164" font-family="system-ui,sans-serif" font-size="7.2" fill="#3B5D5D" text-anchor="middle">B-form right-</text>
  <text x="63" y="175" font-family="system-ui,sans-serif" font-size="7.2" fill="#3B5D5D" text-anchor="middle">handed helix</text>

  <!-- Arrow 1->2 -->
  <polygon points="116,118 124,114 124,122" fill="#0F6E6E" transform="rotate(180 120 118)"/>

  <!-- Step 2: 11 nm Nucleosome -->
  <rect x="128" y="38" width="122" height="162" rx="6" fill="#FFFFFF" stroke="#0F6E6E" stroke-width="1.3"/>
  <circle cx="187" cy="76" r="23" fill="#D4ECEB" stroke="#094040" stroke-width="1.5"/>
  <!-- DNA wrapping cleanly along rim -->
  <path d="M138,76 L163,66 Q187,47 211,66 Q216,78 206,90 Q187,104 166,89" fill="none" stroke="#C24D3A" stroke-width="2.1"/>
  <path d="M164,84 Q187,101 212,82 L240,76" fill="none" stroke="#C24D3A" stroke-width="2.1"/>
  <text x="187" y="73" font-family="system-ui,sans-serif" font-size="6.4" font-weight="700" fill="#094040" text-anchor="middle">H2A·H2B</text>
  <text x="187" y="82" font-family="system-ui,sans-serif" font-size="6.4" font-weight="700" fill="#094040" text-anchor="middle">H3·H4 (×2)</text>
  <!-- H1 linker -->
  <rect x="213" y="74" width="10" height="18" rx="3" fill="#B45309"/>
  <text x="226" y="87" font-family="system-ui,sans-serif" font-size="7" font-weight="700" fill="#92400E">H1</text>
  <text x="189" y="120" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#094040" text-anchor="middle">11 nm</text>
  <text x="189" y="135" font-family="system-ui,sans-serif" font-size="8" font-weight="600" fill="#0F6E6E" text-anchor="middle">Nucleosome</text>
  <text x="189" y="152" font-family="system-ui,sans-serif" font-size="7.2" fill="#3B5D5D" text-anchor="middle">147 bp (~1.65 turns)</text>
  <text x="189" y="164" font-family="system-ui,sans-serif" font-size="7.2" fill="#3B5D5D" text-anchor="middle">Octamer core + H1</text>
  <text x="189" y="176" font-family="system-ui,sans-serif" font-size="7.2" font-weight="600" fill="#9E3524" text-anchor="middle">~6–7× compaction</text>

  <!-- Arrow 2->3 -->
  <polygon points="254,118 262,114 262,122" fill="#0F6E6E" transform="rotate(180 258 118)"/>

  <!-- Step 3: 30 nm Fiber -->
  <rect x="266" y="38" width="100" height="162" rx="6" fill="#FFFFFF" stroke="#0F6E6E" stroke-width="1.1"/>
  <g fill="#2A9D8F" stroke="#094040" stroke-width="1">
    <circle cx="290" cy="64" r="8"/><circle cx="308" cy="64" r="8"/><circle cx="326" cy="64" r="8"/><circle cx="344" cy="64" r="8"/>
    <circle cx="299" cy="80" r="8"/><circle cx="317" cy="80" r="8"/><circle cx="335" cy="80" r="8"/>
    <circle cx="290" cy="96" r="8"/><circle cx="308" cy="96" r="8"/><circle cx="326" cy="96" r="8"/><circle cx="344" cy="96" r="8"/>
  </g>
  <text x="316" y="120" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#094040" text-anchor="middle">30 nm</text>
  <text x="316" y="135" font-family="system-ui,sans-serif" font-size="8" font-weight="600" fill="#0F6E6E" text-anchor="middle">Solenoid Fiber</text>
  <text x="316" y="152" font-family="system-ui,sans-serif" font-size="7.2" fill="#3B5D5D" text-anchor="middle">6 nucleosomes/turn</text>
  <text x="316" y="164" font-family="system-ui,sans-serif" font-size="7.2" fill="#3B5D5D" text-anchor="middle">Stabilized by H1</text>
  <text x="316" y="176" font-family="system-ui,sans-serif" font-size="7.2" font-weight="600" fill="#9E3524" text-anchor="middle">~40× compaction</text>

  <!-- Arrow 3->4 -->
  <polygon points="370,118 378,114 378,122" fill="#0F6E6E" transform="rotate(180 374 118)"/>

  <!-- Step 4: 300 nm Loops -->
  <rect x="382" y="38" width="98" height="162" rx="6" fill="#FFFFFF" stroke="#0F6E6E" stroke-width="1.1"/>
  <path d="M394,88 L468,88" stroke="#094040" stroke-width="2.6"/>
  <path d="M402,88 Q402,52 414,52 Q426,52 426,88" fill="none" stroke="#0F6E6E" stroke-width="2.2"/>
  <path d="M430,88 Q430,50 444,50 Q458,50 458,88" fill="none" stroke="#0F6E6E" stroke-width="2.2"/>
  <path d="M416,88 Q416,108 430,108 Q444,108 444,88" fill="none" stroke="#2A9D8F" stroke-width="2.2"/>
  <text x="431" y="120" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#094040" text-anchor="middle">300 nm</text>
  <text x="431" y="135" font-family="system-ui,sans-serif" font-size="8" font-weight="600" fill="#0F6E6E" text-anchor="middle">Looped Domains</text>
  <text x="431" y="152" font-family="system-ui,sans-serif" font-size="7.2" fill="#3B5D5D" text-anchor="middle">Cohesin / condensin</text>
  <text x="431" y="164" font-family="system-ui,sans-serif" font-size="7.2" fill="#3B5D5D" text-anchor="middle">scaffold attachment</text>
  <text x="431" y="176" font-family="system-ui,sans-serif" font-size="7.2" font-weight="600" fill="#9E3524" text-anchor="middle">~1,000× compaction</text>

  <!-- Arrow 4->5 -->
  <polygon points="484,118 492,114 492,122" fill="#0F6E6E" transform="rotate(180 488 118)"/>

  <!-- Step 5: 1400 nm Metaphase Chromosome -->
  <rect x="496" y="38" width="90" height="162" rx="6" fill="#FFFFFF" stroke="#0F6E6E" stroke-width="1.3"/>
  <path d="M524,52 Q538,76 524,104" fill="none" stroke="#0F6E6E" stroke-width="10" stroke-linecap="round"/>
  <path d="M558,52 Q544,76 558,104" fill="none" stroke="#0F6E6E" stroke-width="10" stroke-linecap="round"/>
  <circle cx="541" cy="78" r="5" fill="#C24D3A" stroke="#FFFFFF" stroke-width="1.2"/>
  <text x="541" y="120" font-family="system-ui,sans-serif" font-size="9" font-weight="700" fill="#094040" text-anchor="middle">1400 nm</text>
  <text x="541" y="135" font-family="system-ui,sans-serif" font-size="8" font-weight="600" fill="#0F6E6E" text-anchor="middle">Chromosome</text>
  <text x="541" y="152" font-family="system-ui,sans-serif" font-size="7.2" fill="#3B5D5D" text-anchor="middle">Sister chromatids</text>
  <text x="541" y="164" font-family="system-ui,sans-serif" font-size="7.2" fill="#3B5D5D" text-anchor="middle">+ centromere</text>
  <text x="541" y="176" font-family="system-ui,sans-serif" font-size="7.2" font-weight="600" fill="#9E3524" text-anchor="middle">~10,000× total</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    eukaryotic_cell = make_eukaryotic_cell()
    fluid_mosaic = make_fluid_mosaic()
    vesicular_trafficking = make_vesicular_trafficking()
    cytoskeleton_grid = make_cytoskeleton_grid()
    cell_cycle_checkpoints = make_cell_cycle_checkpoints()
    apoptosis_pathways = make_apoptosis_pathways()
    chromatin_levels = make_chromatin_levels()

    out_path = os.path.join(
        os.path.dirname(__file__),
        'sheets', 'gate_xl', 'figs', 'bio-cell-biology.mjs',
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_cell_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const eukaryoticCell = fig({js_str(eukaryotic_cell)}, String.raw`Eukaryotic cell: double-membraned nucleus & mitochondria, continuous ER–Golgi–lysosome endomembrane network, catalase-rich peroxisomes, and MTOC centrosome`)\n")
        f.write(f"export const fluidMosaic = fig({js_str(fluid_mosaic)}, String.raw`Fluid mosaic bilayer: amphipathic phospholipids, fluidity-buffering cholesterol, outer glycocalyx, passive channels, and ATP-driven active pumps`)\n")
        f.write(f"export const vesicularTrafficking = fig({js_str(vesicular_trafficking)}, String.raw`Anterograde COPII (ER→Golgi) vs retrograde COPI (Golgi→ER); M6P tags lysosomal cargo; clathrin mediates TGN→lysosome and endocytosis`)\n")
        f.write(f"export const cytoskeletonGrid = fig({js_str(cytoskeleton_grid)}, String.raw`Three filament systems: polarized 25 nm microtubules (GTP), polarized 7 nm actin (ATP), and nonpolar 10 nm intermediate filaments (structural)`)\n")
        f.write(f"export const cellCycleCheckpoints = fig({js_str(cell_cycle_checkpoints)}, String.raw`Cell cycle checkpoints: R-point (Rb–E2F, p53/p21), G2/M (Cyclin B–CDK1, Wee1/Cdc25), and SAC (Mad2 blocking APC/C–Cdc20 until alignment)`)\n")
        f.write(f"export const apoptosisPathways = fig({js_str(apoptosis_pathways)}, String.raw`Intrinsic (Cyt c/Apaf-1/Caspase-9) and extrinsic (Fas/FADD/Caspase-8) pathways converge on executioner Caspase-3/7`)\n")
        f.write(f"export const chromatinLevels = fig({js_str(chromatin_levels)}, String.raw`Hierarchical DNA compaction: 2 nm helix → 11 nm nucleosome (147 bp + octamer + H1) → 30 nm fiber → 300 nm loops → 1400 nm metaphase chromosome`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
