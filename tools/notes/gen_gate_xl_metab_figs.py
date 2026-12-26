#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Biochemistry Ch 03:
Metabolism (theme: 'teal').
Outputs: tools/notes/sheets/gate_xl/figs/bio-metabolism.mjs
"""
import json
import math
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('CHO', 'Carbohydrates\nGlycolysis · PPP\nGlycogen · Gluco.')
    f.node('LIP', 'Lipids\nβ-Oxidation\nLipogenesis · Ketones')
    f.node('AA', 'Amino Acids\nTransamination\nUrea · N₂ Fixation')
    f.node('HUB', 'Central Hub\nPyruvate →\nAcetyl-CoA', highlight=True)
    f.node('TCA', 'TCA Cycle\n3 NADH · 1 FADH₂\n1 GTP · 2 CO₂', highlight=True)
    f.node('ETC', 'OxPhos (ETC)\nPMF → ATP Synthase\n~30–32 ATP / Glc', highlight=True)
    f.node('PS', 'Photosynthesis\nLight (Z-scheme)\nCalvin · C4 · CAM')
    f.edge('PS', 'CHO', 'CO₂ → triose-P')
    f.edge('CHO', 'HUB', 'pyruvate')
    f.edge('LIP', 'HUB', 'acetyl-CoA')
    f.edge('AA', 'HUB', 'keto acids')
    f.edge('HUB', 'TCA', '2C citrate')
    f.edge('TCA', 'ETC', 'NADH / FADH₂')
    f.edge('AA', 'TCA', 'anaplerosis')
    return f.to_svg(aria_label='Central carbon and nitrogen metabolism concept map')


def make_glycolysis_flow() -> str:
    return '''<svg viewBox="0 0 540 238" role="img" aria-label="Glycolysis 10 steps with 3 regulated irreversible enzymes and gluconeogenesis bypasses">
  <defs>
    <marker id="gArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0E6B6E"/>
    </marker>
    <marker id="gRev" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#B45309"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="532" height="230" rx="8" fill="#F8FCFC" stroke="#C9E5E5" stroke-width="1.2"/>
  <text x="16" y="20" font-size="7.4" font-weight="700" fill="#094A4D">PHASE 1: ENERGY INVESTMENT (−2 ATP)  ·  Cytosol</text>
  <text x="524" y="20" font-size="6.4" font-weight="600" fill="#A4452C" text-anchor="end">★ Irreversible regulated step (dashed = Gluconeogenesis bypass)</text>

  <!-- Row 1 nodes: Glucose -> G6P -> F6P -> F-1,6-BP -> 2x G3P -->
  <rect x="14" y="34" width="76" height="36" rx="5" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="52" y="50" font-size="7.6" font-weight="700" fill="#094A4D" text-anchor="middle">Glucose</text>
  <text x="52" y="61" font-size="6.2" fill="#475569" text-anchor="middle">(6C)</text>

  <line x1="90" y1="52" x2="120" y2="52" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#gArr)"/>
  <text x="105" y="45" font-size="6.1" font-weight="700" fill="#A4452C" text-anchor="middle">HK/GK ★</text>
  <text x="105" y="62" font-size="5.7" fill="#B45309" text-anchor="middle">−1 ATP</text>

  <rect x="122" y="34" width="78" height="36" rx="5" fill="#E6F3F3" stroke="#094A4D" stroke-width="1.3"/>
  <text x="161" y="50" font-size="7.5" font-weight="700" fill="#094A4D" text-anchor="middle">G6P (6C)</text>
  <text x="161" y="61" font-size="5.7" fill="#334155" text-anchor="middle">→ PPP / Glycogen</text>
  <!-- G6Pase bypass -->
  <path d="M 161 70 L 161 84 L 52 84 L 52 72" fill="none" stroke="#B45309" stroke-width="1.1" stroke-dasharray="3,2" marker-end="url(#gRev)"/>
  <text x="106" y="93" font-size="5.9" font-weight="700" fill="#B45309" text-anchor="middle">G6Pase (ER, liver/kidney)</text>

  <line x1="200" y1="52" x2="228" y2="52" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#gArr)"/>
  <text x="214" y="45" font-size="6.0" fill="#334155" text-anchor="middle">⇄ PGI</text>

  <rect x="230" y="34" width="72" height="36" rx="5" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="266" y="50" font-size="7.5" font-weight="700" fill="#094A4D" text-anchor="middle">F6P (6C)</text>
  <text x="266" y="61" font-size="5.9" fill="#475569" text-anchor="middle">Step 2</text>

  <line x1="302" y1="52" x2="332" y2="52" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#gArr)"/>
  <text x="317" y="45" font-size="6.1" font-weight="700" fill="#A4452C" text-anchor="middle">PFK-1 ★</text>
  <text x="317" y="62" font-size="5.7" fill="#B45309" text-anchor="middle">−1 ATP</text>

  <rect x="334" y="34" width="84" height="36" rx="5" fill="#E6F3F3" stroke="#094A4D" stroke-width="1.3"/>
  <text x="376" y="50" font-size="7.4" font-weight="700" fill="#094A4D" text-anchor="middle">F-1,6-BP (6C)</text>
  <text x="376" y="61" font-size="5.7" fill="#334155" text-anchor="middle">Committed step</text>
  <!-- FBPase-1 bypass -->
  <path d="M 376 70 L 376 84 L 266 84 L 266 72" fill="none" stroke="#B45309" stroke-width="1.1" stroke-dasharray="3,2" marker-end="url(#gRev)"/>
  <text x="321" y="93" font-size="5.9" font-weight="700" fill="#B45309" text-anchor="middle">FBPase-1 (⊣ AMP, F-2,6-BP)</text>

  <line x1="418" y1="52" x2="448" y2="52" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#gArr)"/>
  <text x="433" y="44" font-size="5.7" fill="#334155" text-anchor="middle">Aldolase</text>
  <text x="433" y="62" font-size="5.5" fill="#334155" text-anchor="middle">+ TPI</text>

  <rect x="450" y="34" width="76" height="36" rx="5" fill="#0E6B6E" stroke="#094A4D" stroke-width="1.2"/>
  <text x="488" y="50" font-size="7.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">2× G3P</text>
  <text x="488" y="61" font-size="5.9" fill="#CCFBF1" text-anchor="middle">(2 × 3C)</text>

  <!-- Vertical connector down to Row 2 (right to left) -->
  <path d="M 488 70 L 488 128" fill="none" stroke="#0E6B6E" stroke-width="1.8" marker-end="url(#gArr)"/>
  <text x="482" y="106" font-size="6.0" font-weight="700" fill="#094A4D" text-anchor="end">GAPDH: +2 NADH, +2 Pᵢ</text>

  <!-- Row 2 label -->
  <text x="16" y="118" font-size="7.4" font-weight="700" fill="#094A4D">PHASE 2: ENERGY PAYOFF (+4 ATP, +2 NADH)  ·  Net: +2 ATP, +2 NADH</text>

  <!-- Row 2 nodes (right to left): 2x 1,3-BPG -> 2x 3-PG -> 2x 2-PG/PEP -> 2x Pyruvate -> Fate -->
  <rect x="444" y="130" width="82" height="36" rx="5" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="485" y="146" font-size="7.4" font-weight="700" fill="#094A4D" text-anchor="middle">2× 1,3-BPG</text>
  <text x="485" y="157" font-size="5.7" fill="#475569" text-anchor="middle">Step 6 (high ~P)</text>

  <line x1="444" y1="148" x2="412" y2="148" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#gArr)"/>
  <text x="428" y="141" font-size="5.9" fill="#334155" text-anchor="middle">PGK</text>
  <text x="428" y="159" font-size="5.7" font-weight="700" fill="#0E6B6E" text-anchor="middle">+2 ATP</text>

  <rect x="334" y="130" width="76" height="36" rx="5" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="372" y="146" font-size="7.4" font-weight="700" fill="#094A4D" text-anchor="middle">2× 3-PG</text>
  <text x="372" y="157" font-size="5.7" fill="#475569" text-anchor="middle">Step 7 (SLP)</text>

  <line x1="334" y1="148" x2="298" y2="148" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#gArr)"/>
  <text x="316" y="140" font-size="5.5" fill="#334155" text-anchor="middle">PGM + Enol.</text>
  <text x="316" y="159" font-size="5.5" fill="#475569" text-anchor="middle">−2 H₂O (F⁻)</text>

  <rect x="224" y="130" width="72" height="36" rx="5" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="260" y="146" font-size="7.4" font-weight="700" fill="#094A4D" text-anchor="middle">2× PEP</text>
  <text x="260" y="157" font-size="5.7" fill="#475569" text-anchor="middle">Steps 8–9</text>

  <line x1="224" y1="148" x2="188" y2="148" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#gArr)"/>
  <text x="206" y="141" font-size="6.1" font-weight="700" fill="#A4452C" text-anchor="middle">PK ★</text>
  <text x="206" y="159" font-size="5.7" font-weight="700" fill="#0E6B6E" text-anchor="middle">+2 ATP</text>

  <rect x="106" y="130" width="80" height="36" rx="5" fill="#094A4D"/>
  <text x="146" y="146" font-size="7.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">2× Pyruvate</text>
  <text x="146" y="157" font-size="5.8" fill="#CCFBF1" text-anchor="middle">Step 10 (3C)</text>

  <!-- PC + PEPCK bypass -->
  <path d="M 146 166 L 146 184 L 260 184 L 260 168" fill="none" stroke="#B45309" stroke-width="1.1" stroke-dasharray="3,2" marker-end="url(#gRev)"/>
  <text x="203" y="194" font-size="5.9" font-weight="700" fill="#B45309" text-anchor="middle">PC (mito, +AcCoA) → OAA → PEPCK (−GTP)</text>

  <!-- Fate box on far left -->
  <line x1="106" y1="148" x2="88" y2="148" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#gArr)"/>
  <rect x="14" y="128" width="72" height="40" rx="5" fill="#E6F3F3" stroke="#0E6B6E" stroke-width="1.1"/>
  <text x="50" y="140" font-size="6.0" font-weight="700" fill="#094A4D" text-anchor="middle">O₂: Acetyl-CoA</text>
  <text x="50" y="150" font-size="5.8" fill="#334155" text-anchor="middle">No O₂: Lactate</text>
  <text x="50" y="160" font-size="5.8" fill="#334155" text-anchor="middle">Yeast: Ethanol</text>

  <!-- Bottom summary -->
  <rect x="14" y="205" width="512" height="20" rx="4" fill="#E6F3F3"/>
  <text x="270" y="218" font-size="6.3" font-weight="700" fill="#094A4D" text-anchor="middle">Glycolysis Net: Glc + 2 NAD⁺ + 2 ADP + 2 Pᵢ → 2 Pyr + 2 NADH + 2 ATP + 2 H₂O  |  Gluconeogenesis Cost: 4 ATP + 2 GTP + 2 NADH</text>
</svg>'''


def make_tca_cycle() -> str:
    cx, cy, r = 215, 195, 118
    # 8 intermediates clockwise starting top-right (Citrate)
    angles_deg = [-45, 0, 45, 90, 135, 180, 225, 270]
    nodes = [
        ('Citrate', '(6C)'),
        ('Isocitrate', '(6C)'),
        ('α-Ketoglutarate', '(5C)'),
        ('Succinyl-CoA', '(4C)'),
        ('Succinate', '(4C)'),
        ('Fumarate', '(4C)'),
        ('Malate', '(4C)'),
        ('Oxaloacetate', '(4C)'),
    ]
    enzymes = [
        'Aconitase',
        'IDH ★',
        'α-KGDH ★',
        'Succinyl-CoA\nsynthetase',
        'SDH\n(Complex II)',
        'Fumarase',
        'MDH',
        'Citrate\nsynthase ★',
    ]
    outputs = [
        None,
        ('NADH + CO₂', '#B45309', '#FEF3C7'),
        ('NADH + CO₂', '#B45309', '#FEF3C7'),
        ('GTP (ATP)', '#0E6B6E', '#E6F3F3'),
        ('FADH₂', '#6B46C1', '#F3E8FF'),
        ('H₂O in', '#475569', '#F1F5F9'),
        ('NADH', '#B45309', '#FEF3C7'),
        ('CoA-SH', '#475569', '#F1F5F9'),
    ]

    parts = [
        '<svg viewBox="0 0 430 392" role="img" aria-label="TCA (Krebs) cycle with 8 steps, PDH link, enzymes, and energy outputs">',
        '<defs>',
        '  <marker id="tcaArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">',
        '    <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0E6B6E"/>',
        '  </marker>',
        '  <marker id="pdhArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">',
        '    <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#094A4D"/>',
        '  </marker>',
        '</defs>',
        # Background subtle card
        '<rect x="4" y="4" width="422" height="384" rx="8" fill="#F8FCFC" stroke="#C9E5E5" stroke-width="1.2"/>',
        # PDH Link at top-left -> top-right into Citrate Synthase
        '<rect x="18" y="16" width="84" height="32" rx="5" fill="#E6F3F3" stroke="#0E6B6E" stroke-width="1.2"/>',
        '<text x="60" y="30" font-size="8.5" font-weight="700" fill="#094A4D" text-anchor="middle">Pyruvate (3C)</text>',
        '<text x="60" y="41" font-size="6.8" fill="#334155" text-anchor="middle">from glycolysis</text>',
        '<line x1="102" y1="32" x2="178" y2="32" stroke="#094A4D" stroke-width="1.6" marker-end="url(#pdhArr)"/>',
        '<text x="140" y="25" font-size="7.2" font-weight="700" fill="#094A4D" text-anchor="middle">PDH complex</text>',
        '<text x="140" y="43" font-size="6.7" fill="#B45309" text-anchor="middle">+NADH, +CO₂</text>',
        '<rect x="180" y="16" width="88" height="32" rx="5" fill="#0E6B6E" stroke="#094A4D" stroke-width="1.2"/>',
        '<text x="224" y="30" font-size="8.5" font-weight="700" fill="#FFFFFF" text-anchor="middle">Acetyl-CoA</text>',
        '<text x="224" y="41" font-size="6.8" fill="#E6F3F3" text-anchor="middle">(2C) enters cycle</text>',
        # Arrow from Acetyl-CoA curved down to Citrate synthase junction (between 270 and -45)
        '<path d="M 268 32 Q 290 32 273 79" fill="none" stroke="#094A4D" stroke-width="1.5" marker-end="url(#pdhArr)"/>',
        # Main ring
        f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="none" stroke="#C9E5E5" stroke-width="6"/>',
    ]

    # Directional arcs between nodes
    for i in range(8):
        a1 = math.radians(angles_deg[i] + 12)
        a2 = math.radians(angles_deg[(i + 1) % 8] - 12)
        if angles_deg[(i + 1) % 8] < angles_deg[i]:
            a2 += 2 * math.pi
        x1, y1 = cx + r * math.cos(a1), cy + r * math.sin(a1)
        x2, y2 = cx + r * math.cos(a2), cy + r * math.sin(a2)
        parts.append(
            f'<path d="M {x1:.1f} {y1:.1f} A {r} {r} 0 0 1 {x2:.1f} {y2:.1f}" '
            f'fill="none" stroke="#0E6B6E" stroke-width="1.8" marker-end="url(#tcaArr)"/>'
        )
        # Enzyme label just inside the arc midpoint
        amid = (a1 + a2) / 2
        er = r - 28
        ex, ey = cx + er * math.cos(amid), cy + er * math.sin(amid)
        enz_lines = enzymes[i].split('\n')
        for li, ln in enumerate(enz_lines):
            dy = (li - (len(enz_lines) - 1) / 2) * 8.5
            fill_c = '#A4452C' if '★' in ln else '#334155'
            fw = '700' if '★' in ln else '600'
            parts.append(
                f'<text x="{ex:.1f}" y="{ey + dy + 2.5:.1f}" font-size="6.8" font-weight="{fw}" '
                f'fill="{fill_c}" text-anchor="middle">{ln}</text>'
            )
        # Output badge just outside the arc midpoint
        if outputs[i]:
            txt, tc, bg = outputs[i]
            out_r = r + 35
            ox, oy = cx + out_r * math.cos(amid), cy + out_r * math.sin(amid)
            bw = max(46, len(txt) * 4.5 + 10)
            parts.append(
                f'<rect x="{ox - bw/2:.1f}" y="{oy - 8:.1f}" width="{bw:.1f}" height="15" rx="7.5" '
                f'fill="{bg}" stroke="{tc}" stroke-width="0.9"/>'
            )
            parts.append(
                f'<text x="{ox:.1f}" y="{oy + 2.5:.1f}" font-size="6.6" font-weight="700" '
                f'fill="{tc}" text-anchor="middle">{txt}</text>'
            )

    # Intermediate nodes
    for i, (name, carb) in enumerate(nodes):
        a = math.radians(angles_deg[i])
        nx, ny = cx + r * math.cos(a), cy + r * math.sin(a)
        bw = 74 if len(name) >= 12 else 62
        bh = 25
        fill = '#E6F3F3' if i in (0, 7) else '#FFFFFF'
        stroke = '#094A4D' if i in (0, 7) else '#0E6B6E'
        parts.append(
            f'<rect x="{nx - bw/2:.1f}" y="{ny - bh/2:.1f}" width="{bw}" height="{bh}" rx="5" '
            f'fill="{fill}" stroke="{stroke}" stroke-width="1.3"/>'
        )
        parts.append(
            f'<text x="{nx:.1f}" y="{ny - 1.5:.1f}" font-size="7.6" font-weight="700" '
            f'fill="#094A4D" text-anchor="middle">{name}</text>'
        )
        parts.append(
            f'<text x="{nx:.1f}" y="{ny + 8.5:.1f}" font-size="6.5" fill="#475569" text-anchor="middle">{carb}</text>'
        )

    # Center summary box
    parts.extend([
        f'<circle cx="{cx}" cy="{cy}" r="50" fill="#E6F3F3" stroke="#0E6B6E" stroke-width="1.2" stroke-dasharray="3,2"/>',
        f'<text x="{cx}" y="{cy - 18}" font-size="8.6" font-weight="700" fill="#094A4D" text-anchor="middle">TCA CYCLE</text>',
        f'<text x="{cx}" y="{cy - 7}" font-size="6.6" fill="#334155" text-anchor="middle">Per Acetyl-CoA:</text>',
        f'<text x="{cx}" y="{cy + 4}" font-size="7.0" font-weight="700" fill="#B45309" text-anchor="middle">3 NADH · 1 FADH₂</text>',
        f'<text x="{cx}" y="{cy + 14}" font-size="7.0" font-weight="700" fill="#0E6B6E" text-anchor="middle">1 GTP · 2 CO₂</text>',
        f'<text x="{cx}" y="{cy + 25}" font-size="6.3" fill="#475569" text-anchor="middle">(≈10 ATP eq.)</text>',
        # Legend footnote
        '<text x="215" y="378" font-size="6.8" fill="#A4452C" font-weight="600" text-anchor="middle">★ Irreversible regulated steps: Citrate synthase · IDH · α-KGDH (all inhibited by NADH/ATP)</text>',
        '</svg>',
    ])
    return ''.join(parts)


def make_etc_chemiosmosis() -> str:
    return '''<svg viewBox="0 0 540 275" role="img" aria-label="Mitochondrial electron transport chain Complexes I-IV, ATP synthase Complex V, proton gradient, and inhibitors">
  <defs>
    <marker id="eArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#B45309"/>
    </marker>
    <marker id="hArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0E6B6E"/>
    </marker>
    <marker id="inhX" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 1 1 L 9 9 M 9 1 L 1 9" stroke="#B91C1C" stroke-width="2"/>
    </marker>
  </defs>
  <!-- Zones -->
  <rect x="4" y="4" width="532" height="267" rx="8" fill="#FFFFFF" stroke="#C9E5E5" stroke-width="1.2"/>
  <rect x="6" y="6" width="528" height="84" rx="6" fill="#E6F3F3"/>
  <text x="16" y="21" font-size="8.2" font-weight="700" fill="#094A4D">INTERMEMBRANE SPACE (IMS) — High [H⁺], Low pH (+)</text>

  <!-- Inner Mitochondrial Membrane bilayer -->
  <rect x="6" y="90" width="528" height="72" fill="#D4EAEB"/>
  <line x1="6" y1="92" x2="534" y2="92" stroke="#0E6B6E" stroke-width="2"/>
  <line x1="6" y1="160" x2="534" y2="160" stroke="#0E6B6E" stroke-width="2"/>
  <text x="528" y="126" font-size="5.9" font-weight="700" fill="#094A4D" text-anchor="end">IMM</text>

  <!-- Matrix -->
  <rect x="6" y="162" width="528" height="106" rx="6" fill="#F8FAFC"/>
  <text x="16" y="258" font-size="8.2" font-weight="700" fill="#334155">MITOCHONDRIAL MATRIX — Low [H⁺], High pH (−)</text>

  <!-- Complex I -->
  <rect x="28" y="80" width="56" height="92" rx="8" fill="#0E6B6E" stroke="#094A4D" stroke-width="1.3"/>
  <text x="56" y="114" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">I</text>
  <text x="56" y="126" font-size="6.4" fill="#E6F3F3" text-anchor="middle">NADH</text>
  <text x="56" y="135" font-size="6.4" fill="#E6F3F3" text-anchor="middle">DH</text>
  <text x="56" y="147" font-size="5.8" fill="#CCFBF1" text-anchor="middle">FMN, Fe-S</text>
  <!-- NADH -> NAD+ -->
  <text x="56" y="187" font-size="7.2" font-weight="700" fill="#B45309" text-anchor="middle">NADH → NAD⁺ + H⁺</text>
  <!-- H+ pumped I -->
  <line x1="56" y1="80" x2="56" y2="48" stroke="#0E6B6E" stroke-width="1.8" marker-end="url(#hArr)"/>
  <text x="56" y="42" font-size="7.4" font-weight="700" fill="#094A4D" text-anchor="middle">4 H⁺</text>
  <!-- Inhibitor I -->
  <rect x="16" y="200" width="76" height="24" rx="4" fill="#FEF2F2" stroke="#B91C1C" stroke-width="0.9"/>
  <text x="54" y="211" font-size="6.2" font-weight="700" fill="#B91C1C" text-anchor="middle">Rotenone · Amytal</text>
  <text x="54" y="220" font-size="5.9" fill="#991B1B" text-anchor="middle">Piericidin A</text>

  <!-- Complex II (matrix-facing, does NOT pump H+) -->
  <rect x="108" y="124" width="52" height="48" rx="7" fill="#1D7A7E" stroke="#094A4D" stroke-width="1.3"/>
  <text x="134" y="143" font-size="8.8" font-weight="700" fill="#FFFFFF" text-anchor="middle">II</text>
  <text x="134" y="153" font-size="6.1" fill="#E6F3F3" text-anchor="middle">SDH (FAD)</text>
  <text x="134" y="163" font-size="5.6" fill="#CCFBF1" text-anchor="middle">0 H⁺ pumped</text>
  <text x="134" y="187" font-size="6.9" font-weight="700" fill="#6B46C1" text-anchor="middle">Succ → Fum</text>
  <text x="134" y="196" font-size="6.2" fill="#6B46C1" text-anchor="middle">(FADH₂)</text>
  <rect x="104" y="203" width="60" height="17" rx="4" fill="#FEF2F2" stroke="#B91C1C" stroke-width="0.9"/>
  <text x="134" y="214" font-size="6.1" font-weight="700" fill="#B91C1C" text-anchor="middle">Malonate / TTFA</text>

  <!-- CoQ / Ubiquinone -->
  <ellipse cx="182" cy="116" rx="18" ry="12" fill="#F59E0B" stroke="#92400E" stroke-width="1.2"/>
  <text x="182" y="119" font-size="7.2" font-weight="700" fill="#FFFFFF" text-anchor="middle">Q/QH₂</text>
  <line x1="84" y1="116" x2="162" y2="116" stroke="#B45309" stroke-width="1.5" marker-end="url(#eArr)"/>
  <path d="M 160 142 Q 176 142 180 130" fill="none" stroke="#B45309" stroke-width="1.5" marker-end="url(#eArr)"/>

  <!-- Complex III -->
  <rect x="216" y="80" width="56" height="92" rx="8" fill="#0E6B6E" stroke="#094A4D" stroke-width="1.3"/>
  <text x="244" y="114" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">III</text>
  <text x="244" y="126" font-size="6.3" fill="#E6F3F3" text-anchor="middle">Cyt bc₁</text>
  <text x="244" y="137" font-size="5.9" fill="#CCFBF1" text-anchor="middle">Q-cycle</text>
  <line x1="200" y1="116" x2="214" y2="116" stroke="#B45309" stroke-width="1.5" marker-end="url(#eArr)"/>
  <line x1="244" y1="80" x2="244" y2="48" stroke="#0E6B6E" stroke-width="1.8" marker-end="url(#hArr)"/>
  <text x="244" y="42" font-size="7.4" font-weight="700" fill="#094A4D" text-anchor="middle">4 H⁺</text>
  <rect x="206" y="200" width="76" height="24" rx="4" fill="#FEF2F2" stroke="#B91C1C" stroke-width="0.9"/>
  <text x="244" y="211" font-size="6.2" font-weight="700" fill="#B91C1C" text-anchor="middle">Antimycin A</text>
  <text x="244" y="220" font-size="5.9" fill="#991B1B" text-anchor="middle">Myxothiazol</text>

  <!-- Cyt c -->
  <circle cx="294" cy="83" r="13" fill="#DC2626" stroke="#7F1D1D" stroke-width="1.2"/>
  <text x="294" y="86" font-size="6.8" font-weight="700" fill="#FFFFFF" text-anchor="middle">Cyt c</text>
  <path d="M 272 100 Q 277 83 280 83" fill="none" stroke="#B45309" stroke-width="1.4" marker-end="url(#eArr)"/>
  <path d="M 307 83 Q 312 83 317 100" fill="none" stroke="#B45309" stroke-width="1.4" marker-end="url(#eArr)"/>

  <!-- Complex IV -->
  <rect x="318" y="80" width="58" height="92" rx="8" fill="#0E6B6E" stroke="#094A4D" stroke-width="1.3"/>
  <text x="347" y="114" font-size="9" font-weight="700" fill="#FFFFFF" text-anchor="middle">IV</text>
  <text x="347" y="126" font-size="6.3" fill="#E6F3F3" text-anchor="middle">Cyt c Ox.</text>
  <text x="347" y="137" font-size="5.9" fill="#CCFBF1" text-anchor="middle">Cu, a, a₃</text>
  <line x1="347" y1="80" x2="347" y2="48" stroke="#0E6B6E" stroke-width="1.8" marker-end="url(#hArr)"/>
  <text x="347" y="42" font-size="7.4" font-weight="700" fill="#094A4D" text-anchor="middle">2 H⁺</text>
  <text x="347" y="187" font-size="7.0" font-weight="700" fill="#094A4D" text-anchor="middle">½O₂ + 2H⁺ → H₂O</text>
  <rect x="310" y="200" width="76" height="24" rx="4" fill="#FEF2F2" stroke="#B91C1C" stroke-width="0.9"/>
  <text x="348" y="211" font-size="6.2" font-weight="700" fill="#B91C1C" text-anchor="middle">CN⁻ · CO · N₃⁻</text>
  <text x="348" y="220" font-size="5.9" fill="#991B1B" text-anchor="middle">H₂S</text>

  <!-- Uncoupler channel -->
  <rect x="396" y="88" width="32" height="76" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2" stroke-dasharray="3,2"/>
  <text x="412" y="121" font-size="6.0" font-weight="700" fill="#92400E" text-anchor="middle">UCP1</text>
  <text x="412" y="130" font-size="5.6" fill="#92400E" text-anchor="middle">DNP</text>
  <text x="412" y="139" font-size="5.6" fill="#92400E" text-anchor="middle">FCCP</text>
  <line x1="412" y1="68" x2="412" y2="180" stroke="#D97706" stroke-width="1.5" stroke-dasharray="3,2" marker-end="url(#eArr)"/>
  <text x="412" y="191" font-size="6.1" font-weight="700" fill="#92400E" text-anchor="middle">Heat</text>

  <!-- Complex V: ATP Synthase -->
  <rect x="454" y="86" width="44" height="68" rx="6" fill="#094A4D" stroke="#063133" stroke-width="1.3"/>
  <text x="476" y="124" font-size="8.0" font-weight="700" fill="#FFFFFF" text-anchor="middle">F₀</text>
  <ellipse cx="476" cy="176" rx="30" ry="18" fill="#0E6B6E" stroke="#094A4D" stroke-width="1.3"/>
  <text x="476" y="175" font-size="8.0" font-weight="700" fill="#FFFFFF" text-anchor="middle">F₁ (V)</text>
  <text x="476" y="185" font-size="5.8" fill="#E6F3F3" text-anchor="middle">ATP Synthase</text>
  <!-- H+ flowing back in -->
  <line x1="476" y1="48" x2="476" y2="83" stroke="#0E6B6E" stroke-width="2.0" marker-end="url(#hArr)"/>
  <text x="476" y="42" font-size="7.1" font-weight="700" fill="#094A4D" text-anchor="middle">~4 H⁺ / ATP</text>
  <text x="476" y="206" font-size="7.0" font-weight="700" fill="#0E6B6E" text-anchor="middle">ADP + Pᵢ → ATP</text>
  <rect x="438" y="213" width="76" height="22" rx="4" fill="#FEF2F2" stroke="#B91C1C" stroke-width="0.9"/>
  <text x="476" y="223" font-size="6.1" font-weight="700" fill="#B91C1C" text-anchor="middle">Oligomycin (F₀)</text>
  <text x="476" y="232" font-size="5.8" fill="#991B1B" text-anchor="middle">Atractyloside (ANT)</text>

  <!-- Summary strip -->
  <text x="310" y="246" font-size="6.6" font-weight="600" fill="#094A4D" text-anchor="middle">Total H⁺ pumped: NADH = 10 H⁺ (≈2.5 ATP) · FADH₂ = 6 H⁺ (≈1.5 ATP) · PMF = ΔpH + ΔΨ</text>
</svg>'''


def make_ppp_flow() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('G6P', 'Glucose-6-P\n(6C)', highlight=True)
    f.node('OX1', '6-P-Gluconolactone\n[G6PD ★]\n+1 NADPH')
    f.node('OX2', '6-P-Gluconate\n(Lactonase)')
    f.node('RU5P', 'Ribulose-5-P (5C)\n2 NADPH + CO₂ net', highlight=True)
    f.node('R5P', 'Ribose-5-P (5C)\n→ Nucleotides\n(DNA / RNA / ATP)')
    f.node('NONOX', 'Non-Oxidative\nTransketolase (TPP)\n& Transaldolase', highlight=True)
    f.node('RECY', 'F6P (6C) + G3P (3C)\n→ Glycolysis /\nGluconeogenesis')
    f.edge('G6P', 'OX1', 'NADP⁺→NADPH')
    f.edge('OX1', 'OX2', 'H₂O')
    f.edge('OX2', 'RU5P', '6-PG DH')
    f.edge('RU5P', 'R5P', 'isomerase')
    f.edge('R5P', 'NONOX', '⇄ Xu5P (5C)')
    f.edge('NONOX', 'RECY', '3×5C ⇄ 2×6C+1×3C')
    return f.to_svg(aria_label='Pentose Phosphate Pathway oxidative and non-oxidative phases')


def make_beta_oxidation() -> str:
    return '''<svg viewBox="0 0 530 198" role="img" aria-label="Beta-oxidation pathway with carnitine shuttle, 4-step spiral, and ketogenesis">
  <defs>
    <marker id="bArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0E6B6E"/>
    </marker>
    <marker id="bKet" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#6B46C1"/>
    </marker>
  </defs>
  <rect x="4" y="4" width="522" height="190" rx="8" fill="#F8FCFC" stroke="#C9E5E5" stroke-width="1.2"/>

  <!-- Left zone: Activation + Carnitine Shuttle -->
  <rect x="14" y="16" width="166" height="164" rx="7" fill="#FFFFFF" stroke="#C9E5E5" stroke-width="1.1"/>
  <text x="97" y="30" font-size="6.8" font-weight="700" fill="#475569" text-anchor="middle">CYTOSOL → MITOCHONDRIA</text>

  <rect x="26" y="40" width="142" height="36" rx="5" fill="#E6F3F3" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="97" y="54" font-size="7.3" font-weight="700" fill="#094A4D" text-anchor="middle">Fatty Acid Activation</text>
  <text x="97" y="65" font-size="5.9" fill="#334155" text-anchor="middle">Acyl-CoA synthetase (−2 ATP eq.)</text>

  <line x1="97" y1="76" x2="97" y2="96" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#bArr)"/>
  <text x="103" y="89" font-size="5.6" fill="#334155">≥12C FA</text>

  <rect x="26" y="98" width="142" height="44" rx="5" fill="#0E6B6E" stroke="#094A4D" stroke-width="1.2"/>
  <text x="97" y="112" font-size="7.3" font-weight="700" fill="#FFFFFF" text-anchor="middle">Carnitine Shuttle</text>
  <text x="97" y="123" font-size="5.9" fill="#CCFBF1" text-anchor="middle">CPT-I (OMM) → CACT → CPT-II</text>
  <text x="97" y="134" font-size="5.8" font-weight="700" fill="#FDE68A" text-anchor="middle">★ Inhibited by Malonyl-CoA</text>

  <text x="97" y="160" font-size="5.8" fill="#475569" text-anchor="middle">Palmitate (C16:0): 7 spirals</text>
  <text x="97" y="170" font-size="5.9" font-weight="700" fill="#094A4D" text-anchor="middle">→ 8 Acetyl-CoA = 106 ATP net</text>

  <!-- Entry arrow to 4-step spiral -->
  <line x1="168" y1="120" x2="196" y2="120" stroke="#0E6B6E" stroke-width="1.6" marker-end="url(#bArr)"/>

  <!-- Right zone: 4-step spiral -->
  <rect x="196" y="16" width="212" height="164" rx="7" fill="#E6F3F3" stroke="#0E6B6E" stroke-width="1.3" stroke-dasharray="4,2"/>
  <text x="302" y="30" font-size="6.9" font-weight="700" fill="#094A4D" text-anchor="middle">MATRIX: 4-STEP β-OXIDATION SPIRAL</text>

  <rect x="208" y="42" width="188" height="25" rx="4" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.1"/>
  <text x="302" y="53" font-size="6.8" font-weight="700" fill="#094A4D" text-anchor="middle">1. Oxidation · Acyl-CoA DH</text>
  <text x="302" y="62" font-size="5.7" fill="#6B46C1" text-anchor="middle">FAD → FADH₂ (trans-Δ²-enoyl-CoA)</text>

  <line x1="302" y1="67" x2="302" y2="75" stroke="#0E6B6E" stroke-width="1.3" marker-end="url(#bArr)"/>

  <rect x="208" y="76" width="188" height="25" rx="4" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.1"/>
  <text x="302" y="87" font-size="6.8" font-weight="700" fill="#094A4D" text-anchor="middle">2. Hydration · Enoyl-CoA Hydratase</text>
  <text x="302" y="96" font-size="5.7" fill="#475569" text-anchor="middle">+H₂O → L-3-hydroxyacyl-CoA</text>

  <line x1="302" y1="101" x2="302" y2="109" stroke="#0E6B6E" stroke-width="1.3" marker-end="url(#bArr)"/>

  <rect x="208" y="110" width="188" height="25" rx="4" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.1"/>
  <text x="302" y="121" font-size="6.8" font-weight="700" fill="#094A4D" text-anchor="middle">3. Oxidation · 3-OH-Acyl-CoA DH</text>
  <text x="302" y="130" font-size="5.7" fill="#B45309" text-anchor="middle">NAD⁺ → NADH (3-ketoacyl-CoA)</text>

  <line x1="302" y1="135" x2="302" y2="143" stroke="#0E6B6E" stroke-width="1.3" marker-end="url(#bArr)"/>

  <rect x="208" y="144" width="188" height="26" rx="4" fill="#094A4D"/>
  <text x="302" y="155" font-size="6.8" font-weight="700" fill="#FFFFFF" text-anchor="middle">4. Thiolytic Cleavage · Thiolase</text>
  <text x="302" y="164" font-size="5.7" fill="#CCFBF1" text-anchor="middle">+CoA-SH → Acetyl-CoA + Acyl-CoA (n−2)</text>

  <!-- Loop back arrow for n-2 -->
  <path d="M 208 157 Q 200 105 208 55" fill="none" stroke="#0E6B6E" stroke-width="1.1" stroke-dasharray="2,2" marker-end="url(#bArr)"/>

  <!-- Outputs on far right: TCA vs Ketogenesis -->
  <line x1="396" y1="157" x2="424" y2="86" stroke="#0E6B6E" stroke-width="1.4" marker-end="url(#bArr)"/>
  <line x1="396" y1="157" x2="424" y2="148" stroke="#6B46C1" stroke-width="1.4" marker-end="url(#bKet)"/>

  <rect x="426" y="54" width="90" height="44" rx="5" fill="#E6F3F3" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="471" y="70" font-size="7.1" font-weight="700" fill="#094A4D" text-anchor="middle">TCA Cycle</text>
  <text x="471" y="81" font-size="5.7" fill="#334155" text-anchor="middle">CO₂ + H₂O + ATP</text>
  <text x="471" y="91" font-size="5.6" fill="#0E6B6E" text-anchor="middle">(10 ATP / AcCoA)</text>

  <rect x="426" y="122" width="90" height="52" rx="5" fill="#F3E8FF" stroke="#6B46C1" stroke-width="1.2"/>
  <text x="471" y="136" font-size="6.9" font-weight="700" fill="#5B21B6" text-anchor="middle">Ketogenesis</text>
  <text x="471" y="146" font-size="5.5" fill="#4C1D95" text-anchor="middle">Liver (fasting/DM):</text>
  <text x="471" y="156" font-size="5.6" fill="#4C1D95" text-anchor="middle">Acetoacetate</text>
  <text x="471" y="166" font-size="5.5" fill="#4C1D95" text-anchor="middle">β-OHB · Acetone</text>
</svg>'''


def make_urea_cycle() -> str:
    return '''<svg viewBox="0 0 490 274" role="img" aria-label="Urea cycle across mitochondrial matrix and cytosol">
  <defs>
    <marker id="uArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0E6B6E"/>
    </marker>
    <marker id="uDash" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#6B46C1"/>
    </marker>
  </defs>
  <!-- Outer card -->
  <rect x="4" y="4" width="482" height="266" rx="8" fill="#FFFFFF" stroke="#C9E5E5" stroke-width="1.2"/>
  <!-- Mitochondrial compartment -->
  <rect x="14" y="16" width="194" height="232" rx="14" fill="#E6F3F3" stroke="#0E6B6E" stroke-width="1.5" stroke-dasharray="5,3"/>
  <text x="111" y="34" font-size="8.0" font-weight="700" fill="#094A4D" text-anchor="middle">MITOCHONDRIAL MATRIX</text>

  <!-- Cytosol compartment -->
  <rect x="224" y="16" width="250" height="232" rx="10" fill="#F8FAFC" stroke="#C9E5E5" stroke-width="1.2"/>
  <text x="349" y="34" font-size="8.0" font-weight="700" fill="#334155" text-anchor="middle">CYTOSOL (Hepatocytes)</text>

  <!-- Inputs to CPS-I -->
  <text x="111" y="54" font-size="7.1" font-weight="700" fill="#094A4D" text-anchor="middle">NH₄⁺ + HCO₃⁻ + 2 ATP</text>
  <line x1="111" y1="59" x2="111" y2="82" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#uArr)"/>
  <text x="111" y="72" font-size="6.3" font-weight="700" fill="#A4452C" text-anchor="middle">CPS-I ★ (+NAG)</text>

  <!-- Carbamoyl-P -->
  <rect x="49" y="84" width="124" height="28" rx="5" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="111" y="101" font-size="7.6" font-weight="700" fill="#094A4D" text-anchor="middle">Carbamoyl Phosphate</text>

  <line x1="111" y1="112" x2="111" y2="146" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#uArr)"/>
  <text x="148" y="132" font-size="6.5" font-weight="700" fill="#334155">OTC</text>

  <!-- Citrulline (mito) -->
  <rect x="61" y="148" width="100" height="28" rx="5" fill="#0E6B6E" stroke="#094A4D" stroke-width="1.2"/>
  <text x="111" y="165" font-size="7.8" font-weight="700" fill="#FFFFFF" text-anchor="middle">Citrulline</text>

  <!-- Ornithine (mito) -->
  <rect x="61" y="204" width="100" height="26" rx="5" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="111" y="220" font-size="7.5" font-weight="700" fill="#094A4D" text-anchor="middle">Ornithine</text>
  <path d="M 61 217 Q 32 180 61 134 Q 82 128 106 128" fill="none" stroke="#0E6B6E" stroke-width="1.3" marker-end="url(#uArr)"/>

  <!-- Citrulline transport out -->
  <line x1="161" y1="162" x2="246" y2="162" stroke="#0E6B6E" stroke-width="1.6" marker-end="url(#uArr)"/>
  <text x="216" y="154" font-size="5.8" font-weight="600" fill="#094A4D" text-anchor="middle">ORNT1</text>

  <!-- Citrulline (cytosol) -->
  <rect x="248" y="148" width="84" height="28" rx="5" fill="#E6F3F3" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="290" y="165" font-size="7.6" font-weight="700" fill="#094A4D" text-anchor="middle">Citrulline</text>

  <!-- Arrow up to Argininosuccinate -->
  <line x1="290" y1="148" x2="290" y2="112" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#uArr)"/>
  <text x="255" y="131" font-size="6.1" font-weight="700" fill="#334155" text-anchor="middle">ASS</text>
  <text x="332" y="129" font-size="5.9" fill="#B45309" text-anchor="middle">+Asp, +ATP</text>
  <text x="332" y="137" font-size="5.7" fill="#B45309" text-anchor="middle">→AMP+PPᵢ</text>

  <!-- Argininosuccinate -->
  <rect x="242" y="82" width="110" height="28" rx="5" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="297" y="99" font-size="7.4" font-weight="700" fill="#094A4D" text-anchor="middle">Argininosuccinate</text>

  <!-- Arrow right to Arginine -->
  <line x1="352" y1="96" x2="386" y2="96" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#uArr)"/>
  <text x="369" y="88" font-size="6.2" font-weight="700" fill="#334155" text-anchor="middle">ASL</text>
  <!-- Fumarate branch (Krebs bicycle) -->
  <line x1="369" y1="96" x2="369" y2="59" stroke="#6B46C1" stroke-width="1.3" stroke-dasharray="3,2" marker-end="url(#uDash)"/>
  <text x="369" y="54" font-size="6.4" font-weight="700" fill="#6B46C1" text-anchor="middle">Fumarate → TCA</text>

  <!-- Arginine -->
  <rect x="388" y="82" width="74" height="28" rx="5" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="425" y="99" font-size="7.6" font-weight="700" fill="#094A4D" text-anchor="middle">Arginine</text>

  <!-- Arrow down to Ornithine (cytosol) -->
  <line x1="425" y1="110" x2="425" y2="202" stroke="#0E6B6E" stroke-width="1.5" marker-end="url(#uArr)"/>
  <text x="448" y="156" font-size="6.2" font-weight="700" fill="#334155" text-anchor="middle">Arginase</text>
  <text x="448" y="165" font-size="5.8" fill="#475569" text-anchor="middle">(+H₂O)</text>
  <!-- Urea release -->
  <rect x="342" y="158" width="60" height="22" rx="11" fill="#094A4D"/>
  <text x="372" y="172" font-size="7.2" font-weight="700" fill="#FFFFFF" text-anchor="middle">UREA</text>
  <line x1="425" y1="169" x2="404" y2="169" stroke="#094A4D" stroke-width="1.3" marker-end="url(#uArr)"/>

  <!-- Ornithine (cytosol) -->
  <rect x="378" y="204" width="84" height="26" rx="5" fill="#E6F3F3" stroke="#0E6B6E" stroke-width="1.2"/>
  <text x="420" y="220" font-size="7.5" font-weight="700" fill="#094A4D" text-anchor="middle">Ornithine</text>
  <!-- Ornithine transport back into mito -->
  <line x1="378" y1="217" x2="163" y2="217" stroke="#0E6B6E" stroke-width="1.6" marker-end="url(#uArr)"/>
  <text x="270" y="212" font-size="5.9" font-weight="600" fill="#094A4D" text-anchor="middle">Ornithine transporter (ORNT1)</text>

  <!-- Net cost footer -->
  <text x="245" y="261" font-size="6.5" fill="#334155" font-weight="600" text-anchor="middle">Net cost: 4 high-energy ~P bonds (2 ATP→2 ADP + 1 ATP→AMP+PPᵢ) · 2 N atoms: NH₄⁺ + Aspartate</text>
</svg>'''


def make_photosynthesis_z() -> str:
    return '''<svg viewBox="0 0 530 280" role="img" aria-label="Z-scheme of photosynthetic electron transport from water to NADPH with cyclic electron flow">
  <defs>
    <marker id="zArr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#0E6B6E"/>
    </marker>
    <marker id="zLight" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#D97706"/>
    </marker>
    <marker id="zCyc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
      <path d="M 0 1.5 L 8.5 5 L 0 8.5 z" fill="#6B46C1"/>
    </marker>
  </defs>
  <!-- Background -->
  <rect x="4" y="4" width="522" height="272" rx="8" fill="#F8FCFC" stroke="#C9E5E5" stroke-width="1.2"/>

  <!-- Y-axis: Redox Potential E°' (V) -->
  <line x1="56" y1="26" x2="56" y2="232" stroke="#334155" stroke-width="1.3"/>
  <text x="16" y="128" font-size="7.6" font-weight="700" fill="#094A4D" text-anchor="middle" transform="rotate(-90 16 128)">Redox Potential E°′ (V)</text>
  <line x1="52" y1="36" x2="56" y2="36" stroke="#334155"/><text x="49" y="39" font-size="6.8" fill="#475569" text-anchor="end">−1.2</text>
  <line x1="52" y1="74" x2="56" y2="74" stroke="#334155"/><text x="49" y="77" font-size="6.8" fill="#475569" text-anchor="end">−0.8</text>
  <line x1="52" y1="112" x2="56" y2="112" stroke="#334155"/><text x="49" y="115" font-size="6.8" fill="#475569" text-anchor="end">−0.4</text>
  <line x1="52" y1="150" x2="56" y2="150" stroke="#334155"/><text x="49" y="153" font-size="6.8" fill="#475569" text-anchor="end">0.0</text>
  <line x1="52" y1="188" x2="56" y2="188" stroke="#334155"/><text x="49" y="191" font-size="6.8" fill="#475569" text-anchor="end">+0.4</text>
  <line x1="52" y1="226" x2="56" y2="226" stroke="#334155"/><text x="49" y="229" font-size="6.8" fill="#475569" text-anchor="end">+0.8</text>

  <!-- Subtle horizontal grid -->
  <line x1="56" y1="150" x2="508" y2="150" stroke="#CBD5E1" stroke-width="0.6" stroke-dasharray="3,3"/>

  <!-- Water splitting -->
  <text x="88" y="242" font-size="6.8" font-weight="700" fill="#094A4D" text-anchor="middle">2 H₂O → O₂ + 4H⁺ + 4e⁻</text>
  <text x="88" y="252" font-size="6.0" fill="#475569" text-anchor="middle">(Mn₄CaO₅ OEC, +0.82 V)</text>
  <line x1="94" y1="228" x2="118" y2="228" stroke="#0E6B6E" stroke-width="1.6" marker-end="url(#zArr)"/>

  <!-- PSII P680 -->
  <rect x="120" y="214" width="52" height="24" rx="5" fill="#0E6B6E" stroke="#094A4D" stroke-width="1.2"/>
  <text x="146" y="229" font-size="7.4" font-weight="700" fill="#FFFFFF" text-anchor="middle">P680 (PSII)</text>

  <!-- Photon excitation PSII -> P680* -->
  <line x1="146" y1="214" x2="146" y2="96" stroke="#D97706" stroke-width="2.0" marker-end="url(#zLight)"/>
  <text x="128" y="158" font-size="6.8" font-weight="700" fill="#B45309" text-anchor="end">hν (680 nm)</text>

  <!-- P680* / Pheo -->
  <rect x="120" y="68" width="54" height="24" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
  <text x="147" y="83" font-size="7.1" font-weight="700" fill="#92400E" text-anchor="middle">P680* → Pheo</text>

  <!-- PQ -> Cyt b6f -> PC -->
  <line x1="174" y1="80" x2="208" y2="112" stroke="#0E6B6E" stroke-width="1.6" marker-end="url(#zArr)"/>
  <rect x="206" y="114" width="44" height="20" rx="5" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.1"/>
  <text x="228" y="127" font-size="6.8" font-weight="700" fill="#094A4D" text-anchor="middle">PQ / PQH₂</text>

  <line x1="228" y1="134" x2="246" y2="152" stroke="#0E6B6E" stroke-width="1.6" marker-end="url(#zArr)"/>
  <rect x="234" y="152" width="54" height="24" rx="5" fill="#0E6B6E" stroke="#094A4D" stroke-width="1.2"/>
  <text x="261" y="163" font-size="6.9" font-weight="700" fill="#FFFFFF" text-anchor="middle">Cyt b₆f</text>
  <text x="261" y="172" font-size="5.6" fill="#CCFBF1" text-anchor="middle">pumps H⁺ → ATP</text>

  <line x1="288" y1="168" x2="312" y2="180" stroke="#0E6B6E" stroke-width="1.6" marker-end="url(#zArr)"/>
  <circle cx="322" cy="182" r="12" fill="#2563EB" stroke="#1E3A8A" stroke-width="1.1"/>
  <text x="322" y="185" font-size="6.7" font-weight="700" fill="#FFFFFF" text-anchor="middle">PC</text>
  <line x1="334" y1="186" x2="352" y2="188" stroke="#0E6B6E" stroke-width="1.6" marker-end="url(#zArr)"/>

  <!-- PSI P700 -->
  <rect x="354" y="178" width="52" height="24" rx="5" fill="#0E6B6E" stroke="#094A4D" stroke-width="1.2"/>
  <text x="380" y="193" font-size="7.4" font-weight="700" fill="#FFFFFF" text-anchor="middle">P700 (PSI)</text>

  <!-- Photon excitation PSI -> P700* -->
  <line x1="380" y1="178" x2="380" y2="56" stroke="#D97706" stroke-width="2.0" marker-end="url(#zLight)"/>
  <text x="369" y="122" font-size="6.8" font-weight="700" fill="#B45309" text-anchor="end">hν (700 nm)</text>

  <!-- P700* / A0 / Fe-S -->
  <rect x="352" y="28" width="56" height="24" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
  <text x="380" y="43" font-size="7.0" font-weight="700" fill="#92400E" text-anchor="middle">P700* → Fe-S</text>

  <!-- Fd -> FNR -> NADPH -->
  <line x1="408" y1="40" x2="432" y2="66" stroke="#0E6B6E" stroke-width="1.6" marker-end="url(#zArr)"/>
  <rect x="424" y="68" width="38" height="20" rx="5" fill="#FFFFFF" stroke="#0E6B6E" stroke-width="1.1"/>
  <text x="443" y="81" font-size="7.0" font-weight="700" fill="#094A4D" text-anchor="middle">Fd</text>

  <line x1="448" y1="88" x2="466" y2="112" stroke="#0E6B6E" stroke-width="1.6" marker-end="url(#zArr)"/>
  <rect x="442" y="114" width="74" height="24" rx="5" fill="#094A4D"/>
  <text x="479" y="125" font-size="6.6" font-weight="700" fill="#FFFFFF" text-anchor="middle">FNR → NADPH</text>
  <text x="479" y="134" font-size="5.6" fill="#CCFBF1" text-anchor="middle">E°′ ≈ −0.32 V</text>

  <!-- Cyclic electron flow dashed arc -->
  <path d="M 424 78 Q 310 92 268 150" fill="none" stroke="#6B46C1" stroke-width="1.5" stroke-dasharray="4,3" marker-end="url(#zCyc)"/>
  <text x="308" y="92" font-size="6.0" font-weight="700" fill="#6B46C1" text-anchor="middle">Cyclic flow (+ATP, no NADPH/O₂)</text>

  <!-- Compact C3/C4/CAM strip -->
  <rect x="64" y="258" width="452" height="14" rx="3" fill="#E6F3F3"/>
  <text x="290" y="268" font-size="6.2" font-weight="700" fill="#094A4D" text-anchor="middle">Carbon Fixation: C3 (RuBisCO → 3-PGA) · C4 (PEP-C → OAA, Kranz anatomy) · CAM (night CO₂ → malate, day Calvin)</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    figs = {
        'conceptMap': (
            make_concept_map(),
            None,
        ),
        'glycolysisFlow': (
            make_glycolysis_flow(),
            'Glycolysis (10 steps, cytosol): HK, PFK-1, PK are irreversible and paired with gluconeogenesis bypasses (G6Pase, FBPase-1, PC+PEPCK).',
        ),
        'tcaCycle': (
            make_tca_cycle(),
            'TCA cycle (mitochondrial matrix): each Acetyl-CoA yields 3 NADH, 1 FADH₂, 1 GTP, and 2 CO₂ (~10 ATP eq.).',
        ),
        'etcChemiosmosis': (
            make_etc_chemiosmosis(),
            'Inner mitochondrial membrane: Complexes I, III, IV pump H⁺ (10 H⁺/NADH, 6 H⁺/FADH₂); red boxes show classic site-specific inhibitors.',
        ),
        'pppFlow': (
            make_ppp_flow(),
            'PPP (cytosol): oxidative phase yields 2 NADPH + 1 CO₂ + ribulose-5-P; non-oxidative phase interconverts 3C–7C sugars via TK (TPP) & TA.',
        ),
        'betaOxidation': (
            make_beta_oxidation(),
            'β-Oxidation (matrix): carnitine shuttle gates long-chain acyl-CoA entry; each spiral yields 1 FADH₂ + 1 NADH + 1 Acetyl-CoA.',
        ),
        'ureaCycle': (
            make_urea_cycle(),
            'Urea cycle (hepatocytes): CPS-I & OTC in matrix, ASS/ASL/Arginase in cytosol; fumarate links back to TCA (Krebs bicycle).',
        ),
        'photosynthesisZ': (
            make_photosynthesis_z(),
            'Z-scheme: two light reactions lift electrons from H₂O (+0.82 V) to NADPH (−0.32 V) while Cyt b₆f builds the lumen H⁺ gradient for ATP.',
        ),
    }

    out_path = os.path.join(
        os.path.dirname(__file__),
        'sheets', 'gate_xl', 'figs', 'bio-metabolism.mjs',
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)

    with open(out_path, 'w', encoding='utf-8') as f:
        f.write('// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_metab_figs.py\n')
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        for name, (svg, cap) in figs.items():
            if cap is None:
                f.write(f'export const {name} = {js_str(svg)}\n')
            else:
                f.write(f'export const {name} = fig({js_str(svg)}, String.raw`{cap}`)\n')

    print(f'Wrote {out_path} ({len(figs)} figures)')


if __name__ == '__main__':
    main()
