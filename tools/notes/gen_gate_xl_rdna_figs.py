#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Microbiology Ch 03:
Recombinant DNA Technology (bio/rdna, theme 'cobalt').
Outputs: tools/notes/sheets/gate_xl/figs/bio-rdna.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='cobalt', rankdir='LR')
    f.node('RE', 'Cut & Modify\nType IIP RE · Ligase\nAP · PNK · Klenow', highlight=True)
    f.node('VEC', 'Vectors & Libraries\nPlasmid · λ · BAC/YAC\nGenomic vs cDNA')
    f.node('PCR', 'Amplify\nPCR · qPCR (Ct)\nRT-PCR · Inverse', highlight=True)
    f.node('SEQ', 'Sequence & Blot\nSanger · NGS · PacBio\nSouthern · Northern · W')
    f.node('EDIT', 'Markers & Edit\nRFLP · RAPD · SSR\nSDM · CRISPR-Cas9', highlight=True)
    f.node('DEL', 'Gene Delivery\nViral · Biolistics\nAgrobacterium')
    f.edge('RE', 'VEC', 'ligate insert')
    f.edge('VEC', 'PCR', 'screen / amplify')
    f.edge('PCR', 'SEQ', 'verify & quantify')
    f.edge('SEQ', 'EDIT', 'map & target')
    f.edge('EDIT', 'DEL', 'transform host')
    return f.to_svg(aria_label='Concept map of Recombinant DNA Technology')


def make_restriction_ends() -> str:
    return '''<svg viewBox="0 0 680 230" role="img" aria-label="EcoRI 5-prime overhang, PstI 3-prime overhang, SmaI blunt end, and isoschizomer/neoschizomer legend">
  <rect x="4" y="4" width="672" height="222" rx="8" fill="#F4F8FD" stroke="#1B4B91" stroke-width="1.2"/>

  <!-- Panel 1: EcoRI 5' Overhang -->
  <rect x="14" y="16" width="210" height="162" rx="6" fill="#FFFFFF" stroke="#2E6BB8" stroke-width="1"/>
  <rect x="14" y="16" width="210" height="26" rx="6" fill="#1B4B91"/>
  <rect x="14" y="34" width="210" height="8" fill="#1B4B91"/>
  <text x="119" y="34" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">EcoRI · 5' Sticky Overhang</text>
  <text x="119" y="59" font-size="10.5" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">5'- G │ A A T T C -3'</text>
  <text x="119" y="75" font-size="10.5" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">3'- C T T A A │ G -5'</text>
  <!-- Cut markers -->
  <line x1="93" y1="48" x2="93" y2="62" stroke="#C0392B" stroke-width="1.6"/>
  <line x1="145" y1="64" x2="145" y2="79" stroke="#C0392B" stroke-width="1.6"/>
  <!-- Arrow down -->
  <line x1="119" y1="84" x2="119" y2="103" stroke="#1B4B91" stroke-width="1.5"/>
  <polygon points="119,108 114,100 124,100" fill="#1B4B91"/>
  <!-- Separated sticky ends -->
  <text x="58" y="126" font-size="10" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">5'- G</text>
  <text x="58" y="141" font-size="10" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">3'- C T T A A</text>
  <rect x="112" y="114" width="96" height="16" rx="3" fill="#DCE8F8" stroke="#1B4B91" stroke-width="0.9"/>
  <text x="160" y="126" font-size="9.6" font-family="monospace" font-weight="700" fill="#1B4B91" text-anchor="middle">A A T T C -3'</text>
  <text x="186" y="141" font-size="10" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">G -5'</text>
  <text x="119" y="164" font-size="8.8" fill="#1B4B91" font-weight="600" text-anchor="middle">4-nt 5' overhang (cohesive)</text>

  <!-- Panel 2: PstI 3' Overhang -->
  <rect x="235" y="16" width="210" height="162" rx="6" fill="#FFFFFF" stroke="#2E6BB8" stroke-width="1"/>
  <rect x="235" y="16" width="210" height="26" rx="6" fill="#1B4B91"/>
  <rect x="235" y="34" width="210" height="8" fill="#1B4B91"/>
  <text x="340" y="34" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">PstI · 3' Sticky Overhang</text>
  <text x="340" y="59" font-size="10.5" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">5'- C T G C A │ G -3'</text>
  <text x="340" y="75" font-size="10.5" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">3'- G │ A C G T C -5'</text>
  <!-- Cut markers -->
  <line x1="366" y1="48" x2="366" y2="62" stroke="#C0392B" stroke-width="1.6"/>
  <line x1="314" y1="64" x2="314" y2="79" stroke="#C0392B" stroke-width="1.6"/>
  <!-- Arrow down -->
  <line x1="340" y1="84" x2="340" y2="103" stroke="#1B4B91" stroke-width="1.5"/>
  <polygon points="340,108 335,100 345,100" fill="#1B4B91"/>
  <!-- Separated sticky ends -->
  <rect x="242" y="114" width="94" height="16" rx="3" fill="#DCE8F8" stroke="#0F766E" stroke-width="0.9"/>
  <text x="289" y="126" font-size="9.6" font-family="monospace" font-weight="700" fill="#0F766E" text-anchor="middle">5'- C T G C A</text>
  <text x="260" y="141" font-size="10" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">3'- G</text>
  <text x="392" y="126" font-size="10" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">G -3'</text>
  <text x="380" y="141" font-size="10" font-family="monospace" font-weight="700" fill="#0F766E" text-anchor="middle">A C G T C -5'</text>
  <text x="340" y="164" font-size="8.8" fill="#0F766E" font-weight="600" text-anchor="middle">4-nt 3' overhang (KpnI, SacI too)</text>

  <!-- Panel 3: SmaI Blunt End -->
  <rect x="456" y="16" width="210" height="162" rx="6" fill="#FFFFFF" stroke="#2E6BB8" stroke-width="1"/>
  <rect x="456" y="16" width="210" height="26" rx="6" fill="#0F2D5C"/>
  <rect x="456" y="34" width="210" height="8" fill="#0F2D5C"/>
  <text x="561" y="34" font-size="11" font-weight="700" fill="#FFFFFF" text-anchor="middle">SmaI · Blunt (Flush) End</text>
  <text x="561" y="59" font-size="10.5" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">5'- C C C │ G G G -3'</text>
  <text x="561" y="75" font-size="10.5" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">3'- G G G │ C C C -5'</text>
  <!-- Single vertical cut -->
  <line x1="561" y1="47" x2="561" y2="80" stroke="#C0392B" stroke-width="1.8" stroke-dasharray="3,2"/>
  <!-- Arrow down -->
  <line x1="561" y1="84" x2="561" y2="103" stroke="#0F2D5C" stroke-width="1.5"/>
  <polygon points="561,108 556,100 566,100" fill="#0F2D5C"/>
  <!-- Separated blunt ends -->
  <text x="506" y="126" font-size="10" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">5'- C C C</text>
  <text x="506" y="141" font-size="10" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">3'- G G G</text>
  <line x1="561" y1="115" x2="561" y2="144" stroke="#C0392B" stroke-width="1.1" stroke-dasharray="2,2"/>
  <text x="615" y="126" font-size="10" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">G G G -3'</text>
  <text x="615" y="141" font-size="10" font-family="monospace" font-weight="700" fill="#0F2D5C" text-anchor="middle">C C C -5'</text>
  <text x="561" y="164" font-size="8.8" fill="#B45309" font-weight="600" text-anchor="middle">No overhang (EcoRV, HaeIII, AluI)</text>

  <!-- Bottom Legend Bar -->
  <rect x="14" y="187" width="652" height="30" rx="5" fill="#DCE8F8" stroke="#1B4B91" stroke-width="0.9"/>
  <text x="26" y="206" font-size="9.0" fill="#0F2D5C" font-weight="700">Isoschizomers:</text>
  <text x="102" y="206" font-size="8.8" fill="#0F2D5C">same site &amp; cut (SphI/BbuI)</text>
  <text x="242" y="206" font-size="9.0" fill="#C0392B" font-weight="700">Neoschizomers:</text>
  <text x="322" y="206" font-size="8.8" fill="#0F2D5C">same site, diff. cut (SmaI/XmaI)</text>
  <text x="478" y="206" font-size="9.0" fill="#0F766E" font-weight="700">Isocaudomers:</text>
  <text x="552" y="206" font-size="8.8" fill="#0F2D5C">diff. site, compatible</text>
</svg>'''


def make_cloning_vectors() -> str:
    return '''<svg viewBox="0 0 680 265" role="img" aria-label="pUC19 plasmid vector map with blue-white screening and cloning vector capacity chart">
  <rect x="4" y="4" width="672" height="257" rx="8" fill="#F4F8FD" stroke="#1B4B91" stroke-width="1.2"/>

  <!-- Left panel: pUC19 plasmid map -->
  <rect x="14" y="14" width="290" height="237" rx="6" fill="#FFFFFF" stroke="#2E6BB8" stroke-width="1"/>
  <text x="159" y="34" font-size="11.2" font-weight="700" fill="#0F2D5C" text-anchor="middle">Plasmid Vector (pUC19 · 2.69 kb)</text>
  <!-- Plasmid ring -->
  <circle cx="159" cy="126" r="64" fill="none" stroke="#CBD5E1" stroke-width="9"/>
  <!-- ori arc (bottom-left) -->
  <path d="M 103,157 A 64,64 0 0,0 159,190" fill="none" stroke="#1B4B91" stroke-width="9"/>
  <!-- ampR arc (left-top) -->
  <path d="M 96,112 A 64,64 0 0,0 100,152" fill="none" stroke="#C0392B" stroke-width="9"/>
  <!-- lacZα arc (top-right) -->
  <path d="M 164,62 A 64,64 0 0,1 221,114" fill="none" stroke="#0F766E" stroke-width="9"/>
  <!-- Center label -->
  <text x="159" y="121" font-size="10.5" font-weight="700" fill="#0F2D5C" text-anchor="middle">pUC19</text>
  <text x="159" y="135" font-size="8.2" fill="#475569" text-anchor="middle">high copy</text>
  <text x="159" y="146" font-size="7.8" fill="#475569" text-anchor="middle">(~500/cell)</text>

  <!-- Feature labels -->
  <text x="72" y="136" font-size="9.2" font-weight="700" fill="#C0392B" text-anchor="end">ampᴿ</text>
  <text x="72" y="147" font-size="7.6" fill="#475569" text-anchor="end">(selectable)</text>

  <text x="108" y="206" font-size="9.2" font-weight="700" fill="#1B4B91" text-anchor="middle">ori (pMB1)</text>
  <text x="108" y="217" font-size="7.6" fill="#475569" text-anchor="middle">replication</text>

  <text x="234" y="76" font-size="9.2" font-weight="700" fill="#0F766E" text-anchor="start">lacZα</text>
  <text x="234" y="87" font-size="7.5" fill="#475569" text-anchor="start">+ MCS</text>
  <line x1="205" y1="81" x2="230" y2="78" stroke="#0F766E" stroke-width="1"/>
  <text x="234" y="101" font-size="7.1" font-family="monospace" fill="#0F2D5C">EcoRI · BamHI</text>
  <text x="234" y="111" font-size="7.1" font-family="monospace" fill="#0F2D5C">HindIII · PstI</text>

  <!-- Blue-White screening strip -->
  <rect x="26" y="224" width="128" height="20" rx="4" fill="#DCE8F8" stroke="#1B4B91" stroke-width="0.9"/>
  <circle cx="38" cy="234" r="5" fill="#1B4B91"/>
  <text x="48" y="237.5" font-size="7.8" font-weight="700" fill="#0F2D5C">Blue: no insert</text>

  <rect x="162" y="224" width="130" height="20" rx="4" fill="#FFFFFF" stroke="#0F766E" stroke-width="0.9"/>
  <circle cx="174" cy="234" r="5" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.2"/>
  <text x="184" y="237.5" font-size="7.8" font-weight="700" fill="#0F766E">White: recombinant</text>

  <!-- Right panel: Vector Insert Capacity chart (log scale approx) -->
  <rect x="316" y="14" width="350" height="237" rx="6" fill="#FFFFFF" stroke="#2E6BB8" stroke-width="1"/>
  <text x="491" y="34" font-size="11.2" font-weight="700" fill="#0F2D5C" text-anchor="middle">Cloning Vector Insert Capacity (kb, log scale)</text>

  <!-- Grid lines -->
  <line x1="418" y1="48" x2="418" y2="212" stroke="#E2E8F0" stroke-width="0.9"/>
  <line x1="468" y1="48" x2="468" y2="212" stroke="#E2E8F0" stroke-width="0.9"/>
  <line x1="518" y1="48" x2="518" y2="212" stroke="#E2E8F0" stroke-width="0.9"/>
  <line x1="568" y1="48" x2="568" y2="212" stroke="#E2E8F0" stroke-width="0.9"/>
  <line x1="618" y1="48" x2="618" y2="212" stroke="#E2E8F0" stroke-width="0.9"/>

  <!-- Bars -->
  <!-- Plasmid: 0.1–10 kb -->
  <text x="410" y="68" font-size="9" font-weight="700" fill="#0F2D5C" text-anchor="end">Plasmid</text>
  <rect x="418" y="57" width="60" height="16" rx="3" fill="#1B4B91"/>
  <text x="484" y="69" font-size="8.2" fill="#0F2D5C" font-weight="600">≤ 10 kb</text>

  <!-- Phage λ: 10–23 kb -->
  <text x="410" y="96" font-size="9" font-weight="700" fill="#0F2D5C" text-anchor="end">Phage λ</text>
  <rect x="418" y="85" width="84" height="16" rx="3" fill="#2E6BB8"/>
  <text x="508" y="97" font-size="8.2" fill="#0F2D5C" font-weight="600">15–20 kb</text>

  <!-- Cosmid: 35–45 kb -->
  <text x="410" y="124" font-size="9" font-weight="700" fill="#0F2D5C" text-anchor="end">Cosmid</text>
  <rect x="418" y="113" width="112" height="16" rx="3" fill="#0F766E"/>
  <text x="536" y="125" font-size="8.2" fill="#0F2D5C" font-weight="600">35–45 kb</text>

  <!-- P1 / PAC: 70–100 kb -->
  <text x="410" y="152" font-size="9" font-weight="700" fill="#0F2D5C" text-anchor="end">P1 / PAC</text>
  <rect x="418" y="141" width="142" height="16" rx="3" fill="#4B47B0"/>
  <text x="566" y="153" font-size="8.2" fill="#0F2D5C" font-weight="600">80–100 kb</text>

  <!-- BAC: 100–300 kb -->
  <text x="410" y="180" font-size="9" font-weight="700" fill="#0F2D5C" text-anchor="end">BAC</text>
  <rect x="418" y="169" width="175" height="16" rx="3" fill="#B45309"/>
  <text x="598" y="181" font-size="8.2" fill="#0F2D5C" font-weight="600">100–300 kb</text>

  <!-- YAC: 200–2000 kb -->
  <text x="410" y="208" font-size="9" font-weight="700" fill="#0F2D5C" text-anchor="end">YAC</text>
  <rect x="418" y="197" width="210" height="16" rx="3" fill="#C0392B"/>
  <text x="633" y="209" font-size="8.0" fill="#0F2D5C" font-weight="600">≤ 2 Mb</text>

  <!-- Axis labels -->
  <text x="418" y="227" font-size="7.6" fill="#475569" text-anchor="middle">1</text>
  <text x="468" y="227" font-size="7.6" fill="#475569" text-anchor="middle">10</text>
  <text x="518" y="227" font-size="7.6" fill="#475569" text-anchor="middle">50</text>
  <text x="568" y="227" font-size="7.6" fill="#475569" text-anchor="middle">100</text>
  <text x="618" y="227" font-size="7.6" fill="#475569" text-anchor="middle">1000 kb</text>
  <text x="491" y="242" font-size="7.9" fill="#475569" text-anchor="middle">Also: pBR322 (ampᴿ + tetᴿ, insertional inactivation; no blue-white)</text>
</svg>'''


def make_pcr_cycle() -> str:
    return '''<svg viewBox="0 0 680 185" role="img" aria-label="Three steps of one PCR thermal cycle: Denaturation 94C, Annealing Tm minus 5C, Extension 72C">
  <rect x="4" y="4" width="672" height="177" rx="8" fill="#F4F8FD" stroke="#1B4B91" stroke-width="1.2"/>

  <!-- Step 1: Denaturation -->
  <rect x="16" y="16" width="198" height="126" rx="6" fill="#FFFFFF" stroke="#C0392B" stroke-width="1.2"/>
  <rect x="16" y="16" width="198" height="25" rx="6" fill="#C0392B"/>
  <rect x="16" y="33" width="198" height="8" fill="#C0392B"/>
  <text x="115" y="33" font-size="10.2" font-weight="700" fill="#FFFFFF" text-anchor="middle">1 · Denaturation (94–95 °C)</text>
  <!-- Two separating strands -->
  <text x="30" y="64" font-size="8.2" font-family="monospace" fill="#1B4B91" font-weight="700">5'</text>
  <line x1="44" y1="61" x2="184" y2="61" stroke="#1B4B91" stroke-width="3"/>
  <text x="188" y="64" font-size="8.2" font-family="monospace" fill="#1B4B91" font-weight="700">3'</text>
  <text x="115" y="83" font-size="8.4" fill="#C0392B" font-weight="700" text-anchor="middle">H-bonds break (20–30 s)</text>
  <text x="30" y="103" font-size="8.2" font-family="monospace" fill="#0F2D5C" font-weight="700">3'</text>
  <line x1="44" y1="100" x2="184" y2="100" stroke="#0F2D5C" stroke-width="3"/>
  <text x="188" y="103" font-size="8.2" font-family="monospace" fill="#0F2D5C" font-weight="700">5'</text>
  <text x="115" y="128" font-size="8.3" fill="#475569" text-anchor="middle">dsDNA melts into 2 ssDNA</text>

  <!-- Arrow 1->2 -->
  <line x1="216" y1="79" x2="236" y2="79" stroke="#1B4B91" stroke-width="2"/>
  <polygon points="241,79 233,74 233,84" fill="#1B4B91"/>

  <!-- Step 2: Annealing -->
  <rect x="242" y="16" width="198" height="126" rx="6" fill="#FFFFFF" stroke="#B45309" stroke-width="1.2"/>
  <rect x="242" y="16" width="198" height="25" rx="6" fill="#B45309"/>
  <rect x="242" y="33" width="198" height="8" fill="#B45309"/>
  <text x="341" y="33" font-size="10.2" font-weight="700" fill="#FFFFFF" text-anchor="middle">2 · Annealing (Tₘ − 5 °C)</text>
  <!-- Top strand + Reverse primer -->
  <text x="256" y="62" font-size="8.2" font-family="monospace" fill="#1B4B91" font-weight="700">5'</text>
  <line x1="270" y1="59" x2="410" y2="59" stroke="#1B4B91" stroke-width="3"/>
  <text x="414" y="62" font-size="8.2" font-family="monospace" fill="#1B4B91" font-weight="700">3'</text>
  <line x1="364" y1="68" x2="410" y2="68" stroke="#C0392B" stroke-width="3"/>
  <text x="387" y="81" font-size="7.6" fill="#C0392B" font-weight="700" text-anchor="middle">Rev primer</text>
  <!-- Bottom strand + Forward primer -->
  <line x1="270" y1="92" x2="316" y2="92" stroke="#0F766E" stroke-width="3"/>
  <text x="293" y="86" font-size="7.6" fill="#0F766E" font-weight="700" text-anchor="middle">Fwd primer</text>
  <text x="256" y="104" font-size="8.2" font-family="monospace" fill="#0F2D5C" font-weight="700">3'</text>
  <line x1="270" y1="101" x2="410" y2="101" stroke="#0F2D5C" stroke-width="3"/>
  <text x="414" y="104" font-size="8.2" font-family="monospace" fill="#0F2D5C" font-weight="700">5'</text>
  <text x="341" y="128" font-size="8.3" fill="#475569" text-anchor="middle">Typically 50–65 °C (20–40 s)</text>

  <!-- Arrow 2->3 -->
  <line x1="442" y1="79" x2="462" y2="79" stroke="#1B4B91" stroke-width="2"/>
  <polygon points="467,79 459,74 459,84" fill="#1B4B91"/>

  <!-- Step 3: Extension -->
  <rect x="468" y="16" width="196" height="126" rx="6" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.2"/>
  <rect x="468" y="16" width="196" height="25" rx="6" fill="#0F766E"/>
  <rect x="468" y="33" width="196" height="8" fill="#0F766E"/>
  <text x="566" y="33" font-size="10.2" font-weight="700" fill="#FFFFFF" text-anchor="middle">3 · Extension (72 °C · Taq)</text>
  <!-- Top duplex growing left -->
  <line x1="496" y1="59" x2="634" y2="59" stroke="#1B4B91" stroke-width="3"/>
  <line x1="590" y1="68" x2="634" y2="68" stroke="#C0392B" stroke-width="3"/>
  <line x1="504" y1="68" x2="588" y2="68" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="5,3"/>
  <polygon points="498,68 506,64 506,72" fill="#0F766E"/>
  <text x="566" y="83" font-size="7.8" fill="#0F766E" font-weight="700" text-anchor="middle">5' → 3' synthesis (~1 kb/min)</text>
  <!-- Bottom duplex growing right -->
  <line x1="496" y1="92" x2="540" y2="92" stroke="#0F766E" stroke-width="3"/>
  <line x1="542" y1="92" x2="626" y2="92" stroke="#0F766E" stroke-width="2.5" stroke-dasharray="5,3"/>
  <polygon points="632,92 624,88 624,96" fill="#0F766E"/>
  <line x1="496" y1="101" x2="634" y2="101" stroke="#0F2D5C" stroke-width="3"/>
  <text x="566" y="128" font-size="8.3" fill="#475569" text-anchor="middle">dNTPs + Mg²⁺ cofactor required</text>

  <!-- Bottom formula strip -->
  <rect x="16" y="149" width="648" height="23" rx="4" fill="#DCE8F8" stroke="#1B4B91" stroke-width="0.9"/>
  <text x="340" y="164" font-size="9.0" font-weight="700" fill="#0F2D5C" text-anchor="middle">After n cycles:  Total dsDNA = N₀ · 2ⁿ    |    Exact target-length copies = N₀ · (2ⁿ − 2n)    |    Tₘ = 4(G+C) + 2(A+T) °C</text>
</svg>'''


def make_qpcr_curve() -> str:
    pc = PlotCanvas(theme='cobalt', width_in=4.4, height_in=2.45, xlabel='Cycle Number (n)', ylabel='Fluorescence (RFU)')
    ax = pc.ax
    c = np.linspace(0, 40, 260)
    f_high = 1.0 / (1.0 + np.exp(-0.55 * (c - 18.0)))
    f_low = 1.0 / (1.0 + np.exp(-0.55 * (c - 23.0)))
    f_ntc = np.full_like(c, 0.015)

    ax.plot(c, f_high, color='#1B4B91', lw=2.2, label='Sample A (high copy)')
    ax.plot(c, f_low, color='#0F766E', lw=2.2, label='Sample B (32× lower)')
    ax.plot(c, f_ntc, color='#94A3B8', lw=1.4, ls=':', label='NTC (no template)')

    thresh = 0.12
    ax.axhline(thresh, color='#C0392B', ls='--', lw=1.1)
    ax.text(1.0, thresh + 0.04, 'Threshold', fontsize=6.8, color='#C0392B', fontweight='bold')

    ct_a = 18.0 - np.log(1.0 / thresh - 1.0) / 0.55
    ct_b = 23.0 - np.log(1.0 / thresh - 1.0) / 0.55
    ax.plot([ct_a, ct_a], [0, thresh], color='#1B4B91', ls=':', lw=1.0)
    ax.plot([ct_b, ct_b], [0, thresh], color='#0F766E', ls=':', lw=1.0)
    ax.scatter([ct_a], [thresh], color='#1B4B91', s=26, zorder=5)
    ax.scatter([ct_b], [thresh], color='#0F766E', s=26, zorder=5)
    ax.annotate('', xy=(ct_b, 0.24), xytext=(ct_a, 0.24),
                arrowprops=dict(arrowstyle='<->', color='#B45309', lw=1.2))
    ax.text((ct_a + ct_b) / 2, 0.275, 'ΔCt = 5', fontsize=6.8, color='#B45309', fontweight='bold', ha='center')

    ax.text(5.5, 0.04, 'Baseline', fontsize=6.2, color='#475569')
    ax.text(28.5, 1.03, 'Plateau', fontsize=6.6, color='#475569', fontweight='bold')
    ax.set_xlim(0, 40)
    ax.set_ylim(-0.04, 1.15)
    ax.legend(loc='upper left', fontsize=6.4, frameon=True, facecolor='#FFFFFF', edgecolor='#CBD5E1')
    return pc.to_svg(aria_label='qPCR sigmoidal amplification curve showing Ct, threshold, and delta Ct')


def make_sanger_vs_ngs() -> str:
    return '''<svg viewBox="0 0 680 232" role="img" aria-label="Sanger sequencing capillary chromatogram peaks compared to Illumina SBS reversible terminator cycle">
  <rect x="4" y="4" width="672" height="224" rx="8" fill="#F4F8FD" stroke="#1B4B91" stroke-width="1.2"/>

  <!-- Left: Sanger ddNTP -->
  <rect x="14" y="14" width="320" height="204" rx="6" fill="#FFFFFF" stroke="#2E6BB8" stroke-width="1"/>
  <rect x="14" y="14" width="320" height="26" rx="6" fill="#1B4B91"/>
  <rect x="14" y="32" width="320" height="8" fill="#1B4B91"/>
  <text x="174" y="32" font-size="10.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Sanger · ddNTP Chain Termination</text>

  <text x="174" y="57" font-size="8.4" fill="#0F2D5C" font-weight="600" text-anchor="middle">ddNTPs lack 3'-OH → stop extension at random bases</text>
  <!-- Chromatogram baseline -->
  <line x1="34" y1="158" x2="314" y2="158" stroke="#94A3B8" stroke-width="1.2"/>
  <!-- 5 peaks: A (green), T (red), G (dark), C (blue), A (green), G (dark) -->
  <path d="M 42,158 Q 58,158 68,88 Q 78,158 94,158" fill="none" stroke="#16A34A" stroke-width="2.2"/>
  <text x="68" y="81" font-size="9.5" font-weight="700" fill="#16A34A" text-anchor="middle">A</text>
  <path d="M 86,158 Q 102,158 112,96 Q 122,158 138,158" fill="none" stroke="#C0392B" stroke-width="2.2"/>
  <text x="112" y="89" font-size="9.5" font-weight="700" fill="#C0392B" text-anchor="middle">T</text>
  <path d="M 130,158 Q 146,158 156,82 Q 166,158 182,158" fill="none" stroke="#1E293B" stroke-width="2.2"/>
  <text x="156" y="75" font-size="9.5" font-weight="700" fill="#1E293B" text-anchor="middle">G</text>
  <path d="M 174,158 Q 190,158 200,98 Q 210,158 226,158" fill="none" stroke="#1B4B91" stroke-width="2.2"/>
  <text x="200" y="91" font-size="9.5" font-weight="700" fill="#1B4B91" text-anchor="middle">C</text>
  <path d="M 218,158 Q 234,158 244,90 Q 254,158 270,158" fill="none" stroke="#16A34A" stroke-width="2.2"/>
  <text x="244" y="83" font-size="9.5" font-weight="700" fill="#16A34A" text-anchor="middle">A</text>
  <path d="M 262,158 Q 278,158 288,95 Q 298,158 314,158" fill="none" stroke="#1E293B" stroke-width="2.2"/>
  <text x="288" y="88" font-size="9.5" font-weight="700" fill="#1E293B" text-anchor="middle">G</text>

  <text x="174" y="176" font-size="8.0" fill="#475569" text-anchor="middle">Capillary electrophoresis separates by 1 nt (short → long)</text>
  <rect x="28" y="186" width="292" height="22" rx="4" fill="#DCE8F8"/>
  <text x="174" y="200" font-size="8.2" font-weight="700" fill="#0F2D5C" text-anchor="middle">Read: 700–1000 bp · Accuracy: 99.99% · Low throughput</text>

  <!-- Right: Illumina SBS -->
  <rect x="346" y="14" width="320" height="204" rx="6" fill="#FFFFFF" stroke="#0F766E" stroke-width="1"/>
  <rect x="346" y="14" width="320" height="26" rx="6" fill="#0F766E"/>
  <rect x="346" y="32" width="320" height="8" fill="#0F766E"/>
  <text x="506" y="32" font-size="10.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Illumina NGS · Reversible Terminators</text>

  <!-- 4 cycle boxes in 2x2 grid -->
  <rect x="362" y="50" width="136" height="58" rx="5" fill="#F0FDFA" stroke="#0F766E" stroke-width="1"/>
  <text x="430" y="67" font-size="8.8" font-weight="700" fill="#0F766E" text-anchor="middle">1 · Bridge PCR</text>
  <text x="430" y="82" font-size="7.8" fill="#0F2D5C" text-anchor="middle">Flowcell oligos form</text>
  <text x="430" y="94" font-size="7.8" fill="#0F2D5C" text-anchor="middle">clonal DNA clusters</text>

  <rect x="514" y="50" width="136" height="58" rx="5" fill="#F0FDFA" stroke="#0F766E" stroke-width="1"/>
  <text x="582" y="67" font-size="8.8" font-weight="700" fill="#0F766E" text-anchor="middle">2 · Incorporate 1 Base</text>
  <text x="582" y="82" font-size="7.8" fill="#0F2D5C" text-anchor="middle">3'-blocked fluorescent</text>
  <text x="582" y="94" font-size="7.8" fill="#0F2D5C" text-anchor="middle">dNTP stops extension</text>

  <rect x="362" y="118" width="136" height="58" rx="5" fill="#EFF6FF" stroke="#1B4B91" stroke-width="1"/>
  <text x="430" y="135" font-size="8.8" font-weight="700" fill="#1B4B91" text-anchor="middle">4 · Cleave &amp; Repeat</text>
  <text x="430" y="150" font-size="7.8" fill="#0F2D5C" text-anchor="middle">Remove fluor + 3'-block;</text>
  <text x="430" y="162" font-size="7.8" fill="#0F2D5C" text-anchor="middle">free 3'-OH for next cycle</text>

  <rect x="514" y="118" width="136" height="58" rx="5" fill="#EFF6FF" stroke="#1B4B91" stroke-width="1"/>
  <text x="582" y="135" font-size="8.8" font-weight="700" fill="#1B4B91" text-anchor="middle">3 · Image Flowcell</text>
  <text x="582" y="150" font-size="7.8" fill="#0F2D5C" text-anchor="middle">Laser excites fluorophore;</text>
  <text x="582" y="162" font-size="7.8" fill="#0F2D5C" text-anchor="middle">color calls the base</text>

  <!-- Connecting arrows (1->2, 2->3, 3->4, 4->2 dashed) -->
  <line x1="499" y1="79" x2="511" y2="79" stroke="#0F766E" stroke-width="1.6"/>
  <polygon points="514,79 508,75.5 508,82.5" fill="#0F766E"/>
  <line x1="582" y1="109" x2="582" y2="115" stroke="#0F766E" stroke-width="1.6"/>
  <polygon points="582,118 578.5,112 585.5,112" fill="#0F766E"/>
  <line x1="513" y1="147" x2="501" y2="147" stroke="#1B4B91" stroke-width="1.6"/>
  <polygon points="498,147 504,143.5 504,150.5" fill="#1B4B91"/>

  <rect x="360" y="186" width="292" height="22" rx="4" fill="#CCFBF1"/>
  <text x="506" y="200" font-size="8.2" font-weight="700" fill="#0F766E" text-anchor="middle">Read: 150–300 bp × billions · Massively parallel · Cost/Gb low</text>
</svg>'''


def make_blotting_compare() -> str:
    f = FlowSpec(theme='cobalt', rankdir='LR')
    f.node('SEP', 'Gel Separation\nAgarose (DNA/RNA)\nSDS-PAGE (Protein)', highlight=True)
    f.node('TR', 'Transfer to Membrane\nNitrocellulose / Nylon\n(capillary or electro)')
    f.node('S', 'Southern Blot\nDNA target\nLabeled DNA probe')
    f.node('N', 'Northern Blot\nRNA target\nDNA/RNA probe')
    f.node('W', 'Western Blot\nProtein target\n1°/2° Antibody + HRP')
    f.node('HYB', 'Array / FISH\nMicroarray (global mRNA)\nFISH (in situ locus)', highlight=True)
    f.edge('SEP', 'TR', 'blot')
    f.edge('TR', 'S', 'DNA')
    f.edge('TR', 'N', 'RNA')
    f.edge('TR', 'W', 'protein')
    f.edge('N', 'HYB', 'high-throughput')
    return f.to_svg(aria_label='Comparison workflow for Southern, Northern, Western blotting, microarray, and FISH')


def make_crispr_cas9() -> str:
    return '''<svg viewBox="0 0 680 232" role="img" aria-label="CRISPR-Cas9 ribonucleoprotein targeting 20 nt sequence adjacent to 5-prime NGG PAM with RuvC and HNH cleavage leading to NHEJ or HDR">
  <rect x="4" y="4" width="672" height="224" rx="8" fill="#F4F8FD" stroke="#1B4B91" stroke-width="1.2"/>

  <!-- Cas9 protein oval backdrop -->
  <ellipse cx="315" cy="96" rx="195" ry="67" fill="#DCE8F8" fill-opacity="0.65" stroke="#1B4B91" stroke-width="1.5" stroke-dasharray="6,3"/>
  <text x="458" y="34" font-size="9.5" font-weight="700" fill="#1B4B91" text-anchor="middle">Cas9 Endonuclease</text>

  <!-- Target DNA strands (top non-target, bottom target) -->
  <text x="40" y="92" font-size="8.6" font-family="monospace" font-weight="700" fill="#0F2D5C">5'</text>
  <line x1="56" y1="89" x2="540" y2="89" stroke="#0F2D5C" stroke-width="3.2"/>
  <text x="546" y="92" font-size="8.6" font-family="monospace" font-weight="700" fill="#0F2D5C">3'</text>
  <text x="615" y="92" font-size="7.9" fill="#475569" text-anchor="middle">Non-target</text>

  <!-- PAM box on non-target strand -->
  <rect x="414" y="79" width="54" height="20" rx="3" fill="#C0392B"/>
  <text x="441" y="93" font-size="9.5" font-family="monospace" font-weight="700" fill="#FFFFFF" text-anchor="middle">NGG</text>
  <text x="441" y="73" font-size="8.0" font-weight="700" fill="#C0392B" text-anchor="middle">5'-PAM-3'</text>

  <!-- Target strand (bottom) -->
  <text x="40" y="128" font-size="8.6" font-family="monospace" font-weight="700" fill="#1B4B91">3'</text>
  <line x1="56" y1="125" x2="540" y2="125" stroke="#1B4B91" stroke-width="3.2"/>
  <text x="546" y="128" font-size="8.6" font-family="monospace" font-weight="700" fill="#1B4B91">5'</text>
  <text x="615" y="128" font-size="7.9" fill="#475569" text-anchor="middle">Target strand</text>

  <!-- sgRNA spacer pairing to target strand -->
  <line x1="210" y1="111" x2="404" y2="111" stroke="#0F766E" stroke-width="3.2"/>
  <text x="307" y="106" font-size="8.2" font-weight="700" fill="#0F766E" text-anchor="middle">sgRNA 20 nt spacer (Watson–Crick pairing)</text>
  <!-- Scaffold curve to right-up -->
  <path d="M 210,111 Q 186,111 186,74 Q 186,62 204,62 L 245,62" fill="none" stroke="#0F766E" stroke-width="2.2"/>
  <text x="190" y="54" font-size="7.6" font-weight="700" fill="#0F766E">sgRNA scaffold (crRNA + tracrRNA)</text>

  <!-- Cleavage sites: 3 nt upstream of PAM -->
  <polygon points="366,77 360,67 372,67" fill="#C0392B"/>
  <text x="366" y="62" font-size="8.2" font-weight="700" fill="#C0392B" text-anchor="middle">RuvC</text>
  <line x1="366" y1="79" x2="366" y2="96" stroke="#C0392B" stroke-width="2"/>

  <polygon points="366,136 360,145 372,145" fill="#C0392B"/>
  <text x="366" y="156" font-size="8.0" font-weight="700" fill="#C0392B" text-anchor="middle">HNH</text>
  <line x1="366" y1="118" x2="366" y2="134" stroke="#C0392B" stroke-width="2"/>

  <text x="352" y="143" font-size="7.3" fill="#C0392B" font-weight="700" text-anchor="end">Blunt DSB (3 nt 5' of PAM)</text>

  <!-- Repair fork arrows -->
  <line x1="315" y1="165" x2="215" y2="177" stroke="#B45309" stroke-width="1.8"/>
  <polygon points="210,178 219,172 220,181" fill="#B45309"/>
  <line x1="365" y1="165" x2="465" y2="177" stroke="#0F766E" stroke-width="1.8"/>
  <polygon points="470,178 460,181 461,172" fill="#0F766E"/>

  <!-- NHEJ box -->
  <rect x="34" y="180" width="290" height="38" rx="5" fill="#FEF3C7" stroke="#B45309" stroke-width="1.1"/>
  <text x="179" y="196" font-size="9.2" font-weight="700" fill="#B45309" text-anchor="middle">NHEJ (Non-Homologous End Joining)</text>
  <text x="179" y="210" font-size="8.0" fill="#0F2D5C" text-anchor="middle">No template · error-prone → indels → Gene Knockout</text>

  <!-- HDR box -->
  <rect x="356" y="180" width="290" height="38" rx="5" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.1"/>
  <text x="501" y="196" font-size="9.2" font-weight="700" fill="#0F766E" text-anchor="middle">HDR (Homology-Directed Repair)</text>
  <text x="501" y="210" font-size="8.0" fill="#0F2D5C" text-anchor="middle">Donor DNA template · precise → Knock-in / Gene Fix</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    restriction_ends = make_restriction_ends()
    cloning_vectors = make_cloning_vectors()
    pcr_cycle = make_pcr_cycle()
    qpcr_curve = make_qpcr_curve()
    sanger_vs_ngs = make_sanger_vs_ngs()
    blotting_compare = make_blotting_compare()
    crispr_cas9 = make_crispr_cas9()

    out_path = os.path.join(
        os.path.dirname(__file__),
        'sheets', 'gate_xl', 'figs', 'bio-rdna.mjs',
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_rdna_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const restrictionEnds = fig({js_str(restriction_ends)}, String.raw`Type IIP restriction endonucleases cleave palindromic sites into $5'$ overhangs (EcoRI), $3'$ overhangs (PstI), or blunt ends (SmaI); neoschizomers cut the same site at different positions.`)\n")
        f.write(f"export const cloningVectors = fig({js_str(cloning_vectors)}, String.raw`pUC19 carries $ori$, $amp^R$, and $lacZ\\alpha$ with an MCS for blue–white screening; insert capacity rises across plasmids, $\\lambda$ phage, cosmids, BACs, and YACs.`)\n")
        f.write(f"export const pcrCycle = fig({js_str(pcr_cycle)}, String.raw`One PCR cycle alternates denaturation ($94\\text{{--}}95\\,^\\circ\\text{{C}}$), primer annealing ($T_m - 5\\,^\\circ\\text{{C}}$), and Taq extension ($72\\,^\\circ\\text{{C}}$), doubling target DNA each cycle.`)\n")
        f.write(f"export const qpcrCurve = fig({js_str(qpcr_curve)}, String.raw`Real-time qPCR tracks fluorescence per cycle: lower $C_t$ indicates more starting template. $\\Delta C_t = 5$ corresponds to a $2^5 = 32\\times$ difference at $100\\%$ efficiency.`)\n")
        f.write(f"export const sangerVsNgs = fig({js_str(sanger_vs_ngs)}, String.raw`Sanger sequencing reads $700\\text{{--}}1000\\text{{ bp}}$ by ddNTP termination and capillary electrophoresis; Illumina NGS reads billions of short fragments via cyclic reversible terminators.`)\n")
        f.write(f"export const blottingCompare = {js_str(blotting_compare)}\n")
        f.write(f"export const crisprCas9 = fig({js_str(crispr_cas9)}, String.raw`SpCas9 uses a $20\\text{{ nt}}$ sgRNA adjacent to a $5'\\text{{-NGG-}}3'$ PAM; RuvC and HNH domains cut both strands $3\\text{{ nt}}$ upstream of PAM, triggering NHEJ knockout or HDR knock-in.`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
