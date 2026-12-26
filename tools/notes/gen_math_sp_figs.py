#!/opt/anaconda3/bin/python3
"""
Generate all deterministic vector figures for JEE Main Maths Ch 13:
Statistics & Probability.
Outputs: tools/notes/sheets/figs/math-statistics-probability.mjs
"""
import json
import os
import sys
import numpy as np
from math import comb

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('D', 'Central Tendency\nMean · Median · Mode', highlight=True)
    f.node('S', 'Dispersion\nMD · σ² · σ · CV')
    f.node('P', 'Probability\nCounting · Addition\nIndependence', highlight=True)
    f.node('B', 'Total Prob & Bayes\nTree · Posterior')
    f.node('R', 'Random Variables\nE(X) · Var(X) · B(n,p)')
    f.edge('D', 'S', 'spread about avg')
    f.edge('S', 'P', 'sample space')
    f.edge('P', 'B', 'conditioning')
    f.edge('B', 'R', 'assign values')
    return f.to_svg(aria_label='Chapter concept map: Statistics to Probability and Random Variables')


def make_bayes_tree() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('S', 'Sample Space S')
    f.node('E1', 'E₁ (prior)')
    f.node('E2', 'E₂ (prior)')
    f.node('A1', 'A : P(E₁)P(A|E₁)', highlight=True)
    f.node('Ac1', "A' : P(E₁)P(A'|E₁)")
    f.node('A2', 'A : P(E₂)P(A|E₂)', highlight=True)
    f.node('Ac2', "A' : P(E₂)P(A'|E₂)")
    f.edge('S', 'E1', 'P(E₁)')
    f.edge('S', 'E2', 'P(E₂)')
    f.edge('E1', 'A1', 'P(A|E₁)')
    f.edge('E1', 'Ac1', "P(A'|E₁)")
    f.edge('E2', 'A2', 'P(A|E₂)')
    f.edge('E2', 'Ac2', "P(A'|E₂)")
    return f.to_svg(aria_label='Two-stage tree diagram for total probability and Bayes theorem')


def make_venn_ops() -> str:
    return '''<svg viewBox="0 0 250 130" role="img" aria-label="Two-set Venn diagram showing A only, A intersection B, and B only">
  <rect x="6" y="6" width="238" height="118" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.2"/>
  <text x="16" y="21" class="lbb">S</text>
  <circle cx="96" cy="66" r="40" fill="#7A3B6E" fill-opacity="0.16" stroke="#7A3B6E" stroke-width="1.5"/>
  <circle cx="152" cy="66" r="40" fill="#B03A5B" fill-opacity="0.14" stroke="#B03A5B" stroke-width="1.5"/>
  <text x="64" y="34" class="lbb">A</text>
  <text x="182" y="34" class="lbb">B</text>
  <text x="76" y="69" class="lbs" text-anchor="middle">A∩B'</text>
  <text x="124" y="69" class="lbb" text-anchor="middle">A∩B</text>
  <text x="172" y="69" class="lbs" text-anchor="middle">A'∩B</text>
  <text x="124" y="116" class="lbs" text-anchor="middle">P(A∪B) = P(A) + P(B) − P(A∩B)</text>
</svg>'''


def make_venn_indep_vs_me() -> str:
    return '''<svg viewBox="0 0 380 128" role="img" aria-label="Comparison of mutually exclusive versus independent events">
  <rect x="5" y="5" width="180" height="118" rx="6" fill="#FAF8FC" stroke="#A4452C" stroke-width="1.2"/>
  <text x="95" y="21" class="lbb" text-anchor="middle" fill="#A4452C">Mutually Exclusive</text>
  <circle cx="62" cy="64" r="28" fill="#A4452C" fill-opacity="0.14" stroke="#A4452C" stroke-width="1.5"/>
  <circle cx="128" cy="64" r="28" fill="#7A3B6E" fill-opacity="0.14" stroke="#7A3B6E" stroke-width="1.5"/>
  <text x="62" y="67" class="lbb" text-anchor="middle">A</text>
  <text x="128" y="67" class="lbb" text-anchor="middle">B</text>
  <text x="95" y="102" class="lbs" text-anchor="middle">A∩B = ∅ · P(A∩B) = 0</text>
  <text x="95" y="114" class="lbs" text-anchor="middle">Dependent (if P(A),P(B)&gt;0)</text>

  <rect x="195" y="5" width="180" height="118" rx="6" fill="#FAF8FC" stroke="#7A3B6E" stroke-width="1.2"/>
  <text x="285" y="21" class="lbb" text-anchor="middle" fill="#7A3B6E">Independent Events</text>
  <circle cx="268" cy="64" r="28" fill="#7A3B6E" fill-opacity="0.16" stroke="#7A3B6E" stroke-width="1.5"/>
  <circle cx="302" cy="64" r="28" fill="#4B47B0" fill-opacity="0.14" stroke="#4B47B0" stroke-width="1.5"/>
  <text x="252" y="67" class="lbb" text-anchor="middle">A</text>
  <text x="318" y="67" class="lbb" text-anchor="middle">B</text>
  <text x="285" y="67" class="lbs" text-anchor="middle">A∩B</text>
  <text x="285" y="102" class="lbs" text-anchor="middle">P(A∩B) = P(A)·P(B)</text>
  <text x="285" y="114" class="lbs" text-anchor="middle">P(A|B) = P(A) (no info gain)</text>
</svg>'''


def make_binom_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.7, height_in=2.15, xlabel='r (successes)', ylabel='P(X = r)')
    ax = pc.ax
    n = 10
    rs = np.arange(0, n + 1)
    p1 = np.array([comb(n, r) * (0.5 ** n) for r in rs])
    p2 = np.array([comb(n, r) * (0.25 ** r) * (0.75 ** (n - r)) for r in rs])
    ax.bar(rs - 0.19, p1, width=0.36, color='#7A3B6E', alpha=0.85, label='p = 0.5 (μ=5)')
    ax.bar(rs + 0.19, p2, width=0.36, color='#A4452C', alpha=0.72, label='p = 0.25 (μ=2.5)')
    ax.set_xlim(-0.7, 10.7)
    ax.set_ylim(0, 0.34)
    ax.set_xticks(rs)
    ax.set_yticks([0.1, 0.2, 0.3])
    ax.legend(fontsize=6.5, frameon=False, loc='upper right')
    return pc.to_svg(aria_label='Binomial PMF for n=10 with p=0.5 symmetric and p=0.25 skewed')


def make_bell_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=3.7, height_in=2.15, xlabel='x (distance from μ)', ylabel='density')
    ax = pc.ax
    x = np.linspace(-3.6, 3.6, 300)
    y1 = (1 / np.sqrt(2 * np.pi)) * np.exp(-0.5 * x ** 2)
    y2 = (1 / (0.65 * np.sqrt(2 * np.pi))) * np.exp(-0.5 * (x / 0.65) ** 2)
    ax.fill_between(x, y1, where=(np.abs(x) <= 1), color='#7A3B6E', alpha=0.20)
    ax.fill_between(x, y1, where=(np.abs(x) > 1) & (np.abs(x) <= 2), color='#7A3B6E', alpha=0.09)
    ax.plot(x, y1, color='#7A3B6E', lw=2.0, label='σ = 1 (wider)')
    ax.plot(x, y2, color='#A4452C', lw=1.6, ls='--', label='σ = 0.65 (tighter)')
    ax.axvline(0, color='#55284C', ls=':', lw=1.0)
    ax.text(0.0, 0.16, '≈68%', fontsize=6.8, color='#55284C', fontweight='bold', ha='center',
            bbox=dict(facecolor='#FAF8FC', edgecolor='none', pad=1.0, alpha=0.88))
    ax.text(1.52, 0.08, '≈95%', fontsize=6.3, color='#7A3B6E', ha='center',
            bbox=dict(facecolor='#FAF8FC', edgecolor='none', pad=0.8, alpha=0.85))
    ax.set_xlim(-3.5, 3.5)
    ax.set_ylim(0, 0.68)
    ax.set_xticks([-2, -1, 0, 1, 2])
    ax.set_xticklabels(['μ−2σ', 'μ−σ', 'μ', 'μ+σ', 'μ+2σ'], fontsize=6.4)
    ax.set_yticks([])
    ax.legend(fontsize=6.4, frameon=False, loc='upper right')
    return pc.to_svg(aria_label='Bell curve showing mean, standard deviation spread, and 68-95 intuition')


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    bayes_tree = make_bayes_tree()
    venn_ops = make_venn_ops()
    venn_indep = make_venn_indep_vs_me()
    binom_plot = make_binom_plot()
    bell_plot = make_bell_plot()

    out_path = os.path.join(os.path.dirname(__file__), 'sheets', 'figs', 'math-statistics-probability.mjs')
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_math_sp_figs.py\n")
        f.write("import { fig } from '../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const bayesTree = fig({js_str(bayes_tree)}, String.raw`Two-stage tree: multiply along a branch for $P(E_i\\cap A)$, sum matching tips for $P(A)$`)\n")
        f.write(f"export const vennOps = fig({js_str(venn_ops)}, String.raw`Two-set Venn: $A\\cup B$ partitions into three disjoint regions`)\n")
        f.write(f"export const vennIndep = fig({js_str(venn_indep)}, String.raw`Exclusive ($A\\cap B=\\emptyset$) $\\ne$ Independent ($P(A\\cap B)=P(A)P(B)$)`)\n")
        f.write(f"export const binomPlot = fig({js_str(binom_plot)}, String.raw`Binomial $B(10,p)$: symmetric at $p=0.5$, skewed when $p\\neq 0.5$`)\n")
        f.write(f"export const bellPlot = fig({js_str(bell_plot)}, String.raw`Bell-curve intuition: smaller $\\sigma$ means tighter clustering about $\\mu$`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
