import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, SOURCE } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Economics revision sheet for Linear Algebra: vector spaces, linear independence, basis & inner product, matrix algebra, special matrices (idempotent, symmetric, orthogonal, singular), determinant & adjoint rules, rank & Rouché–Capelli linear system solvability, eigenvalues/eigenvectors, Cayley–Hamilton, and quadratic forms & leading principal minors.',
  refs: ['Simon & Blume — Mathematics for Economists', 'Gilbert Strang — Introduction to Linear Algebra', 'IIT JAM EN PYQs (2021–2026)'],
  scope: 'Vector spaces, linear independence, span, basis & dimension, inner product & Cauchy-Schwarz, matrix operations, idempotent/symmetric/orthogonal matrices, determinant & adjoint properties, rank & linear system consistency (Rouché-Capelli), homogeneous systems, eigenvalues & eigenvectors (trace, determinant, powers), symmetric matrix diagonalization, quadratic forms & definiteness (leading principal minors)',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2021–26)', '13 (5 MCQ · 3 MSQ · 5 NAT)'],
  ['Weightage', 'High-scoring Math workhorse (~5–6% of JAM EN)'],
  ['Top Subtopics', 'Matrices, Rank & Linear Systems (10) · Eigenvalues & Quadratic Forms (3)'],
  ['Frequent Traps', 'Idempotent eigenvalues ∈ {0, 1} & rank = trace · System no-solution vs infinite-solution · Leading principal minors signs'],
])}

${MAP('Big-Picture Concept Map — Linear Algebra for Economics', `<svg id="la-map" viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <defs>
    <marker id="la-arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0,1 L9,5 L0,9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="150" height="108" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
  <text x="83" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">1. Vector Spaces</text>
  <text x="83" y="60" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Span &amp; Subspace</text>
  <text x="83" y="76" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Linear Independence</text>
  <text x="83" y="92" text-anchor="middle" font-size="8.8" fill="#0c4a6e">Basis &amp; Dimension</text>
  <text x="83" y="108" text-anchor="middle" font-size="8.6" fill="#0369a1">⟨u,v⟩ = ‖u‖‖v‖cosθ</text>

  <line x1="158" y1="74" x2="182" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#la-arr)"/>

  <rect x="186" y="20" width="160" height="108" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="266" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#166534">2. Matrices &amp; Systems</text>
  <text x="266" y="60" text-anchor="middle" font-size="8.8" fill="#14532d">det(AB) = detA·detB</text>
  <text x="266" y="76" text-anchor="middle" font-size="8.8" fill="#14532d">A·adj(A) = |A|I</text>
  <text x="266" y="92" text-anchor="middle" font-size="8.8" fill="#14532d">Rank(A) vs Rank([A|b])</text>
  <text x="266" y="108" text-anchor="middle" font-size="8.6" fill="#15803d">Idempotent: Z² = Z</text>

  <line x1="346" y1="74" x2="370" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#la-arr)"/>

  <rect x="374" y="20" width="146" height="108" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
  <text x="447" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#92400e">3. Eigen Theory</text>
  <text x="447" y="60" text-anchor="middle" font-size="8.8" fill="#78350f">|A − λI| = 0</text>
  <text x="447" y="76" text-anchor="middle" font-size="8.8" fill="#78350f">Σλᵢ = tr(A)</text>
  <text x="447" y="92" text-anchor="middle" font-size="8.8" fill="#78350f">Πλᵢ = det(A)</text>
  <text x="447" y="108" text-anchor="middle" font-size="8.6" fill="#92400e">Aᵏ has eigvals λᵢᵏ</text>

  <line x1="520" y1="74" x2="542" y2="74" stroke="#475569" stroke-width="1.5" marker-end="url(#la-arr)"/>

  <rect x="546" y="20" width="126" height="108" rx="8" fill="#ede9fe" stroke="#7c3aed" stroke-width="1.5"/>
  <text x="609" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">4. Quadratic Forms</text>
  <text x="609" y="60" text-anchor="middle" font-size="8.8" fill="#4c1d95">Q(x) = xᵀAx</text>
  <text x="609" y="76" text-anchor="middle" font-size="8.8" fill="#4c1d95">PD: Δ₁,Δ₂,Δ₃ &gt; 0</text>
  <text x="609" y="92" text-anchor="middle" font-size="8.8" fill="#4c1d95">ND: −, +, −, +</text>
  <text x="609" y="108" text-anchor="middle" font-size="8.6" fill="#5b21b6">Hessian SOC Test</text>
</svg>`, 'Complete linear algebra flow from vector spaces and linear systems to eigenvalues and quadratic forms for optimization.')}

<h3 data-sec="1. Determinants, Adjoint & Special Matrices">1. Matrix Algebra, Determinants &amp; Special Matrices</h3>
${bento(
  span(6, F('Determinant &amp; Adjoint Rules ($n \\times n$)', '$|kA| = k^n|A| \\;;\\; |A^m| = |A|^m \\;;\\; |\\mathrm{adj}(A)| = |A|^{n-1}$', '$A\\cdot\\mathrm{adj}(A) = |A|I_n$; $|A^{-1}| = 1/|A|$')),
  span(6, F('Idempotent Matrix ($Z^2 = Z$, $Z \\neq 0$)', 'Eigenvalues $\\in \\{0, 1\\}$; $\\mathrm{rank}(Z) = \\mathrm{tr}(Z)$', 'If $Z \\neq I$, then $\\det(Z) = 0$ (singular!)')),
  span(6, F('Inner Product &amp; Norm ($\\mathbb{R}^n$)', '$\\langle u, v\\rangle = \\|u\\|\\|v\\|\\cos\\theta \\;;\\; \\|u \\pm v\\|^2 = \\|u\\|^2 + \\|v\\|^2 \\pm 2\\langle u,v\\rangle$', 'Orthogonal iff $\\langle u, v\\rangle = 0$')),
  span(6, F('Special Rank-1 / Circulant Shortcut', 'Matrix $cI_n + dJ_n$ ($J_n$ = all 1s): eigenvalues $c + nd$ (mult 1), $c$ (mult $n-1$)', 'Solves JAM EN 2023 Q55 in 5 seconds!'))
)}

<h3 data-sec="2. Linear Systems (Rouché–Capelli Theorem)">2. Solvability of Linear Systems $Ax = b$</h3>
${MATRIX(['System Condition ($n$ unknowns)', 'Number of Solutions', 'Square Matrix ($n \\times n$) Shortcut'], [
  ['$\\mathrm{rank}(A) \\neq \\mathrm{rank}([A\\mid b])$', '<b>No solution</b> (Inconsistent)', '$\\det(A) = 0$ and RHS is incompatible with row relations.'],
  ['$\\mathrm{rank}(A) = \\mathrm{rank}([A\\mid b]) = n$', '<b>Unique solution</b>', '$\\det(A) \\neq 0$ (Cramer\'s rule / $x = A^{-1}b$).'],
  ['$\\mathrm{rank}(A) = \\mathrm{rank}([A\\mid b]) = r < n$', '<b>Infinitely many</b> ($n - r$ free vars)', '$\\det(A) = 0$ and RHS is consistent (homogeneous $Ax=0$ has non-trivial sol iff $\\det(A) = 0$).'],
])}

<div style="margin:10px 0;">
<svg id="la-sys" viewBox="0 0 680 112" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Rouché–Capelli Decision Tree for Ax = b</text>
  <rect x="24" y="36" width="196" height="58" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
  <text x="122" y="54" text-anchor="middle" font-size="9.2" font-weight="700" fill="#166534">rank(A) = rank([A|b]) = n</text>
  <text x="122" y="70" text-anchor="middle" font-size="8.6" fill="#14532d">Consistent &amp; UNIQUE</text>
  <text x="122" y="84" text-anchor="middle" font-size="8.2" fill="#15803d">Square: det(A) ≠ 0</text>

  <rect x="242" y="36" width="196" height="58" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
  <text x="340" y="54" text-anchor="middle" font-size="9.2" font-weight="700" fill="#92400e">rank(A) = rank([A|b]) &lt; n</text>
  <text x="340" y="70" text-anchor="middle" font-size="8.6" fill="#78350f">Consistent &amp; INFINITE</text>
  <text x="340" y="84" text-anchor="middle" font-size="8.2" fill="#92400e">Homog. Ax=0: det(A) = 0</text>

  <rect x="460" y="36" width="196" height="58" rx="6" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.3"/>
  <text x="558" y="54" text-anchor="middle" font-size="9.2" font-weight="700" fill="#9f1239">rank(A) &lt; rank([A|b])</text>
  <text x="558" y="70" text-anchor="middle" font-size="8.6" fill="#881337">INCONSISTENT (0 sols)</text>
  <text x="558" y="84" text-anchor="middle" font-size="8.2" fill="#be123c">Row [0 0 … 0 | c ≠ 0]</text>
</svg>
</div>

<h3 data-sec="3. Eigenvalues, Eigenvectors & Quadratic Forms">3. Eigenvalues &amp; Definiteness of Quadratic Forms</h3>
${bento(
  span(6, F('Trace &amp; Determinant Eigen Identities', '$\\sum_{i=1}^n \\lambda_i = \\mathrm{tr}(A) \\quad;\\quad \\prod_{i=1}^n \\lambda_i = \\det(A)$', 'Symmetric real $A$: all $\\lambda_i \\in \\mathbb{R}$, distinct eigvecs orthogonal!')),
  span(6, F('Eigenvalue Transformations', '$A \\to \\lambda \\implies A^k \\to \\lambda^k,\\; A^{-1} \\to \\lambda^{-1},\\; (A + cI) \\to \\lambda + c$', 'Also $\\mathrm{eig}(A^T) = \\mathrm{eig}(A)$; Cayley–Hamilton: $p(A) = 0$'))
)}

${T(['Definiteness of $Q(x) = x^T A x$ (Symmetric $A$)', 'Eigenvalue Criterion', 'Leading Principal Minors ($\\Delta_1, \\Delta_2, \\Delta_3, \\dots$)'], [
  ['<b>Positive Definite (PD)</b> — Strict local min', 'All $\\lambda_i > 0$', '$\\Delta_1 > 0,\\; \\Delta_2 > 0,\\; \\Delta_3 > 0, \\dots$ (all $+$)'],
  ['<b>Negative Definite (ND)</b> — Strict local max', 'All $\\lambda_i < 0$', '$\\Delta_1 < 0,\\; \\Delta_2 > 0,\\; \\Delta_3 < 0, \\dots$ (alternating $-, +, -, +$)'],
  ['<b>Positive Semi-Definite (PSD)</b> — Convex', 'All $\\lambda_i \\ge 0$', 'ALL principal minors (not just leading!) $\\ge 0$'],
  ['<b>Negative Semi-Definite (NSD)</b> — Concave', 'All $\\lambda_i \\le 0$', 'ALL $k$-th order principal minors have sign $(-1)^k$ or $0$'],
  ['<b>Indefinite</b> — Saddle point', 'Both $\\lambda_i > 0$ and $\\lambda_j < 0$', 'Fails all four patterns above (e.g., $2\\times 2$ with $\\Delta_2 < 0$)'],
])}

<div style="margin:10px 0;">
<svg id="la-quad" viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="84" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#5b21b6">2×2 Quadratic Form &amp; Idempotent Matrix Quick Rules</text>
  <text x="26" y="45" font-size="8.9" fill="#0f172a">• <b>2×2 Matrix A = [[a, b], [b, c]]:</b> PD iff a &gt; 0 &amp; ac − b² &gt; 0;  ND iff a &lt; 0 &amp; ac − b² &gt; 0;  Indefinite iff ac − b² &lt; 0.</text>
  <text x="26" y="64" font-size="8.9" fill="#0f172a">• <b>Idempotent 2×2 Matrix Z = Z² ≠ 0 (JAM EN 2026 Q27):</b> Either Z = I₂ (det=1, tr=2) OR rank(Z) = 1 ⇒ <b>det(Z) = 0, tr(Z) = 1</b>!</text>
  <text x="26" y="80" font-size="8.7" fill="#166534">  Always remember: for ANY idempotent matrix, tr(Z) = rank(Z) ∈ {0, 1, …, n} and eigenvalues ∈ {0, 1}.</text>
</svg>
</div>

<div style="margin:10px 0;">
<svg id="la-span" viewBox="0 0 680 86" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="Inter, system-ui, sans-serif">
  <rect x="10" y="6" width="660" height="74" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="340" y="23" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Basis &amp; Subspace Membership Test (JAM EN 2021 Q20 &amp; 2022 Q06)</text>
  <text x="26" y="44" font-size="8.9" fill="#0f172a">• A vector w lies in span{v₁, v₂} iff det([v₁, v₂, w]) = 0 (or solve c₁v₁ + c₂v₂ = w cleanly).</text>
  <text x="26" y="64" font-size="8.9" fill="#0f172a">• Rank–Nullity Theorem for m×n matrix A:  <b>rank(A) + nullity(A) = n</b> (number of columns).</text>
</svg>
</div>

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Determinant of Matrix Power (JAM EN 2025 Q60)',
  'Given $A = \\begin{bmatrix}4 & -1\\\\ 12 & -3\\end{bmatrix}$, find $\\det(A^5)$.',
  '$\\det(A) = (4)(-3) - (-1)(12) = -12 + 12 = 0$.<br/>Therefore $\\det(A^5) = (\\det A)^5 = 0^5 =$ <b>0</b>.')}

${ex('2. Parameter for Inconsistent System (JAM EN 2024 Q47)',
  'Find $k \\in \\mathbb{R}$ such that $x + y = 3$ and $x + (k^2 - 8)y = k$ has NO solution.',
  'Parallel lines require $\\frac{1}{1} = \\frac{1}{k^2 - 8} \\implies k^2 = 9 \\implies k = \\pm 3$.<br/>• $k = 3$: equations are identical ($x + y = 3$) $\\implies$ infinitely many solutions.<br/>• $k = -3$: $x + y = 3$ and $x + y = -3$ $\\implies$ <b>no solution</b>! Answer: <b>$k = -3$</b>.')}

${ex('3. Rank of $10I_3 - M$ via Eigenvalues (JAM EN 2023 Q55)',
  'Let $M = \\begin{bmatrix}k & 1 & 1\\\\ 1 & k & 1\\\\ 1 & 1 & k\\end{bmatrix}$. If $\\mathrm{rank}(10I_3 - M) = 2$, find $k$.',
  'Write $10I_3 - M = (11 - k)I_3 - J_3$, where $J_3$ is the all-ones matrix (eigenvalues $3, 0, 0$).<br/>Eigenvalues of $10I_3 - M$ are $(11 - k - 3) = 8 - k$ (mult. 1) and $(11 - k)$ (mult. 2).<br/>For rank $= 2$, <b>exactly one</b> eigenvalue must be $0$: $8 - k = 0 \\implies$ <b>$k = 8$</b>. (At $k = 11$, rank is $1$.)')}

${ex('4. Homogeneous System with Infinite Solutions (JAM EN 2022 Q47)',
  'Find real $\\alpha$ so that $\\alpha u + w = 0$, $u + \\alpha v = 0$, $v + \\alpha w = 0$ has infinitely many solutions.',
  'Coefficient matrix $A = \\begin{pmatrix}\\alpha & 0 & 1\\\\ 1 & \\alpha & 0\\\\ 0 & 1 & \\alpha\\end{pmatrix}$. Infinite solutions $\\iff \\det(A) = 0$.<br/>$\\det(A) = \\alpha(\\alpha^2 - 0) + 1(1 - 0) = \\alpha^3 + 1 = 0 \\implies \\alpha =$ <b>−1</b>.')}

${ex('5. Sum of Eigenvalues &amp; Trace Trick (JAM EN 2022 Q41)',
  'Find the sum of eigenvalues of $A = \\begin{pmatrix}1 & 1 & 3\\\\ 1 & 5 & 1\\\\ 3 & 1 & 1\\end{pmatrix}$.',
  'Sum of eigenvalues equals the trace: $\\lambda_1 + \\lambda_2 + \\lambda_3 = \\mathrm{tr}(A) = 1 + 5 + 1 =$ <b>7</b>.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM EN Exam', [
  'Never solve a cubic characteristic polynomial when only $\\sum \\lambda_i = \\mathrm{tr}(A)$ or $\\prod \\lambda_i = \\det(A)$ is needed!',
  'For a $2\\times 2$ matrix with one known eigenvalue $\\lambda_1 = 4$, plug $\\det(M - 4I) = 0$ to find unknown $\\alpha$, then use $\\lambda_2 = \\mathrm{tr}(M) - 4$.',
  'For semi-definiteness (PSD/NSD), checking ONLY leading principal minors is NOT enough — check ALL principal minors (e.g., diagonal entries!).',
  'For $cI_n + dJ_n$, eigenvalues are always $c + nd$ (once) and $c$ ($n-1$ times).',
])}
{{CTA}}`
