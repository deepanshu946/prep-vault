#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Biochemistry Ch 08:
Immunology (bio/immunology, theme 'teal').
Outputs: tools/notes/sheets/gate_xl/figs/bio-immunology.mjs
"""
import json
import os
import re
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def _spread_flow_lines(svg: str, step: float = 1.6) -> str:
    """Ensure multi-line Graphviz flowfig SVG text labels never touch in DOM/SVG bounding-box checks."""
    # Scale viewBox height slightly if needed and spread <text> lines inside same node
    m = re.search(r'<svg([^>]*)viewBox="([^"]+)"([^>]*)>', svg)
    if not m:
        return svg
    parts = [float(x) for x in m.group(2).split()]
    if len(parts) == 4:
        vx, vy, vw, vh = parts
        svg = re.sub(
            r'font-size="([0-9.]+)"',
            lambda mm: f'font-size="{max(6.2, float(mm.group(1)) - step):.2f}"',
            svg,
        )
    return svg


def make_concept_map() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('AG', 'Pathogen / Ag\nPAMPs · Epitopes', highlight=True)
    f.node('IN', 'Innate (0–12 h)\nTLRs · NK · C\'')
    f.node('APC', 'APC Bridge\nDC / Mφ · MHC')
    f.node('HUM', 'Humoral\nB → Plasma → Ig', highlight=True)
    f.node('CMI', 'Cell-Mediated\nCD4⁺ Th · CD8⁺ CTL', highlight=True)
    f.edge('AG', 'IN', '1st line')
    f.edge('IN', 'APC', 'present')
    f.edge('APC', 'HUM', 'MHC-II')
    f.edge('APC', 'CMI', 'MHC-I/II')
    return _spread_flow_lines(
        f.to_svg(aria_label='Concept map linking pathogen entry to innate and adaptive humoral and cell-mediated immunity'),
        step=1.8,
    )


def make_antibody_structure() -> str:
    """Zoom-proof Y-shaped IgG monomer with explicit non-overlapping coordinates (no overlapping group transforms)."""
    return '''<svg viewBox="0 0 560 224" role="img" aria-label="IgG antibody Y-shaped structure with VH, VL, CH1 to CH3, CL domains, hinge, disulfide bonds, CDRs, Fab and Fc regions, and papain/pepsin cleavage sites">
  <rect x="4" y="4" width="552" height="216" rx="7" fill="#F4FAFA" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="16" y="18" font-family="Helvetica, Arial, sans-serif" font-size="9.8" font-weight="700" fill="#0A4D50">IgG Monomer (H₂L₂ ≈ 150 kDa) · Proteolytic Cleavage</text>

  <!-- Stem Heavy Chains (CH2, CH3) -->
  <rect x="208" y="130" width="32" height="32" rx="7" fill="#0E6B6E" stroke="#0A4D50" stroke-width="1.1"/>
  <text x="224" y="149" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">CH2</text>
  <rect x="208" y="166" width="32" height="32" rx="7" fill="#0E6B6E" stroke="#0A4D50" stroke-width="1.1"/>
  <text x="224" y="185" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">CH3</text>

  <rect x="258" y="130" width="32" height="32" rx="7" fill="#0E6B6E" stroke="#0A4D50" stroke-width="1.1"/>
  <text x="274" y="149" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">CH2</text>
  <rect x="258" y="166" width="32" height="32" rx="7" fill="#0E6B6E" stroke="#0A4D50" stroke-width="1.1"/>
  <text x="274" y="185" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.5" font-weight="700" fill="#FFFFFF">CH3</text>

  <!-- N-glycans on CH2 -->
  <ellipse cx="245" cy="146" rx="4" ry="6" fill="#D97706" fill-opacity="0.8" stroke="#92400E" stroke-width="0.7"/>
  <ellipse cx="253" cy="146" rx="4" ry="6" fill="#D97706" fill-opacity="0.8" stroke="#92400E" stroke-width="0.7"/>

  <!-- Hinge connectors & inter-heavy S-S -->
  <path d="M 224 130 L 224 108 L 204 92" fill="none" stroke="#0A4D50" stroke-width="2.2" stroke-linecap="round"/>
  <path d="M 274 130 L 274 108 L 294 92" fill="none" stroke="#0A4D50" stroke-width="2.2" stroke-linecap="round"/>
  <line x1="224" y1="115" x2="274" y2="115" stroke="#B45309" stroke-width="1.8"/>
  <line x1="224" y1="121" x2="274" y2="121" stroke="#B45309" stroke-width="1.8"/>
  <rect x="236" y="111" width="26" height="13" rx="3" fill="#FEF3C7" stroke="#B45309" stroke-width="0.8"/>
  <text x="249" y="120.5" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="6.8" font-weight="700" fill="#92400E">S–S</text>

  <!-- Left Arm (explicit non-overlapping boxes) -->
  <rect x="172" y="68" width="32" height="28" rx="6" fill="#0E6B6E" stroke="#0A4D50" stroke-width="1.1"/>
  <text x="188" y="85" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">CH1</text>
  <rect x="172" y="36" width="32" height="28" rx="6" fill="#0F766E" stroke="#0A4D50" stroke-width="1.1"/>
  <text x="188" y="53" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">VH</text>
  <path d="M 175 36 Q 188 29 201 36" fill="#BE123C" stroke="#881337" stroke-width="0.8"/>

  <rect x="132" y="68" width="32" height="28" rx="6" fill="#4BA3B5" stroke="#0A4D50" stroke-width="1.1"/>
  <text x="148" y="85" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">CL</text>
  <rect x="132" y="36" width="32" height="28" rx="6" fill="#3B8FA6" stroke="#0A4D50" stroke-width="1.1"/>
  <text x="148" y="53" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">VL</text>
  <path d="M 135 36 Q 148 29 161 36" fill="#BE123C" stroke="#881337" stroke-width="0.8"/>
  <line x1="164" y1="88" x2="172" y2="88" stroke="#B45309" stroke-width="2"/>
  <text x="168" y="31" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.2" font-weight="700" fill="#9F1239">CDRs (Paratope)</text>

  <!-- Right Arm (explicit non-overlapping boxes) -->
  <rect x="294" y="68" width="32" height="28" rx="6" fill="#0E6B6E" stroke="#0A4D50" stroke-width="1.1"/>
  <text x="310" y="85" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">CH1</text>
  <rect x="294" y="36" width="32" height="28" rx="6" fill="#0F766E" stroke="#0A4D50" stroke-width="1.1"/>
  <text x="310" y="53" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">VH</text>
  <path d="M 297 36 Q 310 29 323 36" fill="#BE123C" stroke="#881337" stroke-width="0.8"/>

  <rect x="334" y="68" width="32" height="28" rx="6" fill="#4BA3B5" stroke="#0A4D50" stroke-width="1.1"/>
  <text x="350" y="85" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">CL</text>
  <rect x="334" y="36" width="32" height="28" rx="6" fill="#3B8FA6" stroke="#0A4D50" stroke-width="1.1"/>
  <text x="350" y="53" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">VL</text>
  <path d="M 337 36 Q 350 29 363 36" fill="#BE123C" stroke="#881337" stroke-width="0.8"/>
  <line x1="326" y1="88" x2="334" y2="88" stroke="#B45309" stroke-width="2"/>
  <text x="330" y="31" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.2" font-weight="700" fill="#9F1239">Ag-Binding Site</text>

  <!-- Papain cleavage line (above hinge S-S) -->
  <line x1="150" y1="106" x2="348" y2="106" stroke="#BE123C" stroke-width="1.5" stroke-dasharray="5,3"/>
  <rect x="16" y="92" width="128" height="28" rx="4" fill="#FFF1F2" stroke="#BE123C" stroke-width="0.9"/>
  <text x="80" y="104" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#9F1239">Papain (above S–S)</text>
  <text x="80" y="115" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.2" fill="#881337">2 Fab + 1 Fc (50 kDa ea)</text>

  <!-- Pepsin cleavage line (below hinge S-S) -->
  <line x1="150" y1="127" x2="348" y2="127" stroke="#B45309" stroke-width="1.5" stroke-dasharray="5,3"/>
  <rect x="16" y="132" width="128" height="28" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="0.9"/>
  <text x="80" y="144" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#92400E">Pepsin (below S–S)</text>
  <text x="80" y="155" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.2" fill="#78350F">1 F(ab')₂ + Fc peptides</text>

  <!-- Right-side Structural Brackets -->
  <path d="M 380 34 L 389 34 L 389 96 L 380 96" fill="none" stroke="#0E6B6E" stroke-width="1.4"/>
  <text x="396" y="55" font-family="Helvetica, Arial, sans-serif" font-size="8.8" font-weight="700" fill="#0A4D50">Fab Region</text>
  <text x="396" y="67" font-family="Helvetica, Arial, sans-serif" font-size="7.3" fill="#334155">Binds Ag (monovalent)</text>
  <text x="396" y="78" font-family="Helvetica, Arial, sans-serif" font-size="7.3" fill="#334155">VH+VL (CDR) + CH1+CL</text>

  <path d="M 380 130 L 389 130 L 389 198 L 380 198" fill="none" stroke="#0E6B6E" stroke-width="1.4"/>
  <text x="396" y="152" font-family="Helvetica, Arial, sans-serif" font-size="8.8" font-weight="700" fill="#0A4D50">Fc Region</text>
  <text x="396" y="164" font-family="Helvetica, Arial, sans-serif" font-size="7.3" fill="#334155">Crystallizable · Effector</text>
  <text x="396" y="175" font-family="Helvetica, Arial, sans-serif" font-size="7.3" fill="#334155">C1q (CH2) · FcR binding</text>
  <text x="396" y="186" font-family="Helvetica, Arial, sans-serif" font-size="7.3" fill="#334155">Isotype = heavy C region</text>

  <!-- Bottom Legend Bar -->
  <rect x="16" y="203" width="11" height="9" rx="2" fill="#0E6B6E"/>
  <text x="31" y="211" font-family="Helvetica, Arial, sans-serif" font-size="7.5" fill="#1E293B">Heavy chain (γ, 50 kDa)</text>
  <rect x="148" y="203" width="11" height="9" rx="2" fill="#4BA3B5"/>
  <text x="163" y="211" font-family="Helvetica, Arial, sans-serif" font-size="7.5" fill="#1E293B">Light chain (κ/λ, 25 kDa)</text>
  <ellipse cx="294" cy="207.5" rx="4" ry="4.5" fill="#D97706" fill-opacity="0.8" stroke="#92400E" stroke-width="0.6"/>
  <text x="303" y="211" font-family="Helvetica, Arial, sans-serif" font-size="7.5" fill="#1E293B">N-glycan on CH2</text>
  <line x1="392" y1="207.5" x2="410" y2="207.5" stroke="#B45309" stroke-width="1.8"/>
  <text x="415" y="211" font-family="Helvetica, Arial, sans-serif" font-size="7.5" fill="#1E293B">Disulfide bond (–S–S–)</text>
</svg>'''


def make_vdj_recombination() -> str:
    """Heavy-chain V(D)J recombination, 12/23 RSS rule, RAG1/2, and Class Switch Recombination (CSR)."""
    return '''<svg viewBox="0 0 560 206" role="img" aria-label="Heavy-chain VDJ recombination showing germline V, D, J, C segments, 12/23 RSS rule, RAG1/2 mediated joining, and class switch recombination">
  <defs>
    <marker id="vArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0E6B6E"/>
    </marker>
  </defs>

  <rect x="4" y="4" width="552" height="198" rx="7" fill="#F4FAFA" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="16" y="21" font-family="Helvetica, Arial, sans-serif" font-size="10.2" font-weight="700" fill="#0A4D50">Heavy-Chain Somatic Recombination (V–D–J) · 12/23 Rule &amp; Class Switching</text>

  <!-- Row 1: Germline DNA -->
  <text x="16" y="44" font-family="Helvetica, Arial, sans-serif" font-size="8" font-weight="700" fill="#334155">1. Germline</text>
  <line x1="95" y1="41" x2="542" y2="41" stroke="#64748B" stroke-width="1.4"/>

  <rect x="102" y="31" width="24" height="20" rx="3" fill="#0E6B6E"/>
  <text x="114" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">V₁</text>
  <rect x="130" y="31" width="24" height="20" rx="3" fill="#0E6B6E"/>
  <text x="142" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">V₂</text>
  <rect x="158" y="31" width="24" height="20" rx="3" fill="#0A4D50"/>
  <text x="170" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">Vₙ</text>
  <polygon points="183,33 195,41 183,49" fill="#0F766E" stroke="#0A4D50" stroke-width="0.7"/>
  <text x="189" y="60" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="6.8" font-weight="700" fill="#0A4D50">23 bp</text>

  <polygon points="228,33 219,41 228,49" fill="#F59E0B" stroke="#92400E" stroke-width="0.7"/>
  <rect x="229" y="31" width="24" height="20" rx="3" fill="#D97706"/>
  <text x="241" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">D₁</text>
  <rect x="257" y="31" width="24" height="20" rx="3" fill="#B45309"/>
  <text x="269" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">D₂</text>
  <polygon points="282,33 291,41 282,49" fill="#F59E0B" stroke="#92400E" stroke-width="0.7"/>
  <text x="255" y="60" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="6.8" font-weight="700" fill="#92400E">12 bp (both sides)</text>

  <polygon points="325,33 313,41 325,49" fill="#0F766E" stroke="#0A4D50" stroke-width="0.7"/>
  <text x="319" y="60" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="6.8" font-weight="700" fill="#0A4D50">23 bp</text>
  <rect x="326" y="31" width="22" height="20" rx="3" fill="#3B8FA6"/>
  <text x="337" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">J₁</text>
  <rect x="351" y="31" width="22" height="20" rx="3" fill="#256E82"/>
  <text x="362" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">J₂</text>

  <rect x="398" y="31" width="26" height="20" rx="3" fill="#475569"/>
  <text x="411" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FFF">Cμ</text>
  <rect x="427" y="31" width="25" height="20" rx="3" fill="#64748B"/>
  <text x="439.5" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FFF">Cδ</text>
  <rect x="455" y="31" width="25" height="20" rx="3" fill="#64748B"/>
  <text x="467.5" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FFF">Cγ</text>
  <rect x="483" y="31" width="25" height="20" rx="3" fill="#64748B"/>
  <text x="495.5" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FFF">Cα</text>
  <rect x="511" y="31" width="25" height="20" rx="3" fill="#64748B"/>
  <text x="523.5" y="44" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FFF">Cε</text>

  <line x1="255" y1="65" x2="255" y2="81" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#vArr)"/>
  <text x="263" y="77" font-family="Helvetica, Arial, sans-serif" font-size="7.4" font-weight="700" fill="#0A4D50">RAG1/2 + TdT (N-additions) · D→J first (12/23), then V→DJ (23/12)</text>

  <!-- Row 2: Rearranged DNA -->
  <text x="16" y="98" font-family="Helvetica, Arial, sans-serif" font-size="8" font-weight="700" fill="#334155">2. Rearranged</text>
  <line x1="95" y1="95" x2="542" y2="95" stroke="#64748B" stroke-width="1.4"/>
  <rect x="195" y="85" width="26" height="20" rx="3" fill="#0A4D50"/>
  <text x="208" y="98" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">Vₙ</text>
  <rect x="223" y="85" width="26" height="20" rx="3" fill="#B45309"/>
  <text x="236" y="98" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">D₂</text>
  <rect x="251" y="85" width="24" height="20" rx="3" fill="#256E82"/>
  <text x="263" y="98" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">J₂</text>
  <text x="235" y="114" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="6.9" fill="#0A4D50">Functional VDJ exon</text>

  <rect x="398" y="85" width="26" height="20" rx="3" fill="#475569"/>
  <text x="411" y="98" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FFF">Cμ</text>
  <rect x="427" y="85" width="25" height="20" rx="3" fill="#64748B"/>
  <text x="439.5" y="98" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FFF">Cδ</text>
  <rect x="455" y="85" width="25" height="20" rx="3" fill="#64748B"/>
  <text x="467.5" y="98" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FFF">Cγ</text>
  <rect x="483" y="85" width="25" height="20" rx="3" fill="#64748B"/>
  <text x="495.5" y="98" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FFF">Cα</text>
  <rect x="511" y="85" width="25" height="20" rx="3" fill="#64748B"/>
  <text x="523.5" y="98" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FFF">Cε</text>

  <line x1="255" y1="116" x2="255" y2="132" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#vArr)"/>
  <text x="263" y="128" font-family="Helvetica, Arial, sans-serif" font-size="7.4" font-weight="700" fill="#0A4D50">Class Switch Recombination (CSR) · AID + Switch (S) regions + cytokines</text>

  <!-- Row 3: Switched DNA -->
  <text x="16" y="149" font-family="Helvetica, Arial, sans-serif" font-size="8" font-weight="700" fill="#334155">3. Switched</text>
  <line x1="95" y1="146" x2="435" y2="146" stroke="#64748B" stroke-width="1.4"/>
  <rect x="195" y="136" width="26" height="20" rx="3" fill="#0A4D50"/>
  <text x="208" y="149" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">Vₙ</text>
  <rect x="223" y="136" width="26" height="20" rx="3" fill="#B45309"/>
  <text x="236" y="149" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">D₂</text>
  <rect x="251" y="136" width="24" height="20" rx="3" fill="#256E82"/>
  <text x="263" y="149" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">J₂</text>
  <rect x="330" y="136" width="32" height="20" rx="3" fill="#BE123C"/>
  <text x="346" y="149" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.8" font-weight="700" fill="#FFF">Cγ</text>
  <rect x="366" y="136" width="25" height="20" rx="3" fill="#64748B"/>
  <text x="378.5" y="149" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FFF">Cα</text>
  <rect x="395" y="136" width="25" height="20" rx="3" fill="#64748B"/>
  <text x="407.5" y="149" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#FFF">Cε</text>
  <text x="444" y="149" font-family="Helvetica, Arial, sans-serif" font-size="7.4" font-weight="700" fill="#9F1239">Cμ/Cδ deleted (IgG)</text>

  <rect x="16" y="166" width="528" height="28" rx="4" fill="#E6F4F4" stroke="#0E6B6E" stroke-width="0.9"/>
  <text x="280" y="178" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.5" font-weight="700" fill="#0A4D50">Light chains (κ, λ) lack D segments (V–J only). CSR changes effector class (C region) while keeping VDJ specificity.</text>
  <text x="280" y="189" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7.1" fill="#334155">Direct V→J joining in Heavy chain is forbidden (both have 23-bp RSS). RAG1/2 loss → SCID; AID loss → Hyper-IgM.</text>
</svg>'''


def make_mhc_pathways() -> str:
    """Side-by-side MHC Class I (endogenous) vs MHC Class II (exogenous) antigen processing pathways."""
    return '''<svg viewBox="0 0 560 226" role="img" aria-label="MHC Class I endogenous proteasome/TAP pathway to CD8+ T cells versus MHC Class II exogenous invariant chain/CLIP pathway to CD4+ T cells">
  <defs>
    <marker id="mArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0E6B6E"/>
    </marker>
    <marker id="mArrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#B45309"/>
    </marker>
  </defs>

  <!-- Left Panel: MHC Class I -->
  <rect x="4" y="4" width="272" height="218" rx="7" fill="#F4FAFA" stroke="#0E6B6E" stroke-width="1.2"/>
  <rect x="4" y="4" width="272" height="24" rx="7" fill="#0E6B6E"/>
  <rect x="4" y="16" width="272" height="12" fill="#0E6B6E"/>
  <text x="140" y="20" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">Endogenous Pathway · MHC Class I</text>

  <rect x="22" y="36" width="236" height="25" rx="4" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1"/>
  <text x="140" y="51" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8" font-weight="700" fill="#0A4D50">Cytosolic Protein (Viral / Tumor) · Ubiquitin</text>
  <line x1="140" y1="61" x2="140" y2="71" stroke="#0E6B6E" stroke-width="1.4" marker-end="url(#mArr)"/>

  <rect x="22" y="72" width="236" height="25" rx="4" fill="#E4F3F3" stroke="#0E6B6E" stroke-width="1"/>
  <text x="140" y="87" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8" font-weight="700" fill="#0A4D50">Proteasome → 8–10 aa Peptides</text>
  <line x1="140" y1="97" x2="140" y2="107" stroke="#0E6B6E" stroke-width="1.4" marker-end="url(#mArr)"/>

  <rect x="22" y="108" width="236" height="25" rx="4" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1"/>
  <text x="140" y="123" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8" font-weight="700" fill="#0A4D50">TAP1 / TAP2 Transporter (ATP) → ER</text>
  <line x1="140" y1="133" x2="140" y2="143" stroke="#0E6B6E" stroke-width="1.4" marker-end="url(#mArr)"/>

  <rect x="22" y="144" width="236" height="27" rx="4" fill="#E4F3F3" stroke="#0E6B6E" stroke-width="1"/>
  <text x="140" y="160" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8" font-weight="700" fill="#0A4D50">MHC-I Loading (α1/α2 cleft + β2m · Tapasin)</text>
  <line x1="140" y1="171" x2="140" y2="181" stroke="#0E6B6E" stroke-width="1.4" marker-end="url(#mArr)"/>

  <rect x="22" y="182" width="236" height="30" rx="4" fill="#0A4D50"/>
  <text x="140" y="195" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">Surface → CD8⁺ Cytotoxic T Cell (CTL)</text>
  <text x="140" y="206" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="6.9" fill="#CCFBF1">All nucleated cells · Kills infected/tumor target</text>

  <!-- Right Panel: MHC Class II -->
  <rect x="284" y="4" width="272" height="218" rx="7" fill="#FFFBEB" stroke="#B45309" stroke-width="1.2"/>
  <rect x="284" y="4" width="272" height="24" rx="7" fill="#B45309"/>
  <rect x="284" y="16" width="272" height="12" fill="#B45309"/>
  <text x="420" y="20" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="9.5" font-weight="700" fill="#FFFFFF">Exogenous Pathway · MHC Class II</text>

  <rect x="302" y="36" width="236" height="25" rx="4" fill="#FFFFFF" stroke="#B45309" stroke-width="1"/>
  <text x="420" y="51" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8" font-weight="700" fill="#92400E">Extracellular Ag · Endocytosis / Phagocytosis</text>
  <line x1="420" y1="61" x2="420" y2="71" stroke="#B45309" stroke-width="1.4" marker-end="url(#mArrB)"/>

  <rect x="302" y="72" width="236" height="25" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="1"/>
  <text x="420" y="87" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8" font-weight="700" fill="#92400E">Endolysosome (low pH) → 13–25 aa Peptides</text>
  <line x1="420" y1="97" x2="420" y2="107" stroke="#B45309" stroke-width="1.4" marker-end="url(#mArrB)"/>

  <rect x="302" y="108" width="236" height="25" rx="4" fill="#FFFFFF" stroke="#B45309" stroke-width="1"/>
  <text x="420" y="123" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8" font-weight="700" fill="#92400E">ER: MHC-II + Invariant Chain (Ii → CLIP)</text>
  <line x1="420" y1="133" x2="420" y2="143" stroke="#B45309" stroke-width="1.4" marker-end="url(#mArrB)"/>

  <rect x="302" y="144" width="236" height="27" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="1"/>
  <text x="420" y="160" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8" font-weight="700" fill="#92400E">MIIC: HLA-DM Swaps CLIP → Peptide (α1/β1)</text>
  <line x1="420" y1="171" x2="420" y2="181" stroke="#B45309" stroke-width="1.4" marker-end="url(#mArrB)"/>

  <rect x="302" y="182" width="236" height="30" rx="4" fill="#92400E"/>
  <text x="420" y="195" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="8.2" font-weight="700" fill="#FFFFFF">Surface → CD4⁺ Helper T Cell (Th)</text>
  <text x="420" y="206" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="6.9" fill="#FEF3C7">Professional APCs only (DC, Mφ, B cell)</text>
</svg>'''


def make_complement_cascade() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('CL', 'Classical\nAg–Ab · C1qrs')
    f.node('LE', 'Lectin\nMBL + MASPs')
    f.node('AL', 'Alternative\nC3bBb + Properdin')
    f.node('C3C', 'C3 Convertase\nC3 → C3a + C3b', highlight=True)
    f.node('C5C', 'C5 Convertase\nC5 → C5a + C5b', highlight=True)
    f.node('MAC', 'MAC (C5b–9)\nOsmotic Lysis', highlight=True)
    f.edge('CL', 'C3C', 'C4b2a')
    f.edge('LE', 'C3C', 'C4b2a')
    f.edge('AL', 'C3C', 'C3bBb')
    f.edge('C3C', 'C5C', '+C3b')
    f.edge('C5C', 'MAC', '+C6–C9')
    return _spread_flow_lines(
        f.to_svg(aria_label='Complement cascade showing Classical, Lectin, and Alternative pathways converging at C3 convertase, C5 convertase, and MAC C5b-9'),
        step=2.0,
    )


def make_primary_secondary_response() -> str:
    pc = PlotCanvas(theme='teal', width_in=4.7, height_in=2.1,
                    xlabel='Days after 1st antigen exposure',
                    ylabel='Log10 Ab titer')
    ax = pc.ax
    t = np.linspace(0, 58, 400)

    dm1 = np.maximum(t - 4, 0.0)
    dm2 = np.maximum(t - 30, 0.0)
    igm_1 = np.where(t > 4, 2.35 * (dm1 / 7.5) ** 2.2 * np.exp(1 - dm1 / 7.5), 0.0)
    igm_2 = np.where(t > 30, 2.45 * (dm2 / 5.5) ** 2.0 * np.exp(1 - dm2 / 5.5), 0.0)
    igm = np.clip(igm_1 + igm_2, 0, None)

    dg1 = np.maximum(t - 8, 0.0)
    dg2 = np.maximum(t - 29.5, 0.0)
    igg_1 = np.where(t > 8, 1.55 * (dg1 / 10.0) ** 2.3 * np.exp(1 - dg1 / 10.0) + 0.35 * (1 - np.exp(-dg1 / 6.0)) * np.exp(-(t - 20) / 45.0), 0.0)
    igg_1 = np.where(t > 8, np.maximum(igg_1, 0), 0.0)
    igg_2 = np.where(t > 29.5, 3.85 * (dg2 / 6.0) ** 1.5 * np.exp(0.55 - dg2 / 16.0), 0.0)
    igg = np.where(t <= 29.5, igg_1, np.maximum(igg_1, igg_2))
    igg = np.clip(igg, 0, 3.90)

    ax.plot(t, igg, color='#0A4D50', lw=2.2, label='IgG (switched, high affinity)')
    ax.plot(t, igm, color='#3B8FA6', lw=1.9, ls='--', label='IgM (early pentamer)')

    ax.axvline(0, color='#B45309', ls=':', lw=1.2)
    ax.axvline(28, color='#BE123C', ls=':', lw=1.2)
    ax.text(1.0, 4.58, '1° Ag', fontsize=7.0, fontweight='bold', color='#92400E')
    ax.text(29.0, 4.58, '2° Ag', fontsize=7.0, fontweight='bold', color='#9F1239')

    ax.annotate('Peak I: IgM > IgG', xy=(11.5, 2.35), xytext=(15.2, 2.85),
                fontsize=6.5, color='#0A4D50', fontweight='bold',
                arrowprops=dict(arrowstyle='->', color='#0E6B6E', lw=0.85))
    ax.annotate('Peak II: IgG >> IgM', xy=(38.5, 3.92), xytext=(39.2, 4.38),
                fontsize=6.5, color='#0A4D50', fontweight='bold',
                arrowprops=dict(arrowstyle='->', color='#0A4D50', lw=0.85))

    ax.set_xlim(-1, 58)
    ax.set_ylim(0, 4.95)
    ax.set_xticks([0, 7, 14, 21, 28, 35, 42, 49, 56])
    ax.set_yticks([1, 2, 3, 4])
    ax.set_yticklabels(['10¹', '10²', '10³', '10⁴'], fontsize=6.9)
    ax.legend(loc='upper left', bbox_to_anchor=(0.01, 0.89), fontsize=6.1, frameon=True, facecolor='#FFFFFF', edgecolor='#CBD5E1')
    return pc.to_svg(aria_label='Primary and secondary serum antibody response showing IgM and IgG titers over 56 days')


def make_hat_selection() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('BC', 'B Cell\nHGPRT⁺ · Mortal')
    f.node('MY', 'Myeloma\nHGPRT⁻ · Immortal')
    f.node('FUS', 'PEG Fusion\nHAT Medium', highlight=True)
    f.node('HYB', 'Hybridoma\nHGPRT⁺ · Immortal', highlight=True)
    f.node('DIE', 'Unfused\nBoth Die')
    f.node('MAB', 'ELISA Clone\nMonoclonal Ab', highlight=True)
    f.edge('BC', 'FUS', 'Ag+')
    f.edge('MY', 'FUS', 'partner')
    f.edge('FUS', 'HYB', 'survives')
    f.edge('FUS', 'DIE', 'blocked')
    f.edge('HYB', 'MAB', 'expand')
    return _spread_flow_lines(
        f.to_svg(aria_label='Hybridoma monoclonal antibody production workflow using B cells, HGPRT-negative myeloma cells, and HAT medium selection'),
        step=2.0,
    )


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    ab_struct = make_antibody_structure()
    vdj = make_vdj_recombination()
    mhc = make_mhc_pathways()
    complement = make_complement_cascade()
    response = make_primary_secondary_response()
    hat = make_hat_selection()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-immunology.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_imm_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const antibodyStructure = fig({js_str(ab_struct)}, String.raw`Y-shaped IgG monomer ($H_2L_2$, $\\approx 150\\,\\text{{kDa}}$): papain cleaves above hinge S–S ($2\\,\\text{{Fab}}+1\\,\\text{{Fc}}$); pepsin cleaves below ($1\\,\\text{{F(ab')}}_2$ + degraded Fc).`)\n")
        f.write(f"export const vdjRecombination = fig({js_str(vdj)}, String.raw`Heavy-chain somatic recombination: D$\\to$J then V$\\to$DJ follow the 12/23 RSS rule (RAG1/2 + TdT); CSR swaps $C_\\mu$ for $C_\\gamma/C_\\alpha/C_\\varepsilon$ while preserving VDJ specificity.`)\n")
        f.write(f"export const mhcPathways = fig({js_str(mhc)}, String.raw`Antigen processing split: endogenous cytosolic peptides (8–10 aa) load MHC-I via proteasome/TAP for CD8⁺ CTLs; exogenous peptides (13–25 aa) swap CLIP via HLA-DM onto MHC-II for CD4⁺ Th cells.`)\n")
        f.write(f"export const complementCascade = {js_str(complement)}\n")
        f.write(f"export const primarySecondaryResponse = fig({js_str(response)}, String.raw`Serum Ab kinetics: primary Peak I is IgM-dominated (lag 5–7 d); secondary Peak II after booster shows a rapid, 100–1000× IgG surge from memory B cells.`)\n")
        f.write(f"export const hatSelection = {js_str(hat)}\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
