#!/opt/anaconda3/bin/python3
"""
Generate deterministic vector figures for GATE XL General Aptitude Ch 04:
Probability & Statistics.
Outputs: tools/notes/sheets/gate_xl/figs/math-probability-statistics.mjs
"""
import json
import math
import os
import sys
import numpy as np

sys.path.insert(0, os.path.dirname(__file__))
from plotfig import PlotCanvas
from flowfig import FlowSpec


def make_concept_map() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('P', 'Probability\nAxioms · Cond.\nBayes Theorem', highlight=True)
    f.node('RV', 'Random Variables\nPMF / PDF · CDF\nE[X] · Var(X)')
    f.node('D', 'Distributions\nBinomial · Poisson\nNormal · Exp · Unif', highlight=True)
    f.node('DS', 'Descriptive Stats\nMean · Median · Mode\nSD · CV · Skew')
    f.node('RI', 'Regression & Tests\nCorr r · OLS Line\nt / z / χ² Basics', highlight=True)
    f.edge('P', 'RV', 'assign values')
    f.edge('RV', 'D', 'models')
    f.edge('D', 'DS', 'moments')
    f.edge('DS', 'RI', 'bivariate & infer')
    return f.to_svg(aria_label='Concept map: Probability to Regression and Hypothesis Testing')


def make_bayes_tree() -> str:
    f = FlowSpec(theme='plum', rankdir='LR')
    f.node('S', 'Sample Space\nΩ', highlight=True)
    f.node('D1', 'Disease D+\nP(D+) = 0.01')
    f.node('D0', 'Healthy D−\nP(D−) = 0.99')
    f.node('TP', 'Test +\nTrue Pos\n0.0095', highlight=True)
    f.node('FN', 'Test −\nFalse Neg\n0.0005')
    f.node('FP', 'Test +\nFalse Pos\n0.0495', highlight=True)
    f.node('TN', 'Test −\nTrue Neg\n0.9405')
    f.edge('S', 'D1', '0.01')
    f.edge('S', 'D0', '0.99')
    f.edge('D1', 'TP', '0.95')
    f.edge('D1', 'FN', '0.05')
    f.edge('D0', 'FP', '0.05')
    f.edge('D0', 'TN', '0.95')
    return f.to_svg(aria_label='Bayes probability tree diagram for diagnostic test')


def make_normal_rule_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=4.8, height_in=2.35, xlabel='z = (x − μ) / σ', ylabel='f(z)')
    ax = pc.ax
    x = np.linspace(-3.8, 3.8, 400)
    y = (1.0 / np.sqrt(2 * np.pi)) * np.exp(-0.5 * x * x)

    # Shaded empirical rule bands
    m1 = (x >= -1) & (x <= 1)
    m2 = (x >= -2) & (x <= 2)
    m3 = (x >= -3) & (x <= 3)
    ax.fill_between(x[m3], y[m3], color='#7A3B6E', alpha=0.12, label='±3σ: 99.7%')
    ax.fill_between(x[m2], y[m2], color='#7A3B6E', alpha=0.22, label='±2σ: 95.4%')
    ax.fill_between(x[m1], y[m1], color='#7A3B6E', alpha=0.38, label='±1σ: 68.3%')
    ax.plot(x, y, color='#55284C', lw=2.0)

    for k in [-3, -2, -1, 0, 1, 2, 3]:
        yk = (1.0 / np.sqrt(2 * np.pi)) * np.exp(-0.5 * k * k)
        ax.plot([k, k], [0, yk], color='#55284C', ls='--', lw=0.75, alpha=0.7)

    # Bracket annotations
    ax.annotate('68.3%', xy=(0, 0.25), ha='center', va='center', fontsize=8.0, fontweight='bold', color='#FFFFFF')
    ax.annotate('', xy=(-2, 0.125), xytext=(2, 0.125), arrowprops=dict(arrowstyle='<->', color='#55284C', lw=1.0))
    ax.text(0, 0.135, '95.4%', ha='center', va='bottom', fontsize=7.0, fontweight='bold', color='#55284C',
            bbox=dict(facecolor='white', edgecolor='none', pad=1.0, alpha=0.82))
    ax.annotate('', xy=(-3, 0.045), xytext=(3, 0.045), arrowprops=dict(arrowstyle='<->', color='#A4452C', lw=1.0))
    ax.text(0, 0.052, '99.7%', ha='center', va='bottom', fontsize=6.8, fontweight='bold', color='#A4452C',
            bbox=dict(facecolor='white', edgecolor='none', pad=1.0, alpha=0.82))

    ax.set_xlim(-3.8, 3.8)
    ax.set_ylim(0, 0.45)
    ax.set_xticks([-3, -2, -1, 0, 1, 2, 3])
    ax.set_xticklabels(['μ−3σ', 'μ−2σ', 'μ−σ', 'μ', 'μ+σ', 'μ+2σ', 'μ+3σ'], fontsize=6.8)
    ax.set_yticks([0, 0.2, 0.4])
    return pc.to_svg(aria_label='Standard Normal bell curve with 68-95-99.7 empirical rule bands')


def make_binomial_poisson_plot() -> str:
    pc = PlotCanvas(theme='plum', width_in=4.6, height_in=2.3, xlabel='k (number of events)', ylabel='P(X = k)')
    ax = pc.ax
    n, p = 40, 0.08
    lam = n * p  # 3.2
    ks = np.arange(0, 11)
    binom_pmf = np.array([math.comb(n, k) * (p ** k) * ((1 - p) ** (n - k)) for k in ks])
    pois_pmf = np.array([math.exp(-lam) * (lam ** k) / math.factorial(k) for k in ks])

    ax.bar(ks - 0.16, binom_pmf, width=0.32, color='#7A3B6E', alpha=0.85, label='Binomial(n=40, p=0.08)')
    ax.bar(ks + 0.16, pois_pmf, width=0.32, color='#A4452C', alpha=0.78, label='Poisson(λ=3.2)')
    ax.legend(frameon=False, fontsize=7.0, loc='upper right')
    ax.set_xlim(-0.7, 10.7)
    ax.set_ylim(0, 0.27)
    ax.set_xticks(ks)
    return pc.to_svg(aria_label='Binomial PMF compared to Poisson approximation with lambda equals np')


def make_regression_scatter() -> str:
    import matplotlib
    matplotlib.use('Agg')
    import matplotlib.pyplot as plt
    from io import StringIO

    rng = np.random.default_rng(42)
    x = np.linspace(0, 10, 26)
    datasets = [
        (x, 1.2 + 0.85 * x + rng.normal(0, 0.8, len(x)), 'Positive (r ≈ +0.9)', '#7A3B6E'),
        (x, 5.5 + rng.normal(0, 2.2, len(x)), 'Zero (r ≈ 0)', '#55284C'),
        (x, 9.8 - 0.85 * x + rng.normal(0, 0.8, len(x)), 'Negative (r ≈ −0.9)', '#A4452C'),
    ]

    fig, axes = plt.subplots(1, 3, figsize=(6.2, 2.05), dpi=100)
    fig.patch.set_facecolor('white')
    for ax, (xi, yi, title, color) in zip(axes, datasets):
        ax.scatter(xi, yi, s=16, color=color, alpha=0.82, edgecolors='none', zorder=3)
        m, b = np.polyfit(xi, yi, 1)
        ax.plot(xi, m * xi + b, color='#1F1F1F', lw=1.4, zorder=4)
        ax.set_title(title, fontsize=8.0, fontweight='bold', color='#55284C', pad=4)
        ax.set_xlim(-0.5, 10.5)
        ax.set_ylim(-0.5, 11.5)
        ax.set_xticks([0, 5, 10])
        ax.set_yticks([0, 5, 10])
        ax.tick_params(labelsize=6.5)
        ax.grid(True, color='#EDE8EE', lw=0.6)
        ax.spines['top'].set_visible(False)
        ax.spines['right'].set_visible(False)
        ax.spines['left'].set_color('#888')
        ax.spines['bottom'].set_color('#888')
        if ax is axes[0]:
            ax.set_ylabel('y', fontsize=7.5)
        ax.set_xlabel('x', fontsize=7.5)

    plt.tight_layout(pad=0.6, w_pad=0.8)
    buf = StringIO()
    fig.savefig(buf, format='svg', bbox_inches='tight', facecolor='white')
    plt.close(fig)
    svg = buf.getvalue()
    # Strip XML declaration if present
    idx = svg.find('<svg')
    svg = svg[idx:]
    # Add role and aria-label
    svg = svg.replace('<svg ', '<svg role="img" aria-label="Scatter plots showing positive, zero, and negative linear correlation" ', 1)
    return svg


def js_str(s: str) -> str:
    return json.dumps(s)


def main():
    concept_map = make_concept_map()
    bayes_tree = make_bayes_tree()
    normal_rule = make_normal_rule_plot()
    binom_pois = make_binomial_poisson_plot()
    reg_scatter = make_regression_scatter()

    out_path = os.path.join(
        os.path.dirname(__file__),
        'sheets', 'gate_xl', 'figs', 'math-probability-statistics.mjs'
    )
    os.makedirs(os.path.dirname(out_path), exist_ok=True)
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write("// Auto-generated deterministic vector figures by tools/notes/gen_gate_xl_ps_figs.py\n")
        f.write("import { fig } from '../../../figlib.mjs'\n\n")
        f.write(f"export const conceptMap = {js_str(concept_map)}\n")
        f.write(f"export const bayesTree = fig({js_str(bayes_tree)}, String.raw`Bayes tree: $P(D^+|+) = \\dfrac{{0.0095}}{{0.0095+0.0495}} \\approx 16.1\\%$ even with 95% sensitivity & specificity`)\n")
        f.write(f"export const normalRulePlot = fig({js_str(normal_rule)}, String.raw`Empirical rule (68–95–99.7%): area within $\\mu\\pm k\\sigma$ for $N(\\mu,\\sigma^2)$`)\n")
        f.write(f"export const binomialPoissonPlot = fig({js_str(binom_pois)}, String.raw`Poisson($\\lambda=np=3.2$) closely matches Binomial($n=40, p=0.08$) when $n$ is large and $p$ is small`)\n")
        f.write(f"export const regressionScatter = fig({js_str(reg_scatter)}, String.raw`Pearson correlation $r\\in[-1,1]$ measures strength & direction of linear association; OLS line minimizes $\\sum(y_i-\\hat y_i)^2$`)\n")
    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
