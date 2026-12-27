import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Distribution-free inference for IIT JAM MS: Sign & Wilcoxon signed-rank tests, Mann-Whitney U, empirical CDF & Kolmogorov-Smirnov, Kruskal-Wallis, Spearman rank correlation, runs test for randomness, and chi-square goodness-of-fit / independence.',
  refs: ['Gibbons & Chakraborti, Nonparametric Statistical Inference', 'Rohatgi & Saleh, An Introduction to Probability and Statistics', 'IIT JAM MS Official PYQs (2016–2026)'],
  scope: 'Sign test, Wilcoxon signed-rank test, Mann-Whitney U / Wilcoxon rank-sum test, empirical CDF & Kolmogorov-Smirnov (1- & 2-sample) test, Kruskal-Wallis H test, Spearman rank correlation, Wald-Wolfowitz runs test, chi-square goodness-of-fit & independence',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '4 tagged (rising: 3 in 2026)'],
  ['Weightage', 'High-yield 2–4 marks (MCQ + NAT)'],
  ['Focus', 'Sign test, Runs test, Mann-Whitney, KS'],
  ['Traps', 'Ties, continuity correction, D+ vs D−'],
])}

${MAP('Big-Picture Map of Nonparametric Tests', `<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <defs>
    <marker id="jnp-arr" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <path d="M0,0 L6,3 L0,6 Z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="235" y="10" width="210" height="32" rx="8" fill="#1e293b"/>
  <text x="340" y="30" text-anchor="middle" fill="#ffffff" font-size="11.5" font-weight="700">Nonparametric (Distribution-Free) Tests</text>

  <line x1="270" y1="42" x2="72" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#jnp-arr)"/>
  <line x1="305" y1="42" x2="206" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#jnp-arr)"/>
  <line x1="340" y1="42" x2="340" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#jnp-arr)"/>
  <line x1="375" y1="42" x2="474" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#jnp-arr)"/>
  <line x1="410" y1="42" x2="608" y2="70" stroke="#475569" stroke-width="1.3" marker-end="url(#jnp-arr)"/>

  <rect x="10" y="72" width="124" height="96" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="72" y="90" text-anchor="middle" fill="#1d4ed8" font-size="10.5" font-weight="700">1-Sample / Paired</text>
  <text x="72" y="109" text-anchor="middle" fill="#1e293b" font-size="9.5">• Sign Test (median)</text>
  <text x="72" y="125" text-anchor="middle" fill="#1e293b" font-size="9.5">• Wilcoxon Signed-</text>
  <text x="72" y="137" text-anchor="middle" fill="#1e293b" font-size="9.5">Rank (symmetric)</text>
  <text x="72" y="155" text-anchor="middle" fill="#475569" font-size="8.5">H₀: M = M₀</text>

  <rect x="144" y="72" width="124" height="96" rx="7" fill="#ecfdf5" stroke="#10b981" stroke-width="1.2"/>
  <text x="206" y="90" text-anchor="middle" fill="#047857" font-size="10.5" font-weight="700">2-Sample Indep.</text>
  <text x="206" y="110" text-anchor="middle" fill="#1e293b" font-size="9.5">• Mann-Whitney U</text>
  <text x="206" y="126" text-anchor="middle" fill="#1e293b" font-size="9.5">• Wilcoxon Rank-Sum</text>
  <text x="206" y="142" text-anchor="middle" fill="#1e293b" font-size="9.5">• 2-Sample KS Test</text>
  <text x="206" y="158" text-anchor="middle" fill="#475569" font-size="8.5">H₀: F(x) = G(x)</text>

  <rect x="278" y="72" width="124" height="96" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.2"/>
  <text x="340" y="90" text-anchor="middle" fill="#b45309" font-size="10.5" font-weight="700">k-Sample &amp; Corr.</text>
  <text x="340" y="110" text-anchor="middle" fill="#1e293b" font-size="9.5">• Kruskal-Wallis H</text>
  <text x="340" y="124" text-anchor="middle" fill="#475569" font-size="8.5">(1-way ANOVA alt.)</text>
  <text x="340" y="142" text-anchor="middle" fill="#1e293b" font-size="9.5">• Spearman ρₛ</text>
  <text x="340" y="156" text-anchor="middle" fill="#475569" font-size="8.5">(monotonic assoc.)</text>

  <rect x="412" y="72" width="124" height="96" rx="7" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.2"/>
  <text x="474" y="90" text-anchor="middle" fill="#7e22ce" font-size="10.5" font-weight="700">Randomness</text>
  <text x="474" y="112" text-anchor="middle" fill="#1e293b" font-size="9.5">• Wald-Wolfowitz</text>
  <text x="474" y="126" text-anchor="middle" fill="#1e293b" font-size="9.5">Runs Test (R)</text>
  <text x="474" y="144" text-anchor="middle" fill="#475569" font-size="8.5">H₀: sequence is</text>
  <text x="474" y="156" text-anchor="middle" fill="#475569" font-size="8.5">i.i.d. / random</text>

  <rect x="546" y="72" width="124" height="96" rx="7" fill="#fef2f2" stroke="#ef4444" stroke-width="1.2"/>
  <text x="608" y="90" text-anchor="middle" fill="#b91c1c" font-size="10.5" font-weight="700">Goodness-of-Fit</text>
  <text x="608" y="110" text-anchor="middle" fill="#1e293b" font-size="9.5">• 1-Sample KS (Dₙ)</text>
  <text x="608" y="126" text-anchor="middle" fill="#1e293b" font-size="9.5">• Chi-Square GoF</text>
  <text x="608" y="142" text-anchor="middle" fill="#1e293b" font-size="9.5">• Chi-Square Indep.</text>
  <text x="608" y="158" text-anchor="middle" fill="#475569" font-size="8.5">H₀: F = F₀ / indep.</text>
</svg>`, 'Every nonparametric procedure replaces parametric assumptions (normality, equal variance) with signs, ranks, empirical CDFs, runs, or cell counts.')}

<h3 data-sec="1. Foundations: Parametric vs Nonparametric">1. Foundations: Parametric vs Nonparametric</h3>
${DEF('Distribution-Free Test', 'A statistical test is <b>distribution-free</b> (nonparametric) if the null distribution of its test statistic does <i>not</i> depend on the functional form of the underlying population CDF $F(x)$ (usually assuming only continuity of $F$ to prevent ties).')}

${T(['Feature', 'Parametric Test (t, F, z)', 'Nonparametric Test'], [
  ['Assumption on $F$', 'Specific family (e.g., Normal $N(\\mu, \\sigma^2)$)', 'Minimal (continuous, sometimes symmetric)'],
  ['Typical parameter', 'Mean $\\mu$, variance $\\sigma^2$', 'Median $M$, full CDF $F(x)$, location shift $\\Delta$'],
  ['Data type', 'Interval / Ratio', 'Nominal, Ordinal, Interval, or Ratio'],
  ['Outlier robustness', 'Low (sensitive to heavy tails)', 'High (uses signs or ranks)'],
  ['Small-sample exact dist.', 'Derived from normality', 'Combinatorial / Binomial / Permutations'],
  ['Asymptotic efficiency', 'Optimal (ARE $= 1$) under normality', 'Sign: $2/\\pi \\approx 0.637$; Wilcoxon/MWU: $3/\\pi \\approx 0.955$'],
])}

${key('The <b>Pitman Asymptotic Relative Efficiency (ARE)</b> of both the Wilcoxon signed-rank test and Mann-Whitney U test relative to the t-test under normality is $3/\\pi \\approx 0.955$, and can be <b>greater than 1</b> (even $\\infty$) for heavy-tailed distributions like Laplace or Cauchy.')}

<h3 data-sec="2. Sign Test (One-Sample & Paired)">2. Sign Test (One-Sample &amp; Paired)</h3>
${C('Given a random sample $X_1, \\dots, X_n$ from a continuous distribution with median $M$, we test $H_0: M = M_0$ by counting how many observations lie strictly above $M_0$. If $X_i = M_0$ (a tie), it is <b>discarded</b> and $n$ is reduced to the number of non-zero differences.')}

${bento(
  span(6, F('Sign Test Statistic', '$$S_+ = \\sum_{i=1}^{n} \\mathbf{1}(X_i > M_0)$$', 'Under $H_0: M = M_0$, $S_+ \\sim \\text{Bin}(n, 1/2)$')),
  span(6, F('Large-Sample Normal Approx.', '$$Z = \\frac{S_+ - n/2}{\\sqrt{n/4}} \\xrightarrow{d} N(0, 1)$$', 'With continuity correction: use $S_+ \\pm 0.5$')),
)}

${T(['Alternative $H_1$', 'Rejection Region (exact)', 'p-value for observed $s$'], [
  ['$H_1: M > M_0$ (upper)', '$S_+ \\ge c$', '$P_{H_0}(S_+ \\ge s) = \\sum_{k=s}^{n} \\binom{n}{k} 2^{-n}$'],
  ['$H_1: M < M_0$ (lower)', '$S_+ \\le c$', '$P_{H_0}(S_+ \\le s) = \\sum_{k=0}^{s} \\binom{n}{k} 2^{-n}$'],
  ['$H_1: M \\neq M_0$ (two-sided)', '$S_+ \\le c_1$ or $S_+ \\ge c_2$', '$2 \\min\\{P(S_+ \\le s),\\, P(S_+ \\ge s)\\}$'],
])}

${C('<b>Paired Sign Test:</b> For paired observations $(X_i, Y_i)$, define differences $D_i = X_i - Y_i$ and test $H_0: M_D = 0$ using $S_+ = \\sum \\mathbf{1}(D_i > 0)$. Under $H_0$, $P(X_i > Y_i) = 1/2$ regardless of whether $D_i$ is symmetric.')}

${trap('In the Sign Test, magnitude is <b>completely ignored</b>. For example, $+0.01$ and $+100$ both contribute $+1$ to $S_+$. Also never forget to drop zeros ($X_i = M_0$) and reduce $n$ before computing binomial probabilities.')}

<h3 data-sec="3. Wilcoxon Signed-Rank Test">3. Wilcoxon Signed-Rank Test</h3>
${C('The Sign Test ignores magnitudes. The <b>Wilcoxon Signed-Rank Test</b> uses both signs and ranks of $|X_i - M_0|$, making it much more powerful when the underlying distribution is <b>symmetric</b> about $M_0$.')}

<svg viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="140" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="20" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Sign Test vs Wilcoxon Signed-Rank Test Around M₀ = 0</text>
  <!-- Number line -->
  <line x1="60" y1="78" x2="620" y2="78" stroke="#64748b" stroke-width="1.5"/>
  <line x1="340" y1="54" x2="340" y2="102" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2"/>
  <text x="340" y="118" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">M₀ = 0</text>
  <!-- Points: -1.8, -0.4, +0.2, +0.9, +1.3, +2.4 -->
  <circle cx="150" cy="78" r="5" fill="#2563eb"/>
  <text x="150" y="47" text-anchor="middle" fill="#1e40af" font-size="9">−1.8</text>
  <text x="150" y="61" text-anchor="middle" fill="#64748b" font-size="8.5">sign: − | rank 5</text>

  <circle cx="290" cy="78" r="5" fill="#2563eb"/>
  <text x="290" y="47" text-anchor="middle" fill="#1e40af" font-size="9">−0.4</text>
  <text x="290" y="61" text-anchor="middle" fill="#64748b" font-size="8.5">sign: − | rank 2</text>

  <circle cx="366" cy="78" r="5" fill="#059669"/>
  <text x="366" y="47" text-anchor="middle" fill="#047857" font-size="9">+0.2</text>
  <text x="366" y="61" text-anchor="middle" fill="#64748b" font-size="8.5">sign: + | r₁</text>

  <circle cx="430" cy="78" r="5" fill="#059669"/>
  <text x="430" y="47" text-anchor="middle" fill="#047857" font-size="9">+0.9</text>
  <text x="430" y="61" text-anchor="middle" fill="#64748b" font-size="8.5">sign: + | r₃</text>

  <circle cx="482" cy="78" r="5" fill="#059669"/>
  <text x="482" y="47" text-anchor="middle" fill="#047857" font-size="9">+1.3</text>
  <text x="482" y="61" text-anchor="middle" fill="#64748b" font-size="8.5">sign: + | r₄</text>

  <circle cx="575" cy="78" r="5" fill="#059669"/>
  <text x="575" y="47" text-anchor="middle" fill="#047857" font-size="9">+2.4</text>
  <text x="575" y="61" text-anchor="middle" fill="#64748b" font-size="8.5">sign: + | rank 6</text>

  <text x="340" y="133" text-anchor="middle" fill="#475569" font-size="9.2">Sign Test: S+ = 4 (ignores distance)   |   Wilcoxon: W+ = 1 + 3 + 4 + 6 = 14,  W− = 2 + 5 = 7  (check: W+ + W− = 6×7/2 = 21)</text>
</svg>

${STEPS([
  'Compute differences $D_i = X_i - M_0$. Drop any $D_i = 0$ and update effective sample size $n$.',
  'Rank the absolute values $|D_1|, \\dots, |D_n|$ from $1$ (smallest) to $n$ (largest). Assign <b>mid-ranks (average ranks)</b> to ties.',
  'Attach the original sign of $D_i$ to each rank $R_i$.',
  'Compute $W^+ = \\sum_{D_i > 0} R_i$ and $W^- = \\sum_{D_i < 0} R_i$. Verify $W^+ + W^- = \\frac{n(n+1)}{2}$.',
])}

${bento(
  span(6, F('Mean & Variance under H₀', '$$E(W^+) = \\frac{n(n+1)}{4}, \\qquad \\text{Var}(W^+) = \\frac{n(n+1)(2n+1)}{24}$$', 'Exact symmetry required around $M_0$')),
  span(6, F('Tie Correction for Variance', '$$\\text{Var}_{\\text{tied}}(W^+) = \\frac{n(n+1)(2n+1)}{24} - \\frac{\\sum_{j} (t_j^3 - t_j)}{48}$$', '$t_j =$ size of $j$-th tie group in $|D_i|$')),
)}

${VS('Sign Test', 'Requires NO symmetry assumption. Only needs continuity around $M_0$. Less powerful for symmetric data (ARE $= 0.637$ vs t-test).', 'Wilcoxon Signed-Rank Test', 'Requires <b>symmetry</b> of $F(x)$ about $M_0$ (for $W^+$ to be distribution-free). Uses rank magnitudes (ARE $= 0.955$ vs t-test).')}

<h3 data-sec="4. Mann-Whitney U / Wilcoxon Rank-Sum Test">4. Mann-Whitney U / Wilcoxon Rank-Sum Test</h3>
${C('For two <b>independent</b> random samples $X_1, \\dots, X_{n_1} \\sim F$ and $Y_1, \\dots, Y_{n_2} \\sim G$ with total $N = n_1 + n_2$, we test $H_0: F(x) = G(x)$ for all $x$ against a location-shift alternative $H_1: G(x) = F(x - \\Delta)$ with $\\Delta \\neq 0$ (or $>0$, $<0$).')}

<svg viewBox="0 0 680 128" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="128" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="19" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Pooling &amp; Ranking Two Independent Samples (n₁ = 4, n₂ = 4)</text>
  <text x="155" y="42" text-anchor="middle" fill="#1d4ed8" font-size="9.5" font-weight="700">Sample X (Brand B)</text>
  <text x="525" y="42" text-anchor="middle" fill="#047857" font-size="9.5" font-weight="700">Sample Y (Brand A)</text>

  <!-- Pooled sorted axis -->
  <rect x="42" y="54" width="66" height="28" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="75" y="72" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="600">X: r=1</text>

  <rect x="118" y="54" width="66" height="28" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="151" y="72" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="600">X: r=2</text>

  <rect x="194" y="54" width="66" height="28" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="227" y="72" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="600">X: r=3</text>

  <rect x="270" y="54" width="66" height="28" rx="5" fill="#d1fae5" stroke="#059669"/>
  <text x="303" y="72" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="600">Y: r=4</text>

  <rect x="346" y="54" width="66" height="28" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="379" y="72" text-anchor="middle" fill="#1e3a8a" font-size="9.5" font-weight="600">X: r=5</text>

  <rect x="422" y="54" width="66" height="28" rx="5" fill="#d1fae5" stroke="#059669"/>
  <text x="455" y="72" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="600">Y: r=6</text>

  <rect x="498" y="54" width="66" height="28" rx="5" fill="#d1fae5" stroke="#059669"/>
  <text x="531" y="72" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="600">Y: r=7</text>

  <rect x="574" y="54" width="66" height="28" rx="5" fill="#d1fae5" stroke="#059669"/>
  <text x="607" y="72" text-anchor="middle" fill="#065f46" font-size="9.5" font-weight="600">Y: r=8</text>

  <text x="340" y="106" text-anchor="middle" fill="#334155" font-size="9.5">R₁ = 1+2+3+5 = 11  ⇒  U₁ = 11 − 4(5)/2 = 1   |   R₂ = 4+6+7+8 = 25  ⇒  U₂ = 25 − 4(5)/2 = 15</text>
  <text x="340" y="120" text-anchor="middle" fill="#64748b" font-size="8.7">Identity check: U₁ + U₂ = 1 + 15 = 16 = n₁n₂</text>
</svg>

${bento(
  span(6, F('U-Statistic from Rank Sums', '$$U_1 = R_1 - \\frac{n_1(n_1+1)}{2}, \\quad U_2 = R_2 - \\frac{n_2(n_2+1)}{2}$$', '$U_1 + U_2 = n_1 n_2$ always holds')),
  span(6, F('Pairwise Count Definition', '$$U = \\sum_{i=1}^{n_1}\\sum_{j=1}^{n_2} \\mathbf{1}(Y_j > X_i)$$', 'Counts pairs $(X_i, Y_j)$ where $Y_j$ beats $X_i$')),
  span(6, F('Null Mean & Variance', '$$E(U) = \\frac{n_1 n_2}{2}, \\quad \\text{Var}(U) = \\frac{n_1 n_2 (n_1 + n_2 + 1)}{12}$$', 'Same variance for rank sum $R_1$')),
  span(6, F('Tie Correction for Var(U)', '$$\\text{Var}_{\\text{tied}}(U) = \\frac{n_1 n_2}{12}\\left[N+1 - \\frac{\\sum_j (t_j^3 - t_j)}{N(N-1)}\\right]$$', '$N = n_1 + n_2$, $t_j =$ tie group size')),
)}

${key('The <b>Wilcoxon Rank-Sum test</b> ($R_1$) and the <b>Mann-Whitney U test</b> ($U_1$) are mathematically identical: they differ only by the constant $\\frac{n_1(n_1+1)}{2}$, so $Z = \\frac{U_1 - E(U_1)}{\\sqrt{\\text{Var}(U_1)}} = \\frac{R_1 - E(R_1)}{\\sqrt{\\text{Var}(R_1)}}$.')}

<h3 data-sec="5. Empirical CDF & Kolmogorov-Smirnov (KS) Test">5. Empirical CDF &amp; Kolmogorov-Smirnov (KS) Test</h3>
${DEF('Empirical Distribution Function (ECDF)', 'For an i.i.d. sample $X_1, \\dots, X_n$ with order statistics $X_{(1)} \\le \\dots \\le X_{(n)}$, the empirical CDF is a right-continuous step function:<br>$$F_n(x) = \\frac{1}{n} \\sum_{i=1}^{n} \\mathbf{1}(X_i \\le x) = \\begin{cases} 0, & x < X_{(1)}, \\\\ k/n, & X_{(k)} \\le x < X_{(k+1)}, \\\\ 1, & x \\ge X_{(n)}. \\end{cases}$$')}

${bento(
  span(6, F('Pointwise Moments of ECDF', '$$E[F_n(x)] = F(x), \\qquad \\text{Var}[F_n(x)] = \\frac{F(x)(1-F(x))}{n}$$', '$nF_n(x) \\sim \\text{Bin}(n, F(x))$')),
  span(6, F('Glivenko-Cantelli Theorem', '$$\\sup_{x \\in \\mathbb{R}} |F_n(x) - F(x)| \\xrightarrow{\\text{a.s.}} 0 \\quad (n \\to \\infty)$$', 'Uniform almost-sure convergence')),
)}

<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="185" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="19" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">One-Sample Kolmogorov-Smirnov Statistic: Dₙ = sup |Fₙ(x) − F₀(x)|</text>
  <!-- Axes -->
  <line x1="80" y1="152" x2="610" y2="152" stroke="#475569" stroke-width="1.3"/>
  <line x1="80" y1="152" x2="80" y2="34" stroke="#475569" stroke-width="1.3"/>
  <text x="618" y="156" fill="#475569" font-size="10">x</text>
  <text x="64" y="38" fill="#475569" font-size="9.5">1.0</text>
  <text x="64" y="155" fill="#475569" font-size="9.5">0.0</text>
  <text x="64" y="96" fill="#475569" font-size="9.5">0.5</text>
  <line x1="76" y1="93" x2="84" y2="93" stroke="#475569" stroke-width="1"/>
  <line x1="76" y1="35" x2="84" y2="35" stroke="#475569" stroke-width="1"/>
  <!-- Theoretical smooth CDF F0(x) -->
  <path d="M80,152 C180,152 240,120 340,86 C440,52 510,36 600,35" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <text x="530" y="54" fill="#1d4ed8" font-size="10" font-weight="700">F₀(x) (theoretical)</text>
  <!-- Step function ECDF Fn(x) for n=4 -->
  <polyline points="80,152 170,152 170,123 265,123 265,93 320,93 320,64 460,64 460,35 600,35" fill="none" stroke="#0f172a" stroke-width="2"/>
  <circle cx="170" cy="123" r="3" fill="#0f172a"/>
  <circle cx="265" cy="93" r="3" fill="#0f172a"/>
  <circle cx="320" cy="64" r="3" fill="#0f172a"/>
  <circle cx="460" cy="35" r="3" fill="#0f172a"/>
  <text x="195" y="116" fill="#0f172a" font-size="9.5" font-weight="600">Fₙ(x) step</text>
  <!-- D+ max vertical arrow at x=320 (right after jump to 0.75) -->
  <line x1="320" y1="64" x2="320" y2="92" stroke="#dc2626" stroke-width="2.2"/>
  <circle cx="320" cy="64" r="3.5" fill="#dc2626"/>
  <circle cx="320" cy="92" r="3.5" fill="#dc2626"/>
  <rect x="330" y="68" width="128" height="20" rx="4" fill="#fee2e2" stroke="#ef4444"/>
  <text x="394" y="82" text-anchor="middle" fill="#b91c1c" font-size="9.5" font-weight="700">Dₙ = sup |Fₙ(x) − F₀(x)|</text>
  <!-- Labels -->
  <text x="340" y="172" text-anchor="middle" fill="#475569" font-size="9.2">Always check BOTH before the jump (i−1)/n and after the jump i/n at every order statistic X₍ᵢ₎</text>
</svg>

${bento(
  span(6, F('One-Sample KS Statistic', '$$D_n = \\max(D_n^+, D_n^-), \\quad D_n^+ = \\max_i\\left(\\frac{i}{n} - F_0(X_{(i)})\\right)$$', 'And $D_n^- = \\max_i\\left(F_0(X_{(i)}) - \\frac{i-1}{n}\\right)$')),
  span(6, F('Two-Sample KS Statistic', '$$D_{n_1,n_2} = \\sup_{x \\in \\mathbb{R}} |F_{n_1}(x) - G_{n_2}(x)|$$', 'Tests $H_0: F(x) = G(x)$ for all $x$')),
)}

${trap('Computing only $|i/n - F_0(X_{(i)})|$ is a classic JAM trap! Because $F_n(x)$ jumps at $X_{(i)}$, the supremum can occur just to the <b>left</b> of $X_{(i)}$, where $F_n(X_{(i)}-) = (i-1)/n$. Always compute both $D_n^+$ and $D_n^-$.')}

<h3 data-sec="6. Wald-Wolfowitz Runs Test for Randomness">6. Wald-Wolfowitz Runs Test for Randomness</h3>
${DEF('Run', 'A <b>run</b> is a maximal consecutive sequence of identical symbols (e.g., all $+$ or all $-$, all heads or all tails). Let $n_1$ be the count of the first symbol, $n_2$ the count of the second symbol ($N = n_1 + n_2$), and $R$ the total number of runs.')}

<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="120" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="19" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Counting Runs on JAM MS 2026 Q28 AQI Sequence (16 days)</text>
  <!-- 8 runs: [++] [-] [+] [---] [+++] [----] [+] [-] -->
  <rect x="28" y="34" width="70" height="32" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="63" y="55" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="700">+ +</text>
  <text x="63" y="82" text-anchor="middle" fill="#475569" font-size="9">Run 1</text>

  <rect x="108" y="34" width="40" height="32" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="128" y="55" text-anchor="middle" fill="#991b1b" font-size="14" font-weight="700">−</text>
  <text x="128" y="82" text-anchor="middle" fill="#475569" font-size="9">Run 2</text>

  <rect x="158" y="34" width="40" height="32" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="178" y="55" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="700">+</text>
  <text x="178" y="82" text-anchor="middle" fill="#475569" font-size="9">Run 3</text>

  <rect x="208" y="34" width="96" height="32" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="256" y="55" text-anchor="middle" fill="#991b1b" font-size="14" font-weight="700">− − −</text>
  <text x="256" y="82" text-anchor="middle" fill="#475569" font-size="9">Run 4</text>

  <rect x="314" y="34" width="96" height="32" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="362" y="55" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="700">+ + +</text>
  <text x="362" y="82" text-anchor="middle" fill="#475569" font-size="9">Run 5</text>

  <rect x="420" y="34" width="128" height="32" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="484" y="55" text-anchor="middle" fill="#991b1b" font-size="14" font-weight="700">− − − −</text>
  <text x="484" y="82" text-anchor="middle" fill="#475569" font-size="9">Run 6</text>

  <rect x="558" y="34" width="40" height="32" rx="5" fill="#dbeafe" stroke="#2563eb"/>
  <text x="578" y="55" text-anchor="middle" fill="#1e3a8a" font-size="14" font-weight="700">+</text>
  <text x="578" y="82" text-anchor="middle" fill="#475569" font-size="9">Run 7</text>

  <rect x="608" y="34" width="40" height="32" rx="5" fill="#fee2e2" stroke="#dc2626"/>
  <text x="628" y="55" text-anchor="middle" fill="#991b1b" font-size="14" font-weight="700">−</text>
  <text x="628" y="82" text-anchor="middle" fill="#475569" font-size="9">Run 8</text>

  <text x="340" y="106" text-anchor="middle" fill="#334155" font-size="9.5" font-weight="600">n₁ (+) = 7,   n₂ (−) = 9,   N = 16,   Total runs R = 8   |   E(R) = 1 + 2(7)(9)/16 = 8.875</text>
</svg>

${bento(
  span(6, F('Expected Number of Runs', '$$E(R) = \\frac{2n_1 n_2}{n_1 + n_2} + 1$$', 'Under $H_0$: random ordering')),
  span(6, F('Variance of Runs', '$$\\text{Var}(R) = \\frac{2n_1 n_2(2n_1 n_2 - n_1 - n_2)}{(n_1 + n_2)^2 (n_1 + n_2 - 1)}$$', 'Large-sample: $Z = \\frac{R - E(R)}{\\sqrt{\\text{Var}(R)}} \\sim N(0,1)$')),
)}

${PTS('Interpreting Runs Test Results', [
  '<b>Too few runs</b> ($R$ small, $Z \\ll 0$): indicates <b>clustering / positive autocorrelation / trend</b>.',
  '<b>Too many runs</b> ($R$ large, $Z \\gg 0$): indicates <b>systematic alternation / negative autocorrelation</b>.',
  '<b>Exact probabilities (small $n_1, n_2$):</b> Total permutations $= \\binom{n_1+n_2}{n_1}$. For even $R = 2k$: $P(R=2k) = \\frac{2\\binom{n_1-1}{k-1}\\binom{n_2-1}{k-1}}{\\binom{n_1+n_2}{n_1}}$. For odd $R = 2k+1$: $P(R=2k+1) = \\frac{\\binom{n_1-1}{k}\\binom{n_2-1}{k-1} + \\binom{n_1-1}{k-1}\\binom{n_2-1}{k}}{\\binom{n_1+n_2}{n_1}}$.',
])}

<h3 data-sec="7. Kruskal-Wallis Test & Spearman Rank Correlation">7. Kruskal-Wallis Test &amp; Spearman Rank Correlation</h3>
${C('<b>Kruskal-Wallis H Test:</b> Extends Mann-Whitney U to $k \\ge 3$ independent groups with sizes $n_1, \\dots, n_k$ ($N = \\sum n_i$). Pool all $N$ observations, assign ranks $1$ to $N$ (mid-ranks for ties), and let $R_i$ be the rank sum of group $i$.')}

${bento(
  span(6, F('Kruskal-Wallis H Statistic', '$$H = \\frac{12}{N(N+1)} \\sum_{i=1}^{k} \\frac{R_i^2}{n_i} - 3(N+1)$$', 'Asymptotically $H \\sim \\chi^2_{k-1}$ under $H_0$')),
  span(6, F('Spearman Rank Correlation ρₛ', '$$r_s = 1 - \\frac{6\\sum_{i=1}^{n} d_i^2}{n(n^2 - 1)}$$', '$d_i = \\text{rank}(X_i) - \\text{rank}(Y_i)$, no ties')),
)}

<svg viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif">
  <rect x="0" y="0" width="680" height="120" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <!-- Panel 1: r_s = +1 monotonic -->
  <text x="115" y="20" text-anchor="middle" fill="#047857" font-size="10" font-weight="700">Monotonic Incr. (rₛ = +1)</text>
  <line x1="45" y1="95" x2="185" y2="95" stroke="#64748b" stroke-width="1.2"/>
  <line x1="45" y1="95" x2="45" y2="30" stroke="#64748b" stroke-width="1.2"/>
  <path d="M55,90 Q120,86 175,36" fill="none" stroke="#10b981" stroke-width="1.8" stroke-dasharray="3,2"/>
  <circle cx="58" cy="89" r="3.5" fill="#059669"/>
  <circle cx="92" cy="85" r="3.5" fill="#059669"/>
  <circle cx="128" cy="74" r="3.5" fill="#059669"/>
  <circle cx="155" cy="56" r="3.5" fill="#059669"/>
  <circle cx="174" cy="37" r="3.5" fill="#059669"/>
  <text x="115" y="110" text-anchor="middle" fill="#475569" font-size="8.5">Pearson r &lt; 1, but rₛ = +1</text>

  <!-- Panel 2: r_s = -1 monotonic -->
  <text x="340" y="20" text-anchor="middle" fill="#b91c1c" font-size="10" font-weight="700">Monotonic Decr. (rₛ = −1)</text>
  <line x1="270" y1="95" x2="410" y2="95" stroke="#64748b" stroke-width="1.2"/>
  <line x1="270" y1="95" x2="270" y2="30" stroke="#64748b" stroke-width="1.2"/>
  <circle cx="285" cy="38" r="3.5" fill="#dc2626"/>
  <circle cx="315" cy="52" r="3.5" fill="#dc2626"/>
  <circle cx="345" cy="68" r="3.5" fill="#dc2626"/>
  <circle cx="375" cy="81" r="3.5" fill="#dc2626"/>
  <circle cx="400" cy="90" r="3.5" fill="#dc2626"/>
  <text x="340" y="110" text-anchor="middle" fill="#475569" font-size="8.5">Perfect reverse rank order</text>

  <!-- Panel 3: Kruskal-Wallis -->
  <text x="565" y="20" text-anchor="middle" fill="#b45309" font-size="10" font-weight="700">Kruskal-Wallis (k = 3 groups)</text>
  <rect x="495" y="68" width="32" height="26" rx="4" fill="#dbeafe" stroke="#2563eb"/>
  <text x="511" y="85" text-anchor="middle" fill="#1e3a8a" font-size="9" font-weight="600">G1</text>
  <rect x="548" y="50" width="32" height="44" rx="4" fill="#d1fae5" stroke="#059669"/>
  <text x="564" y="76" text-anchor="middle" fill="#065f46" font-size="9" font-weight="600">G2</text>
  <rect x="601" y="34" width="32" height="60" rx="4" fill="#fef3c7" stroke="#d97706"/>
  <text x="617" y="68" text-anchor="middle" fill="#92400e" font-size="9" font-weight="600">G3</text>
  <line x1="482" y1="95" x2="645" y2="95" stroke="#64748b" stroke-width="1.2"/>
  <text x="565" y="110" text-anchor="middle" fill="#475569" font-size="8.5">Large H ⇒ reject equal medians</text>
</svg>

<h3 data-sec="8. Chi-Square Goodness-of-Fit & Independence">8. Chi-Square Goodness-of-Fit &amp; Independence</h3>
${C('Pearson’s chi-square tests operate on categorical cell counts (observed $O_i$ vs expected $E_i$). Rule of thumb: require $E_i \\ge 5$ in each cell; pool adjacent cells if needed.')}

${bento(
  span(6, F('Chi-Square Goodness-of-Fit', '$$\\chi^2 = \\sum_{i=1}^{k} \\frac{(O_i - E_i)^2}{E_i} \\xrightarrow{d} \\chi^2_{k - 1 - p}$$', '$p =$ number of parameters estimated from data')),
  span(6, F('Chi-Square Test of Independence', '$$\\chi^2 = \\sum_{i=1}^{r}\\sum_{j=1}^{c} \\frac{(O_{ij} - E_{ij})^2}{E_{ij}}, \\quad E_{ij} = \\frac{R_i C_j}{N}$$', 'Degrees of freedom: $(r - 1)(c - 1)$')),
)}

${T(['Test', 'Null Hypothesis $H_0$', 'Statistic', 'df / Null Distribution'], [
  ['Chi-square GoF', '$p_i = p_{i0}$ ($i=1,\\dots,k$)', '$\\sum (O_i - E_i)^2/E_i$', '$\\chi^2_{k-1-p}$'],
  ['Chi-square Indep.', 'Row & col factors indep.', '$\\sum (O_{ij} - E_{ij})^2/E_{ij}$', '$\\chi^2_{(r-1)(c-1)}$'],
  ['Chi-square Homog.', 'Same dist. across $r$ pops.', '$\\sum (O_{ij} - E_{ij})^2/E_{ij}$', '$\\chi^2_{(r-1)(c-1)}$'],
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Sign Test (JAM MS 2026 Q59 archetype)',
  'A random sample of size $n=9$ from a continuous distribution is: $1.00, -0.01, 0.70, 0.25, -1.00, 1.20, -0.33, 0.68, -2.00$. To test $H_0: M = 0$ vs $H_1: M > 0$ using the sign test, find the test statistic $S_+$ and exact $p$-value.',
  'Count positive observations: $1.00, 0.70, 0.25, 1.20, 0.68 \\Rightarrow S_+ = 5$. Negative: $4$. No zeros, so $n=9$.<br>Under $H_0$, $S_+ \\sim \\text{Bin}(9, 1/2)$.<br>$$p\\text{-value} = P(S_+ \\ge 5) = \\frac{\\binom{9}{5}+\\binom{9}{6}+\\binom{9}{7}+\\binom{9}{8}+\\binom{9}{9}}{2^9} = \\frac{126+84+36+9+1}{512} = \\frac{256}{512} = 0.50.$$')}

${ex('2. Runs Test for Randomness (JAM MS 2026 Q28)',
  'The recorded AQI relative to historical average for 16 consecutive days is: $+\\,+\\,-\\,+\\,-\\,-\\,-\\,+\\,+\\,+\\,-\\,-\\,-\\,-\\,+\\,-$. Find the total number of runs $R$, $E(R)$, and $\\text{Var}(R)$ under $H_0$ of randomness.',
  'Group consecutive identical symbols: $(++)\\,(-)\\,(+)\\,(---)\\,(+++)\\,(----)\\,(+)\\,(-)$.<br>Thus $R = 8$, with $n_1(+) = 7$ and $n_2(-) = 9$ ($N = 16$).<br>$$E(R) = \\frac{2(7)(9)}{16} + 1 = 7.875 + 1 = 8.875.$$<br>$$\\text{Var}(R) = \\frac{2(7)(9)(126 - 16)}{16^2 \\cdot 15} = \\frac{126 \\times 110}{3840} = \\frac{13860}{3840} \\approx 3.609.$$<br>$Z = (8 - 8.875)/\\sqrt{3.609} \\approx -0.46$ (fail to reject randomness).')}

${ex('3. Mann-Whitney U Test (JAM MS 2026 Q17 data)',
  'Battery lifetimes (months): Brand A = $\\{27, 28, 30, 32, 33\\}$, Brand B = $\\{17, 19, 20, 21, 23\\}$. Compute the Mann-Whitney statistic $U_A$ and verify $U_A + U_B = n_A n_B$.',
  'All 5 values of Brand B are strictly smaller than all 5 values of Brand A.<br>Pooled ranks: Brand B gets ranks $1, 2, 3, 4, 5 \\Rightarrow R_B = 15$; Brand A gets ranks $6, 7, 8, 9, 10 \\Rightarrow R_A = 40$.<br>$$U_B = 15 - \\frac{5\\cdot 6}{2} = 0, \\qquad U_A = 40 - \\frac{5\\cdot 6}{2} = 25.$$<br>Check: $U_A + U_B = 25 + 0 = 25 = 5 \\times 5$. Maximum possible separation.')}

${ex('4. Wilcoxon Signed-Rank Test (Tied Differences)',
  'For paired differences $D = \\{+2, -2, +4, +6, 0, -1\\}$, compute $W^+$ and $E(W^+)$ under $H_0: M_D = 0$.',
  'Drop $0 \\Rightarrow n = 5$. Remaining $|D|$ sorted: $1, 2, 2, 4, 6$.<br>Assign ranks (mid-rank $2.5$ for tied $2$s): $|-1|\\to 1$, $|-2|\\to 2.5$, $|+2|\\to 2.5$, $|+4|\\to 4$, $|+6|\\to 5$.<br>$$W^+ = 2.5 + 4 + 5 = 11.5, \\qquad W^- = 1 + 2.5 = 3.5 \\quad (11.5 + 3.5 = 15 = 5\\cdot 6/2).$$<br>$$E(W^+) = \\frac{5(6)}{4} = 7.5.$$')}

${ex('5. One-Sample Kolmogorov-Smirnov Test',
  'A sample of size $n=3$ is $\\{0.1, 0.4, 0.9\\}$. Test $H_0: X \\sim \\text{Uniform}(0,1)$ by computing $D_3$.',
  'Since $F_0(x) = x$ on $[0,1]$, $F_0(X_{(i)}) = 0.1, 0.4, 0.9$.<br>• $D_3^+ = \\max\\left(\\frac{1}{3}-0.1,\\, \\frac{2}{3}-0.4,\\, \\frac{3}{3}-0.9\\right) = \\max(0.233,\\, 0.267,\\, 0.100) = 0.267$.<br>• $D_3^- = \\max\\left(0.1-0,\\, 0.4-\\frac{1}{3},\\, 0.9-\\frac{2}{3}\\right) = \\max(0.100,\\, 0.067,\\, 0.233) = 0.233$.<br>Therefore $D_3 = \\max(0.267, 0.233) = 0.267$.')}

${ex('6. Spearman Rank Correlation & Chi-Square GoF',
  'Five students have ranks $X=(1,2,3,4,5)$ and $Y=(2,1,4,3,5)$. Find $r_s$.',
  'Differences $d_i = X_i - Y_i = (-1, 1, -1, 1, 0) \\Rightarrow \\sum d_i^2 = 1+1+1+1+0 = 4$.<br>$$r_s = 1 - \\frac{6(4)}{5(25-1)} = 1 - \\frac{24}{120} = 1 - 0.2 = 0.8.$$')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the IIT JAM MS exam hall', [
  '<b>Sign Test:</b> Drop zeros ($X_i = M_0$), reduce $n$, and use $\\text{Bin}(n, 1/2)$ for exact p-values.',
  '<b>Wilcoxon Signed-Rank:</b> Always verify $W^+ + W^- = n(n+1)/2$. Remember symmetry is required.',
  '<b>Mann-Whitney U:</b> Check $U_1 + U_2 = n_1 n_2$ and $E(U) = n_1 n_2 / 2$, $\\text{Var}(U) = n_1 n_2(N+1)/12$.',
  '<b>KS Statistic:</b> Compute BOTH $D_n^+ = \\max(i/n - F_0(X_{(i)}))$ AND $D_n^- = \\max(F_0(X_{(i)}) - (i-1)/n)$.',
  '<b>Runs Test:</b> Group maximal consecutive runs; memorize $E(R) = \\frac{2n_1 n_2}{N} + 1$.',
  '<b>Chi-Square:</b> Degrees of freedom = $k - 1 - p$ (GoF) and $(r-1)(c-1)$ (independence).',
])}
{{CTA}}`
