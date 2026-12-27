import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, NCERT } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete 10+2 Algebra revision for IIT JAM Biotechnology — sets, functions, complex numbers, quadratic & polynomial equations, sequences & series, binomial theorem, permutations & combinations, logarithms, and inequalities.',
  refs: ['NCERT Class XI & XII Mathematics', 'IIT JAM BT PYQs (2016–2026)'],
  scope: 'Sets, relations & functions · Complex numbers & De Moivre · Roots of unity · Quadratic & linear equations · AP, GP, HP & infinite series · Binomial theorem · Permutations & combinations · Logarithms & inequalities',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '22 tagged (8 MCQ · 11 NAT · 3 MSQ)'],
  ['Top Weightage', 'Sets & Functions (7) · P&C/Binomial (5) · Sequences (4)'],
  ['Question Style', 'Direct formula application, NAT integers, MSQ domain checks'],
  ['Common Traps', 'Order vs selection, bouncing ball factor of 2, ω³ = 1, log base'],
])}

${MAP('Big-Picture Concept Map — JAM BT Algebra', `<svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="jba-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="250" y="10" width="180" height="34" rx="8" fill="#1e293b"/>
  <text x="340" y="32" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="700">ALGEBRA (22 PYQs)</text>

  <line x1="275" y1="44" x2="70" y2="76" stroke="#475569" stroke-width="1.3" marker-end="url(#jba-arr)"/>
  <line x1="305" y1="44" x2="185" y2="76" stroke="#475569" stroke-width="1.3" marker-end="url(#jba-arr)"/>
  <line x1="330" y1="44" x2="295" y2="76" stroke="#475569" stroke-width="1.3" marker-end="url(#jba-arr)"/>
  <line x1="355" y1="44" x2="405" y2="76" stroke="#475569" stroke-width="1.3" marker-end="url(#jba-arr)"/>
  <line x1="380" y1="44" x2="515" y2="76" stroke="#475569" stroke-width="1.3" marker-end="url(#jba-arr)"/>
  <line x1="408" y1="44" x2="620" y2="76" stroke="#475569" stroke-width="1.3" marker-end="url(#jba-arr)"/>

  <rect x="12" y="80" width="108" height="62" rx="7" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.2"/>
  <text x="66" y="100" text-anchor="middle" fill="#1d4ed8" font-size="11" font-weight="700">Sets &amp; Functions</text>
  <text x="66" y="116" text-anchor="middle" fill="#334155" font-size="9.5">7 PYQs · MSQ</text>
  <text x="66" y="131" text-anchor="middle" fill="#475569" font-size="9">Venn, 1-1, onto</text>

  <rect x="128" y="80" width="106" height="62" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="181" y="100" text-anchor="middle" fill="#15803d" font-size="11" font-weight="700">P&amp;C + Binomial</text>
  <text x="181" y="116" text-anchor="middle" fill="#334155" font-size="9.5">5 PYQs · NAT</text>
  <text x="181" y="131" text-anchor="middle" fill="#475569" font-size="9">nPr, nCr, words</text>

  <rect x="242" y="80" width="102" height="62" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.2"/>
  <text x="293" y="100" text-anchor="middle" fill="#a16207" font-size="11" font-weight="700">Sequences</text>
  <text x="293" y="116" text-anchor="middle" fill="#334155" font-size="9.5">4 PYQs · NAT</text>
  <text x="293" y="131" text-anchor="middle" fill="#475569" font-size="9">AP, GP, HP, S∞</text>

  <rect x="352" y="80" width="102" height="62" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.2"/>
  <text x="403" y="100" text-anchor="middle" fill="#be185d" font-size="11" font-weight="700">Equations</text>
  <text x="403" y="116" text-anchor="middle" fill="#334155" font-size="9.5">3 PYQs · NAT/MCQ</text>
  <text x="403" y="131" text-anchor="middle" fill="#475569" font-size="9">Quad, Vieta, linear</text>

  <rect x="462" y="80" width="102" height="62" rx="7" fill="#f5f3ff" stroke="#7c3aed" stroke-width="1.2"/>
  <text x="513" y="100" text-anchor="middle" fill="#6d28d9" font-size="11" font-weight="700">Complex Nos.</text>
  <text x="513" y="116" text-anchor="middle" fill="#334155" font-size="9.5">2 PYQs · NAT</text>
  <text x="513" y="131" text-anchor="middle" fill="#475569" font-size="9">Polar, ω, iⁿ</text>

  <rect x="572" y="80" width="96" height="62" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.2"/>
  <text x="620" y="100" text-anchor="middle" fill="#c2410c" font-size="11" font-weight="700">Logs &amp; Ineq.</text>
  <text x="620" y="116" text-anchor="middle" fill="#334155" font-size="9.5">1 PYQ · NAT</text>
  <text x="620" y="131" text-anchor="middle" fill="#475569" font-size="9">AM≥GM, base</text>
</svg>`, 'High-yield roadmap of all six algebra subtopics in IIT JAM Biotechnology (2016–2026).')}

<h3 data-sec="Sets, Relations & Functions">1. Sets, Relations &amp; Functions</h3>
${C('Sets, relations, and functions carry the highest weightage in JAM BT Algebra (<strong>7 of 22 PYQs</strong>). Expect direct set-operation MCQs using union/intersection/complement and MSQ questions asking on which domains a rational or polynomial function is <strong>one-to-one (injective)</strong>.')}

${DEF('Core Set Terminology', 'A <strong>set</strong> is a well-defined collection of distinct objects. If $A$ has $n$ elements ($|A| = n$), its <strong>power set</strong> $\\mathcal{P}(A)$ has $2^n$ subsets, including $\\emptyset$ and $A$ itself. A <strong>relation</strong> $R$ from $A$ to $B$ is any subset of $A \\times B$; there are $2^{|A||B|}$ such relations.')}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <!-- Panel 1: Union -->
  <g transform="translate(10,8)">
    <rect x="0" y="0" width="155" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="62" cy="60" r="34" fill="#bfdbfe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.5"/>
    <circle cx="94" cy="60" r="34" fill="#bfdbfe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.5"/>
    <text x="48" y="64" font-size="11" font-weight="700" fill="#1e3a8a">A</text>
    <text x="101" y="64" font-size="11" font-weight="700" fill="#1e3a8a">B</text>
    <text x="77" y="112" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">A ∪ B (Union)</text>
  </g>
  <!-- Panel 2: Intersection -->
  <g transform="translate(178,8)">
    <rect x="0" y="0" width="155" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <clipPath id="jba-clipA"><circle cx="62" cy="60" r="34"/></clipPath>
    <circle cx="62" cy="60" r="34" fill="#f1f5f9" stroke="#2563eb" stroke-width="1.5"/>
    <circle cx="94" cy="60" r="34" fill="#f1f5f9" stroke="#dc2626" stroke-width="1.5"/>
    <circle cx="94" cy="60" r="34" fill="#86efac" clip-path="url(#jba-clipA)" fill-opacity="0.85"/>
    <text x="46" y="64" font-size="11" font-weight="700" fill="#1e3a8a">A</text>
    <text x="103" y="64" font-size="11" font-weight="700" fill="#991b1b">B</text>
    <text x="77" y="112" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">A ∩ B (Both)</text>
  </g>
  <!-- Panel 3: Difference -->
  <g transform="translate(346,8)">
    <rect x="0" y="0" width="155" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <circle cx="62" cy="60" r="34" fill="#fde68a" stroke="#d97706" stroke-width="1.5"/>
    <circle cx="94" cy="60" r="34" fill="#f8fafc" stroke="#64748b" stroke-width="1.5"/>
    <text x="46" y="64" font-size="11" font-weight="700" fill="#92400e">A</text>
    <text x="103" y="64" font-size="11" font-weight="700" fill="#475569">B</text>
    <text x="77" y="112" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">A − B (Only A)</text>
  </g>
  <!-- Panel 4: Symmetric Difference -->
  <g transform="translate(514,8)">
    <rect x="0" y="0" width="155" height="128" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
    <clipPath id="jba-clipA2"><circle cx="62" cy="60" r="34"/></clipPath>
    <circle cx="62" cy="60" r="34" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.5"/>
    <circle cx="94" cy="60" r="34" fill="#ddd6fe" stroke="#7c3aed" stroke-width="1.5"/>
    <circle cx="94" cy="60" r="34" fill="#f8fafc" clip-path="url(#jba-clipA2)"/>
    <text x="45" y="64" font-size="11" font-weight="700" fill="#5b21b6">A</text>
    <text x="103" y="64" font-size="11" font-weight="700" fill="#5b21b6">B</text>
    <text x="77" y="112" text-anchor="middle" font-size="11" font-weight="600" fill="#0f172a">A Δ B (Exact 1)</text>
  </g>
</svg>
</div>

${bento(
  span(6, F('Inclusion–Exclusion (2 Sets)', '$n(A \\cup B) = n(A) + n(B) - n(A \\cap B)$', 'subtract overlap once')),
  span(6, F('De Morgan’s Laws', '$(A \\cup B)\' = A\' \\cap B\',\\quad (A \\cap B)\' = A\' \\cup B\'$', 'flip union & intersection')),
  span(12, F('Inclusion–Exclusion (3 Sets)', '$n(A \\cup B \\cup C) = n(A)+n(B)+n(C)-n(A\\cap B)-n(B\\cap C)-n(C\\cap A)+n(A\\cap B\\cap C)$', 'alternating signs')),
  span(6, F('Distributive Law', '$A \\cap (B \\cup C) = (A \\cap B) \\cup (A \\cap C)$', 'also swap ∩ and ∪')),
  span(6, F('Relations Count (Set size n)', 'Total $= 2^{n^2}$; Reflexive $= 2^{n(n-1)}$', 'Symmetric $= 2^{n(n+1)/2}$')),
)}

${T(['Relation Type', 'Defining Condition', 'Quick Check'], [
  ['Reflexive', '$(a, a) \\in R \\; \\forall a \\in A$', 'All diagonal pairs present'],
  ['Symmetric', '$(a, b) \\in R \\implies (b, a) \\in R$', 'Mirror image across diagonal'],
  ['Transitive', '$(a, b), (b, c) \\in R \\implies (a, c) \\in R$', 'Shortcuts closed'],
  ['Equivalence', 'Reflexive + Symmetric + Transitive', 'Partitions set into disjoint classes'],
])}

${C('<strong>Functions ($f: A \\to B$):</strong> Every element of domain $A$ maps to a <em>unique</em> element of codomain $B$. Use the derivative $f\'(x)$ to test injectivity on intervals: if $f\'(x) > 0$ strictly or $f\'(x) < 0$ strictly throughout an interval $D$, then $f$ is strictly monotonic and therefore <strong>one-to-one</strong> on $D$.')}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="jba-fa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,0 L8,4 L0,8 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- 1: One-to-One (Into) -->
  <g transform="translate(15,10)">
    <rect x="0" y="0" width="198" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <ellipse cx="48" cy="60" rx="26" ry="42" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
    <ellipse cx="148" cy="60" rx="26" ry="42" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
    <circle cx="48" cy="38" r="3.5" fill="#1e293b"/><circle cx="48" cy="60" r="3.5" fill="#1e293b"/><circle cx="48" cy="82" r="3.5" fill="#1e293b"/>
    <circle cx="148" cy="32" r="3.5" fill="#1e293b"/><circle cx="148" cy="52" r="3.5" fill="#1e293b"/><circle cx="148" cy="72" r="3.5" fill="#1e293b"/><circle cx="148" cy="92" r="3.5" fill="#94a3b8"/>
    <line x1="52" y1="38" x2="142" y2="32" stroke="#2563eb" stroke-width="1.3" marker-end="url(#jba-fa)"/>
    <line x1="52" y1="60" x2="142" y2="52" stroke="#2563eb" stroke-width="1.3" marker-end="url(#jba-fa)"/>
    <line x1="52" y1="82" x2="142" y2="72" stroke="#2563eb" stroke-width="1.3" marker-end="url(#jba-fa)"/>
    <text x="99" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Injective (1–1, into)</text>
  </g>
  <!-- 2: Many-to-One (Onto) -->
  <g transform="translate(241,10)">
    <rect x="0" y="0" width="198" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <ellipse cx="48" cy="60" rx="26" ry="42" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
    <ellipse cx="148" cy="60" rx="26" ry="42" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
    <circle cx="48" cy="38" r="3.5" fill="#1e293b"/><circle cx="48" cy="60" r="3.5" fill="#1e293b"/><circle cx="48" cy="82" r="3.5" fill="#1e293b"/>
    <circle cx="148" cy="46" r="3.5" fill="#1e293b"/><circle cx="148" cy="76" r="3.5" fill="#1e293b"/>
    <line x1="52" y1="38" x2="142" y2="46" stroke="#2563eb" stroke-width="1.3" marker-end="url(#jba-fa)"/>
    <line x1="52" y1="60" x2="142" y2="46" stroke="#2563eb" stroke-width="1.3" marker-end="url(#jba-fa)"/>
    <line x1="52" y1="82" x2="142" y2="76" stroke="#2563eb" stroke-width="1.3" marker-end="url(#jba-fa)"/>
    <text x="99" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#a16207">Surjective (many–1, onto)</text>
  </g>
  <!-- 3: Bijective -->
  <g transform="translate(467,10)">
    <rect x="0" y="0" width="198" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <ellipse cx="48" cy="60" rx="26" ry="42" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.3"/>
    <ellipse cx="148" cy="60" rx="26" ry="42" fill="#fdf2f8" stroke="#db2777" stroke-width="1.3"/>
    <circle cx="48" cy="38" r="3.5" fill="#1e293b"/><circle cx="48" cy="60" r="3.5" fill="#1e293b"/><circle cx="48" cy="82" r="3.5" fill="#1e293b"/>
    <circle cx="148" cy="38" r="3.5" fill="#1e293b"/><circle cx="148" cy="60" r="3.5" fill="#1e293b"/><circle cx="148" cy="82" r="3.5" fill="#1e293b"/>
    <line x1="52" y1="38" x2="142" y2="38" stroke="#2563eb" stroke-width="1.3" marker-end="url(#jba-fa)"/>
    <line x1="52" y1="60" x2="142" y2="60" stroke="#2563eb" stroke-width="1.3" marker-end="url(#jba-fa)"/>
    <line x1="52" y1="82" x2="142" y2="82" stroke="#2563eb" stroke-width="1.3" marker-end="url(#jba-fa)"/>
    <text x="99" y="121" text-anchor="middle" font-size="11" font-weight="700" fill="#be185d">Bijective (1–1 &amp; onto)</text>
  </g>
</svg>
</div>

${bento(
  span(6, F('Inverse Exists iff Bijective', '$(f \\circ g)^{-1} = g^{-1} \\circ f^{-1}$', 'socks-shoes rule')),
  span(6, F('Even / Odd Functions', 'Even: $f(-x)=f(x)$ · Odd: $f(-x)=-f(x)$', 'symmetry about y-axis / origin')),
)}
${NCERT('NCERT Class XII Ch. 1: A function f: X → Y is invertible if and only if it is both one-one (injective) and onto (surjective). If |X| = m and |Y| = n, the number of functions is nᵐ, and the number of one-one functions (m ≤ n) is n!/(n−m)!.')}
${trap('A function can have $f\'(x) = 0$ at an isolated point (like $x^3$ at $x=0$) and still be one-to-one. However, if $f\'(x)$ <strong>changes sign</strong> inside the interval, it is NOT one-to-one on that interval.')}

<h3 data-sec="Complex Numbers & Roots of Unity">2. Complex Numbers, De Moivre &amp; Roots of Unity</h3>
${C('A complex number $z = x + iy$ ($i = \\sqrt{-1}$, $i^2 = -1$) maps to the point $(x, y)$ in the <strong>Argand plane</strong>. The powers of $i$ repeat every 4 steps: $i^1 = i$, $i^2 = -1$, $i^3 = -i$, $i^4 = 1$.')}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 185" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="jba-ax" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,0 L8,4 L0,8 z" fill="#475569"/>
    </marker>
  </defs>
  <!-- Left: Argand Plane -->
  <g transform="translate(20,10)">
    <rect x="0" y="0" width="305" height="165" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="30" y1="88" x2="275" y2="88" stroke="#475569" stroke-width="1.2" marker-end="url(#jba-ax)"/>
    <line x1="120" y1="152" x2="120" y2="18" stroke="#475569" stroke-width="1.2" marker-end="url(#jba-ax)"/>
    <text x="278" y="92" font-size="10.5" font-weight="600" fill="#334155">Re</text>
    <text x="126" y="21" font-size="10.5" font-weight="600" fill="#334155">Im</text>
    <!-- Vector z -->
    <line x1="120" y1="88" x2="215" y2="34" stroke="#2563eb" stroke-width="2"/>
    <circle cx="215" cy="34" r="4" fill="#2563eb"/>
    <text x="223" y="34" font-size="11" font-weight="700" fill="#1d4ed8">z = x + iy</text>
    <!-- Projection -->
    <line x1="215" y1="34" x2="215" y2="88" stroke="#94a3b8" stroke-dasharray="3,3" stroke-width="1.2"/>
    <text x="220" y="64" font-size="10" fill="#475569">y = r sin θ</text>
    <text x="155" y="102" font-size="10" fill="#475569">x = r cos θ</text>
    <text x="155" y="54" font-size="10.5" font-weight="700" fill="#2563eb">r = |z|</text>
    <!-- Angle arc -->
    <path d="M 148 88 A 28 28 0 0 0 144 74" fill="none" stroke="#dc2626" stroke-width="1.3"/>
    <text x="151" y="81" font-size="10.5" font-weight="700" fill="#dc2626">θ</text>
    <!-- Conjugate -->
    <line x1="120" y1="88" x2="215" y2="142" stroke="#7c3aed" stroke-width="1.4" stroke-dasharray="4,3"/>
    <circle cx="215" cy="142" r="3.5" fill="#7c3aed"/>
    <text x="223" y="145" font-size="10.5" font-weight="600" fill="#6d28d9">z̄ = x − iy</text>
    <text x="15" y="20" font-size="11" font-weight="700" fill="#0f172a">Argand Plane &amp; Polar Form</text>
  </g>
  <!-- Right: Cube Roots of Unity -->
  <g transform="translate(350,10)">
    <rect x="0" y="0" width="310" height="165" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
    <line x1="40" y1="86" x2="270" y2="86" stroke="#94a3b8" stroke-width="1"/>
    <line x1="155" y1="152" x2="155" y2="20" stroke="#94a3b8" stroke-width="1"/>
    <circle cx="155" cy="86" r="56" fill="none" stroke="#3b82f6" stroke-width="1.4" stroke-dasharray="3,2"/>
    <!-- Equilateral triangle -->
    <polygon points="211,86 127,37.5 127,134.5" fill="#eff6ff" fill-opacity="0.7" stroke="#db2777" stroke-width="1.8"/>
    <circle cx="211" cy="86" r="4" fill="#db2777"/>
    <circle cx="127" cy="37.5" r="4" fill="#db2777"/>
    <circle cx="127" cy="134.5" r="4" fill="#db2777"/>
    <text x="219" y="81" font-size="11" font-weight="700" fill="#be185d">1</text>
    <text x="68" y="34" font-size="10.5" font-weight="700" fill="#be185d">ω = e^(2πi/3)</text>
    <text x="65" y="144" font-size="10.5" font-weight="700" fill="#be185d">ω² = e^(4πi/3)</text>
    <text x="163" y="66" font-size="9.5" fill="#475569">120°</text>
    <text x="15" y="20" font-size="11" font-weight="700" fill="#0f172a">Cube Roots of Unity (|z| = 1)</text>
  </g>
</svg>
</div>

${bento(
  span(6, F('Modulus &amp; Conjugate', '$|z| = \\sqrt{x^2 + y^2},\\quad z\\bar{z} = |z|^2$', 'distance from origin')),
  span(6, F('Polar &amp; Euler Form', '$z = r(\\cos\\theta + i\\sin\\theta) = r e^{i\\theta}$', '$\\theta \\in (-\\pi, \\pi]$')),
  span(6, F('De Moivre’s Theorem', '$(\\cos\\theta + i\\sin\\theta)^n = \\cos(n\\theta) + i\\sin(n\\theta)$', 'for integer n')),
  span(6, F('Cube Roots of Unity', '$1 + \\omega + \\omega^2 = 0,\\quad \\omega^3 = 1$', '$\\omega = (-1 + i\\sqrt{3})/2$')),
  span(12, F('High-Yield Quotient Identity', '$\\frac{1+i}{1-i} = i,\\qquad \\frac{1-i}{1+i} = -i$', 'directly asked in JAM BT 2022')),
)}
${key('For any $n$-th roots of unity, the sum of all roots is $0$ and their positions form a regular $n$-gon inscribed in the unit circle $|z| = 1$.')}

<h3 data-sec="Quadratic & Linear Equations">3. Quadratic, Polynomial &amp; Linear Equations</h3>
${C('For a quadratic equation $ax^2 + bx + c = 0$ ($a \\neq 0$), the discriminant $D = b^2 - 4ac$ determines the nature of the roots, while <strong>Vieta’s formulas</strong> link roots directly to coefficients without solving for them.')}

${bento(
  span(6, F('Quadratic Formula', '$x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}$', '$D = b^2 - 4ac$')),
  span(6, F('Vieta’s Formulas (Quadratic)', '$\\alpha + \\beta = -\\frac{b}{a},\\quad \\alpha\\beta = \\frac{c}{a}$', 'form eq: $x^2 - Sx + P = 0$')),
  span(6, F('Cubic Vieta’s Formulas', '$\\sum\\alpha = -\\frac{b}{a},\\; \\sum\\alpha\\beta = \\frac{c}{a},\\; \\alpha\\beta\\gamma = -\\frac{d}{a}$', 'for $ax^3+bx^2+cx+d=0$')),
  span(6, F('Reciprocal Power Identity', '$x + \\frac{1}{x} = 1 \\implies x^3 = -1$', 'so $x^6 = 1$')),
)}

${T(['System Condition ($a_1x+b_1y=c_1$, $a_2x+b_2y=c_2$)', 'Ratio Test', 'Solution Count'], [
  ['Intersecting lines (Consistent)', '$\\frac{a_1}{a_2} \\neq \\frac{b_1}{b_2}$', 'Unique solution'],
  ['Coincident lines (Dependent)', '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$', 'Infinitely many solutions'],
  ['Parallel lines (Inconsistent)', '$\\frac{a_1}{a_2} = \\frac{b_1}{b_2} \\neq \\frac{c_1}{c_2}$', 'No solution'],
])}

${T(['Discriminant $D = b^2 - 4ac$', 'Nature of Roots (real coefficients)', 'Graph of $y = ax^2 + bx + c$'], [
  ['$D > 0$', 'Two distinct real roots', 'Cuts $x$-axis twice'],
  ['$D = 0$', 'Equal (repeated) real roots ($-b/2a$)', 'Touches $x$-axis tangentially'],
  ['$D < 0$', 'Complex conjugate pair ($p \\pm iq$)', 'Never crosses $x$-axis'],
])}

${key('If $x + \\frac{1}{x} = k$, then $x^2 + \\frac{1}{x^2} = k^2 - 2$ and $x^3 + \\frac{1}{x^3} = k^3 - 3k$. For $k = 1$, we get $x^3 + \\frac{1}{x^3} = -2$, so $x^6 + \\frac{1}{x^6} = (-2)^2 - 2 = 2$.')}

<h3 data-sec="Sequences, Series & Binomial Theorem">4. Sequences, Series &amp; Binomial Theorem</h3>
${C('Sequences &amp; series appear regularly in JAM BT NAT questions (<strong>4 PYQs</strong>), especially finding a term of a GP, averaging even/odd AP terms, and summing infinite geometric series (e.g., bouncing ball distance).')}

${MATRIX(['Property', 'Arithmetic (AP)', 'Geometric (GP)', 'Harmonic (HP)'], [
  ['$n$-th term $T_n$', '$a + (n-1)d$', '$a r^{n-1}$', '$\\frac{1}{a + (n-1)d}$'],
  ['Sum of $n$ terms $S_n$', '$\\frac{n}{2}[2a + (n-1)d]$', '$\\frac{a(r^n - 1)}{r - 1}$ ($r \\neq 1$)', 'No simple closed form'],
  ['Infinite sum $S_\\infty$', 'Diverges', '$\\frac{a}{1 - r}$ for $|r| < 1$', 'Diverges'],
  ['Mean of $a, b$', '$\\text{AM} = \\frac{a+b}{2}$', '$\\text{GM} = \\sqrt{ab}$', '$\\text{HM} = \\frac{2ab}{a+b}$'],
])}

${bento(
  span(6, F('Sum of First n Integers', '$\\sum k = \\frac{n(n+1)}{2}$', 'average $= (n+1)/2$')),
  span(6, F('Sum of Squares / Cubes', '$\\sum k^2 = \\frac{n(n+1)(2n+1)}{6},\\; \\sum k^3 = \\left(\\frac{n(n+1)}{2}\\right)^2$', 'memorise both')),
  span(6, F('Binomial Expansion', '$(a+b)^n = \\sum_{r=0}^n \\binom{n}{r} a^{n-r} b^r$', '$n+1$ total terms')),
  span(6, F('General Term $T_{r+1}$', '$T_{r+1} = \\binom{n}{r} a^{n-r} b^r$', 'middle term at $r = n/2$ (even $n$)')),
  span(12, F('Bouncing Ball Total Distance', '$D = h + 2hr + 2hr^2 + \\cdots = h + \\frac{2hr}{1 - r} = h\\left(\\frac{1 + r}{1 - r}\\right)$', 'initial drop $h$ counted once; every rebound up &amp; down')),
)}
${trap('For a bouncing ball dropped from height $h$ with rebound ratio $r$, do NOT use $\\frac{h}{1-r}$! Each rebound travels <strong>both up and down</strong>, giving total distance $h\\frac{1+r}{1-r}$.')}

<h3 data-sec="Permutations & Combinations">5. Permutations &amp; Combinations</h3>
${C('Counting problems are the 2nd most frequent subtopic in JAM BT Algebra (<strong>5 PYQs</strong>), often disguised in biological contexts (amino acid chains/tetrapeptides, DNA codons, or word rearrangements like <code>BIOLOGY</code>).')}

<div class="svg-wrap" style="margin:10px 0;">
<svg viewBox="0 0 680 142" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, -apple-system, sans-serif">
  <defs>
    <marker id="jba-pa" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M0,0 L8,4 L0,8 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="20" y="48" width="128" height="44" rx="8" fill="#1e293b"/>
  <text x="84" y="67" text-anchor="middle" fill="#fff" font-size="11" font-weight="700">Choose r from n</text>
  <text x="84" y="82" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Does order matter?</text>

  <line x1="148" y1="60" x2="210" y2="34" stroke="#475569" stroke-width="1.3" marker-end="url(#jba-pa)"/>
  <line x1="148" y1="80" x2="210" y2="106" stroke="#475569" stroke-width="1.3" marker-end="url(#jba-pa)"/>
  <text x="172" y="41" font-size="9.5" font-weight="700" fill="#15803d">YES</text>
  <text x="174" y="106" font-size="9.5" font-weight="700" fill="#dc2626">NO</text>

  <rect x="214" y="12" width="142" height="42" rx="7" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
  <text x="285" y="30" text-anchor="middle" fill="#15803d" font-size="10.5" font-weight="700">Permutation</text>
  <text x="285" y="45" text-anchor="middle" fill="#334155" font-size="9.5">Repetition allowed?</text>

  <rect x="214" y="86" width="142" height="42" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
  <text x="285" y="104" text-anchor="middle" fill="#b91c1c" font-size="10.5" font-weight="700">Combination</text>
  <text x="285" y="119" text-anchor="middle" fill="#334155" font-size="9.5">Repetition allowed?</text>

  <line x1="356" y1="24" x2="430" y2="24" stroke="#475569" stroke-width="1.2" marker-end="url(#jba-pa)"/>
  <line x1="356" y1="42" x2="430" y2="54" stroke="#475569" stroke-width="1.2" marker-end="url(#jba-pa)"/>
  <text x="392" y="19" text-anchor="middle" font-size="9" fill="#475569">No</text>
  <text x="392" y="55" text-anchor="middle" font-size="9" fill="#475569">Yes</text>

  <line x1="356" y1="98" x2="430" y2="92" stroke="#475569" stroke-width="1.2" marker-end="url(#jba-pa)"/>
  <line x1="356" y1="116" x2="430" y2="124" stroke="#475569" stroke-width="1.2" marker-end="url(#jba-pa)"/>
  <text x="392" y="90" text-anchor="middle" font-size="9" fill="#475569">No</text>
  <text x="392" y="128" text-anchor="middle" font-size="9" fill="#475569">Yes</text>

  <rect x="434" y="8" width="228" height="28" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="548" y="26" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">nPr = n! / (n − r)!</text>

  <rect x="434" y="42" width="228" height="28" rx="6" fill="#dcfce7" stroke="#16a34a"/>
  <text x="548" y="60" text-anchor="middle" fill="#14532d" font-size="10.5" font-weight="700">nʳ  (e.g. DNA codons: 4³ = 64)</text>

  <rect x="434" y="76" width="228" height="28" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="548" y="94" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="700">nCr = n! / [r! (n − r)!]</text>

  <rect x="434" y="110" width="228" height="28" rx="6" fill="#fee2e2" stroke="#dc2626"/>
  <text x="548" y="128" text-anchor="middle" fill="#7f1d1d" font-size="10.5" font-weight="700">(n + r − 1) C r  (stars &amp; bars)</text>
</svg>
</div>

${bento(
  span(6, F('Permutations with Alike Objects', '$\\frac{n!}{p!\\,q!\\,r!}$', 'divide by factorial of repeats')),
  span(6, F('Circular Permutations', '$(n - 1)!$ (distinct) · $\\frac{(n-1)!}{2}$ (necklace)', 'fix 1 object to break rotation')),
  span(6, F('Pascal’s Identity', '$\\binom{n}{r} + \\binom{n}{r-1} = \\binom{n+1}{r}$', 'symmetry: $\\binom{n}{r} = \\binom{n}{n-r}$')),
  span(6, F('Sum of Binomial Coefficients', '$\\sum_{r=0}^n \\binom{n}{r} = 2^n$', 'even = odd = $2^{n-1}$')),
)}
${key('For linear peptide chains (N-terminus to C-terminus), order <strong>matters</strong>! So $4$ distinct amino acids used once each give $4! = 24$ unique tetrapeptides, not $\\binom{4}{4}=1$.')}

<h3 data-sec="Logarithms & Inequalities">6. Logarithms &amp; Fundamental Inequalities</h3>
${C('Logarithms invert exponentials: $\\log_a b = c \\iff a^c = b$, valid only when $b > 0$, $a > 0$, and $a \\neq 1$. In biology, logs power <strong>pH ($-\\log_{10}[H^+]$)</strong>, bacterial growth doubling times, and absorbance (Beer–Lambert law).')}

${bento(
  span(6, F('Product &amp; Quotient Rules', '$\\log_a(MN) = \\log_a M + \\log_a N$', '$\\log_a(M/N) = \\log_a M - \\log_a N$')),
  span(6, F('Power &amp; Change of Base', '$\\log_a(M^k) = k\\log_a M,\\quad \\log_a b = \\frac{\\log b}{\\log a}$', '$\\log_a b \\cdot \\log_b a = 1$')),
  span(6, F('AM–GM–HM Inequality', '$\\frac{a+b}{2} \\ge \\sqrt{ab} \\ge \\frac{2ab}{a+b}$', 'for $a, b > 0$; equality iff $a = b$')),
  span(6, F('Triangle Inequality', '$|a + b| \\le |a| + |b|$', '$|z_1 - z_2| \\ge ||z_1| - |z_2||$')),
)}
${trap('When solving a logarithmic inequality $\\log_a x > \\log_a y$: if the base $a > 1$, keep the sign ($x > y$); if $0 < a < 1$, <strong>reverse the inequality</strong> ($x < y$). Always check domain $x > 0, y > 0$!')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Geometric Progression (JAM BT 2026 · NAT)',
  'In a geometric progression, the 3rd term is 36 and the 5th term is 324. Find the 7th term.',
  '$T_3 = ar^2 = 36$, $T_5 = ar^4 = 324$. Dividing gives $r^2 = 324/36 = 9$. Then $T_7 = T_5 \\cdot r^2 = 324 \\times 9 = \\mathbf{2916}$. (Note: we don’t even need the sign of $r$ since we jump by 2 steps!)')}

${ex('2. Permutations with Repeated Letters (JAM BT 2025 · NAT)',
  'How many 7-letter words (with or without meaning) starting with B can be formed from the letters of BIOLOGY?',
  'Fix <strong>B</strong> in the 1st position. Remaining 6 letters are {I, O, L, O, G, Y}, where <strong>O</strong> repeats twice. Number of arrangements $= \\frac{6!}{2!} = \\frac{720}{2} = \\mathbf{360}$.')}

${ex('3. Set Operations (JAM BT 2023 · MCQ)',
  'Given $A = \\{2,4,6,8,10,12\\}$, $B = \\{8,10,12,14,16,18\\}$, $C = \\{7,8,9,10,11,12,13\\}$. Find $(A \\cap B) \\cup (B \\cap C)$.',
  '$A \\cap B = \\{8, 10, 12\\}$. $B \\cap C = \\{8, 10, 12\\}$. Their union is $\\mathbf{\\{8, 10, 12\\}}$.')}

${ex('4. Complex Powers (JAM BT 2022 · NAT)',
  'Find the smallest positive integer $n$ for which $\\left(\\frac{1+i}{1-i}\\right)^n = 1$.',
  'Rationalise the denominator: $\\frac{1+i}{1-i} = \\frac{(1+i)^2}{1 - i^2} = \\frac{1 + 2i - 1}{2} = i$. We need $i^n = 1$. Since $i^1=i, i^2=-1, i^3=-i, i^4=1$, the smallest positive integer is $n = \\mathbf{4}$.')}

${ex('5. Reciprocal Equation (JAM BT 2021 · MCQ)',
  'If $x + \\frac{1}{x} = 1$, find the value of $x^6 + \\frac{1}{x^6}$.',
  'Square both sides: $x^2 + 2 + \\frac{1}{x^2} = 1 \\implies x^2 + \\frac{1}{x^2} = -1$. Cube both sides (or note $x^2-x+1=0 \\implies x^3 = -1$): $x^6 = (-1)^2 = 1$, so $x^6 + \\frac{1}{x^6} = 1 + 1 = \\mathbf{2}$.')}

${ex('6. Infinite GP — Bouncing Ball (JAM BT 2020 · NAT)',
  'A ball is dropped from $h = 5\\text{ m}$ and rebounds to $r = 1/3$ of its previous height indefinitely. Find total vertical distance travelled.',
  '$D = h\\left(\\frac{1+r}{1-r}\\right) = 5\\left(\\frac{1 + 1/3}{1 - 1/3}\\right) = 5\\left(\\frac{4/3}{2/3}\\right) = 5 \\times 2 = \\mathbf{10\\text{ m}}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before entering the exam hall', [
  '<strong>Sets &amp; Functions:</strong> Double-check inclusion–exclusion signs for 3 sets; test injectivity via $f\'(x)$ sign change on each given MSQ interval.',
  '<strong>Complex Numbers:</strong> Memorise $\\frac{1+i}{1-i} = i$, $1+\\omega+\\omega^2 = 0$, $\\omega^3 = 1$, and $i^{4k+r} = i^r$.',
  '<strong>Equations:</strong> For infinite solutions in $2\\times 2$ linear systems, equate all three ratios $\\frac{a_1}{a_2} = \\frac{b_1}{b_2} = \\frac{c_1}{c_2}$.',
  '<strong>Sequences:</strong> Distinguish AP average $= \\frac{a+l}{2}$ from GP term ratio; for bouncing balls always include the factor of $2$ on rebounds.',
  '<strong>P&amp;C:</strong> Check whether order matters (peptide/word = permutation) and divide by $k!$ for every repeated letter.',
  '<strong>Logarithms:</strong> Convert all logs to the same base via $\\log_a b = \\frac{\\log b}{\\log a}$ and check domain positivity.',
])}
{{CTA}}`
