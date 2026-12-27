import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM MS revision sheet for Sequences and Series of Real Numbers: monotone & Cauchy sequences, limsup/liminf, convergence tests, power series, and standard expansions.',
  refs: ['IIT JAM MS Official Syllabus (Sec. 1)', 'R. G. Bartle & D. R. Sherbert — Introduction to Real Analysis', 'IIT JAM MS PYQs (2016–2026)'],
  scope: 'Limits & convergence of sequences, subsequences, Bolzano–Weierstrass, Cauchy sequences, limsup/liminf, series convergence tests (comparison, ratio, root, Leibniz, absolute vs conditional), power series & radius of convergence, telescoping/binomial/exponential series.',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '36 (2016–26): 17 MCQ · 9 MSQ · 10 NAT'],
  ['Weightage', '26 seq/limits · 7 series tests · 3 power series'],
  ['Focus', 'Recursions, limsup/liminf, ratio/root, RoC'],
  ['Traps', 'Oscillating recursions, endpoints, Cauchy vs bounded'],
])}

${MAP('Big-Picture Concept Map: Sequences & Series', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" id="ss-map">
  <defs>
    <marker id="ss-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="50" width="132" height="54" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="74" y="73" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Sequences {aₙ}</text>
  <text x="74" y="90" text-anchor="middle" font-size="9.5" fill="#3b82f6">Limits · Monotone · Cauchy</text>

  <line x1="140" y1="77" x2="182" y2="77" stroke="#475569" stroke-width="1.5" marker-end="url(#ss-arr)"/>

  <rect x="184" y="12" width="142" height="46" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="255" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Subsequences</text>
  <text x="255" y="48" text-anchor="middle" font-size="9" fill="#15803d">B–W · limsup / liminf</text>

  <rect x="184" y="96" width="142" height="46" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="255" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">Partial Sums Sₙ</text>
  <text x="255" y="132" text-anchor="middle" font-size="9" fill="#a16207">Sₙ = a₁ + a₂ + … + aₙ</text>

  <path d="M 140 62 Q 162 35 182 35" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#ss-arr)"/>
  <path d="M 140 92 Q 162 119 182 119" fill="none" stroke="#475569" stroke-width="1.3" marker-end="url(#ss-arr)"/>

  <line x1="326" y1="119" x2="368" y2="119" stroke="#475569" stroke-width="1.5" marker-end="url(#ss-arr)"/>

  <rect x="370" y="96" width="142" height="46" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="441" y="116" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">Series Tests</text>
  <text x="441" y="132" text-anchor="middle" font-size="9" fill="#be185d">Comp · Ratio · Root · Leibniz</text>

  <line x1="512" y1="119" x2="546" y2="119" stroke="#475569" stroke-width="1.5" marker-end="url(#ss-arr)"/>

  <rect x="548" y="50" width="124" height="92" rx="8" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="610" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#4c1d95">Power Series</text>
  <text x="610" y="94" text-anchor="middle" font-size="9" fill="#6d28d9">Σ cₙ(x − x₀)ⁿ</text>
  <text x="610" y="112" text-anchor="middle" font-size="9" fill="#6d28d9">Radius R (1/limsup)</text>
  <text x="610" y="128" text-anchor="middle" font-size="9" fill="#6d28d9">Interval &amp; Endpoints</text>

  <path d="M 326 35 L 546 72" fill="none" stroke="#7c3aed" stroke-width="1.2" stroke-dasharray="4 3" marker-end="url(#ss-arr)"/>
  <text x="435" y="45" text-anchor="middle" font-size="8.5" fill="#6d28d9">Cauchy–Hadamard uses limsup |cₙ|^(1/n)</text>
</svg>`, 'Every JAM MS problem flows from sequence convergence (26/36 PYQs) into partial sums, series tests, and power series via Cauchy–Hadamard.')}

<h3 data-sec="Sequences, Limits &amp; Monotone Convergence">1. Sequences, Limits &amp; Monotone Convergence</h3>
${C('A real sequence is a function $a: \\mathbb{N} \\to \\mathbb{R}$, written $\\{a_n\\}_{n\\ge 1}$. It <strong>converges</strong> to $L \\in \\mathbb{R}$ iff $\\forall \\varepsilon > 0,\\; \\exists N \\in \\mathbb{N}$ such that $|a_n - L| < \\varepsilon$ for all $n \\ge N$. Limits are unique, and every convergent sequence is bounded.')}

${bento(
  span(6, F('Squeeze (Sandwich) Theorem', '$x_n \\le a_n \\le y_n,\\; \\lim x_n = \\lim y_n = L \\implies \\lim a_n = L$', 'Classic for $\\sin(n)/n$, floor, fractional parts')),
  span(6, F('Algebraic Limit Laws', '$\\lim (a_n b_n) = AB,\\; \\lim (a_n/b_n) = A/B\\ (B \\ne 0)$', 'Requires both limits to exist finitely')),
  span(6, F('Ratio-to-Root Limit', '$a_n > 0,\\; \\lim \\frac{a_{n+1}}{a_n} = L \\implies \\lim a_n^{1/n} = L$', 'Useful for $(n!)^{1/n}/n \\to 1/e$')),
  span(6, F('Cauchy First Theorem (Cesàro)', '$\\lim a_n = L \\implies \\lim \\frac{a_1+\\cdots+a_n}{n} = L$', 'Converse is FALSE (e.g. $(-1)^n$)')),
  span(6, F('Standard Exponential Limit', '$\\lim_{n\\to\\infty}\\left(1 + \\frac{x}{n}\\right)^n = e^x,\\; \\lim_{n\\to\\infty} n^{1/n} = 1$', 'Indeterminate $1^\\infty$ form')),
  span(6, F('Log vs Power vs Exponential', '$\\frac{(\\ln n)^p}{n^q} \\to 0,\\; \\frac{n^p}{a^n} \\to 0,\\; \\frac{a^n}{n!} \\to 0\\ (a>1,q>0)$', 'Growth hierarchy at $\\infty$')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" id="ss-seq-diag">
  <!-- Panel 1: Monotone Bounded -->
  <rect x="8" y="8" width="210" height="134" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="113" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Monotone Increasing &amp; Bounded</text>
  <line x1="26" y1="122" x2="202" y2="122" stroke="#64748b" stroke-width="1"/>
  <line x1="26" y1="36" x2="26" y2="122" stroke="#64748b" stroke-width="1"/>
  <line x1="26" y1="48" x2="200" y2="48" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="195" y="43" text-anchor="end" font-size="9" fill="#dc2626">L = sup{aₙ}</text>
  <circle cx="42" cy="112" r="3" fill="#2563eb"/>
  <circle cx="64" cy="92" r="3" fill="#2563eb"/>
  <circle cx="86" cy="76" r="3" fill="#2563eb"/>
  <circle cx="108" cy="65" r="3" fill="#2563eb"/>
  <circle cx="130" cy="58" r="3" fill="#2563eb"/>
  <circle cx="152" cy="54" r="3" fill="#2563eb"/>
  <circle cx="174" cy="51" r="3" fill="#2563eb"/>
  <circle cx="192" cy="49.5" r="3" fill="#2563eb"/>
  <text x="113" y="136" text-anchor="middle" font-size="8.5" fill="#475569">e.g. 4aₙ₊₁ = √(45 + 16aₙ) → L = 3</text>

  <!-- Panel 2: Damped Oscillating -->
  <rect x="234" y="8" width="210" height="134" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="339" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Oscillating &amp; Convergent</text>
  <line x1="252" y1="80" x2="428" y2="80" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="252" y1="36" x2="252" y2="122" stroke="#64748b" stroke-width="1"/>
  <text x="424" y="75" text-anchor="end" font-size="9" fill="#dc2626">L = 2</text>
  <polyline points="268,116 290,52 312,96 334,68 356,87 378,75 400,83 418,78.5" fill="none" stroke="#93c5fd" stroke-width="1"/>
  <circle cx="268" cy="116" r="3" fill="#2563eb"/>
  <circle cx="290" cy="52" r="3" fill="#16a34a"/>
  <circle cx="312" cy="96" r="3" fill="#2563eb"/>
  <circle cx="334" cy="68" r="3" fill="#16a34a"/>
  <circle cx="356" cy="87" r="3" fill="#2563eb"/>
  <circle cx="378" cy="75" r="3" fill="#16a34a"/>
  <circle cx="400" cy="83" r="3" fill="#2563eb"/>
  <circle cx="418" cy="78.5" r="3" fill="#16a34a"/>
  <text x="339" y="136" text-anchor="middle" font-size="8.5" fill="#475569">Odd ↑ &amp; Even ↓ meet at L (2026 Q31)</text>

  <!-- Panel 3: Bounded Non-Convergent -->
  <rect x="460" y="8" width="212" height="134" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="566" y="25" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Bounded, Not Convergent</text>
  <line x1="478" y1="80" x2="654" y2="80" stroke="#94a3b8" stroke-width="1"/>
  <line x1="478" y1="36" x2="478" y2="122" stroke="#64748b" stroke-width="1"/>
  <line x1="478" y1="50" x2="652" y2="50" stroke="#7c3aed" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="478" y1="110" x2="652" y2="110" stroke="#d97706" stroke-width="1" stroke-dasharray="3 3"/>
  <text x="649" y="45" text-anchor="end" font-size="8.5" fill="#7c3aed">limsup = +1</text>
  <text x="649" y="121" text-anchor="end" font-size="8.5" fill="#d97706">liminf = −1</text>
  <circle cx="496" cy="110" r="3" fill="#d97706"/>
  <circle cx="518" cy="50" r="3" fill="#7c3aed"/>
  <circle cx="540" cy="110" r="3" fill="#d97706"/>
  <circle cx="562" cy="50" r="3" fill="#7c3aed"/>
  <circle cx="584" cy="110" r="3" fill="#d97706"/>
  <circle cx="606" cy="50" r="3" fill="#7c3aed"/>
  <circle cx="628" cy="110" r="3" fill="#d97706"/>
  <text x="566" y="136" text-anchor="middle" font-size="8.5" fill="#475569">limsup ≠ liminf ⇒ no limit</text>
</svg>
</div>

${STEPS('Standard 3-step recipe for recursive sequences aₙ₊₁ = f(aₙ)', [
  '<strong>Check monotonicity &amp; bounds</strong>: For $f$ increasing, compare $a_2$ vs $a_1$ and use induction. For $f$ decreasing (like $a_{n+1} = \\frac{a_n+6}{a_n+2}$), check $a_{2n}$ and $a_{2n-1}$ separately since $f\\circ f$ is increasing!',
  '<strong>Assume limit exists &amp; solve fixed point</strong>: Set $L = f(L)$ (only valid AFTER proving convergence, or to guess the bound for induction). Discard roots outside the sequence’s range (e.g., if $a_n > 0$, discard $L < 0$).',
  '<strong>Verify contraction (optional shortcut)</strong>: If $|f\'(x)| \\le k < 1$ on a closed invariant interval $I$, then $|a_{n+1}-L| \\le k|a_n-L| \\le k^n|a_1-L| \\to 0$ (Banach fixed-point).',
])}

<h3 data-sec="Cauchy Sequences, Bolzano–Weierstrass &amp; limsup/liminf">2. Cauchy Sequences, Bolzano–Weierstrass &amp; limsup/liminf</h3>
${DEF('Cauchy Criterion &amp; Completeness of ℝ', 'A sequence $\\{a_n\\}$ is <strong>Cauchy</strong> if $\\forall \\varepsilon > 0,\\; \\exists N$ such that $|a_m - a_n| < \\varepsilon$ for all $m, n \\ge N$. In $\\mathbb{R}$, a sequence converges <strong>if and only if</strong> it is Cauchy.')}

${bento(
  span(6, F('Definition of limsup', '$\\limsup_{n\\to\\infty} a_n = \\lim_{n\\to\\infty} \\sup_{k\\ge n} a_k$', 'Greatest subsequential limit')),
  span(6, F('Definition of liminf', '$\\liminf_{n\\to\\infty} a_n = \\lim_{n\\to\\infty} \\inf_{k\\ge n} a_k$', 'Smallest subsequential limit')),
  span(12, F('Key Limit Characterization', '$\\lim_{n\\to\\infty} a_n = L \\iff \\liminf_{n\\to\\infty} a_n = \\limsup_{n\\to\\infty} a_n = L \\iff \\text{every subsequence converges to } L$', 'Also: $\\liminf a_n \\le \\limsup a_n$ always holds')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" id="ss-cauchy-diag">
  <rect x="10" y="10" width="660" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="29" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Cauchy Tail Band &amp; Subsequence Bounds</text>
  <!-- Number line / sequence axis -->
  <line x1="40" y1="68" x2="640" y2="68" stroke="#64748b" stroke-width="1.2"/>
  <!-- ε-band starting at N -->
  <rect x="290" y="50" width="340" height="36" fill="#dbeafe" opacity="0.65" stroke="#2563eb" stroke-dasharray="4 3"/>
  <line x1="290" y1="38" x2="290" y2="96" stroke="#2563eb" stroke-width="1.5"/>
  <text x="290" y="105" text-anchor="middle" font-size="9" font-weight="700" fill="#1d4ed8">n = N</text>
  <text x="632" y="54" text-anchor="end" font-size="8.5" fill="#1d4ed8">L + ε</text>
  <text x="632" y="83" text-anchor="end" font-size="8.5" fill="#1d4ed8">L − ε</text>
  <!-- Early wild terms -->
  <circle cx="70" cy="42" r="3.5" fill="#ef4444"/>
  <circle cx="115" cy="92" r="3.5" fill="#ef4444"/>
  <circle cx="160" cy="48" r="3.5" fill="#ef4444"/>
  <circle cx="205" cy="88" r="3.5" fill="#ef4444"/>
  <circle cx="250" cy="56" r="3.5" fill="#ef4444"/>
  <!-- Tail terms inside band -->
  <circle cx="315" cy="60" r="3.5" fill="#16a34a"/>
  <circle cx="355" cy="76" r="3.5" fill="#16a34a"/>
  <circle cx="395" cy="63" r="3.5" fill="#16a34a"/>
  <circle cx="435" cy="72" r="3.5" fill="#16a34a"/>
  <circle cx="475" cy="66" r="3.5" fill="#16a34a"/>
  <circle cx="515" cy="70" r="3.5" fill="#16a34a"/>
  <circle cx="555" cy="67" r="3.5" fill="#16a34a"/>
  <circle cx="595" cy="69" r="3.5" fill="#16a34a"/>
  <text x="460" y="45" text-anchor="middle" font-size="9" fill="#1e40af">For all m, n ≥ N: |aₘ − aₙ| &lt; ε</text>
</svg>
</div>

${trap('<strong>|aₙ₊₁ − aₙ| → 0 does NOT imply Cauchy!</strong> Classic counterexample: $a_n = H_n = 1 + \\frac{1}{2} + \\cdots + \\frac{1}{n}$ satisfies $a_{n+1}-a_n = \\frac{1}{n+1} \\to 0$, yet $H_n \\to \\infty$. However, if $|a_{n+1}-a_n| \\le r^n$ with $0 < r < 1$ (contractive), then $\\{a_n\\}$ IS Cauchy.')}
${key('<strong>Bolzano–Weierstrass Theorem</strong>: Every bounded sequence in $\\mathbb{R}$ has at least one convergent subsequence. If $f: \\mathbb{N} \\to \\{1,\\dots,100\\}$ is onto, its range is finite — so $\\limsup$ is the largest value hit <em>infinitely often</em>, and $\\liminf$ is the smallest value hit infinitely often (2026 Q11).')}

<h3 data-sec="Infinite Series &amp; Convergence Tests">3. Infinite Series &amp; Convergence Tests</h3>
${C('Given a sequence $\\{a_n\\}$, the infinite series $\\sum_{n=1}^\\infty a_n$ converges to $S$ iff its sequence of partial sums $S_n = \\sum_{k=1}^n a_k$ converges to $S$. A <strong>necessary (not sufficient)</strong> condition for convergence is $\\lim_{n\\to\\infty} a_n = 0$ ($n$-th term divergence test).')}

${MATRIX('Complete Series Convergence Test Matrix', ['Test', 'Hypothesis / Setup', 'Converges if', 'Diverges if / Note'], [
  ['$p$-series', '$\\sum \\frac{1}{n^p}$', '$p > 1$', '$p \\le 1$ ($p=1$ is harmonic)'],
  ['Geometric', '$\\sum a r^n$', '$|r| < 1$, sum $= \\frac{a}{1-r}$', '$|r| \\ge 1$'],
  ['Direct Comparison', '$0 \\le a_n \\le b_n$', '$\\sum b_n$ conv.', '$\\sum a_n$ div. $\\implies \\sum b_n$ div.'],
  ['Limit Comparison', '$a_n, b_n > 0,\\; L = \\lim \\frac{a_n}{b_n}$', '$0 < L < \\infty$: same fate', '$L=0$: $b_n$ conv $\\Rightarrow a_n$ conv'],
  ['Ratio (D’Alembert)', '$L = \\lim \\left|\\frac{a_{n+1}}{a_n}\\right|$', '$L < 1$ (abs. conv.)', '$L > 1$ (div.); $L=1$ inconclusive'],
  ['Root (Cauchy)', '$L = \\limsup |a_n|^{1/n}$', '$L < 1$ (abs. conv.)', '$L > 1$ (div.); $L=1$ inconclusive'],
  ['Integral Test', '$f \\ge 0$, cont., decreasing', '$\\int_1^\\infty f(x)\\,dx < \\infty$', 'Integral diverges $\\Rightarrow$ series div.'],
  ['Leibniz (Alternating)', '$\\sum (-1)^n b_n$, $b_n \\downarrow 0$', 'Always converges', '$|R_n| \\le b_{n+1}$ (error bound)'],
])}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" id="ss-tests-flow">
  <rect x="6" y="38" width="98" height="46" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="55" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">aₙ → 0?</text>
  <text x="55" y="72" text-anchor="middle" font-size="8.5" fill="#dc2626">No ⇒ DIVERGES</text>

  <line x1="104" y1="61" x2="128" y2="61" stroke="#475569" stroke-width="1.3"/>
  <text x="116" y="55" text-anchor="middle" font-size="8" fill="#16a34a">Yes</text>

  <rect x="128" y="38" width="120" height="46" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="188" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Factorials / (·)ⁿ?</text>
  <text x="188" y="72" text-anchor="middle" font-size="8.5" fill="#15803d">Ratio / Root Test</text>

  <line x1="248" y1="61" x2="270" y2="61" stroke="#475569" stroke-width="1.3"/>

  <rect x="270" y="38" width="126" height="46" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="333" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#713f12">Rational / Power?</text>
  <text x="333" y="72" text-anchor="middle" font-size="8.5" fill="#a16207">Limit Comp. vs 1/nᵖ</text>

  <line x1="396" y1="61" x2="418" y2="61" stroke="#475569" stroke-width="1.3"/>

  <rect x="418" y="38" width="118" height="46" rx="6" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
  <text x="477" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#831843">Alternating (−1)ⁿ?</text>
  <text x="477" y="72" text-anchor="middle" font-size="8.5" fill="#be185d">Leibniz Test</text>

  <line x1="536" y1="61" x2="558" y2="61" stroke="#475569" stroke-width="1.3"/>

  <rect x="558" y="38" width="114" height="46" rx="6" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.3"/>
  <text x="615" y="58" text-anchor="middle" font-size="9.5" font-weight="700" fill="#4c1d95">Check |aₙ|</text>
  <text x="615" y="72" text-anchor="middle" font-size="8.5" fill="#6d28d9">Abs. vs Cond. Conv.</text>

  <text x="340" y="106" text-anchor="middle" font-size="9" fill="#475569">Quick hierarchy: Root Test is strictly stronger than Ratio Test (whenever Ratio converges, Root converges too).</text>
</svg>
</div>

${VS('Absolute vs Conditional Convergence',
  '<strong>Absolute Convergence</strong>: $\\sum |a_n|$ converges $\\implies \\sum a_n$ converges. Any rearrangement converges to the <em>same</em> sum.',
  '<strong>Conditional Convergence</strong>: $\\sum a_n$ converges, but $\\sum |a_n|$ diverges (e.g., $\\sum \\frac{(-1)^{n-1}}{n} = \\ln 2$). By Riemann’s Rearrangement Theorem, terms can be rearranged to converge to <em>any</em> real number or diverge.',
)}

<h3 data-sec="Power Series &amp; Radius of Convergence">4. Power Series &amp; Radius of Convergence</h3>
${C('A power series centered at $x_0$ has the form $\\sum_{n=0}^\\infty c_n (x - x_0)^n$. There exists a unique <strong>radius of convergence</strong> $R \\in [0, \\infty]$ such that the series converges <em>absolutely</em> for $|x - x_0| < R$ and diverges for $|x - x_0| > R$. At the endpoints $x = x_0 \\pm R$, test separately!')}

${bento(
  span(6, F('Cauchy–Hadamard Formula', '$\\frac{1}{R} = \\limsup_{n\\to\\infty} |c_n|^{1/n}$', 'Always works (even with zero coefficients)')),
  span(6, F('Ratio Formula for R', '$R = \\lim_{n\\to\\infty} \\left|\\frac{c_n}{c_{n+1}}\\right|$', 'Valid when the limit exists')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 100" width="100%" xmlns="http://www.w3.org/2000/svg" id="ss-roc-diag">
  <rect x="10" y="10" width="660" height="80" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="50" y1="54" x2="630" y2="54" stroke="#334155" stroke-width="1.5"/>
  <!-- Divergent wings -->
  <line x1="50" y1="54" x2="180" y2="54" stroke="#dc2626" stroke-width="4"/>
  <line x1="500" y1="54" x2="630" y2="54" stroke="#dc2626" stroke-width="4"/>
  <!-- Convergent interior -->
  <line x1="180" y1="54" x2="500" y2="54" stroke="#16a34a" stroke-width="5"/>
  <!-- Endpoints -->
  <circle cx="180" cy="54" r="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
  <circle cx="500" cy="54" r="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
  <!-- Center -->
  <circle cx="340" cy="54" r="5" fill="#1d4ed8"/>
  <text x="180" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#a16207">x₀ − R</text>
  <text x="340" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">x₀</text>
  <text x="500" y="76" text-anchor="middle" font-size="9.5" font-weight="700" fill="#a16207">x₀ + R</text>
  <text x="115" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">Diverges</text>
  <text x="340" y="38" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803d">Converges Absolutely (|x − x₀| &lt; R)</text>
  <text x="565" y="38" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">Diverges</text>
  <text x="180" y="24" text-anchor="middle" font-size="8" fill="#854d0e">Test separately</text>
  <text x="500" y="24" text-anchor="middle" font-size="8" fill="#854d0e">Test separately</text>
</svg>
</div>

${NCERT('<strong>Term-by-term differentiation &amp; integration</strong>: Inside the open interval $(x_0 - R, x_0 + R)$, a power series defines an infinitely differentiable function, and both its derivative $\\sum n c_n (x-x_0)^{n-1}$ and integral share the <strong>exact same</strong> radius of convergence $R$ (endpoint convergence may change!).')}

<h3 data-sec="Telescoping, Binomial &amp; Exponential Series">5. Telescoping, Binomial &amp; Exponential Series</h3>
${C('Recognising standard Maclaurin expansions and telescoping partial fractions converts many JAM MS NAT limit/sum problems into 2-line evaluations.')}

${T(['Series / Expansion', 'Closed Form', 'Validity'], [
  ['Geometric', '$\\sum_{n=0}^\\infty x^n = \\frac{1}{1-x}$', '$|x| < 1$'],
  ['Exponential', '$\\sum_{n=0}^\\infty \\frac{x^n}{n!} = e^x$', '$x \\in \\mathbb{R}$'],
  ['Logarithmic', '$\\sum_{n=1}^\\infty \\frac{(-1)^{n-1}x^n}{n} = \\ln(1+x)$', '$-1 < x \\le 1$'],
  ['Binomial', '$\\sum_{n=0}^\\infty \\binom{\\alpha}{n} x^n = (1+x)^\\alpha$', '$|x| < 1$'],
  ['Sine', '$\\sum_{n=0}^\\infty \\frac{(-1)^n x^{2n+1}}{(2n+1)!} = \\sin x$', '$x \\in \\mathbb{R}$'],
  ['Cosine', '$\\sum_{n=0}^\\infty \\frac{(-1)^n x^{2n}}{(2n)!} = \\cos x$', '$x \\in \\mathbb{R}$'],
  ['Telescoping', '$\\sum_{n=1}^\\infty \\frac{1}{n(n+k)} = \\frac{1}{k}\\left(1 + \\frac{1}{2} + \\cdots + \\frac{1}{k}\\right)$', '$k \\in \\mathbb{N}$'],
])}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" id="ss-tel-diag">
  <rect x="10" y="10" width="660" height="92" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <text x="340" y="29" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Telescoping Cancellation: Σ 1 / [n(n + 1)] = Σ (1/n − 1/(n + 1))</text>
  <rect x="28" y="44" width="110" height="36" rx="5" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="83" y="66" text-anchor="middle" font-size="10" fill="#1e3a8a">1/1 − 1/2</text>
  <rect x="150" y="44" width="110" height="36" rx="5" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="205" y="66" text-anchor="middle" font-size="10" fill="#1e3a8a">1/2 − 1/3</text>
  <rect x="272" y="44" width="110" height="36" rx="5" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="327" y="66" text-anchor="middle" font-size="10" fill="#1e3a8a">1/3 − 1/4</text>
  <text x="410" y="66" text-anchor="middle" font-size="14" font-weight="700" fill="#64748b">+ … +</text>
  <rect x="438" y="44" width="120" height="36" rx="5" fill="#eff6ff" stroke="#3b82f6"/>
  <text x="498" y="66" text-anchor="middle" font-size="10" fill="#1e3a8a">1/N − 1/(N+1)</text>
  <text x="582" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#15803d">= 1 − 1/(N+1)</text>
  <line x1="94" y1="74" x2="176" y2="54" stroke="#dc2626" stroke-width="1.5"/>
  <line x1="216" y1="74" x2="298" y2="54" stroke="#dc2626" stroke-width="1.5"/>
  <text x="340" y="94" text-anchor="middle" font-size="9" fill="#475569">As N → ∞, partial sum Sₙ = 1 − 1/(N+1) → 1</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. [JAM MS 2026 Q31 · MSQ] Oscillating Recursive Sequence',
  'Let $a_1 = 1$ and $a_{n+1} = \\frac{a_n + 6}{a_n + 2}$ for $n \\ge 1$. Analyse monotonicity and convergence.',
  'Note $f(x) = \\frac{x+6}{x+2} = 1 + \\frac{4}{x+2}$ is strictly decreasing on $(0,\\infty)$. Computing terms: $a_1 = 1$, $a_2 = \\frac{7}{3} \\approx 2.33$, $a_3 = \\frac{25}{13} \\approx 1.92$, $a_4 = \\frac{103}{51} \\approx 2.02$. Thus the odd subsequence $\\{a_{2n-1}\\}$ is strictly increasing and bounded above by $2$, while $\\{a_{2n}\\}$ is strictly decreasing and bounded below by $2$. Fixed point: $L = \\frac{L+6}{L+2} \\implies L^2 + L - 6 = 0 \\implies L = 2$ (reject $-3$ since $a_n > 0$). Hence both subsequences converge to <strong>2</strong>, so $\\lim_{n\\to\\infty} a_n = 2$.'
)}

${ex('2. [JAM MS 2025 Q42 · NAT] Radius of Convergence with Factorial',
  'Find the radius of convergence of $\\sum_{n\\ge 1} \\frac{n!}{n^n} x^n$ (round off to 2 decimal places).',
  'Let $c_n = \\frac{n!}{n^n}$. By the Ratio Formula: $\\frac{c_n}{c_{n+1}} = \\frac{n!}{n^n} \\cdot \\frac{(n+1)^{n+1}}{(n+1)!} = \\frac{(n+1)^n}{n^n} = \\left(1 + \\frac{1}{n}\\right)^n \\to e$. Hence $R = e \\approx \\mathbf{2.72}$.'
)}

${ex('3. [JAM MS 2026 Q01 · MCQ] Product Ratio Power Series',
  'Find the radius of convergence $R$ of $\\sum_{n=1}^\\infty \\left(\\frac{2\\cdot 4\\cdot 6\\cdots 2n}{2\\cdot 5\\cdot 8\\cdots (3n-1)}\\right)^2 x^n$.',
  'Let $c_n = \\left(\\frac{2\\cdot 4\\cdots 2n}{2\\cdot 5\\cdots (3n-1)}\\right)^2$. Then $\\frac{c_{n+1}}{c_n} = \\left(\\frac{2n+2}{3n+2}\\right)^2 \\to \\left(\\frac{2}{3}\\right)^2 = \\frac{4}{9}$. Therefore $R = \\frac{1}{4/9} = \\frac{9}{4} = \\mathbf{2.25}$.'
)}

${ex('4. [JAM MS 2024 Q41 · NAT] Shifted Power Series',
  'Find the radius of convergence of $\\sum_{n=0}^\\infty \\frac{2n(x+3)^n}{5^n}$.',
  'Here $c_n = \\frac{2n}{5^n}$ and center $x_0 = -3$ (shift does not affect $R$). By Root Test: $|c_n|^{1/n} = \\frac{(2n)^{1/n}}{5} \\to \\frac{1}{5}$. Hence $R = \\mathbf{5}$.'
)}

${ex('5. [JAM MS 2023 Q25 · MCQ] Series Convergence Tests',
  'Determine convergence of $S = \\sum_{n=0}^\\infty \\frac{2\\cdot 5\\cdot 8\\cdots(3n+2)}{1\\cdot 5\\cdot 9\\cdots(4n+1)}$ and $T = \\sum_{n=1}^\\infty \\left(1+\\frac{1}{n}\\right)^{-n^2}$.',
  'For $S$ (Ratio Test): $\\frac{a_{n+1}}{a_n} = \\frac{3n+5}{4n+5} \\to \\frac{3}{4} < 1 \\implies S$ <strong>converges</strong>. For $T$ (Root Test): $a_n^{1/n} = \\left(1+\\frac{1}{n}\\right)^{-n} \\to e^{-1} < 1 \\implies T$ <strong>converges</strong>. Both $S$ and $T$ converge.'
)}

${ex('6. [JAM MS 2023 Q24 · MCQ] Monotone Recursive Sequence',
  'Let $a_1 = 1$ and $4a_{n+1} = \\sqrt{45 + 16a_n}$ for $n \\ge 1$. Find $\\lim_{n\\to\\infty} a_n$.',
  'Here $a_2 = \\frac{\\sqrt{61}}{4} \\approx 1.95 > a_1 = 1$. Since $f(x) = \\frac{1}{4}\\sqrt{45+16x}$ is strictly increasing, by induction $a_n$ is strictly increasing. Checking upper bound $3$: if $a_n < 3$, then $4a_{n+1} = \\sqrt{45+16a_n} < \\sqrt{93} < 12 \\implies a_{n+1} < 3$. Thus $\\{a_n\\}$ converges to $L$ satisfying $16L^2 - 16L - 45 = 0 \\implies (4L-9)(4L+5)=0 \\implies L = \\frac{9}{4} = \\mathbf{2.25}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'For every recursive sequence $a_{n+1}=f(a_n)$, check whether $f$ is <strong>increasing</strong> (monotone) or <strong>decreasing</strong> (check odd/even subsequences).',
  'Always verify <strong>boundedness</strong> and <strong>monotonicity</strong> before taking $L = f(L)$; reject spurious roots outside the sequence range.',
  'Memorise $\\limsup / \\liminf$ for finite-range onto functions: max/min values attained infinitely often.',
  'Use <strong>Root Test</strong> for $n$-th powers like $(1+1/n)^{-n^2}$ and <strong>Ratio Test</strong> for factorials/products like $\\frac{n!}{n^n}$.',
  'For power series $\\sum c_n(x-x_0)^n$, compute $R$ via $\\lim |c_n/c_{n+1}|$ or $1/\\limsup |c_n|^{1/n}$ and ignore the shift $x_0$.',
  'Check $|a_n| \\to 0$ first; remember $H_n$ diverges even though $1/n \\to 0$.',
])}
{{CTA}}`
