import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM MA revision sheet for Sequences & Series of Real Numbers: limits, limsup/liminf, monotone recurrences, Cauchy sequences, convergence tests, conditional convergence, power series, and Abel\'s theorem.',
  refs: ['Bartle & Sherbert — Introduction to Real Analysis', 'Malik & Arora — Mathematical Analysis', 'IIT JAM MA PYQs (2016–2026)'],
  scope: 'Sequences & convergence (35 PYQs), Infinite series & tests (21 PYQs), Power series & radius of convergence (14 PYQs)',
}

export const html = String.raw`
{{HEADER}}

${PATTERN([
  ['PYQs', '70 (2016–2026)'],
  ['Format', '43 MCQ · 8 MSQ · 19 NAT'],
  ['Core Split', 'Seq 35 · Series 21 · Power 14'],
  ['High-Yield Traps', 'limsup/liminf · conditional sums · endpoint tests'],
])}

${MAP('Big-Picture Concept Map: Sequences & Series in JAM MA', `
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="jseq-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="20" width="145" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="82.5" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">1. Sequences (xₙ)</text>
  <text x="82.5" y="57" text-anchor="middle" font-size="9.5" fill="#334155">ε-N · Squeeze · Stolz</text>
  <text x="82.5" y="69" text-anchor="middle" font-size="9" fill="#64748b">35 PYQs</text>

  <line x1="155" y1="49" x2="180" y2="49" stroke="#475569" stroke-width="1.5" marker-end="url(#jseq-arr)"/>

  <rect x="182" y="20" width="150" height="58" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="257" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">2. Deep Convergence</text>
  <text x="257" y="57" text-anchor="middle" font-size="9.5" fill="#334155">MCT · BWT · Cauchy</text>
  <text x="257" y="69" text-anchor="middle" font-size="9" fill="#64748b">limsup / liminf</text>

  <line x1="332" y1="49" x2="357" y2="49" stroke="#475569" stroke-width="1.5" marker-end="url(#jseq-arr)"/>

  <rect x="359" y="20" width="148" height="58" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="433" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">3. Infinite Series</text>
  <text x="433" y="57" text-anchor="middle" font-size="9.5" fill="#334155">Tests · Leibniz · Abs/Cond</text>
  <text x="433" y="69" text-anchor="middle" font-size="9" fill="#64748b">21 PYQs</text>

  <line x1="507" y1="49" x2="532" y2="49" stroke="#475569" stroke-width="1.5" marker-end="url(#jseq-arr)"/>

  <rect x="534" y="20" width="136" height="58" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="1.5"/>
  <text x="602" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">4. Power Series</text>
  <text x="602" y="57" text-anchor="middle" font-size="9.5" fill="#334155">Radius R · Endpoints</text>
  <text x="602" y="69" text-anchor="middle" font-size="9" fill="#64748b">Abel's Thm · 14 PYQs</text>

  <rect x="115" y="102" width="450" height="36" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2" stroke-dasharray="4,3"/>
  <text x="340" y="124" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">Core Equivalence:  ∑ aₙ converges  ⟺  partial sums sₙ = a₁ + ⋯ + aₙ converge (Cauchy in ℝ)</text>
  <line x1="257" y1="78" x2="257" y2="100" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>
  <line x1="433" y1="78" x2="433" y2="100" stroke="#94a3b8" stroke-width="1.2" stroke-dasharray="3,2"/>
</svg>
`, 'Half of all JAM MA questions in this chapter test sequences (limits, recurrences, limsup/liminf).')}

<h3 data-sec="Sequences, Limits & Classic Theorems">1. Sequences, Limits &amp; Classic Theorems</h3>
${DEF('Convergence of a real sequence', 'A sequence $(x_n)_{n=1}^{\\infty}$ converges to $L \\in \\mathbb{R}$ (written $x_n \\to L$) if for every $\\varepsilon > 0$ there exists $N \\in \\mathbb{N}$ such that $|x_n - L| < \\varepsilon$ for all $n \\ge N$. Limits are <strong>unique</strong>, and every convergent sequence is <strong>bounded</strong>.')}
${C('The converse is false: $(-1)^n$ is bounded but diverges. Also, $|x_n| \\to |L|$ whenever $x_n \\to L$, and the converse holds <strong>only</strong> when $L = 0$.')}

${bento(
  span(6, F('Algebra of Limits', '$x_n \\to L,\\; y_n \\to M \\implies x_n \\pm y_n \\to L \\pm M$', 'also $x_n y_n \\to LM$, and $x_n/y_n \\to L/M$ if $M \\ne 0$')),
  span(6, F('Squeeze (Sandwich) Theorem', '$a_n \\le x_n \\le b_n,\\; a_n, b_n \\to L \\implies x_n \\to L$', 'most used for sums $\\sum_{k=1}^n \\frac{k}{n^2+k}$')),
  span(6, F('Cauchy First Limit Theorem', '$x_n \\to L \\implies \\dfrac{x_1+x_2+\\cdots+x_n}{n} \\to L$', 'converse false: take $x_n=(-1)^n$')),
  span(6, F('Cauchy Second Limit Theorem', '$x_n > 0,\\; \\dfrac{x_{n+1}}{x_n} \\to L \\implies x_n^{1/n} \\to L$', 'holds for $L \\in [0, \\infty]$; huge NAT shortcut')),
  span(6, F('Stolz–Cesàro (0/0 or ∞/∞)', '$\\lim \\dfrac{a_n}{b_n} = \\lim \\dfrac{a_{n+1}-a_n}{b_{n+1}-b_n}$', 'when $b_n$ strictly increases to $+\\infty$')),
  span(6, F('Exponential Limit Form', '$\\left(1 + \\dfrac{a}{n}\\right)^{bn} \\to e^{ab}$', 'if $u_n \\to 0,\\; v_n \\to \\infty,\\; u_n v_n \\to c$, then $(1+u_n)^{v_n} \\to e^c$')),
)}

${T(['Standard Limit', 'Value', 'Condition / Method'], [
  ['$\\lim_{n\\to\\infty} n^{1/n}$', '$1$', 'Write $(1+h_n)^n \\ge \\frac{n(n-1)}{2}h_n^2$'],
  ['$\\lim_{n\\to\\infty} a^{1/n}$', '$1$', 'For any fixed $a > 0$'],
  ['$\\lim_{n\\to\\infty} \\frac{n^p}{a^n}$', '$0$', 'For any $p \\in \\mathbb{R}$ and $a > 1$'],
  ['$\\lim_{n\\to\\infty} \\frac{a^n}{n!}$', '$0$', 'For any $a \\in \\mathbb{R}$'],
  ['$\\lim_{n\\to\\infty} (a_1^n + \\cdots + a_k^n)^{1/n}$', '$\\max(a_1,\\dots,a_k)$', 'For fixed $a_i > 0$ (JAM favourite)'],
  ['$\\lim_{n\\to\\infty} \\frac{(n!)^{1/n}}{n}$', '$1/e$', 'Cauchy 2nd limit theorem on $x_n = n!/n^n$'],
  ['$\\lim_{n\\to\\infty} \\sum_{k=1}^n \\frac{1}{n+k}$', '$\\ln 2$', 'Riemann sum $\\int_0^1 \\frac{dx}{1+x}$'],
])}

${key('For $y_n = (4^n + (-1)^n 3^n)^{1/n}$, factor out the dominant term: $y_n = 4\\left(1 + (-1)^n (3/4)^n\\right)^{1/n} \\to 4$. This handles alternating signs inside roots cleanly.')}
${trap('In Cauchy\'s Second Limit Theorem, $\\lim x_n^{1/n} = L$ does <strong>not</strong> imply $\\lim x_{n+1}/x_n$ exists. Example: $x_{2k} = 1,\\; x_{2k+1} = 2$ gives $x_n^{1/n} \\to 1$, while $x_{n+1}/x_n$ oscillates between $2$ and $1/2$.')}

<h3 data-sec="Subsequences, limsup, liminf & BWT">2. Subsequences, $\\limsup$, $\\liminf$ &amp; Bolzano–Weierstrass</h3>
${C('A sequence $(x_n)$ converges to $L$ if and only if <strong>every</strong> subsequence $(x_{n_k})$ converges to $L$. Equivalently, $x_n \\to L \\iff x_{2n} \\to L$ and $x_{2n-1} \\to L$.')}

${bento(
  span(6, F('Limit Superior (limsup)', '$\\limsup x_n = \\lim_{n\\to\\infty} \\sup_{k \\ge n} x_k$', 'largest subsequential limit in $[-\\infty, +\\infty]$')),
  span(6, F('Limit Inferior (liminf)', '$\\liminf x_n = \\lim_{n\\to\\infty} \\inf_{k \\ge n} x_k$', 'smallest subsequential limit in $[-\\infty, +\\infty]$')),
  span(12, F('Convergence via limsup & liminf', '$\\lim_{n\\to\\infty} x_n = L \\iff \\liminf x_n = \\limsup x_n = L \\in \\mathbb{R}$', 'always satisfies $\\liminf x_n \\le \\limsup x_n$')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="185" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Oscillating Sequence:  xₙ = 1 − (−1)ⁿ + 1/n   (JAM MA 2026 Q01 archetype)</text>
  <!-- Axes -->
  <line x1="60" y1="150" x2="640" y2="150" stroke="#334155" stroke-width="1.5"/>
  <line x1="60" y1="155" x2="60" y2="32" stroke="#334155" stroke-width="1.5"/>
  <text x="646" y="154" font-size="10.5" fill="#334155">n</text>
  <text x="45" y="154" text-anchor="end" font-size="10" fill="#475569">0</text>
  <text x="45" y="110" text-anchor="end" font-size="10" fill="#475569">1</text>
  <text x="45" y="66" text-anchor="end" font-size="10" fill="#475569">2</text>
  <text x="45" y="44" text-anchor="end" font-size="10" fill="#475569">2.5</text>
  <!-- Horizontal limit lines -->
  <line x1="60" y1="62" x2="635" y2="62" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="5,4"/>
  <text x="530" y="54" font-size="10" font-weight="700" fill="#dc2626">limsup xₙ = 2</text>
  <line x1="60" y1="150" x2="635" y2="150" stroke="#2563eb" stroke-width="1.3" stroke-dasharray="5,4"/>
  <text x="530" y="168" font-size="10" font-weight="700" fill="#2563eb">liminf xₙ = 0</text>
  <!-- Odd terms: x_{2k-1} = 2 + 1/(2k-1) -->
  <polyline fill="none" stroke="#dc2626" stroke-width="1.1" stroke-opacity="0.45" points="95,18 165,47 235,53 305,56 375,57 445,58 515,59 585,60"/>
  <circle cx="95" cy="36" r="4" fill="#dc2626"/>
  <circle cx="165" cy="47" r="4" fill="#dc2626"/>
  <circle cx="235" cy="53" r="4" fill="#dc2626"/>
  <circle cx="305" cy="56" r="4" fill="#dc2626"/>
  <circle cx="375" cy="57" r="4" fill="#dc2626"/>
  <circle cx="445" cy="58" r="4" fill="#dc2626"/>
  <circle cx="515" cy="59" r="4" fill="#dc2626"/>
  <circle cx="585" cy="60" r="4" fill="#dc2626"/>
  <!-- Even terms: x_{2k} = 1/(2k) -->
  <polyline fill="none" stroke="#2563eb" stroke-width="1.1" stroke-opacity="0.45" points="130,128 200,139 270,143 340,145 410,146 480,147 550,147.5 620,148"/>
  <circle cx="130" cy="128" r="4" fill="#2563eb"/>
  <circle cx="200" cy="139" r="4" fill="#2563eb"/>
  <circle cx="270" cy="143" r="4" fill="#2563eb"/>
  <circle cx="340" cy="145" r="4" fill="#2563eb"/>
  <circle cx="410" cy="146" r="4" fill="#2563eb"/>
  <circle cx="480" cy="147" r="4" fill="#2563eb"/>
  <circle cx="550" cy="147.5" r="4" fill="#2563eb"/>
  <circle cx="620" cy="148" r="4" fill="#2563eb"/>
  <!-- Legend -->
  <circle cx="90" cy="170" r="3.5" fill="#dc2626"/>
  <text x="99" y="173" font-size="9.5" fill="#334155">Odd subsequence x₂ₖ₋₁ = 2 + 1/(2k−1)</text>
  <circle cx="300" cy="170" r="3.5" fill="#2563eb"/>
  <text x="309" y="173" font-size="9.5" fill="#334155">Even subsequence x₂ₖ = 1/(2k)</text>
</svg>
</div>

${VS('Key Subsequence Theorems', [
  ['<strong>Bolzano–Weierstrass (BWT)</strong>', 'Every bounded real sequence has a convergent subsequence.'],
  ['<strong>Monotone Subsequence Thm</strong>', 'Every real sequence (even unbounded) has a monotone subsequence.'],
  ['<strong>Subadditivity / Inequalities</strong>', '$\\limsup(x_n+y_n) \\le \\limsup x_n + \\limsup y_n$ (equality if one converges); $\\liminf(x_n+y_n) \\ge \\liminf x_n + \\liminf y_n$.'],
  ['<strong>Subsequential limit set $S$</strong>', 'Every $L \\in S$ is a limit of some subsequence; $S$ is closed, and $\\max S = \\limsup x_n$, $\\min S = \\liminf x_n$ (when bounded).'],
])}

${trap('A sequence can be <strong>bounded with no convergent limit</strong> and still have infinitely many subsequential limits (e.g., $\\sin n$ has $S = [-1, 1]$). Also, $x_n = (-1)^n$ has two limit points ($\\pm 1$), so it is bounded and has convergent subsequences, yet it is NOT Cauchy.')}

<h3 data-sec="Monotone Sequences, Recurrences & Cauchy Criterion">3. Monotone Sequences, Recurrences &amp; Cauchy Criterion</h3>
${DEF('Monotone Convergence Theorem (MCT)', 'A monotone increasing sequence converges iff it is <strong>bounded above</strong>, and its limit is $\\sup_n x_n$. A monotone decreasing sequence converges iff it is <strong>bounded below</strong>, and its limit is $\\inf_n x_n$.')}

${STEPS('Standard 4-Step Recipe for JAM Recurrences $x_{n+1} = f(x_n)$', [
  '<strong>Find candidate fixed points:</strong> solve $L = f(L)$ to see all possible limits.',
  '<strong>Show boundedness:</strong> use induction (often comparing $x_n$ against the nearest fixed point $L$).',
  '<strong>Show monotonicity:</strong> check the sign of $x_{n+1} - x_n$ (or use $f\'(x) > 0 \\implies$ monotone; $f\'(x) < 0 \\implies$ odd/even subsequences monotone).',
  '<strong>Take the limit:</strong> since $x_n \\to L$, pass to the limit in $x_{n+1} = f(x_n)$ and select the fixed point in the bounded interval.',
])}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="185" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="20" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Cobweb Diagram:  xₙ₊₁ = (xₙ² + 6)/5,  x₁ = 2.5  →  L = 2  (JAM MA 2025 Q19)</text>
  <!-- Plot area: x in [1.8, 3.2] mapped to [120, 480], y in [1.8, 3.2] mapped to [155, 35] -->
  <line x1="120" y1="155" x2="495" y2="155" stroke="#334155" stroke-width="1.3"/>
  <line x1="120" y1="155" x2="120" y2="30" stroke="#334155" stroke-width="1.3"/>
  <!-- y = x line -->
  <line x1="120" y1="155" x2="480" y2="35" stroke="#94a3b8" stroke-width="1.3" stroke-dasharray="4,3"/>
  <text x="485" y="39" font-size="9.5" fill="#64748b">y = x</text>
  <!-- Curve y = (x^2+6)/5 -->
  <path d="M 120 151 Q 220 135 300 112 T 480 42" fill="none" stroke="#2563eb" stroke-width="2.2"/>
  <text x="485" y="54" font-size="9.5" font-weight="600" fill="#2563eb">y = f(x)</text>
  <!-- Fixed points: L=2 at x=171, y=138 ; L=3 at x=429, y=52 -->
  <circle cx="171" cy="138" r="4" fill="#16a34a"/>
  <text x="165" y="128" text-anchor="end" font-size="9.5" font-weight="700" fill="#16a34a">L = 2 (stable)</text>
  <circle cx="429" cy="52" r="4" fill="#dc2626"/>
  <text x="422" y="45" text-anchor="end" font-size="9.5" font-weight="700" fill="#dc2626">L = 3 (unstable)</text>
  <!-- Cobweb starting from x1 = 2.5 -> px=300, y1=f(2.5)=2.45 -> py=100 -->
  <polyline fill="none" stroke="#ea580c" stroke-width="1.5" points="300,155 300,112 245,112 245,126 210,126 210,134 185,134"/>
  <circle cx="300" cy="155" r="3" fill="#ea580c"/>
  <text x="300" y="169" text-anchor="middle" font-size="9.5" font-weight="600" fill="#ea580c">x₁ = 2.5</text>
  <text x="171" y="169" text-anchor="middle" font-size="9.5" font-weight="600" fill="#16a34a">2</text>
  <text x="429" y="169" text-anchor="middle" font-size="9.5" font-weight="600" fill="#dc2626">3</text>
  <!-- Side note box -->
  <rect x="520" y="72" width="142" height="72" rx="6" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="591" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Check Slope f′(L)</text>
  <text x="591" y="106" text-anchor="middle" font-size="9" fill="#16a34a">f′(2) = 4/5 &lt; 1 ⇒ attracts</text>
  <text x="591" y="121" text-anchor="middle" font-size="9" fill="#dc2626">f′(3) = 6/5 &gt; 1 ⇒ repels</text>
  <text x="591" y="136" text-anchor="middle" font-size="9" fill="#475569">x₁ ∈ (2,3) ⇒ xₙ ↓ 2</text>
</svg>
</div>

${bento(
  span(6, F('Cauchy Sequence', '$\\forall\\varepsilon>0,\\; \\exists N:\\; |x_m - x_n| < \\varepsilon\\; (m,n \\ge N)$', 'in $\\mathbb{R}$, Cauchy $\\iff$ convergent')),
  span(6, F('Contractive Sequence', '$|x_{n+2}-x_{n+1}| \\le c\\,|x_{n+1}-x_n|,\; 0 < c < 1$', 'automatically Cauchy, hence convergent')),
)}
${trap('Checking only $|x_{n+1} - x_n| \\to 0$ is <strong>NOT</strong> enough to be Cauchy! Classic counterexample: $x_n = \\sum_{k=1}^n \\frac{1}{k}$ (harmonic partial sums) or $x_n = \\sqrt{n}$.')}

<h3 data-sec="Infinite Series & Convergence Tests">4. Infinite Series &amp; Convergence Tests</h3>
${C('Given $\\sum a_n$, the <strong>$n$-th term test (divergence test)</strong> says: if $\\sum a_n$ converges, then $a_n \\to 0$. The converse is false ($\\sum 1/n$ diverges even though $1/n \\to 0$).')}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="155" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Series Convergence Test Decision Flowchart</text>
  <rect x="16" y="54" width="106" height="44" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="69" y="73" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">aₙ → 0 ?</text>
  <text x="69" y="87" text-anchor="middle" font-size="8.5" fill="#7f1d1d">No ⇒ DIVERGES</text>
  <line x1="122" y1="76" x2="148" y2="76" stroke="#475569" stroke-width="1.3"/>
  <text x="135" y="70" text-anchor="middle" font-size="8" fill="#16a34a">Yes</text>

  <rect x="148" y="32" width="122" height="40" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="209" y="49" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Alternating?</text>
  <text x="209" y="62" text-anchor="middle" font-size="8.5" fill="#334155">Leibniz / Dirichlet</text>

  <rect x="148" y="82" width="122" height="42" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="209" y="100" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Positive (aₙ ≥ 0)</text>
  <text x="209" y="113" text-anchor="middle" font-size="8.5" fill="#334155">Pick test by form:</text>

  <line x1="270" y1="103" x2="296" y2="103" stroke="#475569" stroke-width="1.3"/>

  <rect x="296" y="28" width="175" height="36" rx="6" fill="#fff" stroke="#cbd5e1"/>
  <text x="383" y="44" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Rational / Algebraic in n</text>
  <text x="383" y="56" text-anchor="middle" font-size="8.5" fill="#475569">Limit Comparison with 1/nᵖ</text>

  <rect x="296" y="70" width="175" height="36" rx="6" fill="#fff" stroke="#cbd5e1"/>
  <text x="383" y="86" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Factorials / Powers of n</text>
  <text x="383" y="98" text-anchor="middle" font-size="8.5" fill="#475569">Ratio (aₙ₊₁/aₙ) or Root (aₙ¹/ⁿ)</text>

  <rect x="296" y="112" width="175" height="36" rx="6" fill="#fff" stroke="#cbd5e1"/>
  <text x="383" y="128" text-anchor="middle" font-size="9" font-weight="700" fill="#0f172a">Logs / Ratio = 1</text>
  <text x="383" y="140" text-anchor="middle" font-size="8.5" fill="#475569">Raabe / Integral / Condensation</text>

  <line x1="471" y1="88" x2="497" y2="88" stroke="#475569" stroke-width="1.3"/>
  <rect x="497" y="46" width="166" height="84" rx="6" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="580" y="65" text-anchor="middle" font-size="9.5" font-weight="700" fill="#854d0e">Benchmark Series</text>
  <text x="580" y="82" text-anchor="middle" font-size="8.8" fill="#334155">∑ 1/nᵖ:  conv ⟺ p &gt; 1</text>
  <text x="580" y="97" text-anchor="middle" font-size="8.8" fill="#334155">∑ rⁿ:  conv ⟺ |r| &lt; 1</text>
  <text x="580" y="112" text-anchor="middle" font-size="8.8" fill="#334155">∑ 1/(n(ln n)ᵖ): conv ⟺ p &gt; 1</text>
</svg>
</div>

${T(['Test', 'Condition (for $a_n > 0$)', 'Converges', 'Diverges / Inconclusive'], [
  ['<strong>Limit Comparison</strong>', '$\\lim \\frac{a_n}{b_n} = c \\in (0,\\infty)$', 'Same as $\\sum b_n$', 'If $c=0$ & $\\sum b_n$ conv $\\Rightarrow \\sum a_n$ conv'],
  ['<strong>D\'Alembert Ratio</strong>', '$L = \\lim \\frac{a_{n+1}}{a_n}$', '$L < 1$', '$L > 1$ div; $L = 1$ inconclusive'],
  ['<strong>Cauchy Root</strong>', '$L = \\lim a_n^{1/n}$ (or $\\limsup$)', '$L < 1$', '$L > 1$ div; $L = 1$ inconclusive'],
  ['<strong>Raabe\'s Test</strong>', '$L = \\lim n\\left(\\frac{a_n}{a_{n+1}} - 1\\right)$', '$L > 1$', '$L < 1$ div; $L = 1$ inconclusive'],
  ['<strong>Integral Test</strong>', '$f \\ge 0$, decreasing on $[1,\\infty)$', '$\\int_1^\\infty f(x)\\,dx < \\infty$', '$\\int_1^\\infty f(x)\\,dx = \\infty$'],
  ['<strong>Cauchy Condensation</strong>', '$a_n \\ge a_{n+1} \\ge 0$', 'iff $\\sum 2^n a_{2^n}$ conv', 'proves $\\sum \\frac{1}{n(\\ln n)^p}$'],
])}

${key('<strong>Root test is strictly stronger than Ratio test:</strong> $\\liminf \\frac{a_{n+1}}{a_n} \\le \\liminf a_n^{1/n} \\le \\limsup a_n^{1/n} \\le \\limsup \\frac{a_{n+1}}{a_n}$. Whenever Ratio works, Root also works (and Root can succeed when Ratio fails).')}

<h3 data-sec="Alternating Series, Absolute & Conditional Convergence">5. Alternating Series, Absolute &amp; Conditional Convergence</h3>
${bento(
  span(6, F('Leibniz (Alternating Series) Test', '$\\sum (-1)^{n-1} b_n$ conv if $b_n \\downarrow 0$', 'also error bound $|S - S_n| \\le b_{n+1}$')),
  span(6, F('Absolute Convergence', '$\\sum |a_n| < \\infty \\implies \\sum a_n$ converges', 'every rearrangement has the <em>same</em> sum')),
  span(6, F('Dirichlet\'s Test', 'bounded $\\sum a_n$ and $b_n \\downarrow 0 \\implies \\sum a_n b_n$ conv', 'e.g. $\\sum \\frac{\\sin n}{n}$')),
  span(6, F('Abel\'s Test', '$\\sum a_n$ conv and $b_n$ monotone bounded $\\implies \\sum a_n b_n$ conv', 'weaker than Dirichlet on $b_n$')),
)}

${VS('Positive & Negative Parts Decomposition  (JAM MA 2026 Q11)', [
  ['Define $b_n = \\max(a_n, 0) \\ge 0$ and $c_n = \\min(a_n, 0) \\le 0$.', 'Then $a_n = b_n + c_n$ and $|a_n| = b_n - c_n$.'],
  ['<strong>Absolute convergence</strong> ($\\sum |a_n| < \\infty$)', 'Both $\\sum b_n$ and $\\sum c_n$ converge.'],
  ['<strong>Conditional convergence</strong> ($\\sum a_n$ conv, $\\sum |a_n| = \\infty$)', '$\sum b_n = +\\infty$ AND $\\sum c_n = -\\infty$.'],
  ['<strong>Riemann Rearrangement Theorem</strong>', 'A conditionally convergent series can be rearranged to converge to <em>any</em> real number (or $\\pm\\infty$).'],
])}

${bento(
  span(6, F('Geometric Series', '$\\sum_{n=0}^{\\infty} r^n = \\dfrac{1}{1-r},\\; |r|<1$', 'also $\\sum_{n=1}^{\\infty} n r^{n-1} = \\dfrac{1}{(1-r)^2}$')),
  span(6, F('Telescoping Sum', '$\\sum_{k=1}^{n} \\dfrac{1}{x_k x_{k+1}} = \\dfrac{1}{d}\\left(\\dfrac{1}{x_1} - \\dfrac{1}{x_{n+1}}\\right)$', 'for AP with common difference $d$')),
)}

<h3 data-sec="Power Series, Radius of Convergence & Abel's Theorem">6. Power Series, Radius of Convergence &amp; Abel's Theorem</h3>
${DEF('Power Series about $x_0$', 'A series $\\sum_{n=0}^{\\infty} a_n (x - x_0)^n$ has a unique <strong>radius of convergence</strong> $R \\in [0, \\infty]$ such that it converges <strong>absolutely</strong> for $|x - x_0| < R$ and <strong>diverges</strong> for $|x - x_0| > R$.')}

${bento(
  span(6, F('Cauchy–Hadamard Formula', '$\\dfrac{1}{R} = \\limsup_{n\\to\\infty} |a_n|^{1/n}$', 'always valid; $1/0=\\infty,\\; 1/\\infty=0$')),
  span(6, F('Ratio Formula for R', '$R = \\lim_{n\\to\\infty} \\left|\\dfrac{a_n}{a_{n+1}}\\right|$', 'valid whenever the limit exists')),
  span(12, F('Term-by-Term Calculus', '$f(x) = \\sum a_n(x-x_0)^n \\implies f\'(x) = \\sum n a_n(x-x_0)^{n-1}$', 'same radius $R$ for both derivative and antiderivative (endpoints may change!)')),
)}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="120" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Interval of Convergence Schematic for  ∑ aₙ(x − x₀)ⁿ</text>
  <!-- Number line -->
  <line x1="40" y1="62" x2="640" y2="62" stroke="#94a3b8" stroke-width="2"/>
  <!-- Divergent left -->
  <line x1="40" y1="62" x2="185" y2="62" stroke="#dc2626" stroke-width="4"/>
  <text x="112" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">DIVERGES</text>
  <!-- Convergent middle -->
  <line x1="185" y1="62" x2="495" y2="62" stroke="#16a34a" stroke-width="5"/>
  <text x="340" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#16a34a">CONVERGES ABSOLUTELY</text>
  <!-- Divergent right -->
  <line x1="495" y1="62" x2="640" y2="62" stroke="#dc2626" stroke-width="4"/>
  <text x="568" y="48" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">DIVERGES</text>
  <!-- Endpoints -->
  <circle cx="185" cy="62" r="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
  <circle cx="495" cy="62" r="6" fill="#fef08a" stroke="#ca8a04" stroke-width="2"/>
  <circle cx="340" cy="62" r="4" fill="#0f172a"/>
  <text x="185" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">x₀ − R</text>
  <text x="185" y="98" text-anchor="middle" font-size="8.5" fill="#475569">Test separately!</text>
  <text x="340" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">x₀</text>
  <text x="495" y="84" text-anchor="middle" font-size="10" font-weight="700" fill="#854d0e">x₀ + R</text>
  <text x="495" y="98" text-anchor="middle" font-size="8.5" fill="#475569">Test separately!</text>
</svg>
</div>

${DEF('Abel\'s Theorem (Endpoint Continuity)', 'If $f(x) = \\sum_{n=0}^{\\infty} a_n x^n$ has radius $R = 1$ and $\\sum_{n=0}^{\\infty} a_n$ converges to $S$, then $\\lim_{x \\to 1^-} f(x) = S$ (and the series converges uniformly on $[0, 1]$). Classic use: $\\sum \\frac{(-1)^{n-1}}{n} = \\lim_{x\\to 1^-} \\ln(1+x) = \\ln 2$.')}

${trap('For $\\sum c_n (x - x_0)^{kn}$ (powers of $x^{kn}$), the Cauchy–Hadamard formula gives $R = \\left(\\limsup |c_n|^{1/n}\\right)^{-1/k}$, NOT $(\\limsup |c_n|^{1/n})^{-1}$! Also, multiplying coefficients by $n^p$ or $(\\ln n)^p$ does <strong>not</strong> change $R$.')}

<h3 data-sec="Euler–Mascheroni Constant & Integral Bounds">7. Euler–Mascheroni Constant &amp; Integral Bounds</h3>
${C('For $x_n = 1 + \\frac{1}{2} + \\cdots + \\frac{1}{n} - \\ln n$, comparing the area of rectangles under $y = 1/t$ with $\\int_1^n \\frac{dt}{t} = \\ln n$ shows that $(x_n)$ is <strong>strictly decreasing</strong> and bounded below by $0$ (in fact $x_n \\in (\\gamma, 1]$), so it converges to the Euler–Mascheroni constant $\\gamma \\approx 0.5772$.')}

<div style="margin:10px 0;">
<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <rect x="0" y="0" width="680" height="150" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Visual Proof:  xₙ = (1 + 1/2 + ⋯ + 1/n) − ln n  decreases to γ ≈ 0.5772</text>
  <!-- Axes -->
  <line x1="70" y1="125" x2="620" y2="125" stroke="#334155" stroke-width="1.3"/>
  <line x1="70" y1="125" x2="70" y2="30" stroke="#334155" stroke-width="1.3"/>
  <!-- Shaded upper rectangles (width 90 each) -->
  <rect x="70" y="38" width="90" height="87" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>
  <rect x="160" y="81.5" width="90" height="43.5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>
  <rect x="250" y="96" width="90" height="29" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>
  <rect x="340" y="103" width="90" height="22" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>
  <rect x="430" y="107.6" width="90" height="17.4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.1"/>
  <!-- Curve y = 1/t -->
  <path d="M 70 38 Q 115 65 160 81.5 Q 205 90 250 96 Q 295 100 340 103 Q 385 105.5 430 107.6 Q 475 109.5 520 110.5" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <text x="530" y="114" font-size="9.5" font-weight="700" fill="#dc2626">y = 1/t</text>
  <!-- Labels -->
  <text x="70" y="139" text-anchor="middle" font-size="9" fill="#334155">1</text>
  <text x="160" y="139" text-anchor="middle" font-size="9" fill="#334155">2</text>
  <text x="250" y="139" text-anchor="middle" font-size="9" fill="#334155">3</text>
  <text x="340" y="139" text-anchor="middle" font-size="9" fill="#334155">4</text>
  <text x="430" y="139" text-anchor="middle" font-size="9" fill="#334155">5</text>
  <text x="520" y="139" text-anchor="middle" font-size="9" fill="#334155">6</text>
  <text x="115" y="65" text-anchor="middle" font-size="9" font-weight="600" fill="#1e3a8a">1</text>
  <text x="205" y="108" text-anchor="middle" font-size="9" font-weight="600" fill="#1e3a8a">1/2</text>
  <text x="295" y="114" text-anchor="middle" font-size="9" font-weight="600" fill="#1e3a8a">1/3</text>
  <text x="385" y="117" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e3a8a">1/4</text>
  <text x="475" y="119" text-anchor="middle" font-size="8.5" font-weight="600" fill="#1e3a8a">1/5</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Radius of Convergence with Factorial Ratio [JAM MA 2026 Q41 · NAT]',
  'Find the radius of convergence of $\\sum_{n=1}^{\\infty} \\frac{(n!)^2}{(2n)!} (\\ln n)^{-1} x^n$.',
  'Let $a_n = \\frac{(n!)^2}{(2n)!} (\\ln n)^{-1}$. Using the ratio formula:<br>$$\\left|\\frac{a_{n+1}}{a_n}\\right| = \\frac{(n+1)^2}{(2n+1)(2n+2)} \\cdot \\frac{\\ln n}{\\ln(n+1)} \\xrightarrow{n\\to\\infty} \\frac{1}{4} \\cdot 1 = \\frac{1}{4}.$$<br>Hence $R = \\frac{1}{1/4} = \\mathbf{4.0}$.'
)}

${ex('2. Positive & Negative Parts of a Series [JAM MA 2026 Q11 · MCQ]',
  'For a real sequence $(a_n)$, define $b_n = \\max(a_n, 0)$ and $c_n = \\min(a_n, 0)$. Which statement holds?',
  'Since $a_n = b_n + c_n$ and $|a_n| = b_n - c_n$, the series $\\sum a_n$ converges <strong>absolutely</strong> if and only if both $\\sum b_n$ and $\\sum c_n$ converge. If $\\sum a_n$ converges conditionally, both $\\sum b_n = +\\infty$ and $\\sum c_n = -\\infty$.'
)}

${ex('3. Exact Sum of an AGP Series [JAM MA 2025 Q54 · NAT]',
  'Evaluate $S = \\sum_{n=1}^{\\infty} n\\left(\\frac{3}{4}\\right)^{2(n-1)}$.',
  'Put $r = \\left(\\frac{3}{4}\\right)^2 = \\frac{9}{16} < 1$. Then $S = \\sum_{n=1}^{\\infty} n r^{n-1} = \\frac{1}{(1-r)^2} = \\frac{1}{(1 - 9/16)^2} = \\frac{1}{(7/16)^2} = \\frac{256}{49} \\approx \\mathbf{5.22}$.'
)}

${ex('4. Squeeze Theorem for Partial Sums [JAM MA 2025 Q36 · MSQ]',
  'Let $x_n = \\sum_{k=1}^{n} \\frac{k}{n^2 + k}$ for $n \\in \\mathbb{N}$. Find $\\lim_{n\\to\\infty} x_n$.',
  'For $1 \\le k \\le n$, we have $\\frac{k}{n^2+n} \\le \\frac{k}{n^2+k} \\le \\frac{k}{n^2+1}$. Summing over $k=1,\\dots,n$ using $\\sum_{k=1}^n k = \\frac{n(n+1)}{2}$:<br>$$\\frac{n(n+1)}{2(n^2+n)} \\le x_n \\le \\frac{n(n+1)}{2(n^2+1)}.$$<br>Both bounds converge to $\\mathbf{\\frac{1}{2}}$, so by the Squeeze Theorem $x_n \\to \\mathbf{\\frac{1}{2}}$.'
)}

${ex('5. Telescoping Arithmetic Progression [JAM MA 2025 Q26 · MCQ]',
  'Let $x_1 > 0$ and $x_{n+1} = x_n + 4$. If $\\lim_{n\\to\\infty} \\sum_{k=2}^{n+1} \\frac{1}{x_k x_{k+1}} = \\frac{1}{24}$, find $x_1$.',
  'Using partial fractions $\\frac{1}{x_k x_{k+1}} = \\frac{1}{4}\\left(\\frac{1}{x_k} - \\frac{1}{x_{k+1}}\\right)$, the telescoping sum gives:<br>$$\\sum_{k=2}^{n+1} \\frac{1}{x_k x_{k+1}} = \\frac{1}{4}\\left(\\frac{1}{x_2} - \\frac{1}{x_{n+2}}\\right) \\xrightarrow{n\\to\\infty} \\frac{1}{4x_2}.$$<br>Setting $\\frac{1}{4x_2} = \\frac{1}{24} \\implies x_2 = 6 \\implies x_1 = x_2 - 4 = \\mathbf{2}$.'
)}

${ex('6. Monotone Recurrence Limit [JAM MA 2025 Q19 · MCQ]',
  'Let $x_1 = \\frac{5}{2}$ and $x_{n+1} = \\frac{1}{5}(x_n^2 + 6)$ for $n \\in \\mathbb{N}$. Describe $(x_n)$.',
  'Fixed points: $L^2 - 5L + 6 = 0 \\implies L = 2$ or $3$. Notice $x_{n+1} - x_n = \\frac{(x_n-2)(x_n-3)}{5}$. Since $x_1 = 2.5 \\in (2, 3)$, induction shows $2 < x_n < 3$ and $x_{n+1} - x_n < 0$. Thus $(x_n)$ is <strong>strictly decreasing</strong> and bounded below by $2$, so it converges to $\\mathbf{2}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before walking into the JAM MA hall', [
  'Check $a_n \\to 0$ first on every series question; if not, it diverges immediately.',
  'Always factor out the dominant term inside $(a^n + b^n)^{1/n} \\to \\max(|a|,|b|)$.',
  'For power series $\\sum c_n (x - x_0)^{kn}$, remember the $1/k$-th power in $R$.',
  'Test both endpoints $x_0 - R$ and $x_0 + R$ separately using $p$-series or Leibniz test.',
  'Distinguish absolute vs conditional convergence: only absolute convergence guarantees rearrangement invariance.',
  'On recurrences, solve $L = f(L)$, check the sign of $x_{n+1} - x_n$, and pick the fixed point inside your induction bound.',
])}

{{CTA}}`
