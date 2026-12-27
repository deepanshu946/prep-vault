import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'High-yield SSC CGL Tier-II Paper-II (Statistics) revision sheet for Probability Theory: axioms, conditional & Bayes theorem, random variables, expectation, and standard discrete/continuous distributions.',
  refs: ['Gupta & Kapoor — Fundamentals of Mathematical Statistics', 'SSC CGL Tier-II Paper-II PYQs 2017–2026'],
  scope: 'Probability (119 PYQs) · Standard Distributions (18 PYQs) · Random Variables & Expectation (9 PYQs)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '146 MCQs (2017–2026): Probability 119 · Distributions 18 · Random Variables & Expectation 9'],
  ['Focus', 'Axioms, conditional & Bayes, Binomial (mean/var), Normal (inflection points, symmetry), PDF mode/expectation'],
  ['Traps', 'Mutually exclusive ≠ independent; Binomial mean > variance always; N(μ, σ²) notation gives variance, not σ'],
])}

${MAP('Probability Theory Concept Map', `<svg viewBox="0 0 680 145" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="pt-map-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 7 4 L 0 7 z" fill="#4f46e5"/>
    </marker>
  </defs>
  <rect x="8" y="48" width="128" height="48" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="72" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e1b4b">Sample Space S</text>
  <text x="72" y="85" text-anchor="middle" font-size="9.5" fill="#4338ca">Axioms · Events</text>

  <line x1="136" y1="72" x2="174" y2="72" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#pt-map-arr)"/>

  <rect x="176" y="18" width="142" height="44" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="247" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Addition &amp; Mult.</text>
  <text x="247" y="53" text-anchor="middle" font-size="9.5" fill="#166534">Independent · Disjoint</text>

  <rect x="176" y="82" width="142" height="44" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="247" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Conditional &amp; Bayes</text>
  <text x="247" y="117" text-anchor="middle" font-size="9.5" fill="#92400e">Total Prob. · Posterior</text>

  <line x1="318" y1="40" x2="358" y2="62" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#pt-map-arr)"/>
  <line x1="318" y1="104" x2="358" y2="82" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#pt-map-arr)"/>

  <rect x="360" y="48" width="138" height="48" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="429" y="69" text-anchor="middle" font-size="11.5" font-weight="700" fill="#4c1d95">Random Variable X</text>
  <text x="429" y="85" text-anchor="middle" font-size="9.5" fill="#6d28d9">PMF/PDF · E(X) · Var(X)</text>

  <line x1="498" y1="62" x2="532" y2="40" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#pt-map-arr)"/>
  <line x1="498" y1="82" x2="532" y2="104" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#pt-map-arr)"/>

  <rect x="534" y="18" width="138" height="44" rx="8" fill="#ecfeff" stroke="#0891b2" stroke-width="1.5"/>
  <text x="603" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">Discrete Models</text>
  <text x="603" y="53" text-anchor="middle" font-size="9.5" fill="#0e7490">Bernoulli · Binomial · Poisson</text>

  <rect x="534" y="82" width="138" height="44" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
  <text x="603" y="102" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">Continuous Models</text>
  <text x="603" y="117" text-anchor="middle" font-size="9.5" fill="#be123c">Normal · Exponential · Uniform</text>
</svg>`, 'End-to-end flow of Paper-II Probability Theory: from sample-space axioms to standard parametric distributions.')}

<h3 data-sec="Axioms, Events & Basic Laws">1. Axioms, Events &amp; Basic Laws</h3>
${C('Kolmogorov axioms anchor every SSC probability MCQ: $0 \\le P(A) \\le 1$, $P(S) = 1$, and for mutually exclusive (disjoint) events $A_i$, $P\\left(\\bigcup A_i\\right) = \\sum P(A_i)$. Two events $A_1, A_2, \\dots, A_n$ are <b>mutually exclusive and exhaustive</b> iff $A_i \\cap A_j = \\emptyset$ ($i \\ne j$) and $\\bigcup_{i=1}^{n} A_i = S$.')}

${bento(
  span(6, F('Addition Theorem (General)', '$P(A \\cup B) = P(A) + P(B) - P(A \\cap B)$', 'For disjoint: $P(A \\cap B) = 0$')),
  span(6, F('Multiplication Theorem', '$P(A \\cap B) = P(A)\\,P(B\\mid A)$', 'For independent: $P(A)\\,P(B)$')),
)}
${bento(
  span(6, F('Complement Rule', '$P(A^c) = 1 - P(A)$', 'Use for “at least one” questions')),
  span(6, F('De Morgan’s Laws', '$P(A^c \\cap B^c) = 1 - P(A \\cup B)$', 'Neither A nor B occurs')),
)}

<div style="text-align:center;margin:10px 0;">
<svg viewBox="0 0 640 160" width="100%" style="max-width:600px;" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="8" y="8" width="296" height="144" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="156" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">General Events (Overlapping)</text>
  <circle cx="122" cy="88" r="46" fill="#818cf8" fill-opacity="0.28" stroke="#4f46e5" stroke-width="1.8"/>
  <circle cx="188" cy="88" r="46" fill="#34d399" fill-opacity="0.28" stroke="#059669" stroke-width="1.8"/>
  <text x="102" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">A − B</text>
  <text x="155" y="92" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">A ∩ B</text>
  <text x="208" y="92" text-anchor="middle" font-size="11" font-weight="700" fill="#064e3b">B − A</text>
  <text x="282" y="142" text-anchor="end" font-size="10" fill="#64748b">S</text>

  <rect x="336" y="8" width="296" height="144" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="484" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Mutually Exclusive &amp; Exhaustive</text>
  <rect x="358" y="42" width="124" height="92" rx="6" fill="#fde68a" fill-opacity="0.55" stroke="#d97706" stroke-width="1.6"/>
  <rect x="482" y="42" width="128" height="92" rx="6" fill="#bae6fd" fill-opacity="0.55" stroke="#0284c7" stroke-width="1.6"/>
  <line x1="482" y1="42" x2="482" y2="134" stroke="#334155" stroke-width="1.5" stroke-dasharray="4,3"/>
  <text x="420" y="85" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">A1</text>
  <text x="420" y="102" text-anchor="middle" font-size="9.5" fill="#92400e">A1 ∩ A2 = empty</text>
  <text x="546" y="85" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0c4a6e">A2</text>
  <text x="546" y="102" text-anchor="middle" font-size="9.5" fill="#0369a1">A1 ∪ A2 = S</text>
</svg>
</div>

${T(['Relation', 'Condition', 'Implication'], [
  ['Mutually exclusive', '$A \\cap B = \\emptyset$', '$P(A \\cap B) = 0$; $P(A \\cup B) = P(A)+P(B)$'],
  ['Exhaustive', '$A \\cup B = S$', '$P(A \\cup B) = 1$'],
  ['Independent', '$P(A \\cap B) = P(A)P(B)$', '$P(A \\mid B) = P(A)$; complements also independent'],
  ['Equally likely', 'All outcomes have same prob.', '$P(A) = n(A) / n(S)$ (classical definition)'],
])}

${trap('If $P(A) > 0$ and $P(B) > 0$, <b>mutually exclusive events can never be independent</b>: disjoint gives $P(A \\cap B)=0$, while independence demands $P(A)P(B) > 0$.')}

<h3 data-sec="Conditional Probability & Bayes' Theorem">2. Conditional Probability &amp; Bayes’ Theorem</h3>
${C('Whenever the question specifies a prior choice (e.g., “a coin picks Die I or Die II”, “an item comes from Machine A or B”), draw a two-stage probability tree: use the <b>Law of Total Probability</b> to go forward and <b>Bayes’ Theorem</b> to invert.')}

${bento(
  span(6, F('Conditional Probability', '$P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}$', 'Requires $P(B) > 0$')),
  span(6, F('Total Probability', '$P(E) = \\sum_{i=1}^{n} P(H_i)\\,P(E \\mid H_i)$', '$H_i$ partition $S$')),
)}
${F('Bayes’ Theorem (Posterior Probability)', '$P(H_k \\mid E) = \\frac{P(H_k)\\,P(E \\mid H_k)}{\\sum_{i=1}^{n} P(H_i)\\,P(E \\mid H_i)}$', 'Posterior ∝ Prior × Likelihood')}

<div style="text-align:center;margin:10px 0;">
<svg viewBox="0 0 640 165" width="100%" style="max-width:600px;" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="pt-bt-arr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 7 4 L 0 7 z" fill="#64748b"/>
    </marker>
  </defs>
  <circle cx="54" cy="84" r="20" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="54" y="88" text-anchor="middle" font-size="11" font-weight="700" fill="#312e81">Start</text>

  <line x1="74" y1="74" x2="195" y2="44" stroke="#4f46e5" stroke-width="1.5" marker-end="url(#pt-bt-arr)"/>
  <line x1="74" y1="94" x2="195" y2="124" stroke="#0891b2" stroke-width="1.5" marker-end="url(#pt-bt-arr)"/>
  <text x="128" y="48" text-anchor="middle" font-size="10" font-weight="600" fill="#4338ca">P(H1) = 1/2</text>
  <text x="128" y="128" text-anchor="middle" font-size="10" font-weight="600" fill="#0e7490">P(H2) = 1/2</text>

  <rect x="198" y="24" width="108" height="36" rx="7" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.4"/>
  <text x="252" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">Die I (4R, 2W)</text>

  <rect x="198" y="106" width="108" height="36" rx="7" fill="#ecfeff" stroke="#0891b2" stroke-width="1.4"/>
  <text x="252" y="128" text-anchor="middle" font-size="11" font-weight="700" fill="#164e63">Die II (2R, 4W)</text>

  <line x1="306" y1="36" x2="430" y2="24" stroke="#dc2626" stroke-width="1.5" marker-end="url(#pt-bt-arr)"/>
  <line x1="306" y1="48" x2="430" y2="62" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3" marker-end="url(#pt-bt-arr)"/>
  <line x1="306" y1="118" x2="430" y2="104" stroke="#dc2626" stroke-width="1.5" marker-end="url(#pt-bt-arr)"/>
  <line x1="306" y1="130" x2="430" y2="144" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3" marker-end="url(#pt-bt-arr)"/>

  <text x="368" y="22" text-anchor="middle" font-size="9.5" fill="#dc2626" font-weight="600">P(R | I) = 4/6</text>
  <text x="368" y="65" text-anchor="middle" font-size="9.5" fill="#64748b">P(W | I) = 2/6</text>
  <text x="368" y="103" text-anchor="middle" font-size="9.5" fill="#dc2626" font-weight="600">P(R | II) = 2/6</text>
  <text x="368" y="147" text-anchor="middle" font-size="9.5" fill="#64748b">P(W | II) = 4/6</text>

  <rect x="434" y="10" width="194" height="28" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="531" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Red from I: (1/2)(4/6) = 2/6</text>

  <rect x="434" y="48" width="194" height="26" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
  <text x="531" y="65" text-anchor="middle" font-size="10" fill="#475569">White from I: 1/6</text>

  <rect x="434" y="90" width="194" height="28" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="531" y="108" text-anchor="middle" font-size="10" font-weight="700" fill="#991b1b">Red from II: (1/2)(2/6) = 1/6</text>

  <rect x="434" y="130" width="194" height="26" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1"/>
  <text x="531" y="147" text-anchor="middle" font-size="10" fill="#475569">White from II: 2/6</text>
</svg>
</div>

${key('In the tree above, total probability of Red is $2/6 + 1/6 = 1/2$. Given Red appeared, Bayes gives $P(\\text{Die I} \\mid R) = \\frac{2/6}{3/6} = 2/3$.')}

<h3 data-sec="Random Variables & Expectation">3. Random Variables &amp; Expectation</h3>
${C('A discrete random variable uses a probability mass function (PMF) $p(x)$ with $\\sum p(x)=1$; a continuous RV uses a probability density function (PDF) $f(x) \\ge 0$ with $\\int_{-\\infty}^{\\infty} f(x)\\,dx = 1$ and $P(X = c) = 0$ at any single point.')}

${bento(
  span(6, F('Expectation E(X)', '$E(X) = \\sum x\\,p(x)$  or  $\\int x\\,f(x)\\,dx$', 'Linear: $E(aX+b) = aE(X)+b$')),
  span(6, F('Variance Var(X)', '$\\operatorname{Var}(X) = E(X^2) - [E(X)]^2$', 'Shift-free: $\\operatorname{Var}(aX+b) = a^2\\operatorname{Var}(X)$')),
)}

${T(['Continuous RV Feature', 'Rule / Formula', 'SSC Shortcut'], [
  ['Valid PDF check', '$f(x) \\ge 0$, $\\int f(x)\\,dx = 1$', 'Solve unknown constant $k$ first'],
  ['Mode of $f(x)$', '$f\'(x) = 0$ and $f\'\'(x) < 0$', 'Check boundary if monotonic'],
  ['Median $M$', '$\\int_{-\\infty}^{M} f(x)\\,dx = 0.5$', 'Equals mean for symmetric PDFs'],
  ['Sum of $n$ i.i.d. Bernoulli($p$)', '$X = \\sum_{i=1}^n X_i \\sim B(n, p)$', '$E(X) = np$, $\\operatorname{Var}(X) = npq$'],
])}

<h3 data-sec="Standard Distributions (Discrete & Continuous)">4. Standard Distributions</h3>
${bento(
  span(6, F('Binomial B(n, p)', '$P(X=k) = \\binom{n}{k} p^k q^{n-k}$', 'Mean $= np$, Var $= npq$ ($q=1-p$)')),
  span(6, F('Poisson P(λ)', '$P(X=k) = \\frac{e^{-\\lambda} \\lambda^k}{k!}$', 'Mean $=$ Var $= \\lambda$')),
)}
${bento(
  span(6, F('Normal N(μ, σ²)', '$f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} e^{-\\frac{1}{2}\\left(\\frac{x-\\mu}{\\sigma}\\right)^2}$', 'Inflection at $\\mu \\pm \\sigma$')),
  span(6, F('Exponential Exp(λ)', '$f(x) = \\lambda e^{-\\lambda x},\\; x \\ge 0$', 'Mean $= 1/\\lambda$, Var $= 1/\\lambda^2$')),
)}

<div style="text-align:center;margin:10px 0;">
<svg viewBox="0 0 640 165" width="100%" style="max-width:600px;" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Left: Binomial B(6, 0.5) -->
  <rect x="8" y="8" width="296" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="156" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Binomial B(n=6, p=0.5) — Discrete</text>
  <line x1="36" y1="130" x2="282" y2="130" stroke="#475569" stroke-width="1.2"/>
  <rect x="52" y="126" width="22" height="4" fill="#0891b2"/>
  <rect x="84" y="106" width="22" height="24" fill="#0891b2"/>
  <rect x="116" y="70" width="22" height="60" fill="#0891b2"/>
  <rect x="148" y="50" width="22" height="80" fill="#0284c7"/>
  <rect x="180" y="70" width="22" height="60" fill="#0891b2"/>
  <rect x="212" y="106" width="22" height="24" fill="#0891b2"/>
  <rect x="244" y="126" width="22" height="4" fill="#0891b2"/>
  <text x="63" y="143" text-anchor="middle" font-size="9.5" fill="#475569">0</text>
  <text x="95" y="143" text-anchor="middle" font-size="9.5" fill="#475569">1</text>
  <text x="127" y="143" text-anchor="middle" font-size="9.5" fill="#475569">2</text>
  <text x="159" y="143" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369a1">3</text>
  <text x="191" y="143" text-anchor="middle" font-size="9.5" fill="#475569">4</text>
  <text x="223" y="143" text-anchor="middle" font-size="9.5" fill="#475569">5</text>
  <text x="255" y="143" text-anchor="middle" font-size="9.5" fill="#475569">6</text>
  <text x="159" y="43" text-anchor="middle" font-size="9" font-weight="700" fill="#0369a1">Mean = 3</text>

  <!-- Right: Normal N(mu, sigma^2) -->
  <rect x="336" y="8" width="296" height="148" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="484" y="25" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Normal N(μ, σ²) — Bell Curve</text>
  <line x1="358" y1="130" x2="610" y2="130" stroke="#475569" stroke-width="1.2"/>
  <path d="M 366 128 C 396 126, 420 112, 438 82 C 454 55, 468 42, 484 42 C 500 42, 514 55, 530 82 C 548 112, 572 126, 602 128" fill="#818cf8" fill-opacity="0.2" stroke="#4f46e5" stroke-width="2"/>
  <line x1="484" y1="42" x2="484" y2="130" stroke="#4f46e5" stroke-width="1.2" stroke-dasharray="3,3"/>
  <circle cx="438" cy="82" r="3.5" fill="#dc2626"/>
  <circle cx="530" cy="82" r="3.5" fill="#dc2626"/>
  <text x="484" y="143" text-anchor="middle" font-size="9.5" font-weight="700" fill="#312e81">μ</text>
  <text x="438" y="143" text-anchor="middle" font-size="9.5" fill="#dc2626">μ − σ</text>
  <text x="530" y="143" text-anchor="middle" font-size="9.5" fill="#dc2626">μ + σ</text>
  <text x="484" y="38" text-anchor="middle" font-size="8.5" fill="#4338ca">68% within μ ± σ</text>
</svg>
</div>

${T(['Distribution', 'Mean', 'Variance', 'Key SSC Fact'], [
  ['Binomial $B(n,p)$', '$np$', '$npq$', 'Mean $>$ Var always; $q = \\text{Var}/\\text{Mean}$'],
  ['Poisson $P(\\lambda)$', '$\\lambda$', '$\\lambda$', 'Rare events limit of $B(n,p)$ with $np=\\lambda$'],
  ['Normal $N(\\mu, \\sigma^2)$', '$\\mu$', '$\\sigma^2$', 'Mean = Median = Mode; inflection at $\\mu \\pm \\sigma$'],
  ['Exponential $\\text{Exp}(\\lambda)$', '$1/\\lambda$', '$1/\\lambda^2$', 'Memoryless: $P(X>s+t \\mid X>s) = P(X>t)$'],
  ['Uniform $U(a, b)$', '$(a+b)/2$', '$(b-a)^2/12$', 'Constant PDF $f(x) = 1/(b-a)$'],
])}

${key('Quick Binomial trick: when given Mean $m$ and Variance $v$, immediately compute $q = v/m$, then $p = 1 - q$, then $n = m/p$.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Binomial Parameters & Probability (PYQ 2025)',
  'The mean and variance of a binomial random variable $X$ are $4$ and $2$, respectively. Find $P(X = 2)$.',
  '$q = \\frac{\\text{Var}}{\\text{Mean}} = \\frac{2}{4} = \\frac{1}{2} \\implies p = \\frac{1}{2}$. Then $n = \\frac{4}{1/2} = 8$. Hence $P(X=2) = \\binom{8}{2}\\left(\\frac{1}{2}\\right)^8 = \\frac{28}{256} = \\mathbf{7/64}$.')}

${ex('2. Normal Inflection Points (PYQ 2025)',
  'The points of inflection of a normal distribution $N(5, 1)$ exist at which values of $x$?',
  'Here $\\mu = 5$ and $\\sigma^2 = 1 \\implies \\sigma = 1$. Inflection points lie at $\\mu \\pm \\sigma = 5 \\pm 1 = \\mathbf{4 \\text{ and } 6}$.')}

${ex('3. Normal Symmetry Property (PYQ 2025)',
  'Let $X \\sim N(\\mu, \\sigma^2)$ with mean $\\mu$ and median $\\tilde{\\mu}$. What is $P(\\mu < X < \\tilde{\\mu})$?',
  'For any Normal distribution, mean equals median ($\\mu = \\tilde{\\mu}$). Therefore $P(\\mu < X < \\tilde{\\mu}) = P(\\mu < X < \\mu) = \\mathbf{0}$.')}

${ex('4. Total Probability — Coin & Two Dice (PYQ 2025)',
  'Die I has 4 red and 2 white faces; Die II has 2 red and 4 white faces. A fair coin picks Die I on Head and Die II on Tail. Find the probability of rolling a red face.',
  '$P(R) = P(H)P(R\\mid I) + P(T)P(R\\mid II) = \\frac{1}{2}\\cdot\\frac{4}{6} + \\frac{1}{2}\\cdot\\frac{2}{6} = \\frac{2}{6} + \\frac{1}{6} = \\mathbf{1/2}$.')}

${ex('5. Mode of a Continuous PDF (PYQ 2025)',
  'A continuous RV $X$ has PDF $f(x) = -0.75x^2 + 1.5x$ for $0 < x < 2$ (and $0$ otherwise). Find the mode of $X$.',
  'Set $f\'(x) = -1.5x + 1.5 = 0 \\implies x = 1$. Check $f\'\'(x) = -1.5 < 0$ (maximum). Hence mode $= \\mathbf{1}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Quick exam-hall checks', [
  'Check whether Normal notation is $N(\\mu, \\sigma^2)$ — take the square root before computing $\\mu \\pm \\sigma$.',
  'For Binomial: verify $\\text{Mean} > \\text{Variance}$; compute $q = V/M$, $p = 1-q$, $n = M/p$.',
  'For Poisson: $\\text{Mean} = \\text{Variance} = \\lambda$; $P(X=0) = e^{-\\lambda}$.',
  'Mutually exclusive and exhaustive means $A_i \\cap A_j = \\emptyset$ and $\\bigcup A_i = S$.',
  'For continuous PDFs, $P(X = a) = 0$ always, so $<$ and $\\le$ give the same probability.',
  'Sum of $n$ i.i.d. Bernoulli($p$) variables follows Binomial $B(n, p)$.',
])}
{{CTA}}`
