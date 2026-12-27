import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Determinants, rank & nullity, Rouché–Capelli systems, special matrix families, eigenvalues, Cayley–Hamilton, minimal polynomial, diagonalizability, and the spectral theorem.',
  refs: ['Hoffman & Kunze, Linear Algebra', 'Friedberg, Insel & Spence, Linear Algebra', 'IIT JAM MA PYQs (2016–2026)'],
  scope: 'Determinants & cofactors · Rank, nullity & inverse · Linear systems & Rouché–Capelli · Symmetric/skew-symmetric/orthogonal/Hermitian/unitary/normal matrices · Eigenvalues & eigenvectors · Cayley–Hamilton & minimal polynomial · Diagonalizability & spectral theorem',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '48 (2016–2026)'],
  ['Weightage', '26 MCQ · 16 NAT · 6 MSQ'],
  ['Focus', 'Eigenvalues (22) · Rank/Inv (17) · Systems (9)'],
  ['Traps', 'det(cof) = det(A)ⁿ⁻¹ · N(A) ∩ R(Aᵀ) ≠ {0} over ℂ · AM vs GM'],
])}

${MAP('Big-Picture Concept Map — Matrices & Linear Systems', `<svg viewBox="0 0 680 148" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="jm-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="8" y="20" width="116" height="48" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
  <text x="66" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Determinants</text>
  <text x="66" y="56" text-anchor="middle" font-size="9.5" fill="#1e40af">adj(A), cof(A), A⁻¹</text>

  <line x1="124" y1="44" x2="146" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#jm-arr)"/>

  <rect x="148" y="20" width="116" height="48" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
  <text x="206" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Rank &amp; Nullity</text>
  <text x="206" y="56" text-anchor="middle" font-size="9.5" fill="#166534">r(A) + ν(A) = n</text>

  <line x1="264" y1="44" x2="286" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#jm-arr)"/>

  <rect x="288" y="20" width="118" height="48" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
  <text x="347" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Linear Systems</text>
  <text x="347" y="56" text-anchor="middle" font-size="9.5" fill="#854d0e">Rouché–Capelli</text>

  <line x1="406" y1="44" x2="428" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#jm-arr)"/>

  <rect x="430" y="20" width="116" height="48" rx="8" fill="#faf5ff" stroke="#a855f7" stroke-width="1.5"/>
  <text x="488" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">Eigenvalues</text>
  <text x="488" y="56" text-anchor="middle" font-size="9.5" fill="#6b21a8">p(λ), m(λ), C–H</text>

  <line x1="546" y1="44" x2="568" y2="44" stroke="#475569" stroke-width="1.5" marker-end="url(#jm-arr)"/>

  <rect x="570" y="20" width="102" height="48" rx="8" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.5"/>
  <text x="621" y="40" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">Spectral</text>
  <text x="621" y="56" text-anchor="middle" font-size="9.5" fill="#9f1239">Diag &amp; PSD</text>

  <rect x="95" y="90" width="210" height="42" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="200" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">Special Matrix Families</text>
  <text x="200" y="123" text-anchor="middle" font-size="9.5" fill="#475569">Sym · Skew · Orth · Herm · Unit · Normal</text>

  <rect x="375" y="90" width="210" height="42" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="480" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#334155">High-Yield JAM Tricks</text>
  <text x="480" y="123" text-anchor="middle" font-size="9.5" fill="#475569">tr(A) = Σλᵢ · det(A) = Πλᵢ · Rank-1</text>

  <line x1="206" y1="68" x2="206" y2="90" stroke="#64748b" stroke-width="1.2" marker-end="url(#jm-arr)"/>
  <line x1="305" y1="111" x2="375" y2="111" stroke="#64748b" stroke-width="1.2" marker-end="url(#jm-arr)"/>
  <line x1="488" y1="90" x2="488" y2="68" stroke="#64748b" stroke-width="1.2" marker-end="url(#jm-arr)"/>
</svg>`, 'Every JAM MA matrix problem connects rank, linear systems, special families, and eigenvalues.')}

<h3 data-sec="Determinants, Cofactors & Inverse">1. Determinants, Cofactors, Adjugate &amp; Inverse</h3>
${C('For an $n \\times n$ matrix $A$ over $\\mathbb{F} \\in \\{\\mathbb{R}, \\mathbb{C}\\}$, the determinant is the unique alternating multilinear functional of the rows/columns with $\\det(I_n) = 1$. It governs invertibility ($A$ is invertible $\\iff \\det(A) \\neq 0$), volume scaling, and the cofactor/adjugate formulas.')}

${bento(
  span(6, F('Multiplicativity & Scaling', '$\\det(AB) = \\det(A)\\det(B),\\quad \\det(kA) = k^n \\det(A)$', 'For A, B of order n × n')),
  span(6, F('Adjugate Identity', '$A\\,\\mathrm{adj}(A) = \\mathrm{adj}(A)\\,A = \\det(A)\\,I_n$', 'adj(A) = (cof(A))ᵀ')),
  span(6, F('Determinant of Adjugate & Cofactor', '$\\det(\\mathrm{adj}(A)) = \\det(\\mathrm{cof}(A)) = (\\det A)^{n-1}$', 'Valid for all n ≥ 2')),
  span(6, F('Double Adjugate', '$\\det(\\mathrm{adj}(\\mathrm{adj}(A))) = (\\det A)^{(n-1)^2}$', 'adj(adj(A)) = (det A)ⁿ⁻² A')),
  span(12, F('Block Triangular Determinant', '$\\det\\begin{pmatrix} A & B \\\\ 0 & D \\end{pmatrix} = \\det(A)\\det(D)$', 'For square blocks A (p×p) and D (q×q); fails if 0 is replaced by arbitrary C')),
)}

${T(['Elementary Operation', 'Effect on $\\det(A)$', 'Effect on $\\mathrm{rank}(A)$', 'Matrix Equivalent'], [
  ['Swap two rows/cols ($R_i \\leftrightarrow R_j$)', 'Multiplies by $-1$', 'Unchanged', 'Permutation matrix $P$ ($\det P = \\pm 1$)'],
  ['Scale row/col by $k \\neq 0$ ($R_i \\to kR_i$)', 'Multiplies by $k$', 'Unchanged', 'Diagonal matrix with one $k$'],
  ['Add multiple of row/col ($R_i \\to R_i + cR_j$)', 'Unchanged', 'Unchanged', 'Shear matrix ($\det = 1$)'],
])}

<div class="fig-wrap">
  <svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="jm-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>
    <rect x="14" y="28" width="124" height="58" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="76" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Matrix A (n×n)</text>
    <text x="76" y="69" text-anchor="middle" font-size="10" fill="#1e40af">det(A) = d</text>

    <line x1="138" y1="57" x2="180" y2="57" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jm-arr2)"/>
    <text x="159" y="48" text-anchor="middle" font-size="9" fill="#1d4ed8">cofactor</text>

    <rect x="184" y="28" width="136" height="58" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
    <text x="252" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Q = cof(A)</text>
    <text x="252" y="69" text-anchor="middle" font-size="10" fill="#166534">det(Q) = d^(n−1)</text>

    <line x1="320" y1="57" x2="362" y2="57" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jm-arr2)"/>
    <text x="341" y="48" text-anchor="middle" font-size="9" fill="#1d4ed8">transpose</text>

    <rect x="366" y="28" width="136" height="58" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
    <text x="434" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">adj(A) = Qᵀ</text>
    <text x="434" y="69" text-anchor="middle" font-size="10" fill="#854d0e">det(adj A) = d^(n−1)</text>

    <line x1="502" y1="57" x2="544" y2="57" stroke="#2563eb" stroke-width="1.6" marker-end="url(#jm-arr2)"/>
    <text x="523" y="48" text-anchor="middle" font-size="9" fill="#1d4ed8">÷ d (d≠0)</text>

    <rect x="548" y="28" width="118" height="58" rx="8" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.5"/>
    <text x="607" y="51" text-anchor="middle" font-size="11" font-weight="700" fill="#881337">A⁻¹ = adj(A)/d</text>
    <text x="607" y="69" text-anchor="middle" font-size="10" fill="#9f1239">det(A⁻¹) = d⁻¹</text>

    <text x="340" y="108" text-anchor="middle" font-size="9.5" fill="#475569">Rank of adj(A):  r(A) = n ⇒ r(adj A) = n  |  r(A) = n−1 ⇒ r(adj A) = 1  |  r(A) ≤ n−2 ⇒ adj(A) = 0</text>
  </svg>
</div>

${key('For any permutation $\\sigma \\in S_n$, permuting the columns of $A$ by $\\sigma$ gives $A_\\sigma = AP_\\sigma$, so $\\det(A_\\sigma) = \\mathrm{sgn}(\\sigma)\\det(A)$. For a 3-cycle $(1\\;2\\;3)$, $\\mathrm{sgn}(\\sigma) = +1$, so $\\det(A_\\sigma) = \\det(A)$.')}
${trap('In JAM 2026 Q50, $Q$ is the matrix of <b>cofactors</b> (not adjugate), and $A$ is $5\\times 5$ with $\\det(A)=2$. Since transpose preserves determinant, $\\det(Q) = \\det(\\mathrm{adj}(A)) = 2^{5-1} = 16$, NOT $2^5 = 32$ and NOT $1/2$.')}

<h3 data-sec="Rank, Nullity & Sylvester">2. Rank, Nullity &amp; Sylvester’s Inequality</h3>
${C('For $A \\in M_{m\\times n}(\\mathbb{F})$, $\\mathrm{rank}(A) = \\dim(\\mathrm{row}(A)) = \\dim(\\mathrm{col}(A)) = $ order of the largest non-vanishing minor = number of pivots in RREF. The nullity is $\\nu(A) = \\dim(\\ker A)$.')}

${bento(
  span(6, F('Rank–Nullity Theorem', '$\\mathrm{rank}(A) + \\mathrm{nullity}(A) = n$', 'n = number of columns of A')),
  span(6, F('Sylvester’s Rank Inequality', '$\\mathrm{rank}(A) + \\mathrm{rank}(B) - n \\le \\mathrm{rank}(AB) \\le \\min(r(A), r(B))$', 'A is m×n, B is n×p')),
  span(6, F('Subadditivity & Transpose', '$r(A + B) \\le r(A) + r(B),\\quad r(A) = r(A^T) = r(A^\\ast)$', 'Over ℝ: r(AᵀA) = r(A) = r(AAᵀ)')),
  span(6, F('Product = 0 Condition', '$AB = 0 \\implies r(A) + r(B) \\le n$', 'Since col(B) ⊆ ker(A)')),
)}

${DEF('Four Fundamental Subspaces (Real vs Complex)', 'For $A \\in M_{m\\times n}(\\mathbb{R})$: $\\ker(A) = (\\mathrm{row}(A))^\\perp$ and $\\ker(A^T) = (\\mathrm{col}(A))^\\perp$. <b>Over $\\mathbb{C}$</b>, orthogonality uses the <b>Hermitian</b> inner product $\\langle u, v\\rangle = v^\\ast u$, so $\\ker(A) = (\\mathrm{row}(A^\\ast))^\\perp$, NOT $(\\mathrm{row}(A))^\\perp$! Thus $\\ker(A) \\cap \\mathrm{col}(A^T)$ can be <b>non-trivial</b> over $\\mathbb{C}$.')}

${trap('Over $\\mathbb{R}$, $A^TA = 0 \\implies A = 0$ and $\\mathrm{rank}(A^TA) = \\mathrm{rank}(A)$. Over $\\mathbb{C}$, this FAILS: take $A = \\begin{pmatrix} 1 & i \\end{pmatrix}$, then $A^TA = (1 + i^2) = (0)$ even though $A \\neq 0$! Over $\\mathbb{C}$, use $A^\\ast A$.')}

<h3 data-sec="Linear Systems & Rouché–Capelli">3. Systems of Linear Equations &amp; Rouché–Capelli</h3>
${C('Consider the linear system $Ax = b$, where $A \\in M_{m\\times n}(\\mathbb{F})$, $x \\in \\mathbb{F}^n$, and $b \\in \\mathbb{F}^m$. Let $[A \\mid b]$ be the augmented matrix.')}

<div class="fig-wrap">
  <svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="jm-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="220" y="8" width="240" height="36" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="340" y="30" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Compare r(A) and r([A | b])</text>

    <line x1="270" y1="44" x2="120" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-arr3)"/>
    <line x1="340" y1="44" x2="340" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-arr3)"/>
    <line x1="410" y1="44" x2="560" y2="74" stroke="#475569" stroke-width="1.4" marker-end="url(#jm-arr3)"/>

    <rect x="20" y="78" width="200" height="62" rx="8" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.5"/>
    <text x="120" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#881337">r(A) &lt; r([A | b])</text>
    <text x="120" y="116" text-anchor="middle" font-size="10" fill="#9f1239">INCONSISTENT</text>
    <text x="120" y="131" text-anchor="middle" font-size="9.2" fill="#be123c">No solution (0 = c, c ≠ 0)</text>

    <rect x="240" y="78" width="200" height="62" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
    <text x="340" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">r(A) = r([A | b]) = n</text>
    <text x="340" y="116" text-anchor="middle" font-size="10" fill="#166534">UNIQUE SOLUTION</text>
    <text x="340" y="131" text-anchor="middle" font-size="9.2" fill="#15803d">0 free variables; ker(A) = {0}</text>

    <rect x="460" y="78" width="200" height="62" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
    <text x="560" y="99" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">r(A) = r([A | b]) &lt; n</text>
    <text x="560" y="116" text-anchor="middle" font-size="10" fill="#854d0e">INFINITELY MANY</text>
    <text x="560" y="131" text-anchor="middle" font-size="9.2" fill="#a16207">n − r free vars (affine space)</text>
  </svg>
</div>

${key('<b>Affine Structure of Solutions:</b> If $x_1, x_2$ are solutions of $Ax = b$, then any <b>affine combination</b> $tx_1 + (1-t)x_2$ (sum of coefficients $= 1$) is also a solution! In contrast, $x_1 + x_2$ is NOT a solution when $b \\neq 0$ (since $A(x_1+x_2) = 2b$).')}
${VS('Homogeneous ($Ax = 0$)', 'Always consistent ($x = 0$ is trivial solution). Solution set is a vector subspace $\\ker(A)$ of dimension $n - r(A)$. Non-trivial solution exists $\\iff r(A) < n$ (for square $A$: $\\det A = 0$).', 'Non-homogeneous ($Ax = b,\\, b \\neq 0$)', 'May be inconsistent. If consistent, solution set is $x_p + \\ker(A)$ — an <b>affine subspace</b> (not through origin). Sum of solutions is NOT a solution.')}

<h3 data-sec="Special Matrix Families">4. Special Real &amp; Complex Matrix Families</h3>
${MATRIX(['Family', 'Defining Condition', 'Eigenvalues $\\lambda$', 'Diagonalizable? / Notes'], [
  ['Symmetric ($\\mathbb{R}$)', '$A^T = A$', 'All real ($\\lambda \\in \\mathbb{R}$)', 'Always orthogonally diag.: $A = QDQ^T$'],
  ['Skew-Symmetric ($\\mathbb{R}$)', '$A^T = -A$', '$0$ or purely imaginary', 'Diag. over $\\mathbb{C}$; $a_{ii}=0$; odd $n \\Rightarrow \\det A=0$'],
  ['Orthogonal ($\\mathbb{R}$)', '$A^TA = AA^T = I$', '$|\\lambda| = 1$ (on unit circle)', '$\\det A = \\pm 1$; preserves $\\|x\\|_2$ &amp; angles'],
  ['Hermitian ($\\mathbb{C}$)', '$A^\\ast = A$', 'All real ($\\lambda \\in \\mathbb{R}$)', 'Always unitarily diag.: $A = UDU^\\ast$'],
  ['Skew-Hermitian ($\\mathbb{C}$)', '$A^\\ast = -A$', '$0$ or purely imaginary', 'Unitarily diag.; $a_{ii} \\in i\\mathbb{R}$'],
  ['Unitary ($\\mathbb{C}$)', '$A^\\ast A = AA^\\ast = I$', '$|\\lambda| = 1$ (on unit circle)', 'Unitarily diag.; $|\\det A| = 1$'],
  ['Normal ($\\mathbb{C}$)', '$A^\\ast A = AA^\\ast$', 'Any $\\lambda \\in \\mathbb{C}$', 'Unitarily diag. $\\iff$ $A$ is normal'],
  ['Idempotent', '$A^2 = A$', '$\\lambda \\in \\{0, 1\\}$', 'Always diag.; $\\mathrm{rank}(A) = \\mathrm{tr}(A)$'],
  ['Nilpotent', '$A^k = 0$ (some $k$)', 'All $\\lambda = 0$', 'Diag. $\\iff A = 0$; $\\mathrm{tr}(A)=\\det(A)=0$'],
])}

<div class="fig-wrap">
  <svg viewBox="0 0 680 156" width="100%" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="340" cy="80" rx="310" ry="68" fill="#f8fafc" stroke="#475569" stroke-width="1.5"/>
    <text x="340" y="30" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e293b">Normal Matrices (AA* = A*A)  —  Unitarily Diagonalizable over ℂ</text>

    <ellipse cx="185" cy="88" rx="125" ry="44" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.4"/>
    <text x="185" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Hermitian (A* = A)</text>
    <text x="185" y="92" text-anchor="middle" font-size="9.2" fill="#1e40af">λ ∈ ℝ  |  Real Symm. ⊂ Herm.</text>
    <text x="185" y="107" text-anchor="middle" font-size="8.8" fill="#2563eb">PSD: λ ≥ 0  |  PD: λ &gt; 0</text>

    <ellipse cx="340" cy="96" rx="95" ry="38" fill="#fefce8" stroke="#eab308" stroke-width="1.4"/>
    <text x="340" y="88" text-anchor="middle" font-size="10" font-weight="700" fill="#713f12">Unitary (A*A = I)</text>
    <text x="340" y="103" text-anchor="middle" font-size="9" fill="#854d0e">|λ| = 1  |  Orth. ⊂ Unit.</text>

    <ellipse cx="495" cy="88" rx="125" ry="44" fill="#fff1f2" stroke="#f43f5e" stroke-width="1.4"/>
    <text x="495" y="75" text-anchor="middle" font-size="10.5" font-weight="700" fill="#881337">Skew-Hermitian (A* = −A)</text>
    <text x="495" y="92" text-anchor="middle" font-size="9.2" fill="#9f1239">λ ∈ iℝ  |  Real Skew ⊂ Skew-H.</text>
    <text x="495" y="107" text-anchor="middle" font-size="8.8" fill="#be123c">iA is Hermitian</text>
  </svg>
</div>

<h3 data-sec="Eigenvalues & Eigenvectors">5. Eigenvalues, Eigenvectors &amp; Characteristic Polynomial</h3>
${C('A non-zero vector $v \\in \\mathbb{F}^n$ is an <b>eigenvector</b> of $A \\in M_n(\\mathbb{F})$ with eigenvalue $\\lambda \\in \\mathbb{F}$ if $Av = \\lambda v$, equivalently $\\det(A - \\lambda I) = 0$.')}

${bento(
  span(6, F('Trace & Determinant', '$\\mathrm{tr}(A) = \\sum_{i=1}^n \\lambda_i,\\quad \\det(A) = \\prod_{i=1}^n \\lambda_i$', 'Counting algebraic multiplicity')),
  span(6, F('Polynomial Shifting', '$A v = \\lambda v \\implies p(A) v = p(\\lambda) v$', 'True for any polynomial p(t)')),
  span(6, F('Rank-1 Matrix Eigenvalues', '$A = uv^T \\implies \\lambda = (v^Tu), 0, \\dots, 0$', 'Trace = vᵀu; only one non-zero λ')),
  span(6, F('Cyclic Permutation Matrix', 'Cycle of length $k$ has $\\lambda^k = 1$', 'All k-th roots of unity')),
)}

<div class="fig-wrap">
  <svg viewBox="0 0 680 144" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="jm-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
      </marker>
    </defs>
    <!-- Reflection plane -->
    <polygon points="90,104 280,104 340,62 150,62" fill="#dbeafe" stroke="#3b82f6" stroke-width="1.4"/>
    <text x="200" y="96" text-anchor="middle" font-size="9.5" font-weight="600" fill="#1e3a8a">Plane P (dim 2):  Av = v  (λ = +1, +1)</text>
    <!-- Normal vector -->
    <line x1="215" y1="82" x2="215" y2="20" stroke="#dc2626" stroke-width="2" marker-end="url(#jm-arr4)"/>
    <text x="224" y="34" font-size="10" font-weight="700" fill="#b91c1c">n ⊥ P:  An = −n  (λ = −1)</text>
    <line x1="215" y1="82" x2="215" y2="132" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4 3" marker-end="url(#jm-arr4)"/>
    <text x="224" y="128" font-size="9.5" fill="#b91c1c">reflected normal</text>

    <!-- Summary box -->
    <rect x="380" y="24" width="275" height="96" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.3"/>
    <text x="517" y="46" text-anchor="middle" font-size="11" font-weight="700" fill="#1e293b">Reflection Across Plane in ℝ³</text>
    <text x="396" y="68" font-size="10" fill="#334155">• Eigenvalues:  +1,  +1,  −1</text>
    <text x="396" y="86" font-size="10" fill="#334155">• Trace = 1 + 1 + (−1) = 1</text>
    <text x="396" y="104" font-size="10" fill="#334155">• det(A) = −1,  A² = I,  Aᵀ = A</text>
  </svg>
</div>

<h3 data-sec="Cayley–Hamilton, Minimal Polynomial & Diagonalizability">6. Cayley–Hamilton, Minimal Polynomial &amp; Diagonalizability</h3>
${DEF('Cayley–Hamilton Theorem', 'Every square matrix $A \\in M_n(\\mathbb{F})$ satisfies its own characteristic polynomial: $p_A(A) = 0$. Consequently, the <b>minimal polynomial</b> $m_A(t)$ (the unique monic polynomial of least degree with $m_A(A) = 0$) divides $p_A(t)$, and $m_A(t)$ and $p_A(t)$ have the <b>exact same irreducible factors</b> (hence same roots/eigenvalues).')}

<div class="fig-wrap">
  <svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <marker id="jm-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="12" y="24" width="144" height="62" rx="8" fill="#f0fdf4" stroke="#22c55e" stroke-width="1.5"/>
    <text x="84" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Distinct λ₁,…,λₙ</text>
    <text x="84" y="65" text-anchor="middle" font-size="9.2" fill="#166534">AM(λᵢ) = 1 for all i</text>

    <line x1="156" y1="55" x2="184" y2="55" stroke="#475569" stroke-width="1.5" marker-end="url(#jm-arr5)"/>
    <text x="170" y="46" text-anchor="middle" font-size="9.5" fill="#334155">⇒</text>

    <rect x="188" y="24" width="150" height="62" rx="8" fill="#eff6ff" stroke="#3b82f6" stroke-width="1.5"/>
    <text x="263" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">m_A(t) splits into</text>
    <text x="263" y="65" text-anchor="middle" font-size="9.2" fill="#1e40af">distinct linear factors</text>

    <line x1="338" y1="55" x2="366" y2="55" stroke="#475569" stroke-width="1.5" marker-end="url(#jm-arr5)"/>
    <text x="352" y="46" text-anchor="middle" font-size="9.5" fill="#334155">⇔</text>

    <rect x="370" y="24" width="142" height="62" rx="8" fill="#faf5ff" stroke="#a855f7" stroke-width="1.5"/>
    <text x="441" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">AM(λ) = GM(λ)</text>
    <text x="441" y="65" text-anchor="middle" font-size="9.2" fill="#6b21a8">for every eigenvalue λ</text>

    <line x1="512" y1="55" x2="540" y2="55" stroke="#475569" stroke-width="1.5" marker-end="url(#jm-arr5)"/>
    <text x="526" y="46" text-anchor="middle" font-size="9.5" fill="#334155">⇔</text>

    <rect x="544" y="24" width="124" height="62" rx="8" fill="#fefce8" stroke="#eab308" stroke-width="1.5"/>
    <text x="606" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#713f12">Diagonalizable</text>
    <text x="606" y="65" text-anchor="middle" font-size="9.2" fill="#854d0e">A = PDP⁻¹</text>

    <text x="340" y="108" text-anchor="middle" font-size="9.5" fill="#475569">GM(λ) = nullity(A − λI) = n − rank(A − λI).  Always:  1 ≤ GM(λ) ≤ AM(λ).</text>
  </svg>
</div>

<h3 data-sec="Spectral Theorem & PSD Matrices">7. Spectral Theorem &amp; Positive Semidefinite Matrices</h3>
${bento(
  span(6, F('Real Spectral Theorem', '$A = A^T \\iff A = Q D Q^T$', 'Q orthogonal, D real diagonal')),
  span(6, F('Complex Spectral Theorem', '$A^\\ast A = AA^\\ast \\iff A = U D U^\\ast$', 'U unitary, D complex diagonal')),
  span(12, F('Positive Semidefinite (PSD) over ℂ', '$v^\\ast P v \\ge 0\\;\\forall v \\in \\mathbb{C}^n \\implies P = P^\\ast \\text{ and all } \\lambda_i \\ge 0$', 'So tr(P) ≥ 0, det(P) ≥ 0, and P is unitarily diagonalizable')),
)}

${trap('Over $\\mathbb{R}$, $x^T P x \\ge 0$ for all $x \\in \\mathbb{R}^n$ does <b>NOT</b> imply $P = P^T$ (skew-symmetric matrices satisfy $x^T S x = 0$). Over $\\mathbb{C}$, however, $v^\\ast P v \\in \\mathbb{R}$ for all $v \\in \\mathbb{C}^n$ <b>DOES</b> force $P = P^\\ast$ (Hermitian)!')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex('1. [JAM MA 2026 Q59 · NAT] Trace of Reflection Matrix',
  'Let $A$ be a $3\\times 3$ real matrix such that $Ax$ is the reflection of $x$ about the plane $\\{(a, b, -a-b) : a, b \\in \\mathbb{R}\\}$. Find $\\mathrm{tr}(A)$.',
  'The plane $x + y + z = 0$ has dimension $2$. Every vector in the plane is fixed ($Av = v$), giving eigenvalues $+1, +1$. The normal vector $n = (1, 1, 1)^T$ is negated ($An = -n$), giving eigenvalue $-1$. Hence $\\mathrm{tr}(A) = 1 + 1 + (-1) = \\mathbf{1.0}$.')}

${ex('2. [JAM MA 2026 Q57 · NAT] Infinitely Many Solutions',
  'For $a, b \\in \\mathbb{R}$, if the system $x+2y+2z=1,\\; 2x+3y+z=2,\\; ax+5y+bz=b$ has infinitely many solutions, find $a+b$.',
  'Apply row ops to $[A\\mid b]$: $R_2 \\to R_2 - 2R_1$ gives $(0, -1, -3 \\mid 0)$. $R_3 \\to R_3 - aR_1$ gives $(0, 5-2a, b-2a \\mid b-a)$. Now eliminate using $R_2$: $R_3 \\to R_3 + (5-2a)R_2$ gives $(0, 0, b-2a-3(5-2a) \\mid b-a)$. For infinitely many solutions, both entries must vanish: $b - a = 0 \\implies b = a$, and $b + 4a - 15 = 0 \\implies 5a = 15 \\implies a = 3, b = 3$. Thus $a + b = \\mathbf{6.0}$.')}

${ex('3. [JAM MA 2026 Q50 · NAT] Determinant of Cofactor Matrix',
  'Let $P$ be a $5\\times 5$ real matrix with $\\det(P) = 2$. Let $Q$ be the matrix of cofactors of $P$. Find $\\det(Q)$.',
  'Since $\\mathrm{adj}(P) = Q^T$ and $\\det(Q^T) = \\det(Q)$, we have $\\det(Q) = \\det(\\mathrm{adj}(P)) = (\\det P)^{n-1} = 2^{5-1} = 2^4 = \\mathbf{16.0}$.')}

${ex('4. [JAM MA 2026 Q49 · NAT] Nullspace ∩ Rangespace(Aᵀ) over ℂ',
  'Let $A \\in M_3(\\mathbb{C})$. Suppose $v = (\\sqrt{5}i,\\; 2i,\\; x)^T \\in \\ker(A) \\cap \\mathrm{col}(A^T)$. Find $|x|$.',
  'Since $v \\in \\mathrm{col}(A^T)$, write $v = A^T w$ for some $w \\in \\mathbb{C}^3$. Then $v^T v = (A^T w)^T v = w^T (Av) = w^T 0 = 0$ because $v \\in \\ker(A)$. Thus $(\\sqrt{5}i)^2 + (2i)^2 + x^2 = 0 \\implies -5 - 4 + x^2 = 0 \\implies x^2 = 9 \\implies |x| = \\mathbf{3.0}$.')}

${ex('5. [JAM MA 2025 Q16 · MCQ] Eigenvalue & Matrix Power',
  'Let $M = \\begin{pmatrix} -2 & 0 & 0 \\\\ 3 & 2 & 3 \\\\ 4 & -1 & x \\end{pmatrix}$ with eigenvalues $-2$ and $3$. If $M^3 (0,1,1)^T = (0,125,125)^T$, find $x$.',
  'From $M^3 v = 125 v = 5^3 v$ with $v = (0,1,1)^T$, note $M v = (0, 5, x-1)^T$. Since $5$ is an eigenvalue of $M$ (matching $M^3 v = 5^3 v$ for the lower $2\\times 2$ block with eigenvalues $3, 5$), we need $x - 1 = 5 \\implies x = 6$. Check trace of lower $2\\times 2$ block: $2 + 6 = 8 = 3 + 5$. Matches!')}

${ex('6. [JAM MA 2025 Q07 · MCQ] Singular Matrix & Polynomial Action',
  'Let $M = \\begin{pmatrix} 2 & 0 & -1 \\\\ 4 & 1 & -4 \\\\ 2 & 0 & x \\end{pmatrix}$. If $0$ is an eigenvalue of $M$, compute $(M^4 + M)(1,0,1)^T$.',
  'Since $0$ is an eigenvalue, $\\det(M) = 1\\cdot(2x + 2) = 0 \\implies x = -1$. Check $M(1,0,1)^T$: $(2-1,\\; 4-4,\\; 2-1)^T = (1, 0, 1)^T$, so $(1,0,1)^T$ is an eigenvector with $\\lambda = 1$! Therefore $(M^4 + M)(1,0,1)^T = (1^4 + 1)(1,0,1)^T = 2(1,0,1)^T = (2,0,2)^T$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Always check $\\det(\\mathrm{adj}(A)) = \\det(\\mathrm{cof}(A)) = (\\det A)^{n-1}$ and $\\det(kA) = k^n \\det(A)$.',
  'For linear systems, verify whether the question asks for a solution of $Ax = b$ (affine combinations, weights sum to 1) or $Ax = 0$ (subspace).',
  'Over $\\mathbb{C}$, distinguish $A^T$ from $A^\\ast$: $v \\in \\ker(A) \\cap \\mathrm{col}(A^T) \\implies v^T v = 0$ (not $\\|v\\|^2 = 0$).',
  'Use $\\mathrm{tr}(A) = \\sum \\lambda_i$ and $\\det(A) = \\prod \\lambda_i$ before expanding a $3\\times 3$ characteristic polynomial.',
  'A reflection across a hyperplane in $\\mathbb{R}^n$ has eigenvalues $+1$ (mult $n-1$) and $-1$ (mult $1$), so $\\mathrm{tr} = n-2$ and $\\det = -1$.',
  'Remember: $v^\\ast P v \\ge 0$ for all $v \\in \\mathbb{C}^n$ implies $P$ is Hermitian and PSD (all $\\lambda_i \\ge 0$).',
])}
{{CTA}}`
