#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Botany/Zoology Ch 02:
Genetics (theme 'pine').
Outputs: tools/notes/sheets/gate_xl/figs/bio-genetics.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


# Pine theme palette for crisp custom SVGs
P_DARK = '#1F4D3A'
P_MID = '#2D6A4F'
P_SOFT = '#EDF5F0'
P_BG = '#F5F9F6'
P_BORD = '#A7C4B5'
ACC = '#B85C2A'
ACC_SOFT = '#FBEFE8'
TEAL = '#2C6E7F'
TEAL_SOFT = '#E9F3F5'
GOLD = '#9E741B'
GOLD_SOFT = '#FAF4E4'
INK = '#1B2A23'
MUTED = '#4D6157'


def make_concept_map() -> str:
    f = FlowSpec(theme='pine', rankdir='LR')
    f.node('M', 'Mendelian Laws\nSegregation · Assortment\nChi-Square Tests', highlight=True)
    f.node('GI', 'Gene Interactions\nEpistasis · Ratios\nComplementation')
    f.node('LM', 'Linkage & Mapping\n3-Point · CoC · I\nTetrad Analysis', highlight=True)
    f.node('SD', 'Sex, Extra-Nuc &\nChromosomes\nX-Linked · mtDNA · Aneuploidy')
    f.node('MU', 'Mutations &\nReversion\nMutagens · Ames Test')
    f.node('PG', 'Pop. & Human\nGenetics\nHWE · Drift · Pedigrees', highlight=True)
    f.edge('M', 'GI', 'non-allelic')
    f.edge('M', 'LM', 'linked loci')
    f.edge('LM', 'SD', 'cytogenetics')
    f.edge('SD', 'MU', 'DNA/chr change')
    f.edge('MU', 'PG', 'allele freq Δ')
    return f.to_svg(aria_label='GATE XL Genetics concept map from Mendelian laws to population and human genetics')


def make_epistasis_ratios() -> str:
    # Horizontal stacked bar chart comparing modified dihybrid F2 ratios (out of 16)
    rows = [
        ('Independent (9:3:3:1)', [(9, P_DARK, '9'), (3, P_MID, '3'), (3, TEAL, '3'), (1, ACC, '1')], 'No epistasis'),
        ('Complementary (9:7)', [(9, P_DARK, '9'), (7, ACC, '7')], 'Both dom. needed'),
        ('Recessive epistasis (9:3:4)', [(9, P_DARK, '9'), (3, TEAL, '3'), (4, ACC, '4')], 'aa masks B/b'),
        ('Dominant epistasis (12:3:1)', [(12, P_DARK, '12'), (3, TEAL, '3'), (1, ACC, '1')], 'A_ masks B/b'),
        ('Dom. suppression (13:3)', [(13, P_DARK, '13'), (3, ACC, '3')], 'A_ inhibits B_'),
        ('Duplicate dom. (15:1)', [(15, P_DARK, '15'), (1, ACC, '1')], 'Either dom. suffices'),
        ('Polymerism (9:6:1)', [(9, P_DARK, '9'), (6, GOLD, '6'), (1, ACC, '1')], 'Additive dom.'),
    ]
    bar_x = 178
    bar_w = 272  # 17 px per unit (16 * 17 = 272)
    u = 17
    elems = [
        f'<svg viewBox="0 0 560 226" role="img" aria-label="Modified dihybrid F2 phenotypic ratios out of 16 for epistasis models">',
        f'<rect x="4" y="4" width="552" height="218" rx="7" fill="{P_BG}" stroke="{P_BORD}" stroke-width="1.1"/>',
        f'<text x="16" y="24" font-size="11" font-weight="700" fill="{P_DARK}">Modified Dihybrid F₂ Ratios (Total = 16 parts)</text>',
        f'<text x="462" y="24" font-size="9.5" font-weight="700" fill="{MUTED}">Mechanism</text>',
        f'<line x1="14" y1="30" x2="546" y2="30" stroke="{P_BORD}" stroke-width="0.9"/>',
    ]
    y = 40
    for label, segs, note in rows:
        elems.append(f'<text x="170" y="{y + 13}" font-size="9.2" font-weight="600" fill="{INK}" text-anchor="end">{label}</text>')
        cx = bar_x
        for val, col, txt in segs:
            w = val * u
            elems.append(f'<rect x="{cx}" y="{y}" width="{w - 1}" height="18" rx="2.5" fill="{col}"/>')
            if w >= 16:
                elems.append(f'<text x="{cx + (w - 1) / 2:.1f}" y="{y + 12.5}" font-size="9.2" font-weight="700" fill="#FFFFFF" text-anchor="middle">{txt}</text>')
            cx += w
        elems.append(f'<text x="462" y="{y + 13}" font-size="8.6" fill="{MUTED}">{note}</text>')
        y += 25
    # Scale ticks
    for tick in [0, 4, 8, 12, 16]:
        tx = bar_x + tick * u
        elems.append(f'<line x1="{tx}" y1="212" x2="{tx}" y2="216" stroke="{MUTED}" stroke-width="0.9"/>')
        elems.append(f'<text x="{tx}" y="220" font-size="7.5" fill="{MUTED}" text-anchor="middle"></text>')
    elems.append(f'<text x="{bar_x + bar_w / 2}" y="216" font-size="8" fill="{MUTED}" text-anchor="middle">Phenotypic class proportion (each segment width = k/16 of F₂)</text>')
    elems.append('</svg>')
    return ''.join(elems)


def make_three_point_cross() -> str:
    return f'''<svg viewBox="0 0 560 220" role="img" aria-label="Three-point testcross showing gene order A-C-B, single crossovers, double crossover, CoC and interference">
  <rect x="4" y="4" width="552" height="212" rx="7" fill="{P_BG}" stroke="{P_BORD}" stroke-width="1.1"/>
  <text x="16" y="23" font-size="11" font-weight="700" fill="{P_DARK}">Three-Point Testcross: Determining Gene Order, Map Distances &amp; Interference</text>
  <line x1="14" y1="30" x2="546" y2="30" stroke="{P_BORD}" stroke-width="0.9"/>

  <!-- Chromosome map top -->
  <text x="18" y="54" font-size="9" font-weight="700" fill="{INK}">True Order (from P vs DCO):</text>
  <line x1="175" y1="50" x2="365" y2="50" stroke="{P_DARK}" stroke-width="3.2" stroke-linecap="round"/>
  <line x1="175" y1="68" x2="365" y2="68" stroke="{ACC}" stroke-width="3.2" stroke-linecap="round"/>
  <!-- Loci dots -->
  <circle cx="195" cy="50" r="4.5" fill="{P_DARK}"/><circle cx="195" cy="68" r="4.5" fill="{ACC}"/>
  <circle cx="275" cy="50" r="4.5" fill="{P_DARK}"/><circle cx="275" cy="68" r="4.5" fill="{ACC}"/>
  <circle cx="345" cy="50" r="4.5" fill="{P_DARK}"/><circle cx="345" cy="68" r="4.5" fill="{ACC}"/>
  <text x="195" y="42" font-size="9.5" font-weight="700" fill="{P_DARK}" text-anchor="middle">A</text>
  <text x="275" y="42" font-size="9.5" font-weight="700" fill="{P_DARK}" text-anchor="middle">C</text>
  <text x="345" y="42" font-size="9.5" font-weight="700" fill="{P_DARK}" text-anchor="middle">B</text>
  <text x="195" y="81" font-size="9.2" font-weight="700" fill="{ACC}" text-anchor="middle">a</text>
  <text x="275" y="81" font-size="9.2" font-weight="700" fill="{ACC}" text-anchor="middle">c</text>
  <text x="345" y="81" font-size="9.2" font-weight="700" fill="{ACC}" text-anchor="middle">b</text>
  <!-- Region labels -->
  <text x="235" y="62" font-size="8.2" font-weight="700" fill="{TEAL}" text-anchor="middle">Region I (d₁)</text>
  <text x="310" y="62" font-size="8.2" font-weight="700" fill="{TEAL}" text-anchor="middle">Region II (d₂)</text>
  <!-- Middle gene callout -->
  <rect x="392" y="40" width="150" height="44" rx="5" fill="{GOLD_SOFT}" stroke="{GOLD}" stroke-width="1"/>
  <text x="467" y="56" font-size="8.5" font-weight="700" fill="{GOLD}" text-anchor="middle">Golden Rule for Order</text>
  <text x="467" y="68" font-size="8.0" fill="{INK}" text-anchor="middle">Compare Parental vs DCO:</text>
  <text x="467" y="79" font-size="8.0" font-weight="700" fill="{INK}" text-anchor="middle">swapped allele = middle (C)</text>

  <!-- Crossover panels -->
  <!-- Panel 1: Parental -->
  <rect x="16" y="96" width="122" height="58" rx="5" fill="{P_SOFT}" stroke="{P_BORD}" stroke-width="1"/>
  <text x="77" y="110" font-size="8.6" font-weight="700" fill="{P_DARK}" text-anchor="middle">Parental (most freq.)</text>
  <line x1="30" y1="122" x2="124" y2="122" stroke="{P_DARK}" stroke-width="2.2"/>
  <line x1="30" y1="138" x2="124" y2="138" stroke="{ACC}" stroke-width="2.2"/>
  <text x="77" y="150" font-size="8.0" fill="{INK}" text-anchor="middle">A C B  &amp;  a c b</text>

  <!-- Panel 2: SCO I -->
  <rect x="150" y="96" width="126" height="58" rx="5" fill="{TEAL_SOFT}" stroke="{TEAL}" stroke-width="1"/>
  <text x="213" y="110" font-size="8.6" font-weight="700" fill="{TEAL}" text-anchor="middle">SCO Region I (A–C)</text>
  <path d="M164,122 L190,122 L202,138 L262,138" fill="none" stroke="{P_DARK}" stroke-width="2.2"/>
  <path d="M164,138 L190,138 L202,122 L262,122" fill="none" stroke="{ACC}" stroke-width="2.2"/>
  <text x="213" y="150" font-size="8.0" fill="{INK}" text-anchor="middle">A c b  &amp;  a C B</text>

  <!-- Panel 3: SCO II -->
  <rect x="288" y="96" width="126" height="58" rx="5" fill="{TEAL_SOFT}" stroke="{TEAL}" stroke-width="1"/>
  <text x="351" y="110" font-size="8.6" font-weight="700" fill="{TEAL}" text-anchor="middle">SCO Region II (C–B)</text>
  <path d="M302,122 L356,122 L368,138 L400,138" fill="none" stroke="{P_DARK}" stroke-width="2.2"/>
  <path d="M302,138 L356,138 L368,122 L400,122" fill="none" stroke="{ACC}" stroke-width="2.2"/>
  <text x="351" y="150" font-size="8.0" fill="{INK}" text-anchor="middle">A C b  &amp;  a c B</text>

  <!-- Panel 4: DCO -->
  <rect x="426" y="96" width="118" height="58" rx="5" fill="{ACC_SOFT}" stroke="{ACC}" stroke-width="1"/>
  <text x="485" y="110" font-size="8.6" font-weight="700" fill="{ACC}" text-anchor="middle">DCO (least freq.)</text>
  <path d="M438,122 L456,122 L466,138 L488,138 L498,122 L532,122" fill="none" stroke="{P_DARK}" stroke-width="2.2"/>
  <path d="M438,138 L456,138 L466,122 L488,122 L498,138 L532,138" fill="none" stroke="{ACC}" stroke-width="2.2"/>
  <text x="485" y="150" font-size="8.0" fill="{INK}" text-anchor="middle">A c B  &amp;  a C b</text>

  <!-- Formula Strip -->
  <rect x="16" y="164" width="528" height="42" rx="5" fill="#FFFFFF" stroke="{P_BORD}" stroke-width="1"/>
  <text x="28" y="180" font-size="8.4" font-weight="700" fill="{P_DARK}">d₁ (A–C) = (SCO₁ + DCO) / N × 100 cM</text>
  <text x="28" y="196" font-size="8.4" font-weight="700" fill="{P_DARK}">d₂ (C–B) = (SCO₂ + DCO) / N × 100 cM</text>
  <line x1="258" y1="170" x2="258" y2="200" stroke="{P_BORD}" stroke-width="0.9"/>
  <text x="272" y="180" font-size="8.4" font-weight="700" fill="{ACC}">Expected DCO = (d₁/100) × (d₂/100) × N</text>
  <text x="272" y="196" font-size="8.4" font-weight="700" fill="{TEAL}">CoC = Obs DCO / Exp DCO   |   I = 1 − CoC</text>
</svg>'''


def make_pedigree_patterns() -> str:
    # Helper to draw a square (male) or circle (female)
    def sym(x, y, shape, filled=False, stroke=P_DARK):
        fill = P_DARK if filled else '#FFFFFF'
        if shape == 'M':
            return f'<rect x="{x - 5.5}" y="{y - 5.5}" width="11" height="11" fill="{fill}" stroke="{stroke}" stroke-width="1.3"/>'
        return f'<circle cx="{x}" cy="{y}" r="5.5" fill="{fill}" stroke="{stroke}" stroke-width="1.3"/>'

    def mini_card(x, y, title, rule1, rule2, draw_fn):
        return (
            f'<rect x="{x}" y="{y}" width="174" height="86" rx="5" fill="#FFFFFF" stroke="{P_BORD}" stroke-width="1"/>'
            f'<rect x="{x}" y="{y}" width="174" height="18" rx="5" fill="{P_SOFT}"/>'
            f'<rect x="{x}" y="{y + 11}" width="174" height="7" fill="{P_SOFT}"/>'
            f'<text x="{x + 87}" y="{y + 12.5}" font-size="8.6" font-weight="700" fill="{P_DARK}" text-anchor="middle">{title}</text>'
            + draw_fn(x + 8, y + 24)
            + f'<text x="{x + 8}" y="{y + 68}" font-size="7.4" fill="{INK}">• {rule1}</text>'
            + f'<text x="{x + 8}" y="{y + 79}" font-size="7.4" fill="{MUTED}">• {rule2}</text>'
        )

    # 1. Autosomal Dominant
    def d_ad(ox, oy):
        return (
            f'<line x1="{ox + 48}" y1="{oy + 8}" x2="{ox + 108}" y2="{oy + 8}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 78}" y1="{oy + 8}" x2="{ox + 78}" y2="{oy + 19}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 48}" y1="{oy + 19}" x2="{ox + 108}" y2="{oy + 19}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 48}" y1="{oy + 19}" x2="{ox + 48}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 78}" y1="{oy + 19}" x2="{ox + 78}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 108}" y1="{oy + 19}" x2="{ox + 108}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            + sym(ox + 48, oy + 8, 'M', True) + sym(ox + 108, oy + 8, 'F', False)
            + sym(ox + 48, oy + 30, 'M', True) + sym(ox + 78, oy + 30, 'F', True) + sym(ox + 108, oy + 30, 'M', False)
        )

    # 2. Autosomal Recessive
    def d_ar(ox, oy):
        return (
            f'<line x1="{ox + 48}" y1="{oy + 8}" x2="{ox + 108}" y2="{oy + 8}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 78}" y1="{oy + 8}" x2="{ox + 78}" y2="{oy + 19}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 48}" y1="{oy + 19}" x2="{ox + 108}" y2="{oy + 19}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 48}" y1="{oy + 19}" x2="{ox + 48}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 78}" y1="{oy + 19}" x2="{ox + 78}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 108}" y1="{oy + 19}" x2="{ox + 108}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            + sym(ox + 48, oy + 8, 'M', False) + sym(ox + 108, oy + 8, 'F', False)
            + f'<circle cx="{ox + 48}" cy="{oy + 8}" r="1.8" fill="{ACC}"/><circle cx="{ox + 108}" cy="{oy + 8}" r="1.8" fill="{ACC}"/>'
            + sym(ox + 48, oy + 30, 'M', False) + sym(ox + 78, oy + 30, 'F', True) + sym(ox + 108, oy + 30, 'M', False)
        )

    # 3. X-linked Dominant
    def d_xld(ox, oy):
        return (
            f'<line x1="{ox + 48}" y1="{oy + 8}" x2="{ox + 108}" y2="{oy + 8}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 78}" y1="{oy + 8}" x2="{ox + 78}" y2="{oy + 19}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 48}" y1="{oy + 19}" x2="{ox + 108}" y2="{oy + 19}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 48}" y1="{oy + 19}" x2="{ox + 48}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 78}" y1="{oy + 19}" x2="{ox + 78}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 108}" y1="{oy + 19}" x2="{ox + 108}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            + sym(ox + 48, oy + 8, 'M', True) + sym(ox + 108, oy + 8, 'F', False)
            + sym(ox + 48, oy + 30, 'F', True) + sym(ox + 78, oy + 30, 'F', True) + sym(ox + 108, oy + 30, 'M', False)
        )

    # 4. X-linked Recessive
    def d_xlr(ox, oy):
        return (
            f'<line x1="{ox + 48}" y1="{oy + 8}" x2="{ox + 108}" y2="{oy + 8}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 78}" y1="{oy + 8}" x2="{ox + 78}" y2="{oy + 19}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 48}" y1="{oy + 19}" x2="{ox + 108}" y2="{oy + 19}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 48}" y1="{oy + 19}" x2="{ox + 48}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 78}" y1="{oy + 19}" x2="{ox + 78}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 108}" y1="{oy + 19}" x2="{ox + 108}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            + sym(ox + 48, oy + 8, 'M', False) + sym(ox + 108, oy + 8, 'F', False)
            + f'<circle cx="{ox + 108}" cy="{oy + 8}" r="1.8" fill="{ACC}"/>'
            + sym(ox + 48, oy + 30, 'M', True) + sym(ox + 78, oy + 30, 'M', False) + sym(ox + 108, oy + 30, 'F', False)
        )

    # 5. Y-linked (Holandric)
    def d_yl(ox, oy):
        return (
            f'<line x1="{ox + 48}" y1="{oy + 8}" x2="{ox + 108}" y2="{oy + 8}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 78}" y1="{oy + 8}" x2="{ox + 78}" y2="{oy + 19}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 48}" y1="{oy + 19}" x2="{ox + 108}" y2="{oy + 19}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 48}" y1="{oy + 19}" x2="{ox + 48}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 78}" y1="{oy + 19}" x2="{ox + 78}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 108}" y1="{oy + 19}" x2="{ox + 108}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            + sym(ox + 48, oy + 8, 'M', True) + sym(ox + 108, oy + 8, 'F', False)
            + sym(ox + 48, oy + 30, 'M', True) + sym(ox + 78, oy + 30, 'M', True) + sym(ox + 108, oy + 30, 'F', False)
        )

    # 6. Mitochondrial
    def d_mt(ox, oy):
        return (
            f'<line x1="{ox + 48}" y1="{oy + 8}" x2="{ox + 108}" y2="{oy + 8}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 78}" y1="{oy + 8}" x2="{ox + 78}" y2="{oy + 19}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 48}" y1="{oy + 19}" x2="{ox + 108}" y2="{oy + 19}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 48}" y1="{oy + 19}" x2="{ox + 48}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 78}" y1="{oy + 19}" x2="{ox + 78}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            f'<line x1="{ox + 108}" y1="{oy + 19}" x2="{ox + 108}" y2="{oy + 27}" stroke="{INK}" stroke-width="1"/>'
            + sym(ox + 48, oy + 8, 'M', False) + sym(ox + 108, oy + 8, 'F', True)
            + sym(ox + 48, oy + 30, 'M', True) + sym(ox + 78, oy + 30, 'F', True) + sym(ox + 108, oy + 30, 'M', True)
        )

    return (
        f'<svg viewBox="0 0 560 228" role="img" aria-label="Six canonical human pedigree inheritance patterns with key diagnostic rules">'
        f'<rect x="4" y="4" width="552" height="220" rx="7" fill="{P_BG}" stroke="{P_BORD}" stroke-width="1.1"/>'
        f'<text x="16" y="22" font-size="10.8" font-weight="700" fill="{P_DARK}">Pedigree Analysis: 6 Canonical Modes of Inheritance</text>'
        f'<text x="544" y="22" font-size="8.0" fill="{MUTED}" text-anchor="end">□ male · ○ female · filled = affected · dot = carrier</text>'
        + mini_card(12, 32, 'Autosomal Dominant (AD)', 'No generation skipping; ~1:1 M:F', 'Affected child has ≥1 affected parent', d_ad)
        + mini_card(193, 32, 'Autosomal Recessive (AR)', 'Skips generations; ~1:1 M:F', 'Unaffected parents → affected child', d_ar)
        + mini_card(374, 32, 'X-Linked Dominant (XLD)', 'Affected father → ALL daughters', 'NO father-to-son transmission', d_xld)
        + mini_card(12, 128, 'X-Linked Recessive (XLR)', 'Predominantly males; skips gen.', 'NO male-to-male; carrier mom → ½ sons', d_xlr)
        + mini_card(193, 128, 'Y-Linked (Holandric)', 'Affected males ONLY (never females)', 'Affected father → ALL sons', d_yl)
        + mini_card(374, 128, 'Mitochondrial (mtDNA)', 'Affected mother → ALL children', 'Affected father → ZERO children', d_mt)
        + '</svg>'
    )


def make_chromosomal_aberrations() -> str:
    return f'''<svg viewBox="0 0 560 218" role="img" aria-label="Structural chromosomal rearrangements: deletion, duplication, paracentric and pericentric inversion, reciprocal translocation">
  <rect x="4" y="4" width="552" height="210" rx="7" fill="{P_BG}" stroke="{P_BORD}" stroke-width="1.1"/>
  <text x="16" y="22" font-size="10.8" font-weight="700" fill="{P_DARK}">Structural Chromosomal Aberrations &amp; Meiotic Pairing</text>
  <line x1="14" y1="29" x2="546" y2="29" stroke="{P_BORD}" stroke-width="0.9"/>

  <!-- Card 1: Deletion & Duplication -->
  <rect x="12" y="38" width="168" height="166" rx="5" fill="#FFFFFF" stroke="{P_BORD}" stroke-width="1"/>
  <text x="96" y="54" font-size="8.8" font-weight="700" fill="{P_DARK}" text-anchor="middle">Deletion &amp; Duplication</text>
  <!-- Normal -->
  <text x="20" y="72" font-size="7.6" font-weight="600" fill="{MUTED}">Normal:</text>
  <rect x="64" y="64" width="18" height="11" rx="2" fill="{P_DARK}"/><text x="73" y="72.5" font-size="7" fill="#FFF" text-anchor="middle">A</text>
  <rect x="83" y="64" width="18" height="11" rx="2" fill="{TEAL}"/><text x="92" y="72.5" font-size="7" fill="#FFF" text-anchor="middle">B</text>
  <circle cx="105" cy="69.5" r="3.2" fill="{GOLD}"/>
  <rect x="109" y="64" width="18" height="11" rx="2" fill="{P_MID}"/><text x="118" y="72.5" font-size="7" fill="#FFF" text-anchor="middle">C</text>
  <rect x="128" y="64" width="18" height="11" rx="2" fill="{ACC}"/><text x="137" y="72.5" font-size="7" fill="#FFF" text-anchor="middle">D</text>
  <!-- Deletion -->
  <text x="19" y="102" font-size="7.5" font-weight="600" fill="{ACC}">Del. (ΔB):</text>
  <rect x="64" y="94" width="18" height="11" rx="2" fill="{P_DARK}"/><text x="73" y="102.5" font-size="7" fill="#FFF" text-anchor="middle">A</text>
  <circle cx="87" cy="99.5" r="3.2" fill="{GOLD}"/>
  <rect x="92" y="94" width="18" height="11" rx="2" fill="{P_MID}"/><text x="101" y="102.5" font-size="7" fill="#FFF" text-anchor="middle">C</text>
  <rect x="111" y="94" width="18" height="11" rx="2" fill="{ACC}"/><text x="120" y="102.5" font-size="7" fill="#FFF" text-anchor="middle">D</text>
  <text x="20" y="116" font-size="7.0" fill="{MUTED}">Pseudodominance; deletion loop</text>
  <!-- Duplication -->
  <text x="20" y="140" font-size="7.6" font-weight="600" fill="{TEAL}">Dup. (BB):</text>
  <rect x="64" y="132" width="16" height="11" rx="2" fill="{P_DARK}"/><text x="72" y="140.5" font-size="6.8" fill="#FFF" text-anchor="middle">A</text>
  <rect x="81" y="132" width="16" height="11" rx="2" fill="{TEAL}"/><text x="89" y="140.5" font-size="6.8" fill="#FFF" text-anchor="middle">B</text>
  <rect x="98" y="132" width="16" height="11" rx="2" fill="{TEAL}" stroke="{INK}" stroke-width="0.7"/><text x="106" y="140.5" font-size="6.8" fill="#FFF" text-anchor="middle">B</text>
  <circle cx="118" cy="137.5" r="3" fill="{GOLD}"/>
  <rect x="122" y="132" width="16" height="11" rx="2" fill="{P_MID}"/><text x="130" y="140.5" font-size="6.8" fill="#FFF" text-anchor="middle">C</text>
  <rect x="139" y="132" width="16" height="11" rx="2" fill="{ACC}"/><text x="147" y="140.5" font-size="6.8" fill="#FFF" text-anchor="middle">D</text>
  <text x="20" y="154" font-size="7.0" fill="{MUTED}">Bar-eye Drosophila (unequal CO)</text>
  <text x="20" y="176" font-size="7.2" font-weight="600" fill="{P_DARK}">Cri-du-chat: 5p− deletion</text>
  <text x="20" y="189" font-size="7.2" fill="{MUTED}">Loop forms in heterozygote</text>

  <!-- Card 2: Inversions -->
  <rect x="190" y="38" width="180" height="166" rx="5" fill="#FFFFFF" stroke="{P_BORD}" stroke-width="1"/>
  <text x="280" y="54" font-size="8.8" font-weight="700" fill="{P_DARK}" text-anchor="middle">Paracentric vs Pericentric Inversion</text>
  <!-- Paracentric loop -->
  <text x="200" y="72" font-size="7.6" font-weight="700" fill="{TEAL}">Paracentric (no centromere in loop)</text>
  <path d="M202,96 L252,96 C264,96 264,79 280,79 C296,79 296,96 308,96 L356,96" fill="none" stroke="{P_DARK}" stroke-width="2.1"/>
  <circle cx="222" cy="96" r="3.4" fill="{GOLD}"/>
  <rect x="259" y="88" width="42" height="10" rx="2" fill="#FFFFFF"/>
  <text x="280" y="96" font-size="6.8" font-weight="700" fill="{P_DARK}" text-anchor="middle">CO inside</text>
  <text x="200" y="110" font-size="7.0" fill="{MUTED}">→ Dicentric bridge + acentric frag.</text>
  <text x="200" y="121" font-size="7.0" fill="{MUTED}">→ Recombinants inviable (supp. CO)</text>
  <line x1="200" y1="129" x2="360" y2="129" stroke="{P_BORD}" stroke-width="0.8"/>
  <!-- Pericentric loop -->
  <text x="200" y="144" font-size="7.6" font-weight="700" fill="{ACC}">Pericentric (centromere IN loop)</text>
  <path d="M202,166 L252,166 C264,166 264,149 280,149 C296,149 296,166 308,166 L356,166" fill="none" stroke="{ACC}" stroke-width="2.1"/>
  <circle cx="280" cy="149" r="3.6" fill="{GOLD}"/>
  <text x="200" y="182" font-size="7.0" fill="{MUTED}">→ Monocentric with dup. + del.</text>
  <text x="200" y="193" font-size="7.0" fill="{MUTED}">→ No bridge; arm ratio can shift</text>

  <!-- Card 3: Reciprocal Translocation -->
  <rect x="380" y="38" width="168" height="166" rx="5" fill="#FFFFFF" stroke="{P_BORD}" stroke-width="1"/>
  <text x="464" y="54" font-size="8.8" font-weight="700" fill="{P_DARK}" text-anchor="middle">Reciprocal Translocation Cross</text>
  <!-- Quadrivalent cross -->
  <line x1="464" y1="68" x2="464" y2="142" stroke="{P_DARK}" stroke-width="2.4"/>
  <line x1="422" y1="105" x2="506" y2="105" stroke="{ACC}" stroke-width="2.4"/>
  <line x1="454" y1="68" x2="454" y2="95" stroke="{TEAL}" stroke-width="1.8" stroke-dasharray="3,2"/>
  <line x1="474" y1="115" x2="474" y2="142" stroke="{TEAL}" stroke-width="1.8" stroke-dasharray="3,2"/>
  <line x1="422" y1="95" x2="454" y2="95" stroke="{GOLD}" stroke-width="1.8" stroke-dasharray="3,2"/>
  <line x1="474" y1="115" x2="506" y2="115" stroke="{GOLD}" stroke-width="1.8" stroke-dasharray="3,2"/>
  <circle cx="464" cy="105" r="3.5" fill="#FFFFFF" stroke="{INK}" stroke-width="1.2"/>
  <text x="464" y="65" font-size="7.0" font-weight="700" fill="{P_DARK}" text-anchor="middle">N₁</text>
  <text x="464" y="151" font-size="7.0" font-weight="700" fill="{P_DARK}" text-anchor="middle">N₂</text>
  <text x="415" y="108" font-size="7.0" font-weight="700" fill="{ACC}" text-anchor="end">T₁</text>
  <text x="513" y="108" font-size="7.0" font-weight="700" fill="{ACC}" text-anchor="start">T₂</text>
  <text x="390" y="168" font-size="7.2" fill="{INK}">• Alternate: <tspan font-weight="700" fill="{P_DARK}">viable</tspan> (balanced)</text>
  <text x="390" y="180" font-size="7.2" fill="{INK}">• Adjacent-1/2: <tspan font-weight="700" fill="{ACC}">unbalanced</tspan></text>
  <text x="390" y="192" font-size="7.0" fill="{MUTED}">→ Semisterility (~50% pollen abort.)</text>
</svg>'''


def make_hardy_weinberg_plot() -> str:
    pc = PlotCanvas(theme='pine', width_in=4.3, height_in=2.35, xlabel='Allele frequency p (with q = 1 − p)', ylabel='Frequency')
    p = np.linspace(0, 1, 300)
    q = 1 - p
    ax = pc.ax
    ax.plot(p, p ** 2, color=P_DARK, lw=2.2, label='p² (AA)')
    ax.plot(p, 2 * p * q, color=ACC, lw=2.2, label='2pq (Aa)')
    ax.plot(p, q ** 2, color=TEAL, lw=2.2, ls='--', label='q² (aa)')
    ax.scatter([0.5], [0.5], color=ACC, s=28, zorder=5)
    ax.annotate('peak 2pq = 0.5', xy=(0.5, 0.5), xytext=(0.30, 0.74),
                arrowprops=dict(arrowstyle='->', color=ACC, lw=1.0),
                fontsize=7.3, fontweight='bold', color=ACC)
    ax.axvline(0.5, color='#99ABA2', ls=':', lw=0.9)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1.03)
    ax.legend(loc='upper center', bbox_to_anchor=(0.5, 1.02), ncol=3, frameon=False, fontsize=7.5)
    return pc.to_svg(aria_label='Hardy-Weinberg equilibrium genotype frequencies p squared, 2pq, and q squared versus allele frequency p')


def make_tetrad_analysis() -> str:
    def ascus(x, y, spores, title, subtitle, badge_col):
        # 8 ordered ascospores stacked horizontally inside an oval ascus
        elems = [
            f'<rect x="{x}" y="{y}" width="170" height="50" rx="5" fill="#FFFFFF" stroke="{P_BORD}" stroke-width="1"/>',
            f'<rect x="{x + 8}" y="{y + 10}" width="106" height="22" rx="11" fill="{P_SOFT}" stroke="{badge_col}" stroke-width="1.3"/>',
        ]
        for i, col in enumerate(spores):
            cx = x + 19 + i * 12
            elems.append(f'<circle cx="{cx}" cy="{y + 21}" r="4.6" fill="{col}" stroke="{INK}" stroke-width="0.7"/>')
        elems.append(f'<text x="{x + 120}" y="{y + 18}" font-size="8.0" font-weight="700" fill="{badge_col}">{title}</text>')
        elems.append(f'<text x="{x + 120}" y="{y + 30}" font-size="7.1" fill="{MUTED}">{subtitle}</text>')
        elems.append(f'<text x="{x + 61}" y="{y + 43}" font-size="7.0" fill="{MUTED}" text-anchor="middle">Spore pair: 1–2 | 3–4 | 5–6 | 7–8</text>')
        return ''.join(elems)

    A = P_DARK   # black / wild-type allele
    a = '#FFFFFF'  # white / mutant allele
    return (
        f'<svg viewBox="0 0 560 198" role="img" aria-label="Ordered Neurospora tetrad analysis showing MI segregation, MII segregation, PD, NPD, and T patterns">'
        f'<rect x="4" y="4" width="552" height="190" rx="7" fill="{P_BG}" stroke="{P_BORD}" stroke-width="1.1"/>'
        f'<text x="16" y="22" font-size="10.8" font-weight="700" fill="{P_DARK}">Ordered Tetrad Analysis in Neurospora crassa (Centromere &amp; Two-Gene Mapping)</text>'
        f'<line x1="14" y1="29" x2="546" y2="29" stroke="{P_BORD}" stroke-width="0.9"/>'
        # Left column: MI vs MII
        f'<text x="16" y="45" font-size="8.4" font-weight="700" fill="{INK}">Single-Gene (Gene–Centromere Distance)</text>'
        + ascus(14, 52, [A, A, A, A, a, a, a, a], 'MI (4:4)', 'No CO', P_DARK)
        + ascus(14, 108, [A, A, a, a, A, A, a, a], 'MII (2:2:2:2)', 'CO btn gene', ACC)
        + f'<rect x="14" y="164" width="170" height="22" rx="4" fill="{ACC_SOFT}" stroke="{ACC}" stroke-width="0.9"/>'
        + f'<text x="99" y="178" font-size="7.8" font-weight="700" fill="{ACC}" text-anchor="middle">d(gene–cen) = ½ × %MII octads</text>'
        # Right column: Two-gene PD, NPD, T
        + f'<text x="198" y="45" font-size="8.4" font-weight="700" fill="{INK}">Two-Gene Cross (AB × ab): PD, NPD &amp; T</text>'
        + f'<rect x="198" y="52" width="348" height="106" rx="5" fill="#FFFFFF" stroke="{P_BORD}" stroke-width="1"/>'
        + f'<text x="210" y="68" font-size="8.2" font-weight="700" fill="{P_DARK}">PD (Parental Ditype)</text>'
        + f'<text x="330" y="68" font-size="7.8" fill="{INK}">AB, AB, ab, ab  (all parental)</text>'
        + f'<text x="210" y="86" font-size="8.2" font-weight="700" fill="{ACC}">NPD (Non-Parental Ditype)</text>'
        + f'<text x="330" y="86" font-size="7.8" fill="{INK}">Ab, Ab, aB, aB  (all recomb.; 4-str. DCO)</text>'
        + f'<text x="210" y="104" font-size="8.2" font-weight="700" fill="{TEAL}">T (Tetratype)</text>'
        + f'<text x="330" y="104" font-size="7.8" fill="{INK}">AB, Ab, aB, ab  (2 parental + 2 recomb.)</text>'
        + f'<line x1="208" y1="115" x2="536" y2="115" stroke="{P_BORD}" stroke-width="0.8"/>'
        + f'<text x="210" y="131" font-size="8.0" font-weight="700" fill="{P_DARK}">Test for Linkage:</text>'
        + f'<text x="300" y="131" font-size="7.8" fill="{INK}">Unlinked if PD ≈ NPD  |  <tspan font-weight="700" fill="{ACC}">Linked if PD ≫ NPD</tspan></text>'
        + f'<text x="210" y="147" font-size="7.8" fill="{MUTED}">Note: MII patterns also include 2:4:2 (a:A:a) &amp; reversed orders.</text>'
        + f'<rect x="198" y="164" width="348" height="22" rx="4" fill="{TEAL_SOFT}" stroke="{TEAL}" stroke-width="0.9"/>'
        + f'<text x="372" y="178" font-size="8.0" font-weight="700" fill="{TEAL}" text-anchor="middle">Map Distance (A–B) = [(NPD + ½T) / Total] × 100 cM</text>'
        + '</svg>'
    )


def make_mutation_types() -> str:
    return f'''<svg viewBox="0 0 560 176" role="img" aria-label="Base substitutions showing transitions versus transversions and point mutation classes">
  <rect x="4" y="4" width="552" height="168" rx="7" fill="{P_BG}" stroke="{P_BORD}" stroke-width="1.1"/>
  <text x="16" y="22" font-size="10.8" font-weight="700" fill="{P_DARK}">Point Mutations: Transitions vs Transversions &amp; Coding Consequences</text>
  <line x1="14" y1="29" x2="546" y2="29" stroke="{P_BORD}" stroke-width="0.9"/>

  <!-- Left: Transition/Transversion diamond -->
  <rect x="14" y="38" width="212" height="124" rx="5" fill="#FFFFFF" stroke="{P_BORD}" stroke-width="1"/>
  <text x="120" y="53" font-size="8.4" font-weight="700" fill="{P_DARK}" text-anchor="middle">Purine (Pu) ⇄ Pyrimidine (Py)</text>
  <!-- Nodes A, G, C, T -->
  <circle cx="66" cy="78" r="14" fill="{P_SOFT}" stroke="{P_DARK}" stroke-width="1.4"/>
  <text x="66" y="81.5" font-size="10" font-weight="700" fill="{P_DARK}" text-anchor="middle">A</text>
  <circle cx="174" cy="78" r="14" fill="{P_SOFT}" stroke="{P_DARK}" stroke-width="1.4"/>
  <text x="174" y="81.5" font-size="10" font-weight="700" fill="{P_DARK}" text-anchor="middle">G</text>
  <circle cx="66" cy="134" r="14" fill="{ACC_SOFT}" stroke="{ACC}" stroke-width="1.4"/>
  <text x="66" y="137.5" font-size="10" font-weight="700" fill="{ACC}" text-anchor="middle">T</text>
  <circle cx="174" cy="134" r="14" fill="{ACC_SOFT}" stroke="{ACC}" stroke-width="1.4"/>
  <text x="174" y="137.5" font-size="10" font-weight="700" fill="{ACC}" text-anchor="middle">C</text>
  <!-- Transitions (horizontal solid) -->
  <line x1="81" y1="78" x2="159" y2="78" stroke="{P_DARK}" stroke-width="1.6"/>
  <line x1="81" y1="134" x2="159" y2="134" stroke="{P_DARK}" stroke-width="1.6"/>
  <text x="120" y="72" font-size="7.2" font-weight="700" fill="{P_DARK}" text-anchor="middle">Transition (4)</text>
  <text x="120" y="147" font-size="7.2" font-weight="700" fill="{P_DARK}" text-anchor="middle">Transition (C⇄T)</text>
  <!-- Transversions (vertical + diagonal dashed) -->
  <line x1="66" y1="93" x2="66" y2="119" stroke="{TEAL}" stroke-width="1.3" stroke-dasharray="3,2"/>
  <line x1="174" y1="93" x2="174" y2="119" stroke="{TEAL}" stroke-width="1.3" stroke-dasharray="3,2"/>
  <line x1="77" y1="88" x2="163" y2="124" stroke="{TEAL}" stroke-width="1.1" stroke-dasharray="3,2"/>
  <line x1="163" y1="88" x2="77" y2="124" stroke="{TEAL}" stroke-width="1.1" stroke-dasharray="3,2"/>
  <rect x="86" y="100" width="68" height="13" rx="3" fill="#FFFFFF" stroke="{TEAL}" stroke-width="0.6"/>
  <text x="120" y="109" font-size="7.1" font-weight="700" fill="{TEAL}" text-anchor="middle">Transversion (8)</text>

  <!-- Right: Coding effects table-like visual -->
  <rect x="238" y="38" width="308" height="124" rx="5" fill="#FFFFFF" stroke="{P_BORD}" stroke-width="1"/>
  <text x="392" y="53" font-size="8.4" font-weight="700" fill="{P_DARK}" text-anchor="middle">Wild-Type mRNA: 5′–AUG · <tspan fill="{TEAL}">UGC</tspan> · AAG · UUU–3′ (Met–Cys–Lys–Phe)</text>
  <line x1="248" y1="60" x2="536" y2="60" stroke="{P_BORD}" stroke-width="0.8"/>
  <text x="250" y="76" font-size="8.0" font-weight="700" fill="{P_DARK}">Silent</text>
  <text x="315" y="76" font-size="7.8" fill="{INK}">UGC → <tspan font-weight="700" fill="{P_MID}">UGU</tspan>  (Cys → Cys; same aa, wobble)</text>
  <text x="250" y="96" font-size="8.0" font-weight="700" fill="{GOLD}">Missense</text>
  <text x="315" y="96" font-size="7.8" fill="{INK}">UGC → <tspan font-weight="700" fill="{GOLD}">AGC</tspan>  (Cys → Ser; e.g. HbS Glu→Val)</text>
  <text x="250" y="116" font-size="8.0" font-weight="700" fill="{ACC}">Nonsense</text>
  <text x="315" y="116" font-size="7.8" fill="{INK}">UGC → <tspan font-weight="700" fill="{ACC}">UGA</tspan>  (Cys → STOP; truncated protein)</text>
  <text x="250" y="136" font-size="8.0" font-weight="700" fill="{TEAL}">Frameshift</text>
  <text x="315" y="136" font-size="7.8" fill="{INK}">±1 or ±2 nt indel  (shifts reading frame)</text>
  <text x="250" y="153" font-size="7.2" fill="{MUTED}">Note: HNO₂ deamination causes transitions: C→U (G:C→A:T), A→HX (A:T→G:C).</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    epistasis_ratios = make_epistasis_ratios()
    three_point_cross = make_three_point_cross()
    pedigree_patterns = make_pedigree_patterns()
    chromosomal_aberrations = make_chromosomal_aberrations()
    hardy_weinberg_plot = make_hardy_weinberg_plot()
    tetrad_analysis = make_tetrad_analysis()
    mutation_types = make_mutation_types()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-genetics.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_gen_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const epistasisRatios = fig({js_str(epistasis_ratios)}, String.raw`Modified dihybrid F₂ ratios arise when two genes interact in a shared pathway or mask each other's expression; every row still sums to 16.`)\n")
        f.write(f"export const threePointCross = fig({js_str(three_point_cross)}, String.raw`Three-point testcross: compare the most frequent (parental) and least frequent (DCO) classes to spot the middle locus, then add DCO to each SCO for true map distance.`)\n")
        f.write(f"export const pedigreePatterns = fig({js_str(pedigree_patterns)}, String.raw`Six canonical inheritance patterns in human pedigrees. Eliminate modes first using father-to-son transmission (rules out X-linked), male-only transmission (Y-linked), and maternal-only transmission (mtDNA).`)\n")
        f.write(f"export const chromosomalAberrations = fig({js_str(chromosomal_aberrations)}, String.raw`Structural aberrations alter gene dosage or linkage: paracentric inversions yield dicentric bridges/acentric fragments on crossover; reciprocal translocations form quadrivalent crosses with ~50% semisterility.`)\n")
        f.write(f"export const hardyWeinbergPlot = fig({js_str(hardy_weinberg_plot)}, String.raw`Under Hardy–Weinberg equilibrium ($p+q=1$), heterozygote frequency $2pq$ peaks at $0.50$ when $p=q=0.5$. For rare recessive alleles ($q\\ll 1$), carriers ($2pq\\approx 2q$) far outnumber affected individuals ($q^2$).`)\n")
        f.write(f"export const tetradAnalysis = fig({js_str(tetrad_analysis)}, String.raw`Ordered Neurospora octads directly reveal meiosis: 2:2:2:2 (MII) patterns measure gene–centromere crossover distance, while PD, NPD, and T ratios test linkage and map distance between two genes.`)\n")
        f.write(f"export const mutationTypes = fig({js_str(mutation_types)}, String.raw`Transitions (4 purine↔purine / pyrimidine↔pyrimidine changes) occur more frequently than transversions (8 purine↔pyrimidine changes) under spontaneous tautomerism and chemical mutagens like HNO₂.`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
