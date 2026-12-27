import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete SSC CGL Paper-II (Statistics) revision for Sampling Theory, Estimation, Hypothesis Testing & One-Way ANOVA.',
  refs: ['Gupta & Kapoor — Fundamentals of Applied Statistics', 'SSC CGL Tier-II Paper-II PYQs 2017–2026'],
  scope: 'Sampling Methods (93 PYQs), ANOVA (22 PYQs), Estimation (10 PYQs), Hypothesis Tests (5 PYQs), Sampling Distributions (5 PYQs)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '135 total (Sampling Methods 93 · ANOVA 22 · Estimation 10 · Hypothesis Tests 5 · Sampling Distributions 5)'],
  ['Focus', 'SRSWOR vs SRSWR & FPC, Standard Error (σ/√n), CI & MLE, Type I/II errors, z/t/χ²/F tests, One-Way ANOVA table'],
  ['Traps', 'Forgetting FPC for SRSWOR; dividing by √n instead of n; confusing df = k−1 vs N−k in ANOVA; reversing α and β']
])}

${MAP('Sampling & Inference Concept Map', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Concept map of sampling and statistical inference">
  <defs>
    <marker id="si-cmap-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="240" y="10" width="200" height="32" rx="6" fill="#0f172a"/>
  <text x="340" y="31" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="700" font-family="sans-serif">Population (N, μ, σ²)</text>

  <line x1="270" y1="42" x2="105" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#si-cmap-arr)"/>
  <line x1="320" y1="42" x2="265" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#si-cmap-arr)"/>
  <line x1="365" y1="42" x2="425" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#si-cmap-arr)"/>
  <line x1="415" y1="42" x2="575" y2="76" stroke="#475569" stroke-width="1.5" marker-end="url(#si-cmap-arr)"/>

  <rect x="20" y="78" width="160" height="58" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="100" y="99" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700" font-family="sans-serif">Sampling Methods</text>
  <text x="100" y="115" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">SRSWR, SRSWOR, FPC</text>
  <text x="100" y="128" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Stratified · Systematic · Cluster</text>

  <rect x="195" y="78" width="140" height="58" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="265" y="99" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700" font-family="sans-serif">Estimation</text>
  <text x="265" y="115" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">SE, Unbiasedness, MLE</text>
  <text x="265" y="128" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Confidence Intervals</text>

  <rect x="350" y="78" width="150" height="58" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
  <text x="425" y="99" text-anchor="middle" fill="#9a3412" font-size="11" font-weight="700" font-family="sans-serif">Hypothesis Testing</text>
  <text x="425" y="115" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Type I (α), Type II (β)</text>
  <text x="425" y="128" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">z, t, χ² and F-tests</text>

  <rect x="515" y="78" width="145" height="58" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.4"/>
  <text x="587" y="99" text-anchor="middle" fill="#4c1d95" font-size="11" font-weight="700" font-family="sans-serif">One-Way ANOVA</text>
  <text x="587" y="115" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">TSS = SST + SSE</text>
  <text x="587" y="128" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">F = MST / MSE</text>
</svg>`, 'Big-picture flow from population parameters to sampling, estimation, hypothesis testing, and ANOVA.')}

<h3 data-sec="Sampling Methods">1. Sampling Methods &amp; Efficiency</h3>
${C('Sampling Methods dominate SSC CGL Statistics (93 of 135 PYQs). Master the difference between <b>SRSWR</b> (with replacement, independent draws) and <b>SRSWOR</b> (without replacement, finite population correction FPC), plus when to pick Stratified, Systematic, or Cluster sampling.')}

${MAP('Probability Sampling Design Flow', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Flowchart for choosing a probability sampling method">
  <defs>
    <marker id="si-flow-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="12" y="34" width="120" height="48" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.4"/>
  <text x="72" y="55" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700" font-family="sans-serif">Homogeneous</text>
  <text x="72" y="69" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">SRSWR / SRSWOR</text>

  <line x1="132" y1="58" x2="178" y2="58" stroke="#64748b" stroke-width="1.5" marker-end="url(#si-flow-arr)"/>

  <rect x="180" y="34" width="136" height="48" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
  <text x="248" y="55" text-anchor="middle" fill="#1e3a8a" font-size="10.5" font-weight="700" font-family="sans-serif">Heterogeneous</text>
  <text x="248" y="69" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Stratified (homogeneous strata)</text>

  <line x1="316" y1="58" x2="362" y2="58" stroke="#64748b" stroke-width="1.5" marker-end="url(#si-flow-arr)"/>

  <rect x="364" y="34" width="136" height="48" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.4"/>
  <text x="432" y="55" text-anchor="middle" fill="#065f46" font-size="10.5" font-weight="700" font-family="sans-serif">Ordered List</text>
  <text x="432" y="69" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Systematic (every k-th unit)</text>

  <line x1="500" y1="58" x2="546" y2="58" stroke="#64748b" stroke-width="1.5" marker-end="url(#si-flow-arr)"/>

  <rect x="548" y="34" width="120" height="48" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
  <text x="608" y="55" text-anchor="middle" fill="#9a3412" font-size="10.5" font-weight="700" font-family="sans-serif">Spread Out</text>
  <text x="608" y="69" text-anchor="middle" fill="#334155" font-size="9.5" font-family="sans-serif">Cluster (groups)</text>
</svg>`, 'Quick decision guide: match the population structure to the optimal probability sampling method.')}

${bento(
  span(6, F('Variance of Mean (SRSWR)', '$V(\\bar{x})_{\\text{WR}} = \\frac{\\sigma^2}{n}$', 'With replacement; independent draws')),
  span(6, F('Variance of Mean (SRSWOR)', '$V(\\bar{x})_{\\text{WOR}} = \\frac{N-n}{N-1}\\cdot\\frac{\\sigma^2}{n}$', 'Includes FPC = (N−n)/(N−1)')),
  span(6, F('Efficiency: SRSWOR vs SRSWR', '$E = \\frac{V_{\\text{WR}}}{V_{\\text{WOR}}} = \\frac{N-1}{N-n} > 1$', 'SRSWOR is always more efficient')),
  span(6, F('Stratified Variance (Prop.)', '$V(\\bar{x}_{\\text{st}}) = \\sum W_h^2 \\frac{S_h^2}{n_h}$', 'Neyman: $n_h \\propto N_h S_h$'))
)}

${T(
  ['Method', 'Selection Rule', 'Best When', 'Key Formula / Fact'],
  [
    ['SRSWR', 'Every unit replaced before next draw', 'Small/infinite pop., theory proofs', 'Possible samples = $N^n$; $E(\\bar{x})=\\mu$'],
    ['SRSWOR', 'No unit selected more than once', 'Finite pop., higher precision needed', 'Possible samples = $\\binom{N}{n}$; FPC $=\\frac{N-n}{N-1}$'],
    ['Stratified', 'Divide into homogeneous strata, SRS in each', 'Population has distinct subgroups', 'Min variance under Neyman allocation'],
    ['Systematic', 'Random start $r$, then every $k$-th unit', 'Frame is ordered &amp; no periodicity', '$k = N/n$; fails if periodic trend exists'],
    ['Cluster', 'Select whole natural groups at random', 'Geographically dispersed population', 'Higher intra-cluster correlation $\\Rightarrow$ lower precision']
  ]
)}

${key('<b>Non-sampling error</b> (bias, non-response, measurement error) does <b>NOT</b> decrease when sample size $n$ increases. Only <b>sampling error</b> shrinks at rate $1/\\sqrt{n}$.')}

<h3 data-sec="Sampling Distributions & Standard Error">2. Sampling Distributions &amp; Standard Error</h3>
${C('The <b>standard error (SE)</b> is simply the standard deviation of a sampling distribution. By the <b>Central Limit Theorem (CLT)</b>, for large $n$ ($n \\ge 30$), $\\bar{x}$ is approximately normal regardless of the population shape.')}

${bento(
  span(4, F('SE of Sample Mean', '$SE(\\bar{x}) = \\frac{\\sigma}{\\sqrt{n}}$', 'Large pop. or SRSWR')),
  span(4, F('SE of Sample Proportion', '$SE(p) = \\sqrt{\\frac{pq}{n}}$', 'where $q = 1 - p$')),
  span(4, F('SE of Diff. of Means', '$SE(\\bar{x}_1-\\bar{x}_2) = \\sqrt{\\frac{\\sigma_1^2}{n_1}+\\frac{\\sigma_2^2}{n_2}}$', 'Independent samples'))
)}

${trap('If $\\sigma$ is doubled, SE doubles. To <b>halve</b> the standard error, you must <b>quadruple ($4\\times$)</b> the sample size $n$.')}

<h3 data-sec="Estimation & Confidence Intervals">3. Point Estimation &amp; Confidence Intervals</h3>
${C('A good point estimator satisfies four properties: <b>Unbiasedness</b> ($E(\\hat{\\theta})=\\theta$), <b>Consistency</b> (converges to $\\theta$ as $n\\to\\infty$), <b>Efficiency</b> (minimum variance), and <b>Sufficiency</b> (uses all sample information about $\\theta$).')}

${bento(
  span(6, F('Unbiased Sample Variance', '$s^2 = \\frac{1}{n-1}\\sum (x_i - \\bar{x})^2$', 'Dividing by $n-1$ gives $E(s^2)=\\sigma^2$')),
  span(6, F('95% CI for Mean (σ known)', '$\\bar{x} \\pm z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$', '$z_{0.025} = 1.96$; 99%: $2.58$')),
  span(6, F('CI Width (σ known)', '$W = 2 z_{\\alpha/2}\\frac{\\sigma}{\\sqrt{n}}$', 'Halving width requires $4n$')),
  span(6, F('MLE for Normal Mean', '$\\hat{\\mu}_{\\text{MLE}} = \\bar{x}$', 'Maximizes log-likelihood function'))
)}

${key('For a standard normal sample from $N(\\mu, 1)$, the MLE of $\\mu$ is $\\bar{x}$. For $N(\\mu, \\sigma^2)$, $\\hat{\\sigma}^2_{\\text{MLE}} = \\frac{1}{n}\\sum(x_i-\\bar{x})^2$ is <b>biased</b> but <b>consistent</b>.')}

<h3 data-sec="Hypothesis Testing & Errors">4. Hypothesis Testing, Type I/II Errors &amp; Rejection Regions</h3>
${C('Every hypothesis test pits the <b>null hypothesis</b> ($H_0$: no effect / equality) against the <b>alternative hypothesis</b> ($H_1$: effect exists). Decisions are made using the significance level $\\alpha$ and test statistic.')}

${MAP('Type I & Type II Error Decision Matrix', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decision matrix showing Type I and Type II errors">
  <rect x="20" y="10" width="200" height="36" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1"/>
  <text x="120" y="33" text-anchor="middle" fill="#334155" font-size="11" font-weight="700" font-family="sans-serif">Decision \ True State</text>

  <rect x="220" y="10" width="220" height="36" fill="#0f172a"/>
  <text x="330" y="33" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="sans-serif">H0 is TRUE</text>

  <rect x="440" y="10" width="220" height="36" fill="#0f172a"/>
  <text x="550" y="33" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="700" font-family="sans-serif">H0 is FALSE</text>

  <rect x="20" y="46" width="200" height="46" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="120" y="74" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="sans-serif">Do Not Reject H0</text>

  <rect x="220" y="46" width="220" height="46" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/>
  <text x="330" y="67" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700" font-family="sans-serif">Correct Decision</text>
  <text x="330" y="82" text-anchor="middle" fill="#047857" font-size="10" font-family="sans-serif">Confidence = 1 − α</text>

  <rect x="440" y="46" width="220" height="46" fill="#fff7ed" stroke="#ea580c" stroke-width="1.2"/>
  <text x="550" y="67" text-anchor="middle" fill="#9a3412" font-size="11" font-weight="700" font-family="sans-serif">Type II Error (β)</text>
  <text x="550" y="82" text-anchor="middle" fill="#c2410c" font-size="10" font-family="sans-serif">False Negative</text>

  <rect x="20" y="92" width="200" height="46" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="120" y="120" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700" font-family="sans-serif">Reject H0</text>

  <rect x="220" y="92" width="220" height="46" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="330" y="113" text-anchor="middle" fill="#991b1b" font-size="11" font-weight="700" font-family="sans-serif">Type I Error (α)</text>
  <text x="330" y="128" text-anchor="middle" fill="#b91c1c" font-size="10" font-family="sans-serif">False Positive (Sig. Level)</text>

  <rect x="440" y="92" width="220" height="46" fill="#ecfdf5" stroke="#059669" stroke-width="1.2"/>
  <text x="550" y="113" text-anchor="middle" fill="#065f46" font-size="11" font-weight="700" font-family="sans-serif">Correct Decision</text>
  <text x="550" y="128" text-anchor="middle" fill="#047857" font-size="10" font-family="sans-serif">Power of Test = 1 − β</text>
</svg>`, 'Type I error (α) rejects a true H0; Type II error (β) fails to reject a false H0. Power = 1 − β.')}

${MAP('Two-Tailed & One-Tailed Rejection Regions', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Normal curve showing two-tailed rejection regions">
  <defs>
    <clipPath id="si-left-tail">
      <rect x="40" y="10" width="145" height="100"/>
    </clipPath>
    <clipPath id="si-right-tail">
      <rect x="495" y="10" width="145" height="100"/>
    </clipPath>
  </defs>
  <path d="M 40 105 C 140 105, 195 95, 240 55 C 280 20, 315 16, 340 16 C 365 16, 400 20, 440 55 C 485 95, 540 105, 640 105 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <path d="M 40 105 C 140 105, 195 95, 240 55 C 280 20, 315 16, 340 16 C 365 16, 400 20, 440 55 C 485 95, 540 105, 640 105 Z" fill="#fecaca" stroke="none" clip-path="url(#si-left-tail)"/>
  <path d="M 40 105 C 140 105, 195 95, 240 55 C 280 20, 315 16, 340 16 C 365 16, 400 20, 440 55 C 485 95, 540 105, 640 105 Z" fill="#fecaca" stroke="none" clip-path="url(#si-right-tail)"/>

  <line x1="185" y1="68" x2="185" y2="108" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
  <line x1="495" y1="68" x2="495" y2="108" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3"/>
  <line x1="340" y1="16" x2="340" y2="108" stroke="#475569" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="35" y1="105" x2="645" y2="105" stroke="#0f172a" stroke-width="1.5"/>

  <text x="340" y="68" text-anchor="middle" fill="#1e3a8a" font-size="11" font-weight="700" font-family="sans-serif">Acceptance Region (1 − α)</text>
  <text x="140" y="96" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="700" font-family="sans-serif">α/2 Reject</text>
  <text x="540" y="96" text-anchor="middle" fill="#991b1b" font-size="9.5" font-weight="700" font-family="sans-serif">α/2 Reject</text>
  <text x="185" y="124" text-anchor="middle" fill="#334155" font-size="10" font-weight="600" font-family="sans-serif">−1.96</text>
  <text x="340" y="124" text-anchor="middle" fill="#334155" font-size="10" font-weight="600" font-family="sans-serif">0</text>
  <text x="495" y="124" text-anchor="middle" fill="#334155" font-size="10" font-weight="600" font-family="sans-serif">+1.96</text>
</svg>`, 'For α = 0.05 two-tailed z-test, reject H0 if |z| > 1.96 (one-tailed critical value = 1.645).')}

${bento(
  span(6, F('z-test (Large n / σ known)', '$z = \\frac{\\bar{x} - \\mu_0}{\\sigma / \\sqrt{n}}$', 'Standard normal distribution')),
  span(6, F('t-test (Small n / σ unknown)', '$t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}}$', 'Degrees of freedom df = $n - 1$')),
  span(6, F('Chi-Square Goodness of Fit', '$\\chi^2 = \\sum \\frac{(O_i - E_i)^2}{E_i}$', 'df = $k - 1 - m$ (m params est.)')),
  span(6, F('F-test (Ratio of Variances)', '$F = \\frac{s_1^2}{s_2^2}$', 'Put larger variance in numerator'))
)}

${T(
  ['Test', 'Purpose', 'Test Statistic', 'Degrees of Freedom'],
  [
    ['z-test', 'Mean test ($n \\ge 30$ or $\\sigma$ known)', '$(\\bar{x}-\\mu)/(\\sigma/\\sqrt{n})$', '— (Standard Normal)'],
    ['t-test', 'Mean test ($n < 30$, $\\sigma$ unknown)', '$(\\bar{x}-\\mu)/(s/\\sqrt{n})$', '$n - 1$ (2-sample: $n_1+n_2-2$)'],
    ['$\\chi^2$-test', 'Goodness of fit / independence', '$\\sum (O-E)^2/E$', '$(r-1)(c-1)$ for contingency'],
    ['F-test', 'Compare two variances / ANOVA', '$s_1^2/s_2^2$ or $MST/MSE$', '$(n_1-1,\\, n_2-1)$']
  ]
)}

<h3 data-sec="One-Way ANOVA">5. One-Way ANOVA (CRD)</h3>
${C('One-way Analysis of Variance tests $H_0: \\mu_1 = \\mu_2 = \\dots = \\mu_k$ simultaneously using a single $F$-ratio. Key assumptions: <b>independence</b>, <b>normality</b> of residuals, and <b>homoscedasticity</b> (equal variances across groups).')}

${bento(
  span(4, F('Total Sum of Squares', '$TSS = SST + SSE$', 'Exact partition')),
  span(4, F('Mean Square Treatment', '$MST = \\frac{SST}{k - 1}$', 'Between-group variance')),
  span(4, F('Mean Square Error', '$MSE = \\frac{SSE}{N - k}$', 'Within-group variance'))
)}

${T(
  ['Source of Variation', 'Sum of Squares (SS)', 'df', 'Mean Square (MS)', 'F-Ratio'],
  [
    ['Between Treatments', '$SST = \\sum n_j(\\bar{x}_j - \\bar{x})^2$', '$k - 1$', '$MST = SST/(k-1)$', '$F = \\dfrac{MST}{MSE}$'],
    ['Within Error', '$SSE = \\sum\\sum (x_{ij} - \\bar{x}_j)^2$', '$N - k$', '$MSE = SSE/(N-k)$', '—'],
    ['Total', '$TSS = \\sum\\sum (x_{ij} - \\bar{x})^2$', '$N - 1$', '—', '—']
  ]
)}

${key('Decision Rule: If $F_{\\text{cal}} > F_{\\text{tab}}$ at level $\\alpha$, <b>reject $H_0$</b> (at least one treatment mean differs significantly).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. SRSWOR Efficiency [SSC CGL 2025]', 'Population size is $N$, sample size is $n$. What is the efficiency of SRSWOR relative to SRSWR?', '$$E = \\frac{V(\\bar{x})_{\\text{WR}}}{V(\\bar{x})_{\\text{WOR}}} = \\frac{\\sigma^2/n}{\\frac{N-n}{N-1}\\cdot\\frac{\\sigma^2}{n}} = \\frac{N-1}{N-n}$$Since $n > 1$, $N-1 > N-n$, so $E > 1$ (SRSWOR is more efficient).')}
${ex('2. Sample Size from Standard Error [SSC CGL 2025]', 'A large population has $\\sigma = 5$ and a sample gives $SE(\\bar{x}) = 0.5$. Find the sample size $n$.', '$$SE = \\frac{\\sigma}{\\sqrt{n}} \\Rightarrow 0.5 = \\frac{5}{\\sqrt{n}} \\Rightarrow \\sqrt{n} = 10 \\Rightarrow n = 100$$')}
${ex('3. One-Way ANOVA F-Ratio [SSC CGL 2025]', 'In a CRD with $k = 4$ treatments replicated $5$ times each ($N = 20$), $SST = 26234.95$ and $SSE = 11558.80$. Find $F_{\\text{cal}}$.', '$MST = \\frac{26234.95}{4-1} = \\frac{26234.95}{3} = 8744.98$. $MSE = \\frac{11558.80}{20-4} = \\frac{11558.80}{16} = 722.43$. $$F_{\\text{cal}} = \\frac{8744.98}{722.43} \\approx 12.11$$')}
${ex('4. SE under SRSWR [SSC CGL 2025]', 'A sample of size $n = 36$ is drawn by SRSWR from a population with mean $2$ and variance $\\sigma^2 = 25$. Find $SE(\\bar{x})$.', '$$\\sigma = \\sqrt{25} = 5, \\quad SE(\\bar{x}) = \\frac{\\sigma}{\\sqrt{n}} = \\frac{5}{\\sqrt{36}} = \\frac{5}{6} \\approx 0.833$$Note: Population mean $2$ is a distractor and does not affect SE.')}
${ex('5. ANOVA Decision Rule [SSC CGL 2025]', 'In a one-way ANOVA test, $F_{\\text{cal}} = 12.1$ and $F_{\\text{tab}} = 3.06$. What is the conclusion?', 'Since $F_{\\text{cal}} = 12.1 > F_{\\text{tab}} = 3.06$, <b>reject $H_0$</b>. At least one treatment mean is significantly different from the others.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick check', [
  'SRSWOR variance always multiplies by FPC = $(N-n)/(N-1)$; efficiency vs SRSWR is $(N-1)/(N-n)$.',
  'SE of mean is $\\sigma/\\sqrt{n}$; halving SE or CI width requires $4\\times$ sample size.',
  'Type I error = $\\alpha$ (reject true $H_0$); Type II error = $\\beta$ (accept false $H_0$); Power = $1 - \\beta$.',
  'Two-tailed $z$ critical values: $1.645$ (10%), $1.96$ (5%), $2.58$ (1%).',
  'One-way ANOVA: $df_{\\text{between}} = k-1$, $df_{\\text{within}} = N-k$, $F = MST/MSE$.'
])}
{{CTA}}`
