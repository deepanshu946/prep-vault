#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Botany Ch 01:
Plant Biology (bio/plant-biology, theme 'pine').
Outputs: tools/notes/sheets/gate_xl/figs/bio-plant-biology.mjs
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
    f.node('SA', 'Systematics & Anatomy\nFamilies · Bundles', highlight=True)
    f.node('DV', 'Development\nABCDE · Ploidy', highlight=True)
    f.node('WN', 'Water & Nutrition\nSPAC · N₂ Fixation')
    f.node('HP', 'Hormones & Light\nAuxin–ABA · Pr⇌Pfr')
    f.node('SM', 'Stress & Metab.\nROS · Alkaloids')
    f.node('PE', 'Pathology & Crops\nDiseases · Economy', highlight=True)
    f.edge('SA', 'DV', 'body plan')
    f.edge('DV', 'WN', 'xylem/phloem')
    f.edge('WN', 'HP', 'signals')
    f.edge('HP', 'SM', 'defense')
    f.edge('SM', 'PE', 'yield')
    return f.to_svg(aria_label='Concept map of GATE XL Plant Biology')


def make_vascular_bundles() -> str:
    return '''<svg viewBox="0 0 640 225" role="img" aria-label="Comparison of dicot stem, monocot stem, and root endodermis with Casparian strip">
  <rect x="4" y="4" width="632" height="217" rx="8" fill="#F6FAF7" stroke="#2D6A4F" stroke-width="1.2"/>
  <!-- Panel 1: Dicot Stem -->
  <text x="108" y="23" font-size="11.2" font-weight="700" fill="#1B4332" text-anchor="middle">A. Dicot Stem (Open, Ring)</text>
  <circle cx="108" cy="98" r="60" fill="#E9F5EE" stroke="#1B4332" stroke-width="2"/>
  <circle cx="108" cy="98" r="52" fill="#F4FBF6" stroke="#52B788" stroke-width="1.1" stroke-dasharray="4 2"/>
  <circle cx="108" cy="98" r="27" fill="#FFFFFF" stroke="#B7D9C6" stroke-width="0.9"/>
  <!-- Ring of 6 vascular bundles (conjoint, collateral, open) -->
  <g transform="translate(108,98)">
    <g transform="rotate(0)">
      <path d="M -8,-47 Q 0,-52 8,-47 L 6,-37 L -6,-37 Z" fill="#40916C" stroke="#1B4332" stroke-width="0.8"/>
      <rect x="-6.5" y="-37" width="13" height="3" fill="#D97706"/>
      <path d="M -6,-34 L 6,-34 L 3.5,-24 L -3.5,-24 Z" fill="#1B4332"/>
    </g>
    <g transform="rotate(60)">
      <path d="M -8,-47 Q 0,-52 8,-47 L 6,-37 L -6,-37 Z" fill="#40916C" stroke="#1B4332" stroke-width="0.8"/>
      <rect x="-6.5" y="-37" width="13" height="3" fill="#D97706"/>
      <path d="M -6,-34 L 6,-34 L 3.5,-24 L -3.5,-24 Z" fill="#1B4332"/>
    </g>
    <g transform="rotate(120)">
      <path d="M -8,-47 Q 0,-52 8,-47 L 6,-37 L -6,-37 Z" fill="#40916C" stroke="#1B4332" stroke-width="0.8"/>
      <rect x="-6.5" y="-37" width="13" height="3" fill="#D97706"/>
      <path d="M -6,-34 L 6,-34 L 3.5,-24 L -3.5,-24 Z" fill="#1B4332"/>
    </g>
    <g transform="rotate(180)">
      <path d="M -8,-47 Q 0,-52 8,-47 L 6,-37 L -6,-37 Z" fill="#40916C" stroke="#1B4332" stroke-width="0.8"/>
      <rect x="-6.5" y="-37" width="13" height="3" fill="#D97706"/>
      <path d="M -6,-34 L 6,-34 L 3.5,-24 L -3.5,-24 Z" fill="#1B4332"/>
    </g>
    <g transform="rotate(240)">
      <path d="M -8,-47 Q 0,-52 8,-47 L 6,-37 L -6,-37 Z" fill="#40916C" stroke="#1B4332" stroke-width="0.8"/>
      <rect x="-6.5" y="-37" width="13" height="3" fill="#D97706"/>
      <path d="M -6,-34 L 6,-34 L 3.5,-24 L -3.5,-24 Z" fill="#1B4332"/>
    </g>
    <g transform="rotate(300)">
      <path d="M -8,-47 Q 0,-52 8,-47 L 6,-37 L -6,-37 Z" fill="#40916C" stroke="#1B4332" stroke-width="0.8"/>
      <rect x="-6.5" y="-37" width="13" height="3" fill="#D97706"/>
      <path d="M -6,-34 L 6,-34 L 3.5,-24 L -3.5,-24 Z" fill="#1B4332"/>
    </g>
  </g>
  <text x="108" y="101" font-size="8.2" font-weight="600" fill="#1B4332" text-anchor="middle">Pith</text>
  <rect x="28" y="168" width="9" height="7" fill="#40916C" stroke="#1B4332" stroke-width="0.6"/>
  <text x="40" y="174" font-size="7.5" fill="#1B4332">Phloem</text>
  <rect x="82" y="168" width="9" height="7" fill="#D97706"/>
  <text x="94" y="174" font-size="7.5" fill="#1B4332">Cambium</text>
  <rect x="142" y="168" width="9" height="7" fill="#1B4332"/>
  <text x="154" y="174" font-size="7.5" fill="#1B4332">Xylem</text>
  <text x="108" y="196" font-size="8.0" fill="#2D6A4F" text-anchor="middle">Conjoint · Collateral · Open · Endarch</text>
  <text x="108" y="209" font-size="7.4" fill="#40916C" text-anchor="middle">Starch sheath + Medullary rays + Cambium</text>

  <!-- Divider 1 -->
  <line x1="214" y1="16" x2="214" y2="210" stroke="#B7D9C6" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Panel 2: Monocot Stem -->
  <text x="320" y="23" font-size="11.2" font-weight="700" fill="#1B4332" text-anchor="middle">B. Monocot Stem (Closed, Scattered)</text>
  <circle cx="320" cy="98" r="60" fill="#E9F5EE" stroke="#1B4332" stroke-width="2"/>
  <circle cx="320" cy="98" r="55" fill="#F4FBF6" stroke="#74C69D" stroke-width="0.9"/>
  <!-- Scattered bundles: smaller peripheral, larger central -->
  <g fill="#1B4332" stroke="#D97706" stroke-width="1.1">
    <ellipse cx="289" cy="66" rx="4.0" ry="3.0"/>
    <ellipse cx="320" cy="52" rx="4.0" ry="3.0"/>
    <ellipse cx="351" cy="66" rx="4.0" ry="3.0"/>
    <ellipse cx="364" cy="98" rx="4.0" ry="3.0"/>
    <ellipse cx="351" cy="130" rx="4.0" ry="3.0"/>
    <ellipse cx="320" cy="144" rx="4.0" ry="3.0"/>
    <ellipse cx="289" cy="130" rx="4.0" ry="3.0"/>
    <ellipse cx="276" cy="98" rx="4.0" ry="3.0"/>
    <!-- larger inner bundles -->
    <ellipse cx="303" cy="84" rx="6.0" ry="4.5" fill="#40916C"/>
    <ellipse cx="337" cy="84" rx="6.0" ry="4.5" fill="#40916C"/>
    <ellipse cx="320" cy="110" rx="6.2" ry="4.6" fill="#40916C"/>
    <ellipse cx="298" cy="118" rx="5.2" ry="4.0" fill="#40916C"/>
    <ellipse cx="342" cy="118" rx="5.2" ry="4.0" fill="#40916C"/>
  </g>
  <text x="320" y="196" font-size="8.0" fill="#2D6A4F" text-anchor="middle">Conjoint · Collateral · Closed · No Cambium</text>
  <text x="320" y="209" font-size="7.4" fill="#40916C" text-anchor="middle">Sclerenchymatous bundle sheath · Ground tissue</text>

  <!-- Divider 2 -->
  <line x1="426" y1="16" x2="426" y2="210" stroke="#B7D9C6" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Panel 3: Root Endodermis & Casparian Strip -->
  <text x="532" y="24" font-size="11.5" font-weight="700" fill="#1B4332" text-anchor="middle">C. Root &amp; Casparian Strip</text>
  <!-- Tissue bands -->
  <rect x="442" y="46" width="38" height="106" rx="3" fill="#D8F3DC" stroke="#2D6A4F" stroke-width="1"/>
  <rect x="480" y="46" width="36" height="106" rx="3" fill="#B7E4C7" stroke="#2D6A4F" stroke-width="1"/>
  <rect x="516" y="46" width="22" height="106" rx="2" fill="#FDE68A" stroke="#92400E" stroke-width="1.2"/>
  <rect x="538" y="46" width="22" height="106" rx="2" fill="#E9F5EE" stroke="#2D6A4F" stroke-width="1"/>
  <rect x="560" y="46" width="58" height="106" rx="3" fill="#D8F3DC" stroke="#1B4332" stroke-width="1.4"/>
  <!-- Casparian strip bars (suberin) -->
  <rect x="524" y="46" width="6" height="22" fill="#B45309"/>
  <rect x="524" y="88" width="6" height="24" fill="#B45309"/>
  <rect x="524" y="130" width="6" height="22" fill="#B45309"/>
  <!-- Labels rotated vertically -->
  <text x="461" y="100" font-size="8.0" font-weight="600" fill="#1B4332" text-anchor="middle" transform="rotate(-90 461 100)">Epidermis</text>
  <text x="498" y="100" font-size="8.0" font-weight="600" fill="#1B4332" text-anchor="middle" transform="rotate(-90 498 100)">Cortex</text>
  <text x="549" y="100" font-size="7.6" font-weight="600" fill="#1B4332" text-anchor="middle" transform="rotate(-90 549 100)">Pericycle</text>
  <text x="589" y="92" font-size="8.2" font-weight="700" fill="#1B4332" text-anchor="middle">Stele</text>
  <text x="589" y="105" font-size="7.2" fill="#2D6A4F" text-anchor="middle">Xylem (Exarch)</text>
  <text x="589" y="116" font-size="7.2" fill="#2D6A4F" text-anchor="middle">+ Phloem</text>
  <!-- Apoplastic path blocked arrow -->
  <line x1="444" y1="68" x2="520" y2="68" stroke="#DC2626" stroke-width="1.6" stroke-dasharray="3 2"/>
  <text x="520" y="64" font-size="9.5" font-weight="700" fill="#DC2626" text-anchor="middle">✕</text>
  <!-- Symplastic path through cell -->
  <line x1="444" y1="120" x2="572" y2="120" stroke="#1D4ED8" stroke-width="1.8"/>
  <polygon points="574,120 568,117 568,123" fill="#1D4ED8"/>
  <!-- Legend -->
  <rect x="444" y="160" width="10" height="5" fill="#B45309"/>
  <text x="458" y="165" font-size="7.5" fill="#78350F">Suberin Casparian strip (Endodermis)</text>
  <line x1="444" y1="175" x2="458" y2="175" stroke="#DC2626" stroke-width="1.5" stroke-dasharray="3 2"/>
  <text x="462" y="178" font-size="7.5" fill="#991B1B">Apoplastic flow blocked</text>
  <line x1="444" y1="187" x2="458" y2="187" stroke="#1D4ED8" stroke-width="1.6"/>
  <text x="462" y="190" font-size="7.5" fill="#1E40AF">Symplastic (via plasma membrane)</text>
</svg>'''


def make_abc_floral_model() -> str:
    return '''<svg viewBox="0 0 640 230" role="img" aria-label="ABCDE model of floral organ identity in Arabidopsis">
  <rect x="4" y="4" width="632" height="222" rx="8" fill="#F6FAF7" stroke="#2D6A4F" stroke-width="1.2"/>
  <text x="200" y="24" font-size="11.5" font-weight="700" fill="#1B4332" text-anchor="middle">ABCDE Gene Expression Across Floral Whorls</text>
  <!-- Whorl columns -->
  <g font-size="9.5" font-weight="700" fill="#1B4332" text-anchor="middle">
    <text x="72" y="44">Whorl 1</text>
    <text x="158" y="44">Whorl 2</text>
    <text x="244" y="44">Whorl 3</text>
    <text x="330" y="44">Whorl 4</text>
  </g>
  <g font-size="9" font-weight="600" text-anchor="middle">
    <text x="72" y="57" fill="#166534">Sepal (Se)</text>
    <text x="158" y="57" fill="#9D174D">Petal (Pe)</text>
    <text x="244" y="57" fill="#B45309">Stamen (St)</text>
    <text x="330" y="57" fill="#1E40AF">Carpel (Ca)</text>
  </g>
  <!-- Class B bar (Whorls 2 & 3) -->
  <rect x="116" y="68" width="170" height="26" rx="4" fill="#FBCFE8" stroke="#BE185D" stroke-width="1.3"/>
  <text x="201" y="85" font-size="9.2" font-weight="700" fill="#831843" text-anchor="middle">Class B (AP3, PI)</text>
  <!-- Class A bar (Whorls 1 & 2) -->
  <rect x="30" y="100" width="170" height="28" rx="4" fill="#BBF7D0" stroke="#15803D" stroke-width="1.3"/>
  <text x="115" y="118" font-size="9.2" font-weight="700" fill="#14532D" text-anchor="middle">Class A (AP1, AP2)</text>
  <!-- Antagonism symbol -->
  <text x="201" y="118" font-size="11" font-weight="700" fill="#DC2626" text-anchor="middle">⊣⊢</text>
  <!-- Class C bar (Whorls 3 & 4) -->
  <rect x="202" y="100" width="170" height="28" rx="4" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="1.3"/>
  <text x="287" y="118" font-size="9.2" font-weight="700" fill="#1E3A8A" text-anchor="middle">Class C (AGAMOUS)</text>
  <!-- Class E bar (All 4 whorls) -->
  <rect x="30" y="134" width="342" height="22" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
  <text x="201" y="149" font-size="8.8" font-weight="700" fill="#92400E" text-anchor="middle">Class E (SEPALLATA 1–4) — Required for all 4 floral organs</text>
  <!-- Organ code pills -->
  <g font-size="8.6" font-weight="700" text-anchor="middle">
    <rect x="44" y="164" width="56" height="20" rx="10" fill="#166534"/>
    <text x="72" y="177" fill="#FFFFFF">A + E</text>
    <rect x="130" y="164" width="56" height="20" rx="10" fill="#BE185D"/>
    <text x="158" y="177" fill="#FFFFFF">A+B+E</text>
    <rect x="216" y="164" width="56" height="20" rx="10" fill="#B45309"/>
    <text x="244" y="177" fill="#FFFFFF">B+C+E</text>
    <rect x="302" y="164" width="56" height="20" rx="10" fill="#1D4ED8"/>
    <text x="330" y="177" fill="#FFFFFF">C + E</text>
  </g>
  <text x="201" y="202" font-size="8.0" fill="#2D6A4F" text-anchor="middle">Mutual Antagonism: A suppresses C in whorls 1–2; C suppresses A in whorls 3–4</text>
  <text x="201" y="214" font-size="7.7" fill="#40916C" text-anchor="middle">Class D (STK, SHP1/2) specifies ovules inside carpel (Whorl 4)</text>

  <!-- Right Panel: Concentric Whorl + Mutant Phenotype Cheat Table -->
  <line x1="390" y1="16" x2="390" y2="212" stroke="#B7D9C6" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="512" y="24" font-size="11.2" font-weight="700" fill="#1B4332" text-anchor="middle">Concentric Whorls &amp; Mutants</text>
  <circle cx="512" cy="86" r="50" fill="#BBF7D0" stroke="#15803D" stroke-width="1.3"/>
  <circle cx="512" cy="86" r="37" fill="#FBCFE8" stroke="#BE185D" stroke-width="1.2"/>
  <circle cx="512" cy="86" r="24" fill="#FDE68A" stroke="#B45309" stroke-width="1.2"/>
  <circle cx="512" cy="86" r="12" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="1.2"/>
  <text x="512" y="45" font-size="7.6" font-weight="700" fill="#14532D" text-anchor="middle">Se (1)</text>
  <text x="512" y="58" font-size="7.3" font-weight="700" fill="#831843" text-anchor="middle">Pe (2)</text>
  <text x="512" y="71" font-size="7.0" font-weight="700" fill="#92400E" text-anchor="middle">St (3)</text>
  <text x="512" y="89" font-size="6.8" font-weight="700" fill="#1E3A8A" text-anchor="middle">Ca</text>

  <!-- Mutant Table -->
  <rect x="408" y="144" width="212" height="72" rx="5" fill="#FFFFFF" stroke="#52B788" stroke-width="1"/>
  <g font-size="8.0" fill="#1B4332">
    <text x="416" y="158" font-weight="700">Mutant</text>
    <text x="486" y="158" font-weight="700">Whorls 1 → 2 → 3 → 4</text>
    <line x1="412" y1="162" x2="616" y2="162" stroke="#B7D9C6" stroke-width="0.8"/>
    <text x="416" y="174" font-weight="600" fill="#15803D">a⁻ (A loss)</text>
    <text x="486" y="174">Ca – St – St – Ca</text>
    <text x="416" y="186" font-weight="600" fill="#BE185D">b⁻ (B loss)</text>
    <text x="486" y="186">Se – Se – Ca – Ca</text>
    <text x="416" y="198" font-weight="600" fill="#1D4ED8">c⁻ (C loss)</text>
    <text x="486" y="198">Se – Pe – Pe – Se*</text>
    <text x="416" y="210" font-weight="600" fill="#DC2626">b⁻c⁻ (B+C)</text>
    <text x="486" y="210" font-weight="700">Se – Se – Se – Se (all!)</text>
  </g>
</svg>'''


def make_water_potential_plot() -> str:
    pc = PlotCanvas(theme='pine', width_in=4.8, height_in=2.25, xlabel='SPAC Stage', ylabel='Ψw (MPa)')
    ax = pc.ax
    ax.spines['bottom'].set_position(('data', -3.6))
    ax.spines['left'].set_position(('data', -0.4))
    stages = ['Soil', 'R. Hair', 'R. Xylem', 'Stem', 'Leaf', 'Air*']
    x = np.arange(len(stages))
    y_disp = np.array([-0.3, -0.6, -0.8, -1.0, -1.5, -3.0])
    labels = ['-0.3', '-0.6', '-0.8', '-1.0', '-1.5', '-100*']
    ax.plot(x[:5], y_disp[:5], color='#1B4332', lw=2.4, marker='o', markersize=6, zorder=4)
    ax.plot(x[4:], y_disp[4:], color='#B45309', lw=2.0, ls='--', marker='o', markersize=6, zorder=4)
    ax.fill_between(x[:5], y_disp[:5], -3.6, color='#52B788', alpha=0.14)
    for xi, yi, lbl in zip(x, y_disp, labels):
        y_txt = yi - 0.36 if xi < 5 else yi + 0.36
        ax.text(xi, y_txt, lbl, fontsize=6.8, fontweight='bold',
                color='#1B4332' if xi < 5 else '#92400E', ha='center')
    ax.set_xlim(-0.4, 5.4)
    ax.set_ylim(-3.6, 0.55)
    ax.set_xticks(x)
    ax.set_xticklabels(stages, fontsize=7.0)
    ax.axhline(0, color='#6B7280', lw=0.8, ls=':')
    ax.text(0.0, 0.22, 'Pure water: 0 MPa', fontsize=6.2, color='#374151')
    ax.text(1.9, -2.55, 'Spontaneous flow: HIGH to LOW', fontsize=6.6,
            fontweight='bold', color='#1B4332', ha='center',
            bbox=dict(boxstyle='round,pad=0.3', facecolor='#E9F5EE', edgecolor='#2D6A4F', lw=0.9))
    ax.text(4.8, -3.40, '*not to scale', fontsize=5.9, color='#92400E', ha='center')
    return pc.to_svg(aria_label='Water potential gradient across the soil plant atmosphere continuum')


def make_stomatal_mechanism() -> str:
    return '''<svg viewBox="0 0 560 190" role="img" aria-label="Guard cell potassium-malate stomatal opening and ABA closing mechanism">
  <rect x="4" y="4" width="552" height="182" rx="8" fill="#F6FAF7" stroke="#2D6A4F" stroke-width="1.2"/>
  <!-- Left: Open Stoma -->
  <text x="142" y="24" font-size="11" font-weight="700" fill="#166534" text-anchor="middle">Stomatal OPENING (Light / Low CO₂)</text>
  <ellipse cx="114" cy="96" rx="28" ry="44" fill="#86EFAC" stroke="#166534" stroke-width="2.2"/>
  <ellipse cx="170" cy="96" rx="28" ry="44" fill="#86EFAC" stroke="#166534" stroke-width="2.2"/>
  <!-- Thick inner walls & open pore -->
  <ellipse cx="142" cy="96" rx="14" ry="30" fill="#FFFFFF" stroke="#14532D" stroke-width="3"/>
  <text x="142" y="99" font-size="8.0" font-weight="700" fill="#14532D" text-anchor="middle">OPEN</text>
  <!-- Influx arrows -->
  <text x="16" y="76" font-size="8.0" font-weight="700" fill="#1D4ED8">H⁺-ATPase →</text>
  <text x="16" y="94" font-size="8.0" font-weight="600" fill="#1D4ED8">K⁺, Cl⁻ IN →</text>
  <text x="16" y="112" font-size="7.8" font-weight="600" fill="#0F766E">Malate²⁻ ↑</text>
  <text x="206" y="88" font-size="8.0" font-weight="700" fill="#0284C7">← H₂O IN</text>
  <text x="206" y="104" font-size="7.6" fill="#166534">(Turgid)</text>
  <text x="142" y="156" font-size="8.0" font-weight="600" fill="#1B4332" text-anchor="middle">Ψs drops → Ψw drops → Water enters guard cells</text>
  <text x="142" y="170" font-size="7.5" fill="#2D6A4F" text-anchor="middle">Radial cellulose microfibrils + thick inner wall bend outward</text>

  <!-- Divider -->
  <line x1="280" y1="16" x2="280" y2="174" stroke="#B7D9C6" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Right: Closed Stoma -->
  <text x="420" y="24" font-size="11" font-weight="700" fill="#991B1B" text-anchor="middle">Stomatal CLOSING (Drought / ABA)</text>
  <ellipse cx="404" cy="96" rx="22" ry="44" fill="#E5E7EB" stroke="#4B5563" stroke-width="2"/>
  <ellipse cx="436" cy="96" rx="22" ry="44" fill="#E5E7EB" stroke="#4B5563" stroke-width="2"/>
  <line x1="420" y1="62" x2="420" y2="130" stroke="#1F2937" stroke-width="3.5"/>
  <!-- Signals -->
  <text x="316" y="76" font-size="8.0" font-weight="700" fill="#991B1B">ABA → Ca²⁺ ↑</text>
  <text x="312" y="92" font-size="8.0" font-weight="600" fill="#B91C1C">← K⁺, Cl⁻ OUT</text>
  <text x="312" y="108" font-size="7.8" font-weight="600" fill="#7C2D12">SLAC1 open</text>
  <text x="462" y="88" font-size="8.0" font-weight="700" fill="#0284C7">H₂O OUT →</text>
  <text x="462" y="104" font-size="7.6" fill="#4B5563">(Flaccid)</text>
  <text x="420" y="156" font-size="8.0" font-weight="600" fill="#7F1D1D" text-anchor="middle">Ion efflux → Ψw rises → Water leaves guard cells</text>
  <text x="420" y="170" font-size="7.5" fill="#991B1B" text-anchor="middle">ABA inhibits H⁺-ATPase &amp; activates outward K⁺ channels</text>
</svg>'''


def make_phytohormone_flow() -> str:
    f = FlowSpec(theme='pine', rankdir='LR')
    f.node('AX', 'Auxin (IAA)\nTIR1 · Apical dom.', highlight=True)
    f.node('GA', 'Gibberellin\nGID1 · Bolting')
    f.node('CK', 'Cytokinin\nAHK · Cell div.')
    f.node('AB', 'ABA (Stress)\nPYR · Stomata', highlight=True)
    f.node('ET', 'Ethylene\nETR1 · Ripening')
    f.edge('AX', 'CK', 'root/shoot')
    f.edge('GA', 'AB', 'antagonistic')
    f.edge('AB', 'ET', 'senescence')
    return f.to_svg(aria_label='Phytohormone signalling and physiological roles')


def make_phytochrome_plot() -> str:
    pc = PlotCanvas(theme='pine', width_in=4.9, height_in=2.3, xlabel='Wavelength (nm)', ylabel='Absorbance')
    ax = pc.ax
    ax.spines['left'].set_position(('data', 550))
    ax.spines['bottom'].set_position(('data', 0))
    wl = np.linspace(550, 800, 400)
    pr = 0.95 * np.exp(-0.5 * ((wl - 660) / 28) ** 2) + 0.25 * np.exp(-0.5 * ((wl - 605) / 24) ** 2)
    pfr = 0.72 * np.exp(-0.5 * ((wl - 730) / 30) ** 2) + 0.20 * np.exp(-0.5 * ((wl - 660) / 36) ** 2)
    ax.plot(wl, pr, color='#DC2626', lw=2.3, label='Pr (inactive, 660 nm)')
    ax.plot(wl, pfr, color='#581C87', lw=2.3, ls='--', label='Pfr (active, 730 nm)')
    ax.axvline(660, color='#DC2626', lw=0.9, ls=':', alpha=0.7)
    ax.axvline(730, color='#581C87', lw=0.9, ls=':', alpha=0.7)
    ax.fill_between(wl, 0, pr, color='#FCA5A5', alpha=0.18)
    ax.fill_between(wl, 0, pfr, color='#D8B4FE', alpha=0.18)
    ax.annotate('Red 660 nm: Pr to Pfr', xy=(660, 0.95), xytext=(690, 1.08),
                fontsize=6.3, fontweight='bold', color='#991B1B', ha='center',
                arrowprops=dict(arrowstyle='->', color='#DC2626', lw=1.0))
    ax.annotate('FR 730 nm: Pfr to Pr', xy=(730, 0.72), xytext=(754, 0.88),
                fontsize=6.3, fontweight='bold', color='#581C87', ha='center',
                arrowprops=dict(arrowstyle='->', color='#581C87', lw=1.0))
    ax.set_xlim(550, 800)
    ax.set_ylim(0, 1.24)
    ax.legend(loc='upper left', fontsize=6.2, frameon=True, facecolor='#FFFFFF', edgecolor='#B7D9C6')
    pc.fig.subplots_adjust(left=0.14, right=0.96, top=0.93, bottom=0.19)
    return pc.to_svg(aria_label='Phytochrome Pr and Pfr absorption spectra and photoreversibility')


def make_nitrogen_fixation() -> str:
    return '''<svg viewBox="0 0 640 218" role="img" aria-label="Symbiotic root nodule and nitrogenase enzyme complex with 16 ATP stoichiometry">
  <rect x="4" y="4" width="632" height="210" rx="8" fill="#F6FAF7" stroke="#2D6A4F" stroke-width="1.2"/>
  <!-- Left Panel: Infected Root Nodule Cell -->
  <text x="150" y="24" font-size="11.2" font-weight="700" fill="#1B4332" text-anchor="middle">A. Legume Root Nodule Cell</text>
  <rect x="20" y="34" width="260" height="162" rx="14" fill="#FCE7F3" stroke="#9D174D" stroke-width="1.6"/>
  <text x="150" y="51" font-size="8.0" font-weight="700" fill="#831843" text-anchor="middle">Leghemoglobin (pink O₂ scavenger · microaerobic)</text>
  <!-- Symbiosome / Bacteroid -->
  <rect x="44" y="64" width="212" height="82" rx="22" fill="#E9F5EE" stroke="#1B4332" stroke-width="1.5" stroke-dasharray="5 2"/>
  <text x="150" y="79" font-size="7.8" font-weight="700" fill="#1B4332" text-anchor="middle">Peribacteroid membrane (Symbiosome)</text>
  <rect x="76" y="88" width="148" height="44" rx="16" fill="#2D6A4F"/>
  <text x="150" y="108" font-size="9.0" font-weight="700" fill="#FFFFFF" text-anchor="middle">Rhizobium Bacteroid</text>
  <text x="150" y="121" font-size="7.5" fill="#D8F3DC" text-anchor="middle">Contains Nitrogenase (O₂-sensitive)</text>
  <!-- Inputs & Outputs -->
  <text x="150" y="164" font-size="7.9" font-weight="600" fill="#1B4332" text-anchor="middle">Host supplies: Sucrose → Malate (C + ATP)</text>
  <text x="150" y="179" font-size="7.9" font-weight="600" fill="#1E40AF" text-anchor="middle">Exports NH₄⁺ → Glutamine / Asparagine / Ureides</text>
  <text x="150" y="191" font-size="7.3" fill="#40916C" text-anchor="middle">Nodule formation genes: Host (Nodulin) + Bacterium (nod, nif, fix)</text>

  <!-- Divider -->
  <line x1="296" y1="16" x2="296" y2="202" stroke="#B7D9C6" stroke-width="1" stroke-dasharray="3 3"/>

  <!-- Right Panel: Nitrogenase Complex & Stoichiometry -->
  <text x="466" y="24" font-size="11.2" font-weight="700" fill="#1B4332" text-anchor="middle">B. Nitrogenase Complex &amp; 16 ATP Cost</text>
  <!-- e- donor -->
  <rect x="312" y="64" width="66" height="40" rx="6" fill="#FEF3C7" stroke="#B45309" stroke-width="1.2"/>
  <text x="345" y="81" font-size="8.2" font-weight="700" fill="#92400E" text-anchor="middle">Ferredoxin</text>
  <text x="345" y="94" font-size="7.3" fill="#78350F" text-anchor="middle">(reduced e⁻)</text>
  <line x1="378" y1="84" x2="400" y2="84" stroke="#1B4332" stroke-width="1.8"/>
  <polygon points="402,84 396,81 396,87" fill="#1B4332"/>
  <!-- Fe Protein -->
  <rect x="404" y="54" width="90" height="60" rx="8" fill="#BBF7D0" stroke="#15803D" stroke-width="1.5"/>
  <text x="449" y="75" font-size="8.8" font-weight="700" fill="#14532D" text-anchor="middle">Fe Protein</text>
  <text x="449" y="87" font-size="7.2" fill="#166534" text-anchor="middle">Dinitrogenase</text>
  <text x="449" y="97" font-size="7.2" fill="#166534" text-anchor="middle">reductase (4Fe-4S)</text>
  <text x="449" y="109" font-size="7.0" font-weight="700" fill="#991B1B" text-anchor="middle">2 ATP / e⁻ → 16 ATP</text>
  <!-- Arrow to MoFe -->
  <line x1="494" y1="84" x2="516" y2="84" stroke="#1B4332" stroke-width="1.8"/>
  <polygon points="518,84 512,81 512,87" fill="#1B4332"/>
  <!-- MoFe Protein -->
  <rect x="520" y="50" width="102" height="68" rx="8" fill="#BFDBFE" stroke="#1D4ED8" stroke-width="1.5"/>
  <text x="571" y="72" font-size="8.8" font-weight="700" fill="#1E3A8A" text-anchor="middle">MoFe Protein</text>
  <text x="571" y="84" font-size="7.2" fill="#1E40AF" text-anchor="middle">Dinitrogenase</text>
  <text x="571" y="95" font-size="7.2" fill="#1E40AF" text-anchor="middle">α₂β₂ + FeMo-co</text>
  <text x="571" y="108" font-size="7.4" font-weight="700" fill="#1E3A8A" text-anchor="middle">N₂ → 2 NH₃ + H₂</text>
  <!-- Overall Equation Box -->
  <rect x="312" y="138" width="310" height="58" rx="6" fill="#FFFFFF" stroke="#2D6A4F" stroke-width="1.3"/>
  <text x="467" y="158" font-size="9.0" font-weight="700" fill="#1B4332" text-anchor="middle">N₂ + 8 H⁺ + 8 e⁻ + 16 MgATP</text>
  <text x="467" y="172" font-size="9.0" font-weight="700" fill="#15803D" text-anchor="middle">→ 2 NH₃ + H₂ + 16 MgADP + 16 Pᵢ</text>
  <text x="467" y="187" font-size="7.4" fill="#40916C" text-anchor="middle">Irreversibly inactivated by O₂ · Requires Mo, Fe &amp; Mg²⁺</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    vascular_bundles = make_vascular_bundles()
    abc_floral_model = make_abc_floral_model()
    water_potential_plot = make_water_potential_plot()
    stomatal_mechanism = make_stomatal_mechanism()
    phytohormone_flow = make_phytohormone_flow()
    phytochrome_plot = make_phytochrome_plot()
    nitrogen_fixation = make_nitrogen_fixation()

    out_path = os.path.join(
        os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-plant-biology.mjs'
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_plant_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(
            f"export const vascularBundles = fig({js_str(vascular_bundles)}, "
            "String.raw`Dicot stem (open, ring, cambium), monocot stem (closed, scattered), and root endodermis with suberized Casparian strip blocking apoplastic transport.`)\n"
        )
        f.write(
            f"export const abcFloralModel = fig({js_str(abc_floral_model)}, "
            "String.raw`ABCDE floral organ identity model: Class A (AP1/AP2) and C (AGAMOUS) are mutually antagonistic; loss of B+C yields sepals in all four whorls.`)\n"
        )
        f.write(
            f"export const waterPotentialPlot = fig({js_str(water_potential_plot)}, "
            "String.raw`Water potential ($\\Psi_w = \\Psi_s + \\Psi_p$) drops continuously from soil ($-0.3\\text{ MPa}$) to atmosphere ($\\approx -100\\text{ MPa}$), driving transpirational pull.`)\n"
        )
        f.write(
            f"export const stomatalMechanism = fig({js_str(stomatal_mechanism)}, "
            "String.raw`Guard cell $\\text{K}^+$/malate osmoregulation: blue light drives $\\text{H}^+$-ATPase and ion influx (opening), whereas ABA triggers $\\text{Ca}^{2+}$-mediated efflux (closing).`)\n"
        )
        f.write(
            f"export const phytohormoneFlow = fig({js_str(phytohormone_flow)}, "
            "String.raw`Core phytohormone signalling modules: Auxin, GA and Cytokinin drive growth; ABA and Ethylene integrate stress, dormancy and senescence.`)\n"
        )
        f.write(
            f"export const phytochromePlot = fig({js_str(phytochrome_plot)}, "
            "String.raw`Phytochrome photoconversion: $\\text{P}_r$ absorbs red light ($660\\text{ nm}$) to form active $\\text{P}_{fr}$, which absorbs far-red light ($730\\text{ nm}$) to revert to $\\text{P}_r$.`)\n"
        )
        f.write(
            f"export const nitrogenFixation = fig({js_str(nitrogen_fixation)}, "
            "String.raw`Symbiotic $\\text{N}_2$ fixation inside legume root nodules: leghemoglobin maintains low $\\text{O}_2$ so nitrogenase reduces $\\text{N}_2$ using $16\\text{ ATP}$ per molecule.`)\n"
        )
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
