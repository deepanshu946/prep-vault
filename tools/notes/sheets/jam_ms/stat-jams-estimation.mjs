import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM MS revision sheet for Estimation: unbiasedness, consistency, sufficiency, Fisher information & CRLB, Rao–Blackwell & UMVUE, MLE & Method of Moments, confidence intervals (Z/t/χ²/F), and simple linear regression.',
  refs: ['Hogg, McKean & Craig — Introduction to Mathematical Statistics', 'Casella & Berger — Statistical Inference', 'IIT JAM MS PYQs (2016–2026)'],
  scope: 'Unbiasedness, consistency, efficiency, sufficiency (Neyman factorization), completeness, exponential families, Fisher information, Cramér–Rao lower bound, Rao–Blackwell & Lehmann–Scheffé (UMVUE), MLE & invariance, Method of Moments, Z/t/χ²/F confidence intervals, simple linear regression (OLS)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '67 (28 MCQ · 21 MSQ · 18 NAT)'],
  ['Weightage', 'Highest-yield Statistics unit in JAM MS'],
  ['Top Subtopics', 'Estimation Methods (25) · Sufficiency (20) · UMVUE/CRLB (9) · CIs (8) · OLS (5)'],
  ['Frequent Traps', 'Boundary MLEs · CRLB regularity · Invariance of MLE · Asymmetric χ² CIs'],
])}

${MAP('Big-Picture Concept Map — Statistical Estimation', `<svg id="est-map" viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="est-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="42" width="110" height="66" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="63" y="68" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Random Sample</text>
  <text x="63" y="84" text-anchor="middle" font-size="10" fill="#334155">X₁, X₂, …, Xₙ</text>
  <text x="63" y="98" text-anchor="middle" font-size="9.5" fill="#64748b">i.i.d. f(x; θ)</text>

  <line x1="118" y1="75" x2="144" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#est-arr)"/>

  <rect x="148" y="16" width="136" height="52" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="216" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Point Estimation</text>
  <text x="216" y="54" text-anchor="middle" font-size="9.5" fill="#0c4a6e">MoM · MLE · Invariance</text>

  <rect x="148" y="82" width="136" height="52" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="216" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#5b21b6">Data Reduction</text>
  <text x="216" y="120" text-anchor="middle" font-size="9.5" fill="#4c1d95">Sufficient &amp; Complete S</text>

  <line x1="284" y1="42" x2="316" y2="70" stroke="#475569" stroke-width="1.4" marker-end="url(#est-arr)"/>
  <line x1="284" y1="108" x2="316" y2="80" stroke="#475569" stroke-width="1.4" marker-end="url(#est-arr)"/>

  <rect x="320" y="32" width="150" height="86" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="395" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#166534">Quality &amp; Optimality</text>
  <text x="395" y="74" text-anchor="middle" font-size="9.5" fill="#14532d">Unbiasedness · Consistency</text>
  <text x="395" y="90" text-anchor="middle" font-size="9.5" fill="#14532d">Fisher Info &amp; CRLB</text>
  <text x="395" y="106" text-anchor="middle" font-size="9.5" fill="#14532d">Rao–Blackwell → UMVUE</text>

  <line x1="470" y1="60" x2="500" y2="45" stroke="#475569" stroke-width="1.4" marker-end="url(#est-arr)"/>
  <line x1="470" y1="90" x2="500" y2="105" stroke="#475569" stroke-width="1.4" marker-end="url(#est-arr)"/>

  <rect x="504" y="16" width="166" height="52" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="587" y="38" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Confidence Intervals</text>
  <text x="587" y="54" text-anchor="middle" font-size="9.5" fill="#78350f">Pivots: Z, t, χ², F</text>

  <rect x="504" y="82" width="166" height="52" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
  <text x="587" y="104" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9f1239">Linear Regression (OLS)</text>
  <text x="587" y="120" text-anchor="middle" font-size="9.5" fill="#881337">β̂₀, β̂₁, Cov, σ̂²</text>
</svg>`, 'Flow from random sample to point estimators, sufficiency, optimality theorems, confidence intervals, and OLS regression.')}

<h3 data-sec="1. Unbiasedness, Consistency & Efficiency">1. Unbiasedness, Consistency &amp; Efficiency</h3>
${C('A <b>point estimator</b> $T = T(X_1, \\ldots, X_n)$ is a statistic used to estimate an unknown parameter $\\theta \\in \\Theta$ (or a parametric function $\\tau(\\theta)$). We judge $T$ by its bias, mean squared error (MSE), consistency as $n \\to \\infty$, and variance relative to competitors.')}

${bento(
  span(6, F('Bias &amp; Unbiasedness', '$\\mathrm{Bias}_\\theta(T) = E_\\theta[T] - \\tau(\\theta) = 0$', 'Exact finite-sample property')),
  span(6, F('Mean Squared Error (MSE)', '$\\mathrm{MSE}_\\theta(T) = \\mathrm{Var}_\\theta(T) + [\\mathrm{Bias}_\\theta(T)]^2$', 'Variance–bias tradeoff')),
  span(6, F('Weak Consistency', '$T_n \\xrightarrow{P} \\theta \\iff P_\\theta(|T_n - \\theta| > \\epsilon) \\to 0$', 'Asymptotic property')),
  span(6, F('Sufficient Condition for Consistency', '$E_\\theta[T_n] \\to \\theta \\;\\text{and}\\; \\mathrm{Var}_\\theta(T_n) \\to 0$', 'By Chebyshev inequality'))
)}

<div style="margin:10px 0;">
<svg id="est-bias-var" viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Panel 1: Unbiased & Low Var -->
  <g transform="translate(85,72)">
    <circle cx="0" cy="0" r="46" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <circle cx="0" cy="0" r="30" fill="none" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="0" cy="0" r="14" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
    <circle cx="0" cy="0" r="3" fill="#dc2626"/>
    <circle cx="-4" cy="3" r="3" fill="#16a34a"/>
    <circle cx="5" cy="-2" r="3" fill="#16a34a"/>
    <circle cx="2" cy="5" r="3" fill="#16a34a"/>
    <circle cx="-3" cy="-4" r="3" fill="#16a34a"/>
    <text x="0" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Unbiased, Low Var</text>
    <text x="0" y="75" text-anchor="middle" font-size="9" fill="#475569">Ideal (UMVUE)</text>
  </g>
  <!-- Panel 2: Unbiased & High Var -->
  <g transform="translate(255,72)">
    <circle cx="0" cy="0" r="46" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <circle cx="0" cy="0" r="30" fill="none" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="0" cy="0" r="14" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
    <circle cx="0" cy="0" r="3" fill="#dc2626"/>
    <circle cx="-24" cy="18" r="3" fill="#0284c7"/>
    <circle cx="26" cy="-16" r="3" fill="#0284c7"/>
    <circle cx="-18" cy="-22" r="3" fill="#0284c7"/>
    <circle cx="20" cy="24" r="3" fill="#0284c7"/>
    <text x="0" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Unbiased, High Var</text>
    <text x="0" y="75" text-anchor="middle" font-size="9" fill="#475569">Inefficient estimator</text>
  </g>
  <!-- Panel 3: Biased & Low Var -->
  <g transform="translate(425,72)">
    <circle cx="0" cy="0" r="46" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <circle cx="0" cy="0" r="30" fill="none" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="0" cy="0" r="14" fill="#fee2e2" stroke="#ef4444" stroke-width="1"/>
    <circle cx="0" cy="0" r="3" fill="#dc2626"/>
    <circle cx="22" cy="-18" r="3" fill="#d97706"/>
    <circle cx="27" cy="-14" r="3" fill="#d97706"/>
    <circle cx="19" cy="-23" r="3" fill="#d97706"/>
    <circle cx="25" cy="-21" r="3" fill="#d97706"/>
    <text x="0" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#92400e">Biased, Low Var</text>
    <text x="0" y="75" text-anchor="middle" font-size="9" fill="#475569">Can beat in MSE!</text>
  </g>
  <!-- Panel 4: Consistency as n grows -->
  <g transform="translate(595,72)">
    <line x1="-55" y1="30" x2="55" y2="30" stroke="#475569" stroke-width="1.2"/>
    <line x1="0" y1="35" x2="0" y2="-38" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
    <path d="M-50,29 Q-25,25 -12,10 Q0,-8 12,10 Q25,25 50,29" fill="none" stroke="#94a3b8" stroke-width="1.5"/>
    <path d="M-32,29 Q-14,22 -6,0 Q0,-32 6,0 Q14,22 32,29" fill="rgba(22,163,74,0.12)" stroke="#16a34a" stroke-width="2"/>
    <text x="0" y="42" text-anchor="middle" font-size="9" fill="#dc2626">θ</text>
    <text x="32" y="-2" font-size="8.5" fill="#64748b">small n</text>
    <text x="20" y="-24" font-size="8.5" fill="#166534">large n</text>
    <text x="0" y="62" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Consistency</text>
    <text x="0" y="75" text-anchor="middle" font-size="9" fill="#475569">Concentrates at θ</text>
  </g>
</svg>
</div>

${T(['Property', 'Exact Meaning', 'Key JAM MS Fact / Relationship'], [
  ['Unbiasedness', '$E_\\theta[T] = \\theta$ for all $\\theta \\in \\Theta$', 'Linearity holds; <b>not</b> invariant under nonlinear $g(T)$ ($E[g(T)] \\neq g(\\theta)$).'],
  ['Consistency', '$T_n \\xrightarrow{P} \\theta$ as $n \\to \\infty$', '<b>Invariant</b> under continuous $g$: $T_n \\xrightarrow{P} \\theta \\implies g(T_n) \\xrightarrow{P} g(\\theta)$ (CMT).'],
  ['Relative Efficiency', '$e(T_1, T_2) = \\mathrm{Var}(T_2) / \\mathrm{Var}(T_1)$', 'Both unbiased; $T_1$ is more efficient than $T_2$ if $\\mathrm{Var}(T_1) < \\mathrm{Var}(T_2)$.'],
  ['MSE Efficiency', '$\\mathrm{MSE}(T_1) < \\mathrm{MSE}(T_2)$', 'A slightly biased estimator (e.g. $\\frac{n-1}{n+1}S^2$ for $\\sigma^2$) can have smaller MSE than $S^2$.'],
])}

${key('<b>Unbiasedness neither implies nor is implied by consistency.</b> Example: $X_1$ is unbiased for $\\mu$ but inconsistent; $\\bar{X} + 1/n$ is biased for $\\mu$ yet consistent.')}
${trap('For $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} N(\\mu, \\sigma^2)$, the sample variance $S^2 = \\frac{1}{n-1}\\sum (X_i - \\bar X)^2$ is unbiased for $\\sigma^2$, while $S_n^2 = \\frac{1}{n}\\sum (X_i - \\bar X)^2$ is the MLE (biased by $-\\sigma^2/n$, still consistent). For the <b>minimum MSE</b> estimator of $\\sigma^2$, use $\\frac{1}{n+1}\\sum(X_i - \\bar X)^2$.')}

<h3 data-sec="2. Sufficiency, Completeness & Exponential Family">2. Sufficiency, Completeness &amp; Exponential Family</h3>
${DEF('Sufficient Statistic', 'A statistic $T(\\mathbf{X})$ is <b>sufficient</b> for $\\theta$ if the conditional distribution of $\\mathbf{X} \\mid T(\\mathbf{X}) = t$ does <b>not</b> depend on $\\theta$. Intuitively, $T$ captures all sample information about $\\theta$.')}

${bento(
  span(12, F('Neyman–Fisher Factorization Theorem', '$f(\\mathbf{x}; \\theta) = g\\big(T(\\mathbf{x}); \\theta\\big) \\cdot h(\\mathbf{x})$', 'T is sufficient iff the joint pdf/pmf splits this way for all x and θ')),
  span(6, F('Completeness', '$E_\\theta[u(T)] = 0 \\;\\forall\\theta \\implies P_\\theta(u(T) = 0) = 1$', 'No non-trivial unbiased estimator of 0')),
  span(6, F('1-Parameter Exponential Family', '$f(x;\\theta) = h(x)c(\\theta)\\exp\\!\\big(\\eta(\\theta)A(x)\\big)$', 'Support must NOT depend on θ'))
)}

${STEPS('Standard Workflow for Sufficiency &amp; Completeness (MSQ Favorite)', [
  'Write the joint pdf/pmf $\\prod_{i=1}^n f(x_i; \\theta)$ and <b>explicitly include indicator functions</b> $\\mathbf{1}_{\\{\\text{support}\\}}$.',
  'Group every factor containing $\\theta$ into $g(T(\\mathbf{x}); \\theta)$ and all $\\theta$-free factors into $h(\\mathbf{x})$.',
  'Any <b>one-to-one</b> function $v(T)$ of a sufficient statistic $T$ is also sufficient (e.g., $\\sum \\ln X_i \\iff \\prod X_i$).',
  'If $f$ is a full-rank exponential family (where $\\eta(\\theta)$ contains an open interval), $T = \\sum_{i=1}^n A(X_i)$ is <b>complete and sufficient</b>.',
  'For support-dependent families like $U(0, \\theta)$ or $U(\\theta_1, \\theta_2)$, $X_{(n)}$ (or $(X_{(1)}, X_{(n)})$) is complete and sufficient.',
])}

${T(['Distribution', 'Complete Sufficient Statistic', 'Minimal / Key Notes'], [
  ['$\\mathrm{Bernoulli}(p)$ / $\\mathrm{Bin}(m,p)$', '$\\sum_{i=1}^n X_i$', 'Exponential family; complete &amp; sufficient.'],
  ['$\\mathrm{Poisson}(\\lambda)$ / $\\mathrm{Exp}(\\beta)$', '$\\sum_{i=1}^n X_i$', 'Note: for $\\mathrm{Exp}(\\beta)$ mean $\\beta$, $T \\sim \\mathrm{Gamma}(n, \\beta)$.'],
  ['$N(\\mu, \\sigma^2)$, $\\sigma^2$ known', '$\\bar X$ (or $\\sum X_i$)', 'Complete &amp; sufficient for $\\mu$.'],
  ['$N(\\mu, \\sigma^2)$, both unknown', '$(\\sum X_i, \\sum X_i^2) \\iff (\\bar X, S^2)$', '2D exponential family; complete &amp; sufficient.'],
  ['$U(0, \\theta)$', '$X_{(n)} = \\max X_i$', 'Support depends on $\\theta$; complete &amp; sufficient.'],
  ['$U(\\theta - c, \\theta + c)$ ($c$ known)', '$(X_{(1)}, X_{(n)})$', 'Minimal sufficient, <b>NOT complete</b> ($E[X_{(n)}-X_{(1)}] = \\text{const}$).'],
])}

${trap('In JAM MS MSQs, a statistic like $T = \\prod X_i$ is sufficient for $\\theta$ in $f(x;\\theta) = \\theta x^{\\theta-1}$ on $(0,1)$, and so are $\\sum \\ln X_i$ and $\\big(\\prod X_i\\big)^{1/n}$ — but $\\sum X_i$ is <b>NOT</b> sufficient! Always check whether the joint density factors through that statistic.')}

<h3 data-sec="3. Fisher Information & Cramér–Rao Lower Bound">3. Fisher Information &amp; Cramér–Rao Lower Bound</h3>
${C('Under <b>Cramér–Rao regularity conditions</b> (most crucially: the support of $f(x;\\theta)$ does <b>not</b> depend on $\\theta$, and differentiation under the integral sign is valid), the variance of any unbiased estimator of $\\tau(\\theta)$ cannot fall below the CRLB.')}

${bento(
  span(6, F('Single-Obs Fisher Information', '$I(\\theta) = E_\\theta\\!\\left[\\left(\\frac{\\partial}{\\partial\\theta}\\ln f(X;\\theta)\\right)^2\\right]$', 'Score variance')),
  span(6, F('Second-Derivative Form', '$I(\\theta) = -E_\\theta\\!\\left[\\frac{\\partial^2}{\\partial\\theta^2}\\ln f(X;\\theta)\\right]$', 'For i.i.d. sample: $I_n(\\theta) = n\\,I(\\theta)$')),
  span(12, F('Cramér–Rao Lower Bound (CRLB)', '$\\mathrm{Var}_\\theta(T) \\ge \\frac{[\\tau\'(\\theta)]^2}{I_n(\\theta)} = \\frac{[\\tau\'(\\theta)]^2}{n\\,I(\\theta)}$', 'For unbiased $T$ of $\\tau(\\theta)$'))
)}

${T(['Distribution', 'Parameter $\\theta$', 'Fisher Info $I_n(\\theta)$', 'CRLB for $\\theta$'], [
  ['$\\mathrm{Bernoulli}(p)$', '$p$', '$\\frac{n}{p(1-p)}$', '$\\frac{p(1-p)}{n}$ (attained by $\\bar X$)'],
  ['$\\mathrm{Poisson}(\\lambda)$', '$\\lambda$', '$\\frac{n}{\\lambda}$', '$\\frac{\\lambda}{n}$ (attained by $\\bar X$)'],
  ['$\\mathrm{Exp}(\\text{mean } \\beta)$', '$\\beta$', '$\\frac{n}{\\beta^2}$', '$\\frac{\\beta^2}{n}$ (attained by $\\bar X$)'],
  ['$N(\\mu, \\sigma^2)$ ($\\sigma^2$ known)', '$\\mu$', '$\\frac{n}{\\sigma^2}$', '$\\frac{\\sigma^2}{n}$ (attained by $\\bar X$)'],
  ['$N(\\mu, \\sigma^2)$ ($\\mu$ known)', '$\\sigma^2$', '$\\frac{n}{2\\sigma^4}$', '$\\frac{2\\sigma^4}{n}$ (attained by $\\frac{1}{n}\\sum(X_i-\\mu)^2$)'],
])}

${key('<b>CRLB Attainment Condition:</b> An unbiased estimator $T$ achieves the CRLB iff the distribution belongs to a 1-parameter exponential family and $T$ is a linear function of the natural sufficient statistic: $\\frac{\\partial}{\\partial\\theta}\\ln f(\\mathbf{x};\\theta) = a(\\theta)\\big(T(\\mathbf{x}) - \\tau(\\theta)\\big)$.')}
${trap('<b>Do NOT apply CRLB to $U(0, \\theta)$ or shifted $\\mathrm{Exp}(\\theta, 1)$!</b> The support depends on $\\theta$, violating regularity conditions. For $U(0, \\theta)$, the UMVUE $\\frac{n+1}{n}X_{(n)}$ has variance $\\frac{\\theta^2}{n(n+2)} = O(n^{-2})$, smaller than any $O(n^{-1})$ bound.')}

<h3 data-sec="4. Rao–Blackwell, Lehmann–Scheffé & UMVUE">4. Rao–Blackwell, Lehmann–Scheffé &amp; UMVUE</h3>
${C('A <b>Uniformly Minimum Variance Unbiased Estimator (UMVUE)</b> $T^*$ satisfies $E_\\theta[T^*] = \\tau(\\theta)$ and $\\mathrm{Var}_\\theta(T^*) \\le \\mathrm{Var}_\\theta(T)$ for every other unbiased estimator $T$ and every $\\theta \\in \\Theta$.')}

<div style="margin:10px 0;">
<svg id="est-suff-rb" viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="est-arr2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="10" y="26" width="142" height="68" rx="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
  <text x="81" y="52" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Any Unbiased T</text>
  <text x="81" y="68" text-anchor="middle" font-size="9.5" fill="#475569">E[T] = τ(θ)</text>
  <text x="81" y="82" text-anchor="middle" font-size="9" fill="#64748b">(e.g. indicator 1{X₁≤t})</text>

  <line x1="152" y1="60" x2="188" y2="60" stroke="#334155" stroke-width="1.5" marker-end="url(#est-arr2)"/>
  <text x="170" y="52" text-anchor="middle" font-size="8.5" font-weight="600" fill="#0369a1">cond.</text>

  <rect x="192" y="20" width="176" height="80" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="280" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Rao–Blackwellization</text>
  <text x="280" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">T* = E[T | S]</text>
  <text x="280" y="79" text-anchor="middle" font-size="9.2" fill="#0c4a6e">S sufficient ⇒ free of θ</text>
  <text x="280" y="92" text-anchor="middle" font-size="9.2" fill="#0c4a6e">Var(T*) ≤ Var(T)</text>

  <line x1="368" y1="60" x2="404" y2="60" stroke="#334155" stroke-width="1.5" marker-end="url(#est-arr2)"/>
  <text x="386" y="52" text-anchor="middle" font-size="8.5" font-weight="600" fill="#166534">+ complete</text>

  <rect x="408" y="26" width="150" height="68" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="483" y="50" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">Lehmann–Scheffé</text>
  <text x="483" y="67" text-anchor="middle" font-size="10" font-weight="600" fill="#14532d">Unique UMVUE</text>
  <text x="483" y="82" text-anchor="middle" font-size="9" fill="#15803d">a.s. unique</text>

  <rect x="576" y="26" width="94" height="68" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
  <text x="623" y="50" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">Even if Var</text>
  <text x="623" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400e">&gt; CRLB,</text>
  <text x="623" y="80" text-anchor="middle" font-size="9" fill="#78350f">still UMVUE!</text>
</svg>
</div>

${bento(
  span(6, F('Rao–Blackwell Theorem', '$\\mathrm{Var}(E[T\\mid S]) = \\mathrm{Var}(T) - E[\\mathrm{Var}(T\\mid S)] \\le \\mathrm{Var}(T)$', 'Strict inequality unless T is a function of S')),
  span(6, F('Lehmann–Scheffé Shortcut', '$\\phi(S)$ unbiased &amp; $S$ complete sufficient $\\implies \\phi(S)$ is UMVUE', 'No need to compute E[T|S] if you can guess φ(S)'))
)}

${T(['Common JAM MS UMVUE Target', 'Distribution', 'Complete Sufficient $S$', 'UMVUE'], [
  ['$\\theta$', '$U(0, \\theta)$', '$X_{(n)}$', '$\\frac{n+1}{n} X_{(n)}$'],
  ['$P(X_1 \\le t) = e^{-t/\\beta}$', '$\\mathrm{Exp}(\\text{mean } \\beta)$', '$T = \\sum X_i$', '$\\left(1 - \\frac{t}{T}\\right)^{n-1} \\mathbf{1}_{\\{T > t\\}}$'],
  ['$e^{-\\lambda} = P(X_1 = 0)$', '$\\mathrm{Poisson}(\\lambda)$', '$T = \\sum X_i$', '$\\left(1 - \\frac{1}{n}\\right)^T$'],
  ['$\\beta^k$', '$\\mathrm{Exp}(\\text{mean } \\beta)$', '$T = \\sum X_i$', '$\\frac{\\Gamma(n)}{\\Gamma(n+k)} T^k$'],
  ['$p^2$ ($n \\ge 2$)', '$\\mathrm{Bernoulli}(p)$', '$T = \\sum X_i$', '$\\frac{T(T-1)}{n(n-1)}$'],
])}

<h3 data-sec="5. MLE & Method of Moments">5. Maximum Likelihood (MLE) &amp; Method of Moments (MoM)</h3>
${VS(
  'Method of Moments (MoM)',
  ['Equate sample moments $m_k = \\frac{1}{n}\\sum X_i^k$ to population moments $\\mu_k\'(\\theta) = E_\\theta[X^k]$.', 'Solve the system for $\\theta_1, \\dots, \\theta_k$.', 'Usually consistent and easy to compute, but often <b>not</b> sufficient or efficient.'],
  'Maximum Likelihood Estimation (MLE)',
  ['Maximize $L(\\theta; \\mathbf{x}) = \\prod_{i=1}^n f(x_i; \\theta)$ or log-likelihood $\\ell(\\theta) = \\ln L(\\theta)$ over $\\theta \\in \\Theta$.', 'Always a function of any <b>sufficient</b> statistic (by Neyman factorization).', '<b>Invariance:</b> if $\\hat\\theta$ is MLE of $\\theta$, then $g(\\hat\\theta)$ is MLE of $g(\\theta)$ for <i>any</i> function $g$!']
)}

<div style="margin:10px 0;">
<svg id="est-mle-geom" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Left: Regular interior MLE -->
  <g transform="translate(20,14)">
    <rect x="0" y="0" width="305" height="122" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="152" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">Regular Interior MLE</text>
    <line x1="30" y1="98" x2="280" y2="98" stroke="#475569" stroke-width="1.2"/>
    <line x1="35" y1="104" x2="35" y2="26" stroke="#475569" stroke-width="1.2"/>
    <path d="M45,92 Q105,36 155,34 Q205,36 268,94" fill="none" stroke="#0284c7" stroke-width="2.2"/>
    <line x1="115" y1="34" x2="195" y2="34" stroke="#16a34a" stroke-width="1.5" stroke-dasharray="4,3"/>
    <line x1="155" y1="34" x2="155" y2="98" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
    <circle cx="155" cy="34" r="3.5" fill="#dc2626"/>
    <text x="155" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">θ̂ (MLE)</text>
    <text x="200" y="38" font-size="9" fill="#166534">ℓ′(θ̂) = 0</text>
    <text x="200" y="50" font-size="9" fill="#475569">ℓ″(θ̂) &lt; 0</text>
    <text x="25" y="36" text-anchor="end" font-size="9" fill="#334155">ℓ(θ)</text>
  </g>
  <!-- Right: Boundary MLE U(0, θ) -->
  <g transform="translate(355,14)">
    <rect x="0" y="0" width="305" height="122" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="152" y="18" text-anchor="middle" font-size="10.5" font-weight="700" fill="#9f1239">Boundary MLE: U(0, θ)</text>
    <line x1="30" y1="98" x2="280" y2="98" stroke="#475569" stroke-width="1.2"/>
    <line x1="35" y1="104" x2="35" y2="26" stroke="#475569" stroke-width="1.2"/>
    <line x1="35" y1="98" x2="120" y2="98" stroke="#e11d48" stroke-width="2.2"/>
    <path d="M120,34 Q165,78 268,94" fill="none" stroke="#e11d48" stroke-width="2.2"/>
    <line x1="120" y1="34" x2="120" y2="98" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,2"/>
    <circle cx="120" cy="34" r="3.5" fill="#dc2626"/>
    <circle cx="120" cy="98" r="3" fill="#ffffff" stroke="#e11d48" stroke-width="1.5"/>
    <text x="120" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">X(n)</text>
    <text x="200" y="48" font-size="9.5" fill="#881337">L(θ) = θ⁻ⁿ · 1{θ ≥ X(n)}</text>
    <text x="200" y="62" font-size="9" fill="#475569">Strictly decreasing!</text>
    <text x="200" y="75" font-size="9" fill="#9f1239">Do NOT set L′(θ) = 0</text>
    <text x="25" y="36" text-anchor="end" font-size="9" fill="#334155">L(θ)</text>
  </g>
</svg>
</div>

${bento(
  span(6, F('Invariance of MLE', '$\\widehat{g(\\theta)}_{\\text{MLE}} = g(\\hat\\theta_{\\text{MLE}})$', 'True for ANY function g (need not be 1–1)')),
  span(6, F('Asymptotic Normality of MLE', '$\\sqrt{n}(\\hat\\theta - \\theta) \\xrightarrow{d} N\\!\\left(0, \\frac{1}{I(\\theta)}\\right)$', 'Under Cramér–Rao regularity conditions'))
)}

${trap('Always check the <b>parameter space $\\Theta$</b>! If the derivative root falls outside $\\Theta$ (e.g., $\\theta \\in [0, 1]$ or $m \\in \\mathbb{N}$), the MLE is the nearest feasible boundary or integer maximizing $L(\\theta)$.')}

<h3 data-sec="6. Confidence Intervals (Z, t, χ², F)">6. Confidence Intervals ($Z, t, \\chi^2, F$)</h3>
${DEF('Pivotal Quantity', 'A function $Q(\\mathbf{X}; \\theta)$ of the sample and unknown parameter $\\theta$ whose distribution does <b>not</b> depend on $\\theta$ (or any nuisance parameters). Inverting $P(a \\le Q(\\mathbf{X}; \\theta) \\le b) = 1 - \\alpha$ yields a $(1-\\alpha)100\\%$ confidence interval.')}

${MATRIX(['Parameter', 'Assumptions', 'Pivot $Q$', '$(1-\\alpha)$ Confidence Interval'], [
  ['$\\mu$ (Normal)', '$\\sigma^2$ known', '$\\frac{\\bar X - \\mu}{\\sigma/\\sqrt{n}} \\sim N(0,1)$', '$\\bar X \\pm z_{\\alpha/2}\\,\\frac{\\sigma}{\\sqrt{n}}$'],
  ['$\\mu$ (Normal)', '$\\sigma^2$ unknown', '$\\frac{\\bar X - \\mu}{S/\\sqrt{n}} \\sim t_{n-1}$', '$\\bar X \\pm t_{n-1,\\alpha/2}\\,\\frac{S}{\\sqrt{n}}$'],
  ['$\\sigma^2$ (Normal)', '$\\mu$ unknown', '$\\frac{(n-1)S^2}{\\sigma^2} \\sim \\chi^2_{n-1}$', '$\\left(\\frac{(n-1)S^2}{\\chi^2_{n-1,\\alpha/2}},\\; \\frac{(n-1)S^2}{\\chi^2_{n-1,1-\\alpha/2}}\\right)$'],
  ['$\\sigma^2$ (Normal)', '$\\mu$ known', '$\\frac{\\sum(X_i-\\mu)^2}{\\sigma^2} \\sim \\chi^2_n$', '$\\left(\\frac{\\sum(X_i-\\mu)^2}{\\chi^2_{n,\\alpha/2}},\\; \\frac{\\sum(X_i-\\mu)^2}{\\chi^2_{n,1-\\alpha/2}}\\right)$'],
  ['$\\sigma_1^2 / \\sigma_2^2$', 'Two indep. Normals', '$\\frac{S_1^2/\\sigma_1^2}{S_2^2/\\sigma_2^2} \\sim F_{n_1-1,n_2-1}$', '$\\left(\\frac{S_1^2/S_2^2}{F_{\\alpha/2}},\\; \\frac{S_1^2}{S_2^2} F\'_{\\alpha/2}\\right)$'],
  ['$\\beta$ in $\\mathrm{Exp}(\\beta)$', 'Mean $\\beta$', '$\\frac{2\\sum X_i}{\\beta} \\sim \\chi^2_{2n}$', '$\\left(\\frac{2\\sum X_i}{\\chi^2_{2n,\\alpha/2}},\\; \\frac{2\\sum X_i}{\\chi^2_{2n,1-\\alpha/2}}\\right)$'],
])}

<div style="margin:10px 0;">
<svg id="est-ci-pivot" viewBox="0 0 680 132" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <!-- Symmetric Z/t -->
  <g transform="translate(20,12)">
    <rect x="0" y="0" width="305" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="152" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Symmetric Pivot: Z or t</text>
    <path d="M25,84 Q75,82 105,54 Q152,16 199,54 Q229,82 280,84" fill="none" stroke="#0284c7" stroke-width="2"/>
    <path d="M90,68 Q152,16 214,68 L214,84 L90,84 Z" fill="rgba(2,132,199,0.14)"/>
    <line x1="25" y1="84" x2="280" y2="84" stroke="#475569" stroke-width="1.2"/>
    <text x="152" y="66" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">1 − α</text>
    <text x="64" y="79" text-anchor="middle" font-size="8.5" fill="#dc2626">α/2</text>
    <text x="242" y="79" text-anchor="middle" font-size="8.5" fill="#dc2626">α/2</text>
    <text x="90" y="98" text-anchor="middle" font-size="8.5" fill="#334155">−z(α/2)</text>
    <text x="214" y="98" text-anchor="middle" font-size="8.5" fill="#334155">+z(α/2)</text>
  </g>
  <!-- Asymmetric Chi-square -->
  <g transform="translate(355,12)">
    <rect x="0" y="0" width="305" height="108" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="152" y="18" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">Right-Skewed Pivot: χ² or F</text>
    <path d="M25,84 Q42,26 88,36 Q155,54 218,76 Q252,82 280,84" fill="none" stroke="#d97706" stroke-width="2"/>
    <path d="M50,48 Q88,36 198,70 L198,84 L50,84 Z" fill="rgba(217,119,6,0.14)"/>
    <line x1="25" y1="84" x2="280" y2="84" stroke="#475569" stroke-width="1.2"/>
    <text x="118" y="68" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">1 − α</text>
    <text x="36" y="79" text-anchor="middle" font-size="8.5" fill="#dc2626">α/2</text>
    <text x="235" y="79" text-anchor="middle" font-size="8.5" fill="#dc2626">α/2</text>
    <text x="58" y="98" text-anchor="middle" font-size="8" fill="#334155">χ²(1−α/2)</text>
    <text x="200" y="98" text-anchor="middle" font-size="8" fill="#334155">χ²(α/2)</text>
  </g>
</svg>
</div>

${key('For the minimum sample size $n$ so that a $(1-\\alpha)$ CI for $\\mu$ (known $\\sigma$) has half-width at most $d$: $z_{\\alpha/2}\\,\\frac{\\sigma}{\\sqrt{n}} \\le d \\implies n \\ge \\left(\\frac{z_{\\alpha/2}\\,\\sigma}{d}\\right)^2$, always round <b>UP</b> to the next integer.')}

<h3 data-sec="7. Simple Linear Regression (OLS)">7. Simple Linear Regression (OLS)</h3>
${C('Model: $Y_i = \\beta_0 + \\beta_1 x_i + \\epsilon_i$, $i = 1, \\dots, n$, where $x_i$ are fixed constants and errors satisfy $E[\\epsilon_i] = 0$, $\\mathrm{Var}(\\epsilon_i) = \\sigma^2$, $\\mathrm{Cov}(\\epsilon_i, \\epsilon_j) = 0$ ($i \\neq j$). Minimizing $\\sum_{i=1}^n (y_i - \\beta_0 - \\beta_1 x_i)^2$ gives the Gauss–Markov <b>BLUE</b> estimators.')}

${bento(
  span(6, F('Slope Estimator', '$\\hat\\beta_1 = \\frac{S_{xy}}{S_{xx}} = \\frac{\\sum (x_i - \\bar x)(Y_i - \\bar Y)}{\\sum (x_i - \\bar x)^2}$', 'Unbiased for β₁')),
  span(6, F('Intercept Estimator', '$\\hat\\beta_0 = \\bar Y - \\hat\\beta_1 \\bar x$', 'Line passes through (x̄, Ȳ)')),
  span(6, F('Variance of Slope', '$\\mathrm{Var}(\\hat\\beta_1) = \\frac{\\sigma^2}{S_{xx}}$', 'Smaller when xᵢ are spread out')),
  span(6, F('Variance of Intercept', '$\\mathrm{Var}(\\hat\\beta_0) = \\sigma^2\\!\\left(\\frac{1}{n} + \\frac{\\bar x^2}{S_{xx}}\\right)$', 'Equals σ²/n if x̄ = 0')),
  span(6, F('Covariance', '$\\mathrm{Cov}(\\hat\\beta_0, \\hat\\beta_1) = -\\frac{\\bar x\\,\\sigma^2}{S_{xx}}$', 'Zero iff x̄ = 0!')),
  span(6, F('Unbiased Error Variance', '$\\hat\\sigma^2 = \\frac{\\mathrm{SSE}}{n-2} = \\frac{\\sum e_i^2}{n-2}$', 'df = n − 2'))
)}

<div style="margin:10px 0;">
<svg id="est-ols-geom" viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <line x1="60" y1="115" x2="610" y2="115" stroke="#475569" stroke-width="1.3"/>
  <line x1="80" y1="122" x2="80" y2="16" stroke="#475569" stroke-width="1.3"/>
  <!-- Fitted line -->
  <line x1="100" y1="102" x2="570" y2="26" stroke="#0284c7" stroke-width="2.2"/>
  <!-- Centroid -->
  <circle cx="335" cy="64" r="5" fill="#dc2626"/>
  <text x="348" y="79" font-size="9.5" font-weight="700" fill="#dc2626">(x̄, Ȳ) centroid</text>
  <!-- Points and vertical residuals -->
  <line x1="155" y1="93" x2="155" y2="74" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="3,2"/>
  <circle cx="155" cy="74" r="4" fill="#0f172a"/>
  <line x1="230" y1="81" x2="230" y2="96" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="3,2"/>
  <circle cx="230" cy="96" r="4" fill="#0f172a"/>
  <line x1="420" y1="50" x2="420" y2="31" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="3,2"/>
  <circle cx="420" cy="31" r="4" fill="#0f172a"/>
  <line x1="505" y1="36" x2="505" y2="54" stroke="#e11d48" stroke-width="1.4" stroke-dasharray="3,2"/>
  <circle cx="505" cy="54" r="4" fill="#0f172a"/>
  <text x="428" y="42" font-size="9" fill="#be123c">eᵢ = Yᵢ − Ŷᵢ</text>
  <text x="530" y="23" font-size="10" font-weight="700" fill="#0369a1">ŷ = β̂₀ + β̂₁x</text>
  <text x="612" y="128" text-anchor="end" font-size="9.5" fill="#334155">x</text>
  <text x="72" y="22" text-anchor="end" font-size="9.5" fill="#334155">Y</text>
  <text x="150" y="130" font-size="9" fill="#475569">Identities:  Σeᵢ = 0  ·  Σxᵢeᵢ = 0  ·  ΣŶᵢeᵢ = 0  ·  SST = SSR + SSE</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Minimum Sample Size for Normal CI (JAM MS 2026 Q57)',
  'Let $X_1, \\dots, X_n$ be a random sample from $N(\\mu, 1)$. Find the minimum integer $n$ such that $P(2\\bar X - 1 < 2\\mu < 2\\bar X + 1) \\ge 0.99$. (Given $\\Phi(2.58) = 0.9951$.)',
  'Divide the inequality by $2$: $\\bar X - 0.5 < \\mu < \\bar X + 0.5 \\iff |\\sqrt{n}(\\bar X - \\mu)| < 0.5\\sqrt{n}$.<br/>Since $\\sqrt{n}(\\bar X - \\mu) \\sim N(0,1)$, we need $2\\Phi(0.5\\sqrt{n}) - 1 \\ge 0.99 \\implies \\Phi(0.5\\sqrt{n}) \\ge 0.995$.<br/>Thus $0.5\\sqrt{n} \\ge 2.576 \\implies \\sqrt{n} \\ge 5.152 \\implies n \\ge 26.54$. Minimum integer: <b>$n = 27$</b>.')}

${ex('2. Method of Moments for Beta-Type PDF (JAM MS 2026 Q48)',
  'Let $X_1, X_2, X_3, X_4$ be i.i.d. with $f(x) = \\alpha(\\alpha+1)x^{\\alpha-1}(1-x)$ for $0<x<1$, $\\alpha>0$. For observed data $0.2, 0.1, 0.3, 0.4$, find the MoM estimate of $\\alpha$.',
  'Recognize $\\mathrm{Beta}(\\alpha, 2)$, so $E[X] = \\frac{\\alpha}{\\alpha + 2}$.<br/>Sample mean: $\\bar x = \\frac{0.2 + 0.1 + 0.3 + 0.4}{4} = 0.25$.<br/>Set $\\frac{\\hat\\alpha}{\\hat\\alpha + 2} = \\frac{1}{4} \\implies 4\\hat\\alpha = \\hat\\alpha + 2 \\implies \\hat\\alpha = \\frac{2}{3} \\approx$ <b>$0.67$</b>.')}

${ex('3. MLE of Transformed Exponential-Type PDF (JAM MS 2026 Q24)',
  'Let $X_1, \\dots, X_n$ be i.i.d. with $f(x) = \\frac{1}{2\\beta^3} e^{3x - e^x/\\beta}$, $x \\in \\mathbb{R}$, $\\beta > 0$. Find the MLE of $\\beta$.',
  'Log-likelihood: $\\ell(\\beta) = -n\\ln 2 - 3n\\ln\\beta + 3\\sum x_i - \\frac{1}{\\beta}\\sum e^{x_i}$.<br/>Differentiate: $\\ell\'(\\beta) = -\\frac{3n}{\\beta} + \\frac{1}{\\beta^2}\\sum e^{x_i} = 0 \\implies \\hat\\beta = \\mathbf{\\frac{1}{3n}\\sum_{i=1}^n e^{X_i}}$.<br/>Check: $\\ell\'\'(\\hat\\beta) = \\frac{3n}{\\hat\\beta^2} - \\frac{2\\sum e^{x_i}}{\\hat\\beta^3} = -\\frac{3n}{\\hat\\beta^2} < 0$, confirming a global maximum.')}

${ex('4. Sufficiency via Neyman Factorization (JAM MS 2025 Q38)',
  'Let $X_1, \\dots, X_n$ ($n>1$) be i.i.d. from $f(x;\\theta) = \\theta x^{\\theta-1}$ on $(0,1)$, $\\theta>0$. Which of $\\prod X_i$, $\\sum \\ln X_i$, $\\sum X_i$, $(\\prod X_i)^{1/n}$ are sufficient for $\\theta$?',
  'Joint pdf: $f(\\mathbf{x};\\theta) = \\theta^n \\left(\\prod_{i=1}^n x_i\\right)^{\\theta-1} \\mathbf{1}_{(0,1)}(x_{(1)})\\mathbf{1}_{(0,1)}(x_{(n)}) = \\left[\\theta^n \\exp\\!\\left(\\theta \\sum \\ln x_i\\right)\\right] \\cdot \\left[\\prod x_i^{-1} \\mathbf{1}\\right]$.<br/>By factorization, $T = \\sum \\ln X_i$ is sufficient, and every 1–1 function of it — $\\prod X_i$ and $(\\prod X_i)^{1/n}$ — is <b>sufficient</b>. $\\sum X_i$ is <b>NOT</b> sufficient.')}

${ex('5. UMVUE &amp; CRLB for Exponential Mean (JAM MS 2026 Q40 style)',
  'Let $X_1, \\dots, X_n$ ($n>1$) be i.i.d. $\\mathrm{Exp}(\\text{mean } \\beta)$ and $T = \\sum_{i=1}^n X_i$. Find the UMVUE of (a) $\\beta$, (b) $1/\\beta$, and (c) check whether the UMVUE of $\\beta$ attains the CRLB.',
  '$T \\sim \\mathrm{Gamma}(n, \\beta)$ is complete and sufficient for $\\beta$.<br/>(a) $E[T/n] = \\beta \\implies$ UMVUE is $\\bar X = T/n$. Since $\\mathrm{Var}(\\bar X) = \\frac{\\beta^2}{n} = \\frac{1}{I_n(\\beta)}$, it <b>attains the CRLB</b>.<br/>(b) $E[1/T] = \\frac{1}{(n-1)\\beta} \\implies$ UMVUE of $1/\\beta$ is $\\mathbf{\\frac{n-1}{T}}$.')}

${ex('6. OLS Variance &amp; Covariance with Balanced Design (JAM MS 2025 Q39)',
  'In $Y_i = \\beta_0 + \\beta_1 x_i + \\epsilon_i$ with $x_i = (-1)^i$ for $i = 1, \\dots, 20$, errors uncorrelated with mean $0$ and variance $\\sigma^2$. Find $\\mathrm{Var}(\\hat\\beta_0)$, $\\mathrm{Var}(\\hat\\beta_1)$, and $\\mathrm{Cov}(\\hat\\beta_0, \\hat\\beta_1)$.',
  'Here $n = 20$, $\\bar x = \\frac{1}{20}\\sum_{i=1}^{20} (-1)^i = 0$, and $S_{xx} = \\sum_{i=1}^{20} (-1)^{2i} = 20$.<br/>Hence $\\mathrm{Var}(\\hat\\beta_0) = \\sigma^2\\left(\\frac{1}{20} + 0\\right) = \\mathbf{\\frac{\\sigma^2}{20}}$, $\\mathrm{Var}(\\hat\\beta_1) = \\frac{\\sigma^2}{S_{xx}} = \\mathbf{\\frac{\\sigma^2}{20}}$, and $\\mathrm{Cov}(\\hat\\beta_0, \\hat\\beta_1) = -\\frac{\\bar x\\sigma^2}{S_{xx}} = \\mathbf{0}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM MS Exam', [
  'Always write indicator functions $\\mathbf{1}_{\\{\\text{support}\\}}$ in the likelihood before factoring for sufficiency or differentiating for MLE.',
  'Check CRLB regularity conditions FIRST — never apply CRLB to $U(0,\\theta)$, $U(\\theta, \\theta+1)$, or shifted $\\mathrm{Exp}(\\theta, \\beta)$.',
  'MLE is invariant under ANY $g(\\theta)$ and is always a function of the sufficient statistic; unbiasedness is NOT invariant.',
  'If $S$ is complete and sufficient, any unbiased function $\\phi(S)$ is the unique UMVUE (even if its variance strictly exceeds the CRLB).',
  'For $\\chi^2$ and $F$ CIs, put the <b>larger</b> critical value $\\chi^2_{\\alpha/2}$ in the <b>denominator of the lower limit</b>.',
  'In SLR, $\\mathrm{Cov}(\\hat\\beta_0, \\hat\\beta_1) = 0 \\iff \\bar x = 0$; always remember $\\sum e_i = 0$ and $\\hat\\sigma^2 = \\mathrm{SSE}/(n-2)$.',
])}
{{CTA}}`
