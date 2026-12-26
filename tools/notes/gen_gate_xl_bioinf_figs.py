#!/opt/anaconda3/bin/python3
"""
Generate deterministic vector figures for GATE XL Botany Ch 05:
Bioinformatics & Genomics (theme: 'pine').
Outputs: tools/notes/sheets/gate_xl/figs/bio-bioinformatics.mjs
"""
import json
import os
import sys

sys.path.insert(0, os.path.dirname(__file__))
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='pine', rankdir='LR')
    f.node('DB', 'Databases\nGenBank · PDB', highlight=True)
    f.node('AL', 'Alignment\nNW · SW · BLAST', highlight=True)
    f.node('PH', 'Phylogeny\nUPGMA · NJ · ML')
    f.node('ST', 'Structure\nCF · Homology')
    f.node('OM', 'Multi-Omics\nRNA-seq · MS', highlight=True)
    f.edge('DB', 'AL', 'FASTA')
    f.edge('AL', 'PH', 'distance')
    f.edge('AL', 'ST', 'homologs')
    f.edge('DB', 'OM', 'annotate')
    f.edge('PH', 'OM', 'families')
    return f.to_svg(aria_label='Chapter concept map: Bioinformatics and Genomics workflow')


def make_database_map() -> str:
    f = FlowSpec(theme='pine', rankdir='LR')
    f.node('PRI', 'Primary\nGenBank · PDB', highlight=True)
    f.node('SEC', 'Secondary\nPfam · PROSITE')
    f.node('CMP', 'Composite\nSwiss-Prot · RefSeq', highlight=True)
    f.node('STR', 'Structural\nSCOP · CATH')
    f.edge('PRI', 'SEC', 'HMM / motifs')
    f.edge('PRI', 'CMP', 'curate')
    f.edge('SEC', 'CMP', 'tags')
    f.edge('PRI', 'STR', '3D folds')
    return f.to_svg(aria_label='Hierarchy of Primary, Secondary, Composite, and Structural databases')


def make_dp_alignment_grid() -> str:
    """Side-by-side SVG of Needleman-Wunsch (Global) vs Smith-Waterman (Local) DP matrices."""
    # Exact matrices (verified in Layer 2 Python check):
    # NW: SeqA = GCAT (rows), SeqB = GAT (cols); match=+1, mismatch=-1, gap=-2
    nw_cols = ['-', 'G', 'A', 'T']
    nw_rows = ['-', 'G', 'C', 'A', 'T']
    nw_vals = [
        [0, -2, -4, -6],
        [-2, 1, -1, -3],
        [-4, -1, 0, -2],
        [-6, -3, 0, -1],
        [-8, -5, -2, 1],
    ]
    nw_path = {(0, 0), (1, 1), (2, 1), (3, 2), (4, 3)}
    # Arrows as (r_from, c_from, r_to, c_to) in forward traceback direction (end -> start)
    nw_tb = [(4, 3, 3, 2), (3, 2, 2, 1), (2, 1, 1, 1), (1, 1, 0, 0)]

    # SW: SeqA = GATC (rows), SeqB = CATA (cols); match=+2, mismatch=-1, gap=-2, floor=0
    sw_cols = ['-', 'C', 'A', 'T', 'A']
    sw_rows = ['-', 'G', 'A', 'T', 'C']
    sw_vals = [
        [0, 0, 0, 0, 0],
        [0, 0, 0, 0, 0],
        [0, 0, 2, 0, 2],
        [0, 0, 0, 4, 2],
        [0, 2, 0, 2, 3],
    ]
    sw_path = {(3, 3), (2, 2)}
    sw_tb = [(3, 3, 2, 2)]

    parts = [
        '<svg viewBox="0 0 680 286" xmlns="http://www.w3.org/2000/svg" role="img" '
        'aria-label="Needleman-Wunsch global vs Smith-Waterman local dynamic programming scoring matrices">',
        '<defs>',
        '  <marker id="dpArr" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">',
        '    <path d="M 0 1 L 10 5 L 0 9 z" fill="#B45309"/>',
        '  </marker>',
        '</defs>',
        # Background panels
        '<rect x="6" y="6" width="320" height="274" rx="8" fill="#F4F9F7" stroke="#1F5B48" stroke-width="1.3"/>',
        '<rect x="354" y="6" width="320" height="274" rx="8" fill="#F4F9F7" stroke="#1F5B48" stroke-width="1.3"/>',
        # Panel Titles
        '<text x="166" y="27" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#164234" text-anchor="middle">Needleman–Wunsch (Global Alignment)</text>',
        '<text x="166" y="42" font-family="Inter, sans-serif" font-size="8.6" fill="#475569" text-anchor="middle">Match +1 · Mismatch −1 · Gap −2 · No zero floor</text>',
        '<text x="514" y="27" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#164234" text-anchor="middle">Smith–Waterman (Local Alignment)</text>',
        '<text x="514" y="42" font-family="Inter, sans-serif" font-size="8.6" fill="#475569" text-anchor="middle">Match +2 · Mismatch −1 · Gap −2 · Floor at 0</text>',
    ]

    # Draw NW Grid
    x0, y0, cw, ch = 82, 74, 46, 30
    # Column headers
    for j, col in enumerate(nw_cols):
        cx = x0 + j * cw + cw / 2
        parts.append(f'<text x="{cx:.1f}" y="{y0 - 8}" font-family="monospace" font-size="11" font-weight="700" fill="#1F5B48" text-anchor="middle">{col}</text>')
    # Row headers + cells
    for i, row in enumerate(nw_rows):
        cy = y0 + i * ch + ch / 2 + 4
        parts.append(f'<text x="{x0 - 12}" y="{cy:.1f}" font-family="monospace" font-size="11" font-weight="700" fill="#1F5B48" text-anchor="end">{row}</text>')
        for j in range(len(nw_cols)):
            rx = x0 + j * cw
            ry = y0 + i * ch
            in_path = (i, j) in nw_path
            fill = '#FDE68A' if in_path else '#FFFFFF'
            stroke = '#B45309' if in_path else '#B8D4C9'
            sw_w = '1.8' if in_path else '1.0'
            parts.append(f'<rect x="{rx}" y="{ry}" width="{cw}" height="{ch}" fill="{fill}" stroke="{stroke}" stroke-width="{sw_w}"/>')
            val = nw_vals[i][j]
            v_str = f'−{abs(val)}' if val < 0 else str(val)
            txt_fill = '#78350F' if in_path else '#1E293B'
            fw = '700' if in_path else '500'
            parts.append(f'<text x="{rx + cw/2:.1f}" y="{ry + ch/2 + 4:.1f}" font-family="monospace" font-size="10.5" font-weight="{fw}" fill="{txt_fill}" text-anchor="middle">{v_str}</text>')

    # NW Traceback arrows
    for (r1, c1, r2, c2) in nw_tb:
        sx = x0 + c1 * cw + cw * 0.28
        sy = y0 + r1 * ch + ch * 0.25
        ex = x0 + c2 * cw + cw * 0.72
        ey = y0 + r2 * ch + ch * 0.75
        if c1 == c2:
            sx = x0 + c1 * cw + cw * 0.5
            ex = sx
            sy = y0 + r1 * ch + 4
            ey = y0 + r2 * ch + ch - 4
        parts.append(f'<line x1="{sx:.1f}" y1="{sy:.1f}" x2="{ex:.1f}" y2="{ey:.1f}" stroke="#B45309" stroke-width="1.8" marker-end="url(#dpArr)"/>')

    # NW bottom caption
    parts.append('<rect x="24" y="232" width="284" height="36" rx="5" fill="#E8F2EE" stroke="#99C2B3" stroke-width="0.9"/>')
    parts.append('<text x="166" y="247" font-family="monospace" font-size="9.5" font-weight="700" fill="#164234" text-anchor="middle">Traceback: bottom-right (1) → (0,0)</text>')
    parts.append('<text x="166" y="261" font-family="monospace" font-size="9.5" fill="#1E293B" text-anchor="middle">G C A T  vs  G − A T   |   Score = +1</text>')

    # Draw SW Grid
    sx0, sy0, scw, sch = 412, 74, 44, 30
    for j, col in enumerate(sw_cols):
        cx = sx0 + j * scw + scw / 2
        parts.append(f'<text x="{cx:.1f}" y="{sy0 - 8}" font-family="monospace" font-size="11" font-weight="700" fill="#1F5B48" text-anchor="middle">{col}</text>')
    for i, row in enumerate(sw_rows):
        cy = sy0 + i * sch + sch / 2 + 4
        parts.append(f'<text x="{sx0 - 12}" y="{cy:.1f}" font-family="monospace" font-size="11" font-weight="700" fill="#1F5B48" text-anchor="end">{row}</text>')
        for j in range(len(sw_cols)):
            rx = sx0 + j * scw
            ry = sy0 + i * sch
            in_path = (i, j) in sw_path
            is_zero_floor = sw_vals[i][j] == 0 and i > 0 and j > 0
            fill = '#FDE68A' if in_path else ('#F1F5F9' if is_zero_floor else '#FFFFFF')
            stroke = '#B45309' if in_path else '#B8D4C9'
            sw_w = '1.8' if in_path else '1.0'
            parts.append(f'<rect x="{rx}" y="{ry}" width="{scw}" height="{sch}" fill="{fill}" stroke="{stroke}" stroke-width="{sw_w}"/>')
            val = sw_vals[i][j]
            txt_fill = '#78350F' if in_path else ('#64748B' if is_zero_floor else '#1E293B')
            fw = '700' if in_path else '500'
            parts.append(f'<text x="{rx + scw/2:.1f}" y="{ry + sch/2 + 4:.1f}" font-family="monospace" font-size="10.5" font-weight="{fw}" fill="{txt_fill}" text-anchor="middle">{val}</text>')

    # SW Traceback arrow
    for (r1, c1, r2, c2) in sw_tb:
        sx = sx0 + c1 * scw + scw * 0.28
        sy = sy0 + r1 * sch + sch * 0.25
        ex = sx0 + c2 * scw + scw * 0.72
        ey = sy0 + r2 * sch + sch * 0.75
        parts.append(f'<line x1="{sx:.1f}" y1="{sy:.1f}" x2="{ex:.1f}" y2="{ey:.1f}" stroke="#B45309" stroke-width="1.8" marker-end="url(#dpArr)"/>')
    # Dashed stop indicator from (2,2) to (1,1) = 0
    parts.append(f'<line x1="{sx0 + 2*scw + 10:.1f}" y1="{sy0 + 2*sch + 8:.1f}" x2="{sx0 + 1*scw + scw - 10:.1f}" y2="{sy0 + 1*sch + sch - 8:.1f}" stroke="#64748B" stroke-width="1.3" stroke-dasharray="3,2"/>')
    parts.append(f'<circle cx="{sx0 + 1*scw + scw - 9:.1f}" cy="{sy0 + 1*sch + sch - 7:.1f}" r="2.2" fill="#64748B"/>')

    # SW bottom caption
    parts.append('<rect x="372" y="232" width="284" height="36" rx="5" fill="#E8F2EE" stroke="#99C2B3" stroke-width="0.9"/>')
    parts.append('<text x="514" y="247" font-family="monospace" font-size="9.5" font-weight="700" fill="#164234" text-anchor="middle">Traceback: max cell (4) → first 0</text>')
    parts.append('<text x="514" y="261" font-family="monospace" font-size="9.5" fill="#1E293B" text-anchor="middle">Local hit: A T  vs  A T   |   Score = +4</text>')

    parts.append('</svg>')
    return '\n'.join(parts)


def make_blast_pipeline() -> str:
    f = FlowSpec(theme='pine', rankdir='LR')
    f.node('Q', '1. Mask Query\nSEG / DUST')
    f.node('W', '2. k-mer Seed\nk=3 (prot) · 11 (nt)', highlight=True)
    f.node('X', '3. Extend HSP\nX-dropoff')
    f.node('S', '4. E-value\nK·m·n·e^(−λS)', highlight=True)
    f.node('I', '5. PSI-BLAST\nPSSM iter.')
    f.edge('Q', 'W', 'words')
    f.edge('W', 'X', 'hits')
    f.edge('X', 'S', 'score')
    f.edge('S', 'I', 'E<cutoff')
    return f.to_svg(aria_label='BLAST heuristic alignment pipeline from k-mer seeding to E-value and PSI-BLAST')


def make_phylo_trees() -> str:
    """Side-by-side SVG: UPGMA Rooted Ultrametric Tree vs Neighbor-Joining Unrooted Tree + summary strip."""
    parts = [
        '<svg viewBox="0 0 680 264" xmlns="http://www.w3.org/2000/svg" role="img" '
        'aria-label="Comparison of UPGMA rooted ultrametric tree and Neighbor-Joining unrooted tree">',
        # Left & Right panels
        '<rect x="6" y="6" width="320" height="202" rx="8" fill="#F4F9F7" stroke="#1F5B48" stroke-width="1.3"/>',
        '<rect x="354" y="6" width="320" height="202" rx="8" fill="#F4F9F7" stroke="#1F5B48" stroke-width="1.3"/>',
        # Titles
        '<text x="166" y="26" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#164234" text-anchor="middle">UPGMA — Rooted Ultrametric Tree</text>',
        '<text x="166" y="40" font-family="Inter, sans-serif" font-size="8.4" fill="#475569" text-anchor="middle">Assumes constant molecular clock (equal leaf depths)</text>',
        '<text x="514" y="26" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#164234" text-anchor="middle">Neighbor-Joining (NJ) — Unrooted</text>',
        '<text x="514" y="40" font-family="Inter, sans-serif" font-size="8.4" fill="#475569" text-anchor="middle">No molecular clock; unequal branch lengths allowed</text>',

        # --- UPGMA Tree (horizontal, root left x=62, leaves right x=272) ---
        # Scale axis
        '<line x1="62" y1="184" x2="272" y2="184" stroke="#64748B" stroke-width="1.0"/>',
        '<line x1="62" y1="181" x2="62" y2="187" stroke="#64748B" stroke-width="1.0"/>',
        '<line x1="152" y1="181" x2="152" y2="187" stroke="#64748B" stroke-width="1.0"/>',
        '<line x1="212" y1="181" x2="212" y2="187" stroke="#64748B" stroke-width="1.0"/>',
        '<line x1="272" y1="181" x2="272" y2="187" stroke="#64748B" stroke-width="1.0"/>',
        '<text x="62" y="197" font-family="monospace" font-size="7.8" fill="#475569" text-anchor="middle">t=3.5</text>',
        '<text x="152" y="197" font-family="monospace" font-size="7.8" fill="#475569" text-anchor="middle">t=2.0</text>',
        '<text x="212" y="197" font-family="monospace" font-size="7.8" fill="#475569" text-anchor="middle">t=1.0</text>',
        '<text x="272" y="197" font-family="monospace" font-size="7.8" fill="#475569" text-anchor="middle">t=0</text>',

        # Root stub
        '<line x1="42" y1="112" x2="62" y2="112" stroke="#1F5B48" stroke-width="2.2"/>',
        '<circle cx="62" cy="112" r="3.5" fill="#B45309"/>',
        '<text x="39" y="106" font-family="Inter, sans-serif" font-size="7.5" font-weight="700" fill="#B45309" text-anchor="end">Root</text>',

        # Root vertical split to (A,B) at y=74 and (C,D) at y=150
        '<line x1="62" y1="74" x2="62" y2="150" stroke="#1F5B48" stroke-width="2.0"/>',
        # Branch to (A,B) node at x=212
        '<line x1="62" y1="74" x2="212" y2="74" stroke="#1F5B48" stroke-width="2.0"/>',
        '<line x1="212" y1="58" x2="212" y2="90" stroke="#1F5B48" stroke-width="2.0"/>',
        '<line x1="212" y1="58" x2="272" y2="58" stroke="#1F5B48" stroke-width="2.0"/>',
        '<line x1="212" y1="90" x2="272" y2="90" stroke="#1F5B48" stroke-width="2.0"/>',
        # Branch to (C,D) node at x=152
        '<line x1="62" y1="150" x2="152" y2="150" stroke="#1F5B48" stroke-width="2.0"/>',
        '<line x1="152" y1="134" x2="152" y2="166" stroke="#1F5B48" stroke-width="2.0"/>',
        '<line x1="152" y1="134" x2="272" y2="134" stroke="#1F5B48" stroke-width="2.0"/>',
        '<line x1="152" y1="166" x2="272" y2="166" stroke="#1F5B48" stroke-width="2.0"/>',

        # Bootstrap badges
        '<text x="196" y="68" font-family="monospace" font-size="7.6" font-weight="700" fill="#B45309">94%</text>',
        '<text x="132" y="144" font-family="monospace" font-size="7.6" font-weight="700" fill="#B45309">82%</text>',
        # Taxon labels
        '<text x="280" y="62" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#164234">A</text>',
        '<text x="280" y="94" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#164234">B</text>',
        '<text x="280" y="138" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#164234">C</text>',
        '<text x="280" y="170" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#164234">D</text>',
        # Height labels on branches
        '<text x="242" y="54" font-family="monospace" font-size="7.2" fill="#475569" text-anchor="middle">1.0</text>',
        '<text x="242" y="86" font-family="monospace" font-size="7.2" fill="#475569" text-anchor="middle">1.0</text>',
        '<text x="212" y="130" font-family="monospace" font-size="7.2" fill="#475569" text-anchor="middle">2.0</text>',
        '<text x="212" y="162" font-family="monospace" font-size="7.2" fill="#475569" text-anchor="middle">2.0</text>',
        # Dashed ultrametric line
        '<line x1="272" y1="50" x2="272" y2="174" stroke="#B45309" stroke-width="0.9" stroke-dasharray="3,2"/>',

        # --- NJ Unrooted Tree ---
        # Internal edge u (482, 118) -- v (546, 118)
        '<line x1="482" y1="118" x2="546" y2="118" stroke="#1F5B48" stroke-width="2.2"/>',
        '<circle cx="482" cy="118" r="3" fill="#1F5B48"/>',
        '<circle cx="546" cy="118" r="3" fill="#1F5B48"/>',
        '<text x="514" y="111" font-family="monospace" font-size="8" font-weight="700" fill="#B45309" text-anchor="middle">0.08 (91%)</text>',
        # Leaf A (short)
        '<line x1="482" y1="118" x2="432" y2="76" stroke="#1F5B48" stroke-width="2.0"/>',
        '<text x="424" y="72" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#164234" text-anchor="end">A</text>',
        '<text x="462" y="92" font-family="monospace" font-size="7.5" fill="#475569">0.05</text>',
        # Leaf B (long)
        '<line x1="482" y1="118" x2="412" y2="168" stroke="#1F5B48" stroke-width="2.0"/>',
        '<text x="404" y="174" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#164234" text-anchor="end">B</text>',
        '<text x="454" y="153" font-family="monospace" font-size="7.5" fill="#475569">0.16</text>',
        # Leaf C (medium)
        '<line x1="546" y1="118" x2="606" y2="72" stroke="#1F5B48" stroke-width="2.0"/>',
        '<text x="614" y="68" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#164234">C</text>',
        '<text x="562" y="88" font-family="monospace" font-size="7.5" fill="#475569">0.11</text>',
        # Leaf D (very long)
        '<line x1="546" y1="118" x2="626" y2="168" stroke="#1F5B48" stroke-width="2.0"/>',
        '<text x="634" y="174" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#164234">D</text>',
        '<text x="572" y="156" font-family="monospace" font-size="7.5" fill="#475569">0.21</text>',
        # Outgroup note
        '<text x="514" y="194" font-family="Inter, sans-serif" font-size="8.0" fill="#475569" text-anchor="middle">Add an outgroup taxon to root an NJ tree</text>',

        # Bottom summary strip (4 chips)
        '<rect x="6" y="216" width="161" height="42" rx="6" fill="#E8F2EE" stroke="#99C2B3" stroke-width="1"/>',
        '<text x="86" y="233" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#164234" text-anchor="middle">Cladogram vs Phylogram</text>',
        '<text x="86" y="247" font-family="Inter, sans-serif" font-size="7.8" fill="#334155" text-anchor="middle">Clado: topology · Phylo: lengths</text>',

        '<rect x="175" y="216" width="161" height="42" rx="6" fill="#E8F2EE" stroke="#99C2B3" stroke-width="1"/>',
        '<text x="255" y="233" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#164234" text-anchor="middle">Bootstrap Support</text>',
        '<text x="255" y="247" font-family="Inter, sans-serif" font-size="7.8" fill="#334155" text-anchor="middle">Resample cols; ≥70% = robust</text>',

        '<rect x="344" y="216" width="161" height="42" rx="6" fill="#E8F2EE" stroke="#99C2B3" stroke-width="1"/>',
        '<text x="424" y="233" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#164234" text-anchor="middle">Max Parsimony (MP)</text>',
        '<text x="424" y="247" font-family="Inter, sans-serif" font-size="7.8" fill="#334155" text-anchor="middle">Fewest character changes</text>',

        '<rect x="513" y="216" width="161" height="42" rx="6" fill="#E8F2EE" stroke="#99C2B3" stroke-width="1"/>',
        '<text x="593" y="233" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#164234" text-anchor="middle">Max Likelihood (ML)</text>',
        '<text x="593" y="247" font-family="Inter, sans-serif" font-size="7.8" fill="#334155" text-anchor="middle">Explicit JC69 / K2P / GTR model</text>',
        '</svg>',
    ]
    return '\n'.join(parts)


def make_rnaseq_pipeline() -> str:
    f = FlowSpec(theme='pine', rankdir='LR')
    f.node('QC', 'QC · Trim')
    f.node('ALN', 'HISAT2 / STAR', highlight=True)
    f.node('CNT', 'Counts / TPM')
    f.node('DEG', 'DESeq2 / edgeR', highlight=True)
    f.node('FUN', 'GO · KEGG')
    f.edge('QC', 'ALN', 'FASTQ')
    f.edge('ALN', 'CNT', 'BAM')
    f.edge('CNT', 'DEG', 'matrix')
    f.edge('DEG', 'FUN', 'DEGs')
    return f.to_svg(aria_label='RNA-seq analysis pipeline from FastQC to GO and KEGG enrichment')


def make_structure_pipeline() -> str:
    f = FlowSpec(theme='pine', rankdir='LR')
    f.node('SEQ', 'Sequence\nFASTA')
    f.node('SS', '2° Structure\nCF · GOR · PSIPRED', highlight=True)
    f.node('TMP', '3° Model\nHomology / Thread', highlight=True)
    f.node('AI', 'Deep Learning\nAlphaFold2')
    f.node('VAL', 'Validate\nRamachandran')
    f.edge('SEQ', 'SS', 'PSSM')
    f.edge('SS', 'TMP', 'fold cues')
    f.edge('SEQ', 'AI', 'MSA')
    f.edge('TMP', 'VAL', 'refine')
    f.edge('AI', 'VAL', 'pLDDT')
    return f.to_svg(aria_label='Protein secondary and tertiary structure prediction and validation pipeline')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    database_map = make_database_map()
    dp_grid = make_dp_alignment_grid()
    blast_pipe = make_blast_pipeline()
    phylo_trees = make_phylo_trees()
    rnaseq_pipe = make_rnaseq_pipeline()
    struct_pipe = make_structure_pipeline()

    out_path = os.path.join(
        os.path.dirname(__file__),
        'sheets', 'gate_xl', 'figs', 'bio-bioinformatics.mjs',
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_bioinf_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(
            f"export const databaseMap = fig({js_str(database_map)}, "
            "String.raw`Primary archives (INSDC, UniProtKB/TrEMBL, PDB) feed derived secondary motif/profile databases (Pfam, PROSITE), curated composite resources (Swiss-Prot, RefSeq), and fold classifications (SCOP, CATH).`)\n"
        )
        f.write(
            f"export const dpAlignmentGrid = fig({js_str(dp_grid)}, "
            "String.raw`Needleman–Wunsch (left, global) initializes edges with gap penalties and traces from bottom-right to (0,0); Smith–Waterman (right, local) floors cells at 0 and traces from the peak score to the first 0.`)\n"
        )
        f.write(
            f"export const blastPipeline = fig({js_str(blast_pipe)}, "
            "String.raw`BLAST speeds up local alignment by indexing short k-mers (k=3 protein, k=11 nucleotide), extending high-scoring pairs (HSPs), and ranking hits by Karlin–Altschul E-value and bit score S′.`)\n"
        )
        f.write(
            f"export const phyloTrees = fig({js_str(phylo_trees)}, "
            "String.raw`UPGMA (left) forces equal root-to-tip distances (ultrametric, molecular clock), whereas Neighbor-Joining (right) builds unrooted additive trees allowing unequal evolutionary rates.`)\n"
        )
        f.write(
            f"export const rnaseqPipeline = fig({js_str(rnaseq_pipe)}, "
            "String.raw`Standard bulk RNA-seq workflow: QC/trimming → splice-aware alignment → count normalization (TPM/FPKM) → negative-binomial differential expression (DESeq2/edgeR) → GO/KEGG enrichment.`)\n"
        )
        f.write(
            f"export const structurePipeline = fig({js_str(struct_pipe)}, "
            "String.raw`Protein structure workflow progressing from sequence-based 2° prediction (Chou–Fasman, GOR, PSIPRED) to template-based homology modeling, threading/ab initio, AlphaFold2, and Ramachandran validation.`)\n"
        )
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
