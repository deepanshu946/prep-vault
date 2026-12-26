#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Biochemistry Ch 04:
Biotechniques (bio/techniques, theme 'teal').
Outputs: tools/notes/sheets/gate_xl/figs/bio-techniques.mjs
"""
import json
import os
import sys
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, FancyBboxPatch, Circle, Ellipse, Polygon, FancyArrowPatch

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


# Teal palette harmonized with theme 'teal'
T_DARK = '#115E59'
T_MAIN = '#0F766E'
T_MID = '#0D9488'
T_LIGHT = '#5EEAD4'
T_PALE = '#F0FDFA'
T_TINT = '#CCFBF1'
A_AMBER = '#B45309'
A_CORAL = '#C2410C'
A_BLUE = '#1D4ED8'
A_SLATE = '#334155'
A_MUTED = '#64748B'


def make_concept_map() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('V', 'Visualization\nMicroscopy · TEM/SEM\nCryo-EM · X-ray', highlight=True)
    f.node('S', 'Separation\nCentrifugation\nChromatography\nElectrophoresis', highlight=True)
    f.node('Q', 'Spectroscopy\nUV-Vis · CD · Fluor.\nIR · MS · NMR', highlight=True)
    f.node('I', 'Immuno & Cells\nELISA · RIA · Western\nFACS / Flow Cytometry')
    f.node('B', 'Interactions\nSPR · ITC · FRET\nChIP-seq / Pull-down')
    f.edge('V', 'S', 'size & shape')
    f.edge('S', 'Q', 'purify → quantify')
    f.edge('Q', 'I', 'detect & verify')
    f.edge('I', 'B', 'affinity & mechanism')
    return f.to_svg(aria_label='Concept map linking Biotechniques from visualization and separation to spectroscopy, immunoassays, and interaction assays')


def make_microscopy_compare() -> str:
    """5-panel schematic comparing Light, Fluorescence, Confocal, TEM, and SEM ray/resolution principles."""
    return '''<svg viewBox="0 0 640 218" role="img" aria-label="Comparison of Light, Fluorescence, Confocal, TEM, and SEM optical and electron ray principles with resolution limits">
  <rect x="2" y="2" width="636" height="214" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.2"/>

  <!-- Panel 1: Bright-field Light -->
  <g transform="translate(10,12)">
    <rect x="0" y="0" width="116" height="194" rx="6" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.1"/>
    <rect x="0" y="0" width="116" height="26" rx="6" fill="#0F766E"/>
    <rect x="0" y="16" width="116" height="10" fill="#0F766E"/>
    <text x="58" y="17" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Bright-Field Light</text>
    <!-- Eye -->
    <ellipse cx="58" cy="40" rx="11" ry="5.5" fill="#E2E8F0" stroke="#334155" stroke-width="1"/>
    <circle cx="58" cy="40" r="2.6" fill="#0F766E"/>
    <!-- Rays -->
    <line x1="42" y1="142" x2="48" y2="110" stroke="#B45309" stroke-width="1.3"/>
    <line x1="74" y1="142" x2="68" y2="110" stroke="#B45309" stroke-width="1.3"/>
    <line x1="48" y1="110" x2="42" y2="76" stroke="#B45309" stroke-width="1.3"/>
    <line x1="68" y1="110" x2="74" y2="76" stroke="#B45309" stroke-width="1.3"/>
    <line x1="42" y1="76" x2="54" y2="45" stroke="#B45309" stroke-width="1.2"/>
    <line x1="74" y1="76" x2="62" y2="45" stroke="#B45309" stroke-width="1.2"/>
    <!-- Lenses -->
    <ellipse cx="58" cy="76" rx="21" ry="4.5" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.2"/>
    <text x="98" y="79" font-size="7" fill="#334155" text-anchor="middle">Obj.</text>
    <!-- Specimen -->
    <line x1="22" y1="110" x2="94" y2="110" stroke="#334155" stroke-width="1.8"/>
    <circle cx="58" cy="110" r="4" fill="#0D9488"/>
    <text x="99" y="104" font-size="6.8" fill="#475569" text-anchor="middle">Sample</text>
    <!-- Condenser -->
    <ellipse cx="58" cy="134" rx="20" ry="4" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.1"/>
    <circle cx="58" cy="150" r="5" fill="#FDE68A" stroke="#B45309" stroke-width="1"/>
    <text x="58" y="152.5" font-size="6" font-weight="700" fill="#92400E" text-anchor="middle">hν</text>
    <!-- Footer -->
    <text x="58" y="170" font-size="8" font-weight="700" fill="#115E59" text-anchor="middle">d ≈ 200 nm</text>
    <text x="58" y="182" font-size="7" fill="#475569" text-anchor="middle">0.61λ / NA · live cells</text>
    <text x="58" y="190" font-size="6.4" fill="#64748B" text-anchor="middle">Transmitted visible light</text>
  </g>

  <!-- Panel 2: Fluorescence -->
  <g transform="translate(136,12)">
    <rect x="0" y="0" width="116" height="194" rx="6" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.1"/>
    <rect x="0" y="0" width="116" height="26" rx="6" fill="#0D9488"/>
    <rect x="0" y="16" width="116" height="10" fill="#0D9488"/>
    <text x="58" y="17" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Fluorescence</text>
    <!-- Detector -->
    <rect x="44" y="34" width="28" height="12" rx="2" fill="#E2E8F0" stroke="#334155" stroke-width="1"/>
    <text x="58" y="42.5" font-size="6.5" font-weight="700" fill="#115E59" text-anchor="middle">Detector</text>
    <!-- Emission filter -->
    <rect x="40" y="54" width="36" height="5" fill="#10B981" stroke="#065F46" stroke-width="0.8"/>
    <text x="95" y="58.5" font-size="6.5" fill="#065F46" text-anchor="middle">Em. filt.</text>
    <!-- Dichroic mirror -->
    <line x1="42" y1="90" x2="74" y2="66" stroke="#1D4ED8" stroke-width="2.2"/>
    <text x="95" y="81" font-size="6.5" fill="#1D4ED8" text-anchor="middle">Dichroic</text>
    <!-- Excitation source -->
    <circle cx="16" cy="78" r="6" fill="#DDD6FE" stroke="#6D28D9" stroke-width="1"/>
    <text x="16" y="80" font-size="5.6" font-weight="700" fill="#5B21B6" text-anchor="middle">Ex</text>
    <line x1="22" y1="78" x2="58" y2="78" stroke="#7C3AED" stroke-width="1.5"/>
    <!-- Objective -->
    <ellipse cx="58" cy="112" rx="21" ry="4.5" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.2"/>
    <!-- Ex down / Em up -->
    <line x1="56" y1="78" x2="56" y2="140" stroke="#7C3AED" stroke-width="1.4"/>
    <line x1="60" y1="140" x2="60" y2="46" stroke="#10B981" stroke-width="1.4"/>
    <!-- Specimen -->
    <line x1="22" y1="140" x2="94" y2="140" stroke="#334155" stroke-width="1.8"/>
    <circle cx="58" cy="140" r="4.5" fill="#34D399" stroke="#065F46" stroke-width="1"/>
    <text x="58" y="154" font-size="6.6" fill="#6D28D9" text-anchor="middle">Stokes shift: λem &gt; λex</text>
    <!-- Footer -->
    <text x="58" y="170" font-size="8" font-weight="700" fill="#115E59" text-anchor="middle">d ≈ 200 nm</text>
    <text x="58" y="182" font-size="7" fill="#475569" text-anchor="middle">Specific labeling</text>
    <text x="58" y="190" font-size="6.4" fill="#64748B" text-anchor="middle">GFP / DAPI / FITC</text>
  </g>

  <!-- Panel 3: Confocal -->
  <g transform="translate(262,12)">
    <rect x="0" y="0" width="116" height="194" rx="6" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.1"/>
    <rect x="0" y="0" width="116" height="26" rx="6" fill="#115E59"/>
    <rect x="0" y="16" width="116" height="10" fill="#115E59"/>
    <text x="58" y="17" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Confocal (LSCM)</text>
    <!-- PMT -->
    <rect x="44" y="34" width="28" height="12" rx="2" fill="#E2E8F0" stroke="#334155" stroke-width="1"/>
    <text x="58" y="42.5" font-size="6.5" font-weight="700" fill="#115E59" text-anchor="middle">PMT</text>
    <!-- Pinhole -->
    <rect x="18" y="57" width="35" height="5" fill="#334155"/>
    <rect x="63" y="57" width="35" height="5" fill="#334155"/>
    <text x="58" y="53.5" font-size="6.5" font-weight="700" fill="#C2410C" text-anchor="middle">Pinhole</text>
    <!-- In-focus ray (green) -->
    <line x1="48" y1="108" x2="58" y2="59" stroke="#10B981" stroke-width="1.3"/>
    <line x1="68" y1="108" x2="58" y2="59" stroke="#10B981" stroke-width="1.3"/>
    <line x1="58" y1="59" x2="58" y2="46" stroke="#10B981" stroke-width="1.5"/>
    <!-- Out-of-focus ray (blocked, dashed orange) -->
    <line x1="48" y1="108" x2="29" y2="59" stroke="#C2410C" stroke-width="1.1" stroke-dasharray="3,2"/>
    <line x1="68" y1="108" x2="87" y2="59" stroke="#C2410C" stroke-width="1.1" stroke-dasharray="3,2"/>
    <!-- Objective -->
    <ellipse cx="58" cy="108" rx="21" ry="4.5" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.2"/>
    <!-- Specimen z-planes -->
    <line x1="22" y1="130" x2="94" y2="130" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="22" y1="140" x2="94" y2="140" stroke="#0F766E" stroke-width="1.8"/>
    <line x1="22" y1="150" x2="94" y2="150" stroke="#94A3B8" stroke-width="1" stroke-dasharray="3,2"/>
    <line x1="48" y1="108" x2="58" y2="140" stroke="#10B981" stroke-width="1.2"/>
    <line x1="68" y1="108" x2="58" y2="140" stroke="#10B981" stroke-width="1.2"/>
    <circle cx="58" cy="140" r="3.5" fill="#10B981"/>
    <text x="58" y="159" font-size="6.4" fill="#C2410C" text-anchor="middle">Blocks out-of-focus light</text>
    <!-- Footer -->
    <text x="58" y="170" font-size="8" font-weight="700" fill="#115E59" text-anchor="middle">d ≈ 180 nm (3D)</text>
    <text x="58" y="182" font-size="7" fill="#475569" text-anchor="middle">Optical sectioning</text>
    <text x="58" y="190" font-size="6.4" fill="#64748B" text-anchor="middle">Laser + Z-stack</text>
  </g>

  <!-- Panel 4: TEM -->
  <g transform="translate(388,12)">
    <rect x="0" y="0" width="116" height="194" rx="6" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.1"/>
    <rect x="0" y="0" width="116" height="26" rx="6" fill="#334155"/>
    <rect x="0" y="16" width="116" height="10" fill="#334155"/>
    <text x="58" y="17" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">TEM (Trans.)</text>
    <!-- Electron gun -->
    <rect x="42" y="33" width="32" height="12" rx="2" fill="#E2E8F0" stroke="#334155" stroke-width="1"/>
    <text x="58" y="41.5" font-size="6.5" font-weight="700" fill="#334155" text-anchor="middle">e⁻ gun</text>
    <!-- Magnetic condenser -->
    <rect x="30" y="59" width="14" height="8" rx="1" fill="#94A3B8" stroke="#334155" stroke-width="0.9"/>
    <rect x="72" y="59" width="14" height="8" rx="1" fill="#94A3B8" stroke="#334155" stroke-width="0.9"/>
    <text x="98" y="65.5" font-size="6" fill="#475569" text-anchor="middle">Mag.</text>
    <!-- Beam -->
    <polygon points="58,45 48,96 68,96" fill="#3B82F6" fill-opacity="0.22" stroke="#1D4ED8" stroke-width="1"/>
    <polygon points="48,96 68,96 80,145 36,145" fill="#3B82F6" fill-opacity="0.18" stroke="#1D4ED8" stroke-width="1"/>
    <!-- Ultrathin sample -->
    <line x1="22" y1="96" x2="94" y2="96" stroke="#C2410C" stroke-width="2.2"/>
    <text x="58" y="92" font-size="6.4" font-weight="700" fill="#C2410C" text-anchor="middle">Ultrathin (&lt;100 nm)</text>
    <!-- Mag objective -->
    <rect x="30" y="114" width="14" height="8" rx="1" fill="#94A3B8" stroke="#334155" stroke-width="0.9"/>
    <rect x="72" y="114" width="14" height="8" rx="1" fill="#94A3B8" stroke="#334155" stroke-width="0.9"/>
    <!-- Phosphor screen -->
    <rect x="26" y="145" width="64" height="7" rx="1" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.2"/>
    <text x="58" y="159.5" font-size="6.4" fill="#475569" text-anchor="middle">Vacuum · 2D internal</text>
    <!-- Footer -->
    <text x="58" y="170" font-size="8" font-weight="700" fill="#115E59" text-anchor="middle">d ≈ 0.1–0.2 nm</text>
    <text x="58" y="182" font-size="7" fill="#475569" text-anchor="middle">Transmitted e⁻ beam</text>
    <text x="58" y="190" font-size="6.4" fill="#64748B" text-anchor="middle">Heavy-metal stain</text>
  </g>

  <!-- Panel 5: SEM -->
  <g transform="translate(514,12)">
    <rect x="0" y="0" width="116" height="194" rx="6" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.1"/>
    <rect x="0" y="0" width="116" height="26" rx="6" fill="#475569"/>
    <rect x="0" y="16" width="116" height="10" fill="#475569"/>
    <text x="58" y="17" font-size="9.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">SEM (Surface)</text>
    <!-- e- gun -->
    <rect x="42" y="33" width="32" height="12" rx="2" fill="#E2E8F0" stroke="#334155" stroke-width="1"/>
    <text x="58" y="41.5" font-size="6.5" font-weight="700" fill="#334155" text-anchor="middle">e⁻ gun</text>
    <!-- Scan coils -->
    <rect x="34" y="65" width="12" height="14" rx="1" fill="#FDE68A" stroke="#B45309" stroke-width="0.9"/>
    <rect x="70" y="65" width="12" height="14" rx="1" fill="#FDE68A" stroke="#B45309" stroke-width="0.9"/>
    <text x="58" y="74" font-size="5.6" fill="#92400E" text-anchor="middle">scan</text>
    <!-- Focused beam -->
    <line x1="58" y1="45" x2="58" y2="128" stroke="#1D4ED8" stroke-width="1.6"/>
    <!-- Sample surface (Au coated bumps) -->
    <path d="M 22,135 Q 35,120 48,132 Q 58,118 70,132 Q 82,122 94,135 L 94,146 L 22,146 Z" fill="#FDE68A" stroke="#B45309" stroke-width="1.2"/>
    <text x="58" y="143" font-size="6.2" font-weight="700" fill="#92400E" text-anchor="middle">Au-coated surface</text>
    <!-- Secondary electrons to detector -->
    <path d="M 58,125 Q 78,108 92,102" fill="none" stroke="#C2410C" stroke-width="1.3" stroke-dasharray="2.5,2"/>
    <rect x="86" y="90" width="22" height="14" rx="2" fill="#FFEDD5" stroke="#C2410C" stroke-width="1"/>
    <text x="97" y="99.5" font-size="6" font-weight="700" fill="#9A3412" text-anchor="middle">SE</text>
    <text x="58" y="159.5" font-size="6.4" fill="#475569" text-anchor="middle">3D surface topography</text>
    <!-- Footer -->
    <text x="58" y="170" font-size="8" font-weight="700" fill="#115E59" text-anchor="middle">d ≈ 1–10 nm</text>
    <text x="58" y="182" font-size="7" fill="#475569" text-anchor="middle">Secondary e⁻ (SE)</text>
    <text x="58" y="190" font-size="6.4" fill="#64748B" text-anchor="middle">Raster scan in vacuum</text>
  </g>
</svg>'''


def make_centrifugation_plot() -> str:
    """3-panel SVG comparing Differential, Rate-Zonal, and Isopycnic density-gradient centrifugation."""
    return '''<svg viewBox="0 0 640 198" role="img" aria-label="Differential centrifugation versus rate-zonal and isopycnic density-gradient centrifugation">
  <rect x="2" y="2" width="636" height="194" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.2"/>

  <!-- Panel 1: Differential -->
  <g transform="translate(12,12)">
    <rect x="0" y="0" width="198" height="174" rx="6" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.1"/>
    <text x="99" y="18" font-size="10" font-weight="700" fill="#115E59" text-anchor="middle">1. Differential Centrifugation</text>
    <text x="99" y="30" font-size="7.2" fill="#64748B" text-anchor="middle">Separates by mass/size · stepwise ↑ g</text>
    <!-- Tube 1: Low g -->
    <rect x="22" y="42" width="32" height="86" rx="14" fill="#E0F2FE" stroke="#0F766E" stroke-width="1.3"/>
    <rect x="22" y="114" width="32" height="14" rx="6" fill="#0F766E"/>
    <text x="38" y="124" font-size="6" font-weight="700" fill="#FFFFFF" text-anchor="middle">Nuclei</text>
    <text x="38" y="140" font-size="7" font-weight="700" fill="#115E59" text-anchor="middle">1,000 g</text>
    <text x="38" y="150" font-size="6.4" fill="#475569" text-anchor="middle">10 min</text>
    <!-- Arrow -->
    <path d="M 59,75 L 74,75" stroke="#0F766E" stroke-width="1.5"/>
    <polygon points="78,75 72,71.5 72,78.5" fill="#0F766E"/>
    <!-- Tube 2: Med g -->
    <rect x="83" y="42" width="32" height="86" rx="14" fill="#E0F2FE" stroke="#0F766E" stroke-width="1.3"/>
    <rect x="83" y="115" width="32" height="13" rx="6" fill="#0D9488"/>
    <text x="99" y="124" font-size="5.6" font-weight="700" fill="#FFFFFF" text-anchor="middle">Mito.</text>
    <text x="99" y="140" font-size="7" font-weight="700" fill="#115E59" text-anchor="middle">15,000 g</text>
    <text x="99" y="150" font-size="6.4" fill="#475569" text-anchor="middle">20 min</text>
    <!-- Arrow -->
    <path d="M 120,75 L 135,75" stroke="#0F766E" stroke-width="1.5"/>
    <polygon points="139,75 133,71.5 133,78.5" fill="#0F766E"/>
    <!-- Tube 3: High g -->
    <rect x="144" y="42" width="32" height="86" rx="14" fill="#E0F2FE" stroke="#0F766E" stroke-width="1.3"/>
    <rect x="144" y="116" width="32" height="12" rx="6" fill="#B45309"/>
    <text x="160" y="124" font-size="5.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Micros.</text>
    <text x="160" y="140" font-size="7" font-weight="700" fill="#115E59" text-anchor="middle">100,000 g</text>
    <text x="160" y="150" font-size="6.4" fill="#475569" text-anchor="middle">60 min</text>
    <text x="99" y="166" font-size="6.6" fill="#C2410C" text-anchor="middle">Supernatant transferred each step · pellet crude</text>
  </g>

  <!-- Panel 2: Rate-Zonal -->
  <g transform="translate(221,12)">
    <rect x="0" y="0" width="198" height="174" rx="6" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.1"/>
    <defs>
      <linearGradient id="sucGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F0FDFA"/>
        <stop offset="100%" stop-color="#99F6E4"/>
      </linearGradient>
      <linearGradient id="csclGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#FEF3C7"/>
        <stop offset="100%" stop-color="#FCD34D"/>
      </linearGradient>
    </defs>
    <text x="99" y="18" font-size="10" font-weight="700" fill="#115E59" text-anchor="middle">2. Rate-Zonal (Velocity)</text>
    <text x="99" y="30" font-size="7.2" fill="#64748B" text-anchor="middle">Separates by S (size &amp; shape) · stop in time</text>
    <!-- Before -->
    <rect x="34" y="44" width="38" height="90" rx="14" fill="url(#sucGrad)" stroke="#0F766E" stroke-width="1.3"/>
    <rect x="35" y="48" width="36" height="8" rx="3" fill="#B45309"/>
    <text x="53" y="41" font-size="6.5" fill="#475569" text-anchor="middle">Layered top</text>
    <text x="53" y="146" font-size="6.8" font-weight="700" fill="#115E59" text-anchor="middle">Before spin</text>
    <!-- Arrow -->
    <path d="M 81,88 L 112,88" stroke="#0F766E" stroke-width="1.6"/>
    <polygon points="116,88 110,84.5 110,91.5" fill="#0F766E"/>
    <text x="98" y="82" font-size="6.5" font-weight="700" fill="#0F766E" text-anchor="middle">t fixed</text>
    <!-- After -->
    <rect x="122" y="44" width="38" height="90" rx="14" fill="url(#sucGrad)" stroke="#0F766E" stroke-width="1.3"/>
    <rect x="124" y="64" width="34" height="7" rx="3" fill="#5EEAD4" stroke="#0F766E" stroke-width="0.6"/>
    <rect x="124" y="85" width="34" height="7" rx="3" fill="#0D9488"/>
    <rect x="124" y="109" width="34" height="8" rx="3" fill="#115E59"/>
    <text x="176" y="70" font-size="6.3" fill="#0F766E" text-anchor="middle">30S</text>
    <text x="176" y="91" font-size="6.3" fill="#0F766E" text-anchor="middle">50S</text>
    <text x="176" y="115" font-size="6.3" fill="#115E59" text-anchor="middle">70S</text>
    <text x="141" y="146" font-size="6.8" font-weight="700" fill="#115E59" text-anchor="middle">Sucrose gradient</text>
    <text x="99" y="166" font-size="6.6" fill="#C2410C" text-anchor="middle">Over-spinning pellets all bands at bottom</text>
  </g>

  <!-- Panel 3: Isopycnic -->
  <g transform="translate(430,12)">
    <rect x="0" y="0" width="198" height="174" rx="6" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.1"/>
    <text x="99" y="18" font-size="10" font-weight="700" fill="#115E59" text-anchor="middle">3. Isopycnic (Equilibrium)</text>
    <text x="99" y="30" font-size="7.2" fill="#64748B" text-anchor="middle">Separates by buoyant density ρ only</text>
    <!-- Uniform mix before -->
    <rect x="34" y="44" width="38" height="90" rx="14" fill="#FEF3C7" stroke="#B45309" stroke-width="1.3"/>
    <circle cx="46" cy="60" r="2.2" fill="#1D4ED8"/>
    <circle cx="61" cy="72" r="2.2" fill="#0F766E"/>
    <circle cx="48" cy="88" r="2.2" fill="#1D4ED8"/>
    <circle cx="60" cy="106" r="2.2" fill="#0F766E"/>
    <circle cx="49" cy="118" r="2.2" fill="#C2410C"/>
    <text x="53" y="41" font-size="6.5" fill="#475569" text-anchor="middle">Mixed + CsCl</text>
    <text x="53" y="146" font-size="6.8" font-weight="700" fill="#92400E" text-anchor="middle">Before spin</text>
    <!-- Arrow -->
    <path d="M 81,88 L 112,88" stroke="#B45309" stroke-width="1.6"/>
    <polygon points="116,88 110,84.5 110,91.5" fill="#B45309"/>
    <text x="98" y="82" font-size="6.5" font-weight="700" fill="#B45309" text-anchor="middle">ρ = ρbuf</text>
    <!-- After equilibrium -->
    <rect x="122" y="44" width="38" height="90" rx="14" fill="url(#csclGrad)" stroke="#B45309" stroke-width="1.3"/>
    <rect x="124" y="65" width="34" height="7" rx="3" fill="#1D4ED8"/>
    <rect x="124" y="92" width="34" height="7" rx="3" fill="#0F766E"/>
    <rect x="124" y="114" width="34" height="7" rx="3" fill="#C2410C"/>
    <text x="177" y="70" font-size="6.3" fill="#1D4ED8" text-anchor="middle">¹⁴N-DNA</text>
    <text x="177" y="97" font-size="6.3" fill="#0F766E" text-anchor="middle">¹⁴/¹⁵N</text>
    <text x="177" y="119" font-size="6.3" fill="#C2410C" text-anchor="middle">¹⁵N-DNA</text>
    <text x="141" y="146" font-size="6.8" font-weight="700" fill="#92400E" text-anchor="middle">CsCl self-gradient</text>
    <text x="99" y="166" font-size="6.6" fill="#115E59" text-anchor="middle">Bands stay put at equilibrium · Meselson-Stahl</text>
  </g>
</svg>'''


def make_chrom_elution() -> str:
    """3-panel matplotlib SVG comparing Gel Filtration, Ion-Exchange, and Affinity elution profiles."""
    fig, axes = plt.subplots(1, 3, figsize=(7.6, 2.45), dpi=120)
    fig.patch.set_facecolor('#FFFFFF')
    plt.subplots_adjust(left=0.06, right=0.98, top=0.80, bottom=0.22, wspace=0.28)

    v = np.linspace(0, 100, 400)

    # Panel 1: Gel Filtration (SEC)
    ax = axes[0]
    p_large = 0.92 * np.exp(-0.5 * ((v - 26) / 4.5) ** 2)
    p_med = 0.72 * np.exp(-0.5 * ((v - 50) / 5.5) ** 2)
    p_small = 0.56 * np.exp(-0.5 * ((v - 76) / 6.0) ** 2)
    ax.plot(v, p_large, color=T_DARK, lw=1.8)
    ax.fill_between(v, p_large, color=T_DARK, alpha=0.14)
    ax.plot(v, p_med, color=T_MID, lw=1.8)
    ax.fill_between(v, p_med, color=T_MID, alpha=0.14)
    ax.plot(v, p_small, color=A_AMBER, lw=1.8)
    ax.fill_between(v, p_small, color=A_AMBER, alpha=0.14)
    ax.axvline(22, color=A_MUTED, ls='--', lw=0.9)
    ax.axvline(84, color=A_MUTED, ls=':', lw=0.9)
    ax.text(26, 1.03, 'Large (excl.)', fontsize=6.0, ha='center', color=T_DARK, fontweight='bold')
    ax.text(50, 0.80, 'Medium', fontsize=6.0, ha='center', color=T_MID, fontweight='bold')
    ax.text(76, 0.63, 'Small (pores)', fontsize=6.0, ha='center', color=A_AMBER, fontweight='bold')
    ax.text(20, 0.08, 'V₀', fontsize=6.5, ha='right', color=A_SLATE, fontweight='bold')
    ax.text(84, 0.08, 'Vₜ', fontsize=6.5, ha='left', color=A_SLATE, fontweight='bold')
    ax.set_title('Gel Filtration (SEC)', fontsize=8.5, fontweight='bold', color=T_DARK, pad=6)
    ax.set_xlabel('Elution volume (mL)', fontsize=7, color=A_SLATE)
    ax.set_ylabel('A₂₈₀ (AU)', fontsize=7, color=A_SLATE)
    ax.set_ylim(0, 1.22)
    ax.set_xlim(0, 100)

    # Panel 2: Ion-Exchange (Cation Exchanger)
    ax = axes[1]
    p_neg = 0.85 * np.exp(-0.5 * ((v - 18) / 4.2) ** 2)
    p_weak = 0.66 * np.exp(-0.5 * ((v - 48) / 4.8) ** 2)
    p_strong = 0.90 * np.exp(-0.5 * ((v - 74) / 4.8) ** 2)
    salt = np.clip((v - 30) / 60.0, 0, 1) * 1.05
    ax.plot(v, p_neg, color=A_MUTED, lw=1.7)
    ax.plot(v, p_weak, color=T_MID, lw=1.8)
    ax.plot(v, p_strong, color=T_DARK, lw=1.8)
    ax.plot(v, salt, color=A_CORAL, ls='--', lw=1.3, label='[NaCl] gradient')
    ax.text(18, 0.91, 'Unbound\n(−) charge', fontsize=6.0, ha='center', color=A_SLATE, fontweight='bold')
    ax.text(48, 0.72, 'Weak\n(+)', fontsize=6.0, ha='center', color=T_MID, fontweight='bold')
    ax.text(74, 0.96, 'Strong\n(+)', fontsize=6.0, ha='center', color=T_DARK, fontweight='bold')
    ax.text(85, 0.56, 'NaCl ↑', fontsize=6.2, color=A_CORAL, fontweight='bold')
    ax.set_title('Cation-Exchange (IEX)', fontsize=8.5, fontweight='bold', color=T_DARK, pad=6)
    ax.set_xlabel('Elution volume (mL)', fontsize=7, color=A_SLATE)
    ax.set_ylim(0, 1.22)
    ax.set_xlim(0, 100)

    # Panel 3: Affinity Chromatography
    ax = axes[2]
    p_ft = 0.95 * np.exp(-0.5 * ((v - 18) / 5.0) ** 2)
    p_target = 0.92 * np.exp(-0.5 * ((v - 72) / 3.8) ** 2)
    ax.plot(v, p_ft, color=A_MUTED, lw=1.7)
    ax.fill_between(v, p_ft, color=A_MUTED, alpha=0.12)
    ax.plot(v, p_target, color=T_MAIN, lw=2.0)
    ax.fill_between(v, p_target, color=T_MAIN, alpha=0.18)
    ax.axvline(55, color=A_AMBER, ls='--', lw=1.0)
    ax.text(18, 1.01, 'Wash\n(contaminants)', fontsize=6.0, ha='center', color=A_SLATE, fontweight='bold')
    ax.text(53, 0.60, 'Add ligand/\nimidazole', fontsize=5.6, ha='right', color=A_AMBER, fontweight='bold')
    ax.text(74, 0.98, 'Pure\ntarget', fontsize=6.2, ha='center', color=T_DARK, fontweight='bold')
    ax.set_title('Affinity (His-tag / Ligand)', fontsize=8.5, fontweight='bold', color=T_DARK, pad=6)
    ax.set_xlabel('Elution volume (mL)', fontsize=7, color=A_SLATE)
    ax.set_ylim(0, 1.22)
    ax.set_xlim(0, 100)

    for ax in axes:
        ax.tick_params(labelsize=6.5, colors=A_SLATE)
        ax.spines['top'].set_visible(False)
        ax.spines['right'].set_visible(False)
        ax.spines['left'].set_color('#CBD5E1')
        ax.spines['bottom'].set_color('#CBD5E1')
        ax.grid(axis='y', color='#E2E8F0', lw=0.6)

    import io
    buf = io.StringIO()
    fig.savefig(buf, format='svg')
    plt.close(fig)
    svg = buf.getvalue()
    return svg[svg.index('<svg'):]


def make_sds_page_plot() -> str:
    """Combined 2-panel figure: log10(MW) vs Rf calibration curve + 2D-PAGE (IEF × SDS) schematic."""
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(7.4, 2.55), dpi=120, gridspec_kw={'width_ratios': [1.25, 1.0]})
    fig.patch.set_facecolor('#FFFFFF')
    plt.subplots_adjust(left=0.09, right=0.97, top=0.83, bottom=0.20, wspace=0.30)

    # Panel 1: Standard log10(MW) vs Rf calibration curve
    stds = [
        (0.18, 116, '116'),
        (0.28, 97, '97'),
        (0.41, 66, '66'),
        (0.56, 45, '45'),
        (0.71, 29, '29'),
        (0.86, 18, '18'),
    ]
    rfs = np.array([s[0] for s in stds])
    logmw = np.log10([s[1] for s in stds])
    m, b = np.polyfit(rfs, logmw, 1)
    xline = np.linspace(0.08, 0.94, 100)
    ax1.plot(xline, m * xline + b, color=T_DARK, lw=1.9, label=f'log₁₀(MW) = {b:.2f} − {abs(m):.2f}·Rf')
    ax1.scatter(rfs, logmw, color=T_MID, edgecolor='#FFFFFF', s=42, zorder=5)
    for x, mw, lbl in stds:
        ax1.annotate(f'{lbl} kDa', (x, np.log10(mw)), xytext=(5, 4), textcoords='offset points', fontsize=6.0, color=A_SLATE)

    # Unknown protein example at Rf = 0.50
    rf_u = 0.50
    y_u = m * rf_u + b
    mw_u = 10 ** y_u
    ax1.plot([rf_u, rf_u], [1.1, y_u], color=A_CORAL, ls='--', lw=1.1)
    ax1.plot([0.08, rf_u], [y_u, y_u], color=A_CORAL, ls='--', lw=1.1)
    ax1.scatter([rf_u], [y_u], color=A_CORAL, marker='D', s=44, zorder=6)
    ax1.annotate(f'Unknown\n≈ {mw_u:.0f} kDa', (rf_u, y_u), xytext=(-46, -24), textcoords='offset points',
                 fontsize=6.2, fontweight='bold', color=A_CORAL)

    ax1.set_xlim(0.08, 0.96)
    ax1.set_ylim(1.12, 2.22)
    ax1.set_xlabel('Relative mobility, R_f = d_protein / d_dye', fontsize=7.5, color=A_SLATE)
    ax1.set_ylabel('log₁₀(MW in kDa)', fontsize=7.5, color=A_SLATE)
    ax1.set_title('SDS-PAGE Calibration Curve', fontsize=8.8, fontweight='bold', color=T_DARK, pad=6)
    ax1.legend(loc='upper right', fontsize=6.2, frameon=True, facecolor='#F0FDFA', edgecolor='#99F6E4')
    ax1.spines['top'].set_visible(False)
    ax1.spines['right'].set_visible(False)
    ax1.grid(color='#E2E8F0', lw=0.6)
    ax1.tick_params(labelsize=6.8, colors=A_SLATE)

    # Panel 2: 2D-PAGE schematic (IEF x-axis, SDS-PAGE y-axis)
    ax2.set_facecolor('#F0FDFA')
    ax2.add_patch(Rectangle((0.05, 0.05), 0.9, 0.82, facecolor='#FFFFFF', edgecolor=T_MAIN, lw=1.3))
    # IEF strip on top
    ax2.add_patch(FancyBboxPatch((0.05, 0.90), 0.9, 0.09, boxstyle='round,pad=0.01', facecolor='#CCFBF1', edgecolor=T_DARK, lw=1.0))
    ax2.text(0.50, 0.945, '1st Dim: IEF (pH 3 → 10)', ha='center', va='center', fontsize=6.4, fontweight='bold', color=T_DARK)

    # Protein spots (same pI, different MW; same MW, different pI)
    spots = [
        (0.22, 0.72, 9, T_DARK, 'P1'),
        (0.22, 0.34, 6, T_MID, 'P2'),
        (0.45, 0.56, 11, A_AMBER, 'P3'),
        (0.56, 0.56, 8, A_CORAL, 'P3*'),
        (0.76, 0.68, 7, T_DARK, 'P4'),
        (0.74, 0.25, 10, A_BLUE, 'P5'),
        (0.35, 0.22, 5, A_MUTED, 'P6'),
    ]
    for sx, sy, rad, col, lbl in spots:
        ax2.scatter([sx], [sy], s=rad * 12, color=col, alpha=0.85, edgecolor='#FFFFFF', lw=0.7, zorder=4)
        ax2.text(sx + 0.04, sy + 0.04, lbl, fontsize=5.8, color=A_SLATE, fontweight='bold')

    ax2.text(0.505, 0.37, 'PTM shift\n(e.g. +PO₄³⁻)', fontsize=5.5, color=A_CORAL, ha='center', fontweight='bold')
    ax2.annotate('', xy=(0.45, 0.49), xytext=(0.56, 0.49),
                 arrowprops=dict(arrowstyle='<-', color=A_CORAL, lw=0.9))

    ax2.set_xlim(0, 1.0)
    ax2.set_ylim(0, 1.05)
    ax2.set_xticks([0.1, 0.5, 0.9])
    ax2.set_xticklabels(['pI 3 (acidic)', 'pI 6.5', 'pI 10 (basic)'], fontsize=6.4, color=A_SLATE)
    ax2.set_yticks([0.12, 0.46, 0.80])
    ax2.set_yticklabels(['Low\n15 kDa', 'Mid\n50 kDa', 'High\n120 kDa'], fontsize=6.2, color=A_SLATE)
    ax2.set_title('2D-PAGE (IEF × SDS-PAGE)', fontsize=8.8, fontweight='bold', color=T_DARK, pad=6)
    ax2.spines['top'].set_visible(False)
    ax2.spines['right'].set_visible(False)
    ax2.spines['left'].set_visible(False)
    ax2.spines['bottom'].set_visible(False)
    ax2.tick_params(length=0)

    import io
    buf = io.StringIO()
    fig.savefig(buf, format='svg')
    plt.close(fig)
    svg = buf.getvalue()
    return svg[svg.index('<svg'):]


def make_beer_lambert_uv() -> str:
    """UV absorption spectra: DNA (260 nm) vs Protein Trp/Tyr/Phe (280 nm)."""
    fig, ax = plt.subplots(figsize=(6.8, 2.35), dpi=120)
    fig.patch.set_facecolor('#FFFFFF')
    plt.subplots_adjust(left=0.08, right=0.97, top=0.88, bottom=0.22)
    lam = np.linspace(230, 320, 400)
    dna = 1.00 * np.exp(-0.5 * ((lam - 260) / 14.5) ** 2) + 0.10 * np.exp(-0.5 * ((lam - 230) / 10) ** 2)
    protein = 0.58 * np.exp(-0.5 * ((lam - 280) / 11.0) ** 2) + 0.14 * np.exp(-0.5 * ((lam - 258) / 8.0) ** 2)
    protein += 0.25 * np.exp(-0.5 * ((lam - 228) / 7.5) ** 2)

    ax.plot(lam, dna, color=A_BLUE, lw=2.0, label='DNA / RNA (bases, pi-pi*)')
    ax.fill_between(lam, dna, color=A_BLUE, alpha=0.09)
    ax.plot(lam, protein, color=T_DARK, lw=2.0, label='Protein (Trp > Tyr >> Phe)')
    ax.fill_between(lam, protein, color=T_DARK, alpha=0.10)

    ax.axvline(260, color=A_BLUE, ls='--', lw=1.0, alpha=0.8)
    ax.axvline(280, color=T_DARK, ls='--', lw=1.0, alpha=0.8)
    ax.text(260, 1.06, '260 nm (Nucleic acid)', fontsize=7.0, ha='center', color=A_BLUE, fontweight='bold')
    ax.text(282, 0.72, '280 nm (Trp 5500, Tyr 1490)', fontsize=6.6, ha='left', color=T_DARK, fontweight='bold')
    ax.text(232, 0.54, 'Peptide bond', fontsize=6.2, ha='left', color=A_SLATE)
    ax.set_xlim(230, 320)
    ax.set_ylim(0, 1.24)
    ax.set_xticks([230, 240, 260, 280, 300, 320])
    ax.set_xlabel('Wavelength lambda (nm)', fontsize=7.6, color=A_SLATE)
    ax.set_ylabel('Relative Absorbance (AU)', fontsize=7.6, color=A_SLATE)
    ax.spines['top'].set_visible(False)
    ax.spines['right'].set_visible(False)
    ax.grid(color='#E2E8F0', lw=0.6)
    ax.tick_params(labelsize=6.8, colors=A_SLATE)
    ax.legend(loc='upper right', fontsize=6.8, frameon=True, facecolor='#FFFFFF', edgecolor='#CBD5E1')
    import io
    buf = io.StringIO()
    fig.savefig(buf, format='svg')
    plt.close(fig)
    svg = buf.getvalue()
    return svg[svg.index('<svg'):]


def make_elisa_types() -> str:
    """4-panel labeled SVG comparing Direct, Indirect, Sandwich, and Competitive ELISA."""
    return '''<svg viewBox="0 0 640 205" role="img" aria-label="Four types of ELISA: Direct, Indirect, Sandwich, and Competitive">
  <rect x="2" y="2" width="636" height="201" rx="8" fill="#F0FDFA" stroke="#0F766E" stroke-width="1.2"/>

  <!-- Panel 1: Direct -->
  <g transform="translate(12,12)">
    <rect x="0" y="0" width="146" height="181" rx="6" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.1"/>
    <rect x="0" y="0" width="146" height="24" rx="6" fill="#0F766E"/>
    <rect x="0" y="14" width="146" height="10" fill="#0F766E"/>
    <text x="73" y="15.5" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">1. Direct ELISA</text>
    <!-- Well bottom -->
    <path d="M 22,128 L 22,140 L 124,140 L 124,128" fill="none" stroke="#334155" stroke-width="2.2"/>
    <!-- Immobilized Antigen -->
    <circle cx="52" cy="130" r="8" fill="#0D9488"/>
    <circle cx="94" cy="130" r="8" fill="#0D9488"/>
    <text x="52" y="132.5" font-size="6.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Ag</text>
    <text x="94" y="132.5" font-size="6.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Ag</text>
    <!-- Primary Ab + Enzyme -->
    <path d="M 52,122 L 52,102 M 52,102 L 42,92 M 52,102 L 62,92" fill="none" stroke="#1D4ED8" stroke-width="2.2"/>
    <path d="M 94,122 L 94,102 M 94,102 L 84,92 M 94,102 L 104,92" fill="none" stroke="#1D4ED8" stroke-width="2.2"/>
    <!-- Enzyme starburst -->
    <circle cx="52" cy="79" r="9" fill="#FDE68A" stroke="#B45309" stroke-width="1.2"/>
    <text x="52" y="81.5" font-size="6.8" font-weight="700" fill="#92400E" text-anchor="middle">E</text>
    <circle cx="94" cy="79" r="9" fill="#FDE68A" stroke="#B45309" stroke-width="1.2"/>
    <text x="94" y="81.5" font-size="6.8" font-weight="700" fill="#92400E" text-anchor="middle">E</text>
    <text x="73" y="54" font-size="6.8" font-weight="700" fill="#B45309" text-anchor="middle">Substrate → Color (↑ Ag)</text>
    <text x="73" y="157" font-size="6.8" font-weight="700" fill="#115E59" text-anchor="middle">1° Ab directly labeled</text>
    <text x="73" y="169" font-size="6.4" fill="#64748B" text-anchor="middle">Fast · less sensitive</text>
  </g>

  <!-- Panel 2: Indirect -->
  <g transform="translate(168,12)">
    <rect x="0" y="0" width="146" height="181" rx="6" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.1"/>
    <rect x="0" y="0" width="146" height="24" rx="6" fill="#0D9488"/>
    <rect x="0" y="14" width="146" height="10" fill="#0D9488"/>
    <text x="73" y="15.5" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">2. Indirect ELISA</text>
    <!-- Well -->
    <path d="M 22,128 L 22,140 L 124,140 L 124,128" fill="none" stroke="#334155" stroke-width="2.2"/>
    <circle cx="73" cy="130" r="8" fill="#0D9488"/>
    <text x="73" y="132.5" font-size="6.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Ag</text>
    <!-- 1° Ab (unlabeled) -->
    <path d="M 73,122 L 73,102 M 73,102 L 62,92 M 73,102 L 84,92" fill="none" stroke="#1D4ED8" stroke-width="2.2"/>
    <text x="103" y="109" font-size="6.3" fill="#1D4ED8" font-weight="700">1° Ab</text>
    <!-- Two 2° Abs + Enzyme (signal amplification!) -->
    <path d="M 62,92 L 49,78 M 49,78 L 40,70 M 49,78 L 56,67" fill="none" stroke="#C2410C" stroke-width="1.9"/>
    <path d="M 84,92 L 97,78 M 97,78 L 90,67 M 97,78 L 106,70" fill="none" stroke="#C2410C" stroke-width="1.9"/>
    <circle cx="42" cy="60" r="8" fill="#FDE68A" stroke="#B45309" stroke-width="1.1"/>
    <text x="42" y="62.5" font-size="6.5" font-weight="700" fill="#92400E" text-anchor="middle">E</text>
    <circle cx="104" cy="60" r="8" fill="#FDE68A" stroke="#B45309" stroke-width="1.1"/>
    <text x="104" y="62.5" font-size="6.5" font-weight="700" fill="#92400E" text-anchor="middle">E</text>
    <text x="73" y="42" font-size="6.8" font-weight="700" fill="#C2410C" text-anchor="middle">2° Ab–E (amplified!)</text>
    <text x="73" y="157" font-size="6.8" font-weight="700" fill="#115E59" text-anchor="middle">Detects serum Ab (HIV)</text>
    <text x="73" y="169" font-size="6.4" fill="#64748B" text-anchor="middle">Higher sensitivity</text>
  </g>

  <!-- Panel 3: Sandwich -->
  <g transform="translate(324,12)">
    <rect x="0" y="0" width="146" height="181" rx="6" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.1"/>
    <rect x="0" y="0" width="146" height="24" rx="6" fill="#115E59"/>
    <rect x="0" y="14" width="146" height="10" fill="#115E59"/>
    <text x="73" y="15.5" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">3. Sandwich ELISA</text>
    <!-- Well -->
    <path d="M 22,128 L 22,140 L 124,140 L 124,128" fill="none" stroke="#334155" stroke-width="2.2"/>
    <!-- Capture Ab -->
    <path d="M 73,139 L 73,121 M 73,121 L 63,112 M 73,121 L 83,112" fill="none" stroke="#115E59" stroke-width="2.2"/>
    <text x="108" y="128" font-size="6.1" fill="#115E59" font-weight="700">Capture</text>
    <!-- Antigen sandwiched -->
    <circle cx="73" cy="102" r="9.5" fill="#0D9488"/>
    <text x="73" y="104.5" font-size="6.8" font-weight="700" fill="#FFFFFF" text-anchor="middle">Ag</text>
    <!-- Detection Ab + Enzyme -->
    <path d="M 73,92 L 73,74 M 73,74 L 63,64 M 73,74 L 83,64" fill="none" stroke="#1D4ED8" stroke-width="2.2"/>
    <text x="110" y="79" font-size="6.1" fill="#1D4ED8" font-weight="700">Detect</text>
    <circle cx="73" cy="52" r="8.5" fill="#FDE68A" stroke="#B45309" stroke-width="1.2"/>
    <text x="73" y="54.5" font-size="6.6" font-weight="700" fill="#92400E" text-anchor="middle">E</text>
    <text x="73" y="37" font-size="6.7" font-weight="700" fill="#B45309" text-anchor="middle">2 epitopes required</text>
    <text x="73" y="157" font-size="6.8" font-weight="700" fill="#115E59" text-anchor="middle">Most specific · ↑ signal</text>
    <text x="73" y="169" font-size="6.4" fill="#64748B" text-anchor="middle">Quantitative (cytokines)</text>
  </g>

  <!-- Panel 4: Competitive -->
  <g transform="translate(480,12)">
    <rect x="0" y="0" width="146" height="181" rx="6" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.1"/>
    <rect x="0" y="0" width="146" height="24" rx="6" fill="#B45309"/>
    <rect x="0" y="14" width="146" height="10" fill="#B45309"/>
    <text x="73" y="15.5" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">4. Competitive ELISA</text>
    <!-- Well -->
    <path d="M 22,128 L 22,140 L 124,140 L 124,128" fill="none" stroke="#334155" stroke-width="2.2"/>
    <!-- Capture Ab -->
    <path d="M 48,139 L 48,119 M 48,119 L 39,110 M 48,119 L 57,110" fill="none" stroke="#115E59" stroke-width="2.2"/>
    <path d="M 98,139 L 98,119 M 98,119 L 89,110 M 98,119 L 107,110" fill="none" stroke="#115E59" stroke-width="2.2"/>
    <!-- Free sample Ag vs labeled Ag* -->
    <circle cx="48" cy="100" r="8" fill="#0D9488"/>
    <text x="48" y="102.5" font-size="6.2" font-weight="700" fill="#FFFFFF" text-anchor="middle">Ag</text>
    <circle cx="98" cy="100" r="8" fill="#FDE68A" stroke="#B45309" stroke-width="1.2"/>
    <text x="98" y="102.5" font-size="5.9" font-weight="700" fill="#92400E" text-anchor="middle">Ag*</text>
    <text x="73" y="68" font-size="7.2" font-weight="700" fill="#C2410C" text-anchor="middle">Signal ∝ 1 / [Ag]</text>
    <text x="73" y="81" font-size="6.2" fill="#475569" text-anchor="middle">Small haptens (hormones)</text>
    <text x="73" y="51" font-size="6.6" fill="#92400E" text-anchor="middle">Sample Ag competes w/ Ag*</text>
    <text x="73" y="157" font-size="6.8" font-weight="700" fill="#92400E" text-anchor="middle">Inverse readout curve</text>
    <text x="73" y="169" font-size="6.4" fill="#64748B" text-anchor="middle">1 epitope sufficient</text>
  </g>
</svg>'''


def make_facs_plot() -> str:
    """2-panel deterministic FACS plot: FSC vs SSC leukocyte gating + 4-quadrant Annexin V/PI dot plot."""
    rng = np.random.default_rng(42)
    fig, (ax1, ax2) = plt.subplots(1, 2, figsize=(7.4, 2.65), dpi=120)
    fig.patch.set_facecolor('#FFFFFF')
    plt.subplots_adjust(left=0.08, right=0.97, top=0.83, bottom=0.19, wspace=0.28)

    # Panel 1: FSC vs SSC
    lymph_x = rng.normal(2.6, 0.35, 160)
    lymph_y = rng.normal(2.2, 0.32, 160)
    mono_x = rng.normal(5.3, 0.45, 120)
    mono_y = rng.normal(4.3, 0.42, 120)
    gran_x = rng.normal(7.1, 0.52, 170)
    gran_y = rng.normal(7.2, 0.58, 170)
    deb_x = rng.normal(1.2, 0.28, 70)
    deb_y = rng.normal(1.1, 0.28, 70)

    ax1.scatter(deb_x, deb_y, s=6, color='#94A3B8', alpha=0.55)
    ax1.scatter(lymph_x, lymph_y, s=7, color=T_DARK, alpha=0.65)
    ax1.scatter(mono_x, mono_y, s=7, color=A_BLUE, alpha=0.60)
    ax1.scatter(gran_x, gran_y, s=7, color=A_AMBER, alpha=0.60)

    ax1.add_patch(Ellipse((2.6, 2.2), 1.9, 1.7, fill=False, edgecolor=T_DARK, lw=1.2, ls='--'))
    ax1.add_patch(Ellipse((5.3, 4.3), 2.3, 2.1, fill=False, edgecolor=A_BLUE, lw=1.2, ls='--'))
    ax1.add_patch(Ellipse((7.1, 7.2), 2.7, 2.9, fill=False, edgecolor=A_AMBER, lw=1.2, ls='--'))

    ax1.text(2.6, 3.4, 'Lymphocytes', fontsize=6.4, ha='center', color=T_DARK, fontweight='bold')
    ax1.text(5.3, 5.7, 'Monocytes', fontsize=6.4, ha='center', color=A_BLUE, fontweight='bold')
    ax1.text(6.9, 9.0, 'Granulocytes', fontsize=6.4, ha='center', color=A_AMBER, fontweight='bold')
    ax1.text(1.4, 0.45, 'Debris', fontsize=5.8, ha='center', color=A_MUTED)

    ax1.set_xlim(0, 9.8)
    ax1.set_ylim(0, 9.8)
    ax1.set_xlabel('FSC — Forward Scatter (cell size)', fontsize=7.4, color=A_SLATE)
    ax1.set_ylabel('SSC — Side Scatter (granularity)', fontsize=7.4, color=A_SLATE)
    ax1.set_title('Flow Cytometry: FSC vs SSC', fontsize=8.8, fontweight='bold', color=T_DARK, pad=6)
    ax1.spines['top'].set_visible(False)
    ax1.spines['right'].set_visible(False)
    ax1.tick_params(labelsize=6.5, colors=A_SLATE)

    # Panel 2: 4-quadrant Annexin V-FITC / PI apoptosis dot plot (log-like axes 0..4)
    q_ll_x, q_ll_y = rng.normal(0.9, 0.25, 220), rng.normal(0.85, 0.24, 220)   # Live
    q_lr_x, q_lr_y = rng.normal(3.0, 0.28, 120), rng.normal(0.9, 0.25, 120)    # Early apoptotic
    q_ur_x, q_ur_y = rng.normal(3.0, 0.28, 95), rng.normal(3.0, 0.28, 95)      # Late apoptotic
    q_ul_x, q_ul_y = rng.normal(0.9, 0.25, 45), rng.normal(3.0, 0.26, 45)      # Necrotic

    ax2.scatter(q_ll_x, q_ll_y, s=7, color=T_MID, alpha=0.65)
    ax2.scatter(q_lr_x, q_lr_y, s=7, color=A_AMBER, alpha=0.65)
    ax2.scatter(q_ur_x, q_ur_y, s=7, color=A_CORAL, alpha=0.65)
    ax2.scatter(q_ul_x, q_ul_y, s=7, color=A_SLATE, alpha=0.60)

    ax2.axvline(2.0, color='#334155', lw=1.1, ls='--')
    ax2.axhline(2.0, color='#334155', lw=1.1, ls='--')

    # Single-line quadrant labels placed cleanly outside dot clusters
    ax2.text(1.0, -0.05, 'LL: Live (- / -)', fontsize=5.9, ha='center', color=T_DARK, fontweight='bold')
    ax2.text(3.0, -0.05, 'LR: Early (AnnV+ / PI-)', fontsize=5.8, ha='center', color=A_AMBER, fontweight='bold')
    ax2.text(3.0, 3.82, 'UR: Late (AnnV+ / PI+)', fontsize=5.8, ha='center', color=A_CORAL, fontweight='bold')
    ax2.text(1.0, 3.82, 'UL: Necrotic (AnnV- / PI+)', fontsize=5.8, ha='center', color=A_SLATE, fontweight='bold')

    ax2.set_xlim(0, 4.0)
    ax2.set_ylim(-0.35, 4.18)
    ax2.set_xticks([0.5, 1.5, 2.5, 3.5])
    ax2.set_xticklabels(['10¹', '10²', '10³', '10⁴'], fontsize=6.4, color=A_SLATE)
    ax2.set_yticks([0.5, 1.5, 2.5, 3.5])
    ax2.set_yticklabels(['10¹', '10²', '10³', '10⁴'], fontsize=6.4, color=A_SLATE)
    ax2.set_xlabel('Annexin V–FITC fluorescence', fontsize=7.4, color=A_SLATE)
    ax2.set_ylabel('Propidium Iodide (PI)', fontsize=7.4, color=A_SLATE)
    ax2.set_title('4-Quadrant Apoptosis Plot', fontsize=8.8, fontweight='bold', color=T_DARK, pad=6)
    ax2.spines['top'].set_visible(False)
    ax2.spines['right'].set_visible(False)

    import io
    buf = io.StringIO()
    fig.savefig(buf, format='svg')
    plt.close(fig)
    svg = buf.getvalue()
    return svg[svg.index('<svg'):]


def flatten_g_translates(svg: str) -> str:
    """Apply simple <g transform="translate(dx,dy)"> to child SVG element coordinates
    so naive DOM/SVG linters that ignore <g> transforms compute exact global bboxes."""
    import xml.etree.ElementTree as ET
    import re
    ET.register_namespace('', 'http://www.w3.org/2000/svg')
    root = ET.fromstring(svg)

    def shift_path(d: str, dx: float, dy: float) -> str:
        # Handle M/L/Q/C commands with absolute coordinates (our hand-crafted SVGs use only absolute)
        tokens = re.findall(r'[MLQZmlqz]|-?\d+(?:\.\d+)?', d)
        out = []
        cmd = ''
        i = 0
        while i < len(tokens):
            tok = tokens[i]
            if tok.isalpha():
                cmd = tok
                out.append(tok)
                i += 1
            elif cmd in ('M', 'L'):
                x, y = float(tokens[i]) + dx, float(tokens[i + 1]) + dy
                out.append(f'{x:g},{y:g}')
                i += 2
            elif cmd == 'Q':
                x1, y1 = float(tokens[i]) + dx, float(tokens[i + 1]) + dy
                x2, y2 = float(tokens[i + 2]) + dx, float(tokens[i + 3]) + dy
                out.append(f'{x1:g},{y1:g} {x2:g},{y2:g}')
                i += 4
            elif cmd == 'Z' or cmd == 'z':
                i += 1
            else:
                out.append(tok)
                i += 1
        return ' '.join(out)

    def shift_points(pts: str, dx: float, dy: float) -> str:
        pairs = re.findall(r'(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)', pts)
        return ' '.join(f'{float(x)+dx:g},{float(y)+dy:g}' for x, y in pairs)

    def walk(elem, tx=0.0, ty=0.0):
        new_children = []
        for child in list(elem):
            tag = child.tag.split('}')[-1]
            tr = child.attrib.get('transform', '')
            m = re.match(r'^\s*translate\(\s*(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)\s*\)\s*$', tr)
            if tag == 'g' and m:
                dx, dy = float(m.group(1)), float(m.group(2))
                for sub in walk(child, tx + dx, ty + dy):
                    new_children.append(sub)
            else:
                if tag in ('rect', 'text'):
                    if 'x' in child.attrib:
                        child.attrib['x'] = f'{float(child.attrib["x"]) + tx:g}'
                    if 'y' in child.attrib:
                        child.attrib['y'] = f'{float(child.attrib["y"]) + ty:g}'
                elif tag in ('circle', 'ellipse'):
                    if 'cx' in child.attrib:
                        child.attrib['cx'] = f'{float(child.attrib["cx"]) + tx:g}'
                    if 'cy' in child.attrib:
                        child.attrib['cy'] = f'{float(child.attrib["cy"]) + ty:g}'
                elif tag == 'line':
                    for k in ('x1', 'x2'):
                        child.attrib[k] = f'{float(child.attrib[k]) + tx:g}'
                    for k in ('y1', 'y2'):
                        child.attrib[k] = f'{float(child.attrib[k]) + ty:g}'
                elif tag == 'path' and 'd' in child.attrib:
                    child.attrib['d'] = shift_path(child.attrib['d'], tx, ty)
                elif tag in ('polygon', 'polyline') and 'points' in child.attrib:
                    child.attrib['points'] = shift_points(child.attrib['points'], tx, ty)
                new_children.append(child)
        return new_children

    children = walk(root, 0.0, 0.0)
    for c in list(root):
        root.remove(c)
    for c in children:
        root.append(c)
    return ET.tostring(root, encoding='unicode')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    microscopy_compare = flatten_g_translates(make_microscopy_compare())
    centrifugation_plot = flatten_g_translates(make_centrifugation_plot())
    chrom_elution = make_chrom_elution()
    sds_page_plot = make_sds_page_plot()
    beer_lambert_uv = make_beer_lambert_uv()
    elisa_types = flatten_g_translates(make_elisa_types())
    facs_plot = make_facs_plot()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-techniques.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_tech_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const microscopyCompare = fig({js_str(microscopy_compare)}, String.raw`Ray/electron paths & resolution limits: light/fluorescence/confocal ($d \\approx 180\\text{{–}}200\\,\\text{{nm}}$) vs SEM ($1\\text{{–}}10\\,\\text{{nm}}$) vs TEM ($0.1\\text{{–}}0.2\\,\\text{{nm}}$)`)\n")
        f.write(f"export const centrifugationPlot = fig({js_str(centrifugation_plot)}, String.raw`Differential ($\\uparrow g$ stepwise pellets) vs Rate-Zonal (size/shape, stop before pelleting) vs Isopycnic (buoyant density equilibrium in CsCl)`)\n")
        f.write(f"export const chromElution = fig({js_str(chrom_elution)}, String.raw`Elution profiles: SEC elutes largest molecules first near $V_0$; IEX separates by net charge with salt gradient; Affinity captures target specifically`)\n")
        f.write(f"export const sdsPagePlot = fig({js_str(sds_page_plot)}, String.raw`SDS-PAGE: linear $\\log_{{10}}(\\text{{MW}})$ vs $R_f$ calibration curve (left) and 2D-PAGE resolving isoforms/PTMs by pI then MW (right)`)\n")
        f.write(f"export const beerLambertUV = fig({js_str(beer_lambert_uv)}, String.raw`UV absorption spectra: nucleic acids peak at $260\\,\\text{{nm}}$ (bases); proteins peak at $280\\,\\text{{nm}}$ (Trp $\\varepsilon \\approx 5500$, Tyr $\\varepsilon \\approx 1490\\,\\text{{M}}^{{-1}}\\text{{cm}}^{{-1}}$)`)\n")
        f.write(f"export const elisaTypes = fig({js_str(elisa_types)}, String.raw`ELISA formats: Direct (fast), Indirect (amplified serum Ab detection), Sandwich (2 epitopes, highest specificity), Competitive (signal $\\propto 1/[\\text{{Ag}}]$)`)\n")
        f.write(f"export const facsPlot = fig({js_str(facs_plot)}, String.raw`Flow cytometry: FSC (size) vs SSC (granularity) gates leukocytes (left); Annexin V–FITC vs PI distinguishes live, apoptotic & necrotic cells (right)`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
