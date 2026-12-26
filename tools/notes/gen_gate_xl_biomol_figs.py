#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Biochemistry Ch 01:
Biomolecules (theme: 'teal').
Outputs: tools/notes/sheets/gate_xl/figs/bio-biomolecules.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('W', 'Water, pH\n& Buffers\n(6 PYQs)')
    f.node('AA', 'Amino Acids\n& Proteins\n(33 PYQs)', highlight=True)
    f.node('PF', 'Protein\nFolding\n(3 PYQs)')
    f.node('CB', 'Carbohydrates\nMono · Di · Poly\n(18 PYQs)', highlight=True)
    f.node('LP', 'Lipids &\nMembranes\n(3 PYQs)')
    f.node('NA', 'Nucleic Acids\nDNA · RNA\n(8 PYQs)')
    f.node('VC', 'Vitamins &\nCoenzymes\n(8 PYQs)')
    f.edge('W', 'AA', 'pKa / pI')
    f.edge('AA', 'PF', 'φ, ψ / ΔG')
    f.edge('W', 'CB', 'H-bonds')
    f.edge('W', 'LP', 'hydrophobic')
    f.edge('CB', 'NA', 'ribose/deoxy')
    f.edge('AA', 'VC', 'holoenzyme')
    return f.to_svg(aria_label='GATE XL Biomolecules chapter concept map')


def make_titration_curve() -> str:
    pc = PlotCanvas(theme='teal', width_in=4.3, height_in=2.7, xlabel='Equivalents of OH⁻ added', ylabel='pH')
    ax = pc.ax

    # Exact Henderson-Hasselbalch inverse: eq(pH) = sum_i 1/(1 + 10^(pKi - pH))
    ph_grid = np.linspace(0.5, 12.8, 500)

    # Glycine: pK1 = 2.34, pK2 = 9.60, pI = 5.97
    eq_gly = 1 / (1 + 10 ** (2.34 - ph_grid)) + 1 / (1 + 10 ** (9.60 - ph_grid))
    ax.plot(eq_gly, ph_grid, color='#0F6E6E', lw=2.0, label='Glycine (diprotic, pI = 5.97)')

    # Histidine: pK1 = 1.82, pKR = 6.00, pK2 = 9.17, pI = 7.59
    eq_his = (
        1 / (1 + 10 ** (1.82 - ph_grid))
        + 1 / (1 + 10 ** (6.00 - ph_grid))
        + 1 / (1 + 10 ** (9.17 - ph_grid))
    )
    ax.plot(eq_his, ph_grid, color='#C2592A', lw=1.8, ls='--', label='Histidine (triprotic, pI = 7.59)')

    # Shaded buffer zones for Glycine (pK1 ± 1, pK2 ± 1)
    ax.axhspan(1.34, 3.34, color='#0F6E6E', alpha=0.09)
    ax.axhspan(8.60, 10.60, color='#0F6E6E', alpha=0.09)
    ax.text(2.96, 2.34, 'Buffer pK₁±1', fontsize=5.8, color='#0A4D4D', va='center', ha='right')
    ax.text(2.96, 9.60, 'Buffer pK₂±1', fontsize=5.8, color='#0A4D4D', va='center', ha='right')

    # Key points: Glycine
    ax.scatter([0.5, 1.0, 1.5], [2.34, 5.97, 9.60], color='#0F6E6E', s=24, zorder=6)
    ax.text(0.14, 3.55, 'pK₁=2.34', fontsize=6.0, fontweight='bold', color='#0A4D4D')
    ax.text(0.20, 6.45, 'pI=5.97', fontsize=6.2, fontweight='bold', color='#0A4D4D')
    ax.text(0.95, 10.75, 'pK₂=9.60', fontsize=6.0, fontweight='bold', color='#0A4D4D')

    # Key points: Histidine
    ax.scatter([1.5, 2.0, 2.5], [6.00, 7.59, 9.17], color='#C2592A', s=22, zorder=6)
    ax.text(1.58, 5.15, 'pKʀ=6.0', fontsize=5.9, fontweight='bold', color='#9A3E18')
    ax.text(2.10, 7.38, 'pI=7.59', fontsize=6.0, fontweight='bold', color='#9A3E18')

    # Species annotations for Glycine
    ax.text(0.08, 0.9, '+1', fontsize=6.2, fontweight='bold', color='#0A4D4D')
    ax.text(1.06, 5.3, '0 (zwitterion)', fontsize=5.7, color='#0A4D4D')
    ax.text(1.88, 11.4, '−1', fontsize=6.2, fontweight='bold', color='#0A4D4D')

    ax.set_xlim(0, 3.05)
    ax.set_ylim(0.5, 12.6)
    ax.set_xticks([0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0])
    ax.set_yticks([2, 4, 6, 8, 10, 12])
    ax.legend(loc='upper left', fontsize=6.0, frameon=True, facecolor='#FFFFFF', edgecolor='#C9DCDC')
    return pc.to_svg(aria_label='Titration curves of glycine and histidine showing pK1, pKR, pK2, pI and buffer zones')


def make_ramachandran_plot() -> str:
    pc = PlotCanvas(theme='teal', width_in=3.8, height_in=3.0, xlabel='φ (degrees)', ylabel='ψ (degrees)')
    ax = pc.ax

    from matplotlib.patches import Ellipse, FancyBboxPatch

    # Antiparallel beta-sheet region
    ax.add_patch(FancyBboxPatch((-165, 108), 75, 58, boxstyle='round,pad=4,rounding_size=14',
                                facecolor='#0F6E6E', alpha=0.22, edgecolor='#0F6E6E', lw=1.1))
    # Parallel beta-sheet (slightly lower psi)
    ax.add_patch(FancyBboxPatch((-145, 92), 55, 38, boxstyle='round,pad=3,rounding_size=12',
                                facecolor='#2A8C8C', alpha=0.22, edgecolor='#0A4D4D', lw=0.9, ls='--'))
    # Collagen triple helix (PPII-like)
    ax.add_patch(Ellipse((-51, 153), 38, 32, facecolor='#3B5B8C', alpha=0.26, edgecolor='#3B5B8C', lw=1.1))
    # Right-handed alpha-helix
    ax.add_patch(Ellipse((-57, -47), 44, 42, facecolor='#C2592A', alpha=0.28, edgecolor='#C2592A', lw=1.2))
    # Left-handed alpha-helix
    ax.add_patch(Ellipse((57, 47), 34, 34, facecolor='#6E5A8A', alpha=0.26, edgecolor='#6E5A8A', lw=1.1))

    # Exact canonical dots
    pts = [
        (-57, -47, 'α-helix (R)', (-57, -92), '#9A3E18'),
        (-139, 135, 'β antiparallel', (-128, 170), '#0A4D4D'),
        (-119, 113, 'β parallel', (-128, 72), '#0A4D4D'),
        (-51, 153, 'Collagen', (-5, 153), '#26426B'),
        (57, 47, 'α-helix (L)', (68, 86), '#4D3B68'),
    ]
    for x, y, lbl, (tx, ty), col in pts:
        ax.scatter([x], [y], color=col, s=26, zorder=6)
        ax.text(tx, ty, lbl, fontsize=5.8, fontweight='bold', color=col, ha='center', va='center')

    ax.axhline(0, color='#7D9499', lw=0.7, ls=':')
    ax.axvline(0, color='#7D9499', lw=0.7, ls=':')
    ax.text(105, -135, 'Forbidden (Gly OK)', fontsize=5.6, color='#6B7D82',
            ha='center', va='center', bbox=dict(boxstyle='round,pad=0.3', fc='#F7FAFA', ec='#C5D6D6', lw=0.7))

    ax.set_xlim(-180, 180)
    ax.set_ylim(-180, 180)
    ax.set_xticks([-180, -120, -60, 0, 60, 120, 180])
    ax.set_yticks([-180, -120, -60, 0, 60, 120, 180])
    return pc.to_svg(aria_label='Ramachandran plot of phi and psi angles for secondary structures')


def make_peptide_bond() -> str:
    return '''<svg viewBox="0 0 380 185" role="img" aria-label="Planar trans peptide bond with partial double bond character and phi psi angles">
  <!-- Rigid peptide plane box -->
  <rect x="96" y="34" width="188" height="106" rx="8" fill="#E6F4F4" stroke="#0F6E6E" stroke-width="1.4" stroke-dasharray="5,3"/>
  <text x="190" y="24" font-size="9.5" font-weight="bold" fill="#0A4D4D" text-anchor="middle">Rigid Planar Amide Unit (ω = 180° trans)</text>

  <!-- Backbone bonds -->
  <!-- Cα1 to C -->
  <line x1="56" y1="92" x2="132" y2="92" stroke="#1B2A2F" stroke-width="2.1"/>
  <!-- C=O (partial double) -->
  <line x1="129" y1="88" x2="129" y2="48" stroke="#1B2A2F" stroke-width="2.0"/>
  <line x1="135" y1="88" x2="135" y2="48" stroke="#C2592A" stroke-width="1.3" stroke-dasharray="3,2"/>
  <!-- C-N peptide bond (partial double) -->
  <line x1="132" y1="90" x2="238" y2="90" stroke="#0F6E6E" stroke-width="2.5"/>
  <line x1="132" y1="96" x2="238" y2="96" stroke="#C2592A" stroke-width="1.4" stroke-dasharray="4,2"/>
  <!-- N-H -->
  <line x1="238" y1="92" x2="238" y2="126" stroke="#1B2A2F" stroke-width="1.9"/>
  <!-- N to Cα2 -->
  <line x1="238" y1="92" x2="320" y2="92" stroke="#1B2A2F" stroke-width="2.1"/>
  <!-- Stubs for R groups / chain continuation -->
  <line x1="56" y1="92" x2="24" y2="112" stroke="#5C6F73" stroke-width="1.5"/>
  <line x1="56" y1="92" x2="56" y2="132" stroke="#5C6F73" stroke-width="1.5"/>
  <line x1="320" y1="92" x2="352" y2="72" stroke="#5C6F73" stroke-width="1.5"/>
  <line x1="320" y1="92" x2="320" y2="52" stroke="#5C6F73" stroke-width="1.5"/>

  <!-- Atom badges -->
  <circle cx="56" cy="92" r="14" fill="#FFFFFF" stroke="#0A4D4D" stroke-width="1.6"/>
  <text x="56" y="96" font-size="10.5" font-weight="bold" fill="#0A4D4D" text-anchor="middle">Cα₁</text>
  <text x="56" y="146" font-size="9.5" font-weight="bold" fill="#5C6F73" text-anchor="middle">R₁</text>
  <text x="19" y="122" font-size="8.8" fill="#5C6F73" text-anchor="middle">N</text>

  <circle cx="132" cy="92" r="12" fill="#FFFFFF" stroke="#1B2A2F" stroke-width="1.5"/>
  <text x="132" y="96" font-size="10.5" font-weight="bold" fill="#1B2A2F" text-anchor="middle">C</text>

  <circle cx="132" cy="48" r="11" fill="#FFF3EE" stroke="#C2592A" stroke-width="1.5"/>
  <text x="132" y="52" font-size="10.5" font-weight="bold" fill="#C2592A" text-anchor="middle">O</text>
  <text x="150" y="45" font-size="8.2" fill="#C2592A">δ−</text>

  <circle cx="238" cy="92" r="12" fill="#FFFFFF" stroke="#3B5B8C" stroke-width="1.5"/>
  <text x="238" y="96" font-size="10.5" font-weight="bold" fill="#3B5B8C" text-anchor="middle">N</text>
  <text x="254" y="83" font-size="8.2" fill="#3B5B8C">δ+</text>

  <circle cx="238" cy="126" r="10" fill="#FFFFFF" stroke="#3B5B8C" stroke-width="1.3"/>
  <text x="238" y="130" font-size="9.5" font-weight="bold" fill="#3B5B8C" text-anchor="middle">H</text>

  <circle cx="320" cy="92" r="14" fill="#FFFFFF" stroke="#0A4D4D" stroke-width="1.6"/>
  <text x="320" y="96" font-size="10.5" font-weight="bold" fill="#0A4D4D" text-anchor="middle">Cα₂</text>
  <text x="320" y="46" font-size="9.5" font-weight="bold" fill="#5C6F73" text-anchor="middle">R₂</text>
  <text x="357" y="68" font-size="8.8" fill="#5C6F73" text-anchor="middle">C'</text>

  <!-- Rotation arrows for psi and phi -->
  <path d="M 78 78 A 14 14 0 1 1 78 106" fill="none" stroke="#C2592A" stroke-width="1.4"/>
  <polygon points="78,106 83,100 74,99" fill="#C2592A"/>
  <text x="80" y="122" font-size="9.8" font-weight="bold" fill="#C2592A" text-anchor="middle">ψ</text>

  <path d="M 296 78 A 14 14 0 1 0 296 106" fill="none" stroke="#0F6E6E" stroke-width="1.4"/>
  <polygon points="296,106 291,100 300,99" fill="#0F6E6E"/>
  <text x="294" y="122" font-size="9.8" font-weight="bold" fill="#0F6E6E" text-anchor="middle">φ</text>

  <!-- Bond length labels -->
  <text x="185" y="112" font-size="8.6" font-weight="bold" fill="#0A4D4D" text-anchor="middle">1.32 Å (~40% double bond)</text>
  <text x="114" y="68" font-size="7.8" fill="#C2592A" text-anchor="end">1.24 Å</text>
  <text x="190" y="160" font-size="8.8" fill="#1B2A2F" text-anchor="middle">Pure C–N single = 1.49 Å  ·  C=N double = 1.27 Å  ·  Resonance: −O–C=N+H</text>
  <text x="190" y="174" font-size="8.2" fill="#5C6F73" text-anchor="middle">No rotation around C–N (trans favored ~1000:1 except X–Pro ~4:1)</text>
</svg>'''


def make_sugar_structures() -> str:
    return '''<svg viewBox="0 0 420 198" role="img" aria-label="Alpha and beta D-glucopyranose Haworth projections and glycosidic linkages">
  <!-- Panel 1: alpha-D-Glucose -->
  <text x="95" y="17" font-size="10" font-weight="bold" fill="#0A4D4D" text-anchor="middle">α-D-Glucopyranose</text>
  <!-- Haworth hexagon -->
  <polygon points="40,68 62,48 118,48 140,68 118,86 62,86" fill="#E6F4F4" stroke="#0F6E6E" stroke-width="1.6"/>
  <line x1="62" y1="86" x2="118" y2="86" stroke="#0A4D4D" stroke-width="2.6"/>
  <!-- Ring O -->
  <circle cx="118" cy="48" r="8" fill="#FFFFFF"/>
  <text x="118" y="52" font-size="9.5" font-weight="bold" fill="#C2592A" text-anchor="middle">O</text>
  <!-- Carbon labels -->
  <text x="148" y="71" font-size="7.2" fill="#5C6F73">C1</text>
  <text x="111" y="96" font-size="7.2" fill="#5C6F73" text-anchor="end">C2</text>
  <text x="58" y="96" font-size="7.2" fill="#5C6F73">C3</text>
  <text x="27" y="71" font-size="7.2" fill="#5C6F73">C4</text>
  <text x="53" y="45" font-size="7.2" fill="#5C6F73">C5</text>
  <!-- C6 CH2OH up -->
  <line x1="62" y1="48" x2="62" y2="30" stroke="#1B2A2F" stroke-width="1.4"/>
  <text x="62" y="27" font-size="7.8" font-weight="bold" fill="#1B2A2F" text-anchor="middle">CH₂OH</text>
  <!-- C1 OH DOWN (alpha) -->
  <line x1="140" y1="68" x2="140" y2="91" stroke="#C2592A" stroke-width="1.9"/>
  <text x="150" y="102" font-size="8.4" font-weight="bold" fill="#C2592A" text-anchor="middle">OH (down)</text>
  <!-- C4 OH down -->
  <line x1="40" y1="68" x2="40" y2="86" stroke="#1B2A2F" stroke-width="1.4"/>
  <text x="35" y="96" font-size="7.4" fill="#1B2A2F" text-anchor="middle">OH</text>
  <text x="95" y="114" font-size="7.8" fill="#0A4D4D" text-anchor="middle">C1–OH trans to C6–CH₂OH</text>

  <!-- Panel 2: beta-D-Glucose -->
  <text x="315" y="17" font-size="10" font-weight="bold" fill="#0A4D4D" text-anchor="middle">β-D-Glucopyranose</text>
  <polygon points="260,68 282,48 338,48 360,68 338,86 282,86" fill="#E6F4F4" stroke="#0F6E6E" stroke-width="1.6"/>
  <line x1="282" y1="86" x2="338" y2="86" stroke="#0A4D4D" stroke-width="2.6"/>
  <circle cx="338" cy="48" r="8" fill="#FFFFFF"/>
  <text x="338" y="52" font-size="9.5" font-weight="bold" fill="#C2592A" text-anchor="middle">O</text>
  <text x="368" y="71" font-size="7.2" fill="#5C6F73">C1</text>
  <text x="342" y="96" font-size="7.2" fill="#5C6F73">C2</text>
  <text x="278" y="96" font-size="7.2" fill="#5C6F73">C3</text>
  <text x="247" y="71" font-size="7.2" fill="#5C6F73">C4</text>
  <text x="273" y="45" font-size="7.2" fill="#5C6F73">C5</text>
  <line x1="282" y1="48" x2="282" y2="30" stroke="#1B2A2F" stroke-width="1.4"/>
  <text x="282" y="27" font-size="7.8" font-weight="bold" fill="#1B2A2F" text-anchor="middle">CH₂OH</text>
  <!-- C1 OH UP (beta) -->
  <line x1="360" y1="68" x2="360" y2="45" stroke="#0F6E6E" stroke-width="1.9"/>
  <text x="368" y="41" font-size="8.6" font-weight="bold" fill="#0F6E6E" text-anchor="middle">OH (up)</text>
  <line x1="260" y1="68" x2="260" y2="86" stroke="#1B2A2F" stroke-width="1.4"/>
  <text x="255" y="96" font-size="7.4" fill="#1B2A2F" text-anchor="middle">OH</text>
  <text x="315" y="114" font-size="7.8" fill="#0A4D4D" text-anchor="middle">C1–OH cis to C6 (all eq in chair)</text>

  <!-- Divider -->
  <line x1="18" y1="126" x2="402" y2="126" stroke="#C5D6D6" stroke-width="1"/>

  <!-- Bottom Left: alpha(1->4) Maltose / Starch -->
  <rect x="18" y="136" width="184" height="54" rx="6" fill="#F8FBFB" stroke="#2A8C8C" stroke-width="1"/>
  <text x="110" y="151" font-size="8.8" font-weight="bold" fill="#0A4D4D" text-anchor="middle">α(1→4) · Maltose / Amylose</text>
  <polygon points="34,167 48,159 74,159 88,167 74,175 48,175" fill="#E6F4F4" stroke="#0F6E6E" stroke-width="1.2"/>
  <polygon points="122,167 136,159 162,159 176,167 162,175 136,175" fill="#E6F4F4" stroke="#0F6E6E" stroke-width="1.2"/>
  <polyline points="88,167 105,179 122,167" fill="none" stroke="#C2592A" stroke-width="1.8"/>
  <circle cx="105" cy="179" r="6" fill="#FFF3EE" stroke="#C2592A" stroke-width="1"/>
  <text x="105" y="182" font-size="7" font-weight="bold" fill="#C2592A" text-anchor="middle">O</text>
  <text x="110" y="187" font-size="7" fill="#5C6F73" text-anchor="middle"></text>
  <text x="61" y="170" font-size="6.8" fill="#0A4D4D" text-anchor="middle">Glc</text>
  <text x="149" y="170" font-size="6.8" fill="#0A4D4D" text-anchor="middle">Glc</text>
  <text x="105" y="162" font-size="6.8" font-weight="bold" fill="#C2592A" text-anchor="middle">helical bend</text>

  <!-- Bottom Right: beta(1->4) Cellobiose / Cellulose -->
  <rect x="218" y="136" width="184" height="54" rx="6" fill="#F8FBFB" stroke="#2A8C8C" stroke-width="1"/>
  <text x="310" y="151" font-size="8.8" font-weight="bold" fill="#0A4D4D" text-anchor="middle">β(1→4) · Cellobiose / Cellulose</text>
  <polygon points="234,167 248,159 274,159 288,167 274,175 248,175" fill="#E6F4F4" stroke="#0F6E6E" stroke-width="1.2"/>
  <polygon points="322,167 336,159 362,159 376,167 362,175 336,175" fill="#E6F4F4" stroke="#0F6E6E" stroke-width="1.2"/>
  <polyline points="288,167 305,158 322,167" fill="none" stroke="#0F6E6E" stroke-width="1.8"/>
  <circle cx="305" cy="158" r="6" fill="#E6F4F4" stroke="#0F6E6E" stroke-width="1"/>
  <text x="305" y="161" font-size="7" font-weight="bold" fill="#0F6E6E" text-anchor="middle">O</text>
  <text x="261" y="170" font-size="6.8" fill="#0A4D4D" text-anchor="middle">Glc</text>
  <text x="349" y="170" font-size="6.8" fill="#0A4D4D" text-anchor="middle">Glc (180°)</text>
  <text x="310" y="185" font-size="6.8" font-weight="bold" fill="#0A4D4D" text-anchor="middle">rigid linear fiber · H-bonded</text>
</svg>'''


def make_folding_funnel() -> str:
    return '''<svg viewBox="0 0 380 185" role="img" aria-label="Protein folding free energy diagram showing unfolded, molten globule, transition state, and native folded state">
  <!-- Axes -->
  <line x1="42" y1="158" x2="360" y2="158" stroke="#1B2A2F" stroke-width="1.5"/>
  <line x1="42" y1="158" x2="42" y2="18" stroke="#1B2A2F" stroke-width="1.5"/>
  <polygon points="42,14 38,23 46,23" fill="#1B2A2F"/>
  <polygon points="364,158 355,154 355,162" fill="#1B2A2F"/>
  <text x="16" y="88" font-size="9.5" font-weight="bold" fill="#0A4D4D" text-anchor="middle" transform="rotate(-90 16 88)">Free Energy (ΔG)</text>
  <text x="200" y="176" font-size="9.2" font-weight="bold" fill="#0A4D4D" text-anchor="middle">Folding Reaction Coordinate (decreasing entropy →)</text>

  <!-- Energy curve: Unfolded -> Molten Globule -> Transition State -> Native Folded -->
  <path d="M 58 64 C 82 64, 96 106, 136 106 C 170 106, 184 34, 218 34 C 254 34, 270 138, 314 138 L 346 138"
        fill="none" stroke="#0F6E6E" stroke-width="2.6"/>

  <!-- Shaded area hint -->
  <path d="M 58 64 C 82 64, 96 106, 136 106 C 170 106, 184 34, 218 34 C 254 34, 270 138, 314 138 L 346 138 L 346 158 L 58 158 Z"
        fill="#0F6E6E" fill-opacity="0.06"/>

  <!-- Dashed activation barrier line -->
  <line x1="136" y1="106" x2="218" y2="106" stroke="#C2592A" stroke-width="1" stroke-dasharray="3,2"/>
  <line x1="218" y1="34" x2="218" y2="106" stroke="#C2592A" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="226" y="72" font-size="8.0" font-weight="bold" fill="#C2592A">ΔG‡</text>

  <!-- State dots -->
  <circle cx="72" cy="64" r="4.5" fill="#5C6F73"/>
  <circle cx="136" cy="106" r="4.5" fill="#3B5B8C"/>
  <circle cx="218" cy="34" r="4.5" fill="#C2592A"/>
  <circle cx="314" cy="138" r="5" fill="#0F6E6E"/>

  <!-- State labels -->
  <rect x="48" y="34" width="66" height="24" rx="4" fill="#FFFFFF" stroke="#5C6F73" stroke-width="0.9"/>
  <text x="81" y="45" font-size="7.8" font-weight="bold" fill="#1B2A2F" text-anchor="middle">Unfolded (U)</text>
  <text x="81" y="54" font-size="6.8" fill="#5C6F73" text-anchor="middle">high ΔG, high S</text>

  <rect x="96" y="114" width="84" height="25" rx="4" fill="#FFFFFF" stroke="#3B5B8C" stroke-width="0.9"/>
  <text x="138" y="125" font-size="7.8" font-weight="bold" fill="#3B5B8C" text-anchor="middle">Molten Globule</text>
  <text x="138" y="135" font-size="6.8" fill="#5C6F73" text-anchor="middle">2° formed, fluid core</text>

  <rect x="180" y="7" width="82" height="21" rx="4" fill="#FFF3EE" stroke="#C2592A" stroke-width="0.9"/>
  <text x="221" y="20" font-size="7.8" font-weight="bold" fill="#C2592A" text-anchor="middle">Transition State (‡)</text>

  <rect x="276" y="106" width="76" height="25" rx="4" fill="#E6F4F4" stroke="#0F6E6E" stroke-width="1"/>
  <text x="314" y="117" font-size="7.8" font-weight="bold" fill="#0A4D4D" text-anchor="middle">Native Folded (N)</text>
  <text x="314" y="127" font-size="6.8" fill="#0A4D4D" text-anchor="middle">global ΔG min</text>
</svg>'''


def make_lipid_bilayer() -> str:
    return '''<svg viewBox="0 0 420 175" role="img" aria-label="Amphipathic phospholipid structure and self-assembly into micelle and lipid bilayer">
  <!-- Single phospholipid -->
  <rect x="10" y="10" width="112" height="154" rx="7" fill="#F7FBFB" stroke="#2A8C8C" stroke-width="1"/>
  <text x="66" y="25" font-size="8.6" font-weight="bold" fill="#0A4D4D" text-anchor="middle">Phospholipid</text>
  <!-- Head -->
  <circle cx="66" cy="54" r="14" fill="#0F6E6E" stroke="#0A4D4D" stroke-width="1.2"/>
  <text x="66" y="57" font-size="7.0" font-weight="bold" fill="#FFFFFF" text-anchor="middle">PO₄⁻</text>
  <text x="66" y="79" font-size="6.9" font-weight="bold" fill="#0A4D4D" text-anchor="middle">Polar Head</text>
  <text x="66" y="88" font-size="6.2" fill="#5C6F73" text-anchor="middle">(hydrophilic)</text>
  <!-- Saturated tail -->
  <line x1="59" y1="68" x2="59" y2="128" stroke="#C2592A" stroke-width="2.2" stroke-linecap="round"/>
  <!-- Unsaturated cis kink tail -->
  <polyline points="73,68 73,94 84,114 78,132" fill="none" stroke="#C2592A" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="90" y="103" font-size="6.2" font-weight="bold" fill="#C2592A">cis</text>
  <text x="90" y="110" font-size="6.2" font-weight="bold" fill="#C2592A">kink</text>
  <text x="66" y="146" font-size="6.9" font-weight="bold" fill="#9A3E18" text-anchor="middle">2 Nonpolar Tails</text>
  <text x="66" y="155" font-size="6.2" fill="#5C6F73" text-anchor="middle">(hydrophobic)</text>

  <!-- Micelle -->
  <rect x="132" y="10" width="122" height="154" rx="7" fill="#F7FBFB" stroke="#2A8C8C" stroke-width="1"/>
  <text x="193" y="25" font-size="8.6" font-weight="bold" fill="#0A4D4D" text-anchor="middle">Micelle (single tail)</text>
  <circle cx="193" cy="84" r="38" fill="#FFF3EE" stroke="none"/>
  <!-- Radiating tails + heads -->
  <g stroke="#C2592A" stroke-width="1.8">
    <line x1="193" y1="84" x2="193" y2="50"/>
    <line x1="193" y1="84" x2="217" y2="60"/>
    <line x1="193" y1="84" x2="227" y2="84"/>
    <line x1="193" y1="84" x2="217" y2="108"/>
    <line x1="193" y1="84" x2="193" y2="118"/>
    <line x1="193" y1="84" x2="169" y2="108"/>
    <line x1="193" y1="84" x2="159" y2="84"/>
    <line x1="193" y1="84" x2="169" y2="60"/>
  </g>
  <g fill="#0F6E6E">
    <circle cx="193" cy="48" r="5.5"/>
    <circle cx="218" cy="59" r="5.5"/>
    <circle cx="229" cy="84" r="5.5"/>
    <circle cx="218" cy="109" r="5.5"/>
    <circle cx="193" cy="120" r="5.5"/>
    <circle cx="168" cy="109" r="5.5"/>
    <circle cx="157" cy="84" r="5.5"/>
    <circle cx="168" cy="59" r="5.5"/>
  </g>
  <text x="193" y="142" font-size="6.8" fill="#1B2A2F" text-anchor="middle">Cone-shaped amphiphiles</text>
  <text x="193" y="153" font-size="6.4" fill="#5C6F73" text-anchor="middle">Soaps, free fatty acids, SDS</text>

  <!-- Bilayer -->
  <rect x="264" y="10" width="146" height="154" rx="7" fill="#F7FBFB" stroke="#2A8C8C" stroke-width="1"/>
  <text x="337" y="25" font-size="8.6" font-weight="bold" fill="#0A4D4D" text-anchor="middle">Bilayer (double tail)</text>
  <text x="337" y="42" font-size="6.5" fill="#3B5B8C" text-anchor="middle">Aqueous exterior (H₂O)</text>
  <!-- Hydrophobic core -->
  <rect x="278" y="59" width="118" height="48" fill="#FFF3EE" rx="3"/>
  <!-- Upper leaflet -->
  <g fill="#0F6E6E">
    <circle cx="288" cy="54" r="5.5"/><circle cx="304" cy="54" r="5.5"/><circle cx="320" cy="54" r="5.5"/>
    <circle cx="336" cy="54" r="5.5"/><circle cx="352" cy="54" r="5.5"/><circle cx="368" cy="54" r="5.5"/><circle cx="384" cy="54" r="5.5"/>
  </g>
  <!-- Lower leaflet -->
  <g fill="#0F6E6E">
    <circle cx="288" cy="112" r="5.5"/><circle cx="304" cy="112" r="5.5"/><circle cx="320" cy="112" r="5.5"/>
    <circle cx="336" cy="112" r="5.5"/><circle cx="352" cy="112" r="5.5"/><circle cx="368" cy="112" r="5.5"/><circle cx="384" cy="112" r="5.5"/>
  </g>
  <g stroke="#C2592A" stroke-width="1.3">
    <line x1="286" y1="60" x2="286" y2="79"/><line x1="290" y1="60" x2="292" y2="79"/>
    <line x1="302" y1="60" x2="302" y2="79"/><line x1="306" y1="60" x2="308" y2="79"/>
    <line x1="318" y1="60" x2="318" y2="79"/><line x1="322" y1="60" x2="324" y2="79"/>
    <line x1="334" y1="60" x2="334" y2="79"/><line x1="338" y1="60" x2="340" y2="79"/>
    <line x1="350" y1="60" x2="350" y2="79"/><line x1="354" y1="60" x2="356" y2="79"/>
    <line x1="366" y1="60" x2="366" y2="79"/><line x1="370" y1="60" x2="372" y2="79"/>
    <line x1="382" y1="60" x2="382" y2="79"/><line x1="386" y1="60" x2="388" y2="79"/>
    <line x1="286" y1="106" x2="286" y2="87"/><line x1="290" y1="106" x2="288" y2="87"/>
    <line x1="302" y1="106" x2="302" y2="87"/><line x1="306" y1="106" x2="304" y2="87"/>
    <line x1="318" y1="106" x2="318" y2="87"/><line x1="322" y1="106" x2="320" y2="87"/>
    <line x1="334" y1="106" x2="334" y2="87"/><line x1="338" y1="106" x2="336" y2="87"/>
    <line x1="350" y1="106" x2="350" y2="87"/><line x1="354" y1="106" x2="352" y2="87"/>
    <line x1="366" y1="106" x2="366" y2="87"/><line x1="370" y1="106" x2="368" y2="87"/>
    <line x1="382" y1="106" x2="382" y2="87"/><line x1="386" y1="106" x2="384" y2="87"/>
  </g>
  <text x="337" y="131" font-size="6.5" fill="#3B5B8C" text-anchor="middle">Aqueous interior (cytosol)</text>
  <text x="337" y="144" font-size="6.8" fill="#1B2A2F" text-anchor="middle">Cylinder-shaped phospholipids</text>
  <text x="337" y="155" font-size="6.3" fill="#5C6F73" text-anchor="middle">~30–40 Å hydrophobic core</text>
</svg>'''


def make_dna_helix() -> str:
    return '''<svg viewBox="0 0 420 180" role="img" aria-label="Watson-Crick base pairing A=T and G≡C with A, B, and Z-DNA helical forms">
  <!-- Left panel: Watson-Crick Base Pairing -->
  <rect x="10" y="10" width="198" height="160" rx="7" fill="#F7FBFB" stroke="#2A8C8C" stroke-width="1"/>
  <text x="109" y="27" font-size="9.0" font-weight="bold" fill="#0A4D4D" text-anchor="middle">Watson–Crick Base Pairs</text>

  <!-- A = T -->
  <rect x="26" y="42" width="60" height="36" rx="6" fill="#E6F4F4" stroke="#0F6E6E" stroke-width="1.3"/>
  <text x="56" y="59" font-size="10.5" font-weight="bold" fill="#0A4D4D" text-anchor="middle">A</text>
  <text x="56" y="71" font-size="6.6" fill="#5C6F73" text-anchor="middle">Purine (2 rings)</text>

  <line x1="88" y1="53" x2="128" y2="53" stroke="#C2592A" stroke-width="1.8" stroke-dasharray="3,2"/>
  <line x1="88" y1="67" x2="128" y2="67" stroke="#C2592A" stroke-width="1.8" stroke-dasharray="3,2"/>
  <text x="108" y="49" font-size="6.8" font-weight="bold" fill="#C2592A" text-anchor="middle">2 H-bonds</text>

  <rect x="130" y="42" width="60" height="36" rx="6" fill="#FFF3EE" stroke="#C2592A" stroke-width="1.3"/>
  <text x="160" y="59" font-size="10.5" font-weight="bold" fill="#9A3E18" text-anchor="middle">T (or U)</text>
  <text x="160" y="71" font-size="6.6" fill="#5C6F73" text-anchor="middle">Pyrimidine (1 ring)</text>

  <!-- G ≡ C -->
  <rect x="26" y="98" width="60" height="36" rx="6" fill="#E6F4F4" stroke="#0F6E6E" stroke-width="1.3"/>
  <text x="56" y="115" font-size="10.5" font-weight="bold" fill="#0A4D4D" text-anchor="middle">G</text>
  <text x="56" y="127" font-size="6.6" fill="#5C6F73" text-anchor="middle">Purine (2 rings)</text>

  <line x1="88" y1="106" x2="128" y2="106" stroke="#0F6E6E" stroke-width="1.8" stroke-dasharray="3,2"/>
  <line x1="88" y1="116" x2="128" y2="116" stroke="#0F6E6E" stroke-width="1.8" stroke-dasharray="3,2"/>
  <line x1="88" y1="126" x2="128" y2="126" stroke="#0F6E6E" stroke-width="1.8" stroke-dasharray="3,2"/>
  <text x="108" y="102" font-size="6.8" font-weight="bold" fill="#0F6E6E" text-anchor="middle">3 H-bonds</text>

  <rect x="130" y="98" width="60" height="36" rx="6" fill="#EDF2F9" stroke="#3B5B8C" stroke-width="1.3"/>
  <text x="160" y="115" font-size="10.5" font-weight="bold" fill="#3B5B8C" text-anchor="middle">C</text>
  <text x="160" y="127" font-size="6.6" fill="#5C6F73" text-anchor="middle">Pyrimidine (1 ring)</text>

  <text x="109" y="156" font-size="7.1" fill="#1B2A2F" text-anchor="middle">Constant C1'–C1' width ≈ 10.85 Å · helix Ø ≈ 20 Å</text>

  <!-- Right panel: A / B / Z-DNA visual bars -->
  <rect x="218" y="10" width="192" height="160" rx="7" fill="#F7FBFB" stroke="#2A8C8C" stroke-width="1"/>
  <text x="314" y="23" font-size="8.6" font-weight="bold" fill="#0A4D4D" text-anchor="middle">DNA Helical Forms (1 turn)</text>

  <!-- A-DNA -->
  <rect x="234" y="54" width="38" height="72" rx="14" fill="#EDF2F9" stroke="#3B5B8C" stroke-width="1.6"/>
  <line x1="238" y1="70" x2="268" y2="64" stroke="#3B5B8C" stroke-width="1.1"/>
  <line x1="238" y1="86" x2="268" y2="80" stroke="#3B5B8C" stroke-width="1.1"/>
  <line x1="238" y1="102" x2="268" y2="96" stroke="#3B5B8C" stroke-width="1.1"/>
  <text x="253" y="48" font-size="8.0" font-weight="bold" fill="#3B5B8C" text-anchor="middle">A-DNA</text>
  <text x="253" y="139" font-size="6.8" fill="#1B2A2F" text-anchor="middle">Right · 11 bp</text>
  <text x="253" y="149" font-size="6.5" fill="#5C6F73" text-anchor="middle">Ø 23 Å · 2.6 Å</text>
  <text x="253" y="159" font-size="6.2" fill="#5C6F73" text-anchor="middle">C3'-endo</text>

  <!-- B-DNA -->
  <rect x="298" y="47" width="32" height="79" rx="13" fill="#E6F4F4" stroke="#0F6E6E" stroke-width="1.8"/>
  <line x1="302" y1="62" x2="326" y2="62" stroke="#0F6E6E" stroke-width="1.2"/>
  <line x1="302" y1="77" x2="326" y2="77" stroke="#0F6E6E" stroke-width="1.2"/>
  <line x1="302" y1="92" x2="326" y2="92" stroke="#0F6E6E" stroke-width="1.2"/>
  <line x1="302" y1="107" x2="326" y2="107" stroke="#0F6E6E" stroke-width="1.2"/>
  <text x="314" y="42" font-size="8.0" font-weight="bold" fill="#0A4D4D" text-anchor="middle">B-DNA</text>
  <text x="314" y="139" font-size="6.8" fill="#1B2A2F" text-anchor="middle">Right · 10.5 bp</text>
  <text x="314" y="149" font-size="6.5" fill="#5C6F73" text-anchor="middle">Ø 20 Å · 3.4 Å</text>
  <text x="314" y="159" font-size="6.2" fill="#5C6F73" text-anchor="middle">C2'-endo</text>

  <!-- Z-DNA -->
  <rect x="360" y="43" width="24" height="83" rx="9" fill="#FFF3EE" stroke="#C2592A" stroke-width="1.6"/>
  <polyline points="364,53 380,62 364,71 380,80 364,89 380,98 364,107 380,116" fill="none" stroke="#C2592A" stroke-width="1.2"/>
  <text x="372" y="38" font-size="8.0" font-weight="bold" fill="#9A3E18" text-anchor="middle">Z-DNA</text>
  <text x="372" y="139" font-size="6.8" fill="#1B2A2F" text-anchor="middle">Left · 12 bp</text>
  <text x="372" y="149" font-size="6.5" fill="#5C6F73" text-anchor="middle">Ø 18 Å · 3.7 Å</text>
  <text x="372" y="159" font-size="6.2" fill="#5C6F73" text-anchor="middle">zig-zag (GC)n</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    titration_curve = make_titration_curve()
    ramachandran_plot = make_ramachandran_plot()
    peptide_bond = make_peptide_bond()
    sugar_structures = make_sugar_structures()
    folding_funnel = make_folding_funnel()
    lipid_bilayer = make_lipid_bilayer()
    dna_helix = make_dna_helix()

    out_path = os.path.join(
        os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-biomolecules.mjs'
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_biomol_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(
            f"export const titrationCurve = fig({js_str(titration_curve)}, "
            "String.raw`Titration curves: glycine (diprotic, $pI=5.97$) vs histidine (triprotic, $pI=7.59$). Shaded bands show maximum buffer capacity ($pK_a \\pm 1$).`)\n"
        )
        f.write(
            f"export const ramachandranPlot = fig({js_str(ramachandran_plot)}, "
            "String.raw`Ramachandran plot ($\\phi$ vs $\\psi$): allowed regions cluster for right-handed $\\alpha$-helix, $\\beta$-sheets, collagen, and left-handed $\\alpha$-helix.`)\n"
        )
        f.write(
            f"export const peptideBond = fig({js_str(peptide_bond)}, "
            "String.raw`Planar <i>trans</i> peptide bond ($\\omega=180^\\circ$): partial double-bond character restricts C–N rotation; only $\\phi$ and $\\psi$ rotate freely.`)\n"
        )
        f.write(
            f"export const sugarStructures = fig({js_str(sugar_structures)}, "
            "String.raw`Haworth projections of $\\alpha$- vs $\\beta$-D-glucopyranose and glycosidic bond geometry: $\\alpha(1\\to 4)$ bends into storage helices, $\\beta(1\\to 4)$ forms linear structural fibers.`)\n"
        )
        f.write(
            f"export const foldingFunnel = fig({js_str(folding_funnel)}, "
            "String.raw`Protein folding free-energy profile: Unfolded (U) $\\to$ Molten Globule intermediate $\\to$ Transition State ($\\ddagger$) $\\to$ Native Folded state (N, global $\\Delta G$ minimum).`)\n"
        )
        f.write(
            f"export const lipidBilayer = fig({js_str(lipid_bilayer)}, "
            "String.raw`Amphipathic phospholipid geometry dictates self-assembly: single-tail cones form micelles; double-tail cylinders form bilayers with a hydrophobic core.`)\n"
        )
        f.write(
            f"export const dnaHelix = fig({js_str(dna_helix)}, "
            "String.raw`Watson–Crick base pairing (A=T has 2 H-bonds; G$\\equiv$C has 3 H-bonds) and helical parameters of A-, B-, and Z-DNA (values per helical turn and rise per base pair).`)\n"
        )
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
