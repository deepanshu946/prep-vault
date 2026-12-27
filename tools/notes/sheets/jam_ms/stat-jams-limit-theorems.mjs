import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Markov & Chebyshev bounds, modes of convergence, WLLN/SLLN, Lindeberg–Lévy CLT, Slutsky’s theorem, and the Delta method — calibrated to 11 years of IIT JAM MS PYQs.',
  refs: ['Rohatgi & Saleh, An Introduction to Probability and Statistics', 'Casella & Berger, Statistical Inference', 'IIT JAM MS Official PYQs (2016–2026)'],
  scope: 'Markov & Chebyshev inequalities, convergence a.s. / in probability / in Lp / in distribution, WLLN, SLLN, CLT, Slutsky’s theorem, Continuous Mapping Theorem, Delta method, VSTs',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '28 tagged (17 MCQ · 9 NAT · 2 MSQ)'],
  ['Subtopic Split', 'Laws & CLT: 26 · Modes: 2'],
  ['Core Focus', 'CLT + Φ lookup, WLLN consistency, Slutsky ratios'],
  ['Top Traps', 'L² ≠ P when variance blows up; Cauchy has no mean; √n scaling'],
])}

${MAP('Big-Picture Concept Map — Limit Theorems in IIT JAM MS', `
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="jlt-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="6" y="10" width="132" height="54" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="72" y="33" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Inequalities</text>
  <text x="72" y="50" text-anchor="middle" font-size="9.5" fill="#1e40af">Markov · Chebyshev</text>

  <rect x="176" y="10" width="142" height="54" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="247" y="33" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Convergence</text>
  <text x="247" y="50" text-anchor="middle" font-size="9.5" fill="#166534">a.s. · Lᵖ · P · d</text>

  <rect x="356" y="10" width="140" height="54" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="426" y="33" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">LLN (WLLN / SLLN)</text>
  <text x="426" y="50" text-anchor="middle" font-size="9.5" fill="#92400e">X̄ₙ → μ (Consistency)</text>

  <rect x="534" y="10" width="140" height="54" rx="8" fill="#fae8ff" stroke="#a21caf" stroke-width="1.5"/>
  <text x="604" y="33" text-anchor="middle" font-size="11.5" font-weight="700" fill="#701a75">CLT (Lindeberg–Lévy)</text>
  <text x="604" y="50" text-anchor="middle" font-size="9.5" fill="#86198f">√n(X̄ₙ−μ)/σ → N(0,1)</text>

  <rect x="176" y="92" width="158" height="50" rx="8" fill="#f8fafc" stroke="#475569" stroke-width="1.4"/>
  <text x="255" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Continuous Mapping</text>
  <text x="255" y="130" text-anchor="middle" font-size="9.5" fill="#475569">g(Xₙ) → g(X) for cont. g</text>

  <rect x="372" y="92" width="140" height="50" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.4"/>
  <text x="442" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">Slutsky’s Theorem</text>
  <text x="442" y="130" text-anchor="middle" font-size="9.5" fill="#9f1239">Xₙ + Yₙ → X + c</text>

  <rect x="546" y="92" width="128" height="50" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.4"/>
  <text x="610" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">Delta Method</text>
  <text x="610" y="130" text-anchor="middle" font-size="9.5" fill="#155e75">g(X̄ₙ) ~ AN(g(μ), ...)</text>

  <line x1="138" y1="37" x2="174" y2="37" stroke="#475569" stroke-width="1.5" marker-end="url(#jlt-arr)"/>
  <line x1="318" y1="37" x2="354" y2="37" stroke="#475569" stroke-width="1.5" marker-end="url(#jlt-arr)"/>
  <line x1="496" y1="37" x2="532" y2="37" stroke="#475569" stroke-width="1.5" marker-end="url(#jlt-arr)"/>
  <line x1="247" y1="64" x2="252" y2="90" stroke="#475569" stroke-width="1.3" stroke-dasharray="3,2" marker-end="url(#jlt-arr)"/>
  <line x1="426" y1="64" x2="438" y2="90" stroke="#475569" stroke-width="1.3" stroke-dasharray="3,2" marker-end="url(#jlt-arr)"/>
  <line x1="604" y1="64" x2="608" y2="90" stroke="#475569" stroke-width="1.3" stroke-dasharray="3,2" marker-end="url(#jlt-arr)"/>
  <line x1="512" y1="117" x2="544" y2="117" stroke="#475569" stroke-width="1.3" marker-end="url(#jlt-arr)"/>
</svg>
`, 'Limit theorems connect finite-sample probability bounds to asymptotic consistency (LLN) and asymptotic normality (CLT, Slutsky, Delta method).')}

<h3 data-sec="Concentration & Tail Inequalities">1. Concentration & Tail Inequalities</h3>
${C('Probability inequalities bound rare tail events using only low-order moments (mean, variance, or MGF) without knowing the full distribution. They are the engine behind proving convergence in probability and the Weak Law of Large Numbers.')}

${bento(
  span(6, F('Markov’s Inequality', '$P(X \\ge a) \\le \\frac{E[X]}{a}$', 'for $X \\ge 0$ a.s. and any $a > 0$')),
  span(6, F('Chebyshev’s Inequality', '$P(|X - \\mu| \\ge k\\sigma) \\le \\frac{1}{k^2}$', 'for any $X$ with finite variance $\\sigma^2$')),
  span(6, F('Chebyshev (Sample Mean)', '$P(|\\bar{X}_n - \\mu| \\ge \\varepsilon) \\le \\frac{\\sigma^2}{n\\varepsilon^2}$', 'basis of Chebyshev’s WLLN')),
  span(6, F('Jensen’s Inequality', '$E[g(X)] \\ge g(E[X])$', 'if $g$ is convex (reverse if concave)')),
  span(6, F('Chernoff / MGF Bound', '$P(X \\ge a) \\le \\inf_{t > 0} e^{-ta} M_X(t)$', 'exponentially tight tail decay')),
  span(6, F('Cauchy–Schwarz Inequality', '$|E[XY]|^2 \\le E[X^2]\\,E[Y^2]$', 'implies $|\\rho(X,Y)| \\le 1$'))
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="150" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="20" y="22" font-size="11.5" font-weight="700" fill="#0f172a">Upper Bound on Tail Probability P(Z ≥ k) — Tightness Comparison</text>
  <!-- Axes -->
  <line x1="60" y1="122" x2="640" y2="122" stroke="#334155" stroke-width="1.4"/>
  <line x1="60" y1="34" x2="60" y2="122" stroke="#334155" stroke-width="1.4"/>
  <text x="350" y="142" text-anchor="middle" font-size="10" fill="#334155">Deviation k (in standard deviations σ)</text>
  <text x="28" y="80" text-anchor="middle" font-size="10" fill="#334155" transform="rotate(-90 28 80)">Bound</text>
  <!-- X ticks -->
  <text x="120" y="133" text-anchor="middle" font-size="9" fill="#475569">1</text>
  <text x="240" y="133" text-anchor="middle" font-size="9" fill="#475569">2</text>
  <text x="360" y="133" text-anchor="middle" font-size="9" fill="#475569">3</text>
  <text x="480" y="133" text-anchor="middle" font-size="9" fill="#475569">4</text>
  <text x="600" y="133" text-anchor="middle" font-size="9" fill="#475569">5</text>
  <!-- Y ticks -->
  <text x="53" y="42" text-anchor="end" font-size="9" fill="#475569">1.0</text>
  <text x="53" y="82" text-anchor="end" font-size="9" fill="#475569">0.5</text>
  <text x="53" y="122" text-anchor="end" font-size="9" fill="#475569">0.0</text>
  <!-- Markov (1/k) -->
  <path d="M 120 42 Q 180 68 240 82 T 360 95 T 480 102 T 600 106" fill="none" stroke="#d97706" stroke-width="2.2"/>
  <!-- Chebyshev (1/k^2) -->
  <path d="M 120 42 Q 170 92 240 102 T 360 113 T 480 117 T 600 119" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <!-- Exact Normal / Chernoff -->
  <path d="M 120 96 Q 175 117 240 120 L 360 121.5 L 600 122" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5,3"/>
  <!-- Legend -->
  <rect x="425" y="34" width="215" height="52" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <line x1="438" y1="47" x2="462" y2="47" stroke="#d97706" stroke-width="2.2"/>
  <text x="468" y="50" font-size="9.5" fill="#1e293b">Markov: 1/k (weakest)</text>
  <line x1="438" y1="62" x2="462" y2="62" stroke="#2563eb" stroke-width="2.2"/>
  <text x="468" y="65" font-size="9.5" fill="#1e293b">Chebyshev: 1/k² (no MGF needed)</text>
  <line x1="438" y1="77" x2="462" y2="77" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="5,3"/>
  <text x="468" y="80" font-size="9.5" fill="#1e293b">Chernoff / Normal: exp(−k²/2)</text>
</svg>
</div>

${T(
  ['Inequality', 'Condition', 'Exact Bound', 'JAM MS Tip'],
  [
    ['Markov', '$X \\ge 0,\\; a > 0$', '$P(X \\ge a) \\le E[X]/a$', 'Apply to $|X-\\mu|^r$ for generalized Markov'],
    ['Chebyshev', '$\\operatorname{Var}(X) < \\infty$', '$P(|X-\\mu| \\ge \\varepsilon) \\le \\sigma^2/\\varepsilon^2$', 'At $k=2$: at least $75\\%$ within $\\mu \\pm 2\\sigma$'],
    ['Cantelli (1-sided)', '$\\operatorname{Var}(X) < \\infty$', '$P(X-\\mu \\ge a) \\le \\frac{\\sigma^2}{\\sigma^2+a^2}$', 'Tighter than Chebyshev for one-sided tails'],
    ['Hölder', '$\\frac{1}{p}+\\frac{1}{q}=1$', '$E|XY| \\le (E|X|^p)^{1/p}(E|Y|^q)^{1/q}$', '$p=q=2$ recovers Cauchy–Schwarz'],
  ]
)}

${key('For any $r > 0$, <strong>Generalized Markov</strong> gives $P(|X - \\mu| \\ge \\varepsilon) \\le \\frac{E|X-\\mu|^r}{\\varepsilon^r}$. Putting $r = 2$ gives Chebyshev; putting $r = 4$ gives a sharper $O(\\varepsilon^{-4})$ tail bound when the 4th moment is finite.')}
${trap('Never apply Markov’s inequality to a random variable that can take negative values. Always take $|X|$ or $(X - c)^2$ first so non-negativity holds.')}

<h3 data-sec="Modes of Convergence">2. Modes of Convergence & Implication Lattice</h3>
${C('A sequence of random variables $\\{X_n\\}_{n\\ge 1}$ can converge to a limit $X$ in four standard senses. Mastering which implications always hold—and which fail—is essential for MCQ/MSQ questions in JAM MS.')}

${DEF('Four Modes of Convergence', [
  ['Almost surely ($X_n \\xrightarrow{a.s.} X$)', '$P\\!\\left(\\lim_{n\\to\\infty} X_n = X\\right) = 1$. Strongest pathwise notion.'],
  ['In $L^p$ / $r$-th mean ($X_n \\xrightarrow{L^p} X$)', '$E\\!\\left[|X_n - X|^p\\right] \\to 0$ as $n \\to \\infty$. For $p=2$, called <em>mean-square convergence</em>.'],
  ['In probability ($X_n \\xrightarrow{P} X$)', '$\\forall\\,\\varepsilon > 0,\\; \\lim_{n\\to\\infty} P(|X_n - X| > \\varepsilon) = 0$.'],
  ['In distribution ($X_n \\xrightarrow{d} X$)', '$F_{X_n}(x) \\to F_X(x)$ at every continuity point $x$ of $F_X$. Equivalently, $M_{X_n}(t) \\to M_X(t)$ or $\\phi_{X_n}(t) \\to \\phi_X(t)$.'],
])}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="jlt-imp" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f766e"/>
    </marker>
    <marker id="jlt-rev" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="148" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="20" y="21" font-size="11.5" font-weight="700" fill="#0f172a">Implication Lattice Between Convergence Modes</text>

  <!-- a.s. -->
  <rect x="44" y="36" width="140" height="40" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="114" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Almost Sure (a.s.)</text>
  <text x="114" y="68" text-anchor="middle" font-size="9" fill="#166534">P(lim Xₙ = X) = 1</text>

  <!-- Lp -->
  <rect x="44" y="92" width="140" height="40" rx="7" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="114" y="110" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Lᵖ (r-th mean)</text>
  <text x="114" y="124" text-anchor="middle" font-size="9" fill="#1e40af">E|Xₙ − X|ᵖ → 0</text>

  <!-- P -->
  <rect x="270" y="64" width="140" height="42" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="340" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">In Probability (P)</text>
  <text x="340" y="97" text-anchor="middle" font-size="9" fill="#92400e">P(|Xₙ − X| &gt; ε) → 0</text>

  <!-- d -->
  <rect x="496" y="64" width="146" height="42" rx="7" fill="#fae8ff" stroke="#a21caf" stroke-width="1.5"/>
  <text x="569" y="82" text-anchor="middle" font-size="11" font-weight="700" fill="#701a75">In Distribution (d)</text>
  <text x="569" y="97" text-anchor="middle" font-size="9" fill="#86198f">Fₙ(x) → F(x) cont. pts</text>

  <!-- Arrows -->
  <line x1="184" y1="56" x2="268" y2="78" stroke="#0f766e" stroke-width="1.8" marker-end="url(#jlt-imp)"/>
  <text x="225" y="61" text-anchor="middle" font-size="9" font-weight="600" fill="#0f766e">always</text>

  <line x1="184" y1="112" x2="268" y2="92" stroke="#0f766e" stroke-width="1.8" marker-end="url(#jlt-imp)"/>
  <text x="225" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#0f766e">Markov</text>

  <line x1="410" y1="78" x2="494" y2="78" stroke="#0f766e" stroke-width="1.8" marker-end="url(#jlt-imp)"/>
  <text x="452" y="71" text-anchor="middle" font-size="9" font-weight="600" fill="#0f766e">always</text>

  <!-- Reverse d -> P when c constant -->
  <line x1="494" y1="96" x2="412" y2="96" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,2" marker-end="url(#jlt-rev)"/>
  <text x="452" y="111" text-anchor="middle" font-size="8.8" font-weight="600" fill="#dc2626">iff limit c is const.</text>

  <!-- No arrow between a.s. and Lp -->
  <text x="22" y="88" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">✗</text>
  <line x1="34" y1="68" x2="34" y2="100" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="2,2"/>
</svg>
</div>

${MATRIX(
  'Classic Counterexamples Tested in JAM MS',
  ['Example', '$a.s.$', '$L^2$', '$P$', '$d$'],
  [
    ['$P(X_n = n) = \\frac{1}{n^2},\\; P(X_n = 0) = 1 - \\frac{1}{n^2}$', 'Yes (BC1)', '<strong>No</strong> ($E[X_n^2]=1$)', 'Yes', 'Yes'],
    ['$P(X_n = n) = \\frac{1}{n},\\; P(X_n = 0) = 1 - \\frac{1}{n}$ (indep.)', '<strong>No</strong> (BC2)', '<strong>No</strong> ($E[X_n^2]=n$)', 'Yes', 'Yes'],
    ['Typewriter / moving interval on $[0,1]$', '<strong>No</strong>', 'Yes', 'Yes', 'Yes'],
    ['$X_n = (-1)^n X$, $X \\sim N(0,1)$', 'No', 'No', 'No', 'Yes'],
  ]
)}

${bento(
  span(6, F('Continuous Mapping Theorem', '$X_n \\xrightarrow{m} X \\implies g(X_n) \\xrightarrow{m} g(X)$', 'for $m \\in \\{a.s.,\\, P,\\, d\\}$ and continuous $g$')),
  span(6, F('Borel–Cantelli I', '$\\sum_{n=1}^{\\infty} P(A_n) < \\infty \\implies P(A_n\\text{ i.o.}) = 0$', 'quickest tool to prove $X_n \\xrightarrow{a.s.} c$'))
)}

${trap('<strong>L² vs P trap (JAM MS 2026 Q23):</strong> $X_n \\xrightarrow{P} 0$ does <em>not</em> imply $X_n \\xrightarrow{L^2} 0$. Always compute $E[X_n^2]$ explicitly: if $P(X_n=n)=1/n^2$, then $E[X_n^2]=n^2\\cdot(1/n^2)=1 \\not\\to 0$!')}

<h3 data-sec="Laws of Large Numbers (WLLN & SLLN)">3. Laws of Large Numbers (WLLN & SLLN)</h3>
${C('Laws of Large Numbers justify using the sample mean $\\bar{X}_n = \\frac{1}{n}\\sum_{i=1}^n X_i$ (or sample moments $\\frac{1}{n}\\sum g(X_i)$) to consistently estimate population means $E[g(X_1)]$.')}

${VS('WLLN vs SLLN', [
  ['Khintchine’s WLLN', 'i.i.d. with $E|X_1| < \\infty$ (variance need <em>not</em> exist). Conclusion: $\\bar{X}_n \\xrightarrow{P} \\mu$.'],
  ['Chebyshev’s WLLN', 'Uncorrelated (or independent) $X_i$ with $\\frac{1}{n^2}\\sum_{i=1}^n \\operatorname{Var}(X_i) \\to 0$. Conclusion: $\\bar{X}_n - \\bar{\\mu}_n \\xrightarrow{P} 0$.'],
  ['Kolmogorov’s SLLN', 'i.i.d. with $E|X_1| < \\infty$ (necessary & sufficient). Conclusion: $\\bar{X}_n \\xrightarrow{a.s.} \\mu$.'],
])}

${bento(
  span(6, F('Sample Moments (WLLN)', '$\\frac{1}{n}\\sum_{i=1}^n X_i^k \\xrightarrow{P} E[X_1^k]$', 'whenever $E|X_1|^k < \\infty$')),
  span(6, F('Sample Variance Consistency', '$S_n^2 = \\frac{1}{n-1}\\sum (X_i - \\bar{X}_n)^2 \\xrightarrow{P} \\sigma^2$', 'whenever $\\sigma^2 < \\infty$')),
  span(12, F('Truncated / Transformed WLLN', '$\\frac{1}{n}\\sum_{i=1}^n g(X_i) \\xrightarrow{P} E[g(X_1)]$', 'even if $X_i$ is Cauchy, as long as $g(X_i)$ is bounded / integrable!'))
)}

${NCERT('<strong>Cauchy Distribution Warning:</strong> If $X_1, \\dots, X_n \\stackrel{\\text{i.i.d.}}{\\sim} \\text{Cauchy}(0,1)$, then $E|X_1| = \\infty$, so LLN fails completely. In fact, $\\bar{X}_n \\stackrel{d}{=} X_1 \\sim \\text{Cauchy}(0,1)$ for every $n$!')}

${key('For i.i.d. random variables with mean $\\mu$ and variance $\\sigma^2$, the paired difference satisfies $E[(X_{2i}-X_{2i-1})^2] = \\operatorname{Var}(X_{2i}-X_{2i-1}) = 2\\sigma^2$. Thus $\\frac{1}{2n}\\sum_{i=1}^n (X_{2i}-X_{2i-1})^2 \\xrightarrow{P} \\sigma^2$ (JAM MS 2025 Q44).')}

<h3 data-sec="Central Limit Theorem (CLT)">4. Central Limit Theorem (Lindeberg–Lévy)</h3>
${C('The CLT is the highest-yield theorem in all of JAM MS Limit Theorems (nearly half of all 28 PYQs). It replaces the unknown distribution of a sum or average with a standard normal $N(0,1)$ so you can evaluate probabilities via the given $\\Phi(z)$ table.')}

${bento(
  span(6, F('CLT (Standardized Mean)', '$\\frac{\\sqrt{n}(\\bar{X}_n - \\mu)}{\\sigma} \\xrightarrow{d} N(0,1)$', 'i.i.d. with $E[X_1]=\\mu,\\; 0 < \\sigma^2 < \\infty$')),
  span(6, F('CLT (Standardized Sum)', '$\\frac{S_n - n\\mu}{\\sigma\\sqrt{n}} \\xrightarrow{d} N(0,1)$', 'where $S_n = \\sum_{i=1}^n X_i$')),
  span(6, F('De Moivre–Laplace (Binomial)', '$\\frac{X_n - np}{\\sqrt{np(1-p)}} \\xrightarrow{d} N(0,1)$', 'for $X_n \\sim \\mathrm{Bin}(n, p)$')),
  span(6, F('Poisson / Gamma CLT', '$\\frac{Y_\\lambda - \\lambda}{\\sqrt{\\lambda}} \\xrightarrow{d} N(0,1)$', 'for $Y_\\lambda \\sim \\mathrm{Pois}(\\lambda)$ or $\\mathrm{Gamma}(\\lambda, 1)$'))
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="148" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="20" y="21" font-size="11.5" font-weight="700" fill="#0f172a">CLT Probability Evaluation — Shaded Interval P(a &lt; Z &lt; b) = Φ(b) − Φ(a)</text>
  <!-- Axis -->
  <line x1="60" y1="118" x2="620" y2="118" stroke="#334155" stroke-width="1.4"/>
  <!-- Shaded area between z=-1 (x=270) and z=+2 (x=480) -->
  <path d="M 270 118 L 270 67 C 295 45, 315 32, 340 32 C 365 32, 385 45, 410 67 C 435 90, 455 104, 480 110 L 480 118 Z" fill="#bfdbfe" opacity="0.8"/>
  <!-- Bell curve -->
  <path d="M 100 117 C 160 117, 220 110, 270 67 C 295 45, 315 32, 340 32 C 365 32, 385 45, 410 67 C 435 90, 455 104, 480 110 C 510 115, 540 117, 580 117" fill="none" stroke="#1d4ed8" stroke-width="2.2"/>
  <!-- Vertical markers -->
  <line x1="270" y1="67" x2="270" y2="118" stroke="#1d4ed8" stroke-width="1.4" stroke-dasharray="3,2"/>
  <line x1="340" y1="32" x2="340" y2="118" stroke="#64748b" stroke-width="1.1" stroke-dasharray="2,2"/>
  <line x1="480" y1="110" x2="480" y2="118" stroke="#1d4ed8" stroke-width="1.4" stroke-dasharray="3,2"/>
  <!-- Labels -->
  <text x="270" y="132" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e3a8a">z = −1</text>
  <text x="340" y="132" text-anchor="middle" font-size="9.5" fill="#475569">0</text>
  <text x="480" y="132" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e3a8a">z = +2</text>
  <text x="355" y="78" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Φ(2) − Φ(−1)</text>
  <text x="355" y="94" text-anchor="middle" font-size="9.5" fill="#1e40af">= 0.9772 − 0.1587 ≈ 0.8185</text>
  <text x="560" y="54" text-anchor="middle" font-size="9" fill="#475569">Φ(−z) = 1 − Φ(z)</text>
  <text x="560" y="68" text-anchor="middle" font-size="9" fill="#475569">Φ(1) = 0.8413</text>
  <text x="560" y="82" text-anchor="middle" font-size="9" fill="#475569">Φ(2) = 0.9772</text>
</svg>
</div>

${STEPS('4-Step CLT Execution Protocol', [
  'Identify the i.i.d. sequence $X_i$ and compute $\\mu = E[X_1]$ and $\\sigma^2 = \\operatorname{Var}(X_1)$.',
  'Rewrite the target event in terms of $\\bar{X}_n$ (or $S_n$).',
  'Subtract $\\mu$ (or $n\\mu$) and divide by $\\sigma/\\sqrt{n}$ (or $\\sigma\\sqrt{n}$) to isolate $Z_n = \\frac{\\sqrt{n}(\\bar{X}_n - \\mu)}{\\sigma}$.',
  'Apply $Z_n \\xrightarrow{d} Z \\sim N(0,1)$ and evaluate using $\\Phi(b) - \\Phi(a)$ with $\\Phi(-z) = 1 - \\Phi(z)$.',
])}

${trap('In limits as $n \\to \\infty$, <strong>do not apply continuity correction</strong> unless asked for a finite-$n$ approximation—the $\\pm 0.5/\\sqrt{npq}$ term vanishes as $n \\to \\infty$.')}

<h3 data-sec="Slutsky’s Theorem & Asymptotic Ratios">5. Slutsky’s Theorem & Plug-In Pivots</h3>
${C('When a test statistic combines a CLT numerator (converging in distribution) with a WLLN denominator (converging in probability to a constant), Slutsky’s theorem lets you replace the random denominator with its constant limit.')}

${bento(
  span(4, F('Slutsky: Sum', '$X_n + Y_n \\xrightarrow{d} X + c$', 'if $X_n \\xrightarrow{d} X,\\; Y_n \\xrightarrow{P} c$')),
  span(4, F('Slutsky: Product', '$X_n Y_n \\xrightarrow{d} cX$', 'if $X_n \\xrightarrow{d} X,\\; Y_n \\xrightarrow{P} c$')),
  span(4, F('Slutsky: Ratio', '$\\frac{X_n}{Y_n} \\xrightarrow{d} \\frac{X}{c}$', 'provided $c \\ne 0$'))
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="jlt-sl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="680" height="112" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <rect x="18" y="20" width="175" height="32" rx="6" fill="#fae8ff" stroke="#a21caf" stroke-width="1.3"/>
  <text x="105" y="40" text-anchor="middle" font-size="10.5" font-weight="600" fill="#701a75">CLT: √n(X̄ₙ − μ) → N(0, σ²)</text>

  <rect x="18" y="62" width="175" height="32" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="105" y="82" text-anchor="middle" font-size="10.5" font-weight="600" fill="#78350f">WLLN: Sₙ → σ (constant ≠ 0)</text>

  <line x1="193" y1="36" x2="255" y2="54" stroke="#334155" stroke-width="1.4" marker-end="url(#jlt-sl)"/>
  <line x1="193" y1="78" x2="255" y2="60" stroke="#334155" stroke-width="1.4" marker-end="url(#jlt-sl)"/>

  <rect x="258" y="32" width="150" height="48" rx="7" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
  <text x="333" y="53" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">Slutsky’s Theorem</text>
  <text x="333" y="69" text-anchor="middle" font-size="9.5" fill="#9f1239">Divide numerator by c</text>

  <line x1="408" y1="56" x2="462" y2="56" stroke="#334155" stroke-width="1.4" marker-end="url(#jlt-sl)"/>

  <rect x="465" y="32" width="196" height="48" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="563" y="53" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Studentized Limit</text>
  <text x="563" y="69" text-anchor="middle" font-size="9.5" fill="#166534">√n(X̄ₙ − μ)/Sₙ → N(0, 1)</text>
</svg>
</div>

${key('For Bernoulli MLE $\\hat{p}_n = \\bar{Y}_n$, Slutsky allows replacing $\\sqrt{p(1-p)}$ with $\\sqrt{\\hat{p}_n(1-\\hat{p}_n)}$, so both $\\frac{\\hat{p}_n-p}{\\sqrt{p(1-p)/n}}$ and $\\frac{\\hat{p}_n-p}{\\sqrt{\\hat{p}_n(1-\\hat{p}_n)/n}}$ converge in distribution to $N(0,1)$ (JAM MS 2025 Q07).')}

<h3 data-sec="The Delta Method & Variance Stabilization">6. The Delta Method & Variance-Stabilizing Transformations</h3>
${C('If $\\sqrt{n}(T_n - \\theta) \\xrightarrow{d} N(0, \\sigma^2(\\theta))$ and $g$ is differentiable at $\\theta$ with $g\'(\\theta) \\ne 0$, a first-order Taylor expansion gives the asymptotic distribution of $g(T_n)$.')}

${bento(
  span(6, F('First-Order Delta Method', '$\\sqrt{n}(g(T_n) - g(\\theta)) \\xrightarrow{d} N\\!\\left(0,\\; [g\'(\\theta)]^2\\sigma^2(\\theta)\\right)$', 'when $g\'(\\theta) \\ne 0$')),
  span(6, F('Second-Order (g\'(θ) = 0)', '$n(g(T_n) - g(\\theta)) \\xrightarrow{d} \\frac{1}{2} g\'\'(\\theta)\\sigma^2(\\theta)\\,\\chi^2_1$', 'note the faster $n$ scaling!'))
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="128" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="20" y="21" font-size="11.5" font-weight="700" fill="#0f172a">Delta Method Geometric Idea — Tangent-Line Linearization Around θ</text>
  <!-- Axes -->
  <line x1="70" y1="104" x2="620" y2="104" stroke="#334155" stroke-width="1.3"/>
  <line x1="70" y1="30" x2="70" y2="104" stroke="#334155" stroke-width="1.3"/>
  <!-- Curve g(x) -->
  <path d="M 110 96 Q 280 86 380 58 T 560 32" fill="none" stroke="#0891b2" stroke-width="2.2"/>
  <!-- Tangent line at theta (x=340, y=68) -->
  <line x1="180" y1="100" x2="500" y2="36" stroke="#e11d48" stroke-width="1.8" stroke-dasharray="5,3"/>
  <!-- Point (theta, g(theta)) -->
  <circle cx="340" cy="68" r="4" fill="#0f172a"/>
  <line x1="340" y1="68" x2="340" y2="104" stroke="#64748b" stroke-width="1" stroke-dasharray="2,2"/>
  <text x="340" y="117" text-anchor="middle" font-size="9.5" fill="#0f172a">θ</text>
  <!-- Labels -->
  <text x="530" y="42" font-size="10" font-weight="600" fill="#0891b2">y = g(t)</text>
  <text x="485" y="62" font-size="9.5" font-weight="600" fill="#e11d48">slope = g′(θ)</text>
  <text x="195" y="48" font-size="9.5" fill="#334155">g(Tₙ) − g(θ) ≈ g′(θ)(Tₙ − θ)</text>
  <text x="195" y="63" font-size="9.5" fill="#475569">SD scales by |g′(θ)|</text>
</svg>
</div>

${T(
  ['Distribution', 'Estimator $T_n$', 'Variance $\\sigma^2(\\theta)$', 'VST $g(t)$ (makes $g\'(\\theta)\\sigma(\\theta)$ const.)'],
  [
    ['$\\mathrm{Bin}(n, p)$', '$\\hat{p}_n = \\bar{X}_n$', '$p(1-p)$', '$\\arcsin(\\sqrt{\\hat{p}_n})$ (variance $\\frac{1}{4n}$)'],
    ['$\\mathrm{Pois}(\\lambda)$', '$\\bar{X}_n$', '$\\lambda$', '$\\sqrt{\\bar{X}_n}$ (variance $\\frac{1}{4n}$)'],
    ['$\\mathrm{Exp}(\\text{mean }\\theta)$', '$\\bar{X}_n$', '$\\theta^2$', '$\\ln(\\bar{X}_n)$ (variance $\\frac{1}{n}$)'],
    ['Bivariate Normal', 'Sample corr. $r$', '$(1-\\rho^2)^2$', '$\\frac{1}{2}\\ln\\frac{1+r}{1-r}$ (Fisher $z$, var $\\frac{1}{n}$)'],
  ]
)}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. JAM MS 2026 Q56 (NAT) — CLT Interval Probability',
  'Let $X_1, X_2, \\ldots$ be i.i.d. with mean $4$ and variance $9$. If $T_n = \\frac{1}{n}\\sum_{i=1}^n X_i$, find $\\lim_{n\\to\\infty} P(4\\sqrt{n}-3 < \\sqrt{n}T_n < 6+4\\sqrt{n})$. [Given: $\\Phi(1)=0.8413,\\; \\Phi(2)=0.9772$]',
  'We have $\\mu = 4,\\; \\sigma = 3$. Subtract $4\\sqrt{n}$ and divide by $\\sigma = 3$: $$P\\!\\left(-1 < \\frac{\\sqrt{n}(T_n - 4)}{3} < 2\\right) \\to \\Phi(2) - \\Phi(-1) = \\Phi(2) - (1 - \\Phi(1)) = 0.9772 - 0.1587 = \\mathbf{0.8185} \\approx \\mathbf{0.82}.$$'
)}

${ex(
  '2. JAM MS 2026 Q47 (NAT) — WLLN for Transformed i.i.d. Variables',
  'Let $X_n \\stackrel{\\text{i.i.d.}}{\\sim} U(0,3)$. If $Y_n = \\frac{1}{n}\\sum_{i=1}^n X_i^2$, find the limit in probability of $Y_n$.',
  'By Khintchine’s WLLN, $Y_n \\xrightarrow{P} E[X_1^2]$. For $X_1 \\sim U(0,3)$: $$E[X_1^2] = \\int_0^3 x^2 \\cdot \\frac{1}{3}\\,dx = \\frac{1}{3}\\left[\\frac{x^3}{3}\\right]_0^3 = \\frac{9}{3} = \\mathbf{3}.$$'
)}

${ex(
  '3. JAM MS 2026 Q23 (MCQ) — Mean-Square vs Probability Convergence',
  'Let $X_1, X_2, \\ldots$ be independent with $P(X_n = n) = \\frac{1}{n^2} = 1 - P(X_n = 0)$. Test (P) $X_n \\xrightarrow{L^2} 0$ and (Q) $X_n \\xrightarrow{P} 0$.',
  'For any $\\varepsilon > 0$, $P(|X_n - 0| > \\varepsilon) \\le P(X_n = n) = \\frac{1}{n^2} \\to 0$, so <strong>(Q) is TRUE</strong>. However, $E[(X_n - 0)^2] = n^2 \\cdot \\frac{1}{n^2} = 1 \\not\\to 0$, so <strong>(P) is FALSE</strong>.'
)}

${ex(
  '4. JAM MS 2025 Q44 (NAT) — Consistent Estimator via Paired Differences',
  'Let $X_k$ be i.i.d. with mean $\\mu$ and variance $\\sigma^2 < \\infty$. Find $c$ such that $\\frac{c}{n}\\sum_{i=1}^n (X_{2i} - X_{2i-1})^2$ is consistent for $\\sigma^2$.',
  'Let $D_i = (X_{2i} - X_{2i-1})^2$. Then $D_1, \\dots, D_n$ are i.i.d. with $E[D_i] = \\operatorname{Var}(X_{2i} - X_{2i-1}) = 2\\sigma^2$. By WLLN, $\\frac{c}{n}\\sum_{i=1}^n D_i \\xrightarrow{P} 2c\\sigma^2$. Setting $2c\\sigma^2 = \\sigma^2$ gives $c = \\mathbf{0.5}$.'
)}

${ex(
  '5. JAM MS 2025 Q24 (MCQ) — CLT + WLLN + Slutsky Ratio',
  'Let $X_k \\stackrel{\\text{i.i.d.}}{\\sim} U(-1,1)$. Find the limiting distribution of $Y_n = \\sqrt{3n}\\,\\frac{\\sum_{i=1}^n X_i}{\\sum_{i=1}^n X_i^4}$.',
  'For $U(-1,1)$: $E[X_1] = 0$, $\\operatorname{Var}(X_1) = \\frac{1}{3}$, and $E[X_1^4] = \\frac{1}{2}\\int_{-1}^1 x^4\\,dx = \\frac{1}{5}$. Rewrite $Y_n$ as: $$Y_n = \\frac{\\sqrt{3}\\cdot\\sqrt{n}\\bar{X}_n}{\\frac{1}{n}\\sum_{i=1}^n X_i^4}.$$ Numerator $\\xrightarrow{d} N(0,1)$ by CLT; denominator $\\xrightarrow{P} \\frac{1}{5}$ by WLLN. By Slutsky, $Y_n \\xrightarrow{d} 5\\,N(0,1) = \\mathbf{N(0, 25)}$.'
)}

${ex(
  '6. JAM MS 2024 Q46 (NAT) — WLLN on Truncated Cauchy',
  'Let $X_1, \\ldots, X_n$ be i.i.d. $\\mathrm{Cauchy}(0,1)$ and $g(x) = x$ for $|x| \\le 1000$, else $0$. What does $\\frac{1}{n}\\sum_{i=1}^n g(X_i)$ converge to in probability?',
  'Although $X_i$ has no mean, $g(X_i)$ is <em>bounded</em> ($|g(X_i)| \\le 1000$), so $E|g(X_1)| < \\infty$ and WLLN applies. Since $g$ is odd and the Cauchy pdf is symmetric around $0$, $E[g(X_1)] = \\mathbf{0}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the IIT JAM MS exam', [
  '<strong>Check conditions first:</strong> Markov needs $X \\ge 0$; Chebyshev needs finite variance; WLLN needs $E|X_1| < \\infty$; CLT needs $0 < \\sigma^2 < \\infty$.',
  '<strong>Cauchy trap:</strong> Standard Cauchy has no mean; truncated/bounded functions $g(X_i)$ of Cauchy <em>do</em> obey WLLN.',
  '<strong>Convergence direction:</strong> $a.s. \\implies P \\implies d$ and $L^p \\implies P \\implies d$. Only $d \\implies P$ holds when the limit is a constant $c$.',
  '<strong>$L^2$ vs $P$:</strong> Always compute $E[(X_n - c)^2]$ directly — small probability $1/n^2$ can still carry mass $n^2$.',
  '<strong>Slutsky shortcut:</strong> Split ratios into a $\\sqrt{n}$ CLT numerator and a $\\frac{1}{n}\\sum$ WLLN denominator.',
  '<strong>Delta method scaling:</strong> First-order uses $\\sqrt{n}$ and gives Normal; when $g\'(\\theta)=0$, use $n$ and get scaled $\\chi^2_1$.',
])}

{{CTA}}`
