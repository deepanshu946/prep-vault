#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Biochemistry Ch 07:
Molecular Biology (bio/molecular-biology, theme 'teal').
Outputs: tools/notes/sheets/gate_xl/figs/bio-molecular-biology.mjs
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('DNA', 'DNA\nGenome · Chromatin\nReplication (Pol III/δ)', highlight=True)
    f.node('RNA', 'RNA\nTranscription (Pol II)\nCapping · Splicing · Poly-A')
    f.node('PROT', 'Protein\nGenetic Code · Wobble\nTranslation (70S/80S)', highlight=True)
    f.node('RT', 'Reverse Transcription\nRetrovirus · Telomerase')
    f.node('REG', 'Regulation & Control\nOperons · Enhancers\nEpigenetics · RNAi')
    f.edge('DNA', 'DNA', 'semi-cons.')
    f.edge('DNA', 'RNA', 'transcription')
    f.edge('RNA', 'PROT', 'translation')
    f.edge('RNA', 'DNA', 'RT / TERT')
    f.edge('REG', 'DNA', 'chromatin')
    f.edge('REG', 'RNA', 'miRNA/siRNA')
    return f.to_svg(aria_label='Central Dogma concept map with reverse transcription and epigenetic regulation')


def make_replication_fork() -> str:
    return '''<svg viewBox="0 0 680 250" width="100%" role="img" aria-label="Asymmetric DNA replication fork showing leading and lagging strands, Okazaki fragments, helicase, SSB, primase, DNA Pol III, Pol I, ligase, and gyrase">
  <defs>
    <marker id="arrT" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 7 4 L 0 7 z" fill="#0F766E"/>
    </marker>
    <marker id="arrO" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 7 4 L 0 7 z" fill="#C2410C"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="672" height="242" rx="8" fill="#F8FAFC" stroke="#0F766E" stroke-width="1.2"/>
  <text x="18" y="24" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#134E4A">Prokaryotic Replication Fork (Bidirectional · Semi-conservative · Semi-discontinuous)</text>

  <!-- Parental duplex (right) -->
  <line x1="430" y1="108" x2="646" y2="108" stroke="#1E293B" stroke-width="3.2"/>
  <line x1="430" y1="138" x2="646" y2="138" stroke="#1E293B" stroke-width="3.2"/>
  <!-- Base pair rungs -->
  <g stroke="#64748B" stroke-width="1.2">
    <line x1="448" y1="108" x2="448" y2="138"/><line x1="468" y1="108" x2="468" y2="138"/>
    <line x1="488" y1="108" x2="488" y2="138"/><line x1="508" y1="108" x2="508" y2="138"/>
    <line x1="528" y1="108" x2="528" y2="138"/><line x1="548" y1="108" x2="548" y2="138"/>
    <line x1="568" y1="108" x2="568" y2="138"/><line x1="588" y1="108" x2="588" y2="138"/>
    <line x1="608" y1="108" x2="608" y2="138"/><line x1="628" y1="108" x2="628" y2="138"/>
  </g>
  <text x="652" y="112" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#1E293B">5′</text>
  <text x="652" y="142" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#1E293B">3′</text>

  <!-- DNA Gyrase (Topoisomerase II) -->
  <ellipse cx="566" cy="123" rx="35" ry="25" fill="#E0F2FE" fill-opacity="0.90" stroke="#0369A1" stroke-width="1.6"/>
  <text x="566" y="120" font-family="system-ui, sans-serif" font-size="9.2" font-weight="700" fill="#0C4A6E" text-anchor="middle">DNA Gyrase</text>
  <text x="566" y="131" font-family="system-ui, sans-serif" font-size="8" fill="#0C4A6E" text-anchor="middle">(Topo II)</text>
  <text x="566" y="162" font-family="system-ui, sans-serif" font-size="8.5" fill="#0369A1" text-anchor="middle">Relieves +ve supercoils</text>

  <!-- Fork direction arrow -->
  <line x1="470" y1="62" x2="555" y2="62" stroke="#0F766E" stroke-width="1.6" marker-end="url(#arrT)"/>
  <text x="512" y="55" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0F766E" text-anchor="middle">Fork movement</text>

  <!-- Template strands diverging -->
  <path d="M 430 108 C 392 108, 378 72, 340 72 L 32 72" fill="none" stroke="#1E293B" stroke-width="3.2"/>
  <path d="M 430 138 C 392 138, 378 182, 340 182 L 32 182" fill="none" stroke="#1E293B" stroke-width="3.2"/>
  <text x="16" y="76" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#1E293B">3′</text>
  <text x="16" y="186" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#1E293B">5′</text>

  <!-- DnaB Helicase wedge -->
  <polygon points="402,123 442,96 442,150" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.8"/>
  <text x="428" y="121" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#134E4A" text-anchor="middle">DnaB</text>
  <text x="428" y="131" font-family="system-ui, sans-serif" font-size="7.8" fill="#134E4A" text-anchor="middle">Helicase</text>

  <!-- SSB proteins on ssDNA -->
  <circle cx="372" cy="68" r="7" fill="#FEF3C7" stroke="#B45309" stroke-width="1.3"/>
  <circle cx="356" cy="68" r="7" fill="#FEF3C7" stroke="#B45309" stroke-width="1.3"/>
  <circle cx="372" cy="186" r="7" fill="#FEF3C7" stroke="#B45309" stroke-width="1.3"/>
  <circle cx="356" cy="186" r="7" fill="#FEF3C7" stroke="#B45309" stroke-width="1.3"/>
  <text x="364" y="54" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#92400E" text-anchor="middle">SSB</text>
  <text x="364" y="205" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#92400E" text-anchor="middle">SSB (prevents re-annealing)</text>

  <!-- Leading strand (continuous 5'->3' toward fork) -->
  <line x1="36" y1="88" x2="328" y2="88" stroke="#0F766E" stroke-width="3.2" marker-end="url(#arrT)"/>
  <text x="20" y="92" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#0F766E">5′</text>
  <text x="336" y="92" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#0F766E">3′</text>
  <rect x="234" y="78" width="58" height="20" rx="5" fill="#0F766E"/>
  <text x="263" y="92" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">Pol III</text>
  <text x="148" y="106" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#134E4A" text-anchor="middle">Leading strand (continuous 5′ → 3′)</text>

  <!-- Lagging strand (Okazaki fragments synthesized away from fork) -->
  <!-- Fragment 1 (oldest, left) -->
  <line x1="126" y1="166" x2="38" y2="166" stroke="#C2410C" stroke-width="3.2" marker-end="url(#arrO)"/>
  <!-- Nick / DNA Ligase -->
  <rect x="128" y="156" width="44" height="20" rx="4" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.3"/>
  <text x="150" y="169" font-family="system-ui, sans-serif" font-size="8.2" font-weight="700" fill="#5B21B6" text-anchor="middle">Ligase</text>
  <!-- Fragment 2 -->
  <line x1="256" y1="166" x2="176" y2="166" stroke="#C2410C" stroke-width="3.2" marker-end="url(#arrO)"/>
  <rect x="236" y="162" width="22" height="8" rx="2" fill="#EAB308"/>
  <!-- Pol I replacing primer -->
  <rect x="262" y="156" width="40" height="20" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="1.3"/>
  <text x="282" y="169" font-family="system-ui, sans-serif" font-size="8.4" font-weight="700" fill="#92400E" text-anchor="middle">Pol I</text>
  <!-- Fragment 3 (newest, near fork) -->
  <line x1="340" y1="166" x2="306" y2="166" stroke="#C2410C" stroke-width="3.2"/>
  <rect x="322" y="162" width="22" height="8" rx="2" fill="#EAB308"/>
  <!-- Primase -->
  <circle cx="348" cy="153" r="11" fill="#FDE047" stroke="#A16207" stroke-width="1.3"/>
  <text x="348" y="156" font-family="system-ui, sans-serif" font-size="7.2" font-weight="700" fill="#713F12" text-anchor="middle">DnaG</text>
  <text x="200" y="146" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#9A3412" text-anchor="middle">Lagging strand (Okazaki fragments, 5′ → 3′)</text>

  <!-- Legend bar -->
  <rect x="18" y="216" width="644" height="22" rx="4" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="0.9"/>
  <rect x="28" y="223" width="16" height="7" rx="2" fill="#EAB308"/>
  <text x="50" y="230" font-family="system-ui, sans-serif" font-size="8.5" fill="#334155">RNA primer (DnaG primase)</text>
  <line x1="184" y1="227" x2="204" y2="227" stroke="#0F766E" stroke-width="3"/>
  <text x="210" y="230" font-family="system-ui, sans-serif" font-size="8.5" fill="#334155">Pol III + β-clamp (δ/ε in euk.)</text>
  <line x1="358" y1="227" x2="378" y2="227" stroke="#C2410C" stroke-width="3"/>
  <text x="384" y="230" font-family="system-ui, sans-serif" font-size="8.5" fill="#334155">Pol I (5′→3′ exo removes primer)</text>
  <text x="545" y="230" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#5B21B6">Ligase seals nick (NAD⁺/ATP)</text>
</svg>'''


def make_dna_repair() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('BER', 'BER (Base Excision)\nDeamination · Oxidation\nDNA Glycosylase → AP endo\nPol I/β → Ligase', highlight=True)
    f.node('NER', 'NER (Nucleotide Excision)\nPyrimidine dimers · Bulky\nUvrABC / XPC-TFIIH\nPol I/δ → Ligase')
    f.node('MMR', 'MMR (Mismatch Repair)\nReplication mismatches\nMutS · MutL · MutH\n(hemimethylated GATC)')
    f.node('DSB', 'DSB Repair\nIonizing radiation\nBreaks in both strands', highlight=True)
    f.node('HR', 'HR (Homologous Recomb.)\nRecA / Rad51 · S/G2 phase\nError-free template')
    f.node('NHEJ', 'NHEJ\nKu70/80 · DNA-PKcs\nG1 · Error-prone')
    f.edge('DSB', 'HR', 'sister chromatid')
    f.edge('DSB', 'NHEJ', 'no template')
    return f.to_svg(aria_label='Major DNA repair pathways: BER, NER, MMR, and DSB repair via HR vs NHEJ')


def make_prok_euk_promoter() -> str:
    return '''<svg viewBox="0 0 680 248" width="100%" role="img" aria-label="Comparison of prokaryotic -35/-10 sigma promoter and eukaryotic TATA/Inr/BRE core promoter with enhancer looping">
  <rect x="4" y="4" width="672" height="240" rx="8" fill="#F8FAFC" stroke="#0F766E" stroke-width="1.2"/>
  <text x="18" y="24" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#134E4A">A. Prokaryotic Promoter (E. coli σ⁷⁰ Holoenzyme)</text>

  <!-- Prokaryotic DNA line -->
  <line x1="28" y1="68" x2="652" y2="68" stroke="#334155" stroke-width="2.6"/>
  <!-- UP element -->
  <rect x="86" y="56" width="68" height="24" rx="4" fill="#E0F2FE" stroke="#0369A1" stroke-width="1.3"/>
  <text x="120" y="72" font-family="system-ui, sans-serif" font-size="8.8" font-weight="700" fill="#0C4A6E" text-anchor="middle">UP (-60/-40)</text>
  <!-- -35 element -->
  <rect x="196" y="56" width="76" height="24" rx="4" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.6"/>
  <text x="234" y="66" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#134E4A" text-anchor="middle">−35 box</text>
  <text x="234" y="76" font-family="system-ui, sans-serif" font-size="8" fill="#0F766E" text-anchor="middle">TTGACA</text>
  <!-- Spacer label -->
  <text x="314" y="58" font-family="system-ui, sans-serif" font-size="8" fill="#475569" text-anchor="middle">17 ± 1 bp</text>
  <text x="314" y="81" font-family="system-ui, sans-serif" font-size="7.8" fill="#475569" text-anchor="middle">spacer</text>
  <!-- -10 Pribnow box -->
  <rect x="356" y="56" width="84" height="24" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="1.6"/>
  <text x="398" y="66" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#92400E" text-anchor="middle">−10 (Pribnow)</text>
  <text x="398" y="76" font-family="system-ui, sans-serif" font-size="8" fill="#B45309" text-anchor="middle">TATAAT</text>
  <!-- +1 TSS arrow -->
  <path d="M 484 68 L 484 44 L 516 44" fill="none" stroke="#0F766E" stroke-width="2"/>
  <polygon points="516,40 524,44 516,48" fill="#0F766E"/>
  <text x="484" y="84" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#0F766E" text-anchor="middle">+1 TSS</text>
  <text x="580" y="60" font-family="system-ui, sans-serif" font-size="8.5" fill="#334155" text-anchor="middle">Coding region →</text>

  <!-- Sigma factor pill -->
  <rect x="190" y="86" width="258" height="20" rx="10" fill="#0F766E" fill-opacity="0.14" stroke="#0F766E" stroke-width="1.2" stroke-dasharray="4,2"/>
  <text x="319" y="99" font-family="system-ui, sans-serif" font-size="8.6" font-weight="700" fill="#134E4A" text-anchor="middle">Recognized by σ⁷⁰ subunit (α₂ββ′ωσ) · α-CTD binds UP</text>

  <!-- Divider -->
  <line x1="18" y1="120" x2="662" y2="120" stroke="#CBD5E1" stroke-width="1.1"/>

  <!-- Eukaryotic Promoter -->
  <text x="18" y="140" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#134E4A">B. Eukaryotic RNA Pol II Core Promoter &amp; Distal Enhancer Looping</text>

  <!-- DNA line with enhancer looping cue -->
  <line x1="28" y1="192" x2="652" y2="192" stroke="#334155" stroke-width="2.6"/>
  <!-- Enhancer -->
  <rect x="44" y="180" width="90" height="24" rx="4" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.6"/>
  <text x="89" y="191" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#5B21B6" text-anchor="middle">Enhancer</text>
  <text x="89" y="201" font-family="system-ui, sans-serif" font-size="7.5" fill="#6D28D9" text-anchor="middle">kb away, any orient.</text>
  <!-- Activator + Mediator loop arc -->
  <path d="M 89 178 C 120 142, 340 138, 392 162" fill="none" stroke="#6D28D9" stroke-width="1.6" stroke-dasharray="4,3"/>
  <rect x="202" y="146" width="84" height="19" rx="9" fill="#6D28D9"/>
  <text x="244" y="159" font-family="system-ui, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF" text-anchor="middle">Mediator Complex</text>
  <text x="155" y="186" font-family="system-ui, sans-serif" font-size="8.2" fill="#475569" text-anchor="middle">⋯kb⋯</text>

  <!-- BRE -->
  <rect x="218" y="180" width="58" height="24" rx="4" fill="#E0F2FE" stroke="#0369A1" stroke-width="1.4"/>
  <text x="247" y="191" font-family="system-ui, sans-serif" font-size="8.4" font-weight="700" fill="#0C4A6E" text-anchor="middle">BRE</text>
  <text x="247" y="200" font-family="system-ui, sans-serif" font-size="7.5" fill="#0369A1" text-anchor="middle">−37 to −32</text>
  <!-- TATA box -->
  <rect x="286" y="180" width="84" height="24" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="1.6"/>
  <text x="328" y="191" font-family="system-ui, sans-serif" font-size="8.6" font-weight="700" fill="#92400E" text-anchor="middle">TATA Box</text>
  <text x="328" y="200" font-family="system-ui, sans-serif" font-size="7.5" fill="#B45309" text-anchor="middle">−30 to −25</text>
  <!-- Inr -->
  <rect x="394" y="180" width="60" height="24" rx="4" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.6"/>
  <text x="424" y="191" font-family="system-ui, sans-serif" font-size="8.6" font-weight="700" fill="#134E4A" text-anchor="middle">Inr</text>
  <text x="424" y="200" font-family="system-ui, sans-serif" font-size="7.5" fill="#0F766E" text-anchor="middle">−2 to +4</text>
  <!-- +1 TSS arrow -->
  <path d="M 424 180 L 424 162 L 456 162" fill="none" stroke="#0F766E" stroke-width="2"/>
  <polygon points="456,158 464,162 456,166" fill="#0F766E"/>
  <text x="478" y="165" font-family="system-ui, sans-serif" font-size="8.2" font-weight="700" fill="#0F766E">+1</text>
  <!-- DPE -->
  <rect x="498" y="180" width="62" height="24" rx="4" fill="#FCE7F3" stroke="#BE185D" stroke-width="1.4"/>
  <text x="529" y="191" font-family="system-ui, sans-serif" font-size="8.4" font-weight="700" fill="#9D174D" text-anchor="middle">DPE</text>
  <text x="529" y="200" font-family="system-ui, sans-serif" font-size="7.5" fill="#BE185D" text-anchor="middle">+28 to +32</text>
  <text x="610" y="186" font-family="system-ui, sans-serif" font-size="8.2" fill="#334155" text-anchor="middle">Gene body →</text>

  <!-- GTF recruitment bar -->
  <rect x="114" y="211" width="452" height="23" rx="6" fill="#0F766E" fill-opacity="0.12" stroke="#0F766E" stroke-width="1.1"/>
  <text x="340" y="226" font-family="system-ui, sans-serif" font-size="8.4" font-weight="700" fill="#134E4A" text-anchor="middle">GTFs: TFIID (TBP) → TFIIA → TFIIB → TFIIF + Pol II → TFIIE → TFIIH (helicase + CTD Ser5-P)</text>
</svg>'''


def make_rna_splicing() -> str:
    return '''<svg viewBox="0 0 680 250" width="100%" role="img" aria-label="Eukaryotic pre-mRNA processing: 5 prime cap, GU-A-AG intron splicing via lariat intermediate, poly-A tail, and alternative splicing isoforms">
  <defs>
    <marker id="arrG" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 7 4 L 0 7 z" fill="#0F766E"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="672" height="242" rx="8" fill="#F8FAFC" stroke="#0F766E" stroke-width="1.2"/>
  <text x="18" y="24" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#134E4A">Eukaryotic Pre-mRNA Processing &amp; Spliceosome Lariat Splicing</text>

  <!-- Row 1: Pre-mRNA -->
  <circle cx="48" cy="64" r="14" fill="#B45309"/>
  <text x="48" y="67" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">m⁷G</text>
  <text x="48" y="90" font-family="system-ui, sans-serif" font-size="8" fill="#92400E" text-anchor="middle">5′ cap (5′-5′)</text>
  <rect x="64" y="50" width="110" height="28" rx="4" fill="#0F766E"/>
  <text x="119" y="68" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#FFFFFF" text-anchor="middle">Exon 1</text>

  <!-- Intron -->
  <line x1="174" y1="64" x2="430" y2="64" stroke="#64748B" stroke-width="3.2"/>
  <text x="186" y="54" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#C2410C">5′ GU</text>
  <circle cx="332" cy="64" r="10" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.6"/>
  <text x="332" y="67" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#5B21B6" text-anchor="middle">A</text>
  <text x="332" y="84" font-family="system-ui, sans-serif" font-size="7.8" font-weight="700" fill="#5B21B6" text-anchor="middle">Branch pt (2′-OH)</text>
  <text x="398" y="79" font-family="system-ui, sans-serif" font-size="7.8" fill="#475569" text-anchor="middle">Py tract</text>
  <text x="424" y="54" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#C2410C" text-anchor="end">AG 3′</text>

  <!-- First transesterification arc -->
  <path d="M 326 56 C 280 26, 212 26, 178 52" fill="none" stroke="#6D28D9" stroke-width="1.5" stroke-dasharray="3,2" marker-end="url(#arrG)"/>
  <text x="252" y="42" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#6D28D9" text-anchor="middle">Step 1: 2′-5′ attack</text>

  <!-- Exon 2 + poly-A -->
  <rect x="430" y="50" width="110" height="28" rx="4" fill="#0369A1"/>
  <text x="485" y="68" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#FFFFFF" text-anchor="middle">Exon 2</text>
  <text x="562" y="68" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#134E4A">AAAA⋯AAA</text>
  <text x="598" y="88" font-family="system-ui, sans-serif" font-size="8" fill="#475569" text-anchor="middle">3′ poly-A tail (AAUAAA)</text>

  <!-- Arrow down to Lariat + Mature mRNA -->
  <line x1="302" y1="84" x2="302" y2="112" stroke="#0F766E" stroke-width="1.8" marker-end="url(#arrG)"/>
  <text x="312" y="102" font-family="system-ui, sans-serif" font-size="8.4" font-weight="700" fill="#0F766E">Step 2: Exon 1 3′-OH attacks 3′ AG (U1, U2, U4/U5/U6 snRNPs)</text>

  <!-- Mature mRNA -->
  <circle cx="88" cy="134" r="12" fill="#B45309"/>
  <text x="88" y="137" font-family="system-ui, sans-serif" font-size="7.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">m⁷G</text>
  <rect x="102" y="120" width="106" height="28" rx="4" fill="#0F766E"/>
  <text x="155" y="138" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#FFFFFF" text-anchor="middle">Exon 1</text>
  <rect x="208" y="120" width="106" height="28" rx="4" fill="#0369A1"/>
  <text x="261" y="138" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#FFFFFF" text-anchor="middle">Exon 2</text>
  <text x="322" y="138" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#134E4A">AAAA⋯AAA</text>
  <text x="210" y="162" font-family="system-ui, sans-serif" font-size="8.6" font-weight="700" fill="#134E4A" text-anchor="middle">Mature mRNA (exported to cytoplasm)</text>

  <!-- Excised lariat intron -->
  <circle cx="520" cy="134" r="20" fill="none" stroke="#64748B" stroke-width="2.5"/>
  <line x1="540" y1="134" x2="588" y2="134" stroke="#64748B" stroke-width="2.5"/>
  <circle cx="540" cy="134" r="7" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.3"/>
  <text x="540" y="137" font-family="system-ui, sans-serif" font-size="7.5" font-weight="700" fill="#5B21B6" text-anchor="middle">A</text>
  <text x="500" y="124" font-family="system-ui, sans-serif" font-size="7.5" font-weight="700" fill="#C2410C" text-anchor="end">GU</text>
  <text x="592" y="137" font-family="system-ui, sans-serif" font-size="7.5" font-weight="700" fill="#C2410C">AG</text>
  <text x="546" y="166" font-family="system-ui, sans-serif" font-size="8.4" font-weight="700" fill="#475569" text-anchor="middle">Excised Lariat Intron</text>

  <!-- Divider -->
  <line x1="18" y1="178" x2="662" y2="178" stroke="#CBD5E1" stroke-width="1.1"/>
  <text x="18" y="196" font-family="system-ui, sans-serif" font-size="10.2" font-weight="700" fill="#134E4A">Alternative Splicing (One Gene → Multiple Protein Isoforms)</text>

  <!-- Isoform A -->
  <text x="26" y="218" font-family="system-ui, sans-serif" font-size="8.8" font-weight="700" fill="#334155">Isoform A:</text>
  <rect x="86" y="206" width="52" height="19" rx="3" fill="#0F766E"/><text x="112" y="219" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">E1</text>
  <rect x="139" y="206" width="52" height="19" rx="3" fill="#0369A1"/><text x="165" y="219" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">E2</text>
  <rect x="192" y="206" width="52" height="19" rx="3" fill="#B45309"/><text x="218" y="219" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">E3</text>
  <rect x="245" y="206" width="52" height="19" rx="3" fill="#6D28D9"/><text x="271" y="219" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">E4</text>

  <!-- Isoform B (E3 skipped) -->
  <text x="348" y="218" font-family="system-ui, sans-serif" font-size="8.8" font-weight="700" fill="#334155">Isoform B (E3 skipped):</text>
  <rect x="466" y="206" width="52" height="19" rx="3" fill="#0F766E"/><text x="492" y="219" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">E1</text>
  <rect x="519" y="206" width="52" height="19" rx="3" fill="#0369A1"/><text x="545" y="219" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">E2</text>
  <rect x="572" y="206" width="52" height="19" rx="3" fill="#6D28D9"/><text x="598" y="219" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#FFF" text-anchor="middle">E4</text>
  <text x="340" y="238" font-family="system-ui, sans-serif" font-size="8.2" fill="#475569" text-anchor="middle">Note: Group I/II introns self-splice (ribozymes); pre-mRNA splicing requires spliceosome (no net ATP in catalysis, ATP for rearrangement).</text>
</svg>'''


def make_translation_ribosome() -> str:
    return '''<svg viewBox="0 0 680 252" width="100%" role="img" aria-label="Translating 70S or 80S ribosome showing E, P, and A sites, fMet nascent peptide, EF-Tu and EF-G factors, peptidyl transferase ribozyme, and release factors">
  <defs>
    <marker id="arrR" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 7 4 L 0 7 z" fill="#0F766E"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="672" height="244" rx="8" fill="#F8FAFC" stroke="#0F766E" stroke-width="1.2"/>
  <text x="18" y="24" font-family="system-ui, sans-serif" font-size="11.5" font-weight="700" fill="#134E4A">Translating Ribosome: 70S (30S+50S) / 80S (40S+60S) — E · P · A Sites</text>

  <!-- Large subunit -->
  <ellipse cx="268" cy="112" rx="164" ry="64" fill="#CCFBF1" fill-opacity="0.72" stroke="#0F766E" stroke-width="2"/>
  <text x="128" y="72" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#134E4A">50S / 60S</text>
  <!-- Small subunit -->
  <ellipse cx="268" cy="196" rx="152" ry="28" fill="#E0F2FE" fill-opacity="0.88" stroke="#0369A1" stroke-width="1.8"/>
  <text x="132" y="200" font-family="system-ui, sans-serif" font-size="9.2" font-weight="700" fill="#0C4A6E">30S / 40S</text>

  <!-- mRNA strand -->
  <line x1="22" y1="184" x2="442" y2="184" stroke="#1E293B" stroke-width="3"/>
  <text x="14" y="187" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#1E293B">5′</text>
  <text x="447" y="187" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#1E293B">3′</text>

  <!-- E, P, A site cavities -->
  <rect x="172" y="88" width="52" height="90" rx="8" fill="#FFFFFF" stroke="#64748B" stroke-width="1.3" stroke-dasharray="3,2"/>
  <rect x="242" y="88" width="52" height="90" rx="8" fill="#FFFFFF" stroke="#0F766E" stroke-width="1.6"/>
  <rect x="312" y="88" width="52" height="90" rx="8" fill="#FFFFFF" stroke="#B45309" stroke-width="1.6"/>
  <text x="198" y="103" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#475569" text-anchor="middle">E</text>
  <text x="268" y="103" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0F766E" text-anchor="middle">P</text>
  <text x="338" y="103" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#B45309" text-anchor="middle">A</text>

  <!-- E site: exiting uncharged tRNA -->
  <rect x="184" y="120" width="28" height="44" rx="5" fill="#E2E8F0" stroke="#64748B" stroke-width="1.2"/>
  <text x="198" y="146" font-family="system-ui, sans-serif" font-size="8" fill="#334155" text-anchor="middle">tRNA</text>
  <path d="M 184 128 L 154 114" fill="none" stroke="#64748B" stroke-width="1.5" marker-end="url(#arrR)"/>
  <text x="198" y="198" font-family="system-ui, sans-serif" font-size="8" fill="#334155" text-anchor="middle">Exit</text>

  <!-- P site: peptidyl-tRNA + growing chain -->
  <rect x="254" y="120" width="28" height="44" rx="5" fill="#0F766E"/>
  <text x="268" y="146" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">tRNA</text>
  <circle cx="268" cy="113" r="6" fill="#C2410C"/>
  <circle cx="268" cy="80" r="6" fill="#0369A1"/>
  <circle cx="268" cy="65" r="6" fill="#6D28D9"/>
  <line x1="268" y1="107" x2="268" y2="86" stroke="#1E293B" stroke-width="1.5"/>
  <line x1="268" y1="74" x2="268" y2="71" stroke="#1E293B" stroke-width="1.5"/>
  <rect x="218" y="34" width="100" height="16" rx="4" fill="#FFFFFF" stroke="#6D28D9" stroke-width="0.9"/>
  <text x="268" y="45" font-family="system-ui, sans-serif" font-size="8.2" font-weight="700" fill="#5B21B6" text-anchor="middle">fMet / Met–aa₁–aa₂</text>
  <text x="268" y="175" font-family="system-ui, sans-serif" font-size="7.8" font-weight="700" fill="#0F766E" text-anchor="middle">AUG</text>

  <!-- A site: incoming aminoacyl-tRNA -->
  <rect x="324" y="120" width="28" height="44" rx="5" fill="#B45309"/>
  <text x="338" y="146" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">tRNA</text>
  <circle cx="338" cy="113" r="6" fill="#15803D"/>
  <text x="338" y="175" font-family="system-ui, sans-serif" font-size="7.8" font-weight="700" fill="#92400E" text-anchor="middle">codon</text>

  <!-- Peptidyl transferase label -->
  <text x="303" y="116" font-family="system-ui, sans-serif" font-size="7.2" font-weight="700" fill="#BE123C" text-anchor="middle">bond</text>
  <rect x="358" y="54" width="96" height="26" rx="4" fill="#FFFFFF" fill-opacity="0.95" stroke="#BE123C" stroke-width="0.9"/>
  <text x="406" y="65" font-family="system-ui, sans-serif" font-size="7.8" font-weight="700" fill="#BE123C" text-anchor="middle">23S / 28S rRNA</text>
  <text x="406" y="75" font-family="system-ui, sans-serif" font-size="7.2" fill="#BE123C" text-anchor="middle">(Peptidyl transferase)</text>

  <!-- Translocation arrow -->
  <line x1="210" y1="229" x2="328" y2="229" stroke="#0F766E" stroke-width="2" marker-end="url(#arrR)"/>
  <text x="269" y="241" font-family="system-ui, sans-serif" font-size="8.2" font-weight="700" fill="#0F766E" text-anchor="middle">Ribosome moves 5′ → 3′ (EF-G·GTP / eEF2)</text>

  <!-- Right-side Factor & Termination Panel -->
  <rect x="466" y="42" width="198" height="196" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.1"/>
  <text x="480" y="61" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#134E4A">Key Factors &amp; Inhibitors</text>
  <text x="480" y="79" font-family="system-ui, sans-serif" font-size="8.2" font-weight="700" fill="#0F766E">Initiation (GTP):</text>
  <text x="480" y="91" font-family="system-ui, sans-serif" font-size="7.8" fill="#334155">Prok: IF1, IF2, IF3 + Shine-Dalgarno</text>
  <text x="480" y="102" font-family="system-ui, sans-serif" font-size="7.8" fill="#334155">Euk: eIF4E (cap), eIF2, Kozak scan</text>

  <text x="480" y="120" font-family="system-ui, sans-serif" font-size="8.2" font-weight="700" fill="#B45309">Elongation (2 GTP/aa):</text>
  <text x="480" y="132" font-family="system-ui, sans-serif" font-size="7.8" fill="#334155">• EF-Tu / eEF1A delivers aa-tRNA</text>
  <text x="480" y="143" font-family="system-ui, sans-serif" font-size="7.8" fill="#334155">• EF-G / eEF2 drives translocation</text>

  <text x="480" y="161" font-family="system-ui, sans-serif" font-size="8.2" font-weight="700" fill="#6D28D9">Termination (UAA/UAG/UGA):</text>
  <text x="480" y="173" font-family="system-ui, sans-serif" font-size="7.8" fill="#334155">• RF1 (UAA/UAG), RF2 (UAA/UGA)</text>
  <text x="480" y="184" font-family="system-ui, sans-serif" font-size="7.8" fill="#334155">• RF3 (GTP); Euk: eRF1 + eRF3</text>

  <text x="480" y="202" font-family="system-ui, sans-serif" font-size="8.2" font-weight="700" fill="#BE123C">Antibiotic Sites:</text>
  <text x="480" y="214" font-family="system-ui, sans-serif" font-size="7.8" fill="#334155">30S: Streptomycin · Tetracycline</text>
  <text x="480" y="225" font-family="system-ui, sans-serif" font-size="7.8" fill="#334155">50S: Chloramphenicol · Erythromycin</text>
</svg>'''


def make_lac_trp_operon() -> str:
    return '''<svg viewBox="0 0 680 264" width="100%" role="img" aria-label="Lac operon positive and negative control by cAMP-CRP and LacI vs Trp operon repression and leader attenuation">
  <rect x="4" y="4" width="672" height="256" rx="8" fill="#F8FAFC" stroke="#0F766E" stroke-width="1.2"/>
  <text x="18" y="23" font-family="system-ui, sans-serif" font-size="11.2" font-weight="700" fill="#134E4A">A. lac Operon (Inducible · Dual −ve / +ve Control) — State: Low Glucose, +Lactose (ON)</text>

  <!-- lac DNA backbone -->
  <line x1="26" y1="68" x2="652" y2="68" stroke="#334155" stroke-width="2.5"/>
  <rect x="34" y="55" width="44" height="25" rx="3" fill="#E2E8F0" stroke="#64748B" stroke-width="1.2"/>
  <text x="56" y="71" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#334155" text-anchor="middle">lacI</text>
  <!-- CAP site -->
  <rect x="116" y="55" width="60" height="25" rx="3" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.5"/>
  <text x="146" y="71" font-family="system-ui, sans-serif" font-size="8.5" font-weight="700" fill="#5B21B6" text-anchor="middle">CAP site</text>
  <!-- cAMP-CRP bound -->
  <rect x="110" y="34" width="72" height="19" rx="9" fill="#6D28D9"/>
  <text x="146" y="47" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#FFFFFF" text-anchor="middle">cAMP–CRP (+)</text>
  <!-- Promoter -->
  <rect x="180" y="55" width="48" height="25" rx="3" fill="#FEF3C7" stroke="#B45309" stroke-width="1.4"/>
  <text x="204" y="71" font-family="system-ui, sans-serif" font-size="8.8" font-weight="700" fill="#92400E" text-anchor="middle">P</text>
  <!-- Operator -->
  <rect x="232" y="55" width="48" height="25" rx="3" fill="#FCE7F3" stroke="#BE185D" stroke-width="1.4"/>
  <text x="256" y="71" font-family="system-ui, sans-serif" font-size="8.8" font-weight="700" fill="#9D174D" text-anchor="middle">O</text>
  <!-- Structural genes -->
  <rect x="292" y="55" width="110" height="25" rx="4" fill="#0F766E"/>
  <text x="347" y="71" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">lacZ (β-gal)</text>
  <rect x="406" y="55" width="110" height="25" rx="4" fill="#0369A1"/>
  <text x="461" y="71" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">lacY (permease)</text>
  <rect x="520" y="55" width="118" height="25" rx="4" fill="#0D9488"/>
  <text x="579" y="71" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">lacA (transacetylase)</text>

  <!-- Inactivated repressor note -->
  <text x="310" y="100" font-family="system-ui, sans-serif" font-size="8.5" fill="#9D174D" text-anchor="middle">Allolactose / IPTG binds LacI tetramer → cannot bind O → RNA Pol transcribes</text>
  <text x="340" y="114" font-family="system-ui, sans-serif" font-size="8.1" fill="#475569" text-anchor="middle">High Glucose → ↓cAMP → no CRP binding → catabolite repression (low transcription even if +lactose)</text>

  <!-- Divider -->
  <line x1="18" y1="126" x2="662" y2="126" stroke="#CBD5E1" stroke-width="1.1"/>

  <!-- trp Operon -->
  <text x="18" y="145" font-family="system-ui, sans-serif" font-size="11.2" font-weight="700" fill="#134E4A">B. trp Operon (Repressible + Leader Attenuation via trpL Regions 1–2–3–4)</text>

  <line x1="26" y1="172" x2="652" y2="172" stroke="#334155" stroke-width="2.5"/>
  <rect x="34" y="160" width="60" height="23" rx="3" fill="#FEF3C7" stroke="#B45309" stroke-width="1.3"/>
  <text x="64" y="175" font-family="system-ui, sans-serif" font-size="8.4" font-weight="700" fill="#92400E" text-anchor="middle">P / O</text>
  <rect x="98" y="160" width="108" height="23" rx="3" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.5"/>
  <text x="152" y="175" font-family="system-ui, sans-serif" font-size="8.4" font-weight="700" fill="#5B21B6" text-anchor="middle">trpL (1 · 2 · 3 · 4)</text>
  <rect x="212" y="160" width="82" height="23" rx="3" fill="#0F766E"/><text x="253" y="175" font-family="system-ui, sans-serif" font-size="8.8" font-weight="700" fill="#FFF" text-anchor="middle">trpE</text>
  <rect x="298" y="160" width="82" height="23" rx="3" fill="#0369A1"/><text x="339" y="175" font-family="system-ui, sans-serif" font-size="8.8" font-weight="700" fill="#FFF" text-anchor="middle">trpD</text>
  <rect x="384" y="160" width="82" height="23" rx="3" fill="#0D9488"/><text x="425" y="175" font-family="system-ui, sans-serif" font-size="8.8" font-weight="700" fill="#FFF" text-anchor="middle">trpC</text>
  <rect x="470" y="160" width="82" height="23" rx="3" fill="#0F766E"/><text x="511" y="175" font-family="system-ui, sans-serif" font-size="8.8" font-weight="700" fill="#FFF" text-anchor="middle">trpB</text>
  <rect x="556" y="160" width="82" height="23" rx="3" fill="#0369A1"/><text x="597" y="175" font-family="system-ui, sans-serif" font-size="8.8" font-weight="700" fill="#FFF" text-anchor="middle">trpA</text>

  <!-- Two attenuation cards -->
  <rect x="28" y="196" width="302" height="54" rx="6" fill="#ECFDF5" stroke="#059669" stroke-width="1.3"/>
  <text x="179" y="213" font-family="system-ui, sans-serif" font-size="9.2" font-weight="700" fill="#065F46" text-anchor="middle">LOW Tryptophan → Antitermination (ON)</text>
  <text x="179" y="227" font-family="system-ui, sans-serif" font-size="8.1" fill="#064E3B" text-anchor="middle">Ribosome stalls at Trp–Trp codons in region 1</text>
  <text x="179" y="240" font-family="system-ui, sans-serif" font-size="8.1" font-weight="700" fill="#059669" text-anchor="middle">→ 2–3 stem-loop forms → Pol transcribes trpE–A</text>

  <rect x="350" y="196" width="302" height="54" rx="6" fill="#FEF2F2" stroke="#DC2626" stroke-width="1.3"/>
  <text x="501" y="213" font-family="system-ui, sans-serif" font-size="9.2" font-weight="700" fill="#991B1B" text-anchor="middle">HIGH Tryptophan → Attenuation (OFF)</text>
  <text x="501" y="227" font-family="system-ui, sans-serif" font-size="8.1" fill="#7F1D1D" text-anchor="middle">Ribosome moves past region 1–2 quickly</text>
  <text x="501" y="240" font-family="system-ui, sans-serif" font-size="8.1" font-weight="700" fill="#DC2626" text-anchor="middle">→ 3–4 rho-indep. terminator + poly-U → stops</text>
</svg>'''


def make_rnai_crispr() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('PRI', 'pri-miRNA\n(Pol II hairpin)')
    f.node('PRE', 'pre-miRNA / dsRNA\nDrosha + DGCR8')
    f.node('DIC', 'Dicer (RNase III)\n21–23 nt duplex')
    f.node('RISC', 'RISC (AGO2)\nmiRNA: repress/degrade\nsiRNA: exact cleavage', highlight=True)
    f.node('SGRNA', 'sgRNA + Cas9\ncrRNA + tracrRNA')
    f.node('PAM', 'Target DNA\n5′-NGG-3′ PAM\nHNH & RuvC cut', highlight=True)
    f.node('EDIT', 'DSB Outcome\nNHEJ → knockout\nHDR → knock-in')
    f.edge('PRI', 'PRE', 'nucleus')
    f.edge('PRE', 'DIC', 'Exportin-5')
    f.edge('DIC', 'RISC', 'guide strand')
    f.edge('SGRNA', 'PAM', '20 nt match')
    f.edge('PAM', 'EDIT', 'repair')
    return f.to_svg(aria_label='RNAi pathway from Drosha to Dicer and RISC alongside CRISPR-Cas9 genome editing')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    replication_fork = make_replication_fork()
    dna_repair = make_dna_repair()
    prok_euk_promoter = make_prok_euk_promoter()
    rna_splicing = make_rna_splicing()
    translation_ribosome = make_translation_ribosome()
    lac_trp_operon = make_lac_trp_operon()
    rnai_crispr = make_rnai_crispr()

    out_path = os.path.join(
        os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-molecular-biology.mjs'
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_mol_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(
            f"export const replicationFork = fig({js_str(replication_fork)}, "
            "String.raw`Asymmetric replication fork: leading strand is continuous $5'\\to 3'$; lagging strand forms Okazaki fragments joined by Pol I and DNA ligase.`)\n"
        )
        f.write(
            f"export const dnaRepair = fig({js_str(dna_repair)}, "
            "String.raw`DNA repair overview: single-strand excision (BER, NER, MMR) vs double-strand break repair (error-free HR vs error-prone NHEJ).`)\n"
        )
        f.write(
            f"export const prokEukPromoter = fig({js_str(prok_euk_promoter)}, "
            "String.raw`Prokaryotic $-35/-10$ ($\\sigma^{70}$) promoter vs eukaryotic core promoter (BRE, TATA, Inr, DPE) with Mediator-bridged enhancer looping.`)\n"
        )
        f.write(
            f"export const rnaSplicing = fig({js_str(rna_splicing)}, "
            "String.raw`Pre-mRNA processing: $5'\\text{-m}^7\\text{G}$ cap, two-step spliceosome lariat splicing ($5'$ GU, branch point A, $3'$ AG), $3'$ poly-A tail, and alternative exon skipping.`)\n"
        )
        f.write(
            f"export const translationRibosome = fig({js_str(translation_ribosome)}, "
            "String.raw`Translating ribosome: A (incoming aa-tRNA), P (peptidyl-tRNA), and E (exit) sites, with 23S/28S rRNA peptidyl transferase, EF-Tu/EF-G, and release factors.`)\n"
        )
        f.write(
            f"export const lacTrpOperon = fig({js_str(lac_trp_operon)}, "
            "String.raw`Bacterial operon regulation: <i>lac</i> (cAMP–CRP positive + LacI negative) vs <i>trp</i> (repressor + 2–3 antiterminator / 3–4 terminator attenuation).`)\n"
        )
        f.write(
            f"export const rnaiCrispr = fig({js_str(rnai_crispr)}, "
            "String.raw`Post-transcriptional silencing (Drosha → Dicer → RISC) alongside programmable CRISPR–Cas9 genome editing (sgRNA, PAM, HNH/RuvC).`)\n"
        )
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
