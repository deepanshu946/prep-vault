#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL0 Chemistry Ch 02:
Chemical Bonding.
Outputs: tools/notes/sheets/gate_xl/figs/chem-bonding.mjs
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
    f.node('I', 'Ionic Bonding\nBorn-Haber · Lattice U\nFajans’ Rules', highlight=True)
    f.node('V', 'VSEPR & Hybrid.\nSteric Number · Shapes\nLone Pair Repulsion', highlight=True)
    f.node('B', 'Bent’s Rule & μ\nBond Angles · % Ionic\nDipole Symmetry')
    f.node('M', 'MO & VB Theory\ns-p Mixing · Bond Order\nCO · NO · Magnetism', highlight=True)
    f.node('H', 'Intermolecular\nH-Bonding · Boiling Pts\nvan der Waals')
    f.edge('I', 'V', 'covalent shift')
    f.edge('V', 'B', 'vector geometry')
    f.edge('B', 'M', 'orbital overlap')
    f.edge('M', 'H', 'bulk properties')
    return f.to_svg(aria_label='Chapter concept map: Ionic Bonding to Intermolecular Forces')


def make_vsepr_geometries() -> str:
    return '''<svg viewBox="0 0 680 235" role="img" aria-label="VSEPR electron-domain geometries and Bent's rule summary">
  <rect x="4" y="4" width="672" height="227" rx="8" fill="#F2FBF6" stroke="#1E7A56" stroke-width="1.2"/>
  <text x="340" y="22" font-size="11.5" font-weight="700" fill="#0F4C35" text-anchor="middle">Key VSEPR Geometries (Steric Number 2 → 6) &amp; Bent’s Rule</text>

  <!-- Row 1: Linear, Trigonal Planar, Tetrahedral -->
  <!-- Linear -->
  <g transform="translate(20, 34)">
    <rect x="0" y="0" width="150" height="86" rx="6" fill="#FFFFFF" stroke="#B7DEC9" stroke-width="1"/>
    <text x="75" y="15" font-size="9.5" font-weight="700" fill="#0F4C35" text-anchor="middle">SN=2 · Linear (sp)</text>
    <line x1="36" y1="48" x2="114" y2="48" stroke="#1E7A56" stroke-width="2.2"/>
    <circle cx="75" cy="48" r="7" fill="#1E7A56"/>
    <circle cx="36" cy="48" r="5.5" fill="#4BA37E"/>
    <circle cx="114" cy="48" r="5.5" fill="#4BA37E"/>
    <text x="75" y="34" font-size="8.2" fill="#9A3F20" font-weight="700" text-anchor="middle">180°</text>
    <text x="75" y="74" font-size="8" fill="#334155" text-anchor="middle">BeCl₂, CO₂, I₃⁻ (2+3LP)</text>
  </g>

  <!-- Trigonal Planar -->
  <g transform="translate(182, 34)">
    <rect x="0" y="0" width="150" height="86" rx="6" fill="#FFFFFF" stroke="#B7DEC9" stroke-width="1"/>
    <text x="75" y="15" font-size="9.5" font-weight="700" fill="#0F4C35" text-anchor="middle">SN=3 · Trig. Planar (sp²)</text>
    <line x1="75" y1="48" x2="75" y2="26" stroke="#1E7A56" stroke-width="2"/>
    <line x1="75" y1="48" x2="54" y2="60" stroke="#1E7A56" stroke-width="2"/>
    <line x1="75" y1="48" x2="96" y2="60" stroke="#1E7A56" stroke-width="2"/>
    <circle cx="75" cy="48" r="7" fill="#1E7A56"/>
    <circle cx="75" cy="26" r="5" fill="#4BA37E"/>
    <circle cx="54" cy="60" r="5" fill="#4BA37E"/>
    <circle cx="96" cy="60" r="5" fill="#4BA37E"/>
    <text x="98" y="38" font-size="8.2" fill="#9A3F20" font-weight="700">120°</text>
    <text x="75" y="74" font-size="8" fill="#334155" text-anchor="middle">BF₃, SO₃, CO₃²⁻, NO₃⁻</text>
  </g>

  <!-- Tetrahedral -->
  <g transform="translate(344, 34)">
    <rect x="0" y="0" width="150" height="86" rx="6" fill="#FFFFFF" stroke="#B7DEC9" stroke-width="1"/>
    <text x="75" y="15" font-size="9.5" font-weight="700" fill="#0F4C35" text-anchor="middle">SN=4 · Tetrahedral (sp³)</text>
    <line x1="75" y1="46" x2="75" y2="25" stroke="#1E7A56" stroke-width="2"/>
    <line x1="75" y1="46" x2="52" y2="57" stroke="#1E7A56" stroke-width="2"/>
    <polygon points="75,46 98,54 94,61" fill="#1E7A56"/>
    <line x1="75" y1="46" x2="88" y2="38" stroke="#1E7A56" stroke-width="1.5" stroke-dasharray="2.5,2"/>
    <circle cx="75" cy="46" r="7" fill="#1E7A56"/>
    <circle cx="75" cy="25" r="4.8" fill="#4BA37E"/>
    <circle cx="52" cy="57" r="4.8" fill="#4BA37E"/>
    <circle cx="97" cy="57" r="4.8" fill="#4BA37E"/>
    <circle cx="89" cy="38" r="4.2" fill="#77BFA1"/>
    <text x="49" y="36" font-size="8.2" fill="#9A3F20" font-weight="700" text-anchor="middle">109.5°</text>
    <text x="75" y="74" font-size="8" fill="#334155" text-anchor="middle">CH₄, NH₃ (107°), H₂O (104.5°)</text>
  </g>

  <!-- TBP -->
  <g transform="translate(506, 34)">
    <rect x="0" y="0" width="154" height="86" rx="6" fill="#FFFFFF" stroke="#B7DEC9" stroke-width="1"/>
    <text x="77" y="15" font-size="9.5" font-weight="700" fill="#0F4C35" text-anchor="middle">SN=5 · TBP (sp³d)</text>
    <line x1="77" y1="46" x2="77" y2="23" stroke="#9A3F20" stroke-width="2"/>
    <line x1="77" y1="46" x2="77" y2="66" stroke="#9A3F20" stroke-width="2"/>
    <line x1="77" y1="46" x2="50" y2="46" stroke="#1E7A56" stroke-width="2"/>
    <line x1="77" y1="46" x2="104" y2="51" stroke="#1E7A56" stroke-width="2"/>
    <line x1="77" y1="46" x2="96" y2="39" stroke="#1E7A56" stroke-width="1.5" stroke-dasharray="2.5,2"/>
    <circle cx="77" cy="46" r="6.5" fill="#1E7A56"/>
    <circle cx="77" cy="23" r="4.5" fill="#9A3F20"/>
    <circle cx="77" cy="66" r="4.5" fill="#9A3F20"/>
    <circle cx="50" cy="46" r="4.5" fill="#4BA37E"/>
    <circle cx="104" cy="51" r="4.5" fill="#4BA37E"/>
    <circle cx="96" cy="39" r="4" fill="#77BFA1"/>
    <text x="30" y="34" font-size="7.6" fill="#9A3F20" font-weight="700">ax (90°)</text>
    <text x="115" y="34" font-size="7.6" fill="#0F4C35" font-weight="700">eq (120°)</text>
    <text x="77" y="79" font-size="7.7" fill="#334155" text-anchor="middle">LP &amp; large groups → equatorial</text>
  </g>

  <!-- Row 2: Octahedral, Square Planar, Bent's Rule -->
  <!-- Octahedral -->
  <g transform="translate(20, 130)">
    <rect x="0" y="0" width="150" height="88" rx="6" fill="#FFFFFF" stroke="#B7DEC9" stroke-width="1"/>
    <text x="75" y="15" font-size="9.5" font-weight="700" fill="#0F4C35" text-anchor="middle">SN=6 · Octahedral (sp³d²)</text>
    <line x1="75" y1="47" x2="75" y2="25" stroke="#1E7A56" stroke-width="2"/>
    <line x1="75" y1="47" x2="75" y2="67" stroke="#1E7A56" stroke-width="2"/>
    <line x1="75" y1="47" x2="48" y2="51" stroke="#1E7A56" stroke-width="2"/>
    <line x1="75" y1="47" x2="102" y2="43" stroke="#1E7A56" stroke-width="2"/>
    <line x1="75" y1="47" x2="60" y2="39" stroke="#1E7A56" stroke-width="1.5" stroke-dasharray="2.5,2"/>
    <line x1="75" y1="47" x2="90" y2="56" stroke="#1E7A56" stroke-width="1.5" stroke-dasharray="2.5,2"/>
    <circle cx="75" cy="47" r="6.5" fill="#1E7A56"/>
    <circle cx="75" cy="25" r="4.3" fill="#4BA37E"/>
    <circle cx="75" cy="67" r="4.3" fill="#4BA37E"/>
    <circle cx="48" cy="51" r="4.3" fill="#4BA37E"/>
    <circle cx="102" cy="43" r="4.3" fill="#4BA37E"/>
    <circle cx="60" cy="39" r="3.9" fill="#77BFA1"/>
    <circle cx="90" cy="56" r="3.9" fill="#77BFA1"/>
    <text x="115" y="32" font-size="8.2" fill="#9A3F20" font-weight="700">90°</text>
    <text x="75" y="80" font-size="8" fill="#334155" text-anchor="middle">SF₆, [Fe(CN)₆]³⁻</text>
  </g>

  <!-- Square Planar -->
  <g transform="translate(182, 130)">
    <rect x="0" y="0" width="150" height="88" rx="6" fill="#FFFFFF" stroke="#B7DEC9" stroke-width="1"/>
    <text x="75" y="15" font-size="9.5" font-weight="700" fill="#0F4C35" text-anchor="middle">SN=6 (4+2LP) · Sq. Planar</text>
    <polygon points="48,54 64,38 102,38 86,54" fill="#1E7A56" fill-opacity="0.10" stroke="#B7DEC9" stroke-width="1"/>
    <line x1="75" y1="46" x2="48" y2="54" stroke="#1E7A56" stroke-width="2"/>
    <line x1="75" y1="46" x2="102" y2="38" stroke="#1E7A56" stroke-width="2"/>
    <line x1="75" y1="46" x2="64" y2="38" stroke="#1E7A56" stroke-width="1.6" stroke-dasharray="2.5,2"/>
    <line x1="75" y1="46" x2="86" y2="54" stroke="#1E7A56" stroke-width="1.6" stroke-dasharray="2.5,2"/>
    <circle cx="75" cy="46" r="6.5" fill="#1E7A56"/>
    <circle cx="48" cy="54" r="4.3" fill="#4BA37E"/>
    <circle cx="102" cy="38" r="4.3" fill="#4BA37E"/>
    <circle cx="64" cy="38" r="3.9" fill="#77BFA1"/>
    <circle cx="86" cy="54" r="3.9" fill="#77BFA1"/>
    <text x="75" y="29" font-size="7.6" fill="#9A3F20" font-weight="700" text-anchor="middle">LP trans (180°)</text>
    <text x="75" y="69" font-size="7.6" fill="#9A3F20" font-weight="700" text-anchor="middle">90° in-plane</text>
    <text x="75" y="81" font-size="8" fill="#334155" text-anchor="middle">XeF₄, ICl₄⁻ (μ = 0)</text>
  </g>

  <!-- Bent's Rule Callout Box -->
  <g transform="translate(344, 130)">
    <rect x="0" y="0" width="316" height="88" rx="6" fill="#E6F5EE" stroke="#1E7A56" stroke-width="1.2"/>
    <text x="158" y="16" font-size="9.5" font-weight="700" fill="#0F4C35" text-anchor="middle">Bent’s Rule &amp; Repulsion Hierarchy</text>
    <text x="14" y="33" font-size="8.4" fill="#1F2937">• <tspan font-weight="700">More s-character</tspan> goes to orbitals pointing toward</text>
    <text x="22" y="45" font-size="8.4" fill="#1F2937"><tspan font-weight="700" fill="#0F4C35">electropositive groups &amp; lone pairs</tspan> (bigger bond angle).</text>
    <text x="14" y="60" font-size="8.4" fill="#1F2937">• <tspan font-weight="700">More p-character</tspan> (longer bond) goes to <tspan font-weight="700" fill="#9A3F20">electronegative F/Cl</tspan></text>
    <text x="22" y="72" font-size="8.4" fill="#1F2937">→ PCl₃F₂ puts both F at axial (sp³d: d<tspan font-size="6.8" dy="1.5">z²</tspan><tspan dy="-1.5">+p</tspan><tspan font-size="6.8" dy="1.5">z</tspan><tspan dy="-1.5">, 0% s).</tspan></text>
    <text x="158" y="83" font-size="7.9" font-weight="700" fill="#9A3F20" text-anchor="middle">Repulsion:  LP–LP  &gt;  LP–BP  &gt;  BP–BP</text>
  </g>
</svg>'''


def make_mo_diagram() -> str:
    return '''<svg viewBox="0 0 680 250" role="img" aria-label="MO energy level diagram comparing s-p mixing in N2 with no mixing in O2">
  <rect x="4" y="4" width="672" height="242" rx="8" fill="#F2FBF6" stroke="#1E7A56" stroke-width="1.2"/>
  <text x="340" y="21" font-size="11.2" font-weight="700" fill="#0F4C35" text-anchor="middle">2p MO Ordering: s–p Mixing (B₂, C₂, N₂) vs. No Mixing (O₂, F₂, Ne₂)</text>

  <!-- Energy axis -->
  <line x1="28" y1="224" x2="28" y2="38" stroke="#0F4C35" stroke-width="1.4"/>
  <polygon points="28,33 24,42 32,42" fill="#0F4C35"/>
  <text x="18" y="130" font-size="9" font-weight="700" fill="#0F4C35" text-anchor="middle" transform="rotate(-90 18 130)">Energy →</text>

  <!-- Divider -->
  <line x1="340" y1="32" x2="340" y2="236" stroke="#B7DEC9" stroke-width="1.4" stroke-dasharray="4,3"/>

  <!-- LEFT: N2 (s-p mixing, ≤ 14 e-) -->
  <text x="185" y="38" font-size="10" font-weight="700" fill="#0F4C35" text-anchor="middle">B₂, C₂, N₂  (≤ 14 e⁻, s–p mixing ON)</text>
  <text x="185" y="51" font-size="8.2" fill="#9A3F20" font-weight="700" text-anchor="middle">π2p  &lt;  σ2p   (N₂: BO = 3, diamagnetic)</text>

  <!-- σ*2p -->
  <line x1="148" y1="68" x2="222" y2="68" stroke="#9A3F20" stroke-width="2"/>
  <text x="230" y="71" font-size="8.4" fill="#9A3F20" font-weight="700">σ*2p</text>

  <!-- π*2p (LUMO for N2) -->
  <line x1="130" y1="98" x2="178" y2="98" stroke="#9A3F20" stroke-width="2"/>
  <line x1="192" y1="98" x2="240" y2="98" stroke="#9A3F20" stroke-width="2"/>
  <text x="247" y="101" font-size="8.4" fill="#9A3F20" font-weight="700">π*2p (LUMO)</text>

  <!-- σ2p (HOMO for N2) -->
  <line x1="148" y1="132" x2="222" y2="132" stroke="#1E7A56" stroke-width="2.2"/>
  <text x="185" y="129" font-size="11" fill="#0F4C35" text-anchor="middle" font-weight="700">↑↓</text>
  <text x="230" y="135" font-size="8.4" fill="#0F4C35" font-weight="700">σ2p (HOMO)</text>

  <!-- π2p -->
  <line x1="130" y1="164" x2="178" y2="164" stroke="#1E7A56" stroke-width="2.2"/>
  <line x1="192" y1="164" x2="240" y2="164" stroke="#1E7A56" stroke-width="2.2"/>
  <text x="154" y="161" font-size="11" fill="#0F4C35" text-anchor="middle" font-weight="700">↑↓</text>
  <text x="216" y="161" font-size="11" fill="#0F4C35" text-anchor="middle" font-weight="700">↑↓</text>
  <text x="247" y="167" font-size="8.4" fill="#0F4C35" font-weight="700">π2p</text>

  <!-- σ*2s and σ2s summary -->
  <line x1="148" y1="192" x2="222" y2="192" stroke="#64748B" stroke-width="1.6"/>
  <text x="185" y="189" font-size="9.5" fill="#475569" text-anchor="middle" font-weight="700">↑↓</text>
  <text x="230" y="195" font-size="7.8" fill="#475569">σ*2s</text>

  <line x1="148" y1="216" x2="222" y2="216" stroke="#64748B" stroke-width="1.6"/>
  <text x="185" y="213" font-size="9.5" fill="#475569" text-anchor="middle" font-weight="700">↑↓</text>
  <text x="230" y="219" font-size="7.8" fill="#475569">σ2s</text>

  <text x="80" y="148" font-size="7.8" fill="#334155" text-anchor="middle">Small 2s–2p gap</text>
  <text x="80" y="159" font-size="7.8" fill="#334155" text-anchor="middle">pushes σ2p UP</text>
  <text x="80" y="170" font-size="7.8" fill="#334155" text-anchor="middle">above π2p</text>
  <text x="185" y="236" font-size="8.1" fill="#0F4C35" font-weight="700" text-anchor="middle">Example shown: N₂ (14 e⁻, N<tspan font-size="6.4" dy="1.5">b</tspan><tspan dy="-1.5">=10, N</tspan><tspan font-size="6.4" dy="1.5">a</tspan><tspan dy="-1.5">=4)</tspan></text>

  <!-- RIGHT: O2 (no s-p mixing, > 14 e-) -->
  <text x="505" y="38" font-size="10" font-weight="700" fill="#0F4C35" text-anchor="middle">O₂, F₂, Ne₂  (&gt; 14 e⁻, no s–p mixing)</text>
  <text x="505" y="51" font-size="8.2" fill="#9A3F20" font-weight="700" text-anchor="middle">σ2p  &lt;  π2p   (O₂: BO = 2, paramagnetic)</text>

  <!-- σ*2p -->
  <line x1="468" y1="68" x2="542" y2="68" stroke="#9A3F20" stroke-width="2"/>
  <text x="550" y="71" font-size="8.4" fill="#9A3F20" font-weight="700">σ*2p (LUMO)</text>

  <!-- π*2p (HOMO for O2, 2 unpaired!) -->
  <line x1="450" y1="98" x2="498" y2="98" stroke="#9A3F20" stroke-width="2"/>
  <line x1="512" y1="98" x2="560" y2="98" stroke="#9A3F20" stroke-width="2"/>
  <text x="474" y="95" font-size="11" fill="#9A3F20" text-anchor="middle" font-weight="700">↑</text>
  <text x="536" y="95" font-size="11" fill="#9A3F20" text-anchor="middle" font-weight="700">↑</text>
  <text x="567" y="101" font-size="8.4" fill="#9A3F20" font-weight="700">π*2p (HOMO)</text>

  <!-- π2p -->
  <line x1="450" y1="132" x2="498" y2="132" stroke="#1E7A56" stroke-width="2.2"/>
  <line x1="512" y1="132" x2="560" y2="132" stroke="#1E7A56" stroke-width="2.2"/>
  <text x="474" y="129" font-size="11" fill="#0F4C35" text-anchor="middle" font-weight="700">↑↓</text>
  <text x="536" y="129" font-size="11" fill="#0F4C35" text-anchor="middle" font-weight="700">↑↓</text>
  <text x="567" y="135" font-size="8.4" fill="#0F4C35" font-weight="700">π2p</text>

  <!-- σ2p (below π2p) -->
  <line x1="468" y1="164" x2="542" y2="164" stroke="#1E7A56" stroke-width="2.2"/>
  <text x="505" y="161" font-size="11" fill="#0F4C35" text-anchor="middle" font-weight="700">↑↓</text>
  <text x="550" y="167" font-size="8.4" fill="#0F4C35" font-weight="700">σ2p</text>

  <!-- σ*2s and σ2s summary -->
  <line x1="468" y1="192" x2="542" y2="192" stroke="#64748B" stroke-width="1.6"/>
  <text x="505" y="189" font-size="9.5" fill="#475569" text-anchor="middle" font-weight="700">↑↓</text>
  <text x="550" y="195" font-size="7.8" fill="#475569">σ*2s</text>

  <line x1="468" y1="216" x2="542" y2="216" stroke="#64748B" stroke-width="1.6"/>
  <text x="505" y="213" font-size="9.5" fill="#475569" text-anchor="middle" font-weight="700">↑↓</text>
  <text x="550" y="219" font-size="7.8" fill="#475569">σ2s</text>

  <rect x="358" y="80" width="84" height="32" rx="4" fill="#FEF2EE" stroke="#9A3F20" stroke-width="0.9"/>
  <text x="400" y="93" font-size="7.5" fill="#9A3F20" font-weight="700" text-anchor="middle">2 unpaired e⁻</text>
  <text x="400" y="105" font-size="7.3" fill="#9A3F20" text-anchor="middle">μ = √8 ≈ 2.83 BM</text>
  <text x="505" y="236" font-size="8.1" fill="#0F4C35" font-weight="700" text-anchor="middle">Example shown: O₂ (16 e⁻, N<tspan font-size="6.4" dy="1.5">b</tspan><tspan dy="-1.5">=10, N</tspan><tspan font-size="6.4" dy="1.5">a</tspan><tspan dy="-1.5">=6)</tspan></text>
</svg>'''


def make_born_haber_cycle() -> str:
    return '''<svg viewBox="0 0 680 185" role="img" aria-label="Born-Haber enthalpy cycle for NaCl and Fajans' polarizing power rules">
  <rect x="4" y="4" width="672" height="177" rx="8" fill="#F2FBF6" stroke="#1E7A56" stroke-width="1.2"/>
  <text x="215" y="22" font-size="10.5" font-weight="700" fill="#0F4C35" text-anchor="middle">Born–Haber Cycle for NaCl(s)</text>

  <!-- Cycle boxes -->
  <rect x="18" y="106" width="110" height="30" rx="5" fill="#FFFFFF" stroke="#1E7A56" stroke-width="1.3"/>
  <text x="73" y="125" font-size="8.6" font-weight="700" fill="#0F4C35" text-anchor="middle">Na(s) + ½Cl₂(g)</text>

  <rect x="18" y="40" width="110" height="30" rx="5" fill="#FFFFFF" stroke="#1E7A56" stroke-width="1.3"/>
  <text x="73" y="59" font-size="8.6" font-weight="700" fill="#0F4C35" text-anchor="middle">Na(g) + ½Cl₂(g)</text>

  <rect x="158" y="40" width="106" height="30" rx="5" fill="#FFFFFF" stroke="#1E7A56" stroke-width="1.3"/>
  <text x="211" y="59" font-size="8.6" font-weight="700" fill="#0F4C35" text-anchor="middle">Na⁺(g) + e⁻ + Cl(g)</text>

  <rect x="294" y="40" width="100" height="30" rx="5" fill="#E6F5EE" stroke="#1E7A56" stroke-width="1.4"/>
  <text x="344" y="59" font-size="8.6" font-weight="700" fill="#0F4C35" text-anchor="middle">Na⁺(g) + Cl⁻(g)</text>

  <rect x="294" y="106" width="100" height="30" rx="5" fill="#1E7A56"/>
  <text x="344" y="125" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">NaCl(s)</text>

  <!-- Arrows -->
  <line x1="73" y1="106" x2="73" y2="75" stroke="#1E7A56" stroke-width="1.5"/>
  <polygon points="73,70 69,78 77,78" fill="#1E7A56"/>
  <text x="67" y="92" font-size="7.4" fill="#0F4C35" text-anchor="end">ΔH<tspan font-size="5.8" dy="1.5">sub</tspan></text>

  <line x1="128" y1="55" x2="153" y2="55" stroke="#1E7A56" stroke-width="1.5"/>
  <polygon points="158,55 150,51 150,59" fill="#1E7A56"/>
  <text x="143" y="48" font-size="7.2" fill="#0F4C35" text-anchor="middle">IE₁+½D</text>

  <line x1="264" y1="55" x2="289" y2="55" stroke="#9A3F20" stroke-width="1.5"/>
  <polygon points="294,55 286,51 286,59" fill="#9A3F20"/>
  <text x="279" y="48" font-size="7.2" fill="#9A3F20" text-anchor="middle">Δ<tspan font-size="5.8" dy="1.5">eg</tspan><tspan dy="-1.5">H</tspan></text>

  <line x1="344" y1="70" x2="344" y2="101" stroke="#9A3F20" stroke-width="1.8"/>
  <polygon points="344,106 340,98 348,98" fill="#9A3F20"/>
  <text x="351" y="92" font-size="7.5" fill="#9A3F20" font-weight="700">U (lattice)</text>

  <line x1="128" y1="121" x2="289" y2="121" stroke="#0F4C35" stroke-width="1.8"/>
  <polygon points="294,121 286,117 286,125" fill="#0F4C35"/>
  <text x="211" y="136" font-size="8" font-weight="700" fill="#0F4C35" text-anchor="middle">Δ<tspan font-size="6.2" dy="1.5">f</tspan><tspan dy="-1.5">H° = ΔH</tspan><tspan font-size="6.2" dy="1.5">sub</tspan><tspan dy="-1.5"> + IE₁ + ½D + Δ</tspan><tspan font-size="6.2" dy="1.5">eg</tspan><tspan dy="-1.5">H + U</tspan></text>

  <text x="211" y="160" font-size="7.8" fill="#334155" text-anchor="middle">Hess’s Law: −411 = 108 + 496 + 122 − 349 + U  ⇒  U = −788 kJ mol⁻¹</text>

  <!-- Right: Fajans' Rules -->
  <line x1="418" y1="18" x2="418" y2="168" stroke="#B7DEC9" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="546" y="22" font-size="10.5" font-weight="700" fill="#0F4C35" text-anchor="middle">Fajans’ Rules (Covalent Character ↑)</text>

  <rect x="434" y="34" width="228" height="132" rx="6" fill="#FFFFFF" stroke="#B7DEC9" stroke-width="1"/>
  <text x="446" y="54" font-size="8.6" font-weight="700" fill="#0F4C35">1. Small cation, high charge (q/r ↑)</text>
  <text x="456" y="67" font-size="7.8" fill="#475569">Li⁺ &gt; Na⁺ &gt; K⁺;  Al³⁺ &gt; Mg²⁺ &gt; Na⁺</text>

  <text x="446" y="87" font-size="8.6" font-weight="700" fill="#0F4C35">2. Large anion, high charge (polarizability ↑)</text>
  <text x="456" y="100" font-size="7.8" fill="#475569">I⁻ &gt; Br⁻ &gt; Cl⁻ &gt; F⁻  (so LiI most covalent)</text>

  <text x="446" y="120" font-size="8.6" font-weight="700" fill="#0F4C35">3. Pseudo-noble-gas cation (d¹⁰ config.)</text>
  <text x="456" y="133" font-size="7.8" fill="#475569">Cu⁺, Ag⁺, Zn²⁺ polarize better than Na⁺, Ca²⁺</text>

  <text x="548" y="154" font-size="7.8" font-weight="700" fill="#9A3F20" text-anchor="middle">Covalent ↑  ⇒  MP ↓ · Solubility in water ↓</text>
</svg>'''


def make_h_bonding_plot() -> str:
    pc = PlotCanvas(theme='emerald', width_in=4.6, height_in=2.45,
                    xlabel='Period of central atom', ylabel='Boiling point (°C)')
    ax = pc.ax
    periods = np.array([2, 3, 4, 5])
    g16 = np.array([100, -60, -41, -2])    # H2O, H2S, H2Se, H2Te
    g17 = np.array([19.5, -85, -67, -35])  # HF, HCl, HBr, HI
    g15 = np.array([-33, -88, -62, -17])   # NH3, PH3, AsH3, SbH3

    ax.plot(periods, g16, '-o', color='#1E7A56', lw=2.0, ms=5.5, label='Group 16 (H₂X)')
    ax.plot(periods, g17, '-s', color='#9A3F20', lw=1.8, ms=5.0, label='Group 17 (HX)')
    ax.plot(periods, g15, '-^', color='#2E6DA4', lw=1.6, ms=5.0, label='Group 15 (XH₃)')

    ax.axhline(0, color='#94A3B8', ls='--', lw=0.8)
    ax.annotate('H₂O (100°C)\nstrong H-bond', xy=(2, 100), xytext=(2.28, 86),
                fontsize=6.8, fontweight='bold', color='#0F4C35')
    ax.annotate('HF (19.5°C)', xy=(2, 19.5), xytext=(2.18, 25),
                fontsize=6.8, fontweight='bold', color='#9A3F20')
    ax.annotate('NH₃ (−33°C)', xy=(2, -33), xytext=(2.18, -32),
                fontsize=6.8, fontweight='bold', color='#2E6DA4')
    ax.annotate('H₂S', xy=(3, -60), xytext=(3.06, -54), fontsize=6.5, color='#0F4C35')
    ax.annotate('HI', xy=(5, -35), xytext=(4.82, -48), fontsize=6.5, color='#9A3F20')

    ax.set_xticks([2, 3, 4, 5])
    ax.set_xticklabels(['2\n(O, F, N)', '3\n(S, Cl, P)', '4\n(Se, Br, As)', '5\n(Te, I, Sb)'], fontsize=7.0)
    ax.set_xlim(1.8, 5.25)
    ax.set_ylim(-108, 122)
    ax.legend(loc='lower right', fontsize=6.8, frameon=True, facecolor='#FFFFFF', edgecolor='#B7DEC9')
    return pc.to_svg(aria_label='Boiling points of Group 15, 16, and 17 hydrides showing hydrogen bonding spikes')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    vsepr_geo = make_vsepr_geometries()
    mo_diag = make_mo_diagram()
    born_haber = make_born_haber_cycle()
    hb_plot = make_h_bonding_plot()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'chem-bonding.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_cbond_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const vseprGeometries = fig({js_str(vsepr_geo)}, String.raw`VSEPR geometries (SN 2–6) with bond angles, TBP axial/equatorial rules, and Bent’s rule summary`)\n")
        f.write(f"export const moDiagramN2O2 = fig({js_str(mo_diag)}, String.raw`2p MO energy levels: s–p mixing flips $\\pi 2p$ below $\\sigma 2p$ for B$_2$/C$_2$/N$_2$; O$_2$ has 2 unpaired $e^-$ in $\\pi^*2p$`)\n")
        f.write(f"export const bornHaberCycle = fig({js_str(born_haber)}, String.raw`Born–Haber cycle for NaCl(s) applying Hess’s law, alongside Fajans’ rules for covalent character`)\n")
        f.write(f"export const hBondingPlot = fig({js_str(hb_plot)}, String.raw`Hydride boiling points: H$_2$O, HF, and NH$_3$ spike sharply above the van der Waals trend due to intermolecular H-bonding`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
