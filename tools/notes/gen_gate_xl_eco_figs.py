#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Botany/Zoology Ch 04:
Ecology & Environment (theme: 'pine').
Outputs: tools/notes/sheets/gate_xl/figs/bio-ecology.mjs
"""
import json
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


PINE_DARK = '#154031'
PINE = '#1F5A45'
PINE_MID = '#2D7A5E'
PINE_LIGHT = '#529B7E'
PINE_BG = '#EFF6F3'
PINE_TINT = '#D6EAE2'
AMBER = '#B5651D'
RUST = '#A4452C'
SLATE = '#3B6E8C'


def make_concept_map() -> str:
    f = FlowSpec(theme='pine', rankdir='LR')
    f.node('E', 'Ecosystems\nGPP · NPP · NCP\n10% Energy Flow', highlight=True)
    f.node('B', 'Biogeochemical\nC · N · P · S Cycles\nAnammox')
    f.node('P', 'Population\nExp vs Logistic\nLife Tables · r/K', highlight=True)
    f.node('C', 'Community\nNiche · LV Model\nSuccession')
    f.node('G', 'Biomes & Islands\nMacArthur–Wilson\nS* Equilibrium')
    f.node('D', 'Conservation &\nClimate\nIUCN · H′ · BOD', highlight=True)
    f.edge('E', 'B', 'matter cycles')
    f.edge('B', 'P', 'resources')
    f.edge('P', 'C', 'interactions')
    f.edge('C', 'G', 'spatial scale')
    f.edge('G', 'D', 'human impact')
    return f.to_svg(aria_label='Ecology & Environment chapter concept map')


def make_energy_pyramids() -> str:
    return '''<svg viewBox="0 0 680 218" role="img" aria-label="Ecological pyramids: 10% Lindeman energy pyramid, upright vs inverted biomass, and inverted parasitic number pyramid">
  <rect x="4" y="4" width="672" height="210" rx="8" fill="#EFF6F3" stroke="#1F5A45" stroke-width="1.2"/>

  <!-- Panel A: Energy Pyramid (Lindeman 10%) -->
  <text x="126" y="24" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#154031" text-anchor="middle">A. Energy Pyramid (Always Upright)</text>
  <polygon points="36,162 216,162 198,132 54,132" fill="#1F5A45" fill-opacity="0.88" stroke="#154031" stroke-width="1"/>
  <text x="126" y="151" font-family="sans-serif" font-size="9" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Producers: 10,000 kJ</text>
  <polygon points="56,129 196,129 178,99 74,99" fill="#2D7A5E" fill-opacity="0.88" stroke="#154031" stroke-width="1"/>
  <text x="126" y="118" font-family="sans-serif" font-size="8.6" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Herbivores (T2): 1,000 kJ</text>
  <polygon points="72,96 180,96 162,66 90,66" fill="#529B7E" fill-opacity="0.92" stroke="#154031" stroke-width="1"/>
  <text x="126" y="85" font-family="sans-serif" font-size="8.0" font-weight="bold" fill="#FFFFFF" text-anchor="middle">1° Carn: 100 kJ</text>
  <polygon points="96,63 156,63 140,36 112,36" fill="#B5651D" fill-opacity="0.9" stroke="#154031" stroke-width="1"/>
  <text x="126" y="54" font-family="sans-serif" font-size="7.6" font-weight="bold" fill="#FFFFFF" text-anchor="middle">10 kJ</text>

  <text x="206" y="116" font-family="sans-serif" font-size="7.0" fill="#A4452C" font-weight="bold">90% heat</text>
  <line x1="186" y1="114" x2="203" y2="114" stroke="#A4452C" stroke-width="1"/>
  <text x="192" y="83" font-family="sans-serif" font-size="7.0" fill="#A4452C" font-weight="bold">90% heat</text>
  <line x1="173" y1="81" x2="189" y2="81" stroke="#A4452C" stroke-width="1"/>

  <rect x="20" y="172" width="212" height="32" rx="4" fill="#FFFFFF" stroke="#1F5A45" stroke-width="0.9"/>
  <text x="126" y="185" font-family="sans-serif" font-size="8.2" font-weight="bold" fill="#154031" text-anchor="middle">GPP − Rₐ = NPP (available to consumers)</text>
  <text x="126" y="198" font-family="sans-serif" font-size="7.8" fill="#2D7A5E" text-anchor="middle">NCP (NEP) = GPP − (Rₐ + Rₕ)  |  10% Lindeman rule</text>

  <!-- Divider 1 -->
  <line x1="252" y1="18" x2="252" y2="202" stroke="#C0D8CE" stroke-width="1" stroke-dasharray="3,3"/>

  <!-- Panel B: Biomass Pyramid (Upright vs Inverted) -->
  <text x="372" y="24" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#154031" text-anchor="middle">B. Biomass Pyramid (Forest vs Pond)</text>

  <!-- Upright forest -->
  <text x="314" y="42" font-family="sans-serif" font-size="8.2" font-weight="bold" fill="#2D7A5E" text-anchor="middle">Terrestrial (Upright)</text>
  <rect x="272" y="128" width="84" height="24" rx="2" fill="#1F5A45" stroke="#154031" stroke-width="0.9"/>
  <text x="314" y="143" font-family="sans-serif" font-size="7.6" fill="#FFFFFF" text-anchor="middle">Trees (809 g/m²)</text>
  <rect x="288" y="100" width="52" height="24" rx="2" fill="#2D7A5E" stroke="#154031" stroke-width="0.9"/>
  <text x="314" y="115" font-family="sans-serif" font-size="7.4" fill="#FFFFFF" text-anchor="middle">Herb. (37)</text>
  <rect x="299" y="72" width="30" height="24" rx="2" fill="#529B7E" stroke="#154031" stroke-width="0.9"/>
  <text x="314" y="87" font-family="sans-serif" font-size="7.2" fill="#FFFFFF" text-anchor="middle">Carn.</text>

  <!-- Inverted aquatic -->
  <text x="430" y="42" font-family="sans-serif" font-size="8.2" font-weight="bold" fill="#3B6E8C" text-anchor="middle">Marine/Pond (Inverted)</text>
  <rect x="408" y="128" width="44" height="24" rx="2" fill="#3B6E8C" stroke="#154031" stroke-width="0.9"/>
  <text x="430" y="143" font-family="sans-serif" font-size="7.4" fill="#FFFFFF" text-anchor="middle">Phyto (4)</text>
  <rect x="390" y="100" width="80" height="24" rx="2" fill="#2D7A5E" stroke="#154031" stroke-width="0.9"/>
  <text x="430" y="115" font-family="sans-serif" font-size="7.5" fill="#FFFFFF" text-anchor="middle">Zooplankton (21)</text>
  <rect x="402" y="72" width="56" height="24" rx="2" fill="#529B7E" stroke="#154031" stroke-width="0.9"/>
  <text x="430" y="87" font-family="sans-serif" font-size="7.4" fill="#FFFFFF" text-anchor="middle">Small fish</text>

  <rect x="270" y="172" width="206" height="32" rx="4" fill="#FFFFFF" stroke="#3B6E8C" stroke-width="0.9"/>
  <text x="373" y="185" font-family="sans-serif" font-size="7.8" font-weight="bold" fill="#154031" text-anchor="middle">Phytoplankton reproduce rapidly</text>
  <text x="373" y="198" font-family="sans-serif" font-size="7.5" fill="#3B6E8C" text-anchor="middle">Low standing crop, high turnover rate (g/m²)</text>

  <!-- Divider 2 -->
  <line x1="494" y1="18" x2="494" y2="202" stroke="#C0D8CE" stroke-width="1" stroke-dasharray="3,3"/>

  <!-- Panel C: Pyramid of Numbers (Inverted parasitic) -->
  <text x="582" y="24" font-family="sans-serif" font-size="10.5" font-weight="bold" fill="#154031" text-anchor="middle">C. Number Pyramid (Inverted)</text>
  <rect x="562" y="130" width="40" height="24" rx="2" fill="#1F5A45" stroke="#154031" stroke-width="0.9"/>
  <text x="582" y="145" font-family="sans-serif" font-size="7.6" font-weight="bold" fill="#FFFFFF" text-anchor="middle">1 Tree</text>
  <rect x="536" y="102" width="92" height="24" rx="2" fill="#2D7A5E" stroke="#154031" stroke-width="0.9"/>
  <text x="582" y="117" font-family="sans-serif" font-size="7.5" fill="#FFFFFF" text-anchor="middle">Herbivores (Birds)</text>
  <rect x="516" y="74" width="132" height="24" rx="2" fill="#B5651D" stroke="#154031" stroke-width="0.9"/>
  <text x="582" y="89" font-family="sans-serif" font-size="7.6" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Parasites (Lice / Ticks)</text>
  <rect x="508" y="46" width="148" height="24" rx="2" fill="#A4452C" stroke="#154031" stroke-width="0.9"/>
  <text x="582" y="61" font-family="sans-serif" font-size="7.6" font-weight="bold" fill="#FFFFFF" text-anchor="middle">Hyperparasites (Bacteria)</text>

  <rect x="508" y="172" width="148" height="32" rx="4" fill="#FFFFFF" stroke="#B5651D" stroke-width="0.9"/>
  <text x="582" y="185" font-family="sans-serif" font-size="7.8" font-weight="bold" fill="#154031" text-anchor="middle">Grassland = Upright</text>
  <text x="582" y="198" font-family="sans-serif" font-size="7.5" fill="#A4452C" text-anchor="middle">Tree parasitic chain = Inverted</text>
</svg>'''


def make_nitrogen_carbon_cycle() -> str:
    f = FlowSpec(theme='pine', rankdir='LR')
    f.node('N2', 'Atmospheric N₂\n(78% of air)\nTriple bond N≡N', highlight=True)
    f.node('NH4', 'Ammonium NH₄⁺\n(Ammonification)\nDecomposers')
    f.node('NO2', 'Nitrite NO₂⁻\n(Nitrosomonas /\nNitrosococcus)')
    f.node('NO3', 'Nitrate NO₃⁻\n(Nitrobacter /\nNitrospira)', highlight=True)
    f.node('BIO', 'Biomass (Org-N)\nPlants → Animals\nAmino acids · DNA')
    f.edge('N2', 'NH4', 'N-fixation\n(Rhizobium)')
    f.edge('NH4', 'NO2', 'nitrification 1')
    f.edge('NO2', 'NO3', 'nitrification 2')
    f.edge('NO3', 'BIO', 'assimilation')
    f.edge('BIO', 'NH4', 'ammonification')
    f.edge('NO3', 'N2', 'denitrification\n(Pseudomonas)')
    f.edge('NH4', 'N2', 'anammox\n(+NO₂⁻)')
    return f.to_svg(aria_label='Nitrogen cycle pathways: fixation, nitrification, assimilation, ammonification, denitrification, anammox')


def make_growth_curves() -> str:
    pc = PlotCanvas(theme='pine', width_in=4.1, height_in=2.45, xlabel='Time (t)', ylabel='Pop. (N)')
    ax = pc.ax
    t = np.linspace(0, 12, 300)
    N0 = 5.0
    r = 0.65
    K = 100.0
    N_exp = N0 * np.exp(r * t)
    N_log = K / (1.0 + ((K - N0) / N0) * np.exp(-r * t))

    mask = N_exp <= 118
    ax.plot(t[mask], N_exp[mask], color=RUST, ls='--', lw=1.8, label='Exp: dN/dt = rN')
    ax.plot(t, N_log, color=PINE, lw=2.2, label='Log: rN(1 − N/K)')
    ax.axhline(K, color=SLATE, ls=':', lw=1.3)
    ax.axhline(K / 2, color=AMBER, ls=':', lw=1.0, alpha=0.8)

    t_mid = np.log((K - N0) / N0) / r
    ax.scatter([t_mid], [K / 2], color=AMBER, s=36, zorder=6, edgecolor='#FFFFFF', linewidth=0.9)
    ax.annotate('K/2 (max rK/4)',
                xy=(t_mid, K / 2), xytext=(t_mid + 1.5, 38),
                fontsize=6.6, fontweight='bold', color=AMBER,
                arrowprops=dict(arrowstyle='->', color=AMBER, lw=1.0))

    ax.text(8.8, 104, 'Capacity K', fontsize=6.9, fontweight='bold', color=SLATE)
    ax.text(0.4, 18, 'Lag', fontsize=6.4, color=PINE_MID)
    ax.text(4.8, 108, 'J-curve', fontsize=6.7, fontweight='bold', color=RUST)
    ax.set_xlim(0, 12.2)
    ax.set_ylim(0, 122)
    ax.set_yticks([0, 50, 100])
    ax.set_yticklabels(['0', 'K/2', 'K'])
    ax.legend(loc='lower right', fontsize=6.5, frameon=True, facecolor='#FFFFFF', edgecolor='#C0D8CE')
    return pc.to_svg(aria_label='Exponential J-curve vs Logistic S-curve with carrying capacity K and inflection at K/2')


def make_survivorship_curves() -> str:
    pc = PlotCanvas(theme='pine', width_in=4.0, height_in=2.45, xlabel='% of max lifespan', ylabel='Survivors (log10)')
    ax = pc.ax
    x = np.linspace(0, 100, 200)
    # Type I: convex on log scale
    s1 = 1000 * (1 - (x / 100.0) ** 4.2)
    s1 = np.clip(s1, 1.0, 1000)
    # Type II: straight line on log scale
    s2 = 1000 * (10 ** (-2.6 * x / 100.0))
    # Type III: concave on log scale
    s3 = 1000 * ((1 + x / 2.2) ** -1.75)

    ax.plot(x, np.log10(s1), color=PINE, lw=2.2, label='Type I (K-sel)')
    ax.plot(x, np.log10(s2), color=SLATE, lw=2.0, ls='--', label='Type II (Constant)')
    ax.plot(x, np.log10(s3), color=RUST, lw=2.2, ls='-.', label='Type III (r-sel)')

    ax.text(58, 2.58, 'Type I', fontsize=7.2, fontweight='bold', color=PINE)
    ax.text(46, 1.98, 'Type II', fontsize=7.2, fontweight='bold', color=SLATE)
    ax.text(36, 1.15, 'Type III', fontsize=7.2, fontweight='bold', color=RUST)

    ax.set_xlim(0, 102)
    ax.set_ylim(0, 3.25)
    ax.set_yticks([0, 1, 2, 3])
    ax.set_yticklabels(['1', '10', '100', '1000'])
    ax.legend(loc='lower left', fontsize=6.4, frameon=True, facecolor='#FFFFFF', edgecolor='#C0D8CE')
    return pc.to_svg(aria_label='Type I, II, and III survivorship curves on a semilog scale')


def make_lv_competition() -> str:
    panels = [
        (16,  '1. Species 1 Wins',   '#154031', '#C0D8CE', 1.0,
         (22, 42, 118, 130), (22, 68, 88, 130),
         [(118, 130, '#1F5A45', 3.5, '#1F5A45', 0)],
         [(115, 142, 'K₁', '#1F5A45', 'middle'), (19, 45, 'K₁/α', '#1F5A45', 'end'), (19, 71, 'K₂', '#A4452C', 'end')],
         'K₁/α > K₂ & K₁ > K₂/β', '#334155', 'normal'),
        (172, '2. Species 2 Wins',   '#A4452C', '#C0D8CE', 1.0,
         (22, 68, 88, 130), (22, 42, 118, 130),
         [(22, 42, '#A4452C', 3.5, '#A4452C', 0)],
         [(19, 45, 'K₂', '#A4452C', 'end'), (86, 142, 'K₁', '#1F5A45', 'middle'), (118, 142, 'K₂/β', '#A4452C', 'middle')],
         'K₂ > K₁/α & K₂/β > K₁', '#334155', 'normal'),
        (328, '3. Stable Coexist',   '#2D7A5E', '#1F5A45', 1.2,
         (22, 40, 90, 130), (22, 74, 120, 130),
         [(57, 94, '#2D7A5E', 3.8, '#154031', 0.9)],
         [(88, 142, 'K₁', '#1F5A45', 'middle'), (119, 142, 'K₂/β', '#A4452C', 'middle')],
         'K₁/α > K₂ & K₂/β > K₁', '#2D7A5E', 'bold'),
        (484, '4. Unstable Eq.',     '#B5651D', '#B5651D', 1.1,
         (22, 74, 120, 130), (22, 40, 90, 130),
         [(57, 94, '#FFFFFF', 3.8, '#B5651D', 1.6), (120, 130, '#1F5A45', 3.0, '#1F5A45', 0), (22, 40, '#A4452C', 3.0, '#A4452C', 0)],
         [(87, 142, 'K₂/β', '#A4452C', 'middle'), (119, 142, 'K₁', '#1F5A45', 'middle')],
         'K₂ > K₁/α & K₁ > K₂/β', '#B5651D', 'bold'),
    ]
    parts = [
        '<svg viewBox="0 0 640 205" role="img" aria-label="Lotka-Volterra interspecific competition zero-growth isoclines showing all four outcomes">',
        '  <rect x="4" y="4" width="632" height="197" rx="8" fill="#EFF6F3" stroke="#1F5A45" stroke-width="1.2"/>',
    ]
    oy = 18
    for ox, title, tcol, bcol, bw, l1, l2, dots, lbls, cond, ccol, cw in panels:
        parts.append(f'  <rect x="{ox}" y="{oy}" width="142" height="168" rx="5" fill="#FFFFFF" stroke="{bcol}" stroke-width="{bw}"/>')
        parts.append(f'  <text x="{ox+71}" y="{oy+16}" font-family="sans-serif" font-size="8.6" font-weight="bold" fill="{tcol}" text-anchor="middle">{title}</text>')
        parts.append(f'  <line x1="{ox+22}" y1="{oy+130}" x2="{ox+128}" y2="{oy+130}" stroke="#334155" stroke-width="1.1"/>')
        parts.append(f'  <line x1="{ox+22}" y1="{oy+130}" x2="{ox+22}" y2="{oy+30}" stroke="#334155" stroke-width="1.1"/>')
        parts.append(f'  <line x1="{ox+l1[0]}" y1="{oy+l1[1]}" x2="{ox+l1[2]}" y2="{oy+l1[3]}" stroke="#1F5A45" stroke-width="1.8"/>')
        parts.append(f'  <line x1="{ox+l2[0]}" y1="{oy+l2[1]}" x2="{ox+l2[2]}" y2="{oy+l2[3]}" stroke="#A4452C" stroke-width="1.8" stroke-dasharray="4,2"/>')
        for dx, dy, fill, rad, stroke, sw in dots:
            parts.append(f'  <circle cx="{ox+dx}" cy="{oy+dy}" r="{rad}" fill="{fill}" stroke="{stroke}" stroke-width="{sw}"/>')
        for lx, ly, txt, col, anchor in lbls:
            parts.append(f'  <text x="{ox+lx}" y="{oy+ly}" font-family="sans-serif" font-size="6.8" fill="{col}" font-weight="bold" text-anchor="{anchor}">{txt}</text>')
        esc = cond.replace('&', '&amp;').replace('>', '&gt;').replace('<', '&lt;')
        parts.append(f'  <text x="{ox+71}" y="{oy+158}" font-family="sans-serif" font-size="7.1" fill="{ccol}" font-weight="{cw}" text-anchor="middle">{esc}</text>')
    parts.append('</svg>')
    return '\n'.join(parts)


def make_island_biogeo() -> str:
    pc = PlotCanvas(theme='pine', width_in=3.8, height_in=2.35, xlabel='Species richness (S)', ylabel='Rate')
    ax = pc.ax
    S = np.linspace(0, 100, 200)
    # Immigration (decreasing curves)
    I_near = 10.0 * (1 - S / 100.0) ** 1.4
    I_far = 5.5 * (1 - S / 100.0) ** 1.4
    # Extinction (increasing curves)
    E_small = 10.0 * (S / 100.0) ** 1.5
    E_large = 4.8 * (S / 100.0) ** 1.5

    ax.plot(S, I_near, color=PINE, lw=2.0, label='Immig. (Near)')
    ax.plot(S, I_far, color=PINE_LIGHT, lw=1.7, ls='--', label='Immig. (Far)')
    ax.plot(S, E_small, color=RUST, lw=2.0, label='Ext. (Small)')
    ax.plot(S, E_large, color=AMBER, lw=1.7, ls='--', label='Ext. (Large)')

    # Mark two key equilibria
    idx_sf = np.argmin(np.abs(I_far - E_small))
    idx_ln = np.argmin(np.abs(I_near - E_large))
    ax.scatter([S[idx_sf], S[idx_ln]], [I_far[idx_sf], I_near[idx_ln]], color=PINE_DARK, s=34, zorder=6)
    ax.plot([S[idx_sf], S[idx_sf]], [0, I_far[idx_sf]], color='#64748B', ls=':', lw=1.0)
    ax.plot([S[idx_ln], S[idx_ln]], [0, I_near[idx_ln]], color='#64748B', ls=':', lw=1.0)

    ax.text(S[idx_sf] - 4, 0.55, 'S*1 (Far/Sm)', fontsize=6.0, ha='center', color=RUST, fontweight='bold',
            bbox=dict(facecolor='#FFFFFF', edgecolor='none', alpha=0.88, pad=0.8))
    ax.text(S[idx_ln] + 10, 0.55, 'S*2 (Nr/Lg)', fontsize=6.0, ha='center', color=PINE, fontweight='bold',
            bbox=dict(facecolor='#FFFFFF', edgecolor='none', alpha=0.88, pad=0.8))

    ax.set_xlim(0, 102)
    ax.set_ylim(0, 11.2)
    ax.set_xticks([])
    ax.set_yticks([])
    ax.legend(loc='upper center', fontsize=6.1, ncol=2, frameon=True, facecolor='#FFFFFF', edgecolor='#C0D8CE')
    return pc.to_svg(aria_label='MacArthur-Wilson island biogeography equilibrium model')


def make_biodiversity_indices() -> str:
    pc = PlotCanvas(theme='pine', width_in=3.8, height_in=2.35, xlabel='Area (A, km²)', ylabel='Species (S)')
    ax = pc.ax
    A = np.linspace(0.5, 100, 300)
    c = 10.0
    S_cont = c * (A ** 0.15)
    S_isl = c * (A ** 0.35)

    ax.plot(A, S_isl, color=PINE, lw=2.2, label='Islands: z = 0.35 (steep)')
    ax.plot(A, S_cont, color=SLATE, lw=2.0, ls='--', label='Mainland: z = 0.15 (shallow)')
    ax.scatter([16], [c * (16 ** 0.35)], color=AMBER, s=28, zorder=6)
    ax.text(46, 22.5, 'Power law (c = 10)', fontsize=7.6, fontweight='bold', color=PINE_DARK)
    ax.text(44, 12.0, 'log S = log c + z log A', fontsize=6.6, color=SLATE, fontweight='bold')

    ax.set_xlim(0, 102)
    ax.set_ylim(0, 56)
    ax.legend(loc='upper left', fontsize=6.3, frameon=True, facecolor='#FFFFFF', edgecolor='#C0D8CE')
    return pc.to_svg(aria_label='Species-area curve S = cA^z comparing mainland and island exponents')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    energy_pyramids = make_energy_pyramids()
    n_cycle = make_nitrogen_carbon_cycle()
    growth_curves = make_growth_curves()
    survivorship = make_survivorship_curves()
    lv_comp = make_lv_competition()
    island_bg = make_island_biogeo()
    bio_idx = make_biodiversity_indices()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-ecology.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_eco_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const energyPyramids = fig({js_str(energy_pyramids)}, String.raw`Ecological pyramids: 10% Lindeman energy transfer (always upright), forest vs marine biomass, and inverted parasitic number pyramid.`)\n")
        f.write(f"export const nitrogenCarbonCycle = fig({js_str(n_cycle)}, String.raw`Nitrogen cycle microbially mediated pathways: biological fixation, two-step nitrification, denitrification, and anaerobic ammonium oxidation (anammox).`)\n")
        f.write(f"export const growthCurves = fig({js_str(growth_curves)}, String.raw`Exponential (J-shaped) vs logistic (S-shaped) growth curves; maximum growth rate $rK/4$ occurs at inflection $N=K/2$.`)\n")
        f.write(f"export const survivorshipCurves = fig({js_str(survivorship)}, String.raw`Logarithmic survivorship curves: Type I (K-selected), Type II (constant mortality), and Type III (r-selected, high early mortality).`)\n")
        f.write(f"export const lvCompetition = fig({js_str(lv_comp)}, String.raw`Lotka–Volterra competition zero-growth isoclines: solid pine = Sp. 1 ($dN_1/dt=0$), dashed rust = Sp. 2 ($dN_2/dt=0$).`)\n")
        f.write(f"export const islandBiogeo = fig({js_str(island_bg)}, String.raw`MacArthur–Wilson island biogeography equilibrium model: near large islands sustain the highest species richness ($S^*_2 > S^*_1$).`)\n")
        f.write(f"export const biodiversityIndices = fig({js_str(bio_idx)}, String.raw`Species–area relationship $S=cA^z$: isolated islands show steeper slopes ($z\\approx 0.25$–$0.35$) than continuous mainlands ($z\\approx 0.10$–$0.20$).`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
