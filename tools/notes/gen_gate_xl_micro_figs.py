#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Microbiology Ch 01 (bio/microbiology).
Outputs: tools/notes/sheets/gate_xl/figs/bio-microbiology.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='cobalt', rankdir='LR')
    f.node('H', 'History & Sterilization\nKoch · Pasteur · D/Z/F₀', highlight=True)
    f.node('T', 'Taxonomy & Structure\n16S rRNA · Wall · Flagella')
    f.node('G', 'Growth & Metabolism\nMonod · Chemostat\nFermentation · ATP', highlight=True)
    f.node('V', 'Genetics & Virology\nHGT · Hfr · λ Phage\nBaltimore I–VII')
    f.node('P', 'Pathogenesis & Drugs\nToxins · MIC · Ecology', highlight=True)
    f.edge('H', 'T', 'pure culture')
    f.edge('T', 'G', 'bioenergetics')
    f.edge('G', 'V', 'regulation')
    f.edge('V', 'P', 'host-microbe')
    return f.to_svg(aria_label='GATE XL Microbiology chapter concept map')


def make_gram_cell_wall() -> str:
    return '''<svg viewBox="0 0 640 278" role="img" aria-label="Comparison of Gram-positive and Gram-negative bacterial cell wall envelopes">
  <defs>
    <marker id="arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#1E3A8A"/>
    </marker>
  </defs>
  <!-- Background cards -->
  <rect x="8" y="8" width="302" height="262" rx="8" fill="#F8FAFC" stroke="#1D4ED8" stroke-width="1.3"/>
  <rect x="330" y="8" width="302" height="262" rx="8" fill="#F8FAFC" stroke="#B91C1C" stroke-width="1.3"/>

  <!-- Titles -->
  <rect x="8" y="8" width="302" height="30" rx="8" fill="#1D4ED8"/>
  <rect x="8" y="24" width="302" height="14" fill="#1D4ED8"/>
  <text x="159" y="28" fill="#FFFFFF" font-size="11.5" font-weight="700" text-anchor="middle" font-family="sans-serif">Gram-Positive Envelope (Purple)</text>

  <rect x="330" y="8" width="302" height="30" rx="8" fill="#B91C1C"/>
  <rect x="330" y="24" width="302" height="14" fill="#B91C1C"/>
  <text x="481" y="28" fill="#FFFFFF" font-size="11.5" font-weight="700" text-anchor="middle" font-family="sans-serif">Gram-Negative Envelope (Pink/Red)</text>

  <!-- GRAM-POSITIVE LAYERS -->
  <!-- Thick Peptidoglycan (multiple stacked layers) -->
  <rect x="26" y="82" width="210" height="78" rx="4" fill="#BFDBFE" stroke="#1E40AF" stroke-width="1.4"/>
  <!-- PG lattice lines -->
  <g stroke="#1E40AF" stroke-width="0.8" opacity="0.65">
    <line x1="26" y1="98" x2="236" y2="98"/>
    <line x1="26" y1="114" x2="236" y2="114"/>
    <line x1="26" y1="130" x2="236" y2="130"/>
    <line x1="26" y1="146" x2="236" y2="146"/>
    <line x1="56" y1="82" x2="56" y2="160"/>
    <line x1="86" y1="82" x2="86" y2="160"/>
    <line x1="116" y1="82" x2="116" y2="160"/>
    <line x1="146" y1="82" x2="146" y2="160"/>
    <line x1="176" y1="82" x2="176" y2="160"/>
    <line x1="206" y1="82" x2="206" y2="160"/>
  </g>
  <!-- Teichoic acid (spans PG) -->
  <line x1="68" y1="58" x2="68" y2="156" stroke="#7C3AED" stroke-width="3.2" stroke-linecap="round"/>
  <circle cx="68" cy="64" r="3" fill="#7C3AED"/>
  <circle cx="68" cy="76" r="3" fill="#7C3AED"/>
  <!-- Lipoteichoic acid (anchored in plasma membrane) -->
  <line x1="168" y1="58" x2="168" y2="196" stroke="#0F766E" stroke-width="3.2" stroke-linecap="round"/>
  <circle cx="168" cy="64" r="3" fill="#0F766E"/>
  <circle cx="168" cy="76" r="3" fill="#0F766E"/>

  <!-- Narrow periplasmic space -->
  <rect x="26" y="160" width="210" height="16" fill="#EFF6FF"/>
  <text x="131" y="171.5" fill="#475569" font-size="8.2" text-anchor="middle" font-family="sans-serif">Thin periplasmic zone</text>

  <!-- Plasma Membrane -->
  <rect x="26" y="176" width="210" height="24" rx="2" fill="#FEF3C7" stroke="#B45309" stroke-width="1.3"/>
  <line x1="26" y1="188" x2="236" y2="188" stroke="#D97706" stroke-width="0.9" stroke-dasharray="3,2"/>
  <text x="131" y="191" fill="#78350F" font-size="8.8" font-weight="700" text-anchor="middle" font-family="sans-serif">Plasma Membrane (Phospholipid Bilayer)</text>

  <!-- Cytoplasm -->
  <rect x="26" y="200" width="210" height="26" rx="2" fill="#E2E8F0" stroke="#94A3B8" stroke-width="0.8"/>
  <text x="131" y="217" fill="#334155" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Cytoplasm</text>

  <!-- Gram+ labels -->
  <text x="242" y="97" fill="#1E3A8A" font-size="8.4" font-weight="700" font-family="sans-serif">Thick PG</text>
  <text x="242" y="108" fill="#334155" font-size="7.8" font-family="sans-serif">20–80 nm</text>
  <text x="242" y="119" fill="#334155" font-size="7.8" font-family="sans-serif">(~90% wall)</text>
  <text x="242" y="135" fill="#334155" font-size="7.6" font-family="sans-serif">Gly₅ bridge</text>

  <text x="80" y="61" fill="#6D28D9" font-size="8" font-weight="700" font-family="sans-serif">Teichoic</text>
  <text x="80" y="71" fill="#6D28D9" font-size="8" font-weight="700" font-family="sans-serif">acid</text>
  <text x="180" y="61" fill="#0F766E" font-size="8" font-weight="700" font-family="sans-serif">Lipoteichoic</text>
  <text x="180" y="71" fill="#0F766E" font-size="8" font-weight="700" font-family="sans-serif">acid (LTA)</text>

  <!-- Gram+ key note box -->
  <rect x="20" y="234" width="278" height="28" rx="4" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="0.9"/>
  <text x="159" y="246" fill="#1E3A8A" font-size="8.2" font-weight="700" text-anchor="middle" font-family="sans-serif">Retains Crystal Violet–Iodine complex (purple)</text>
  <text x="159" y="257" fill="#334155" font-size="7.7" text-anchor="middle" font-family="sans-serif">Lysozyme → Protoplast · High penicillin sensitivity</text>

  <!-- GRAM-NEGATIVE LAYERS -->
  <!-- LPS hair-like O-antigens on top -->
  <g stroke="#DC2626" stroke-width="1.6">
    <path d="M364,74 q-3,-8 2,-14 q5,-4 0,-10" fill="none"/>
    <path d="M388,74 q-3,-8 2,-14 q5,-4 0,-10" fill="none"/>
    <path d="M460,74 q-3,-8 2,-14 q5,-4 0,-10" fill="none"/>
    <path d="M484,74 q-3,-8 2,-14 q5,-4 0,-10" fill="none"/>
    <path d="M518,74 q-3,-8 2,-14 q5,-4 0,-10" fill="none"/>
    <path d="M542,74 q-3,-8 2,-14 q5,-4 0,-10" fill="none"/>
  </g>
  <text x="412" y="55" fill="#B91C1C" font-size="8.2" font-weight="700" text-anchor="middle" font-family="sans-serif">LPS (O-antigen</text>
  <text x="412" y="65" fill="#B91C1C" font-size="7.8" text-anchor="middle" font-family="sans-serif">+ Core + Lipid A)</text>

  <!-- Outer Membrane -->
  <rect x="348" y="74" width="210" height="24" rx="2" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.3"/>
  <line x1="348" y1="86" x2="558" y2="86" stroke="#DC2626" stroke-width="0.9" stroke-dasharray="3,2"/>
  <text x="453" y="89" fill="#7F1D1D" font-size="8.4" font-weight="700" text-anchor="middle" font-family="sans-serif">Outer Membrane (Asymmetric Bilayer)</text>

  <!-- Porin channel -->
  <rect x="422" y="71" width="16" height="30" rx="3" fill="#0F766E" stroke="#115E59" stroke-width="1"/>
  <rect x="427" y="71" width="6" height="30" fill="#CCFBF1"/>

  <!-- Braun's lipoprotein connectors -->
  <line x1="382" y1="98" x2="382" y2="128" stroke="#64748B" stroke-width="2" stroke-dasharray="2,2"/>
  <line x1="528" y1="98" x2="528" y2="128" stroke="#64748B" stroke-width="2" stroke-dasharray="2,2"/>

  <!-- Periplasmic space -->
  <rect x="348" y="98" width="210" height="78" fill="#FFF7ED" stroke="#FDBA74" stroke-width="0.8"/>
  <text x="453" y="114" fill="#9A3412" font-size="8.2" font-weight="600" text-anchor="middle" font-family="sans-serif">Periplasmic Space (enzymes, transport proteins)</text>

  <!-- Thin Peptidoglycan layer -->
  <rect x="348" y="128" width="210" height="17" fill="#BFDBFE" stroke="#1E40AF" stroke-width="1.2"/>
  <g stroke="#1E40AF" stroke-width="0.7" opacity="0.7">
    <line x1="378" y1="128" x2="378" y2="145"/>
    <line x1="408" y1="128" x2="408" y2="145"/>
    <line x1="438" y1="128" x2="438" y2="145"/>
    <line x1="468" y1="128" x2="468" y2="145"/>
    <line x1="498" y1="128" x2="498" y2="145"/>
    <line x1="528" y1="128" x2="528" y2="145"/>
  </g>
  <text x="453" y="164" fill="#64748B" font-size="7.7" text-anchor="middle" font-family="sans-serif">Direct DAP–D-Ala crosslink (no Gly₅ bridge)</text>

  <!-- Plasma Membrane -->
  <rect x="348" y="176" width="210" height="24" rx="2" fill="#FEF3C7" stroke="#B45309" stroke-width="1.3"/>
  <line x1="348" y1="188" x2="558" y2="188" stroke="#D97706" stroke-width="0.9" stroke-dasharray="3,2"/>
  <text x="453" y="191" fill="#78350F" font-size="8.8" font-weight="700" text-anchor="middle" font-family="sans-serif">Plasma Membrane (Phospholipid Bilayer)</text>

  <!-- Cytoplasm -->
  <rect x="348" y="200" width="210" height="26" rx="2" fill="#E2E8F0" stroke="#94A3B8" stroke-width="0.8"/>
  <text x="453" y="217" fill="#334155" font-size="9" font-weight="600" text-anchor="middle" font-family="sans-serif">Cytoplasm</text>

  <!-- Gram- labels -->
  <text x="564" y="83" fill="#0F766E" font-size="8.1" font-weight="700" font-family="sans-serif">Porin</text>
  <text x="564" y="94" fill="#7F1D1D" font-size="7.6" font-family="sans-serif">Outer memb.</text>
  <text x="564" y="114" fill="#64748B" font-size="7.5" font-family="sans-serif">Braun's LPP</text>
  <text x="564" y="135" fill="#1E3A8A" font-size="8.3" font-weight="700" font-family="sans-serif">Thin PG</text>
  <text x="564" y="146" fill="#334155" font-size="7.7" font-family="sans-serif">2–7 nm (~10%)</text>
  <text x="564" y="162" fill="#9A3412" font-size="7.6" font-family="sans-serif">Periplasm</text>

  <!-- Gram- key note box -->
  <rect x="342" y="234" width="278" height="28" rx="4" fill="#FEE2E2" stroke="#B91C1C" stroke-width="0.9"/>
  <text x="481" y="246" fill="#7F1D1D" font-size="8.2" font-weight="700" text-anchor="middle" font-family="sans-serif">Decolorizes → Counterstains Safranin (pink/red)</text>
  <text x="481" y="257" fill="#334155" font-size="7.7" text-anchor="middle" font-family="sans-serif">Lysozyme + EDTA → Spheroplast · Lipid A = Endotoxin</text>
</svg>'''


def make_growth_curve() -> str:
    pc = PlotCanvas(theme='cobalt', width_in=4.7, height_in=2.45, xlabel='Time (h)', ylabel='log₁₀ (Viable Cells / mL)')
    ax = pc.ax
    t_lag = np.linspace(0, 2.0, 40)
    y_lag = np.full_like(t_lag, 2.0)

    t_acc = np.linspace(2.0, 2.8, 25)
    y_acc = 2.0 + 0.55 * (t_acc - 2.0) ** 2

    t_log = np.linspace(2.8, 7.2, 80)
    slope = 1.05
    y_log = y_acc[-1] + slope * (t_log - 2.8)

    t_dec = np.linspace(7.2, 8.2, 30)
    y_dec = y_log[-1] + slope * (t_dec - 7.2) - 0.525 * (t_dec - 7.2) ** 2

    t_stat = np.linspace(8.2, 11.4, 50)
    y_stat = np.full_like(t_stat, y_dec[-1])

    t_dth = np.linspace(11.4, 15.0, 60)
    y_dth = y_stat[-1] - 0.55 * (t_dth - 11.4)

    t = np.concatenate([t_lag, t_acc, t_log, t_dec, t_stat, t_dth])
    y = np.concatenate([y_lag, y_acc, y_log, y_dec, y_stat, y_dth])

    # Shaded phase bands
    ax.axvspan(0, 2.4, color='#DBEAFE', alpha=0.45)
    ax.axvspan(2.4, 7.7, color='#DCFCE7', alpha=0.45)
    ax.axvspan(7.7, 11.4, color='#FEF3C7', alpha=0.45)
    ax.axvspan(11.4, 15.0, color='#FEE2E2', alpha=0.45)

    ax.plot(t, y, color='#1D4ED8', lw=2.3, zorder=4)

    # Phase headers
    ax.text(1.2, 8.55, 'Lag', fontsize=7.6, fontweight='bold', color='#1E3A8A', ha='center')
    ax.text(5.05, 8.55, 'Log / Exponential', fontsize=7.6, fontweight='bold', color='#166534', ha='center')
    ax.text(9.55, 8.55, 'Stationary', fontsize=7.6, fontweight='bold', color='#92400E', ha='center')
    ax.text(13.2, 8.55, 'Death', fontsize=7.6, fontweight='bold', color='#991B1B', ha='center')

    # Slope triangle in log phase
    x1, x2 = 4.2, 6.2
    y1 = y_acc[-1] + slope * (x1 - 2.8)
    y2 = y_acc[-1] + slope * (x2 - 2.8)
    ax.plot([x1, x2, x2], [y1, y1, y2], color='#0F766E', lw=1.2, ls='--')
    ax.text(x2 + 0.15, (y1 + y2) / 2, 'slope = μ / 2.303\ng = ln2 / μ', fontsize=6.5, color='#0F766E', va='center', fontweight='bold')

    # Key annotations
    ax.text(1.2, 2.65, 'Enzyme\nadaptation', fontsize=6.3, color='#1E3A8A', ha='center')
    ax.text(9.55, 6.45, 'μ = death rate\n(secondary metab.)', fontsize=6.2, color='#92400E', ha='center')
    ax.text(13.2, 3.85, 'Logarithmic\ndecline', fontsize=6.2, color='#991B1B', ha='center')

    ax.set_xlim(0, 15.0)
    ax.set_ylim(1.2, 9.2)
    ax.set_xticks([0, 3, 6, 9, 12, 15])
    ax.set_yticks([2, 4, 6, 8])
    return pc.to_svg(aria_label='Batch bacterial growth curve showing Lag, Log, Stationary, and Death phases')


def make_monod_plot() -> str:
    pc = PlotCanvas(theme='cobalt', width_in=4.0, height_in=2.45, xlabel='Limiting Substrate S (mg/L)', ylabel='Growth Rate μ (h⁻¹)')
    ax = pc.ax
    mu_max = 1.0
    Ks = 2.0
    S = np.linspace(0, 16, 250)
    mu = mu_max * S / (Ks + S)
    ax.plot(S, mu, color='#1D4ED8', lw=2.2)
    ax.axhline(mu_max, color='#B91C1C', ls='--', lw=1.0)
    ax.text(15.6, mu_max + 0.04, r'$\mu_{\max}$', fontsize=7.8, color='#B91C1C', ha='right', fontweight='bold')

    # Half-saturation Ks
    ax.plot([0, Ks, Ks], [0.5, 0.5, 0], color='#0F766E', ls='--', lw=1.1)
    ax.scatter([Ks], [0.5], color='#0F766E', s=28, zorder=5)
    ax.text(Ks + 0.4, 0.42, r'$(K_s, \mu_{\max}/2)$', fontsize=7.0, color='#0F766E', fontweight='bold')

    # Regimes (placed cleanly away from curve)
    ax.text(4.8, 0.14, '1st order ' + r'($S \ll K_s$)', fontsize=6.6, color='#475569', ha='left')
    ax.text(11.5, 0.68, '0th order\n' + r'($S \gg K_s$)', fontsize=6.6, color='#475569', ha='center')

    ax.set_xlim(0, 16)
    ax.set_ylim(0, 1.22)
    ax.set_xticks([0, 2, 6, 10, 14])
    ax.set_yticks([0, 0.5, 1.0])
    return pc.to_svg(aria_label='Monod saturation kinetics showing mu max and Ks')


def make_chemostat_plot() -> str:
    pc = PlotCanvas(theme='cobalt', width_in=4.7, height_in=2.45, xlabel='Dilution Rate D = F/V (h⁻¹)', ylabel='Normalized Concentration')
    ax = pc.ax
    mu_max = 1.0
    Ks = 0.25
    S0 = 5.0
    Y = 0.5
    Dc = mu_max * S0 / (Ks + S0)
    Dm = mu_max * (1.0 - np.sqrt(Ks / (Ks + S0)))

    D = np.linspace(0.01, Dc - 0.002, 300)
    S = Ks * D / (mu_max - D)
    X = Y * (S0 - S)
    DX = D * X

    # Extend past Dc (washout region)
    D_post = np.linspace(Dc, 1.15, 50)
    S_post = np.full_like(D_post, S0)
    X_post = np.zeros_like(D_post)
    DX_post = np.zeros_like(D_post)

    # Normalize to [0, 1] for crisp overlay
    X_norm = X / (Y * S0)
    S_norm = S / S0
    DX_norm = DX / np.max(DX) * 0.82

    ax.axvspan(Dc, 1.15, color='#FEE2E2', alpha=0.55)
    ax.plot(np.concatenate([D, D_post]), np.concatenate([X_norm, X_post]), color='#1D4ED8', lw=2.2, label='Biomass X')
    ax.plot(np.concatenate([D, D_post]), np.concatenate([S_norm, S_post]), color='#D97706', lw=2.0, label='Substrate S')
    ax.plot(np.concatenate([D, D_post]), np.concatenate([DX_norm, DX_post]), color='#0F766E', lw=1.9, ls='-.', label='Output DX')

    ax.axvline(Dc, color='#B91C1C', ls='--', lw=1.1)
    ax.axvline(Dm, color='#0F766E', ls=':', lw=1.1)
    ax.text(Dm - 0.02, 0.90, r'$D_m$' + '\n(max DX)', fontsize=6.8, color='#0F766E', ha='right', fontweight='bold')
    ax.text(Dc + 0.02, 0.45, 'Washout\n' + r'$D \geq D_c$', fontsize=6.8, color='#B91C1C', fontweight='bold')

    ax.legend(loc='center left', fontsize=6.7, frameon=True, facecolor='#FFFFFF', edgecolor='#CBD5E1')
    ax.set_xlim(0, 1.15)
    ax.set_ylim(-0.04, 1.12)
    ax.set_xticks([0, 0.25, 0.5, 0.75, 1.0])
    ax.set_yticks([0, 0.5, 1.0])
    return pc.to_svg(aria_label='Chemostat steady-state curves of Biomass X, Substrate S, and Productivity DX vs Dilution rate D')


def make_decimal_reduction() -> str:
    pc = PlotCanvas(theme='cobalt', width_in=4.6, height_in=2.4, xlabel='Exposure Time t (min)', ylabel='log₁₀ (Survivors N)')
    ax = pc.ax
    t = np.linspace(0, 12, 120)
    N0 = 6.0
    D1 = 2.5  # T1 = 60 C
    D2 = 1.0  # T2 = 70 C
    y1 = N0 - t / D1
    y2 = N0 - t / D2

    ax.plot(t, y1, color='#1D4ED8', lw=2.2, label='T₁ = 60 °C (D = 2.5 min)')
    ax.plot(t, y2, color='#B91C1C', lw=2.2, label='T₂ = 70 °C (D = 1.0 min)')

    # 1-log bracket for D1
    ax.plot([2.5, 5.0, 5.0], [5.0, 5.0, 4.0], color='#1E40AF', ls='--', lw=1.1)
    ax.text(3.75, 5.18, 'D₁ = 2.5 min (90% kill)', fontsize=6.6, color='#1E40AF', ha='center', fontweight='bold')

    # 1-log line for D2
    ax.plot([0, 1.0, 1.0], [5.0, 5.0, 4.0], color='#B91C1C', ls=':', lw=1.1)
    ax.text(1.15, 3.65, 'D₂ = 1.0 min', fontsize=6.5, color='#B91C1C', fontweight='bold')

    # Z-value callout
    ax.text(8.1, 4.25, 'Z = ΔT for 10× change in D\nZ = (T₂−T₁) / log₁₀(D₁/D₂)',
            fontsize=6.5, color='#0F766E', fontweight='bold',
            bbox=dict(boxstyle='round,pad=0.35', facecolor='#F0FDFA', edgecolor='#0F766E', lw=0.9))

    ax.axhline(0, color='#64748B', ls='-', lw=0.8)
    ax.legend(loc='lower left', fontsize=6.7, frameon=True, facecolor='#FFFFFF', edgecolor='#CBD5E1')
    ax.set_xlim(0, 12.2)
    ax.set_ylim(-0.3, 6.5)
    ax.set_xticks([0, 2, 4, 6, 8, 10, 12])
    ax.set_yticks([0, 1, 2, 3, 4, 5, 6])
    return pc.to_svg(aria_label='Decimal reduction survivor curves showing D-value and Z-value')


def make_horizontal_gene_transfer() -> str:
    return '''<svg viewBox="0 0 640 248" role="img" aria-label="Four mechanisms of bacterial Horizontal Gene Transfer">
  <!-- 4 panels -->
  <!-- 1. Transformation -->
  <rect x="8" y="8" width="150" height="232" rx="7" fill="#F8FAFC" stroke="#1D4ED8" stroke-width="1.2"/>
  <rect x="8" y="8" width="150" height="26" rx="7" fill="#1D4ED8"/>
  <rect x="8" y="22" width="150" height="12" fill="#1D4ED8"/>
  <text x="83" y="25" fill="#FFFFFF" font-size="10" font-weight="700" text-anchor="middle" font-family="sans-serif">1. Transformation</text>
  <!-- Naked DNA -->
  <path d="M26,64 q10,-8 20,0 t20,0" fill="none" stroke="#DC2626" stroke-width="2.4"/>
  <text x="83" y="54" fill="#B91C1C" font-size="7.8" font-weight="700" text-anchor="middle" font-family="sans-serif">Naked dsDNA</text>
  <!-- Recipient cell -->
  <ellipse cx="83" cy="128" rx="52" ry="30" fill="#DBEAFE" stroke="#1E40AF" stroke-width="1.4"/>
  <circle cx="72" cy="128" r="16" fill="none" stroke="#1E3A8A" stroke-width="2"/>
  <path d="M84,116 A16,16 0 0,1 86,138" fill="none" stroke="#DC2626" stroke-width="2.6"/>
  <!-- Uptake arrow -->
  <line x1="62" y1="74" x2="72" y2="96" stroke="#1E3A8A" stroke-width="1.4" stroke-dasharray="3,2"/>
  <polygon points="73,99 67,92 75,90" fill="#1E3A8A"/>
  <text x="83" y="178" fill="#1E3A8A" font-size="8" font-weight="700" text-anchor="middle" font-family="sans-serif">Competent Cell</text>
  <text x="83" y="191" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Uptake of free DNA</text>
  <text x="83" y="203" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">DNase-sensitive</text>
  <text x="83" y="216" fill="#0F766E" font-size="7.3" font-weight="700" text-anchor="middle" font-family="sans-serif">Griffith (1928) · S. pneumo</text>
  <text x="83" y="228" fill="#64748B" font-size="7.1" text-anchor="middle" font-family="sans-serif">RecA integration</text>

  <!-- 2. Conjugation -->
  <rect x="166" y="8" width="150" height="232" rx="7" fill="#F8FAFC" stroke="#0F766E" stroke-width="1.2"/>
  <rect x="166" y="8" width="150" height="26" rx="7" fill="#0F766E"/>
  <rect x="166" y="22" width="150" height="12" fill="#0F766E"/>
  <text x="241" y="25" fill="#FFFFFF" font-size="10" font-weight="700" text-anchor="middle" font-family="sans-serif">2. Conjugation</text>
  <!-- Donor F+/Hfr -->
  <ellipse cx="204" cy="112" rx="28" ry="22" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.4"/>
  <circle cx="198" cy="112" r="10" fill="none" stroke="#0F766E" stroke-width="1.8"/>
  <circle cx="216" cy="110" r="5" fill="none" stroke="#DC2626" stroke-width="1.8"/>
  <text x="204" y="82" fill="#0F766E" font-size="7.8" font-weight="700" text-anchor="middle" font-family="sans-serif">F⁺ / Hfr</text>
  <!-- Sex pilus bridge -->
  <rect x="231" y="108" width="20" height="8" fill="#99F6E4" stroke="#0F766E" stroke-width="1"/>
  <line x1="226" y1="112" x2="256" y2="112" stroke="#DC2626" stroke-width="1.8"/>
  <text x="241" y="132" fill="#475569" font-size="7.1" text-anchor="middle" font-family="sans-serif">sex pilus</text>
  <!-- Recipient F- -->
  <ellipse cx="279" cy="112" rx="28" ry="22" fill="#E2E8F0" stroke="#475569" stroke-width="1.4"/>
  <circle cx="279" cy="112" r="11" fill="none" stroke="#334155" stroke-width="1.8"/>
  <text x="279" y="82" fill="#334155" font-size="7.8" font-weight="700" text-anchor="middle" font-family="sans-serif">F⁻</text>
  <text x="241" y="160" fill="#0F766E" font-size="7.8" font-weight="700" text-anchor="middle" font-family="sans-serif">Cell-to-Cell Contact</text>
  <text x="241" y="176" fill="#334155" font-size="7.3" text-anchor="middle" font-family="sans-serif">F⁺×F⁻ → both become F⁺</text>
  <text x="241" y="189" fill="#334155" font-size="7.3" text-anchor="middle" font-family="sans-serif">Hfr×F⁻ → linear DNA,</text>
  <text x="241" y="201" fill="#334155" font-size="7.3" text-anchor="middle" font-family="sans-serif">recipient stays F⁻</text>
  <text x="241" y="216" fill="#B91C1C" font-size="7.3" font-weight="700" text-anchor="middle" font-family="sans-serif">Needs ≥2 crossovers</text>
  <text x="241" y="228" fill="#64748B" font-size="7.1" text-anchor="middle" font-family="sans-serif">DNase-resistant</text>

  <!-- 3. Generalized Transduction -->
  <rect x="324" y="8" width="150" height="232" rx="7" fill="#F8FAFC" stroke="#7C3AED" stroke-width="1.2"/>
  <rect x="324" y="8" width="150" height="26" rx="7" fill="#7C3AED"/>
  <rect x="324" y="22" width="150" height="12" fill="#7C3AED"/>
  <text x="399" y="25" fill="#FFFFFF" font-size="9.5" font-weight="700" text-anchor="middle" font-family="sans-serif">3. Generalized Trans.</text>
  <!-- Phage capsid carrying random host DNA -->
  <polygon points="399,48 416,58 416,74 399,84 382,74 382,58" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.5"/>
  <path d="M391,66 q4,-6 8,0 t8,0" fill="none" stroke="#1D4ED8" stroke-width="2.2"/>
  <line x1="399" y1="84" x2="399" y2="100" stroke="#6D28D9" stroke-width="1.8"/>
  <line x1="399" y1="100" x2="389" y2="107" stroke="#6D28D9" stroke-width="1.4"/>
  <line x1="399" y1="100" x2="409" y2="107" stroke="#6D28D9" stroke-width="1.4"/>
  <!-- Recipient cell -->
  <ellipse cx="399" cy="136" rx="48" ry="26" fill="#F3E8FF" stroke="#6D28D9" stroke-width="1.4"/>
  <circle cx="399" cy="136" r="14" fill="none" stroke="#334155" stroke-width="1.8"/>
  <path d="M388,128 A14,14 0 0,1 402,122" fill="none" stroke="#1D4ED8" stroke-width="2.6"/>
  <text x="399" y="178" fill="#6D28D9" font-size="8" font-weight="700" text-anchor="middle" font-family="sans-serif">Any Host Gene</text>
  <text x="399" y="191" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Lytic phage packaging error</text>
  <text x="399" y="203" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">(headful mechanism)</text>
  <text x="399" y="216" fill="#6D28D9" font-size="7.3" font-weight="700" text-anchor="middle" font-family="sans-serif">e.g. Phage P1 / P22</text>
  <text x="399" y="228" fill="#64748B" font-size="7.1" text-anchor="middle" font-family="sans-serif">DNase-resistant</text>

  <!-- 4. Specialized Transduction -->
  <rect x="482" y="8" width="150" height="232" rx="7" fill="#F8FAFC" stroke="#B45309" stroke-width="1.2"/>
  <rect x="482" y="8" width="150" height="26" rx="7" fill="#B45309"/>
  <rect x="482" y="22" width="150" height="12" fill="#B45309"/>
  <text x="557" y="25" fill="#FFFFFF" font-size="9.5" font-weight="700" text-anchor="middle" font-family="sans-serif">4. Specialized Trans.</text>
  <!-- Phage capsid carrying phage + adjacent host DNA -->
  <polygon points="557,48 574,58 574,74 557,84 540,74 540,58" fill="#FEF3C7" stroke="#B45309" stroke-width="1.5"/>
  <path d="M548,66 q4,-5 8,0" fill="none" stroke="#B45309" stroke-width="2.2"/>
  <path d="M556,66 q4,5 8,0" fill="none" stroke="#DC2626" stroke-width="2.2"/>
  <line x1="557" y1="84" x2="557" y2="100" stroke="#B45309" stroke-width="1.8"/>
  <line x1="557" y1="100" x2="547" y2="107" stroke="#B45309" stroke-width="1.4"/>
  <line x1="557" y1="100" x2="567" y2="107" stroke="#B45309" stroke-width="1.4"/>
  <!-- Recipient cell -->
  <ellipse cx="557" cy="136" rx="48" ry="26" fill="#FFFBEB" stroke="#B45309" stroke-width="1.4"/>
  <circle cx="557" cy="136" r="14" fill="none" stroke="#334155" stroke-width="1.8"/>
  <path d="M546,128 A14,14 0 0,1 562,123" fill="none" stroke="#DC2626" stroke-width="2.5"/>
  <text x="557" y="178" fill="#92400E" font-size="8" font-weight="700" text-anchor="middle" font-family="sans-serif">Adjacent att Genes</text>
  <text x="557" y="191" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Imprecise prophage excision</text>
  <text x="557" y="203" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">from host chromosome</text>
  <text x="557" y="216" fill="#B45309" font-size="7.3" font-weight="700" text-anchor="middle" font-family="sans-serif">e.g. λ phage (gal / bio)</text>
  <text x="557" y="228" fill="#64748B" font-size="7.1" text-anchor="middle" font-family="sans-serif">Temperate phages only</text>
</svg>'''


def make_virus_cycles() -> str:
    f = FlowSpec(theme='cobalt', rankdir='LR')
    f.node('A', 'λ Phage\nAttachment\n& Injection', highlight=True)
    f.node('D', 'Decision Switch\ncI (Lysogeny)\nvs Cro (Lysis)')
    f.node('L', 'Lytic Cycle\nCro represses cI\nBurst & Cell Lysis')
    f.node('Y', 'Lysogenic Cycle\ncI maintains prophage\nattB integration')
    f.node('I', 'Induction\nUV / RecA cleaves cI\n→ Enter Lytic')
    f.edge('A', 'D', 'circularize')
    f.edge('D', 'L', 'Cro wins')
    f.edge('D', 'Y', 'cI wins')
    f.edge('Y', 'I', 'stress')
    f.edge('I', 'L', 'excision')
    return f.to_svg(aria_label='Bacteriophage lambda lytic vs lysogenic life cycle controlled by cI and Cro')


def make_antibiotic_targets() -> str:
    return '''<svg viewBox="0 0 640 264" role="img" aria-label="Bacterial cell diagram showing major antibiotic target sites">
  <rect x="8" y="8" width="624" height="248" rx="8" fill="#F8FAFC" stroke="#1D4ED8" stroke-width="1.2"/>
  <text x="320" y="28" fill="#1E3A8A" font-size="11.5" font-weight="700" text-anchor="middle" font-family="sans-serif">Major Antibiotic Mechanisms &amp; Cellular Target Sites</text>

  <!-- Central bacterial cell (capsule / wall / membrane / cytoplasm) -->
  <!-- Outer cell wall -->
  <rect x="195" y="72" width="250" height="122" rx="61" fill="#BFDBFE" stroke="#1E40AF" stroke-width="3.2"/>
  <!-- Inner plasma membrane -->
  <rect x="206" y="83" width="228" height="100" rx="50" fill="#EFF6FF" stroke="#D97706" stroke-width="2.4"/>

  <!-- Chromosome / DNA -->
  <ellipse cx="272" cy="128" rx="34" ry="20" fill="none" stroke="#6D28D9" stroke-width="2.4" stroke-dasharray="6,3"/>
  <text x="272" y="131" fill="#5B21B6" font-size="8.2" font-weight="700" text-anchor="middle" font-family="sans-serif">DNA / RNA</text>

  <!-- Ribosome (30S + 50S) -->
  <ellipse cx="364" cy="144" rx="22" ry="12" fill="#0F766E" stroke="#115E59" stroke-width="1.2"/>
  <text x="364" y="147" fill="#FFFFFF" font-size="7.6" font-weight="700" text-anchor="middle" font-family="sans-serif">50S</text>
  <ellipse cx="364" cy="126" rx="17" ry="9" fill="#14B8A6" stroke="#0F766E" stroke-width="1.2"/>
  <text x="364" y="129" fill="#FFFFFF" font-size="7.4" font-weight="700" text-anchor="middle" font-family="sans-serif">30S</text>

  <!-- Folate pathway badge inside cytoplasm -->
  <rect x="294" y="156" width="44" height="18" rx="4" fill="#FEF3C7" stroke="#B45309" stroke-width="1"/>
  <text x="316" y="168" fill="#92400E" font-size="7.3" font-weight="700" text-anchor="middle" font-family="sans-serif">Folate</text>

  <!-- LEFT CALLOUTS -->
  <!-- 1. Cell Wall -->
  <rect x="20" y="48" width="144" height="52" rx="5" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.1"/>
  <text x="92" y="62" fill="#1E3A8A" font-size="8.6" font-weight="700" text-anchor="middle" font-family="sans-serif">Cell Wall (PG Synthesis)</text>
  <text x="92" y="75" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">β-Lactams (PBPs) · Penicillins</text>
  <text x="92" y="86" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Vancomycin (D-Ala-D-Ala)</text>
  <text x="92" y="96" fill="#475569" font-size="7.0" text-anchor="middle" font-family="sans-serif">Bacitracin · Cycloserine</text>
  <line x1="164" y1="76" x2="210" y2="82" stroke="#1D4ED8" stroke-width="1.3"/>
  <circle cx="210" cy="82" r="3" fill="#1D4ED8"/>

  <!-- 2. DNA / RNA -->
  <rect x="20" y="112" width="144" height="52" rx="5" fill="#EDE9FE" stroke="#6D28D9" stroke-width="1.1"/>
  <text x="92" y="126" fill="#5B21B6" font-size="8.6" font-weight="700" text-anchor="middle" font-family="sans-serif">Nucleic Acid Synthesis</text>
  <text x="92" y="139" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Fluoroquinolones (DNA gyrase)</text>
  <text x="92" y="150" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Rifampicin (RNA pol β-sub)</text>
  <text x="92" y="160" fill="#475569" font-size="7.0" text-anchor="middle" font-family="sans-serif">Novobiocin · Metronidazole</text>
  <line x1="164" y1="136" x2="240" y2="128" stroke="#6D28D9" stroke-width="1.3"/>
  <circle cx="240" cy="128" r="3" fill="#6D28D9"/>

  <!-- 3. Plasma Membrane -->
  <rect x="20" y="178" width="144" height="44" rx="5" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.1"/>
  <text x="92" y="192" fill="#991B1B" font-size="8.6" font-weight="700" text-anchor="middle" font-family="sans-serif">Plasma Membrane</text>
  <text x="92" y="205" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Polymyxins (Gram− LPS)</text>
  <text x="92" y="216" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Daptomycin (Gram+ depol.)</text>
  <line x1="164" y1="196" x2="225" y2="173" stroke="#B91C1C" stroke-width="1.3"/>
  <circle cx="225" cy="173" r="3" fill="#B91C1C"/>

  <!-- RIGHT CALLOUTS -->
  <!-- 4. 30S Ribosome -->
  <rect x="476" y="48" width="144" height="52" rx="5" fill="#CCFBF1" stroke="#0F766E" stroke-width="1.1"/>
  <text x="548" y="62" fill="#115E59" font-size="8.6" font-weight="700" text-anchor="middle" font-family="sans-serif">Protein Synthesis (30S)</text>
  <text x="548" y="75" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Aminoglycosides (cidal!)</text>
  <text x="548" y="86" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Streptomycin, Kanamycin</text>
  <text x="548" y="96" fill="#475569" font-size="7.0" text-anchor="middle" font-family="sans-serif">Tetracyclines (static, A-site)</text>
  <line x1="476" y1="78" x2="380" y2="125" stroke="#0F766E" stroke-width="1.3"/>
  <circle cx="380" cy="125" r="3" fill="#0F766E"/>

  <!-- 5. 50S Ribosome -->
  <rect x="476" y="112" width="144" height="52" rx="5" fill="#DCFCE7" stroke="#15803D" stroke-width="1.1"/>
  <text x="548" y="126" fill="#166534" font-size="8.6" font-weight="700" text-anchor="middle" font-family="sans-serif">Protein Synthesis (50S)</text>
  <text x="548" y="139" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Macrolides (Erythromycin)</text>
  <text x="548" y="150" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Chloramphenicol (PTase)</text>
  <text x="548" y="160" fill="#475569" font-size="7.0" text-anchor="middle" font-family="sans-serif">Clindamycin · Linezolid</text>
  <line x1="476" y1="140" x2="386" y2="145" stroke="#15803D" stroke-width="1.3"/>
  <circle cx="386" cy="145" r="3" fill="#15803D"/>

  <!-- 6. Metabolic / Folate -->
  <rect x="476" y="178" width="144" height="44" rx="5" fill="#FEF3C7" stroke="#B45309" stroke-width="1.1"/>
  <text x="548" y="192" fill="#92400E" font-size="8.6" font-weight="700" text-anchor="middle" font-family="sans-serif">Folate Antimetabolites</text>
  <text x="548" y="205" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Sulfonamides (DHPS / PABA)</text>
  <text x="548" y="216" fill="#334155" font-size="7.4" text-anchor="middle" font-family="sans-serif">Trimethoprim (DHFR)</text>
  <line x1="476" y1="196" x2="338" y2="167" stroke="#B45309" stroke-width="1.3"/>
  <circle cx="338" cy="167" r="3" fill="#B45309"/>

  <!-- Footer legend -->
  <text x="320" y="242" fill="#475569" font-size="7.8" text-anchor="middle" font-family="sans-serif"><tspan font-weight="700" fill="#B91C1C">Bactericidal:</tspan> β-lactams, vancomycin, aminoglycosides, fluoroquinolones, rifampicin, polymyxins   |   <tspan font-weight="700" fill="#1D4ED8">Bacteriostatic:</tspan> tetracyclines, macrolides, chloramphenicol, sulfonamides</text>
</svg>'''


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-microbiology.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)

    concept_map = make_concept_map()
    gram_wall = make_gram_cell_wall()
    growth_curve = make_growth_curve()
    monod_plot = make_monod_plot()
    chemostat_plot = make_chemostat_plot()
    decimal_reduction = make_decimal_reduction()
    hgt = make_horizontal_gene_transfer()
    virus_cycles = make_virus_cycles()
    antibiotics = make_antibiotic_targets()

    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_micro_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const gramCellWall = fig({js_str(gram_wall)}, String.raw`Gram-positive (thick PG + teichoic acids, purple) vs Gram-negative (LPS outer membrane + periplasm + thin PG, pink)`)\n")
        f.write(f"export const growthCurve = fig({js_str(growth_curve)}, String.raw`Batch growth curve ($\\log_{{10}} N$ vs $t$): Lag, Log ($\\mu=\\ln 2/g$), Stationary (secondary metabolites), and Death phases`)\n")
        f.write(f"export const monodPlot = fig({js_str(monod_plot)}, String.raw`Monod saturation kinetics: $\\mu=\\mu_{{\\max}}S/(K_s+S)$; $K_s$ is substrate concentration at $\\mu_{{\\max}}/2$`)\n")
        f.write(f"export const chemostatPlot = fig({js_str(chemostat_plot)}, String.raw`Chemostat steady state vs dilution rate $D=F/V$: peak output at $D_m$, total washout at $D\\ge D_c$`)\n")
        f.write(f"export const decimalReduction = fig({js_str(decimal_reduction)}, String.raw`Thermal survivor curves ($\\log_{{10}} N$ vs $t$): $D$-value is time for 1-log (90%) kill; $Z$-value is $\\Delta T$ for 10$\\times$ change in $D$`)\n")
        f.write(f"export const horizontalGeneTransfer = fig({js_str(hgt)}, String.raw`Four mechanisms of bacterial HGT: transformation (DNase-sensitive), conjugation (sex pilus), generalized &amp; specialized transduction`)\n")
        f.write(f"export const virusCycles = fig({js_str(virus_cycles)}, String.raw`Bacteriophage $\\lambda$ genetic switch: cI repressor maintains lysogeny (prophage), Cro protein drives lysis`)\n")
        f.write(f"export const antibioticTargets = fig({js_str(antibiotics)}, String.raw`Cellular targets of major antibacterial classes: cell wall, plasma membrane, 30S/50S ribosomes, nucleic acids, and folate pathway`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
