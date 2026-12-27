import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision of Matrices & Determinants for IIT JAM MS (45 PYQs, 2016–2026): determinants, rank & Rouché–Capelli, special matrices, vector spaces, eigenvalues, Cayley–Hamilton, and quadratic forms.',
  refs: ['Hoffman & Kunze — Linear Algebra', 'H.S. Kasana / S. Kumaresan — Linear Algebra', 'IIT JAM MS Official PYQs (2016–2026)'],
  scope: 'Matrix algebra, special matrices (symmetric, skew-symmetric, orthogonal, idempotent, nilpotent), determinants, rank, linear systems (Rouché–Capelli), vector spaces & rank-nullity, eigenvalues & diagonalizability, Cayley–Hamilton theorem, quadratic forms & positive definiteness',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '45 (2016–2026): 25 MCQ, 8 MSQ, 12 NAT'],
  ['Weightage', 'Eigen/CH (18), Rank/Systems (15), Algebra (6), Det (3), VS (3)'],
  ['Focus', 'Rank-1 matrices, Rouché–Capelli parameters, orthogonal/skew-symmetric properties, Cayley–Hamilton'],
  ['Traps', 'f(0)=0 does NOT force A singular; AM ≠ GM blocks diagonalization; odd skew-symmetric orthogonal impossible'],
])}

${MAP('Big-Picture Concept Map — Matrices & Determinants in IIT JAM MS', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="11">
  <defs>
    <marker id="jm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="45" width="112" height="58" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="64" y="70" text-anchor="middle" font-weight="700" fill="#1e3a8a">Matrix Algebra</text>
  <text x="64" y="88" text-anchor="middle" font-size="9.5" fill="#334155">Special Types (6 PYQs)</text>

  <line x1="120" y1="62" x2="152" y2="38" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-arr)"/>
  <line x1="120" y1="86" x2="152" y2="112" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-arr)"/>

  <rect x="155" y="10" width="118" height="54" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="214" y="34" text-anchor="middle" font-weight="700" fill="#14532d">Determinants</text>
  <text x="214" y="51" text-anchor="middle" font-size="9.5" fill="#334155">Row Ops &amp; Det (3)</text>

  <rect x="155" y="84" width="118" height="54" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="214" y="108" text-anchor="middle" font-weight="700" fill="#713f12">Rank &amp; RREF</text>
  <text x="214" y="125" text-anchor="middle" font-size="9.5" fill="#334155">Linear Systems (15)</text>

  <line x1="273" y1="111" x2="310" y2="111" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-arr)"/>
  <line x1="273" y1="37" x2="310" y2="55" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-arr)"/>

  <rect x="313" y="84" width="116" height="54" rx="8" fill="#fdf4ff" stroke="#9333ea" stroke-width="1.5"/>
  <text x="371" y="108" text-anchor="middle" font-weight="700" fill="#581c87">Vector Spaces</text>
  <text x="371" y="125" text-anchor="middle" font-size="9.5" fill="#334155">Rank–Nullity (3)</text>

  <rect x="313" y="18" width="152" height="54" rx="8" fill="#fff1f2" stroke="#e11d48" stroke-width="1.5"/>
  <text x="389" y="42" text-anchor="middle" font-weight="700" fill="#881337">Eigenvalues &amp; CH</text>
  <text x="389" y="59" text-anchor="middle" font-size="9.5" fill="#334155">Trace/Det &amp; p(A)=0 (18)</text>

  <line x1="465" y1="45" x2="508" y2="45" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-arr)"/>
  <line x1="429" y1="111" x2="508" y2="75" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-arr)"/>

  <rect x="511" y="26" width="160" height="72" rx="8" fill="#f8fafc" stroke="#0f172a" stroke-width="1.5"/>
  <text x="591" y="50" text-anchor="middle" font-weight="700" fill="#0f172a">Spectral Theorem &amp;</text>
  <text x="591" y="66" text-anchor="middle" font-weight="700" fill="#0f172a">Quadratic Forms</text>
  <text x="591" y="84" text-anchor="middle" font-size="9.5" fill="#475569">PD / PSD / Signature</text>
</svg>`, 'Over 73% of JAM MS matrix questions come from just two clusters: Eigenvalues/Cayley–Hamilton (40%) and Rank/Linear Systems (33%).')}

<h3 data-sec="1. Matrix Algebra & Special Matrices">1. Matrix Algebra &amp; Special Matrices</h3>
${C('Matrix multiplication is associative and distributive, but <b>not commutative</b> ($AB \\neq BA$ in general) and has <b>zero divisors</b> ($AB = 0$ does not imply $A = 0$ or $B = 0$). Reversal rules govern transpose and inverse: $(AB)^T = B^T A^T$ and $(AB)^{-1} = B^{-1}A^{-1}$.')}
${bento(
  span(6, F('Unique Symmetric–Skew Split', '$A = \\frac{1}{2}(A+A^T) + \\frac{1}{2}(A-A^T)$', 'First part symmetric, second skew-symmetric')),
  span(6, F('Trace Properties', '$\\operatorname{tr}(AB)=\\operatorname{tr}(BA),\\; \\operatorname{tr}(A^T)=\\operatorname{tr}(A)$', 'Linear: $\\operatorname{tr}(cA+dB)=c\\operatorname{tr}(A)+d\\operatorname{tr}(B)$')),
)}
${T(
  ['Matrix Type', 'Defining Condition', 'Eigenvalues', 'Key JAM MS Property'],
  [
    ['<b>Symmetric</b>', '$A^T = A$', 'All real', 'Orthogonally diagonalizable; distinct eigenvectors $\\perp$'],
    ['<b>Skew-Symmetric</b>', '$A^T = -A$', '0 or purely imaginary', '$a_{ii}=0$; $X^TAX=0$ for all real $X$; det=0 if $n$ odd'],
    ['<b>Orthogonal</b>', '$A^TA = AA^T = I$', '$|\\lambda| = 1$', '$\\det(A)=\\pm 1$; rows/cols form orthonormal basis'],
    ['<b>Idempotent</b>', '$A^2 = A$', 'Only $0$ or $1$', '$\\operatorname{rank}(A)=\\operatorname{tr}(A)$; diagonalizable'],
    ['<b>Involutory</b>', '$A^2 = I$', 'Only $+1$ or $-1$', '$A^{-1} = A$; diagonalizable'],
    ['<b>Nilpotent</b>', '$A^k = 0$ (some $k\\ge 1$)', 'All $0$', '$\\operatorname{tr}(A)=0$, $\\det(A)=0$; not diag. unless $A=0$'],
    ['<b>Projection (Orth.)</b>', '$A^2=A$ and $A^T=A$', 'Only $0$ or $1$', 'Projects orthogonally onto $C(A)$'],
  ]
)}
${key('If $A$ is <b>skew-symmetric AND orthogonal</b>, then $A^2 = A(-A^T) = -I$, so $\\det(A)^2 = (-1)^n$. Since $\\det(A) \\in \\mathbb{R}$, $(-1)^n = 1 \\implies n$ <b>must be even</b>! (Asked directly in JAM MS 2026 Q16.)')}
${trap('For a real $n\\times n$ matrix, $A^TA$ is always symmetric and positive semidefinite with $\\operatorname{rank}(A^TA) = \\operatorname{rank}(A)$. Never confuse $A^TA$ with $AA^T$ when $A$ is rectangular.')}

<h3 data-sec="2. Determinants & Their Properties">2. Determinants &amp; Their Properties</h3>
${C('The determinant $\\det(A)$ is the unique <b>multilinear, alternating</b> function of the rows (or columns) normalized by $\\det(I)=1$. Geometrically, $|\\det(A)|$ is the signed volume scaling factor of the linear map $x \\mapsto Ax$.')}
${bento(
  span(6, F('Multiplicative &amp; Scalar', '$\\det(AB)=\\det(A)\\det(B),\\; \\det(kA)=k^n\\det(A)$', 'For $n\\times n$ matrices; $\\det(A^{-1})=1/\\det(A)$')),
  span(6, F('Adjugate Identity', '$A\\,\\operatorname{adj}(A)=\\det(A)I_n,\\; \\det(\\operatorname{adj}(A))=\\det(A)^{n-1}$', 'Invertible iff $\\det(A)\\neq 0$')),
)}
${MAP('Determinant Linearity & Geometric Volume Scaling', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10.5">
  <defs>
    <marker id="jm-darr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Unit square -->
  <rect x="35" y="42" width="56" height="56" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="63" y="74" text-anchor="middle" fill="#1e3a8a" font-weight="600">Area = 1</text>
  <text x="63" y="114" text-anchor="middle" fill="#334155">Unit Square (e1, e2)</text>

  <line x1="112" y1="70" x2="178" y2="70" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jm-darr)"/>
  <text x="145" y="60" text-anchor="middle" fill="#1e40af" font-weight="700">Apply A</text>

  <!-- Transformed parallelogram -->
  <polygon points="195,98 282,98 310,36 223,36" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
  <text x="252" y="72" text-anchor="middle" fill="#14532d" font-weight="600">Area = |det A|</text>
  <text x="252" y="114" text-anchor="middle" fill="#334155">Columns (Ae1, Ae2)</text>

  <!-- Row ops box -->
  <rect x="352" y="14" width="312" height="100" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.3"/>
  <text x="368" y="34" font-weight="700" fill="#0f172a">Elementary Row Operations Effect on det(A):</text>
  <text x="368" y="54" fill="#334155">• Swap two rows (R_i ↔ R_j):  det flips sign (−det A)</text>
  <text x="368" y="73" fill="#334155">• Scale one row (c · R_i):       det scales by c (c · det A)</text>
  <text x="368" y="92" fill="#334155">• Add multiple (R_i + kR_j):   det UNCHANGED (det A)</text>
  <text x="368" y="107" fill="#64748b" font-size="9.5">Same rules hold identically for column operations (det Aᵀ = det A)</text>
</svg>`, 'Multilinearity in a single row/column is the key trick in JAM MS 2026 Q52.')}
${bento(
  span(6, F('Block Triangular', '$\\det\\begin{pmatrix}A & B\\\\ 0 & D\\end{pmatrix} = \\det(A)\\det(D)$', 'Holds whenever $A, D$ are square blocks')),
  span(6, F('Vandermonde Determinant', '$\\det[x_i^{j-1}]_{1\\le i,j\\le n} = \\prod_{1\\le i < j\\le n}(x_j - x_i)$', 'Non-zero iff all $x_i$ are distinct')),
)}
${SOURCE('Determinant of a Circulant 3×3 Matrix', 'For $M = \\begin{pmatrix}a & b & c\\\\ c & a & b\\\\ b & c & a\\end{pmatrix}$, eigenvalues are $a+b+c$ and $a+b\\omega+c\\omega^2,\\; a+b\\omega^2+c\\omega$. If $b\\neq c$ (real), the two complex-conjugate roots are non-real, so $M$ has <b>exactly 1 real eigenvalue</b> (JAM MS 2025 Q02).')}

<h3 data-sec="3. Rank & Elementary Row Operations">3. Rank &amp; Elementary Row Operations</h3>
${DEF('Rank of a Matrix', 'For an $m\\times n$ matrix $A$, $\\operatorname{rank}(A)$ equals: (i) the number of non-zero rows in row-echelon form, (ii) the dimension of the column space $C(A)$ = dimension of the row space $C(A^T)$, and (iii) the order of the largest non-vanishing minor.')}
${bento(
  span(6, F('Rank Bounds', '$0 \\le \\operatorname{rank}(A) \\le \\min(m, n)$', 'Elementary row/col ops preserve rank')),
  span(6, F('Product &amp; Sum Inequalities', '$\\operatorname{rank}(AB) \\le \\min(\\operatorname{rank}(A),\\operatorname{rank}(B))$', '$\\operatorname{rank}(A+B) \\le \\operatorname{rank}(A)+\\operatorname{rank}(B)$')),
)}
${bento(
  span(6, F('Sylvester’s Inequality', '$\\operatorname{rank}(AB) \\ge \\operatorname{rank}(A)+\\operatorname{rank}(B)-n$', 'Where $A$ is $m\\times n$ and $B$ is $n\\times p$')),
  span(6, F('Rank-1 Matrix Form', '$A = uv^T \\implies \\operatorname{rank}(A)=1$', 'If $u,v\\neq 0$; eigenvalues: $v^Tu$ and $0$ ($n-1$ times)')),
)}
${key('For any <b>rank-1 matrix</b> $A = uv^T$, $A^2 = (v^Tu)A$, so $\\operatorname{tr}(A) = v^Tu$ and $\\operatorname{tr}(A^2) = (v^Tu)^2 = [\\operatorname{tr}(A)]^2$. This shortcut solves JAM MS 2025 Q41 in 15 seconds!')}
${trap('For a matrix $A$ with non-zero entries, $\\operatorname{rank}(A)$ can still be as small as $1$ (e.g., all rows identical). It does NOT have to be full rank.')}

<h3 data-sec="4. Systems of Linear Equations (Rouché–Capelli)">4. Systems of Linear Equations (Rouché–Capelli)</h3>
${C('Consider a system $AX = B$ of $m$ linear equations in $n$ unknowns, with augmented matrix $[A\\mid B]$. Rouché–Capelli completely classifies all possible solution sets by comparing $\\operatorname{rank}(A)$ and $\\operatorname{rank}([A\\mid B])$.')}

${MAP('Rouché–Capelli Decision Tree for AX = B', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10.5">
  <defs>
    <marker id="jm-rarr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="20" y="50" width="142" height="44" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="91" y="69" text-anchor="middle" font-weight="700" fill="#1e3a8a">Compare Ranks</text>
  <text x="91" y="85" text-anchor="middle" font-size="9.5" fill="#334155">rank(A) vs rank([A|B])</text>

  <line x1="162" y1="60" x2="225" y2="32" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-rarr)"/>
  <line x1="162" y1="84" x2="225" y2="112" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-rarr)"/>

  <rect x="228" y="10" width="150" height="42" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="303" y="29" text-anchor="middle" font-weight="700" fill="#991b1b">rank(A) &lt; rank([A|B])</text>
  <text x="303" y="44" text-anchor="middle" font-size="9.5" fill="#7f1d1d">INCONSISTENT (No Solution)</text>

  <rect x="228" y="92" width="150" height="42" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="303" y="111" text-anchor="middle" font-weight="700" fill="#14532d">rank(A) = rank([A|B]) = r</text>
  <text x="303" y="126" text-anchor="middle" font-size="9.5" fill="#166534">CONSISTENT (≥ 1 Solution)</text>

  <line x1="378" y1="102" x2="442" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-rarr)"/>
  <line x1="378" y1="122" x2="442" y2="122" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-rarr)"/>

  <rect x="445" y="50" width="215" height="40" rx="8" fill="#f0fdf4" stroke="#15803d" stroke-width="1.5"/>
  <text x="552" y="68" text-anchor="middle" font-weight="700" fill="#14532d">r = n (full column rank)</text>
  <text x="552" y="83" text-anchor="middle" font-size="9.5" fill="#334155">UNIQUE solution (0 free vars)</text>

  <rect x="445" y="100" width="215" height="40" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="552" y="118" text-anchor="middle" font-weight="700" fill="#713f12">r &lt; n (underdetermined)</text>
  <text x="552" y="133" text-anchor="middle" font-size="9.5" fill="#334155">∞ solutions (n − r free vars)</text>
</svg>`, 'For homogeneous systems AX = 0, rank(A) = rank([A|0]) automatically, so X = 0 is always a solution.')}

${STEPS('Standard JAM MS Procedure for Parameter Problems (a, b)', [
  'Write the augmented matrix $[A\\mid B]$ and row-reduce to echelon form.',
  'Find the pivot condition where a row becomes $[0\\;0\\;0 \\mid c]$.',
  '<b>No solution:</b> $c \\neq 0$ (last row contradicts $0 = c$).',
  '<b>Infinitely many solutions:</b> $c = 0$ and remaining pivots $r &lt; n$.',
  '<b>Unique solution:</b> $\\det(A) \\neq 0$ (for square $n\\times n$ systems).',
])}
${key('For a homogeneous system $AX = 0$ ($n$ equations, $n$ unknowns): non-trivial solutions exist <b>if and only if</b> $\\det(A) = 0$. The dimension of the solution space is $\\operatorname{nullity}(A) = n - \\operatorname{rank}(A)$.')}

<h3 data-sec="5. Vector Spaces & Four Fundamental Subspaces">5. Vector Spaces &amp; Four Fundamental Subspaces</h3>
${C('A non-empty subset $W$ of a vector space $V$ over $\\mathbb{R}$ is a <b>subspace</b> iff for all $u,v\\in W$ and $\\alpha,\\beta\\in\\mathbb{R}$, $\\alpha u + \\beta v \\in W$. Each linear constraint that is linearly independent reduces the dimension by 1 (e.g., $\\{(x_1,x_2,x_3,x_4)\\in\\mathbb{R}^4 : x_1 = x_2\\}$ has $\\dim = 4 - 1 = 3$, JAM MS 2024 Q43).')}
${bento(
  span(6, F('Rank–Nullity Theorem', '$\\operatorname{rank}(A) + \\operatorname{nullity}(A) = n$', 'For any $m\\times n$ matrix $A$')),
  span(6, F('Subspace Dimension Rule', '$\\dim(U + W) = \\dim U + \\dim W - \\dim(U\\cap W)$', 'Also $\\dim(A(V)) \\le \\dim(V)$ for any linear map $A$')),
)}
${MAP('The Four Fundamental Subspaces of an m × n Matrix A', `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10.5">
  <rect x="18" y="14" width="235" height="112" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.3"/>
  <text x="135" y="32" text-anchor="middle" font-weight="700" fill="#1e3a8a">Domain: ℝⁿ</text>
  <rect x="34" y="44" width="203" height="32" rx="5" fill="#dbeafe" stroke="#3b82f6"/>
  <text x="135" y="64" text-anchor="middle" font-weight="600" fill="#1e40af">Row Space C(Aᵀ)   dim = r</text>
  <rect x="34" y="84" width="203" height="32" rx="5" fill="#e0e7ff" stroke="#6366f1"/>
  <text x="135" y="104" text-anchor="middle" font-weight="600" fill="#312e81">Null Space N(A)   dim = n − r</text>

  <text x="340" y="66" text-anchor="middle" font-weight="700" fill="#0f172a" font-size="12">x ↦ Ax</text>
  <line x1="262" y1="74" x2="418" y2="74" stroke="#0f172a" stroke-width="1.6"/>
  <polygon points="418,74 410,69 410,79" fill="#0f172a"/>
  <text x="340" y="92" text-anchor="middle" font-size="9.5" fill="#475569">C(Aᵀ) ⊥ N(A)   |   C(A) ⊥ N(Aᵀ)</text>

  <rect x="427" y="14" width="235" height="112" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.3"/>
  <text x="544" y="32" text-anchor="middle" font-weight="700" fill="#14532d">Codomain: ℝᵐ</text>
  <rect x="443" y="44" width="203" height="32" rx="5" fill="#dcfce7" stroke="#22c55e"/>
  <text x="544" y="64" text-anchor="middle" font-weight="600" fill="#166534">Column Space C(A)   dim = r</text>
  <rect x="443" y="84" width="203" height="32" rx="5" fill="#d1fae5" stroke="#10b981"/>
  <text x="544" y="104" text-anchor="middle" font-weight="600" fill="#065f46">Left Null N(Aᵀ)   dim = m − r</text>
</svg>`, 'Row space and null space are orthogonal complements in ℝⁿ; column space and left null space are orthogonal complements in ℝᵐ.')}
${trap('For a subspace $V$ of $\\mathbb{R}^n$, we always have $\\dim(A(V)) \\le \\dim(V)$ and $\\dim(A^2(V)) \\le \\dim(A(V))$. Equality holds if and only if $V \\cap N(A) = \\{0\\}$.')}

<h3 data-sec="6. Eigenvalues, Eigenvectors & Diagonalizability">6. Eigenvalues, Eigenvectors &amp; Diagonalizability</h3>
${C('A non-zero vector $v$ is an <b>eigenvector</b> of $A$ with eigenvalue $\\lambda$ if $Av = \\lambda v$, equivalently $\\det(A - \\lambda I) = 0$. This is the single highest-yield subtopic in JAM MS (18 of 45 PYQs).')}
${bento(
  span(6, F('Trace &amp; Determinant Rules', '$\\sum_{i=1}^n \\lambda_i = \\operatorname{tr}(A),\\quad \\prod_{i=1}^n \\lambda_i = \\det(A)$', 'Including algebraic multiplicities')),
  span(6, F('Polynomial Shift', '$\\lambda(p(A)) = p(\\lambda),\\quad \\lambda(A^{-1}) = 1/\\lambda$', 'Same eigenvectors $v$')),
)}
${MAP('Geometric Action of Eigenvalues & Eigenvectors', `<svg viewBox="0 0 680 124" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10.5">
  <defs>
    <marker id="jm-earr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#e11d48"/>
    </marker>
    <marker id="jm-eblue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <!-- Left: Real eigen-directions -->
  <rect x="16" y="10" width="310" height="104" rx="8" fill="#f8fafc" stroke="#cbd5e1"/>
  <line x1="80" y1="90" x2="155" y2="55" stroke="#2563eb" stroke-width="2" marker-end="url(#jm-eblue)"/>
  <line x1="80" y1="90" x2="228" y2="21" stroke="#2563eb" stroke-width="1.6" stroke-dasharray="4,3" marker-end="url(#jm-eblue)"/>
  <text x="115" y="60" fill="#1e40af" font-weight="600">v₁</text>
  <text x="200" y="28" fill="#1e40af" font-weight="600">Av₁ = λ₁v₁ (stretched)</text>
  <line x1="80" y1="90" x2="145" y2="90" stroke="#e11d48" stroke-width="2" marker-end="url(#jm-earr)"/>
  <line x1="80" y1="90" x2="45" y2="90" stroke="#e11d48" stroke-width="1.6" stroke-dasharray="4,3" marker-end="url(#jm-earr)"/>
  <text x="58" y="81" fill="#9f1239" font-size="9.5">λ₂ &lt; 0</text>
  <text x="171" y="104" text-anchor="middle" fill="#334155" font-size="9.5">Real eigenvalues stretch/flip along invariant lines</text>

  <!-- Right: Diagonalization -->
  <rect x="352" y="10" width="312" height="104" rx="8" fill="#fff1f2" stroke="#fda4af"/>
  <text x="508" y="34" text-anchor="middle" font-weight="700" fill="#881337">Diagonalizability Test (A = PDP⁻¹)</text>
  <text x="372" y="56" fill="#334155">1. Distinct eigenvalues ⇒ ALWAYS diagonalizable</text>
  <text x="372" y="75" fill="#334155">2. Real symmetric A ⇒ ALWAYS orthogonally diag.</text>
  <text x="372" y="94" fill="#334155">3. General A: diag. ⇔ GM(λ) = AM(λ) for every λ</text>
</svg>`, 'AM(λ) = multiplicity of λ in det(A−λI)=0; GM(λ) = nullity(A−λI) = number of linearly independent eigenvectors for λ.')}
${VS('Diagonalizable vs Non-Diagonalizable',
  '<b>Diagonalizable ($A=PDP^{-1}$):</b><br>• $A^k = PD^kP^{-1}$<br>• $\\operatorname{GM}(\\lambda)=\\operatorname{AM}(\\lambda)$ for all $\\lambda$<br>• All real symmetric, orthogonal (over $\\mathbb{C}$), idempotent, involutory matrices',
  '<b>Not Diagonalizable:</b><br>• Missing eigenvectors: $\\operatorname{GM}(\\lambda) &lt; \\operatorname{AM}(\\lambda)$<br>• Example: $\\begin{pmatrix}1 & 1\\\\ 0 & 1\\end{pmatrix}$ has $\\lambda=1$ with $\\operatorname{AM}=2, \\operatorname{GM}=1$<br>• Non-zero nilpotent matrices are NEVER diagonalizable'
)}

<h3 data-sec="7. Cayley–Hamilton Theorem & Minimal Polynomial">7. Cayley–Hamilton Theorem &amp; Minimal Polynomial</h3>
${DEF('Cayley–Hamilton Theorem', 'Every $n\\times n$ square matrix $A$ satisfies its own characteristic polynomial $p(\\lambda) = \\det(\\lambda I - A) = \\lambda^n + c_{n-1}\\lambda^{n-1} + \\cdots + c_1\\lambda + c_0$, i.e., $p(A) = 0$.')}
${bento(
  span(6, F('2×2 Characteristic Eq.', '$\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$', 'Quickest formula for $2\\times 2$ matrices')),
  span(6, F('Inverse via C–H', '$A^{-1} = -\\frac{1}{c_0}(A^{n-1} + c_{n-1}A^{n-2} + \\cdots + c_1 I)$', 'Valid whenever $c_0 = (-1)^n\\det(A) \\neq 0$')),
)}
${trap('<b>Classic JAM MS 2025 Q16 Trap:</b> Suppose $f(A) = 0$ for some polynomial $f$ of degree $n$.<br>• If $f(0) \\neq 0$, then $A$ IS <b>necessarily nonsingular</b> (since we can factor $A(\\cdots) = -f(0)I$).<br>• If $f(0) = 0$, $A$ is <b>NOT necessarily singular</b>! Counterexample: $A = I_2$ satisfies $f(x) = x(x-1) = 0$ with $f(0)=0$, yet $I_2$ is invertible.')}

<h3 data-sec="8. Quadratic Forms & Positive Definiteness">8. Quadratic Forms &amp; Positive Definiteness</h3>
${C('A real quadratic form $Q(x) = x^TAx$ is always uniquely represented by a <b>symmetric</b> matrix $A$ (replace $a_{ij}$ by $\\frac{1}{2}(a_{ij}+a_{ji})$). Definiteness is determined by the signs of eigenvalues OR Sylvester’s leading principal minors $\\Delta_k$.')}
${T(
  ['Definiteness', 'Condition on Q(x) (x ≠ 0)', 'Eigenvalues λᵢ', 'Leading Principal Minors Δₖ'],
  [
    ['<b>Positive Definite (PD)</b>', '$x^TAx &gt; 0$', 'All $\\lambda_i &gt; 0$', 'All $\\Delta_k &gt; 0$ ($k=1,\\dots,n$)'],
    ['<b>Positive Semidefinite (PSD)</b>', '$x^TAx \\ge 0$', 'All $\\lambda_i \\ge 0$', 'All principal minors $\\ge 0$'],
    ['<b>Negative Definite (ND)</b>', '$x^TAx &lt; 0$', 'All $\\lambda_i &lt; 0$', '$(-1)^k\\Delta_k &gt; 0$ ($- , + , - , \\dots$)'],
    ['<b>Indefinite</b>', 'Takes both $+$ and $-$', 'Both $+$ and $-$', 'Neither PD nor ND'],
  ]
)}
${MAP('Geometric Level Curves Q(x, y) = c for 2×2 Symmetric Matrices', `<svg viewBox="0 0 680 118" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui,sans-serif" font-size="10.5">
  <!-- PD -->
  <rect x="16" y="8" width="204" height="102" rx="8" fill="#f0fdf4" stroke="#16a34a"/>
  <ellipse cx="118" cy="54" rx="54" ry="26" fill="none" stroke="#15803d" stroke-width="1.8" transform="rotate(-18 118 54)"/>
  <ellipse cx="118" cy="54" rx="30" ry="14" fill="none" stroke="#22c55e" stroke-width="1.4" transform="rotate(-18 118 54)"/>
  <text x="118" y="98" text-anchor="middle" font-weight="700" fill="#14532d">PD: Bowl (Ellipses)</text>
  <!-- PSD -->
  <rect x="238" y="8" width="204" height="102" rx="8" fill="#fefce8" stroke="#ca8a04"/>
  <line x1="274" y1="36" x2="406" y2="36" stroke="#a16207" stroke-width="1.6"/>
  <line x1="274" y1="54" x2="406" y2="54" stroke="#ca8a04" stroke-width="2" stroke-dasharray="4,3"/>
  <line x1="274" y1="72" x2="406" y2="72" stroke="#a16207" stroke-width="1.6"/>
  <text x="340" y="98" text-anchor="middle" font-weight="700" fill="#713f12">PSD: Trough (λ₂ = 0)</text>
  <!-- Indefinite -->
  <rect x="460" y="8" width="204" height="102" rx="8" fill="#fef2f2" stroke="#dc2626"/>
  <path d="M 498 22 Q 562 52 626 22" fill="none" stroke="#b91c1c" stroke-width="1.7"/>
  <path d="M 498 84 Q 562 54 626 84" fill="none" stroke="#b91c1c" stroke-width="1.7"/>
  <text x="562" y="98" text-anchor="middle" font-weight="700" fill="#991b1b">Indefinite: Saddle (Hyperbolas)</text>
</svg>`, 'For any 2×2 real symmetric A with tr(A)=6, det(A)=5 (JAM MS 2026 Q03), eigenvalues are 5 and 1, so A is positive definite.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. [JAM MS 2026 Q52 | NAT] Determinant Linearity',
  'Let $A = \\begin{bmatrix}a & 3d & 3\\\\ b & 3e & -2\\\\ c & 3f & 1\\end{bmatrix}$, $B = \\begin{bmatrix}a & b & c\\\\ 1 & -3 & 5\\\\ 2d & 2e & 2f\\end{bmatrix}$, $C = \\begin{bmatrix}a & b & c\\\\ d & e & f\\\\ -1 & -4 & 9\\end{bmatrix}$. If $\\det(A) = \\alpha$, $\\det(B) = \\beta$, relate $\\det(C)$ using $D_1 = \\det\\begin{bmatrix}a & b & c\\\\ d & e & f\\\\ 3 & -2 & 1\\end{bmatrix}$.',
  'Transpose $A$ (same det) and pull $3$ from row 2: $\\det(A) = 3\\det\\begin{bmatrix}a & b & c\\\\ d & e & f\\\\ 3 & -2 & 1\\end{bmatrix}$. For $B$, swap rows 2 &amp; 3 ($-$ sign) and pull $2$ from row 2: $\\det(B) = -2\\det\\begin{bmatrix}a & b & c\\\\ d & e & f\\\\ 1 & -3 & 5\\end{bmatrix}$. By multilinearity in row 3, express $(-1, -4, 9)$ as a linear combination of $(3,-2,1)$ and $(1,-3,5)$ to read off $\\det(C)$ directly. <i>Ans: 14</i>'
)}

${ex('2. [JAM MS 2026 Q42 | NAT] Infinitely Many Solutions (Rouché–Capelli)',
  'The system $x+y+z=1,\\; x+2y-z=b,\\; ax+7y+z=b+1$ has infinitely many solutions. Find $a+b$.',
  'Row-reduce $[A\\mid B]$: $R_2\\leftarrow R_2-R_1$ gives $(0, 1, -2 \\mid b-1)$; $R_3\\leftarrow R_3-aR_1$ gives $(0, 7-a, 1-a \\mid b+1-a)$. Now eliminate row 3 with $R_3\\leftarrow R_3-(7-a)R_2$: pivot entry $= (1-a)+2(7-a) = 15 - 3a$. For infinite solutions, set $15 - 3a = 0 \\implies a = 5$. Then the RHS of row 3 is $(b+1-5) - 2(b-1) = -b - 2 = 0 \\implies b = -2$. Thus $a + b = 5 + (-2) = \\mathbf{3}$.'
)}

${ex('3. [JAM MS 2026 Q16 | MCQ] Skew-Symmetric & Orthogonal',
  'Statement P: If $A$ is real skew-symmetric, then $X^TAX = 0$ for every $n\\times 1$ real $X$. Statement Q: If $A$ is real skew-symmetric and orthogonal, then $n$ is even. Which are true?',
  'For P: $X^TAX$ is a $1\\times 1$ scalar, so $(X^TAX) = (X^TAX)^T = X^TA^TX = -X^TAX \\implies 2X^TAX = 0 \\implies X^TAX = 0$. So <b>P is TRUE</b>. For Q: $A^T=-A$ and $A^TA=I \\implies \\det(A)=\\det(A^T)=\\det(-A)=(-1)^n\\det(A)$. Since $\\det(A)=\\pm 1\\neq 0$, we must have $(-1)^n = 1$, so $n$ is even. So <b>Q is TRUE</b>. <b>Both P and Q are true.</b>'
)}

${ex('4. [JAM MS 2025 Q41 | NAT] Rank-1 Matrix Characteristic Polynomial',
  'Let $A$ be a $7\\times 7$ real matrix with $\\operatorname{rank}(A) = 1$ and $\\operatorname{tr}(A^2) = 2025$. If $p(x) = \\sum_{n=0}^{7} a_n x^n$ is the characteristic polynomial of $A$, find $\\sum_{n=0}^7 |a_n|$.',
  'Since $\\operatorname{rank}(A)=1$, $A$ has six eigenvalues equal to $0$ and one eigenvalue $\\lambda$. Thus $\\operatorname{tr}(A^2) = \\lambda^2 = 2025 \\implies \\lambda = \\pm 45$. The characteristic polynomial is $p(x) = x^6(x - \\lambda) = x^7 - \\lambda x^6$. Therefore $|a_7| = 1$, $|a_6| = |\\lambda| = 45$, and all other $a_n = 0$. Hence $\\sum_{n=0}^7 |a_n| = 1 + 45 = \\mathbf{46}$.'
)}

${ex('5. [JAM MS 2025 Q16 | MCQ] Cayley–Hamilton Singularity Trap',
  'Let $f$ be a real polynomial of degree $n$ and $A$ an $n\\times n$ real matrix with $f(A)=0$. (I) If $f(0)\\neq 0$, then $A$ is necessarily nonsingular. (II) If $f(0)=0$, then $A$ is necessarily singular.',
  'Write $f(x) = c_nx^n + \\cdots + c_1x + c_0$ with $c_0 = f(0)$. For (I): $A(c_nA^{n-1}+\\cdots+c_1I) = -c_0I$. Since $c_0\\neq 0$, $A^{-1} = -\\frac{1}{c_0}(c_nA^{n-1}+\\cdots+c_1I)$ exists, so <b>(I) is TRUE</b>. For (II): take $A = I_2$ and $f(x) = x(x-1)$. Then $f(A)=0$ and $f(0)=0$, yet $I_2$ is nonsingular! So <b>(II) is FALSE</b>.'
)}

${ex('6. [JAM MS 2024 Q53 | NAT] Orthogonal Matrix Entry Determination',
  'For $a \\le 0$, $b\\in\\mathbb{R}$, let $A = \\begin{pmatrix}0 & a & b\\\\ -1/\\sqrt{2} & 1/\\sqrt{6} & 1/\\sqrt{3}\\\\ 1/\\sqrt{2} & 1/\\sqrt{6} & 1/\\sqrt{3}\\end{pmatrix}$ be orthogonal. Find $a\\sqrt{6} + 4b\\sqrt{3}$.',
  'Orthogonality of columns gives $a^2 + 1/6 + 1/6 = 1 \\implies a^2 = 2/3$. Since $a \\le 0$, $a = -\\sqrt{2/3} = -2/\\sqrt{6}$, so $a\\sqrt{6} = -2$. For column 3: $b^2 + 1/3 + 1/3 = 1 \\implies b^2 = 1/3 \\implies b = \\pm 1/\\sqrt{3}$. Orthogonality of col 2 and col 3: $ab + 1/\\sqrt{18} + 1/\\sqrt{18} = 0 \\implies ab = -2/(3\\sqrt{2}) &lt; 0$. Since $a &lt; 0$, we must have $b &gt; 0$, so $b = +1/\\sqrt{3}$ and $b\\sqrt{3} = 1$. Therefore $a\\sqrt{6} + 4b\\sqrt{3} = -2 + 4(1) = \\mathbf{2}$.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  '<b>Rank-1 shortcut:</b> $\\operatorname{rank}(A)=1 \\implies$ eigenvalues are $\\operatorname{tr}(A)$ and $0$ ($n-1$ times); $\\operatorname{tr}(A^2) = (\\operatorname{tr} A)^2$.',
  '<b>Rouché–Capelli:</b> Consistent $\\iff \\operatorname{rank}(A) = \\operatorname{rank}([A\\mid B])$; unique iff equal to $n$.',
  '<b>Skew-symmetric:</b> Diagonal $=0$, $X^TAX=0$, singular if $n$ odd; if also orthogonal, $n$ is even.',
  '<b>Orthogonal:</b> Check BOTH unit norm of columns/rows AND pairwise zero dot products (to fix the sign!).',
  '<b>Cayley–Hamilton:</b> $f(0)\\neq 0 \\implies A$ nonsingular; $f(0)=0$ tells you NOTHING about invertibility.',
  '<b>Symmetric &amp; PD:</b> Real symmetric matrices always have real eigenvalues and orthogonal eigenvectors; check $\\Delta_k &gt; 0$ for PD.',
  '<b>Dimension rule:</b> Each independent linear constraint drops $\\dim(\\mathbb{R}^n)$ by 1; $\\operatorname{rank}(A)+\\operatorname{nullity}(A)=n$.',
])}
{{CTA}}`
