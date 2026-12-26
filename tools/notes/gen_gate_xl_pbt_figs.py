#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Botany Ch 03:
Plant Biotechnology.
Outputs: tools/notes/sheets/gate_xl/figs/bio-plant-biotech.mjs
Theme: pine (#1B4D3E primary, #2A6F5B secondary, #EDF5F2 tint, #B85A2A accent)
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='pine', rankdir='LR')
    f.node('TC', 'Tissue Culture\nTotipotency · MS Media\nMicropropagation', highlight=True)
    f.node('HP', 'Haploids & Protoplasts\nAnther/Ovule · Cybrids\nPEG / Electrofusion')
    f.node('TG', 'Transgenic Plants\nAgrobacterium · Vir A–G\nBiolistics · CRISPR', highlight=True)
    f.node('BR', 'Plant Breeding\nPedigree · Backcross\nCMS · MAS · QTL')
    f.node('GM', 'GM Crops\nBt · Golden Rice\nFlavr Savr · Roundup')
    f.edge('TC', 'HP', 'explant/pollen')
    f.edge('HP', 'BR', 'doubled haploids')
    f.edge('TC', 'TG', 'regeneration')
    f.edge('TG', 'GM', 'field traits')
    f.edge('BR', 'GM', 'introgression')
    return f.to_svg(aria_label='Concept map connecting plant tissue culture, haploids, transgenics, breeding, and GM crops')


def make_auxin_cytokinin_grid() -> str:
    return '''<svg viewBox="0 0 640 255" role="img" aria-label="Skoog-Miller auxin to cytokinin ratio diagram showing root, callus, shoot organogenesis and somatic embryogenesis">
  <rect x="2" y="2" width="636" height="251" rx="8" fill="#F6FAF8" stroke="#1B4D3E" stroke-width="1.3"/>
  <text x="320" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#1B4D3E">Skoog–Miller Hypothesis: Auxin : Cytokinin Ratio &amp; Morphogenesis</text>

  <!-- Ratio Bar Header -->
  <defs>
    <linearGradient id="acGrad" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#1B4D3E"/>
      <stop offset="50%" stop-color="#8FA99E"/>
      <stop offset="100%" stop-color="#B85A2A"/>
    </linearGradient>
  </defs>
  <rect x="44" y="38" width="400" height="14" rx="7" fill="url(#acGrad)"/>
  <text x="44" y="65" font-size="9.5" font-weight="700" fill="#1B4D3E">HIGH AUXIN (NAA / IBA)</text>
  <text x="244" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="#334155">BALANCED (≈ 1 : 1)</text>
  <text x="444" y="65" text-anchor="end" font-size="9.5" font-weight="700" fill="#B85A2A">HIGH CYTOKININ (BAP / Kinetin)</text>

  <!-- Card 1: Root Organogenesis -->
  <rect x="22" y="78" width="138" height="132" rx="7" fill="#FFFFFF" stroke="#1B4D3E" stroke-width="1.4"/>
  <rect x="22" y="78" width="138" height="24" rx="7" fill="#1B4D3E"/>
  <rect x="22" y="92" width="138" height="10" fill="#1B4D3E"/>
  <text x="91" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">Root Organogenesis</text>
  <!-- Simple root drawing -->
  <ellipse cx="91" cy="128" rx="22" ry="11" fill="#CBE0D7" stroke="#1B4D3E" stroke-width="1.2"/>
  <path d="M84,138 C82,152 72,162 66,174 M91,139 C90,156 92,166 90,179 M98,138 C102,152 110,162 116,174" fill="none" stroke="#1B4D3E" stroke-width="2" stroke-linecap="round"/>
  <path d="M77,154 L65,158 M91,158 L80,166 M103,154 L115,159" fill="none" stroke="#2A6F5B" stroke-width="1.2" stroke-linecap="round"/>
  <text x="91" y="193" text-anchor="middle" font-size="8.8" fill="#1E293B">Auxin &gt; Cytokinin</text>
  <text x="91" y="204" text-anchor="middle" font-size="8.2" fill="#475569">e.g. IBA / NAA rooting</text>

  <!-- Card 2: Callus Formation -->
  <rect x="174" y="78" width="138" height="132" rx="7" fill="#FFFFFF" stroke="#5E7A6E" stroke-width="1.4"/>
  <rect x="174" y="78" width="138" height="24" rx="7" fill="#5E7A6E"/>
  <rect x="174" y="92" width="138" height="10" fill="#5E7A6E"/>
  <text x="243" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">Callus (Dediffer.)</text>
  <!-- Callus cluster -->
  <circle cx="228" cy="144" r="14" fill="#D9E6DF" stroke="#5E7A6E" stroke-width="1.1"/>
  <circle cx="248" cy="138" r="15" fill="#CFE0D7" stroke="#5E7A6E" stroke-width="1.1"/>
  <circle cx="258" cy="153" r="13" fill="#D9E6DF" stroke="#5E7A6E" stroke-width="1.1"/>
  <circle cx="239" cy="158" r="14" fill="#E6EFEA" stroke="#5E7A6E" stroke-width="1.1"/>
  <circle cx="243" cy="147" r="11" fill="#C4D8CE" stroke="#5E7A6E" stroke-width="1.1"/>
  <text x="243" y="193" text-anchor="middle" font-size="8.8" fill="#1E293B">Auxin ≈ Cytokinin</text>
  <text x="243" y="204" text-anchor="middle" font-size="8.2" fill="#475569">Unorganized mass</text>

  <!-- Card 3: Shoot Organogenesis -->
  <rect x="326" y="78" width="138" height="132" rx="7" fill="#FFFFFF" stroke="#B85A2A" stroke-width="1.4"/>
  <rect x="326" y="78" width="138" height="24" rx="7" fill="#B85A2A"/>
  <rect x="326" y="92" width="138" height="10" fill="#B85A2A"/>
  <text x="395" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">Shoot Organogenesis</text>
  <!-- Shoot drawing -->
  <ellipse cx="395" cy="164" rx="22" ry="10" fill="#F2DDD1" stroke="#B85A2A" stroke-width="1.2"/>
  <line x1="395" y1="158" x2="395" y2="122" stroke="#1B4D3E" stroke-width="2.4"/>
  <path d="M395,146 C380,142 374,132 374,124 C384,124 392,132 395,146 Z" fill="#2A6F5B" fill-opacity="0.85"/>
  <path d="M395,140 C410,136 416,126 416,118 C406,118 398,126 395,140 Z" fill="#2A6F5B" fill-opacity="0.85"/>
  <path d="M395,124 C389,114 395,108 395,108 C395,108 401,114 395,124 Z" fill="#1B4D3E"/>
  <text x="395" y="193" text-anchor="middle" font-size="8.8" fill="#1E293B">Cytokinin &gt; Auxin</text>
  <text x="395" y="204" text-anchor="middle" font-size="8.2" fill="#475569">e.g. BAP / Zeatin shoots</text>

  <!-- Divider + Card 4: Somatic Embryogenesis -->
  <line x1="473" y1="36" x2="473" y2="212" stroke="#94A3B8" stroke-dasharray="4,3" stroke-width="1.2"/>
  <rect x="484" y="38" width="138" height="172" rx="7" fill="#FFFFFF" stroke="#2B7A78" stroke-width="1.5"/>
  <rect x="484" y="38" width="138" height="24" rx="7" fill="#2B7A78"/>
  <rect x="484" y="52" width="138" height="10" fill="#2B7A78"/>
  <text x="553" y="54" text-anchor="middle" font-size="9.6" font-weight="700" fill="#FFFFFF">Somatic Embryogenesis</text>

  <!-- Stages vertically -->
  <circle cx="518" cy="84" r="9" fill="#DCEEEC" stroke="#2B7A78" stroke-width="1.3"/>
  <text x="536" y="87" font-size="8.6" font-weight="600" fill="#1E293B">Globular</text>

  <path d="M518,113 C510,104 508,112 518,124 C528,112 526,104 518,113 Z" fill="#B7DDD9" stroke="#2B7A78" stroke-width="1.3"/>
  <text x="536" y="117" font-size="8.6" font-weight="600" fill="#1E293B">Heart stage</text>

  <path d="M512,139 L518,145 L524,139 L521,160 L515,160 Z" fill="#8BC4BE" stroke="#2B7A78" stroke-width="1.3"/>
  <text x="536" y="151" font-size="8.6" font-weight="600" fill="#1E293B">Torpedo</text>

  <rect x="494" y="170" width="118" height="31" rx="4" fill="#EDF5F2"/>
  <text x="553" y="182" text-anchor="middle" font-size="7.9" font-weight="700" fill="#1B4D3E">Bipolar (SAM + RAM)</text>
  <text x="553" y="194" text-anchor="middle" font-size="7.6" fill="#475569">2,4-D pulse → auxin-free</text>

  <!-- Footer Note -->
  <rect x="22" y="220" width="600" height="23" rx="5" fill="#EDF5F2" stroke="#1B4D3E" stroke-opacity="0.35"/>
  <text x="322" y="235" text-anchor="middle" font-size="8.8" fill="#1B4D3E">
    <tspan font-weight="700">Note:</tspan> Organogenesis is <tspan font-weight="700">unipolar</tspan> (shoot or root separately, attached to callus); somatic embryos are <tspan font-weight="700">bipolar</tspan> with no vascular link to callus.
  </text>
</svg>'''


def make_protoplast_cybrid() -> str:
    return '''<svg viewBox="0 0 640 232" role="img" aria-label="Protoplast isolation, fusion, somatic hybrid and cybrid formation workflow">
  <rect x="2" y="2" width="636" height="228" rx="8" fill="#F6FAF8" stroke="#1B4D3E" stroke-width="1.3"/>
  <text x="320" y="23" text-anchor="middle" font-size="13" font-weight="700" fill="#1B4D3E">Protoplast Isolation, Fusion &amp; Cybrid vs Somatic Hybrid</text>

  <!-- Step 1: Parent Cells -->
  <rect x="18" y="42" width="102" height="72" rx="6" fill="#FFFFFF" stroke="#1B4D3E" stroke-width="1.3"/>
  <text x="69" y="57" text-anchor="middle" font-size="9" font-weight="700" fill="#1B4D3E">Parent A</text>
  <rect x="44" y="64" width="50" height="36" rx="4" fill="#CBE0D7" stroke="#1B4D3E" stroke-width="2"/>
  <circle cx="69" cy="82" r="9" fill="#1B4D3E"/>
  <text x="69" y="85" text-anchor="middle" font-size="7.5" fill="#FFFFFF" font-weight="700">N₁</text>
  <circle cx="53" cy="72" r="3" fill="#2B7A78"/>
  <circle cx="84" cy="92" r="3" fill="#2B7A78"/>
  <text x="69" y="109" text-anchor="middle" font-size="7.2" fill="#475569">Cell wall + mt₁/cp₁</text>

  <rect x="18" y="128" width="102" height="72" rx="6" fill="#FFFFFF" stroke="#B85A2A" stroke-width="1.3"/>
  <text x="69" y="143" text-anchor="middle" font-size="9" font-weight="700" fill="#B85A2A">Parent B</text>
  <rect x="44" y="150" width="50" height="36" rx="4" fill="#F2DDD1" stroke="#B85A2A" stroke-width="2"/>
  <circle cx="69" cy="168" r="9" fill="#B85A2A"/>
  <text x="69" y="171" text-anchor="middle" font-size="7.5" fill="#FFFFFF" font-weight="700">N₂</text>
  <circle cx="53" cy="158" r="3" fill="#D97706"/>
  <circle cx="84" cy="178" r="3" fill="#D97706"/>
  <text x="69" y="195" text-anchor="middle" font-size="7.2" fill="#475569">Cell wall + mt₂/cp₂</text>

  <!-- Arrow 1 -->
  <line x1="122" y1="78" x2="176" y2="78" stroke="#1B4D3E" stroke-width="1.6"/>
  <polygon points="179,78 172,74 172,82" fill="#1B4D3E"/>
  <line x1="122" y1="164" x2="176" y2="164" stroke="#B85A2A" stroke-width="1.6"/>
  <polygon points="179,164 172,160 172,168" fill="#B85A2A"/>
  <text x="150" y="114" text-anchor="middle" font-size="7.4" font-weight="700" fill="#1E293B">Cellulase +</text>
  <text x="150" y="124" text-anchor="middle" font-size="7.4" font-weight="700" fill="#1E293B">Pectinase</text>
  <text x="150" y="135" text-anchor="middle" font-size="5.9" fill="#475569">0.4–0.6 M</text>
  <text x="150" y="143" text-anchor="middle" font-size="5.9" fill="#475569">mannitol</text>

  <!-- Step 2: Protoplasts -->
  <rect x="182" y="42" width="90" height="158" rx="6" fill="#FFFFFF" stroke="#5E7A6E" stroke-width="1.2"/>
  <text x="227" y="57" text-anchor="middle" font-size="9" font-weight="700" fill="#1B4D3E">Protoplasts</text>
  <circle cx="227" cy="86" r="20" fill="#CBE0D7" stroke="#1B4D3E" stroke-width="1.4" stroke-dasharray="3,2"/>
  <circle cx="227" cy="86" r="8" fill="#1B4D3E"/>
  <text x="227" y="89" text-anchor="middle" font-size="7.2" fill="#FFFFFF" font-weight="700">N₁</text>
  <circle cx="215" cy="78" r="2.7" fill="#2B7A78"/>

  <circle cx="227" cy="156" r="20" fill="#F2DDD1" stroke="#B85A2A" stroke-width="1.4" stroke-dasharray="3,2"/>
  <circle cx="227" cy="156" r="8" fill="#B85A2A"/>
  <text x="227" y="159" text-anchor="middle" font-size="7.2" fill="#FFFFFF" font-weight="700">N₂</text>
  <circle cx="238" cy="164" r="2.7" fill="#D97706"/>
  <text x="227" y="191" text-anchor="middle" font-size="7.4" fill="#475569">No cell wall</text>

  <!-- Arrow 2: Fusion -->
  <line x1="274" y1="121" x2="322" y2="121" stroke="#1B4D3E" stroke-width="1.8"/>
  <polygon points="325,121 318,117 318,125" fill="#1B4D3E"/>
  <text x="299" y="99" text-anchor="middle" font-size="7.6" font-weight="700" fill="#1B4D3E">PEG /</text>
  <text x="299" y="109" text-anchor="middle" font-size="7.4" font-weight="700" fill="#1B4D3E">Electro-</text>
  <text x="299" y="118" text-anchor="middle" font-size="7.4" font-weight="700" fill="#1B4D3E">fusion</text>
  <text x="299" y="134" text-anchor="middle" font-size="5.9" fill="#475569">High Ca²⁺</text>
  <text x="299" y="142" text-anchor="middle" font-size="5.9" fill="#475569">pH 9–10</text>

  <!-- Step 3: Heterokaryon -->
  <rect x="328" y="72" width="102" height="98" rx="6" fill="#FFFFFF" stroke="#2B7A78" stroke-width="1.5"/>
  <text x="379" y="88" text-anchor="middle" font-size="9" font-weight="700" fill="#2B7A78">Heterokaryon</text>
  <ellipse cx="379" cy="121" rx="34" ry="23" fill="#E3F0EC" stroke="#2B7A78" stroke-width="1.4" stroke-dasharray="3,2"/>
  <circle cx="366" cy="121" r="8.5" fill="#1B4D3E"/>
  <text x="366" y="124" text-anchor="middle" font-size="7" fill="#FFFFFF" font-weight="700">N₁</text>
  <circle cx="392" cy="121" r="8.5" fill="#B85A2A"/>
  <text x="392" y="124" text-anchor="middle" font-size="7" fill="#FFFFFF" font-weight="700">N₂</text>
  <circle cx="379" cy="107" r="2.7" fill="#2B7A78"/>
  <circle cx="379" cy="135" r="2.7" fill="#D97706"/>
  <text x="379" y="159" text-anchor="middle" font-size="7.3" fill="#475569">Mixed cytoplasm</text>

  <!-- Branch arrows -->
  <path d="M432,106 L466,76" stroke="#1B4D3E" stroke-width="1.6" fill="none"/>
  <polygon points="469,73 461,75 466,81" fill="#1B4D3E"/>
  <path d="M432,136 L466,166" stroke="#B85A2A" stroke-width="1.6" fill="none"/>
  <polygon points="469,169 466,161 461,167" fill="#B85A2A"/>

  <!-- Outcome 1: Somatic Hybrid -->
  <rect x="472" y="38" width="150" height="78" rx="6" fill="#EDF5F2" stroke="#1B4D3E" stroke-width="1.5"/>
  <text x="547" y="54" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1B4D3E">Somatic Hybrid (Synkaryon)</text>
  <circle cx="503" cy="83" r="19" fill="#FFFFFF" stroke="#1B4D3E" stroke-width="1.5"/>
  <circle cx="503" cy="83" r="10" fill="#3B5B7A"/>
  <text x="503" y="86" text-anchor="middle" font-size="6.4" fill="#FFFFFF" font-weight="700">N₁+N₂</text>
  <circle cx="491" cy="74" r="2.5" fill="#2B7A78"/>
  <circle cx="515" cy="92" r="2.5" fill="#D97706"/>
  <text x="572" y="74" text-anchor="middle" font-size="7.8" fill="#1E293B">Nuclear fusion</text>
  <text x="572" y="86" text-anchor="middle" font-size="7.5" fill="#475569">Allopolyploid (2n+2n)</text>
  <text x="572" y="99" text-anchor="middle" font-size="7.2" font-weight="700" fill="#1B4D3E">e.g. Pomato</text>

  <!-- Outcome 2: Cybrid -->
  <rect x="472" y="128" width="150" height="78" rx="6" fill="#FDF5F0" stroke="#B85A2A" stroke-width="1.5"/>
  <text x="547" y="144" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B85A2A">Cybrid (Cytoplasmic Hybrid)</text>
  <circle cx="503" cy="173" r="19" fill="#FFFFFF" stroke="#B85A2A" stroke-width="1.5"/>
  <circle cx="503" cy="173" r="9" fill="#1B4D3E"/>
  <text x="503" y="176" text-anchor="middle" font-size="7" fill="#FFFFFF" font-weight="700">N₁</text>
  <circle cx="491" cy="164" r="2.5" fill="#2B7A78"/>
  <circle cx="515" cy="182" r="2.5" fill="#D97706"/>
  <text x="572" y="162" text-anchor="middle" font-size="7.8" fill="#1E293B">1 nucleus retained</text>
  <text x="572" y="174" text-anchor="middle" font-size="7.5" fill="#475569">Mixed mtDNA / cpDNA</text>
  <text x="572" y="186" text-anchor="middle" font-size="7.2" font-weight="700" fill="#B85A2A">X-ray inact. / Iodoacetate</text>
  <text x="572" y="198" text-anchor="middle" font-size="6.9" fill="#64748B">Transfers CMS trait</text>
</svg>'''


def make_agrobacterium_ti() -> str:
    return '''<svg viewBox="0 0 640 270" role="img" aria-label="Ti plasmid map, Vir A to G induction by acetosyringone, T-strand transfer, and binary vector system">
  <rect x="2" y="2" width="636" height="266" rx="8" fill="#F6FAF8" stroke="#1B4D3E" stroke-width="1.3"/>
  <text x="320" y="23" text-anchor="middle" font-size="13" font-weight="700" fill="#1B4D3E">Agrobacterium tumefaciens Ti-Plasmid &amp; Binary Vector Transformation</text>

  <!-- Left: Circular Ti-Plasmid -->
  <circle cx="132" cy="128" r="72" fill="none" stroke="#64748B" stroke-width="6"/>
  <!-- T-DNA arc (top-right) -->
  <path d="M 132 56 A 72 72 0 0 1 200 104" fill="none" stroke="#B85A2A" stroke-width="9"/>
  <text x="176" y="54" font-size="8.0" font-weight="700" fill="#B85A2A" text-anchor="middle">T-DNA (25 bp)</text>
  <circle cx="132" cy="56" r="5" fill="#1E293B"/>
  <text x="122" y="49" text-anchor="end" font-size="7.8" font-weight="700" fill="#1E293B">LB</text>
  <circle cx="200" cy="104" r="5" fill="#1E293B"/>
  <text x="208" y="102" font-size="7.8" font-weight="700" fill="#1E293B">RB</text>

  <!-- vir region arc (left) -->
  <path d="M 62 110 A 72 72 0 0 0 98 191" fill="none" stroke="#1B4D3E" stroke-width="9"/>
  <text x="15" y="150" font-size="8.4" font-weight="700" fill="#1B4D3E">vir</text>
  <text x="15" y="160" font-size="8" font-weight="700" fill="#1B4D3E">region</text>
  <text x="15" y="170" font-size="7.3" fill="#1B4D3E">(A–G)</text>

  <!-- opine catabolism arc (bottom-right) -->
  <path d="M 192 168 A 72 72 0 0 1 132 200" fill="none" stroke="#2B7A78" stroke-width="8"/>
  <text x="186" y="198" font-size="7.6" font-weight="700" fill="#2B7A78">Opine catab.</text>

  <!-- ori marker -->
  <rect x="76" y="72" width="26" height="14" rx="3" fill="#334155"/>
  <text x="89" y="82" text-anchor="middle" font-size="7.2" font-weight="700" fill="#FFFFFF">ori</text>

  <!-- Center label inside Ti plasmid -->
  <text x="132" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1B4D3E">Ti-Plasmid</text>
  <text x="132" y="131" text-anchor="middle" font-size="8" fill="#475569">~200 kb megaplasmid</text>
  <text x="132" y="144" text-anchor="middle" font-size="7.3" fill="#B85A2A">Wild T-DNA: Aux, Ck,</text>
  <text x="132" y="154" text-anchor="middle" font-size="7.3" fill="#B85A2A">Opine synthase</text>

  <!-- Right Top: Acetosyringone + Vir Cascade -->
  <rect x="242" y="42" width="380" height="114" rx="7" fill="#FFFFFF" stroke="#1B4D3E" stroke-width="1.3"/>
  <text x="432" y="59" text-anchor="middle" font-size="10" font-weight="700" fill="#1B4D3E">Wound-Signal Cascade &amp; T-Strand Transfer</text>

  <!-- Mini flow boxes -->
  <rect x="254" y="69" width="84" height="36" rx="5" fill="#FEF3C7" stroke="#B45309" stroke-width="1.1"/>
  <text x="296" y="84" text-anchor="middle" font-size="7.7" font-weight="700" fill="#92400E">Acetosyringone</text>
  <text x="296" y="96" text-anchor="middle" font-size="6.9" fill="#92400E">Plant wound phenol</text>

  <line x1="338" y1="87" x2="352" y2="87" stroke="#1B4D3E" stroke-width="1.4"/>
  <polygon points="355,87 349,84 349,90" fill="#1B4D3E"/>

  <rect x="357" y="69" width="76" height="36" rx="5" fill="#EDF5F2" stroke="#1B4D3E" stroke-width="1.1"/>
  <text x="395" y="84" text-anchor="middle" font-size="7.8" font-weight="700" fill="#1B4D3E">VirA → VirG</text>
  <text x="395" y="96" text-anchor="middle" font-size="6.8" fill="#475569">Kinase → Regulator</text>

  <line x1="433" y1="87" x2="447" y2="87" stroke="#1B4D3E" stroke-width="1.4"/>
  <polygon points="450,87 444,84 444,90" fill="#1B4D3E"/>

  <rect x="452" y="69" width="78" height="36" rx="5" fill="#FDF5F0" stroke="#B85A2A" stroke-width="1.1"/>
  <text x="491" y="84" text-anchor="middle" font-size="7.8" font-weight="700" fill="#B85A2A">VirD1 / D2</text>
  <text x="491" y="96" text-anchor="middle" font-size="6.8" fill="#475569">Nicks RB→LB</text>

  <line x1="530" y1="87" x2="544" y2="87" stroke="#1B4D3E" stroke-width="1.4"/>
  <polygon points="547,87 541,84 541,90" fill="#1B4D3E"/>

  <rect x="549" y="69" width="63" height="36" rx="5" fill="#DCEEEC" stroke="#2B7A78" stroke-width="1.1"/>
  <text x="580" y="84" text-anchor="middle" font-size="7.6" font-weight="700" fill="#2B7A78">VirB/D4</text>
  <text x="580" y="96" text-anchor="middle" font-size="6.7" fill="#475569">T4SS channel</text>

  <!-- Bottom detail inside Vir box -->
  <text x="255" y="122" font-size="7.7" fill="#1E293B"><tspan font-weight="700" fill="#1B4D3E">VirC:</tspan> Helicase / overdrive binder — boosts T-strand production.</text>
  <text x="255" y="135" font-size="7.7" fill="#1E293B"><tspan font-weight="700" fill="#1B4D3E">VirE2:</tspan> ssDNA-binding protein — coats T-strand, prevents host nuclease attack.</text>
  <text x="255" y="148" font-size="7.7" fill="#1E293B"><tspan font-weight="700" fill="#1B4D3E">VirD2 + VirE2:</tspan> Nuclear localization signals (NLS) pilot T-complex into plant nucleus.</text>

  <!-- Right Bottom: Binary Vector System -->
  <rect x="242" y="168" width="380" height="86" rx="7" fill="#FFFFFF" stroke="#2B7A78" stroke-width="1.3"/>
  <text x="432" y="185" text-anchor="middle" font-size="10" font-weight="700" fill="#2B7A78">Binary Vector System (Standard Lab Cloning)</text>

  <!-- Plasmid 1: Binary vector -->
  <rect x="256" y="195" width="166" height="48" rx="6" fill="#FDF5F0" stroke="#B85A2A" stroke-width="1.2"/>
  <text x="339" y="210" text-anchor="middle" font-size="8.4" font-weight="700" fill="#B85A2A">1. Binary Vector (Small, E. coli)</text>
  <rect x="268" y="217" width="22" height="16" rx="2" fill="#1E293B"/>
  <text x="279" y="228" text-anchor="middle" font-size="7" font-weight="700" fill="#FFFFFF">LB</text>
  <rect x="291" y="217" width="52" height="16" rx="2" fill="#B85A2A"/>
  <text x="317" y="228" text-anchor="middle" font-size="6.8" font-weight="700" fill="#FFFFFF">GOI + P/T</text>
  <rect x="344" y="217" width="43" height="16" rx="2" fill="#2A6F5B"/>
  <text x="365" y="228" text-anchor="middle" font-size="6.7" font-weight="700" fill="#FFFFFF">nptII/bar</text>
  <rect x="388" y="217" width="22" height="16" rx="2" fill="#1E293B"/>
  <text x="399" y="228" text-anchor="middle" font-size="7" font-weight="700" fill="#FFFFFF">RB</text>

  <!-- Plus sign -->
  <text x="432" y="224" text-anchor="middle" font-size="14" font-weight="700" fill="#1B4D3E">+</text>

  <!-- Plasmid 2: Disarmed Helper Ti -->
  <rect x="442" y="195" width="166" height="48" rx="6" fill="#EDF5F2" stroke="#1B4D3E" stroke-width="1.2"/>
  <text x="525" y="210" text-anchor="middle" font-size="8.4" font-weight="700" fill="#1B4D3E">2. Disarmed Helper Ti-Plasmid</text>
  <rect x="458" y="217" width="76" height="16" rx="2" fill="#1B4D3E"/>
  <text x="496" y="228" text-anchor="middle" font-size="7" font-weight="700" fill="#FFFFFF">Intact vir A–G</text>
  <rect x="539" y="217" width="53" height="16" rx="2" fill="#CBD5E1"/>
  <text x="565" y="228" text-anchor="middle" font-size="6.7" font-weight="700" fill="#334155">No T-DNA</text>

  <!-- Bottom Left quick caption -->
  <rect x="18" y="214" width="212" height="40" rx="5" fill="#EDF5F2" stroke="#1B4D3E" stroke-opacity="0.35"/>
  <text x="124" y="229" text-anchor="middle" font-size="7.9" font-weight="700" fill="#1B4D3E">GATE Trap: Disarmed Ti</text>
  <text x="124" y="241" text-anchor="middle" font-size="7.3" fill="#475569">Oncogenes removed (no tumor);</text>
  <text x="124" y="250" text-anchor="middle" font-size="7.3" fill="#475569">vir genes act in trans on binary vector.</text>
</svg>'''


def make_breeding_methods() -> str:
    f = FlowSpec(theme='pine', rankdir='TB')
    f.node('CR', 'Parental Cross\nP₁ × P₂ → F₁')
    f.node('PED', 'Pedigree\nIndiv. selection\n(F₂–F₆)')
    f.node('BLK', 'Bulk Method\nMass harvest\nF₂–F₅ → F₆')
    f.node('BC', 'Backcross (BCₙ)\n× Recurrent Parent\n1–2 major genes')
    f.node('CMS', '3-Line CMS Hybrid\nA(S,rr)×B(N,rr)→A\nA(S,rr)×R(N,RR)→F₁', highlight=True)
    f.edge('CR', 'PED', 'records')
    f.edge('CR', 'BLK', 'nat. sel.')
    f.edge('CR', 'BC', 'donor trait')
    f.edge('CR', 'CMS', 'heterosis')
    return f.to_svg(aria_label='Comparison of pedigree, bulk, backcross, and three-line CMS hybrid breeding methods')


def make_backcross_recovery() -> str:
    pc = PlotCanvas(theme='pine', width_in=4.3, height_in=2.15, xlabel='Backcross Generation (n)', ylabel='RP Genome (%)')
    ns = np.arange(0, 9)
    pct = (1.0 - 0.5 ** (ns + 1)) * 100.0
    pc.ax.plot(ns, pct, color='#1B4D3E', lw=2.2, marker='o', markersize=4.8, zorder=4)
    pc.ax.axhline(99.22, color='#B85A2A', ls='--', lw=1.0, zorder=2)
    pc.ax.text(5.8, 82.0, 'BC₆ = 99.22%', fontsize=7.3, color='#B85A2A', fontweight='bold', ha='center')
    pc.ax.annotate('', xy=(6, 98.3), xytext=(5.8, 85.2),
                   arrowprops=dict(arrowstyle='->', color='#B85A2A', lw=0.9))
    for n_mark, dx, dy in [(0, 0.35, -7.0), (1, 0.35, -7.0), (2, 0.3, -7.5), (3, 0.0, -8.0)]:
        pc.ax.text(n_mark + dx, pct[n_mark] + dy, f'{pct[n_mark]:.1f}%', fontsize=6.4, ha='center', color='#1B4D3E', fontweight='bold')
    pc.ax.set_xlim(-0.5, 8.5)
    pc.ax.set_ylim(38, 108)
    pc.ax.set_xticks(ns)
    pc.ax.set_xticklabels(['F₁', 'BC₁', 'BC₂', 'BC₃', 'BC₄', 'BC₅', 'BC₆', 'BC₇', 'BC₈'], fontsize=6.6)
    pc.ax.set_yticks([50, 75, 87.5, 100])
    pc.ax.set_yticklabels(['50%', '75%', '87.5%', '100%'], fontsize=6.6)
    pc.fig.tight_layout(pad=0.6)
    return pc.to_svg(aria_label='Recurrent parent genome recovery percentage across backcross generations F1 to BC8')


def make_gm_crops_map() -> str:
    return '''<svg viewBox="0 0 640 202" role="img" aria-label="Five landmark genetically modified crops with gene source, target, and agronomic trait">
  <rect x="2" y="2" width="636" height="198" rx="8" fill="#F6FAF8" stroke="#1B4D3E" stroke-width="1.3"/>
  <text x="320" y="23" text-anchor="middle" font-size="13" font-weight="700" fill="#1B4D3E">Landmark GM Crops: Gene, Source &amp; Mechanism</text>

  <!-- 5 cards across -->
  <!-- Card 1: Bt Cotton -->
  <rect x="14" y="38" width="116" height="148" rx="6" fill="#FFFFFF" stroke="#1B4D3E" stroke-width="1.4"/>
  <rect x="14" y="38" width="116" height="24" rx="6" fill="#1B4D3E"/>
  <rect x="14" y="52" width="116" height="10" fill="#1B4D3E"/>
  <text x="72" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">Bt Cotton / Brinjal</text>
  <text x="72" y="76" text-anchor="middle" font-size="8.2" font-weight="700" fill="#B85A2A">Cry1Ac / Cry2Ab</text>
  <text x="72" y="90" text-anchor="middle" font-size="7.2" fill="#475569">Bacillus thuringiensis</text>
  <line x1="26" y1="99" x2="118" y2="99" stroke="#E2E8F0"/>
  <text x="72" y="114" text-anchor="middle" font-size="7.4" fill="#1E293B">Alkaline insect gut</text>
  <text x="72" y="126" text-anchor="middle" font-size="7.4" fill="#1E293B">activates δ-endotoxin</text>
  <text x="72" y="138" text-anchor="middle" font-size="7.4" fill="#1E293B">→ midgut pores → lysis</text>
  <rect x="24" y="152" width="96" height="24" rx="4" fill="#EDF5F2"/>
  <text x="72" y="167" text-anchor="middle" font-size="7.3" font-weight="700" fill="#1B4D3E">Bollworm resistance</text>

  <!-- Card 2: Golden Rice -->
  <rect x="138" y="38" width="116" height="148" rx="6" fill="#FFFFFF" stroke="#B8860B" stroke-width="1.4"/>
  <rect x="138" y="38" width="116" height="24" rx="6" fill="#B8860B"/>
  <rect x="138" y="52" width="116" height="10" fill="#B8860B"/>
  <text x="196" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">Golden Rice</text>
  <text x="196" y="76" text-anchor="middle" font-size="8.2" font-weight="700" fill="#92400E">psy + crtI</text>
  <text x="196" y="90" text-anchor="middle" font-size="7.0" fill="#475569">Daffodil/maize + Erwinia</text>
  <line x1="150" y1="99" x2="242" y2="99" stroke="#E2E8F0"/>
  <text x="196" y="114" text-anchor="middle" font-size="7.4" fill="#1E293B">Phytoene synthase</text>
  <text x="196" y="126" text-anchor="middle" font-size="7.4" fill="#1E293B">+ carotene desaturase</text>
  <text x="196" y="138" text-anchor="middle" font-size="7.4" fill="#1E293B">in endosperm</text>
  <rect x="148" y="152" width="96" height="24" rx="4" fill="#FEF9E7"/>
  <text x="196" y="167" text-anchor="middle" font-size="7.3" font-weight="700" fill="#92400E">Provitamin A (β-car.)</text>

  <!-- Card 3: Flavr Savr -->
  <rect x="262" y="38" width="116" height="148" rx="6" fill="#FFFFFF" stroke="#B85A2A" stroke-width="1.4"/>
  <rect x="262" y="38" width="116" height="24" rx="6" fill="#B85A2A"/>
  <rect x="262" y="52" width="116" height="10" fill="#B85A2A"/>
  <text x="320" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">Flavr Savr Tomato</text>
  <text x="320" y="76" text-anchor="middle" font-size="8.0" font-weight="700" fill="#B85A2A">Antisense PG gene</text>
  <text x="320" y="90" text-anchor="middle" font-size="7.2" fill="#475569">Polygalacturonase</text>
  <line x1="274" y1="99" x2="366" y2="99" stroke="#E2E8F0"/>
  <text x="320" y="114" text-anchor="middle" font-size="7.4" fill="#1E293B">Antisense RNA blocks</text>
  <text x="320" y="126" text-anchor="middle" font-size="7.4" fill="#1E293B">pectin cell-wall</text>
  <text x="320" y="138" text-anchor="middle" font-size="7.4" fill="#1E293B">degradation</text>
  <rect x="272" y="152" width="96" height="24" rx="4" fill="#FDF5F0"/>
  <text x="320" y="167" text-anchor="middle" font-size="7.3" font-weight="700" fill="#B85A2A">Delayed ripening</text>

  <!-- Card 4: Roundup Ready -->
  <rect x="386" y="38" width="116" height="148" rx="6" fill="#FFFFFF" stroke="#2B7A78" stroke-width="1.4"/>
  <rect x="386" y="38" width="116" height="24" rx="6" fill="#2B7A78"/>
  <rect x="386" y="52" width="116" height="10" fill="#2B7A78"/>
  <text x="444" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">Roundup Ready</text>
  <text x="444" y="76" text-anchor="middle" font-size="8.0" font-weight="700" fill="#2B7A78">CP4 EPSP Synthase</text>
  <text x="444" y="90" text-anchor="middle" font-size="7.0" fill="#475569">Agrobacterium sp. CP4</text>
  <line x1="398" y1="99" x2="490" y2="99" stroke="#E2E8F0"/>
  <text x="444" y="114" text-anchor="middle" font-size="7.4" fill="#1E293B">Insensitive to</text>
  <text x="444" y="126" text-anchor="middle" font-size="7.4" fill="#1E293B">glyphosate; shikimate</text>
  <text x="444" y="138" text-anchor="middle" font-size="7.4" fill="#1E293B">pathway stays active</text>
  <rect x="396" y="152" width="96" height="24" rx="4" fill="#E6F3F2"/>
  <text x="444" y="167" text-anchor="middle" font-size="7.3" font-weight="700" fill="#2B7A78">Herbicide tolerance</text>

  <!-- Card 5: Barnase-Barstar -->
  <rect x="510" y="38" width="116" height="148" rx="6" fill="#FFFFFF" stroke="#3B5B7A" stroke-width="1.4"/>
  <rect x="510" y="38" width="116" height="24" rx="6" fill="#3B5B7A"/>
  <rect x="510" y="52" width="116" height="10" fill="#3B5B7A"/>
  <text x="568" y="54" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">Barnase–Barstar</text>
  <text x="568" y="76" text-anchor="middle" font-size="8.0" font-weight="700" fill="#3B5B7A">TA29 promoter</text>
  <text x="568" y="90" text-anchor="middle" font-size="7.0" fill="#475569">Bacillus amyloliquefaciens</text>
  <line x1="522" y1="99" x2="614" y2="99" stroke="#E2E8F0"/>
  <text x="568" y="114" text-anchor="middle" font-size="7.4" fill="#1E293B">Barnase (RNase) kills</text>
  <text x="568" y="126" text-anchor="middle" font-size="7.4" fill="#1E293B">tapetum → male sterile;</text>
  <text x="568" y="138" text-anchor="middle" font-size="7.4" fill="#1E293B">Barstar restores F₁</text>
  <rect x="520" y="152" width="96" height="24" rx="4" fill="#EAF0F6"/>
  <text x="568" y="167" text-anchor="middle" font-size="7.3" font-weight="700" fill="#3B5B7A">Hybrid seed (DMH-11)</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    auxin_cytokinin_grid = make_auxin_cytokinin_grid()
    protoplast_cybrid = make_protoplast_cybrid()
    agrobacterium_ti = make_agrobacterium_ti()
    breeding_methods = make_breeding_methods()
    backcross_recovery = make_backcross_recovery()
    gm_crops_map = make_gm_crops_map()

    out_path = os.path.join(
        os.path.dirname(__file__),
        'sheets', 'gate_xl', 'figs', 'bio-plant-biotech.mjs'
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_pbt_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const auxinCytokininGrid = fig({js_str(auxin_cytokinin_grid)}, String.raw`Skoog–Miller ratio: auxin $>$ cytokinin drives rooting, balanced $\\approx 1:1$ yields callus, cytokinin $>$ auxin drives shoots; 2,4-D pulse induces bipolar somatic embryos.`)\n")
        f.write(f"export const protoplastCybrid = fig({js_str(protoplast_cybrid)}, String.raw`Cellulase + pectinase yield wall-less protoplasts; PEG/electrofusion forms a heterokaryon branching into somatic hybrid ($N_1+N_2$) or cybrid (single nucleus, mixed organellar genomes).`)\n")
        f.write(f"export const agrobacteriumTi = fig({js_str(agrobacterium_ti)}, String.raw`Ti-plasmid T-DNA flanked by 25 bp LB/RB repeats; acetosyringone activates VirA/VirG $\\to$ VirD1/D2 nicking $\\to$ VirE2-coated T-strand transfer through VirB/D4 channel.`)\n")
        f.write(f"export const breedingMethods = fig({js_str(breeding_methods)}, String.raw`Self-pollinated improvement (Pedigree, Bulk), single-gene introgression (Backcross), and F$_1$ hybrid seed production via 3-line CMS (A, B, R lines).`)\n")
        f.write(f"export const backcrossRecovery = fig({js_str(backcross_recovery)}, String.raw`Recurrent parent genome recovery $1 - (1/2)^{{n+1}}$ approaches 99.22% by BC$_6$; MAS cuts recovery to BC$_2$–BC$_3$ by counter-selecting donor background.`)\n")
        f.write(f"export const gmCropsMap = fig({js_str(gm_crops_map)}, String.raw`Landmark GM crops mapped to transgene, donor organism, cellular mechanism, and commercial trait.`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
