#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for GATE XL Zoology Ch 02:
Evolution.
Outputs: tools/notes/sheets/gate_xl/figs/bio-evolution.mjs
"""
import json
import os
import sys
import numpy as np
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
from io import StringIO

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


ROSE = '#9E2A4B'
ROSE_DARK = '#6E1A32'
ROSE_SOFT = '#FCEEF2'
TEAL = '#1E6B7B'
TEAL_SOFT = '#E8F3F5'
AMBER = '#B45309'
AMBER_SOFT = '#FEF3C7'
SLATE = '#475569'
GRAY = '#94A3B8'


def make_concept_map() -> str:
    f = FlowSpec(theme='rose', rankdir='LR')
    f.node('O', 'Origin of Life\nMiller–Urey · RNA World\nGeologic Eras', highlight=True)
    f.node('D', 'Natural Selection\nDarwin · Fitness\nSelection Modes')
    f.node('G', 'Drift & Gene Flow\nWright–Fisher · Nₑ\nNeutral Theory')
    f.node('S', 'Speciation\nAllo · Peri · Para · Sym\nIsolating Barriers', highlight=True)
    f.node('P', 'Molecular & Phylo\nClock · dN/dS\nClades & Parsimony')
    f.edge('O', 'D', 'LUCA → diversity')
    f.edge('D', 'G', 'allele freq Δp')
    f.edge('G', 'S', 'reproductive isolation')
    f.edge('S', 'P', 'common descent')
    return f.to_svg(aria_label='Concept map: Origin of life through selection, drift, speciation, and phylogeny')


def make_selection_modes() -> str:
    fig, axes = plt.subplots(1, 3, figsize=(6.9, 2.15), dpi=100)
    fig.patch.set_facecolor('white')
    x = np.linspace(-3.5, 3.5, 300)
    base = (1.0 / np.sqrt(2 * np.pi)) * np.exp(-0.5 * x * x)

    # 1. Stabilizing
    y_stab = (1.0 / (0.58 * np.sqrt(2 * np.pi))) * np.exp(-0.5 * (x / 0.58) ** 2)
    axes[0].plot(x, base, ls='--', color=GRAY, lw=1.3, label='Original')
    axes[0].plot(x, y_stab, color=ROSE, lw=2.0, label='After selection')
    axes[0].fill_between(x, 0, y_stab, color=ROSE, alpha=0.14)
    axes[0].set_title('Stabilizing', fontsize=9.2, fontweight='bold', color=ROSE_DARK, pad=5)
    axes[0].annotate('', xy=(-0.55, 0.34), xytext=(-1.75, 0.34),
                     arrowprops=dict(arrowstyle='->', color=ROSE_DARK, lw=1.3))
    axes[0].annotate('', xy=(0.55, 0.34), xytext=(1.75, 0.34),
                     arrowprops=dict(arrowstyle='->', color=ROSE_DARK, lw=1.3))
    axes[0].text(0, 0.72, 'σ² ↓', ha='center', fontsize=7.5, color=ROSE_DARK, fontweight='bold')

    # 2. Directional
    y_dir = (1.0 / (0.95 * np.sqrt(2 * np.pi))) * np.exp(-0.5 * ((x - 1.25) / 0.95) ** 2)
    axes[1].plot(x, base, ls='--', color=GRAY, lw=1.3, label='Original')
    axes[1].plot(x, y_dir, color=TEAL, lw=2.0, label='After selection')
    axes[1].fill_between(x, 0, y_dir, color=TEAL, alpha=0.14)
    axes[1].set_title('Directional', fontsize=9.2, fontweight='bold', color=TEAL, pad=5)
    axes[1].annotate('', xy=(1.2, 0.48), xytext=(-0.1, 0.48),
                     arrowprops=dict(arrowstyle='->', color=TEAL, lw=1.4))
    axes[1].text(0.55, 0.53, 'μ shifts', ha='center', fontsize=7.5, color=TEAL, fontweight='bold')

    # 3. Disruptive
    y_dis = 0.52 * (1.0 / (0.62 * np.sqrt(2 * np.pi))) * (
        np.exp(-0.5 * ((x + 1.55) / 0.62) ** 2) + np.exp(-0.5 * ((x - 1.55) / 0.62) ** 2)
    )
    axes[2].plot(x, base, ls='--', color=GRAY, lw=1.3, label='Original')
    axes[2].plot(x, y_dis, color=AMBER, lw=2.0, label='After selection')
    axes[2].fill_between(x, 0, y_dis, color=AMBER, alpha=0.14)
    axes[2].set_title('Disruptive', fontsize=9.2, fontweight='bold', color=AMBER, pad=5)
    axes[2].annotate('', xy=(-1.55, 0.41), xytext=(-0.35, 0.41),
                     arrowprops=dict(arrowstyle='->', color=AMBER, lw=1.3))
    axes[2].annotate('', xy=(1.55, 0.41), xytext=(0.35, 0.41),
                     arrowprops=dict(arrowstyle='->', color=AMBER, lw=1.3))
    axes[2].text(0, 0.47, 'bimodal', ha='center', fontsize=7.3, color=AMBER, fontweight='bold')

    for ax in axes:
        ax.set_xlim(-3.4, 3.4)
        ax.set_ylim(0, 0.82)
        ax.set_xticks([])
        ax.set_yticks([])
        ax.spines['top'].set_visible(False)
        ax.spines['right'].set_visible(False)
        ax.spines['left'].set_color('#CBD5E1')
        ax.spines['bottom'].set_color('#CBD5E1')
        ax.set_xlabel('Phenotype value', fontsize=7.5, color=SLATE, labelpad=3)
    axes[0].set_ylabel('Frequency', fontsize=7.8, color=SLATE, labelpad=3)
    axes[0].legend(loc='upper left', fontsize=6.1, frameon=False)
    plt.tight_layout(w_pad=1.1)

    buf = StringIO()
    fig.savefig(buf, format='svg', bbox_inches='tight', transparent=False)
    plt.close(fig)
    return buf.getvalue()


def make_genetic_drift_plot() -> str:
    rng = np.random.default_rng(42)
    gens = np.arange(0, 61)
    pc = PlotCanvas(theme='rose', width_in=4.3, height_in=2.35, xlabel='Generation (t)', ylabel='Allele frequency p')
    ax = pc.ax

    # Small population N = 20 (2N = 40 alleles)
    for i in range(4):
        p = np.zeros_like(gens, dtype=float)
        p[0] = 0.5
        for t in range(1, len(gens)):
            p[t] = rng.binomial(40, p[t - 1]) / 40.0
        lbl = 'Small pop (N = 20)' if i == 0 else None
        ax.plot(gens, p, color=ROSE, lw=1.35, alpha=0.82, label=lbl)

    # Large population N = 500 (2N = 1000 alleles)
    for i in range(3):
        p = np.zeros_like(gens, dtype=float)
        p[0] = 0.5
        for t in range(1, len(gens)):
            p[t] = rng.binomial(1000, p[t - 1]) / 1000.0
        lbl = 'Large pop (N = 500)' if i == 0 else None
        ax.plot(gens, p, color=TEAL, lw=1.45, alpha=0.9, ls='--', label=lbl)

    ax.axhline(1.0, color='#CBD5E1', lw=0.8, ls=':')
    ax.axhline(0.0, color='#CBD5E1', lw=0.8, ls=':')
    ax.set_xlim(0, 60)
    ax.set_ylim(-0.04, 1.06)
    ax.set_yticks([0.0, 0.25, 0.5, 0.75, 1.0])
    ax.text(58, 0.94, 'Fixation (p=1)', fontsize=6.2, color=SLATE, ha='right')
    ax.text(58, 0.03, 'Loss (p=0)', fontsize=6.2, color=SLATE, ha='right')
    ax.legend(loc='upper left', fontsize=6.4, frameon=True, facecolor='white', edgecolor='#E2E8F0')
    return pc.to_svg(aria_label='Genetic drift allele frequency trajectories in small N=20 vs large N=500 populations')


def make_speciation_modes() -> str:
    return '''<svg viewBox="0 0 640 165" role="img" aria-label="Four modes of speciation: allopatric, peripatric, parapatric, and sympatric">
  <rect x="2" y="2" width="636" height="161" rx="8" fill="#FFF9FA" stroke="#E5C5CF" stroke-width="1"/>

  <!-- 1. Allopatric -->
  <rect x="14" y="16" width="144" height="132" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
  <text x="86" y="33" font-size="11" font-weight="700" fill="#6E1A32" text-anchor="middle">Allopatric</text>
  <ellipse cx="52" cy="84" rx="28" ry="24" fill="#FCEEF2" stroke="#9E2A4B" stroke-width="1.5"/>
  <ellipse cx="120" cy="84" rx="28" ry="24" fill="#E8F3F5" stroke="#1E6B7B" stroke-width="1.5"/>
  <rect x="82" y="54" width="8" height="60" rx="2" fill="#94A3B8"/>
  <text x="86" y="128" font-size="8.2" fill="#475569" text-anchor="middle">Physical barrier</text>
  <text x="86" y="139" font-size="7.8" fill="#64748B" text-anchor="middle">(vicariance)</text>

  <!-- 2. Peripatric -->
  <rect x="170" y="16" width="144" height="132" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
  <text x="242" y="33" font-size="11" font-weight="700" fill="#6E1A32" text-anchor="middle">Peripatric</text>
  <ellipse cx="222" cy="84" rx="34" ry="26" fill="#FCEEF2" stroke="#9E2A4B" stroke-width="1.5"/>
  <circle cx="288" cy="84" r="14" fill="#E8F3F5" stroke="#1E6B7B" stroke-width="1.5"/>
  <path d="M258 84 L271 84" stroke="#6E1A32" stroke-width="1.3" stroke-dasharray="2,2"/>
  <text x="242" y="128" font-size="8.2" fill="#475569" text-anchor="middle">Small isolate</text>
  <text x="242" y="139" font-size="7.8" fill="#64748B" text-anchor="middle">(founder effect)</text>

  <!-- 3. Parapatric -->
  <rect x="326" y="16" width="144" height="132" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
  <text x="398" y="33" font-size="11" font-weight="700" fill="#6E1A32" text-anchor="middle">Parapatric</text>
  <path d="M352 60 Q398 54 398 84 Q398 114 352 108 Z" fill="#FCEEF2" stroke="#9E2A4B" stroke-width="1.5"/>
  <path d="M444 60 Q398 54 398 84 Q398 114 444 108 Z" fill="#E8F3F5" stroke="#1E6B7B" stroke-width="1.5"/>
  <line x1="398" y1="58" x2="398" y2="110" stroke="#B45309" stroke-width="2.0" stroke-dasharray="4,2"/>
  <text x="398" y="128" font-size="8.2" fill="#475569" text-anchor="middle">Adjacent niche</text>
  <text x="398" y="139" font-size="7.8" fill="#64748B" text-anchor="middle">(narrow hybrid zone)</text>

  <!-- 4. Sympatric -->
  <rect x="482" y="16" width="144" height="132" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
  <text x="554" y="33" font-size="11" font-weight="700" fill="#6E1A32" text-anchor="middle">Sympatric</text>
  <ellipse cx="554" cy="84" rx="44" ry="26" fill="#FCEEF2" stroke="#9E2A4B" stroke-width="1.5"/>
  <ellipse cx="554" cy="84" rx="22" ry="14" fill="#E8F3F5" stroke="#1E6B7B" stroke-width="1.5" stroke-dasharray="3,2"/>
  <text x="554" y="128" font-size="8.2" fill="#475569" text-anchor="middle">Same range</text>
  <text x="554" y="139" font-size="7.8" fill="#64748B" text-anchor="middle">(polyploidy / niche)</text>
</svg>'''


def make_molecular_clock() -> str:
    pc = PlotCanvas(theme='rose', width_in=4.2, height_in=2.3, xlabel='Divergence time (Ma)', ylabel='Sequence divergence (subst./site)')
    ax = pc.ax
    t = np.linspace(0, 100, 120)
    ax.plot(t, 0.0022 * t, color=TEAL, lw=2.0, label='Purifying (dN/dS < 1)')
    ax.plot(t, 0.0052 * t, color=SLATE, lw=2.0, ls='--', label='Neutral (dN/dS = 1)')
    ax.plot(t, 0.0086 * t, color=ROSE, lw=2.0, label='Positive (dN/dS > 1)')
    ax.set_xlim(0, 100)
    ax.set_ylim(0, 0.96)
    ax.text(98, 0.88, 'Fast', fontsize=6.4, color=ROSE, ha='right', fontweight='bold')
    ax.text(98, 0.54, 'Clock rate = μ', fontsize=6.2, color=SLATE, ha='right')
    ax.text(98, 0.25, 'Conserved', fontsize=6.4, color=TEAL, ha='right', fontweight='bold')
    ax.legend(loc='upper left', fontsize=6.3, frameon=True, facecolor='white', edgecolor='#E2E8F0')
    return pc.to_svg(aria_label='Molecular clock plot showing divergence vs time for purifying, neutral, and positive selection')


def make_phylo_concepts() -> str:
    # Absolute coordinates (no <g transform>) for zoom-proof rendering & DOM/SVG linter accuracy
    def panel(ox, title, color, fill, rect_x, rect_y, rect_w, rect_h, caption,
              c_ab, c_c, c_d, dot_x, dot_y, dot_c, t_colors):
        return f'''  <rect x="{ox}" y="14" width="194" height="137" rx="6" fill="#FFFFFF" stroke="#E2E8F0"/>
  <text x="{ox+97}" y="32" font-size="11" font-weight="700" fill="{color}" text-anchor="middle">{title}</text>
  <rect x="{ox+rect_x}" y="{14+rect_y}" width="{rect_w}" height="{rect_h}" rx="10" fill="{fill}" stroke="{color}" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="{ox+20}" y1="102" x2="{ox+62}" y2="102" stroke="#475569" stroke-width="1.8"/>
  <line x1="{ox+62}" y1="102" x2="{ox+62}" y2="126" stroke="#475569" stroke-width="1.8"/>
  <line x1="{ox+62}" y1="126" x2="{ox+152}" y2="126" stroke="{c_d}" stroke-width="2.0"/>
  <line x1="{ox+62}" y1="102" x2="{ox+94}" y2="80" stroke="{c_ab}" stroke-width="2.0"/>
  <line x1="{ox+94}" y1="80" x2="{ox+152}" y2="60" stroke="{c_ab}" stroke-width="2.0"/>
  <line x1="{ox+94}" y1="80" x2="{ox+152}" y2="80" stroke="{c_ab}" stroke-width="2.0"/>
  <line x1="{ox+94}" y1="80" x2="{ox+152}" y2="100" stroke="{c_c}" stroke-width="2.0"/>
  <circle cx="{ox+dot_x}" cy="{14+dot_y}" r="3.4" fill="{dot_c}"/>
  <text x="{ox+158}" y="63" font-size="9" font-weight="700" fill="{t_colors[0]}">A</text>
  <text x="{ox+158}" y="83" font-size="9" font-weight="700" fill="{t_colors[1]}">B</text>
  <text x="{ox+158}" y="103" font-size="9" font-weight="700" fill="{t_colors[2]}">C</text>
  <text x="{ox+158}" y="129" font-size="9" font-weight="700" fill="{t_colors[3]}">D</text>
  <text x="{ox+97}" y="143" font-size="7.9" fill="#475569" text-anchor="middle">{caption}</text>'''

    p1 = panel(16, 'Monophyletic (Clade)', TEAL, TEAL_SOFT, 78, 30, 98, 72,
               'MRCA + ALL descendants', TEAL, TEAL, '#475569', 94, 66, TEAL,
               [TEAL, TEAL, TEAL, '#64748B'])
    p2 = panel(223, 'Paraphyletic', AMBER, AMBER_SOFT, 78, 30, 98, 48,
               'MRCA + SOME descendants', AMBER, '#475569', '#475569', 94, 66, AMBER,
               [AMBER, AMBER, '#64748B', '#64748B'])
    p3 = panel(430, 'Polyphyletic', ROSE, ROSE_SOFT, 136, 72, 40, 48,
               'Excludes MRCA (convergent)', '#475569', ROSE, ROSE, 62, 88, '#94A3B8',
               ['#64748B', '#64748B', ROSE, ROSE])
    return (
        '<svg viewBox="0 0 640 165" role="img" aria-label="Comparison of monophyletic, paraphyletic, and polyphyletic groups">\n'
        '  <rect x="2" y="2" width="636" height="161" rx="8" fill="#FFF9FA" stroke="#E5C5CF" stroke-width="1"/>\n'
        + p1 + '\n' + p2 + '\n' + p3 + '\n</svg>'
    )


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'gate_xl', 'figs', 'bio-evolution.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    concept_map = make_concept_map()
    selection_modes = make_selection_modes()
    genetic_drift = make_genetic_drift_plot()
    speciation_modes = make_speciation_modes()
    molecular_clock = make_molecular_clock()
    phylo_concepts = make_phylo_concepts()

    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_evo_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const selectionModes = fig({js_str(selection_modes)}, String.raw`Three modes of natural selection on quantitative traits: stabilizing narrows variance ($\\sigma^2\\downarrow$), directional shifts the mean ($\\mu$), and disruptive favours both extremes (bimodal).`)\n")
        f.write(f"export const geneticDriftPlot = fig({js_str(genetic_drift)}, String.raw`Wright–Fisher drift simulation from $p_0=0.5$: small populations ($N=20$) fluctuate wildly toward fixation ($p=1$) or loss ($p=0$), while large populations ($N=500$) stay tightly buffered.`)\n")
        f.write(f"export const speciationModes = fig({js_str(speciation_modes)}, String.raw`Four geographic modes of speciation classified by the degree of spatial overlap and gene flow between diverging populations.`)\n")
        f.write(f"export const molecularClock = fig({js_str(molecular_clock)}, String.raw`Linear divergence vs time under the molecular clock: slope equals substitution rate $\\mu$ for neutral sites ($d_N/d_S=1$), slows under purifying selection, and accelerates under positive selection.`)\n")
        f.write(f"export const phyloConcepts = fig({js_str(phylo_concepts)}, String.raw`Cladistic grouping types: only monophyletic clades include the most recent common ancestor (MRCA) and all of its descendants.`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
