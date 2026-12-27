import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM Physics revision sheet on Matrices, Determinants, Eigenvalue Problems, Pauli Matrices, Complex Algebra, Analytic Functions, Cauchy Integral Theory, Laurent Series, and Residue Calculus.',
  refs: ['Arfken, Weber & Harris — Mathematical Methods for Physicists', 'Boas — Mathematical Methods in the Physical Sciences', 'IIT JAM PH Official PYQs (2016–2026)'],
  scope: 'Determinants, rank & linear systems, eigenvalues & eigenvectors, Cayley–Hamilton theorem, Hermitian/unitary/orthogonal/Pauli matrices, complex algebra & De Moivre theorem, roots & loci, Cauchy–Riemann equations, analytic & harmonic functions, branch points & cuts, Cauchy integral formula, Laurent series & residue theorem',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '24 total (14 Matrices, 10 Complex)'],
  ['Question Mix', '16 MCQ · 5 NAT · 3 MSQ'],
  ['High-Yield Core', 'Eigenvalues/Trace–Det, Hermitian–Unitary, De Moivre, Vieta & Loci'],
  ['Top Traps', 'det(A⁻¹) = 1/det(A), non-Hermitian matrix powers, principal arg θ'],
])}

${MAP('Big-Picture Concept Map: Matrices & Complex Variables', `<svg viewBox="0 0 680 180" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="jmc-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="14" width="318" height="152" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="169" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">LINEAR ALGEBRA &amp; MATRICES</text>
  <rect x="26" y="48" width="130" height="36" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.1"/>
  <text x="91" y="64" text-anchor="middle" font-size="10" font-weight="600" fill="#1e3a8a">Determinants &amp; Rank</text>
  <text x="91" y="77" text-anchor="middle" font-size="8.5" fill="#1e40af">det(AB), Inverse, Ax = 0</text>
  <rect x="182" y="48" width="130" height="36" rx="6" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.1"/>
  <text x="247" y="64" text-anchor="middle" font-size="10" font-weight="600" fill="#1e3a8a">Special Matrices</text>
  <text x="247" y="77" text-anchor="middle" font-size="8.5" fill="#1e40af">Hermitian, Unitary, Pauli</text>
  <rect x="26" y="108" width="130" height="40" rx="6" fill="#e0e7ff" stroke="#6366f1" stroke-width="1.1"/>
  <text x="91" y="125" text-anchor="middle" font-size="10" font-weight="600" fill="#312e81">Eigenvalues &amp; Vectors</text>
  <text x="91" y="139" text-anchor="middle" font-size="8.5" fill="#3730a3">Tr(A)=Σλ, det(A)=Πλ</text>
  <rect x="182" y="108" width="130" height="40" rx="6" fill="#e0e7ff" stroke="#6366f1" stroke-width="1.1"/>
  <text x="247" y="125" text-anchor="middle" font-size="10" font-weight="600" fill="#312e81">Cayley–Hamilton</text>
  <text x="247" y="139" text-anchor="middle" font-size="8.5" fill="#3730a3">p(A)=0, Aⁿ, f(A)</text>
  <line x1="156" y1="66" x2="180" y2="66" stroke="#475569" stroke-width="1.2" marker-end="url(#jmc-arr)"/>
  <line x1="91" y1="84" x2="91" y2="106" stroke="#475569" stroke-width="1.2" marker-end="url(#jmc-arr)"/>
  <line x1="156" y1="128" x2="180" y2="128" stroke="#475569" stroke-width="1.2" marker-end="url(#jmc-arr)"/>
  <line x1="247" y1="84" x2="247" y2="106" stroke="#475569" stroke-width="1.2" marker-end="url(#jmc-arr)"/>

  <rect x="352" y="14" width="318" height="152" rx="10" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="511" y="34" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">COMPLEX VARIABLES &amp; ANALYSIS</text>
  <rect x="368" y="48" width="130" height="36" rx="6" fill="#dcfce7" stroke="#22c55e" stroke-width="1.1"/>
  <text x="433" y="64" text-anchor="middle" font-size="10" font-weight="600" fill="#14532d">Complex Algebra</text>
  <text x="433" y="77" text-anchor="middle" font-size="8.5" fill="#166534">Polar, De Moivre, Loci</text>
  <rect x="524" y="48" width="130" height="36" rx="6" fill="#dcfce7" stroke="#22c55e" stroke-width="1.1"/>
  <text x="589" y="64" text-anchor="middle" font-size="10" font-weight="600" fill="#14532d">Analytic Functions</text>
  <text x="589" y="77" text-anchor="middle" font-size="8.5" fill="#166534">CR Eqns, Harmonic, Jacobians</text>
  <rect x="368" y="108" width="130" height="40" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.1"/>
  <text x="433" y="125" text-anchor="middle" font-size="10" font-weight="600" fill="#78350f">Contour Integrals</text>
  <text x="433" y="139" text-anchor="middle" font-size="8.5" fill="#92400e">Cauchy Thm &amp; Integral Form.</text>
  <rect x="524" y="108" width="130" height="40" rx="6" fill="#fef3c7" stroke="#f59e0b" stroke-width="1.1"/>
  <text x="589" y="125" text-anchor="middle" font-size="10" font-weight="600" fill="#78350f">Laurent &amp; Residues</text>
  <text x="589" y="139" text-anchor="middle" font-size="8.5" fill="#92400e">Poles, Branch Cuts, ∮f(z)dz</text>
  <line x1="498" y1="66" x2="522" y2="66" stroke="#475569" stroke-width="1.2" marker-end="url(#jmc-arr)"/>
  <line x1="433" y1="84" x2="433" y2="106" stroke="#475569" stroke-width="1.2" marker-end="url(#jmc-arr)"/>
  <line x1="589" y1="84" x2="589" y2="106" stroke="#475569" stroke-width="1.2" marker-end="url(#jmc-arr)"/>
  <line x1="498" y1="128" x2="522" y2="128" stroke="#475569" stroke-width="1.2" marker-end="url(#jmc-arr)"/>
</svg>`, 'JAM PH splits this chapter nearly evenly: 14 matrix/determinant questions and 10 complex-variable questions across 2016–2026.')}

<h3 data-sec="Determinants, Rank & Linear Systems">1. Determinants, Rank &amp; Linear Systems</h3>
${C('A determinant maps a square $n \\times n$ matrix $A$ to a scalar that measures signed volume scaling and invertibility. For linear systems $A\\mathbf{x}=\\mathbf{b}$, rank completely determines whether a unique, infinite, or no solution exists.')}

${bento(
  span(6, F('Product &amp; Power Rule', '$\\det(AB)=\\det(A)\\det(B),\\quad \\det(A^k)=(\\det A)^k$', 'Holds for all square n×n matrices')),
  span(6, F('Scalar &amp; Inverse Rule', '$\\det(cA)=c^n\\det(A),\\quad \\det(A^{-1})=\\frac{1}{\\det(A)}$', 'n is matrix order; A must be non-singular')),
  span(6, F('Transpose &amp; Adjoint', '$\\det(A^T)=\\det(A),\\quad \\det(A^\\dagger)=\\overline{\\det(A)}$', 'det(adj A) = (det A)^(n−1)')),
  span(6, F('Matrix Inverse Formula', '$A^{-1}=\\frac{\\operatorname{adj}(A)}{\\det(A)},\\quad (AB)^{-1}=B^{-1}A^{-1}$', 'Reverse order for product inverse')),
)}

${T(['Property / Condition', 'Criterion', 'Solution / Consequence'], [
  ['Homogeneous $A\\mathbf{x}=\\mathbf{0}$', '$\\det(A) \\neq 0$ (full rank $r=n$)', 'Only trivial solution $\\mathbf{x}=\\mathbf{0}$'],
  ['Homogeneous $A\\mathbf{x}=\\mathbf{0}$', '$\\det(A) = 0$ ($r < n$)', 'Non-trivial solutions ($n-r$ free parameters)'],
  ['Non-homogeneous $A\\mathbf{x}=\\mathbf{b}$', '$\\operatorname{rank}(A) = \\operatorname{rank}(A|\\mathbf{b}) = n$', 'Unique solution $\\mathbf{x}=A^{-1}\\mathbf{b}$'],
  ['Non-homogeneous $A\\mathbf{x}=\\mathbf{b}$', '$\\operatorname{rank}(A) = \\operatorname{rank}(A|\\mathbf{b}) < n$', 'Infinitely many solutions (consistent)'],
  ['Non-homogeneous $A\\mathbf{x}=\\mathbf{b}$', '$\\operatorname{rank}(A) < \\operatorname{rank}(A|\\mathbf{b})$', 'No solution (inconsistent)'],
  ['Skew-symmetric ($n$ odd)', '$A^T = -A$, $n$ odd', '$\\det(A) = 0$ always (since $(-1)^n = -1$)'],
])}

${key('For any $2 \\times 2$ matrix $A = \\begin{pmatrix}a & b\\\\ c & d\\end{pmatrix}$, the inverse is $A^{-1} = \\frac{1}{ad-bc}\\begin{pmatrix}d & -b\\\\ -c & a\\end{pmatrix}$. Swap the diagonal, negate the off-diagonal, divide by $\\det(A)$.')}
${trap('In JAM PH 2025, homogeneous system conditions reduce straight to $\\det(A)=0$. Expand along the row/column with zeros to avoid sign errors in cofactors $(-1)^{i+j}M_{ij}$. Also remember: $\\det(A+B) \\neq \\det(A)+\\det(B)$ in general!')}

<h3 data-sec="Eigenvalues, Eigenvectors & Cayley-Hamilton">2. Eigenvalues, Eigenvectors &amp; Cayley–Hamilton Theorem</h3>
${C('The eigenvalue equation $A\\mathbf{v} = \\lambda\\mathbf{v}$ ($\mathbf{v}\\neq\\mathbf{0}$) asks which directions are merely scaled by the linear operator $A$. Solving the characteristic polynomial $\\det(A - \\lambda I)=0$ gives the spectrum $\\{\\lambda_1,\\dots,\\lambda_n\\}$.')}

${bento(
  span(6, F('Trace &amp; Determinant', '$\\operatorname{Tr}(A) = \\sum_{i=1}^n \\lambda_i,\\quad \\det(A) = \\prod_{i=1}^n \\lambda_i$', 'Exact including algebraic multiplicity')),
  span(6, F('2×2 Characteristic Eqn', '$\\lambda^2 - \\operatorname{Tr}(A)\\,\\lambda + \\det(A) = 0$', '$\\lambda = \\frac{\\operatorname{Tr} \\pm \\sqrt{\\operatorname{Tr}^2 - 4\\det}}{2}$')),
  span(6, F('Spectral Mapping', '$\\lambda(A^k)=\\lambda^k,\\quad \\lambda(f(A))=f(\\lambda)$', 'For any polynomial/analytic f(A)')),
  span(6, F('Similarity Invariance', '$B=S^{-1}AS \\Rightarrow \\operatorname{spec}(B)=\\operatorname{spec}(A)$', 'Tr, det, rank are all similarity invariants')),
)}

${DEF('Cayley–Hamilton Theorem', 'Every square matrix $A$ satisfies its own characteristic equation $p(\\lambda)=\\det(A-\\lambda I)=0$, i.e., $p(A)=0$. For a $2\\times 2$ matrix: $A^2 - \\operatorname{Tr}(A)A + \\det(A)I = 0$. This lets you express $A^{-1}$ and high powers $A^n$ as linear combinations of $I, A, \\dots, A^{n-1}$.')}

${STEPS('Finding Eigenvalues of a Matrix Polynomial (JAM Shortcut)', [
  'Do <strong>not</strong> compute $A^2$ or $A^3$ directly when asked for $\\operatorname{Tr}(f(A))$ or eigenvalues of $f(A)$!',
  'Find $\\lambda_1, \\lambda_2$ of $A$ using $\\operatorname{Tr}(A)$ and $\\det(A)$.',
  'Apply the polynomial to each eigenvalue: $\\mu_i = f(\\lambda_i)$.',
  'Sum them: $\\operatorname{Tr}(f(A)) = \\sum f(\\lambda_i)$, or directly use $\\operatorname{Tr}(A^2) = (\\operatorname{Tr} A)^2 - 2\\det(A)$ for $2\\times 2$ matrices!',
])}

<div class="fig"><svg viewBox="0 0 680 155" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="jmc-v1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="jmc-v2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="jmc-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="664" height="139" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="165" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Before Transformation A</text>
  <line x1="65" y1="120" x2="265" y2="120" stroke="#64748b" stroke-width="1" marker-end="url(#jmc-ax)"/>
  <line x1="95" y1="138" x2="95" y2="38" stroke="#64748b" stroke-width="1" marker-end="url(#jmc-ax)"/>
  <line x1="95" y1="120" x2="175" y2="80" stroke="#2563eb" stroke-width="2.2" marker-end="url(#jmc-v1)"/>
  <text x="180" y="76" font-size="10" font-weight="600" fill="#1d4ed8">v₁ (eigenvector)</text>
  <line x1="95" y1="120" x2="135" y2="62" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jmc-v2)"/>
  <text x="102" y="54" font-size="10" font-weight="600" fill="#b91c1c">v₂ (general)</text>

  <text x="340" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="#334155">── A ──▶</text>
  <text x="340" y="102" text-anchor="middle" font-size="9" fill="#64748b">Av₁ = λ₁v₁</text>

  <text x="515" y="28" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">After Transformation A</text>
  <line x1="400" y1="120" x2="635" y2="120" stroke="#64748b" stroke-width="1" marker-end="url(#jmc-ax)"/>
  <line x1="430" y1="138" x2="430" y2="38" stroke="#64748b" stroke-width="1" marker-end="url(#jmc-ax)"/>
  <line x1="430" y1="120" x2="555" y2="57" stroke="#2563eb" stroke-width="2.5" marker-end="url(#jmc-v1)"/>
  <text x="560" y="54" font-size="10" font-weight="600" fill="#1d4ed8">λ₁v₁ (scaled only)</text>
  <line x1="430" y1="120" x2="540" y2="92" stroke="#dc2626" stroke-width="2.2" marker-end="url(#jmc-v2)"/>
  <text x="544" y="96" font-size="10" font-weight="600" fill="#b91c1c">Av₂ (rotated + scaled)</text>
</svg><div class="fig-cap">Geometric meaning of eigenvalues: eigenvectors stay on their own span and are only scaled by λ; general vectors rotate and scale.</div></div>

<h3 data-sec="Special & Pauli Matrices">3. Hermitian, Unitary, Orthogonal &amp; Pauli Matrices</h3>
${C('Physics uses special matrix classes to encode observables (Hermitian), time evolution and basis changes (Unitary/Orthogonal), and spin-1/2 angular momentum (Pauli matrices).')}

${MATRIX(['Matrix Class', 'Defining Condition', 'Eigenvalues', 'Eigenvectors / Det'], [
  ['Real Symmetric', '$A^T = A$ (real)', 'All <strong>real</strong>', 'Orthogonal for distinct $\\lambda$'],
  ['Skew-Symmetric', '$A^T = -A$ (real)', 'Purely imaginary or $0$', '$\\det(A)=0$ for odd $n$'],
  ['Orthogonal', '$A^T A = I \\iff A^{-1}=A^T$', '$|\\lambda| = 1$ ($e^{i\\phi}$)', '$\\det(A) = \\pm 1$ ($+1$: rotation)'],
  ['Hermitian', '$A^\\dagger = A$', 'All <strong>real</strong>', 'Orthogonal $\\langle v_i|v_j\\rangle=0$'],
  ['Anti-Hermitian', '$A^\\dagger = -A$', 'Purely imaginary or $0$', 'If $H$ Hermitian, $iH$ anti-Hermitian'],
  ['Unitary', '$U^\\dagger U = I \\iff U^{-1}=U^\\dagger$', '$|\\lambda| = 1$ ($e^{i\\phi}$)', '$|\\det(U)| = 1$; preserves norms'],
  ['Normal', '$AA^\\dagger = A^\\dagger A$', 'Any complex', 'Always unitarily diagonalizable'],
])}

${bento(
  span(12, F('Pauli Spin Matrices', '$\\sigma_x=\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix},\\quad \\sigma_y=\\begin{pmatrix}0&-i\\\\i&0\\end{pmatrix},\\quad \\sigma_z=\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$', 'Traceless, Hermitian, Unitary, det = −1, λ = ±1')),
  span(6, F('Product Algebra', '$\\sigma_i\\sigma_j = \\delta_{ij}I + i\\varepsilon_{ijk}\\sigma_k$', 'Encodes both commutator & anticommutator')),
  span(6, F('Commutator &amp; Anticommutator', '$[\\sigma_i,\\sigma_j]=2i\\varepsilon_{ijk}\\sigma_k,\\quad \\{\\sigma_i,\\sigma_j\\}=2\\delta_{ij}I$', 'σᵢ² = I for i = x, y, z')),
)}

${key('A matrix is <strong>both Hermitian and unitary</strong> iff $A^\\dagger = A$ and $A^2 = I$. Its eigenvalues must be real AND have $|\\lambda|=1$, so $\\lambda \\in \\{+1, -1\\}$ only! Pauli matrices $\\sigma_x, \\sigma_y, \\sigma_z$ and the identity $I$ are classic examples.')}
${trap('For a non-Hermitian matrix, left and right eigenvectors differ and eigenvectors need not be orthogonal. Also, $U=e^{iH}$ is unitary whenever $H$ is Hermitian, and $\\det(e^A) = e^{\\operatorname{Tr}(A)}$.')}

<h3 data-sec="Complex Algebra, Polar Form & Loci">4. Complex Algebra, Polar Form, Roots &amp; Loci</h3>
${C('Every complex number $z = x + iy$ has modulus $r = |z| = \\sqrt{x^2+y^2}$, argument $\\theta = \\arg(z) \\in (-\\pi, \\pi]$ (principal value), and polar/Euler representation $z = r(\\cos\\theta + i\\sin\\theta) = re^{i\\theta}$.')}

${bento(
  span(6, F('Conjugate &amp; Modulus', '$\\bar{z}=x-iy,\\quad z\\bar{z}=|z|^2=x^2+y^2$', '$|z_1 z_2|=|z_1||z_2|$, $|z_1/z_2|=|z_1|/|z_2|$')),
  span(6, F('De Moivre Theorem', '$[r(\\cos\\theta+i\\sin\\theta)]^n = r^n(\\cos n\\theta + i\\sin n\\theta)$', 'Exact for all integers n')),
  span(6, F('nth Roots of Unity / z', '$z^{1/n} = r^{1/n} e^{i(\\theta + 2k\\pi)/n},\\quad k=0,\\dots,n-1$', 'n equally spaced points on circle')),
  span(6, F('Vieta Relations (Degree n)', '$\\sum z_i = -\\frac{a_{n-1}}{a_n},\\quad \\prod z_i = (-1)^n\\frac{a_0}{a_n}$', 'Complex roots of real polynomials come in conjugate pairs')),
)}

<div class="fig"><svg viewBox="0 0 680 170" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="jmc-cax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#64748b"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="324" height="154" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="170" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Argand Plane: Polar Form &amp; Conjugate</text>
  <line x1="40" y1="100" x2="295" y2="100" stroke="#64748b" stroke-width="1" marker-end="url(#jmc-cax)"/>
  <line x1="120" y1="150" x2="120" y2="38" stroke="#64748b" stroke-width="1" marker-end="url(#jmc-cax)"/>
  <text x="302" y="103" font-size="9.5" fill="#475569">Re(z)</text>
  <text x="125" y="42" font-size="9.5" fill="#475569">Im(z)</text>
  <line x1="120" y1="100" x2="225" y2="54" stroke="#2563eb" stroke-width="2"/>
  <circle cx="225" cy="54" r="3.5" fill="#2563eb"/>
  <text x="232" y="54" font-size="9.5" font-weight="600" fill="#1d4ed8">z = x + iy = reⁱᶿ</text>
  <line x1="120" y1="100" x2="225" y2="146" stroke="#7c3aed" stroke-width="1.5" stroke-dasharray="4 3"/>
  <circle cx="225" cy="146" r="3.5" fill="#7c3aed"/>
  <text x="232" y="148" font-size="9.5" font-weight="600" fill="#6d28d9">z̄ = x − iy = re⁻ⁱᶿ</text>
  <line x1="225" y1="54" x2="225" y2="146" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 2"/>
  <path d="M 152 100 A 32 32 0 0 0 148 86" fill="none" stroke="#2563eb" stroke-width="1.3"/>
  <text x="156" y="92" font-size="9" fill="#1d4ed8">θ</text>
  <text x="160" y="70" font-size="9" font-weight="600" fill="#1d4ed8">r</text>

  <rect x="348" y="8" width="324" height="154" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="510" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Common Loci: z² + z̄² = 4 (Hyperbola)</text>
  <line x1="380" y1="92" x2="640" y2="92" stroke="#64748b" stroke-width="1" marker-end="url(#jmc-cax)"/>
  <line x1="510" y1="150" x2="510" y2="38" stroke="#64748b" stroke-width="1" marker-end="url(#jmc-cax)"/>
  <line x1="430" y1="146" x2="590" y2="38" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <line x1="430" y1="38" x2="590" y2="146" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3 3"/>
  <path d="M 605 46 Q 535 92 605 138" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <path d="M 415 46 Q 485 92 415 138" fill="none" stroke="#dc2626" stroke-width="2.2"/>
  <circle cx="570" cy="92" r="2.8" fill="#dc2626"/>
  <text x="572" y="106" font-size="8.5" fill="#991b1b">(√2, 0)</text>
  <circle cx="450" cy="92" r="2.8" fill="#dc2626"/>
  <text x="412" y="106" font-size="8.5" fill="#991b1b">(−√2, 0)</text>
  <text x="510" y="146" text-anchor="middle" font-size="9" font-weight="600" fill="#b91c1c">x² − y² = 2 (rectangular hyperbola)</text>
</svg><div class="fig-cap">Left: Polar form and reflection across the real axis for z̄. Right: Substituting z = x + iy into z² + z̄² = 4 yields x² − y² = 2.</div></div>

${T(['Complex Equation', 'Cartesian Locus', 'Quick Geometric Meaning'], [
  ['$|z - z_0| = R$', '$(x-x_0)^2 + (y-y_0)^2 = R^2$', 'Circle, centre $z_0$, radius $R$'],
  ['$|z - z_1| = |z - z_2|$', 'Linear equation in $x,y$', 'Perpendicular bisector of $z_1, z_2$'],
  ['$z^2 + \\bar{z}^2 = c$ ($c>0$)', '$x^2 - y^2 = c/2$', 'Rectangular hyperbola (JAM 2022)'],
  ['$\\operatorname{Re}(z) = c$', '$x = c$', 'Vertical straight line'],
  ['$|z - z_1| + |z - z_2| = 2a$', 'Ellipse ($2a > |z_1-z_2|$)', 'Foci at $z_1, z_2$'],
  ['$\\arg(z - z_0) = \\alpha$', 'Ray from $z_0$', 'Excludes the endpoint $z_0$'],
])}

<h3 data-sec="Analytic Functions, Cauchy-Riemann & Branch Points">5. Analytic Functions, Cauchy–Riemann &amp; Branch Points</h3>
${C('A complex function $f(z) = u(x,y) + iv(x,y)$ is <strong>analytic (holomorphic)</strong> at $z_0$ if it is complex-differentiable in an open neighbourhood around $z_0$. Unlike real calculus, differentiability in $\\mathbb{C}$ is extraordinarily rigid and forces $u, v$ to obey the Cauchy–Riemann (CR) equations.')}

${bento(
  span(6, F('Cartesian CR Equations', '$\\frac{\\partial u}{\\partial x}=\\frac{\\partial v}{\\partial y},\\qquad \\frac{\\partial u}{\\partial y}=-\\frac{\\partial v}{\\partial x}$', 'Also: ∂f/∂z̄ = 0')),
  span(6, F('Polar CR Equations', '$\\frac{\\partial u}{\\partial r}=\\frac{1}{r}\\frac{\\partial v}{\\partial\\theta},\\qquad \\frac{\\partial v}{\\partial r}=-\\frac{1}{r}\\frac{\\partial u}{\\partial\\theta}$', 'Useful for zⁿ, ln(z), √z')),
  span(6, F('Laplace / Harmonicity', '$\\nabla^2 u = 0,\\qquad \\nabla^2 v = 0$', 'u and v are harmonic conjugates')),
  span(6, F('Conformal Jacobian', '$\\left|\\frac{\\partial(u,v)}{\\partial(x,y)}\\right| = |f\'(z)|^2,\\quad \\left|\\frac{\\partial(u,v)}{\\partial(r,\\theta)}\\right| = r|f\'(z)|^2$', 'Extra factor r from polar coords!')),
)}

${VS(
  'Single-Valued Functions',
  ['$e^z, \\sin z, \\cos z, \\sinh z, \\cosh z$, polynomials', 'Entire functions: analytic everywhere in $\\mathbb{C}$', 'No branch points or branch cuts needed'],
  'Multi-Valued Functions &amp; Branch Cuts',
  ['$\\ln z = \\ln r + i(\\theta + 2k\\pi)$, $z^{1/n}$, $z^\\alpha$ ($\\alpha\\notin\\mathbb{Z}$)', '<strong>Branch point:</strong> encircling it does not return $f(z)$ to its starting value (e.g. $z=0, \\infty$ for $\\ln z$)', '<strong>Branch cut:</strong> curve (e.g. negative real axis) removed to make $f(z)$ single-valued &amp; analytic'],
)}

<div class="fig"><svg viewBox="0 0 680 140" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="jmc-bc" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="664" height="124" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="340" y="26" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Branch Point (z = 0) and Principal Branch Cut for ln(z) and √z</text>
  <line x1="120" y1="78" x2="560" y2="78" stroke="#94a3b8" stroke-width="1"/>
  <line x1="340" y1="122" x2="340" y2="34" stroke="#94a3b8" stroke-width="1"/>
  <line x1="120" y1="78" x2="340" y2="78" stroke="#dc2626" stroke-width="3.2" stroke-dasharray="6 4"/>
  <circle cx="340" cy="78" r="5" fill="#dc2626"/>
  <text x="348" y="93" font-size="9.5" font-weight="600" fill="#991b1b">z = 0 (branch point)</text>
  <text x="200" y="66" text-anchor="middle" font-size="9.5" font-weight="600" fill="#b91c1c">Branch cut: θ ∈ (−π, π]</text>
  <path d="M 304 66 A 42 42 0 1 1 304 90" fill="none" stroke="#059669" stroke-width="1.8" marker-end="url(#jmc-bc)"/>
  <text x="455" y="62" font-size="9.5" fill="#065f46">Encircling z = 0 shifts θ → θ + 2π</text>
  <text x="455" y="76" font-size="9.5" fill="#065f46">ln(z) shifts by +2πi</text>
  <text x="455" y="90" font-size="9.5" fill="#065f46">√z flips sign (eⁱπ = −1)</text>
</svg><div class="fig-cap">Principal branch cut along the negative real axis prevents closed loops from encircling the branch point z = 0.</div></div>

${trap('CR equations holding at a point is <strong>necessary</strong> but not sufficient unless the partial derivatives $u_x, u_y, v_x, v_y$ are continuous in a neighbourhood. Also remember the Jacobian chain rule for polar coordinates: $\\frac{\\partial(u,v)}{\\partial(r,\\theta)} = \\frac{\\partial(u,v)}{\\partial(x,y)} \\cdot \\frac{\\partial(x,y)}{\\partial(r,\\theta)} = |f\'(z)|^2 \\cdot r$.')}

<h3 data-sec="Cauchy Integral, Laurent Series & Residues">6. Cauchy Integral, Laurent Series &amp; Residue Theorem</h3>
${C('Contour integration turns complex path integrals around closed curves into pure algebra using singularities inside the contour. This is one of the highest-leverage tools in mathematical physics.')}

${bento(
  span(6, F('Cauchy Integral Theorem', '$\\oint_C f(z)\\,dz = 0$', 'If f(z) analytic inside & on simple closed C')),
  span(6, F('Cauchy Integral Formula', '$f^{(n)}(z_0) = \\frac{n!}{2\\pi i}\\oint_C \\frac{f(z)}{(z-z_0)^{n+1}}\\,dz$', 'z₀ strictly inside CCW contour C')),
  span(6, F('Laurent Series', '$f(z) = \\sum_{n=-\\infty}^{\\infty} a_n(z-z_0)^n$', 'a₋₁ is the residue Res(f, z₀)')),
  span(6, F('Cauchy Residue Theorem', '$\\oint_C f(z)\\,dz = 2\\pi i \\sum_k \\operatorname{Res}(f, z_k)$', 'Sum over isolated singularities inside C')),
)}

${T(['Singularity Type at $z_0$', 'Principal Part ($n<0$)', 'Residue Formula'], [
  ['Removable singularity', 'None (all $a_{-n} = 0$)', '$\\operatorname{Res}(f, z_0) = 0$'],
  ['Simple pole (order 1)', 'Only $a_{-1}/(z-z_0)$', '$\\lim_{z\\to z_0}(z-z_0)f(z)$ or $\\frac{P(z_0)}{Q\'(z_0)}$'],
  ['Pole of order $m$', '$a_{-1},\\dots,a_{-m}$ finite', '$\\frac{1}{(m-1)!}\\lim_{z\\to z_0}\\frac{d^{m-1}}{dz^{m-1}}\\bigl[(z-z_0)^m f(z)\\bigr]$'],
  ['Essential singularity', 'Infinitely many $n<0$ terms', 'Extract $a_{-1}$ directly from Laurent series'],
])}

<div class="fig"><svg viewBox="0 0 680 140" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="jmc-ccw" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="664" height="124" rx="8" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="175" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Closed Contour C with Poles</text>
  <ellipse cx="170" cy="82" rx="105" ry="40" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <path d="M 245 55 L 236 49" stroke="#2563eb" stroke-width="2" marker-end="url(#jmc-ccw)"/>
  <circle cx="135" cy="78" r="4" fill="#dc2626"/>
  <text x="135" y="96" text-anchor="middle" font-size="9" font-weight="600" fill="#991b1b">z₁ (inside)</text>
  <circle cx="205" cy="78" r="4" fill="#dc2626"/>
  <text x="205" y="96" text-anchor="middle" font-size="9" font-weight="600" fill="#991b1b">z₂ (inside)</text>
  <circle cx="305" cy="64" r="4" fill="#64748b"/>
  <text x="305" y="54" text-anchor="middle" font-size="9" fill="#475569">z₃ (outside: skip!)</text>
  <text x="170" y="130" text-anchor="middle" font-size="8.5" fill="#1e40af">CCW orientation: +2πi(Res₁ + Res₂)</text>

  <text x="515" y="26" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Semicircular Contour (Real Integrals)</text>
  <line x1="395" y1="106" x2="640" y2="106" stroke="#475569" stroke-width="1.2"/>
  <path d="M 425 106 A 90 90 0 0 1 605 106" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
  <text x="515" y="39" text-anchor="middle" font-size="8.5" fill="#065f46">Arc C_R → 0 as R → ∞ (Jordan's lemma)</text>
  <circle cx="515" cy="70" r="4" fill="#dc2626"/>
  <text x="515" y="86" text-anchor="middle" font-size="9" font-weight="600" fill="#991b1b">UHP pole (Im z &gt; 0)</text>
  <text x="425" y="120" text-anchor="middle" font-size="8.5" fill="#334155">−R</text>
  <text x="605" y="120" text-anchor="middle" font-size="8.5" fill="#334155">+R</text>
</svg><div class="fig-cap">Left: Residue theorem sums only poles strictly inside C. Right: Upper half-plane (UHP) semicircular contour for improper real integrals.</div></div>

${key('<strong>Standard JAM / Physics Check:</strong> A pole sitting <em>outside</em> the contour contributes 0. A clockwise contour picks up a minus sign: $-2\\pi i \\sum \\operatorname{Res}$.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. Eigenvalues from Trace & Determinant (JAM PH 2026 Q26)',
  'Consider a $2 \\times 2$ matrix $A$ with $\\det(A) = -1$ and $\\operatorname{Tr}(A) = 1$. Find the eigenvalues of $A$.',
  'Using $\\lambda^2 - \\operatorname{Tr}(A)\\lambda + \\det(A) = 0$: $\\lambda^2 - \\lambda - 1 = 0$. By the quadratic formula, $\\lambda = \\frac{1 \\pm \\sqrt{1 + 4}}{2} = \\mathbf{\\frac{1 \\pm \\sqrt{5}}{2}}$ (the golden ratio $\\phi$ and $-1/\\phi$).'
)}

${ex('2. Determinant of Inverse Matrix (JAM PH 2026 Q10)',
  'For $A = \\begin{pmatrix}0&1&1\\\\0&0&1\\\\1&0&0\\end{pmatrix}$, find $\\det(A^{-1})$.',
  'Expand $\\det(A)$ along column 1 (only entry $a_{31}=1$ is non-zero): $\\det(A) = (+1)\\cdot 1\\cdot \\det\\begin{pmatrix}1&1\\\\0&1\\end{pmatrix} = 1\\cdot(1-0) = 1$. Therefore $\\det(A^{-1}) = \\frac{1}{\\det(A)} = \\mathbf{1}$.'
)}

${ex('3. De Moivre Power (JAM PH 2026 Q46, NAT)',
  'Evaluate $(1 - i\\sqrt{3})^3$.',
  'Convert to polar form: $r = \\sqrt{1 + 3} = 2$, $\\theta = -\\frac{\\pi}{3}$. So $1 - i\\sqrt{3} = 2e^{-i\\pi/3}$. Raising to the power 3: $(2e^{-i\\pi/3})^3 = 2^3 e^{-i\\pi} = 8(-1) = \\mathbf{-8}$.'
)}

${ex('4. Sum of Eigenvalues of a Matrix Polynomial (JAM PH 2023 Q55, NAT)',
  'Find $\\lambda_1 + \\lambda_2$ for $B = I + A + A^2$, where $A = \\begin{bmatrix}2 & 1\\\\ -0.5 & 0.5\\end{bmatrix}$.',
  'We only need $\\operatorname{Tr}(B) = \\operatorname{Tr}(I) + \\operatorname{Tr}(A) + \\operatorname{Tr}(A^2)$. Here $\\operatorname{Tr}(A) = 2 + 0.5 = 2.5$ and $\\det(A) = (2)(0.5) - (1)(-0.5) = 1.5$. Using $\\operatorname{Tr}(A^2) = (\\operatorname{Tr} A)^2 - 2\\det(A) = 6.25 - 3 = 3.25$. Hence $\\operatorname{Tr}(B) = 2 + 2.5 + 3.25 = \\mathbf{7.75}$.'
)}

${ex('5. Polar Jacobian of an Analytic Map (JAM PH 2025 Q15)',
  'Given $u(x,y)=\\frac{1}{2}(x^2-y^2)$ and $v(x,y)=xy$, find the Jacobian $\\left|\\frac{\\partial(u,v)}{\\partial(r,\\theta)}\\right|$.',
  'Recognize $f(z) = u + iv = \\frac{1}{2}z^2$, which is analytic with $f\'(z) = z$. Thus $\\left|\\frac{\\partial(u,v)}{\\partial(x,y)}\\right| = |f\'(z)|^2 = |z|^2 = r^2$. Multiplying by the Cartesian-to-polar Jacobian $\\left|\\frac{\\partial(x,y)}{\\partial(r,\\theta)}\\right| = r$ gives $\\mathbf{r^3}$.'
)}

${ex('6. Vieta Product of Remaining Roots (JAM PH 2021 Q41, NAT)',
  'One root of $z^6 - 3z^4 - 16 = 0$ is $z_1 = 2$. Find the product of the other five roots.',
  'By Vieta\'s formula for a monic degree-6 polynomial, $\\prod_{k=1}^6 z_k = (-1)^6\\frac{-16}{1} = -16$. Given $z_1 = 2$, the product of the other five roots is $\\frac{-16}{2} = \\mathbf{-8}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check $2\\times 2$ eigenvalue shortcut: $\\lambda^2 - \\operatorname{Tr}(A)\\lambda + \\det(A) = 0$ and $\\operatorname{Tr}(A^2) = (\\operatorname{Tr} A)^2 - 2\\det(A)$.',
  'Remember $\\det(cA) = c^n \\det(A)$, $\\det(A^{-1}) = 1/\\det(A)$, and $(AB)^{-1} = B^{-1}A^{-1}$.',
  'Verify Hermitian + Unitary $\\iff A^\\dagger = A$ and $A^2 = I \\implies \\lambda \\in \\{\\pm 1\\}$ (e.g. Pauli matrices).',
  'Always convert powers $(a+ib)^n$ into polar form $re^{i\\theta}$ before using De Moivre\'s theorem.',
  'In polar Jacobian problems, never forget the extra factor $r$: $\\partial(u,v)/\\partial(r,\\theta) = r|f\'(z)|^2$.',
  'In residue integrals, sum only over poles strictly <strong>inside</strong> the contour $C$; watch out for CCW ($+$) vs CW ($-$) orientation.',
])}

{{CTA}}`
