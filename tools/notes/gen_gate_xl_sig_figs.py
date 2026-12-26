#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Biochemistry Ch 06:
Cell Signalling.
Outputs: tools/notes/sheets/gate_xl/figs/bio-cell-signalling.mjs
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
    f.node('M', 'Signalling Modes\nEndocrine · Paracrine\nAutocrine · Juxtacrine', highlight=True)
    f.node('R', 'Receptor Classes\nGPCR · RTK · JAK-STAT\nIon Ch. · Nuclear')
    f.node('T', 'Transduction\ncAMP · IP₃ · DAG\nMAPK · Akt · Smad', highlight=True)
    f.node('E', 'Effectors\nKinases · Ion Flux\nMetabolism · TF')
    f.node('P', 'Cell Response\nGrowth · Survival\nSecretion · Biofilm')
    f.edge('M', 'R', 'binds')
    f.edge('R', 'T', 'activates')
    f.edge('T', 'E', 'amplifies')
    f.edge('E', 'P', 'executes')
    return f.to_svg(aria_label='Concept map of cell signalling modes, receptor classes, transduction, and cellular response')


def make_scatchard_plot() -> str:
    """Scatchard plot matching Kd = 3.33 nM, Bmax = 10 nM (GATE XL 2026 NAT archetype)."""
    pc = PlotCanvas(theme='teal', width_in=3.55, height_in=2.15,
                    xlabel='Bound [RL] (nM)', ylabel='B/F ([RL]/[L])')
    kd = 10.0 / 3.0
    bmax = 10.0
    b = np.linspace(0, bmax, 120)
    bf = (bmax - b) / kd
    pc.plot(b, bf)
    # Mark GATE XL 2026 point: [RL] = 6 nM, [L] = 5 nM => [RL]/[L] = 1.2
    pc.point(6.0, 1.2, '(6, 1.2)', dx=6, dy=4)
    pc.point(bmax, 0.0, 'Bmax=10', dx=-38, dy=14)
    pc.point(0.0, bmax / kd, 'Bmax/Kd=3', dx=7, dy=2)
    ax = pc.ax
    ax.set_xlim(-0.5, 11.6)
    ax.set_ylim(-0.28, 3.65)
    ax.set_xticks([0, 2, 4, 6, 8, 10])
    ax.set_yticks([0, 1, 2, 3])
    ax.text(4.8, 2.35, 'Slope = −1/Kd', fontsize=6.6, color='#0A4E4E', fontweight='bold')
    ax.text(4.8, 1.98, '= −0.30 nM⁻¹', fontsize=6.6, color='#0A4E4E', fontweight='bold')
    return pc.to_svg(aria_label='Scatchard plot of Bound/Free versus Bound receptor-ligand complex')


def make_gpcr_cycle() -> str:
    """Crisp zoom-proof SVG: 7-TM GPCR, G-protein GDP/GTP cycle, Gαs/Gαi/Gαq branches, toxins."""
    return '''<svg viewBox="0 0 700 282" role="img" aria-label="GPCR 7-TM receptor, heterotrimeric G-protein GDP/GTP cycle, Gαs/Gαi/Gαq effector pathways, and cholera/pertussis toxins">
  <defs>
    <marker id="arr-teal" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0E6B6B"/>
    </marker>
    <marker id="arr-red" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#B03A2E"/>
    </marker>
    <marker id="arr-dark" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#234949"/>
    </marker>
  </defs>

  <!-- Title & Header row -->
  <text x="142" y="22" font-family="sans-serif" font-size="8.6" font-weight="700" fill="#0A4E4E">EXTRACELLULAR</text>
  <text x="358" y="22" font-family="sans-serif" font-size="9.5" font-weight="700" fill="#0A4E4E">GPCR–G-Protein Activation &amp; Effector Branches</text>

  <!-- Plasma Membrane band -->
  <rect x="8" y="42" width="684" height="34" rx="4" fill="#E3F2F2" stroke="#0E6B6B" stroke-width="1.2"/>
  <text x="190" y="63" font-family="sans-serif" font-size="8.2" fill="#1E4B4B">β-adrenergic (Gαs) · α₂-adrenergic (Gαi) · α₁-adrenergic (Gαq)</text>
  <text x="684" y="63" text-anchor="end" font-family="sans-serif" font-size="8.2" font-weight="700" fill="#0A4E4E">Plasma Membrane</text>

  <!-- Ligand + 7-TM GPCR -->
  <ellipse cx="92" cy="21" rx="22" ry="10.5" fill="#0E6B6B"/>
  <text x="92" y="24.5" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#FFFFFF">Ligand</text>
  <line x1="92" y1="32" x2="92" y2="39" stroke="#0E6B6B" stroke-width="1.6" marker-end="url(#arr-teal)"/>

  <!-- 7 transmembrane helices -->
  <g fill="#1B8282" stroke="#0A4E4E" stroke-width="0.9">
    <rect x="52" y="38" width="8" height="42" rx="3"/>
    <rect x="64" y="38" width="8" height="42" rx="3"/>
    <rect x="76" y="38" width="8" height="42" rx="3"/>
    <rect x="88" y="38" width="8" height="42" rx="3"/>
    <rect x="100" y="38" width="8" height="42" rx="3"/>
    <rect x="112" y="38" width="8" height="42" rx="3"/>
    <rect x="124" y="38" width="8" height="42" rx="3"/>
  </g>
  <text x="14" y="109" font-family="sans-serif" font-size="8.0" font-weight="700" fill="#0A4E4E">CYTOSOL</text>
  <text x="92" y="96" text-anchor="middle" font-family="sans-serif" font-size="8.4" font-weight="700" fill="#0A4E4E">7-TM GPCR (GEF)</text>

  <!-- Inactive Heterotrimer (GDP) -->
  <rect x="28" y="122" width="128" height="52" rx="8" fill="#F4F9F9" stroke="#5A8383" stroke-width="1.2"/>
  <text x="92" y="140" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#234949">Gα(GDP) · βγ</text>
  <text x="92" y="154" text-anchor="middle" font-family="sans-serif" font-size="8.4" fill="#4A6B6B">Inactive trimer</text>
  <text x="92" y="166" text-anchor="middle" font-family="sans-serif" font-size="7.8" fill="#0E6B6B">bound to GDP</text>

  <!-- Arrow GPCR -> GEF exchange -->
  <line x1="92" y1="104" x2="92" y2="120" stroke="#0E6B6B" stroke-width="1.5" marker-end="url(#arr-teal)"/>

  <!-- GDP -> GTP arrow -->
  <path d="M 156 146 L 214 146" fill="none" stroke="#0E6B6B" stroke-width="1.6" marker-end="url(#arr-teal)"/>
  <text x="185" y="137" text-anchor="middle" font-family="sans-serif" font-size="7.9" font-weight="700" fill="#0E6B6B">+GTP / −GDP</text>

  <!-- Active Gα-GTP -->
  <rect x="216" y="122" width="106" height="52" rx="8" fill="#D4ECEC" stroke="#0E6B6B" stroke-width="1.5"/>
  <text x="269" y="140" text-anchor="middle" font-family="sans-serif" font-size="10" font-weight="700" fill="#0A4E4E">Gα(GTP)</text>
  <text x="269" y="154" text-anchor="middle" font-family="sans-serif" font-size="8.4" fill="#0A4E4E">Active subunit</text>
  <text x="269" y="166" text-anchor="middle" font-family="sans-serif" font-size="7.8" fill="#234949">+ free Gβγ dimer</text>

  <!-- Return hydrolysis arrow (GTPase + RGS) -->
  <path d="M 269 174 C 269 206, 92 206, 92 176" fill="none" stroke="#234949" stroke-width="1.3" stroke-dasharray="4 3" marker-end="url(#arr-dark)"/>
  <text x="180" y="213" text-anchor="middle" font-family="sans-serif" font-size="7.9" fill="#234949">GTPase (+RGS GAP): GTP → GDP + Pi</text>

  <!-- Three Effector Branches -->
  <rect x="358" y="92" width="144" height="52" rx="6" fill="#F2FAF8" stroke="#0E6B6B" stroke-width="1.3"/>
  <text x="430" y="108" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#0A4E4E">Gαs → Adenylyl Cyclase (+)</text>
  <text x="430" y="122" text-anchor="middle" font-family="sans-serif" font-size="8.4" fill="#1F4A4A">ATP → cAMP → PKA active</text>
  <text x="430" y="135" text-anchor="middle" font-family="sans-serif" font-size="7.7" fill="#4A6B6B">CREB, glycogenolysis, ↑ HR</text>

  <rect x="358" y="154" width="144" height="44" rx="6" fill="#FDF3F2" stroke="#B03A2E" stroke-width="1.2"/>
  <text x="430" y="171" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#8C261D">Gαi → Adenylyl Cyclase (−)</text>
  <text x="430" y="186" text-anchor="middle" font-family="sans-serif" font-size="8.2" fill="#6E241E">↓ cAMP · ↓ PKA · Gβγ opens K⁺</text>

  <rect x="358" y="208" width="144" height="62" rx="6" fill="#F2F7FB" stroke="#245C80" stroke-width="1.3"/>
  <text x="430" y="225" text-anchor="middle" font-family="sans-serif" font-size="9" font-weight="700" fill="#184361">Gαq → PLCβ active</text>
  <text x="430" y="239" text-anchor="middle" font-family="sans-serif" font-size="8.3" fill="#184361">PIP₂ → IP₃ + DAG</text>
  <text x="430" y="252" text-anchor="middle" font-family="sans-serif" font-size="7.8" fill="#355B75">IP₃ → ER Ca²⁺ release</text>
  <text x="430" y="264" text-anchor="middle" font-family="sans-serif" font-size="7.8" fill="#355B75">DAG + Ca²⁺ → PKC active</text>

  <!-- Arrows from Gα(GTP) to 3 branches -->
  <path d="M 322 138 L 356 118" fill="none" stroke="#0E6B6B" stroke-width="1.4" marker-end="url(#arr-teal)"/>
  <path d="M 322 150 L 356 176" fill="none" stroke="#B03A2E" stroke-width="1.4" marker-end="url(#arr-red)"/>
  <path d="M 322 162 L 356 238" fill="none" stroke="#245C80" stroke-width="1.4" marker-end="url(#arr-teal)"/>

  <!-- Toxin callout boxes on right -->
  <rect x="526" y="92" width="166" height="52" rx="6" fill="#FFF6EC" stroke="#B85D19" stroke-width="1.2"/>
  <text x="609" y="108" text-anchor="middle" font-family="sans-serif" font-size="8.6" font-weight="700" fill="#8C3F08">Cholera Toxin (V. cholerae)</text>
  <text x="609" y="121" text-anchor="middle" font-family="sans-serif" font-size="7.8" fill="#5E300E">ADP-ribosylates Arg on Gαs</text>
  <text x="609" y="134" text-anchor="middle" font-family="sans-serif" font-size="7.8" fill="#5E300E">Blocks GTPase → ↑↑ cAMP (ON)</text>

  <rect x="526" y="154" width="166" height="46" rx="6" fill="#FFF1F0" stroke="#B03A2E" stroke-width="1.2"/>
  <text x="609" y="170" text-anchor="middle" font-family="sans-serif" font-size="8.6" font-weight="700" fill="#8C261D">Pertussis Toxin (B. pertussis)</text>
  <text x="609" y="182" text-anchor="middle" font-family="sans-serif" font-size="7.8" fill="#6E241E">ADP-ribosylates Cys on Gαi</text>
  <text x="609" y="194" text-anchor="middle" font-family="sans-serif" font-size="7.8" fill="#6E241E">Locks Gαi-GDP → ↑ cAMP</text>

  <rect x="526" y="210" width="166" height="58" rx="6" fill="#F4F9F9" stroke="#5A8383" stroke-width="1.1"/>
  <text x="609" y="226" text-anchor="middle" font-family="sans-serif" font-size="8.6" font-weight="700" fill="#0A4E4E">Desensitization / Off-Switch</text>
  <text x="609" y="239" text-anchor="middle" font-family="sans-serif" font-size="7.8" fill="#2E5454">GRK phosphorylates GPCR tail</text>
  <text x="609" y="251" text-anchor="middle" font-family="sans-serif" font-size="7.8" fill="#2E5454">β-arrestin → endocytosis</text>
  <text x="609" y="262" text-anchor="middle" font-family="sans-serif" font-size="7.5" fill="#4A6B6B">PDE: cAMP → 5′-AMP</text>

  <line x1="526" y1="118" x2="504" y2="118" stroke="#B85D19" stroke-width="1.2" marker-end="url(#arr-red)"/>
  <line x1="526" y1="176" x2="504" y2="176" stroke="#B03A2E" stroke-width="1.2" marker-end="url(#arr-red)"/>
</svg>'''


def make_rtk_mapk() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('RTK', 'RTK Dimer\nAutophosphorylation\n(Tyr-P sites)', highlight=True)
    f.node('GRB', 'Grb2 (SH2)\n+ SOS (GEF)')
    f.node('RAS', 'Ras-GTP\n(Active switch)', highlight=True)
    f.node('RAF', 'Raf\n(MAPKKK)')
    f.node('MEK', 'MEK\n(MAPKK)')
    f.node('ERK', 'ERK (MAPK)\nMyc, Fos, Jun')
    f.node('PI3K', 'PI3K\nPIP₂ → PIP₃')
    f.node('AKT', 'PDK1 → Akt\nmTOR · Survival', highlight=True)
    f.edge('RTK', 'GRB', 'Tyr-P')
    f.edge('GRB', 'RAS', 'GDP→GTP')
    f.edge('RAS', 'RAF', 'recruits')
    f.edge('RAF', 'MEK', 'P')
    f.edge('MEK', 'ERK', 'P')
    f.edge('RTK', 'PI3K', 'SH2')
    f.edge('PI3K', 'AKT', 'PIP₃')
    return f.to_svg(aria_label='RTK dimerization activating Ras-Raf-MEK-ERK MAPK cascade and PI3K-Akt-mTOR survival pathway')


def make_jak_stat() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('CYT', 'Cytokine\n(EPO, IFN, IL-2)', highlight=True)
    f.node('REC', 'Receptor Dimer\nJAK trans-P')
    f.node('TYR', 'Receptor Tyr-P\nDocking Site')
    f.node('STAT', 'STAT Monomer\nTyr-P by JAK', highlight=True)
    f.node('DIM', 'STAT Dimer\n(SH2–Tyr-P)')
    f.node('NUC', 'Nucleus\nGAS / ISRE\nTranscription', highlight=True)
    f.edge('CYT', 'REC', 'binds')
    f.edge('REC', 'TYR', 'P')
    f.edge('TYR', 'STAT', 'recruits')
    f.edge('STAT', 'DIM', 'dimerizes')
    f.edge('DIM', 'NUC', 'enters')
    return f.to_svg(aria_label='JAK-STAT signalling cascade from cytokine binding to nuclear transcription')


def make_tgf_wnt_notch_hedgehog() -> str:
    f = FlowSpec(theme='teal', rankdir='LR')
    f.node('T1', 'TGF-β / BMP\nLigand')
    f.node('T2', 'TβRII / TβRI\nSer/Thr Kinase')
    f.node('T3', 'Smad2/3-P\n+ Smad4', highlight=True)
    f.node('T4', 'Nucleus\nTarget Genes')
    f.edge('T1', 'T2', 'dimer')
    f.edge('T2', 'T3', 'P')
    f.edge('T3', 'T4', 'enters')

    f.node('W1', 'Wnt\nLigand')
    f.node('W2', 'Frizzled / LRP\nDishevelled')
    f.node('W3', 'Blocks GSK3β\nAPC/Axin')
    f.node('W4', 'β-Catenin\nTCF/LEF', highlight=True)
    f.edge('W1', 'W2', 'binds')
    f.edge('W2', 'W3', 'recruits')
    f.edge('W3', 'W4', 'stabilizes')

    f.node('N1', 'Delta / Jagged\n(Neighbor)')
    f.node('N2', 'Notch\nγ-Secretase')
    f.node('N3', 'NICD\nCleaved', highlight=True)
    f.node('N4', 'CSL / RBP-J\nNucleus')
    f.edge('N1', 'N2', 'juxtacrine')
    f.edge('N2', 'N3', 'cleaves')
    f.edge('N3', 'N4', 'activates')

    f.node('H1', 'Hedgehog\n(Shh)')
    f.node('H2', 'Patched\n(Inhib. Lifted)')
    f.node('H3', 'Smoothened\n(Active)')
    f.node('H4', 'Gli-A\nNucleus', highlight=True)
    f.edge('H1', 'H2', 'binds')
    f.edge('H2', 'H3', 'releases')
    f.edge('H3', 'H4', 'stabilizes')
    return f.to_svg(aria_label='Four developmental signalling pathways: TGF-beta/Smad, Wnt/beta-catenin, Notch/NICD, and Hedgehog/Gli')


def make_action_potential() -> str:
    """Realistic neuronal action potential waveform (mV vs ms) using PlotCanvas with single-line labels."""
    pc = PlotCanvas(theme='teal', width_in=4.9, height_in=2.4,
                    xlabel='Time (ms)', ylabel='Vm (mV)')
    t = np.linspace(0, 6.0, 500)
    v = np.full_like(t, -70.0)
    for i, ti in enumerate(t):
        if ti < 0.8:
            v[i] = -70.0
        elif ti < 1.2:
            s = (ti - 0.8) / 0.4
            v[i] = -70.0 + 15.0 * (s ** 1.4)
        elif ti < 1.95:
            s = (ti - 1.2) / 0.75
            v[i] = -55.0 + 87.0 * (3 * s**2 - 2 * s**3)
        elif ti < 3.15:
            s = (ti - 1.95) / 1.20
            v[i] = 32.0 - 114.0 * (3 * s**2 - 2 * s**3)
        elif ti < 4.95:
            s = (ti - 3.15) / 1.80
            v[i] = -82.0 + 12.0 * (1 - np.exp(-3.5 * s)) / (1 - np.exp(-3.5))
        else:
            v[i] = -70.0

    ax = pc.ax
    ax.axhline(0, color='#99B4B4', lw=0.7, ls=':')
    ax.axhline(-55, color='#C04A2B', lw=0.9, ls='--', alpha=0.85)
    ax.axhline(-70, color='#5A8383', lw=0.8, ls=':', alpha=0.8)
    ax.axvspan(1.2, 2.7, ymin=0.0, ymax=0.08, color='#B03A2E', alpha=0.28)
    ax.axvspan(2.7, 4.3, ymin=0.0, ymax=0.08, color='#0E6B6B', alpha=0.24)
    pc.plot(t, v)

    # Crisp single-line labels placed strictly apart
    pc.point(1.2, -55, 'Thresh (−55)', dx=-40, dy=12)
    pc.point(1.95, 32, 'Peak (+32 mV)', dx=8, dy=-2)
    pc.point(3.15, -82, 'Hyperpol. (−82)', dx=6, dy=-2)

    ax.text(0.45, -62, 'Rest −70', fontsize=6.4, color='#234949', fontweight='bold', ha='center')
    ax.text(0.22, -22, 'Depol. (Na⁺ in)', fontsize=6.4, color='#0A4E4E', fontweight='bold', ha='left')
    ax.text(2.58, 9, 'Repol. (K⁺ out)', fontsize=6.4, color='#8C261D', fontweight='bold', ha='left')
    ax.text(5.15, -61, 'Na⁺/K⁺ pump', fontsize=6.2, color='#234949', ha='center')
    ax.text(1.95, -96, 'Abs. ref.', fontsize=6.0, color='#8C261D', ha='center', fontweight='bold')
    ax.text(3.50, -96, 'Rel. ref.', fontsize=6.0, color='#0A4E4E', ha='center', fontweight='bold')

    ax.set_xlim(0.0, 6.0)
    ax.set_ylim(-102, 48)
    ax.set_xticks([0, 1, 2, 3, 4, 5, 6])
    ax.set_yticks([-80, -70, -55, 0, 30])
    return pc.to_svg(aria_label='Neuronal action potential curve showing resting potential, threshold, Na+ depolarization, K+ repolarization, and hyperpolarization')


def make_two_component() -> str:
    """Crisp zoom-proof SVG: Bacterial Two-Component His-Asp System + Quorum Sensing."""
    return '''<svg viewBox="0 0 700 218" role="img" aria-label="Bacterial two-component His-Asp phosphorelay and quorum sensing with c-di-GMP biofilm switch">
  <defs>
    <marker id="tc-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0E6B6B"/>
    </marker>
    <marker id="tc-org" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#B85D19"/>
    </marker>
  </defs>

  <rect x="8" y="10" width="388" height="198" rx="8" fill="#F5FAFA" stroke="#0E6B6B" stroke-width="1.2"/>
  <text x="202" y="28" text-anchor="middle" font-family="sans-serif" font-size="10.2" font-weight="700" fill="#0A4E4E">Two-Component Signal Transduction (His → Asp)</text>

  <rect x="18" y="72" width="368" height="24" rx="3" fill="#D8ECEC" stroke="#0E6B6B" stroke-width="1"/>
  <text x="26" y="65" font-family="sans-serif" font-size="7.8" font-weight="700" fill="#2E5454">PERIPLASM</text>
  <text x="26" y="109" font-family="sans-serif" font-size="7.8" font-weight="700" fill="#2E5454">CYTOPLASM</text>

  <circle cx="104" cy="48" r="10" fill="#0E6B6B"/>
  <text x="104" y="51.5" text-anchor="middle" font-family="sans-serif" font-size="7.8" font-weight="700" fill="#FFFFFF">Sig</text>
  <line x1="104" y1="58" x2="104" y2="66" stroke="#0E6B6B" stroke-width="1.4" marker-end="url(#tc-arr)"/>

  <rect x="78" y="66" width="16" height="62" rx="4" fill="#1B8282" stroke="#0A4E4E" stroke-width="1"/>
  <rect x="114" y="66" width="16" height="62" rx="4" fill="#1B8282" stroke="#0A4E4E" stroke-width="1"/>
  <rect x="56" y="126" width="96" height="36" rx="6" fill="#E3F2F2" stroke="#0E6B6B" stroke-width="1.2"/>
  <text x="104" y="142" text-anchor="middle" font-family="sans-serif" font-size="8.4" font-weight="700" fill="#0A4E4E">Sensor Kinase (HK)</text>
  <text x="104" y="155" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#1F4A4A">His – P  (ATP → ADP)</text>

  <path d="M 152 144 L 204 144" fill="none" stroke="#B85D19" stroke-width="1.7" marker-end="url(#tc-org)"/>
  <text x="178" y="136" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#8C3F08">PO₄³⁻</text>

  <rect x="206" y="122" width="104" height="44" rx="6" fill="#D4ECEC" stroke="#0E6B6B" stroke-width="1.4"/>
  <text x="258" y="139" text-anchor="middle" font-family="sans-serif" font-size="8.6" font-weight="700" fill="#0A4E4E">Response Reg (RR)</text>
  <text x="258" y="152" text-anchor="middle" font-family="sans-serif" font-size="8" fill="#1F4A4A">Asp – P (activated)</text>

  <path d="M 310 144 L 330 144" fill="none" stroke="#0E6B6B" stroke-width="1.4" marker-end="url(#tc-arr)"/>
  <rect x="332" y="122" width="56" height="44" rx="5" fill="#FFFFFF" stroke="#0A4E4E" stroke-width="1.1"/>
  <text x="360" y="138" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#0A4E4E">DNA /</text>
  <text x="360" y="149" text-anchor="middle" font-family="sans-serif" font-size="8" font-weight="700" fill="#0A4E4E">Motor</text>
  <text x="360" y="160" text-anchor="middle" font-family="sans-serif" font-size="6.8" fill="#4A6B6B">response</text>

  <text x="202" y="183" text-anchor="middle" font-family="sans-serif" font-size="7.9" fill="#2E5454">EnvZ/OmpR (osmolarity) · PhoR/PhoB (Pi) · CheA/CheY (chemotaxis)</text>
  <text x="202" y="197" text-anchor="middle" font-family="sans-serif" font-size="7.6" font-weight="700" fill="#8C3F08">Acid-labile acyl-phosphate on Asp (unlike eukaryotic Ser/Thr/Tyr)</text>

  <rect x="408" y="10" width="284" height="198" rx="8" fill="#FFF9F2" stroke="#B85D19" stroke-width="1.2"/>
  <text x="550" y="28" text-anchor="middle" font-family="sans-serif" font-size="10.2" font-weight="700" fill="#8C3F08">Quorum Sensing &amp; Biofilm Switch</text>

  <rect x="422" y="42" width="118" height="68" rx="6" fill="#FFFFFF" stroke="#D1A67D" stroke-width="1"/>
  <text x="481" y="57" text-anchor="middle" font-family="sans-serif" font-size="8.2" font-weight="700" fill="#5E300E">Low Cell Density</text>
  <circle cx="458" cy="80" r="8" fill="#B85D19" fill-opacity="0.25" stroke="#B85D19"/>
  <circle cx="504" cy="86" r="8" fill="#B85D19" fill-opacity="0.25" stroke="#B85D19"/>
  <text x="481" y="103" text-anchor="middle" font-family="sans-serif" font-size="7.2" fill="#6E4625">AHL diffuses away (OFF)</text>

  <path d="M 542 76 L 558 76" fill="none" stroke="#B85D19" stroke-width="1.5" marker-end="url(#tc-org)"/>

  <rect x="560" y="42" width="118" height="68" rx="6" fill="#FCECD8" stroke="#B85D19" stroke-width="1.2"/>
  <text x="619" y="57" text-anchor="middle" font-family="sans-serif" font-size="8.2" font-weight="700" fill="#8C3F08">High Density (Threshold)</text>
  <circle cx="585" cy="76" r="6" fill="#B85D19"/>
  <circle cx="603" cy="84" r="6" fill="#B85D19"/>
  <circle cx="621" cy="74" r="6" fill="#B85D19"/>
  <circle cx="640" cy="85" r="6" fill="#B85D19"/>
  <circle cx="656" cy="76" r="6" fill="#B85D19"/>
  <text x="619" y="103" text-anchor="middle" font-family="sans-serif" font-size="7.2" font-weight="700" fill="#8C3F08">AHL–LuxR Dimer (ON)</text>

  <text x="422" y="130" font-family="sans-serif" font-size="7.9" fill="#4A2A0E"><tspan font-weight="700">Gram (−):</tspan> AHL (homoserine lactone) · LuxI/LuxR</text>
  <text x="422" y="145" font-family="sans-serif" font-size="7.9" fill="#4A2A0E"><tspan font-weight="700">Gram (+):</tspan> AIP oligopeptides · 2-comp. receptor</text>
  <text x="422" y="160" font-family="sans-serif" font-size="7.9" fill="#4A2A0E"><tspan font-weight="700">Universal:</tspan> AI-2 (furanosyl borate diester)</text>

  <rect x="422" y="170" width="256" height="30" rx="5" fill="#E3F2F2" stroke="#0E6B6B" stroke-width="1.2"/>
  <text x="550" y="183" text-anchor="middle" font-family="sans-serif" font-size="8.1" font-weight="700" fill="#0A4E4E">P. aeruginosa Biofilm Master Regulator: c-di-GMP</text>
  <text x="550" y="194" text-anchor="middle" font-family="sans-serif" font-size="7.2" fill="#234949">↑ c-di-GMP → sessile biofilm  |  ↓ c-di-GMP → motile planktonic</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    scatchard_plot = make_scatchard_plot()
    gpcr_cycle = make_gpcr_cycle()
    rtk_mapk = make_rtk_mapk()
    jak_stat = make_jak_stat()
    tgf_wnt_notch_hedgehog = make_tgf_wnt_notch_hedgehog()
    action_potential = make_action_potential()
    two_component = make_two_component()

    out_path = os.path.join(
        os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-cell-signalling.mjs'
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_sig_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const scatchardPlot = fig({js_str(scatchard_plot)}, String.raw`Scatchard plot: slope $= -1/K_d$, x-intercept $= B_{{\\max}}$, y-intercept $= B_{{\\max}}/K_d$`)\n")
        f.write(f"export const gpcrCycle = fig({js_str(gpcr_cycle)}, String.raw`7-TM GPCR heterotrimeric G-protein GDP/GTP cycle, $\\text{{G}}\\alpha_s/\\text{{G}}\\alpha_i/\\text{{G}}\\alpha_q$ effector branches, and cholera/pertussis toxin locks`)\n")
        f.write(f"export const rtkMapk = fig({js_str(rtk_mapk)}, String.raw`RTK dimerization activates the Grb2–SOS–Ras–Raf–MEK–ERK (MAPK) cascade and the PI3K–$\\text{{PIP}}_3$–Akt–mTOR survival axis`)\n")
        f.write(f"export const jakStat = fig({js_str(jak_stat)}, String.raw`JAK–STAT pathway: cytokine-induced dimerization activates JAKs, recruiting STATs via SH2 for dimerization and nuclear entry`)\n")
        f.write(f"export const tgfWntNotchHedgehog = fig({js_str(tgf_wnt_notch_hedgehog)}, String.raw`Four core developmental pathways: TGF-$\\beta$/Smad, Wnt/$\\beta$-catenin, Notch/NICD (juxtacrine proteolysis), and Hedgehog/Gli`)\n")
        f.write(f"export const actionPotential = fig({js_str(action_potential)}, String.raw`Neuronal action potential ($V_m$ vs ms): threshold ($-55\\text{{ mV}}$), rapid $\\text{{Na}}^+$ depolarization, $\\text{{K}}^+$ repolarization, hyperpolarization, and refractory periods`)\n")
        f.write(f"export const twoComponent = fig({js_str(two_component)}, String.raw`Bacterial two-component His-kinase $\\to$ Asp-RR phosphorelay (left) and quorum sensing / P. aeruginosa c-di-GMP biofilm switch (right)`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
