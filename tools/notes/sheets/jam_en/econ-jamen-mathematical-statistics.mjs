import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Mathematical Statistics: sampling distributions (Z, t, χ², F), pooled mean & variance, Harmonic/Geometric mean applications, point estimation (MLE & Method of Moments), estimator properties (unbiasedness, efficiency, consistency, sufficiency, CRLB), and Law of Large Numbers & Central Limit Theorem.',
  refs: ['Hogg, McKean & Craig — Introduction to Mathematical Statistics', 'S.C. Gupta & V.K. Kapoor — Fundamentals of Mathematical Statistics', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Sampling distributions (sample mean, proportion, difference of proportions, χ², t, F), combined mean & standard deviation, AM-GM-HM & skewness/kurtosis, Method of Moments & Maximum Likelihood Estimation (Normal, Exponential, Bernoulli, Poisson, Uniform), unbiasedness, MSE, consistency, efficiency, Fisher information & CRLB, Chebyshev inequality, WLLN & CLT',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '18 (11 MCQ · 2 MSQ · 5 NAT)'],
  ['Weightage', 'Highest-yield Statistics chapter in JAM EN (~7–8%)'],
  ['Top Subtopics', 'Sampling, MLE & Moments (15) · Estimator Properties & Limit Theorems (3)'],
  ['Frequent Traps', 'MLE of σ² divides by n (not n−1) · Known μ vs unknown μ in σ² MLE · Equal expenditure uses Harmonic Mean'],
])}

${MAP('Big-Picture Concept Map — Mathematical Statistics & Inference', `<svg id="mst-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="mst-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="24" width="144" height="100" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="80" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Sampling Theory</text>
  <text x="80" y="63" text-anchor="middle" font-size="8.8" fill="#0c4a6e">X̄ ~ N(μ, σ²/n)</text>
  <text x="80" y="79" text-anchor="middle" font-size="8.8" fill="#0c4a6e">p̂ ~ N(π, π(1−π)/n)</text>
  <text x="80" y="95" text-anchor="middle" font-size="8.8" fill="#0c4a6e">(n−1)S²/σ² ~ χ²(n−1)</text>
  <text x="80" y="111" text-anchor="middle" font-size="8.6" fill="#0369a1">Z, t, χ², F pivots</text>

  <line x1="152" y1="74" x2="178" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#mst-arr)"/>

  <rect x="182" y="24" width="154" height="100" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="259" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Point Estimation</text>
  <text x="259" y="63" text-anchor="middle" font-size="8.8" fill="#14532d">MLE: max ln L(θ)</text>
  <text x="259" y="79" text-anchor="middle" font-size="8.8" fill="#14532d">Method of Moments</text>
  <text x="259" y="95" text-anchor="middle" font-size="8.8" fill="#14532d">Invariance: g(θ̂) = MLE</text>
  <text x="259" y="111" text-anchor="middle" font-size="8.6" fill="#15803d">Known μ ⇒ Σ(x−μ)²/n</text>

  <line x1="336" y1="74" x2="362" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#mst-arr)"/>

  <rect x="366" y="24" width="152" height="100" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="442" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">Estimator Quality</text>
  <text x="442" y="63" text-anchor="middle" font-size="8.8" fill="#4c1d95">Unbiased: E[θ̂] = θ</text>
  <text x="442" y="79" text-anchor="middle" font-size="8.8" fill="#4c1d95">Consistent: θ̂ →P θ</text>
  <text x="442" y="95" text-anchor="middle" font-size="8.8" fill="#4c1d95">Efficient &amp; CRLB</text>
  <text x="442" y="111" text-anchor="middle" font-size="8.6" fill="#5b21b6">Sufficiency (Neyman)</text>

  <line x1="518" y1="74" x2="540" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#mst-arr)"/>

  <rect x="544" y="24" width="128" height="100" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="608" y="45" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Limit Theorems</text>
  <text x="608" y="63" text-anchor="middle" font-size="8.8" fill="#78350f">Chebyshev Ineq.</text>
  <text x="608" y="79" text-anchor="middle" font-size="8.8" fill="#78350f">WLLN: X̄ →P μ</text>
  <text x="608" y="95" text-anchor="middle" font-size="8.8" fill="#78350f">CLT: √n(X̄−μ)/σ → N</text>
  <text x="608" y="111" text-anchor="middle" font-size="8.6" fill="#92400e">Slutsky Theorem</text>
</svg>`, 'Core inferential workflow from sampling distributions and MLE to estimator properties and asymptotic limit theorems.')}

<h3 data-sec="1. Pooled Variance, Harmonic Mean & Shape Measures">1. Combined Moments, Means &amp; Dispersion</h3>
${bento(
  span(6, F('Pooled Mean &amp; Variance (2 Groups)', '$\\bar X = \\frac{n_1\\bar X_1 + n_2\\bar X_2}{n_1+n_2} \\;;\\; \\sigma^2 = \\frac{n_1(\\sigma_1^2+d_1^2) + n_2(\\sigma_2^2+d_2^2)}{n_1+n_2}$', 'Where $d_i = \\bar X_i - \\bar X$ (or use $\\sum x_i^2 / N - \\bar X^2$)')),
  span(6, F('Harmonic Mean (Rates / Equal Spend)', '$\\mathrm{HM} = \\frac{n}{\\sum_{i=1}^n (1/x_i)} \\quad;\\quad \\mathrm{AM} \\ge \\mathrm{GM} \\ge \\mathrm{HM}$', 'Use HM for average price under <b>equal expenditure</b> &amp; average speed over equal distance!')),
  span(6, F('Relative Dispersion &amp; Skewness', '$\\mathrm{CV} = \\frac{\\sigma}{\\bar X}\\times 100\\%$ (unit-free) &nbsp;|&nbsp; Pos. Skew: $\\text{Mean} > \\text{Med} > \\text{Mode}$', 'Relative measures: CV, Coeff. of QD, Coeff. of MD, Coeff. of Range')),
  span(6, F('Excess Kurtosis ($\\gamma_2 = \\beta_2 - 3$)', '$\\gamma_2 = \\frac{m_4}{\\sigma^4} - 3$', '$>0$: <b>Leptokurtic</b> (peaked); $=0$: Mesokurtic (Normal); $<0$: Platykurtic'))
)}

<h3 data-sec="2. Sampling Distributions & Estimator Properties">2. Sampling Distributions &amp; Estimator Properties</h3>
${MATRIX(['Property', 'Exact Definition', 'Key JAM EN Distinction'], [
  ['<b>Unbiasedness</b>', '$E[\\hat\\theta] = \\theta$ for all $\\theta$', 'Sample mean $\\bar X$ and $S^2 = \\frac{1}{n-1}\\sum(X_i-\\bar X)^2$ are unbiased; $S$ is slightly biased for $\\sigma$!'],
  ['<b>MSE &amp; Efficiency</b>', '$\\mathrm{MSE}(\\hat\\theta) = \\mathrm{Var}(\\hat\\theta) + [\\mathrm{Bias}(\\hat\\theta)]^2$', 'Among unbiased estimators, smaller variance = more efficient; minimum possible variance = CRLB.'],
  ['<b>Consistency</b>', '$\\lim_{n\\to\\infty} P(|\\hat\\theta_n - \\theta| < \\epsilon) = 1$ (i.e. $\\hat\\theta_n \\xrightarrow{P} \\theta$)', 'Sufficient condition: $\\mathrm{Bias} \\to 0$ and $\\mathrm{Var} \\to 0$. Invariant under continuous $g(\\cdot)$!'],
  ['<b>Sufficiency</b>', '$f(\\mathbf{x};\\theta) = g(T(\\mathbf{x});\\theta)\\cdot h(\\mathbf{x})$ (Neyman)', 'Statistic $T$ retains all sample information about $\\theta$; MLE is always a function of $T$.'],
  ['<b>CRLB</b>', '$\\mathrm{Var}(\\hat\\theta) \\ge \\frac{1}{n\\,I(\\theta)}$, $I(\\theta) = -E[\\partial^2 \\ln f / \\partial\\theta^2]$', 'Requires support independent of $\\theta$ (does NOT apply to $U(0,\\theta)$!).'],
])}

<div style="margin:10px 0;">
<svg id="mst-kurt" viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Kurtosis Curves -->
  <g transform="translate(15,8)">
    <rect x="0" y="0" width="320" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="160" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Kurtosis Classification (γ₂ = m₄/σ⁴ − 3)</text>
    <line x1="28" y1="98" x2="292" y2="98" stroke="#475569" stroke-width="1.2"/>
    <!-- Leptokurtic (tall peaked) -->
    <path d="M40,97 Q122,95 144,50 Q160,22 176,50 Q198,95 280,97" fill="none" stroke="#dc2626" stroke-width="2"/>
    <!-- Mesokurtic (Normal) -->
    <path d="M40,97 Q102,92 132,64 Q160,40 188,64 Q218,92 280,97" fill="none" stroke="#0284c7" stroke-width="1.8"/>
    <!-- Platykurtic (flat) -->
    <path d="M40,97 Q88,82 126,72 Q160,64 194,72 Q232,82 280,97" fill="none" stroke="#16a34a" stroke-width="1.8" stroke-dasharray="4,2"/>
    <text x="236" y="36" font-size="8.2" font-weight="700" fill="#dc2626">Leptokurtic (γ₂ &gt; 0)</text>
    <text x="236" y="50" font-size="8.2" font-weight="700" fill="#0284c7">Mesokurtic (γ₂ = 0)</text>
    <text x="236" y="64" font-size="8.2" font-weight="700" fill="#166534">Platykurtic (γ₂ &lt; 0)</text>
  </g>
  <!-- Right: Skewness Curves -->
  <g transform="translate(350,8)">
    <rect x="0" y="0" width="316" height="116" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="158" y="17" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Positive (Right) Skewness Ordering</text>
    <line x1="28" y1="98" x2="290" y2="98" stroke="#475569" stroke-width="1.2"/>
    <path d="M36,97 Q64,28 96,34 Q142,46 196,84 Q242,95 282,97" fill="rgba(217,119,6,0.12)" stroke="#d97706" stroke-width="2"/>
    <line x1="88" y1="32" x2="88" y2="98" stroke="#16a34a" stroke-width="1.2" stroke-dasharray="2,2"/>
    <line x1="114" y1="42" x2="114" y2="98" stroke="#0284c7" stroke-width="1.2" stroke-dasharray="2,2"/>
    <line x1="142" y1="56" x2="142" y2="98" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="2,2"/>
    <text x="86" y="109" text-anchor="middle" font-size="7.8" font-weight="700" fill="#166534">Mode</text>
    <text x="116" y="109" text-anchor="middle" font-size="7.8" font-weight="700" fill="#0284c7">Med</text>
    <text x="148" y="109" text-anchor="middle" font-size="7.8" font-weight="700" fill="#dc2626">Mean</text>
    <text x="234" y="48" text-anchor="middle" font-size="8.5" font-weight="700" fill="#92400e">Mean &gt; Med &gt; Mode</text>
    <text x="234" y="64" text-anchor="middle" font-size="8" fill="#475569">Neg skew reverses!</text>
  </g>
</svg>
</div>

<h3 data-sec="3. Maximum Likelihood Estimation (MLE) & Limit Theorems">3. Standard MLEs &amp; Limit Theorems</h3>
${T(['Distribution', 'Parameter', 'MLE $\\hat\\theta_{\\text{MLE}}$', 'Unbiased? / Note'], [
  ['$N(\\mu, \\sigma^2)$ ($\\mu$ unknown)', '$\\mu,\\; \\sigma^2$', '$\\hat\\mu = \\bar X,\\; \\hat\\sigma^2 = \\frac{1}{n}\\sum(X_i - \\bar X)^2$', '$\\hat\\mu$ unbiased; $\\hat\\sigma^2$ biased by $-\\sigma^2/n$ (consistent).'],
  ['$N(\\mu_0, \\sigma^2)$ ($\\mu_0$ KNOWN)', '$\\sigma^2$', '$\\hat\\sigma^2 = \\frac{1}{n}\\sum_{i=1}^n (X_i - \\mu_0)^2$', '<b>Unbiased AND attains CRLB!</b> (JAM EN 2024 Q56)'],
  ['$\\mathrm{Exp}(\\lambda)$ ($f = \\lambda e^{-\\lambda x}$)', '$\\lambda$', '$\\hat\\lambda = \\frac{1}{\\bar X} = \\frac{n}{\\sum X_i}$', 'Biased for $\\lambda$ ($E[\\hat\\lambda] = \\frac{n}{n-1}\\lambda$); $1/\\hat\\lambda = \\bar X$ unbiased for $1/\\lambda$.'],
  ['$\\mathrm{Bernoulli}(p)$ / $\\mathrm{Poisson}(\\lambda)$', '$p$ / $\\lambda$', '$\\hat p = \\bar X$, $\\hat\\lambda = \\bar X$', 'Unbiased, consistent, sufficient, attains CRLB.'],
  ['$\\mathrm{Uniform}(0, \\theta)$', '$\\theta$', '$\\hat\\theta = X_{(n)} = \\max X_i$', 'Boundary MLE (do NOT differentiate!); UMVUE is $\\frac{n+1}{n}X_{(n)}$.'],
])}

${bento(
  span(6, F('Chebyshev Inequality', '$P(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2} \\quad (\\forall k > 0)$', 'Distribution-free; proves WLLN when $\\sigma^2 < \\infty$')),
  span(6, F('Central Limit Theorem (CLT)', '$\\frac{\\sqrt{n}(\\bar X_n - \\mu)}{\\sigma} \\xrightarrow{d} N(0, 1)$ as $n \\to \\infty$', 'For proportions: $Z = \\frac{\\hat\\pi - \\pi_0}{\\sqrt{\\pi_0(1-\\pi_0)/n}}$'))
)}

<div style="margin:10px 0;">
<svg id="mst-limit" viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="84" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">Hierarchy of Stochastic Convergence &amp; Two-Proportion Standard Error</text>
  <text x="340" y="45" text-anchor="middle" font-size="9.2" font-weight="700" fill="#0f172a">Almost Sure (a.s.)  ⇒  In Probability (→P)  ⇒  In Distribution (→d)   |   Mean Square (L²) ⇒ →P</text>
  <text x="340" y="68" text-anchor="middle" font-size="9" fill="#0369a1">Two-Sample Proportion Diff (p̂₁ − p̂₂):  Mean = p₁ − p₂  |  Var = p₁q₁/n₁ + p₂q₂/n₂  (with FPC if without replacement!)</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Combined Standard Deviation After Adding Members (JAM EN 2026 Q43)',
  '5 members have mean ₹40 and SD ₹7. Three new members with expenditures 30, 35, 40 join. Find the new SD of all 8 members.',
  'Initial 5 members: $\\sum x_i = 5(40) = 200$, $\\sum x_i^2 = 5(40^2 + 7^2) = 5(1649) = 8245$.<br/>Add 30, 35, 40: $\\sum x = 200 + 105 = 305 \\implies \\bar x = 305/8 = 38.125$.<br/>$\\sum x^2 = 8245 + 900 + 1225 + 1600 = 11{,}970$.<br/>$\\sigma = \\sqrt{\\frac{11970}{8} - (38.125)^2} = \\sqrt{1496.25 - 1453.52} = \\sqrt{42.73} \\approx$ <b>6.54</b>.')}

${ex('2. Harmonic Mean for Equal Expenditure on Milk (JAM EN 2025 Q58)',
  'Milk costs ₹28/L in Sept and ₹36/L in Oct. A family spends an equal amount of money each month. Find the average price paid per litre.',
  'Equal expenditure $\\implies$ Harmonic Mean: $\\mathrm{HM} = \\frac{2 \\times 28 \\times 36}{28 + 36} = \\frac{2016}{64} =$ <b>₹31.5/L</b>.')}

${ex('3. MLE of Variance with Known Mean (JAM EN 2024 Q56)',
  'Random sample from $N(5, \\sigma^2)$: $4.8, 4.5, 5.1, 5.2, 5.3, 5.5$. Find the MLE of $\\sigma^2$.',
  'Since $\\mu = 5$ is <b>known</b>, $\\hat\\sigma^2_{\\text{MLE}} = \\frac{1}{n}\\sum_{i=1}^6 (x_i - 5)^2$.<br/>Deviations: $-0.2, -0.5, 0.1, 0.2, 0.3, 0.5 \\implies$ squares sum to $0.04 + 0.25 + 0.01 + 0.04 + 0.09 + 0.25 = 0.68$.<br/>$\\hat\\sigma^2 = 0.68 / 6 \\approx$ <b>0.11</b>.')}

${ex('4. One-Sample Proportion Z-Statistic (JAM EN 2023 Q50)',
  'In a sample of $n = 100$, vaccinated proportion $\\hat\\pi = 0.64$. Compute the $Z$-statistic for $H_0: \\pi = 0.58$.',
  '$Z = \\frac{\\hat\\pi - \\pi_0}{\\sqrt{\\pi_0(1-\\pi_0)/n}} = \\frac{0.64 - 0.58}{\\sqrt{0.58 \\times 0.42 / 100}} = \\frac{0.06}{0.04936} \\approx$ <b>1.22</b>.')}

${ex('5. MLE for Exponential Rate Parameter (JAM EN 2023 Q29)',
  'Sample from $f(x; \\lambda) = \\lambda e^{-\\lambda x}$ ($x \\ge 0$): $1.75, 2.25, 2.50, 2.75, 3.25$. Find the MLE of $\\lambda$.',
  'Sample mean $\\bar x = \\frac{1.75 + 2.25 + 2.50 + 2.75 + 3.25}{5} = \\frac{12.5}{5} = 2.5$.<br/>$\\hat\\lambda_{\\text{MLE}} = \\frac{1}{\\bar x} = \\frac{1}{2.5} =$ <b>0.4</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  'Check whether population mean $\\mu$ is <b>known</b> or <b>unknown</b> before computing MLE of $\\sigma^2$: known $\\mu \\implies \\frac{1}{n}\\sum(x_i-\\mu)^2$; unknown $\\mu \\implies \\frac{1}{n}\\sum(x_i-\\bar x)^2$.',
  'For equal expenditure (price/unit) or equal distance (speed), ALWAYS use the <b>Harmonic Mean</b>.',
  'Excess kurtosis $\\gamma_2 = m_4/\\sigma^4 - 3 > 0$ is <b>leptokurtic</b>; positive skew has $\\text{Mean} > \\text{Median} > \\text{Mode}$.',
  'In $Z$-tests for proportions, use the <b>null value $\\pi_0$</b> in the standard error denominator $\\sqrt{\\pi_0(1-\\pi_0)/n}$.',
  'Consistency definition: $\\forall \\epsilon > 0, \\lim_{n\\to\\infty} P(|\\hat\\beta_n - \\beta| < \\epsilon) = 1$.',
])}
{{CTA}}`
