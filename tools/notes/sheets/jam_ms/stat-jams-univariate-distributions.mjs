import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM MS revision guide to univariate distributions: CDFs, discrete & continuous families, MGFs, memoryless property, transformations, and probability inequalities.',
  refs: ['Hogg, McKean & Craig — Introduction to Mathematical Statistics', 'Rohatgi & Saleh — An Introduction to Probability and Statistics', 'IIT JAM MS PYQs (2016–2026)'],
  scope: 'random-variables-cdf · discrete-distributions · continuous-distributions · expectation-mgf · transformations · inequalities',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '72 (2016–2026) — 38 MCQ, 6 MSQ, 28 NAT'],
  ['Weightage', 'Highest-yield single chapter in JAM MS (~12–16 marks)'],
  ['Focus', 'Expectation & MGF (21), Discrete (19), Continuous (11), Transformations (11)'],
  ['Traps', 'Geometric support {0,1,...} vs {1,2,...}; rate vs scale in Exp/Gamma; Cauchy has no mean; mixed CDF jumps'],
])}

${MAP('Big-Picture Concept Map — Univariate Distributions', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <defs>
    <marker id="uvd-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="240" y="8" width="200" height="36" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="340" y="30" text-anchor="middle" font-size="12" font-weight="700" fill="#1e1b4b">Random Variable X &amp; CDF F(x)</text>

  <line x1="270" y1="44" x2="105" y2="72" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#uvd-arr)"/>
  <line x1="340" y1="44" x2="340" y2="72" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#uvd-arr)"/>
  <line x1="410" y1="44" x2="575" y2="72" stroke="#4f46e5" stroke-width="1.4" marker-end="url(#uvd-arr)"/>

  <rect x="18" y="74" width="175" height="34" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="105" y="95" text-anchor="middle" font-size="11" font-weight="600" fill="#14532d">Discrete (PMF)</text>

  <rect x="252" y="74" width="176" height="34" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.3"/>
  <text x="340" y="95" text-anchor="middle" font-size="11" font-weight="600" fill="#7c2d12">Continuous (PDF)</text>

  <rect x="487" y="74" width="175" height="34" rx="7" fill="#faf5ff" stroke="#9333ea" stroke-width="1.3"/>
  <text x="575" y="95" text-anchor="middle" font-size="11" font-weight="600" fill="#581c87">Mixed (Jumps + Density)</text>

  <line x1="105" y1="108" x2="160" y2="122" stroke="#64748b" stroke-width="1.1"/>
  <line x1="340" y1="108" x2="340" y2="122" stroke="#64748b" stroke-width="1.1"/>
  <line x1="575" y1="108" x2="520" y2="122" stroke="#64748b" stroke-width="1.1"/>

  <rect x="85" y="122" width="150" height="26" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
  <text x="160" y="139" text-anchor="middle" font-size="10" fill="#334155">Moments &amp; MGF</text>

  <rect x="265" y="122" width="150" height="26" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
  <text x="340" y="139" text-anchor="middle" font-size="10" fill="#334155">Transformations Y = g(X)</text>

  <rect x="445" y="122" width="150" height="26" rx="6" fill="#f8fafc" stroke="#94a3b8" stroke-width="1"/>
  <text x="520" y="139" text-anchor="middle" font-size="10" fill="#334155">Inequalities &amp; Bounds</text>
</svg>`, 'Every JAM MS univariate problem connects a distribution law (PMF/PDF/CDF) to moments, transformations, or probability bounds.')}

<h3 data-sec="Random Variables & CDF">1. Random Variables &amp; Cumulative Distribution Function (CDF)</h3>
${DEF('Cumulative Distribution Function (CDF)', 'For any random variable $X$, $F_X(x) = P(X \\le x)$ for all $x \\in \\mathbb{R}$. It uniquely determines the probability distribution of $X$.')}
${PTS('Four Axioms of a Valid CDF', [
  '<b>Non-decreasing:</b> $x_1 < x_2 \\implies F(x_1) \\le F(x_2)$.',
  '<b>Right-continuous:</b> $\\lim_{h \\to 0^+} F(x + h) = F(x)$ for every $x \\in \\mathbb{R}$.',
  '<b>Boundary limits:</b> $\\lim_{x \\to -\\infty} F(x) = 0$ and $\\lim_{x \\to +\\infty} F(x) = 1$.',
  '<b>Point mass (jump):</b> $P(X = x) = F(x) - F(x^-)$ where $F(x^-) = \\lim_{t \\uparrow x} F(t)$.',
])}
${bento(
  span(6, F('Interval Probabilities', '$P(a < X \\le b) = F(b) - F(a)$', 'Also $P(a \\le X \\le b) = F(b) - F(a^-)$')),
  span(6, F('Survival Function', '$S(x) = P(X > x) = 1 - F(x)$', 'Useful for tail-sum expectation')),
  span(12, F('Mixed RV Example (JAM 2025)', '$Y = \\min\\{X, 2\\},\\ X \\sim \\mathrm{Exp}(\\lambda) \\implies F_Y(y) = \\begin{cases}0, & y < 0,\\\\ 1 - e^{-\\lambda y}, & 0 \\le y < 2,\\\\ 1, & y \\ge 2.\\end{cases}$', 'Jump of size $e^{-2\\lambda}$ at $y = 2$')),
)}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <!-- Left: Discrete / Mixed CDF -->
  <text x="165" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Mixed CDF: Y = min(X, 2), X ~ Exp(λ)</text>
  <line x1="40" y1="145" x2="295" y2="145" stroke="#334155" stroke-width="1.2"/>
  <line x1="40" y1="145" x2="40" y2="28" stroke="#334155" stroke-width="1.2"/>
  <text x="300" y="148" font-size="10" fill="#334155">y</text>
  <text x="26" y="34" font-size="10" fill="#334155">F(y)</text>
  <line x1="40" y1="45" x2="290" y2="45" stroke="#cbd5e1" stroke-dasharray="3,3" stroke-width="1"/>
  <text x="34" y="49" text-anchor="end" font-size="9.5" fill="#475569">1</text>
  <text x="34" y="148" text-anchor="end" font-size="9.5" fill="#475569">0</text>
  <!-- Flat at 0 -->
  <line x1="40" y1="145" x2="70" y2="145" stroke="#4f46e5" stroke-width="2.2"/>
  <!-- Exp curve up to y=2 (x=210) -->
  <path d="M 70 145 Q 115 80 210 68" fill="none" stroke="#4f46e5" stroke-width="2.2"/>
  <!-- Open circle at (210, 68), filled circle at (210, 45) -->
  <circle cx="210" cy="68" r="3.8" fill="#ffffff" stroke="#4f46e5" stroke-width="1.8"/>
  <circle cx="210" cy="45" r="3.8" fill="#4f46e5"/>
  <line x1="210" y1="45" x2="290" y2="45" stroke="#4f46e5" stroke-width="2.2"/>
  <line x1="210" y1="68" x2="210" y2="145" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1"/>
  <text x="210" y="159" text-anchor="middle" font-size="9.5" fill="#334155">2</text>
  <text x="220" y="61" font-size="9.5" fill="#dc2626" font-weight="600">jump = e⁻²λ</text>

  <!-- Right: Continuous CDF -->
  <text x="515" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Continuous CDF: Smooth S-Curve &amp; Median</text>
  <line x1="385" y1="145" x2="645" y2="145" stroke="#334155" stroke-width="1.2"/>
  <line x1="385" y1="145" x2="385" y2="28" stroke="#334155" stroke-width="1.2"/>
  <text x="650" y="148" font-size="10" fill="#334155">x</text>
  <line x1="385" y1="45" x2="640" y2="45" stroke="#cbd5e1" stroke-dasharray="3,3" stroke-width="1"/>
  <line x1="385" y1="95" x2="515" y2="95" stroke="#16a34a" stroke-dasharray="3,3" stroke-width="1"/>
  <line x1="515" y1="95" x2="515" y2="145" stroke="#16a34a" stroke-dasharray="3,3" stroke-width="1"/>
  <text x="379" y="49" text-anchor="end" font-size="9.5" fill="#475569">1</text>
  <text x="379" y="99" text-anchor="end" font-size="9.5" fill="#16a34a" font-weight="600">0.5</text>
  <text x="379" y="148" text-anchor="end" font-size="9.5" fill="#475569">0</text>
  <path d="M 390 144 C 455 144, 480 120, 515 95 C 550 70, 575 46, 638 46" fill="none" stroke="#0d9488" stroke-width="2.2"/>
  <circle cx="515" cy="95" r="3.8" fill="#16a34a"/>
  <text x="515" y="159" text-anchor="middle" font-size="9.5" fill="#16a34a" font-weight="600">median m</text>
</svg>
</div>

<h3 data-sec="Discrete Distributions">2. Discrete Probability Distributions</h3>
${C('Discrete random variables take countable values with PMF $p(x) = P(X=x) \\ge 0$ and $\\sum_x p(x) = 1$. Memorize every mean, variance, and MGF below — JAM MS asks them directly and via MGF identification.')}
${MATRIX(
  ['Distribution', 'PMF p(x) & Support', 'Mean E[X]', 'Variance Var(X)', 'MGF M(t)'],
  [
    ['<b>Bernoulli</b>($p$)', '$p^x(1-p)^{1-x},\\ x\\in\\{0,1\\}$', '$p$', '$p(1-p)$', '$1-p+pe^t$'],
    ['<b>Binomial</b>($n,p$)', '$\\binom{n}{x}p^x(1-p)^{n-x},\\ x=0,\\dots,n$', '$np$', '$np(1-p)$', '$(1-p+pe^t)^n$'],
    ['<b>Poisson</b>($\\lambda$)', '$e^{-\\lambda}\\frac{\\lambda^x}{x!},\\ x=0,1,2,\\dots$', '$\\lambda$', '$\\lambda$', '$e^{\\lambda(e^t-1)}$'],
    ['<b>Geometric</b>($p$)<br><small>trials to 1st success</small>', '$p(1-p)^{x-1},\\ x=1,2,\\dots$', '$\\frac{1}{p}$', '$\\frac{1-p}{p^2}$', '$\\frac{pe^t}{1-(1-p)e^t}$'],
    ['<b>Neg. Binomial</b>($r,p$)<br><small>trials to r-th success</small>', '$\\binom{x-1}{r-1}p^r(1-p)^{x-r},\\ x=r,r+1,\\dots$', '$\\frac{r}{p}$', '$\\frac{r(1-p)}{p^2}$', '$\\left(\\frac{pe^t}{1-(1-p)e^t}\\right)^r$'],
    ['<b>Hypergeometric</b>($N,K,n$)', '$\\frac{\\binom{K}{x}\\binom{N-K}{n-x}}{\\binom{N}{n}}$', '$n\\frac{K}{N}$', '$n\\frac{K}{N}\\left(1-\\frac{K}{N}\\right)\\frac{N-n}{N-1}$', 'No closed form'],
  ]
)}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <!-- Panel 1: Binomial(10, 0.3) -->
  <text x="115" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Binomial(n=10, p=0.3)</text>
  <line x1="25" y1="125" x2="205" y2="125" stroke="#334155" stroke-width="1"/>
  <rect x="33" y="117" width="12" height="8" fill="#4f46e5" rx="1"/>
  <rect x="51" y="92" width="12" height="33" fill="#4f46e5" rx="1"/>
  <rect x="69" y="60" width="12" height="65" fill="#4f46e5" rx="1"/>
  <rect x="87" y="45" width="12" height="80" fill="#4f46e5" rx="1"/>
  <rect x="105" y="62" width="12" height="63" fill="#4f46e5" rx="1"/>
  <rect x="123" y="88" width="12" height="37" fill="#4f46e5" rx="1"/>
  <rect x="141" y="108" width="12" height="17" fill="#4f46e5" rx="1"/>
  <rect x="159" y="119" width="12" height="6" fill="#4f46e5" rx="1"/>
  <text x="115" y="141" text-anchor="middle" font-size="9.5" fill="#475569">μ = 3, σ² = 2.1 (μ &gt; σ²)</text>

  <!-- Panel 2: Poisson(3) -->
  <text x="340" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Poisson(λ = 3)</text>
  <line x1="250" y1="125" x2="430" y2="125" stroke="#334155" stroke-width="1"/>
  <rect x="258" y="112" width="12" height="13" fill="#0d9488" rx="1"/>
  <rect x="276" y="85" width="12" height="40" fill="#0d9488" rx="1"/>
  <rect x="294" y="60" width="12" height="65" fill="#0d9488" rx="1"/>
  <rect x="312" y="60" width="12" height="65" fill="#0d9488" rx="1"/>
  <rect x="330" y="77" width="12" height="48" fill="#0d9488" rx="1"/>
  <rect x="348" y="96" width="12" height="29" fill="#0d9488" rx="1"/>
  <rect x="366" y="111" width="12" height="14" fill="#0d9488" rx="1"/>
  <rect x="384" y="119" width="12" height="6" fill="#0d9488" rx="1"/>
  <text x="340" y="141" text-anchor="middle" font-size="9.5" fill="#475569">μ = λ = 3, σ² = λ = 3 (bimodal at 2, 3)</text>

  <!-- Panel 3: Geometric(0.4) -->
  <text x="565" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Geometric(p = 0.4)</text>
  <line x1="475" y1="125" x2="655" y2="125" stroke="#334155" stroke-width="1"/>
  <rect x="485" y="38" width="16" height="87" fill="#ea580c" rx="1"/>
  <rect x="509" y="73" width="16" height="52" fill="#ea580c" rx="1"/>
  <rect x="533" y="94" width="16" height="31" fill="#ea580c" rx="1"/>
  <rect x="557" y="106" width="16" height="19" fill="#ea580c" rx="1"/>
  <rect x="581" y="114" width="16" height="11" fill="#ea580c" rx="1"/>
  <rect x="605" y="118" width="16" height="7" fill="#ea580c" rx="1"/>
  <text x="565" y="141" text-anchor="middle" font-size="9.5" fill="#475569">strictly decreasing; memoryless</text>
</svg>
</div>

${key('<b>Poisson limit of Binomial:</b> If $n \\to \\infty$, $p \\to 0$ with $np \\to \\lambda > 0$, then $\\mathrm{Bin}(n,p) \\xrightarrow{d} \\mathrm{Poisson}(\\lambda)$.<br><b>Reproductive property:</b> Sums of independent $\\mathrm{Bin}(n_i, p)$ are $\\mathrm{Bin}(\\sum n_i, p)$; sums of independent $\\mathrm{Poisson}(\\lambda_i)$ are $\\mathrm{Poisson}(\\sum \\lambda_i)$.')}
${trap('<b>Geometric &amp; Negative Binomial convention trap:</b> If $X$ counts <i>failures before</i> the 1st success ($x=0,1,2,\\dots$), then $E[X] = (1-p)/p$, while variance stays $(1-p)/p^2$. Always read the problem wording carefully!')}

<h3 data-sec="Continuous Distributions">3. Continuous Probability Distributions</h3>
${C('For a continuous RV, $f(x) \\ge 0$, $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$, and $P(X = c) = 0$ for every single point $c$.')}
${MATRIX(
  ['Distribution', 'PDF f(x) & Support', 'Mean E[X]', 'Variance Var(X)', 'MGF M(t)'],
  [
    ['<b>Uniform</b>($a,b$)', '$\\frac{1}{b-a},\\ a < x < b$', '$\\frac{a+b}{2}$', '$\\frac{(b-a)^2}{12}$', '$\\frac{e^{tb}-e^{ta}}{t(b-a)}$'],
    ['<b>Exponential</b>($\\lambda$)<br><small>rate $\\lambda > 0$</small>', '$\\lambda e^{-\\lambda x},\\ x > 0$', '$\\frac{1}{\\lambda}$', '$\\frac{1}{\\lambda^2}$', '$\\frac{\\lambda}{\\lambda - t},\\ t < \\lambda$'],
    ['<b>Gamma</b>($\\alpha,\\lambda$)<br><small>shape $\\alpha$, rate $\\lambda$</small>', '$\\frac{\\lambda^\\alpha}{\\Gamma(\\alpha)} x^{\\alpha-1} e^{-\\lambda x},\\ x > 0$', '$\\frac{\\alpha}{\\lambda}$', '$\\frac{\\alpha}{\\lambda^2}$', '$\\left(\\frac{\\lambda}{\\lambda - t}\\right)^\\alpha,\\ t < \\lambda$'],
    ['<b>Beta</b>($\\alpha,\\beta$)', '$\\frac{1}{B(\\alpha,\\beta)} x^{\\alpha-1}(1-x)^{\\beta-1},\\ 0<x<1$', '$\\frac{\\alpha}{\\alpha+\\beta}$', '$\\frac{\\alpha\\beta}{(\\alpha+\\beta)^2(\\alpha+\\beta+1)}$', 'Series form'],
    ['<b>Normal</b>($\\mu,\\sigma^2$)', '$\\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{(x-\\mu)^2}{2\\sigma^2}},\\ x\\in\\mathbb{R}$', '$\\mu$', '$\\sigma^2$', '$e^{\\mu t + \\frac{1}{2}\\sigma^2 t^2}$'],
    ['<b>Weibull</b>($k,\\lambda$)<br><small>shape $k$, scale $\\lambda$</small>', '$\\frac{k}{\\lambda}\\left(\\frac{x}{\\lambda}\\right)^{k-1} e^{-(x/\\lambda)^k},\\ x>0$', '$\\lambda\\Gamma\\!\\left(1+\\frac{1}{k}\\right)$', '$\\lambda^2\\!\\left[\\Gamma\\!\\left(1+\\frac{2}{k}\\right)-\\Gamma^2\\!\\left(1+\\frac{1}{k}\\right)\\right]$', 'Only for $k\\ge 1$'],
    ['<b>Cauchy</b>($x_0,\\gamma$)', '$\\frac{1}{\\pi\\gamma\\left[1+\\left(\\frac{x-x_0}{\\gamma}\\right)^2\\right]},\\ x\\in\\mathbb{R}$', '<b>Does not exist</b>', '<b>Does not exist</b>', '<b>Does not exist</b>'],
  ]
)}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 165" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <!-- Left: Normal vs Cauchy vs Exp -->
  <text x="170" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Normal(0,1) vs Cauchy(0,1) — Heavy Tails</text>
  <line x1="30" y1="138" x2="310" y2="138" stroke="#334155" stroke-width="1.1"/>
  <line x1="170" y1="138" x2="170" y2="28" stroke="#cbd5e1" stroke-dasharray="3,3" stroke-width="1"/>
  <!-- Normal(0,1) -->
  <path d="M 40 137 C 85 137, 120 120, 140 80 C 155 48, 162 35, 170 35 C 178 35, 185 48, 200 80 C 220 120, 255 137, 300 137" fill="none" stroke="#4f46e5" stroke-width="2.1"/>
  <!-- Cauchy(0,1) -->
  <path d="M 40 130 C 85 126, 120 112, 145 84 C 158 67, 164 56, 170 56 C 176 56, 182 67, 195 84 C 220 112, 255 126, 300 130" fill="none" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3"/>
  <line x1="215" y1="42" x2="235" y2="42" stroke="#4f46e5" stroke-width="2.1"/>
  <text x="240" y="45" font-size="9.5" fill="#1e293b">N(0,1)</text>
  <line x1="215" y1="56" x2="235" y2="56" stroke="#dc2626" stroke-width="1.8" stroke-dasharray="5,3"/>
  <text x="240" y="59" font-size="9.5" fill="#1e293b">Cauchy(0,1)</text>
  <text x="170" y="153" text-anchor="middle" font-size="9.5" fill="#475569">Cauchy tails decay as 1/x² → E[|X|] = ∞</text>

  <!-- Right: Weibull PDF shapes -->
  <text x="515" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Weibull(k, λ=1) Shapes by k</text>
  <line x1="375" y1="138" x2="650" y2="138" stroke="#334155" stroke-width="1.1"/>
  <line x1="375" y1="138" x2="375" y2="28" stroke="#334155" stroke-width="1.1"/>
  <!-- k=1 (Exponential) -->
  <path d="M 375 40 Q 430 115 635 136" fill="none" stroke="#ea580c" stroke-width="1.9"/>
  <!-- k=2 (Rayleigh) -->
  <path d="M 375 138 Q 415 58 460 72 Q 520 105 635 136" fill="none" stroke="#0d9488" stroke-width="2"/>
  <!-- k=3.5 (bell-like) -->
  <path d="M 375 138 Q 445 135 480 60 Q 505 28 530 78 Q 565 130 635 138" fill="none" stroke="#4f46e5" stroke-width="2"/>
  <text x="570" y="46" font-size="9.5" fill="#ea580c" font-weight="600">k = 1 (Exp)</text>
  <text x="570" y="61" font-size="9.5" fill="#0d9488" font-weight="600">k = 2 (Rayleigh)</text>
  <text x="570" y="76" font-size="9.5" fill="#4f46e5" font-weight="600">k = 3.5 (Bell)</text>
  <text x="515" y="153" text-anchor="middle" font-size="9.5" fill="#475569">F(x) = 1 − exp(−(x/λ)^k) for x &gt; 0</text>
</svg>
</div>

${NCERT('<b>Special cases to spot instantly:</b> $\\mathrm{Gamma}(1,\\lambda) = \\mathrm{Exp}(\\lambda)$; $\\mathrm{Gamma}(n/2, 1/2) = \\chi^2_n$; $\\mathrm{Beta}(1,1) = \\mathrm{Unif}(0,1)$; $\\mathrm{Weibull}(2,\\sqrt{2}\\sigma) = \\mathrm{Rayleigh}(\\sigma)$.')}
${trap('<b>Rate vs scale parameterization:</b> In JAM MS, $\\mathrm{Exp}(\\lambda)$ usually uses the <i>rate</i> $\\lambda$ ($f(x)=\\lambda e^{-\\lambda x}$, mean $1/\\lambda$). Always check whether the paper writes $e^{-\\lambda x}$ or $e^{-x/\\theta}$.')}

<h3 data-sec="Expectation, Moments & MGF">4. Expectation, Variance, Moments &amp; MGF</h3>
${bento(
  span(6, F('LOTUS', '$E[g(X)] = \\int g(x)f(x)\\,dx$', 'Or $\\sum g(x)p(x)$ in discrete case')),
  span(6, F('Tail-Sum Formula ($X \\ge 0$)', '$E[X] = \\int_0^{\\infty} P(X > x)\\,dx$', 'Super fast for $\\min/\\max$ &amp; CDF problems!')),
  span(6, F('Variance &amp; Scaling', '$\\mathrm{Var}(aX+b) = a^2\\mathrm{Var}(X)$', '$\\mathrm{Var}(X) = E[X^2] - (E[X])^2$')),
  span(6, F('Moment Generating Function', '$M_X(t) = E[e^{tX}],\\quad E[X^k] = M_X^{(k)}(0)$', 'Uniquely identifies distribution if finite near 0')),
  span(12, F('Cumulant Generating Function (CGF)', '$K_X(t) = \\ln M_X(t) \\implies K_X\'(0) = \\mu,\\quad K_X\'\'(0) = \\sigma^2$', 'For independent sums: $M_{X+Y}(t) = M_X(t)M_Y(t)$, $K_{X+Y}(t) = K_X(t)+K_Y(t)$')),
)}
${key('<b>Conditional expectation:</b> For an event $A$ with $P(A) > 0$, $E[X \\mid A] = \\dfrac{E[X\\,\\mathbf{1}_A]}{P(A)}$. Law of total expectation: $E[X] = \\sum_i E[X\\mid A_i]P(A_i)$.')}

<h3 data-sec="Memoryless Property">5. Memoryless Property</h3>
${DEF('Memoryless Property', 'A non-negative RV $X$ is <i>memoryless</i> if for all $s, t \\ge 0$, $P(X > s + t \\mid X > s) = P(X > t)$. Equivalently, $S(s+t) = S(s)S(t)$ (Cauchy functional equation).')}
${VS(
  ['Continuous: Exponential($\\lambda$)', '<b>Unique</b> continuous memoryless distribution.', 'Survival: $S(t) = e^{-\\lambda t}$.', '$\\min(X_1,\\dots,X_n) \\sim \\mathrm{Exp}(\\sum \\lambda_i)$.'],
  ['Discrete: Geometric($p$)', '<b>Unique</b> discrete memoryless distribution.', 'Survival: $P(X > k) = (1-p)^k$ (for support $\\{1,2,\\dots\\}$).', 'Waiting time restarts after each failure.'],
)}
<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 130" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, Arial, sans-serif">
  <text x="340" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Exponential Survival Curve: P(X &gt; s + t | X &gt; s) = P(X &gt; t)</text>
  <line x1="60" y1="108" x2="620" y2="108" stroke="#334155" stroke-width="1.2"/>
  <line x1="60" y1="108" x2="60" y2="28" stroke="#334155" stroke-width="1.2"/>
  <path d="M 60 32 Q 200 72 600 105" fill="none" stroke="#4f46e5" stroke-width="2.2"/>
  <!-- Shaded region 0 to s -->
  <line x1="220" y1="68" x2="220" y2="108" stroke="#dc2626" stroke-dasharray="3,3" stroke-width="1.3"/>
  <line x1="380" y1="88" x2="380" y2="108" stroke="#16a34a" stroke-dasharray="3,3" stroke-width="1.3"/>
  <text x="220" y="121" text-anchor="middle" font-size="10" fill="#dc2626" font-weight="600">s</text>
  <text x="380" y="121" text-anchor="middle" font-size="10" fill="#16a34a" font-weight="600">s + t</text>
  <text x="300" y="66" text-anchor="middle" font-size="9.5" fill="#1e293b">Rescaled tail = original S(t)</text>
  <text x="52" y="36" text-anchor="end" font-size="9.5" fill="#475569">1</text>
  <text x="52" y="111" text-anchor="end" font-size="9.5" fill="#475569">0</text>
</svg>
</div>

<h3 data-sec="Transformations">6. Transformations of Random Variables</h3>
${STEPS('Two Standard Methods for Y = g(X)', [
  '<b>CDF Method (always works):</b> Write $F_Y(y) = P(g(X) \\le y)$, express as an event in $X$, compute via $F_X$, and differentiate to get $f_Y(y)$.',
  '<b>Jacobian Method (piecewise monotone $g$):</b> Solve $y = g(x)$ for all roots $x_1, x_2, \\dots, x_k$ and sum: $f_Y(y) = \\sum_{i=1}^{k} f_X(x_i)\\left|\\frac{dx_i}{dy}\\right|$.',
  '<b>Probability Integral Transform:</b> If $X$ is continuous with strictly increasing CDF $F_X$, then $U = F_X(X) \\sim \\mathrm{Unif}(0,1)$.',
])}
${bento(
  span(6, F('Inverse Jacobian', '$J = \\left|\\frac{dx}{dy}\\right| = \\frac{1}{|g\'(x)|}$', 'For $Y = X^4$ ($X>0$): $\\frac{dx}{dy} = \\frac{1}{4}y^{-3/4}$')),
  span(6, F('Symmetry Shortcut ($Z = |X|$)', '$f_Z(z) = f_X(z) + f_X(-z),\\quad z > 0$', 'For symmetric $X$ around 0: $2f_X(z)$')),
)}

<h3 data-sec="Inequalities">7. Probability Inequalities</h3>
${T(
  ['Inequality', 'Statement', 'When to Use'],
  [
    ['<b>Markov</b>', '$P(X \\ge a) \\le \\frac{E[X]}{a}$ for $X \\ge 0,\\ a > 0$', 'Only mean is known, non-negative RV'],
    ['<b>Chebyshev</b>', '$P(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2}$ (equivalently $P(|X-\\mu| < k\\sigma) \\ge 1 - \\frac{1}{k^2}$)', 'Mean &amp; variance known; lower bound on interval probability'],
    ['<b>Jensen</b>', 'Convex $\\phi$: $E[\\phi(X)] \\ge \\phi(E[X])$<br>Concave $\\phi$: $E[\\phi(X)] \\le \\phi(E[X])$', 'Comparing $E[X^2]$ vs $(E[X])^2$, $E[1/X]$ vs $1/E[X]$, $E[\\ln X]$ vs $\\ln E[X]$'],
    ['<b>Cauchy–Schwarz</b>', '$(E[XY])^2 \\le E[X^2]E[Y^2]$', 'Bounding covariance or moments; equality $\\iff Y = cX$ a.s.'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Transformations &amp; Median (JAM MS 2026 Q54, NAT)',
  'Let $f(x) = \\frac{3}{4}x(2-x)$ for $0 < x < 2$, and $0$ otherwise. If $Z = |X - 1|$ and $m$ is the median of $Z$, find $12m - 4m^3$.',
  'Let $U = X - 1 \\in (-1, 1)$. Then $f_U(u) = \\frac{3}{4}(1+u)(1-u) = \\frac{3}{4}(1-u^2)$, which is symmetric about $0$.<br>For $Z = |U| \\in (0,1)$, $f_Z(z) = 2f_U(z) = \\frac{3}{2}(1-z^2)$.<br>Set $P(Z \\le m) = \\frac{1}{2}$: $\\int_0^m \\frac{3}{2}(1-z^2)\\,dz = \\frac{1}{2} \\implies \\frac{3}{2}\\left(m - \\frac{m^3}{3}\\right) = \\frac{1}{2} \\implies 3m - m^3 = 1$.<br>Multiply by $4$: $12m - 4m^3 = \\mathbf{4}$.')}

${ex('2. Chebyshev\'s Inequality (JAM MS 2026 Q45, NAT)',
  'Let $X$ be a continuous RV with mean $2$ and variance $4$. Using Chebyshev\'s inequality, find the lower bound for $P(-4 \\le X \\le 8)$.',
  'Here $\\mu = 2$, $\\sigma = \\sqrt{4} = 2$. The interval $[-4, 8]$ is $[2 - 6,\\, 2 + 6]$, so $k\\sigma = 6 \\implies k = 3$.<br>By Chebyshev: $P(|X - 2| \\le 6) \\ge 1 - \\frac{1}{3^2} = 1 - \\frac{1}{9} = \\frac{8}{9} \\approx \\mathbf{0.89}$.')}

${ex('3. MGF Identification (JAM MS 2026 Q20, MCQ)',
  'Let $X$ have MGF $M_X(t) = e^{2(e^t - 1)}$, $t \\in \\mathbb{R}$. Find $\\mathrm{Var}(2X + 3)$.',
  'Comparing with the Poisson MGF $M(t) = e^{\\lambda(e^t - 1)}$, we identify $X \\sim \\mathrm{Poisson}(\\lambda = 2)$.<br>Thus $\\mathrm{Var}(X) = \\lambda = 2$, and $\\mathrm{Var}(2X + 3) = 2^2\\mathrm{Var}(X) = 4 \\times 2 = \\mathbf{8}$.')}

${ex('4. Tail-Sum Formula (JAM MS 2026 Q21, MCQ)',
  'If $F(x) = 1 - e^{-x^2/2}$ for $x > 0$ (and $0$ for $x \\le 0$), find $E(X)$.',
  'Since $X \\ge 0$, use the tail-sum formula:<br>$E(X) = \\int_0^\\infty (1 - F(x))\\,dx = \\int_0^\\infty e^{-x^2/2}\\,dx = \\frac{1}{2}\\int_{-\\infty}^{\\infty} e^{-x^2/2}\\,dx = \\frac{1}{2}\\sqrt{2\\pi} = \\mathbf{\\sqrt{\\frac{\\pi}{2}}}$.')}

${ex('5. Zero-Variance Moment Trap (JAM MS 2025 Q56, NAT)',
  'Let $X$ be a real-valued RV with $E(X)=1$, $E(X^2)=4$, and $E(X^4)=16$. Find $E(X^3)$.',
  'Compute $\\mathrm{Var}(X^2) = E(X^4) - [E(X^2)]^2 = 16 - 4^2 = 0$.<br>Therefore $X^2 = 4$ almost surely, so $X \\in \\{-2, +2\\}$ a.s. Let $p = P(X=2)$.<br>From $E(X) = 2p - 2(1-p) = 4p - 2 = 1$, we get $p = \\frac{3}{4}$.<br>Thus $E(X^3) = 2^3\\left(\\frac{3}{4}\\right) + (-2)^3\\left(\\frac{1}{4}\\right) = 6 - 2 = \\mathbf{4}$.')}

${ex('6. Minimum of i.i.d. RVs (JAM MS 2025 Q47, NAT)',
  'Let $X, Y$ be i.i.d. with PDF $f(x) = \\frac{1}{x^2}$ for $x \\ge 1$, and $0$ otherwise. For $Z = \\min\\{X, Y\\}$, find $E(Z)$.',
  'For $x \\ge 1$, $P(X > x) = \\int_x^\\infty t^{-2}\\,dt = \\frac{1}{x}$.<br>Thus $P(Z > z) = P(X > z)P(Y > z) = \\frac{1}{z^2}$ for $z \\ge 1$ (and $1$ for $0 \\le z < 1$).<br>By tail-sum: $E(Z) = \\int_0^1 1\\,dz + \\int_1^\\infty z^{-2}\\,dz = 1 + 1 = \\mathbf{2}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the Exam', [
  'Check whether <b>Geometric/NegBin</b> counts trials (support $1,2,\\dots$) or failures before success (support $0,1,\\dots$).',
  'Check whether <b>Exp/Gamma</b> uses rate $\\lambda$ or scale $\\theta = 1/\\lambda$.',
  'Always check if <b>$\\mathrm{Var}(X) = 0$</b> or <b>$\\mathrm{Var}(X^2) = 0$</b> when moments satisfy $E[X^2]=(E[X])^2$ or $E[X^4]=(E[X^2])^2$.',
  'For <b>$X \\ge 0$</b>, try the tail-sum formula $E[X] = \\int_0^\\infty P(X>x)\\,dx$ first — it saves huge time on $\\min/\\max$ and Weibull/Rayleigh.',
  'Remember <b>Cauchy</b> has NO mean, NO variance, and NO MGF, even though its PDF is symmetric about $x_0$ (its median is $x_0$).',
  'For <b>mixed CDFs</b>, remember $P(X = x) = F(x) - F(x^-)$ at every jump discontinuity.',
])}
{{CTA}}`;
