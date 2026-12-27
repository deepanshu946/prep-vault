import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM MA Basic Algebra & Combinatorics revision: sets, equivalence relations, posets, cardinality, binomial identities, stars-and-bars, modular arithmetic, CRT, complex roots of unity, Vieta, and Descartes’ rule.',
  refs: ['IIT JAM MA Official Syllabus (Linear Algebra & Algebra)', 'Burton — Elementary Number Theory', 'IIT JAM MA PYQs (2016–2026)'],
  scope: 'Sets, relations, cardinality, equivalence relations, posets, permutations & combinations, binomial identities, number theory (FLT, Euler, CRT), complex numbers, polynomials (Vieta, Descartes’ rule)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '3 tagged (2026)'],
  ['Types', '2 NAT · 1 MSQ'],
  ['Focus', 'Combinatorics & Identities'],
  ['Traps', 'Off-by-one · Non-distinct · Mod bounds'],
])}

${MAP('Big-Picture Concept Map: Basic Algebra for JAM MA', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
  <defs>
    <marker id="jba-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="45" width="145" height="60" rx="8" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="82" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e1b4b">Sets &amp; Relations</text>
  <text x="82" y="88" text-anchor="middle" font-size="9.5" fill="#4338ca">Equivalence · Posets</text>

  <line x1="155" y1="75" x2="180" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#jba-arr)"/>

  <rect x="182" y="45" width="150" height="60" rx="8" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="257" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#064e3b">Combinatorics</text>
  <text x="257" y="88" text-anchor="middle" font-size="9.5" fill="#047857">Hockey-Stick · Stars &amp; Bars</text>

  <line x1="332" y1="75" x2="357" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#jba-arr)"/>

  <rect x="359" y="45" width="145" height="60" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
  <text x="431" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#78350f">Number Theory</text>
  <text x="431" y="88" text-anchor="middle" font-size="9.5" fill="#b45309">FLT · Euler φ · CRT</text>

  <line x1="504" y1="75" x2="529" y2="75" stroke="#475569" stroke-width="1.5" marker-end="url(#jba-arr)"/>

  <rect x="531" y="45" width="139" height="60" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="600" y="70" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7f1d1d">ℂ &amp; Polynomials</text>
  <text x="600" y="88" text-anchor="middle" font-size="9.5" fill="#b91c1c">Roots · Vieta · Descartes</text>

  <text x="340" y="24" text-anchor="middle" font-size="10.5" font-weight="600" fill="#334155">Foundations feeding Group Theory, Linear Algebra, and Real Analysis</text>
  <text x="340" y="132" text-anchor="middle" font-size="9.5" fill="#64748b">In JAM MA 2026, Combinatorics alone carried 3 direct questions (2 NAT + 1 MSQ).</text>
</svg>`, 'Basic Algebra connects discrete counting, modular arithmetic, and polynomial root theory.')}

<h3 data-sec="Sets, Relations & Cardinality">1. Sets, Relations &amp; Cardinality</h3>
${C('A <b>relation</b> $R$ from set $A$ to set $B$ is any subset of $A \\times B$. For finite sets $|A|=m$, $|B|=n$, there are $2^{mn}$ distinct relations and $n^m$ functions from $A$ to $B$.')}
${bento(
  span(6, F('Power Set Size', '$|\\mathcal{P}(A)| = 2^{|A|}$', 'always strictly larger than |A| (Cantor)')),
  span(6, F('Count of Bijections', '$|A|=|B|=n \\implies n!$', 'injections: $P(n,m)$ if $m\\le n$')),
  span(6, F('Onto Functions (Surjections)', '$\\sum_{k=0}^{n} (-1)^k \\binom{n}{k} (n-k)^m$', 'from $m$-set onto $n$-set')),
  span(6, F('Symmetric Difference', '$A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$', 'associative & commutative; identity $\\varnothing$')),
)}
${T(
  ['Cardinality Class', 'Definition', 'Standard Examples', 'Key Closure Property'],
  [
    ['Finite', '$|A| = n \\in \\mathbb{N}_0$', '$\\varnothing$, $\\{1,\\dots,n\\}$, $\\mathbb{Z}_n$', 'Subsets & finite unions are finite'],
    ['Countably Infinite ($\\aleph_0$)', 'Bijection with $\\mathbb{N}$', '$\\mathbb{Z}$, $\\mathbb{Q}$, algebraic numbers $\\overline{\\mathbb{Q}}$', 'Countable union of countable sets is countable'],
    ['Uncountable ($\\mathfrak{c} = 2^{\\aleph_0}$)', 'Strictly larger than $\\aleph_0$', '$\\mathbb{R}$, $(0,1)$, $\\mathbb{R}\\setminus\\mathbb{Q}$, $\\mathcal{P}(\\mathbb{N})$', '$|\\mathbb{R}^n| = |\\mathbb{R}| = \\mathfrak{c}$ for all $n \\ge 1$'],
  ]
)}
${key('By the <b>Cantor–Schröder–Bernstein Theorem</b>, if there exist injections $f: A \\hookrightarrow B$ and $g: B \\hookrightarrow A$, then $|A| = |B|$ (a bijection exists).')}
${trap('A <b>countable product</b> of countably infinite sets is <b>uncountable</b>: $|\\mathbb{N}^{\\mathbb{N}}| = |\\{0,1\\}^{\\mathbb{N}}| = 2^{\\aleph_0} = \\mathfrak{c}$. Only <i>finite</i> products of countable sets are countable.')}

<h3 data-sec="Equivalence Relations & Posets">2. Equivalence Relations, Partitions &amp; Posets</h3>
${DEF('Relation Properties on a Set $A$', 'A relation $R \\subseteq A \\times A$ is: <b>reflexive</b> if $(a,a)\\in R$; <b>symmetric</b> if $(a,b)\\in R \\Rightarrow (b,a)\\in R$; <b>antisymmetric</b> if $(a,b),(b,a)\\in R \\Rightarrow a=b$; <b>transitive</b> if $(a,b),(b,c)\\in R \\Rightarrow (a,c)\\in R$.')}
${VS(
  ['Equivalence Relation', 'Reflexive + Symmetric + Transitive. Partitions $A$ into disjoint equivalence classes $[a]$. Number of equivalence relations on an $n$-element set is the <b>Bell number</b> $B_n$ ($B_1=1, B_2=2, B_3=5, B_4=15, B_5=52$).'],
  ['Partial Order (Poset)', 'Reflexive + Antisymmetric + Transitive. Drawn as a <b>Hasse diagram</b> (edges go upward; self-loops and transitive edges omitted). A <b>total order</b> compares every pair; a <b>lattice</b> has unique $\\sup$ (join $\\vee$) and $\\inf$ (meet $\\wedge$) for every pair.']
)}
${MAP('Hasse Diagram of Divisibility Poset (D₁₂, |)', `<svg viewBox="0 0 680 175" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
  <!-- Left: Hasse Diagram of D_12 -->
  <text x="190" y="20" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Poset (D₁₂, |) — Divisibility Lattice</text>
  <!-- Edges -->
  <line x1="190" y1="145" x2="135" y2="105" stroke="#475569" stroke-width="1.5"/>
  <line x1="190" y1="145" x2="245" y2="105" stroke="#475569" stroke-width="1.5"/>
  <line x1="135" y1="105" x2="95" y2="65" stroke="#475569" stroke-width="1.5"/>
  <line x1="135" y1="105" x2="190" y2="65" stroke="#475569" stroke-width="1.5"/>
  <line x1="245" y1="105" x2="190" y2="65" stroke="#475569" stroke-width="1.5"/>
  <line x1="95" y1="65" x2="190" y2="38" stroke="#475569" stroke-width="1.5"/>
  <line x1="190" y1="65" x2="190" y2="38" stroke="#475569" stroke-width="1.5"/>
  <!-- Nodes -->
  <circle cx="190" cy="38" r="12" fill="#4f46e5"/>
  <text x="190" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">12</text>
  <circle cx="95" cy="65" r="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="95" y="69" text-anchor="middle" font-size="10" font-weight="700" fill="#1e1b4b">4</text>
  <circle cx="190" cy="65" r="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="190" y="69" text-anchor="middle" font-size="10" font-weight="700" fill="#1e1b4b">6</text>
  <circle cx="135" cy="105" r="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="135" y="109" text-anchor="middle" font-size="10" font-weight="700" fill="#1e1b4b">2</text>
  <circle cx="245" cy="105" r="12" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="245" y="109" text-anchor="middle" font-size="10" font-weight="700" fill="#1e1b4b">3</text>
  <circle cx="190" cy="145" r="12" fill="#059669"/>
  <text x="190" y="149" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">1</text>

  <!-- Right: Lattice Operations & Count -->
  <rect x="355" y="32" width="305" height="125" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="507" y="54" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Properties of (D₁₂, |)</text>
  <text x="372" y="76" font-size="10" fill="#334155">• Meet (inf): a ∧ b = gcd(a, b)   e.g. 4 ∧ 6 = 2</text>
  <text x="372" y="96" font-size="10" fill="#334155">• Join (sup): a ∨ b = lcm(a, b)   e.g. 4 ∨ 6 = 12</text>
  <text x="372" y="116" font-size="10" fill="#334155">• Least element: 1   |   Greatest element: 12</text>
  <text x="372" y="136" font-size="10" fill="#334155">• Not a total order (2 &amp; 3 incomparable)</text>
  <text x="372" y="150" font-size="9.5" fill="#64748b">• Is a lattice (every pair has unique gcd &amp; lcm)</text>
</svg>`, 'For any positive integer n, the divisibility poset (Dₙ, |) is a distributive lattice with gcd as meet and lcm as join.')}
${bento(
  span(6, F('Reflexive Relations on $n$-set', '$2^{n(n-1)}$', 'diagonal fixed to 1')),
  span(6, F('Symmetric Relations on $n$-set', '$2^{n(n+1)/2}$', 'upper triangle + diagonal free')),
  span(6, F('Antisymmetric Relations on $n$-set', '$2^n \\cdot 3^{n(n-1)/2}$', 'off-diag: (0,0), (1,0), (0,1)')),
  span(6, F('Reflexive &amp; Symmetric', '$2^{n(n-1)/2}$', 'strict upper triangle free')),
)}

<h3 data-sec="Combinatorics & Binomial Identities">3. Combinatorics &amp; Binomial Identities</h3>
${C('Counting is the single most directly tested Basic Algebra area in JAM MA 2026. Master the core binomial identities and distribution models below.')}
${bento(
  span(6, F('Binomial Coefficient', '$\\binom{n}{r} = \\frac{n!}{r!(n-r)!}$', 'choosing $r$ from $n$ distinct')),
  span(6, F('Pascal’s Identity', '$\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}$', 'core recurrence for all sums')),
  span(12, F('Hockey-Stick Identity (JAM 2026 q60)', '$\\sum_{k=0}^{m} \\binom{r+k}{k} = \\sum_{k=0}^{m} \\binom{r+k}{r} = \\binom{r+m+1}{m}$', 'diagonal sum stops one row down and one column right')),
  span(6, F('Vandermonde’s Identity', '$\\sum_{k=0}^{r} \\binom{m}{k}\\binom{n}{r-k} = \\binom{m+n}{r}$', 'coeff. of $x^r$ in $(1+x)^m(1+x)^n$')),
  span(6, F('Derangements $D_n$', '$D_n = n!\\sum_{k=0}^{n} \\frac{(-1)^k}{k!}$', '$D_1=0, D_2=1, D_3=2, D_4=9, D_5=44$')),
)}
${MAP('Pascal’s Triangle & the Hockey-Stick Identity', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
  <text x="190" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Diagonal Sum: C(2,0)+C(3,1)+C(4,2)+C(5,3) = C(6,3)</text>
  <!-- Highlighted diagonal boxes -->
  <rect x="200" y="34" width="32" height="22" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <rect x="218" y="58" width="32" height="22" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <rect x="236" y="82" width="32" height="22" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <rect x="254" y="106" width="32" height="22" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.2"/>
  <!-- Hockey stick foot (sum) -->
  <rect x="236" y="130" width="32" height="22" rx="4" fill="#dcfce7" stroke="#059669" stroke-width="1.5"/>
  <!-- Rows -->
  <text x="190" y="49" text-anchor="middle" font-size="10.5" fill="#475569">1      2      <tspan font-weight="700" fill="#1d4ed8">1</tspan></text>
  <text x="190" y="73" text-anchor="middle" font-size="10.5" fill="#475569">1      3      <tspan font-weight="700" fill="#1d4ed8">3</tspan>      1</text>
  <text x="190" y="97" text-anchor="middle" font-size="10.5" fill="#475569">1      4      6      <tspan font-weight="700" fill="#1d4ed8">4</tspan>      1</text>
  <text x="190" y="121" text-anchor="middle" font-size="10.5" fill="#475569">1      5     10     10      <tspan font-weight="700" fill="#1d4ed8">5</tspan>      1</text>
  <text x="190" y="145" text-anchor="middle" font-size="10.5" fill="#475569">1      6     15     <tspan font-weight="700" fill="#047857">20</tspan>     15      6      1</text>
  <!-- Right summary -->
  <rect x="370" y="34" width="290" height="114" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="515" y="56" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Check on Example</text>
  <text x="388" y="78" font-size="10" fill="#334155">1 + 3 + 6 + 10 = 20  (wait: column index!)</text>
  <text x="388" y="96" font-size="10" fill="#1d4ed8">C(2,0) + C(3,1) + C(4,2) + C(5,3)</text>
  <text x="388" y="114" font-size="10" fill="#334155">= 1 + 3 + 6 + 10 = 20 = C(6,3)</text>
  <text x="388" y="134" font-size="9.5" fill="#64748b">Same rule gives JAM 2026 q60: C(12,6) = 924</text>
</svg>`, 'Start with C(r,0) = 1 = C(r+1,0) and apply Pascal’s identity repeatedly to telescope the entire diagonal sum.')}

<h3 data-sec="Stars & Bars (Identical Objects)">4. Stars &amp; Bars &amp; Multinomial Distribution</h3>
${C('To count integer solutions to $x_1 + x_2 + \\cdots + x_k = n$, use the <b>Stars &amp; Bars</b> bijection: arrange $n$ identical stars and $(k-1)$ identical bars.')}
${bento(
  span(6, F('Non-negative ($x_i \\ge 0$)', '$\\binom{n + k - 1}{k - 1}$', '$n$ identical objects, $k$ distinct bins')),
  span(6, F('Positive ($x_i \\ge 1$)', '$\\binom{n - 1}{k - 1}$', 'give 1 to each bin first ($n\\ge k$)')),
)}
${MAP('Stars & Bars Schematic: JAM 2026 q58 (x₁+x₂+x₃+x₄ = 12, xᵢ ≥ 1)', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
  <rect x="20" y="16" width="640" height="88" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">After assigning 1 banana of each type: distribute 12 − 4 = 8 stars using 4 − 1 = 3 bars</text>
  <!-- 8 stars with 3 bars showing e.g. y = (2, 3, 1, 2) -->
  <text x="115" y="72" font-size="22" fill="#d97706">★ ★</text>
  <line x1="190" y1="50" x2="190" y2="82" stroke="#1e293b" stroke-width="3"/>
  <text x="215" y="72" font-size="22" fill="#d97706">★ ★ ★</text>
  <line x1="330" y1="50" x2="330" y2="82" stroke="#1e293b" stroke-width="3"/>
  <text x="360" y="72" font-size="22" fill="#d97706">★</text>
  <line x1="415" y1="50" x2="415" y2="82" stroke="#1e293b" stroke-width="3"/>
  <text x="445" y="72" font-size="22" fill="#d97706">★ ★</text>
  <text x="340" y="96" text-anchor="middle" font-size="10" fill="#475569">Total positions = 8 + 3 = 11   |   Choose 3 bar positions: C(11, 3) = (11×10×9)/6 = 165</text>
</svg>`, 'For x₁+...+x₄ = 12 with xᵢ ≥ 1, substitute yᵢ = xᵢ − 1 ≥ 0 to get y₁+...+y₄ = 8.')}
${trap('Always check <b>distinct vs identical</b> objects and bins! <i>Distinct</i> objects into <i>distinct</i> bins is $k^n$ (not Stars &amp; Bars). Stars &amp; Bars applies only to <b>identical objects into distinct bins</b>.')}

<h3 data-sec="Number Theory & Modular Arithmetic">5. Number Theory: Modular Arithmetic, FLT, Euler &amp; CRT</h3>
${bento(
  span(6, F('Fermat’s Little Theorem (FLT)', '$a^{p-1} \\equiv 1 \\pmod{p}$', 'prime $p$, $\\gcd(a,p)=1$')),
  span(6, F('Euler’s Totient Theorem', '$a^{\\phi(n)} \\equiv 1 \\pmod{n}$', '$\\gcd(a,n)=1$')),
  span(6, F('Euler’s $\\phi(n)$ Formula', '$\\phi(n) = n\\prod_{p\\mid n}\\left(1 - \\frac{1}{p}\\right)$', 'multiplicative: $\\phi(mn)=\\phi(m)\\phi(n)$ if $(m,n)=1$')),
  span(6, F('Wilson’s Theorem', '$(p-1)! \\equiv -1 \\pmod{p}$', 'iff $p$ is prime')),
)}
${MAP('Modular Power Cycle in ℤ₇: 3ᵏ (mod 7) — Fermat’s Little Theorem', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
  <!-- Circle of Z_7 -->
  <circle cx="155" cy="80" r="56" fill="none" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="155" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Cycle of 3ᵏ mod 7 (order 6)</text>
  <!-- Nodes positioned around circle -->
  <circle cx="155" cy="24" r="12" fill="#059669"/><text x="155" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#fff">1</text>
  <circle cx="204" cy="52" r="12" fill="#e0e7ff" stroke="#4f46e5"/><text x="204" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#1e1b4b">3</text>
  <circle cx="204" cy="108" r="12" fill="#e0e7ff" stroke="#4f46e5"/><text x="204" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#1e1b4b">2</text>
  <circle cx="155" cy="136" r="12" fill="#e0e7ff" stroke="#4f46e5"/><text x="155" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#1e1b4b">6</text>
  <circle cx="106" cy="108" r="12" fill="#e0e7ff" stroke="#4f46e5"/><text x="106" y="112" text-anchor="middle" font-size="10" font-weight="700" fill="#1e1b4b">4</text>
  <circle cx="106" cy="52" r="12" fill="#e0e7ff" stroke="#4f46e5"/><text x="106" y="56" text-anchor="middle" font-size="10" font-weight="700" fill="#1e1b4b">5</text>
  <!-- Right summary -->
  <rect x="275" y="30" width="380" height="106" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="465" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Powers of 3 mod 7</text>
  <text x="295" y="74" font-size="10" fill="#334155">3⁰ ≡ 1   →   3¹ ≡ 3   →   3² ≡ 2   →   3³ ≡ 6</text>
  <text x="295" y="94" font-size="10" fill="#334155">3⁴ ≡ 4   →   3⁵ ≡ 5   →   3⁶ ≡ 1 (mod 7)</text>
  <text x="295" y="116" font-size="9.5" fill="#047857">Because 3 is a primitive root mod 7, the period is φ(7) = 6.</text>
</svg>`, 'For any a coprime to p, the multiplicative order of a mod p divides p − 1.')}
${key('<b>Chinese Remainder Theorem (CRT):</b> If $m_1, m_2, \\dots, m_k$ are pairwise coprime, the system $x \\equiv a_i \\pmod{m_i}$ has a <b>unique solution modulo</b> $M = m_1 m_2 \\cdots m_k$, given by $x \\equiv \\sum a_i M_i y_i \\pmod{M}$, where $M_i = M/m_i$ and $M_i y_i \\equiv 1 \\pmod{m_i}$.')}

<h3 data-sec="Complex Numbers & Polynomials">6. Complex Numbers, Roots of Unity, Vieta &amp; Descartes’ Rule</h3>
${bento(
  span(6, F('De Moivre’s Theorem', '$(r e^{i\\theta})^n = r^n(\\cos n\\theta + i\\sin n\\theta)$', 'for $n\\in\\mathbb{Z}$')),
  span(6, F('$n$-th Roots of Unity', '$\\omega_k = e^{2\\pi i k / n},\\ k=0,\\dots,n-1$', 'sum $=0$ for $n\\ge 2$; product $=(-1)^{n-1}$')),
  span(6, F('Vieta’s Formulas', '$e_k = (-1)^k \\frac{a_{n-k}}{a_n}$', 'sum of roots $= -a_{n-1}/a_n$; product $=(-1)^n a_0/a_n$')),
  span(6, F('Primitive $n$-th Roots', '$\\phi(n)$ primitive roots', '$k$ with $\\gcd(k,n)=1$')),
)}
${MAP('6th Roots of Unity on the Unit Circle (|z| = 1)', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, sans-serif">
  <!-- Axes -->
  <line x1="80" y1="80" x2="230" y2="80" stroke="#94a3b8" stroke-width="1"/>
  <line x1="155" y1="12" x2="155" y2="148" stroke="#94a3b8" stroke-width="1"/>
  <circle cx="155" cy="80" r="52" fill="none" stroke="#475569" stroke-width="1.3"/>
  <!-- Hexagon -->
  <polygon points="207,80 181,35 129,35 103,80 129,125 181,125" fill="#eef2ff" fill-opacity="0.45" stroke="#4f46e5" stroke-width="1.2"/>
  <!-- Roots -->
  <circle cx="207" cy="80" r="5.5" fill="#475569"/><text x="220" y="75" font-size="9.5" fill="#334155">1</text>
  <circle cx="181" cy="35" r="6" fill="#dc2626"/><text x="190" y="30" font-size="9.5" font-weight="700" fill="#b91c1c">ω₁ (prim)</text>
  <circle cx="129" cy="35" r="5.5" fill="#475569"/><text x="112" y="30" font-size="9.5" fill="#334155">ω₂</text>
  <circle cx="103" cy="80" r="5.5" fill="#475569"/><text x="86" y="75" font-size="9.5" fill="#334155">−1</text>
  <circle cx="129" cy="125" r="5.5" fill="#475569"/><text x="112" y="138" font-size="9.5" fill="#334155">ω₄</text>
  <circle cx="181" cy="125" r="6" fill="#dc2626"/><text x="190" y="138" font-size="9.5" font-weight="700" fill="#b91c1c">ω₅ (prim)</text>
  <!-- Legend -->
  <rect x="285" y="30" width="370" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="470" y="52" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Descartes’ Rule of Signs &amp; Cyclotomic Info</text>
  <text x="303" y="74" font-size="10" fill="#334155">• # positive real roots ≤ V(p(x)), differing by an even integer.</text>
  <text x="303" y="94" font-size="10" fill="#334155">• # negative real roots ≤ V(p(−x)), differing by an even integer.</text>
  <text x="303" y="114" font-size="9.5" fill="#b91c1c">• Primitive 6th roots: φ(6) = 2 (ω₁, ω₅); Φ₆(x) = x² − x + 1.</text>
</svg>`, 'For any n, the nth roots of unity form a regular n-gon on the unit circle; φ(n) of them are primitive.')}
${key('<b>Eisenstein’s Irreducibility Criterion:</b> For $f(x) = a_n x^n + \\cdots + a_0 \\in \\mathbb{Z}[x]$, if a prime $p$ satisfies $p \\nmid a_n$, $p \\mid a_i$ for all $i < n$, and $p^2 \\nmid a_0$, then $f(x)$ is irreducible over $\\mathbb{Q}$.')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Hockey-Stick Identity — JAM MA 2026 q60 [NAT]',
  'Evaluate $\\binom{5}{0} + \\binom{6}{1} + \\binom{7}{2} + \\binom{8}{3} + \\binom{9}{4} + \\binom{10}{5} + \\binom{11}{6}$.',
  'Rewrite $\\binom{5}{0} = 1 = \\binom{6}{0}$. Apply Pascal’s identity repeatedly:<br>$\\binom{6}{0}+\\binom{6}{1}=\\binom{7}{1}$; $\\binom{7}{1}+\\binom{7}{2}=\\binom{8}{2}$; $\\dots$; $\\binom{11}{5}+\\binom{11}{6}=\\binom{12}{6}$.<br>$\\binom{12}{6} = \\frac{12\\cdot 11\\cdot 10\\cdot 9\\cdot 8\\cdot 7}{720} = \\mathbf{924}$.'
)}
${ex('2. Stars &amp; Bars with Lower Bounds — JAM MA 2026 q58 [NAT]',
  'A fruit shop has 4 different types of bananas. Find the number of ways to buy 12 bananas with at least one from each type.',
  'Let $x_1+x_2+x_3+x_4 = 12$ with $x_i \\ge 1$. Set $y_i = x_i - 1 \\ge 0$.<br>Then $y_1+y_2+y_3+y_4 = 8$. By Stars &amp; Bars:<br>$\\binom{8 + 4 - 1}{4 - 1} = \\binom{11}{3} = \\frac{11\\cdot 10\\cdot 9}{6} = \\mathbf{165}$.'
)}
${ex('3. Binomial Coefficient Identities — JAM MA 2026 q38 [MSQ]',
  'Which of the following standard identities for $\\binom{n}{r}$ is/are ALWAYS true for integers $0 \\le r \\le n$?',
  'Check each standard identity:<br>• $\\binom{n}{r} = \\binom{n}{n-r}$ — <b>TRUE</b> (symmetry).<br>• $\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}$ — <b>TRUE</b> (Pascal’s identity, for $1 \\le r \\le n$).<br>• $\\sum_{r=0}^{n} \\binom{n}{r} = 2^n$ and $\\sum_{r=0}^{n} \\binom{n}{r}^2 = \\binom{2n}{n}$ — <b>TRUE</b>.<br>Always verify boundary cases like $r=0$ or $n=1$ in MSQ options.'
)}
${ex('4. Chinese Remainder Theorem [NAT Archetype]',
  'Find the smallest positive integer $x$ satisfying $x \\equiv 2 \\pmod{3}$, $x \\equiv 3 \\pmod{5}$, $x \\equiv 2 \\pmod{7}$.',
  '$M = 3\\cdot 5\\cdot 7 = 105$. $M_1=35, M_2=21, M_3=15$.<br>Inverses: $35y_1\\equiv 1\\ (3)\\Rightarrow y_1=2$; $21y_2\\equiv 1\\ (5)\\Rightarrow y_2=1$; $15y_3\\equiv 1\\ (7)\\Rightarrow y_3=1$.<br>$x \\equiv 2(35)(2) + 3(21)(1) + 2(15)(1) = 140 + 63 + 30 = 233 \\equiv \\mathbf{23} \\pmod{105}$.'
)}
${ex('5. Euler’s Totient Theorem [NAT Archetype]',
  'Find the last two digits of $3^{42}$.',
  'We need $3^{42} \\pmod{100}$. Since $\\gcd(3,100)=1$, $\\phi(100) = 100(1-\\frac{1}{2})(1-\\frac{1}{5}) = 40$.<br>By Euler’s Theorem, $3^{40} \\equiv 1 \\pmod{100}$.<br>Thus $3^{42} = 3^{40}\\cdot 3^2 \\equiv 1 \\cdot 9 = \\mathbf{09} \\pmod{100}$.'
)}
${ex('6. Descartes’ Rule of Signs [MCQ Archetype]',
  'For $p(x) = x^5 + 3x^3 - 2x^2 + x - 7$, determine the possible number of positive and negative real roots.',
  'Sign sequence of $p(x)$: $(+, +, -, +, -) \\Rightarrow 3$ sign changes $\\Rightarrow$ <b>3 or 1</b> positive real roots.<br>$p(-x) = -x^5 - 3x^3 - 2x^2 - x - 7$: sign sequence $(-,-,-,-,-) \\Rightarrow 0$ sign changes $\\Rightarrow$ <b>0</b> negative real roots.<br>Since $p(0)=-7\\ne 0$, there are either 2 or 4 non-real complex roots.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check Hockey-Stick indexing: $\\sum_{k=0}^{m}\\binom{r+k}{k} = \\binom{r+m+1}{m}$ (for JAM 2026 q60: $\\binom{12}{6} = 924$).',
  'Stars &amp; Bars: $x_i \\ge 0 \\Rightarrow \\binom{n+k-1}{k-1}$; $x_i \\ge 1 \\Rightarrow \\binom{n-1}{k-1}$.',
  'Check $\\gcd(a,n)=1$ before applying Fermat’s Little Theorem or Euler’s Theorem.',
  'For CRT, verify moduli are <b>pairwise coprime</b> before multiplying to get $M$.',
  'Descartes’ rule counts sign changes differing by an <b>even integer</b>; always check $p(0)=0$ separately.',
  'Number of equivalence relations on $n$ elements = Bell number $B_n$ ($1, 2, 5, 15, 52$).',
])}
{{CTA}}`
