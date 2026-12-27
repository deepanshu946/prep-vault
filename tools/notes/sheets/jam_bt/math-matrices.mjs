import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete high-yield revision for IIT JAM Biotechnology Matrices & Determinants: matrix algebra, special types, determinants, inverse, rank, linear systems (Rouché–Capelli), eigenvalues, and Cayley–Hamilton theorem.',
  refs: ['NCERT Class XII Mathematics (Ch. 3 Matrices & Ch. 4 Determinants)', 'IIT JAM BT Official PYQs (2016–2026)'],
  scope: 'Matrix types & operations, transpose, symmetric/skew-symmetric/orthogonal matrices, determinants & properties, minors & cofactors, adjoint & inverse, rank & echelon form, systems of linear equations Ax = b, eigenvalues & eigenvectors, Cayley–Hamilton theorem, diagonalization',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '7 (2016–2026)'],
  ['Weightage', '~1–2 questions/yr'],
  ['Focus', 'Det, Transpose, Ax=b'],
  ['Traps', 'MSQ signs, deg vs rad'],
])}

${MAP(
  'Big-Picture Concept Map: Matrices & Linear Algebra',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="mat-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="10" y="18" width="115" height="48" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
    <text x="67" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Matrix Algebra</text>
    <text x="67" y="54" text-anchor="middle" font-size="9" fill="#0369a1">Types, Aᵀ, Ops</text>

    <line x1="125" y1="42" x2="155" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#mat-arrow)"/>

    <rect x="160" y="18" width="115" height="48" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
    <text x="217" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#78350f">Determinant</text>
    <text x="217" y="54" text-anchor="middle" font-size="9" fill="#92400e">det(A), Cofactors</text>

    <line x1="275" y1="42" x2="305" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#mat-arrow)"/>

    <rect x="310" y="18" width="115" height="48" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="367" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Inverse &amp; Rank</text>
    <text x="367" y="54" text-anchor="middle" font-size="9" fill="#166534">adj(A), Echelon</text>

    <line x1="425" y1="42" x2="455" y2="42" stroke="#475569" stroke-width="1.5" marker-end="url(#mat-arrow)"/>

    <rect x="460" y="18" width="205" height="48" rx="8" fill="#f3e8ff" stroke="#7e22ce" stroke-width="1.5"/>
    <text x="562" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#581c87">Linear Systems (Ax = b)</text>
    <text x="562" y="54" text-anchor="middle" font-size="9" fill="#6b21a8">Rouché–Capelli &amp; Cramer</text>

    <line x1="217" y1="66" x2="217" y2="96" stroke="#475569" stroke-width="1.5" marker-end="url(#mat-arrow)"/>
    <line x1="367" y1="66" x2="367" y2="96" stroke="#475569" stroke-width="1.5" marker-end="url(#mat-arrow)"/>

    <rect x="145" y="100" width="150" height="42" rx="8" fill="#ffe4e6" stroke="#e11d48" stroke-width="1.5"/>
    <text x="220" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#881337">det(A − λI) = 0</text>
    <text x="220" y="133" text-anchor="middle" font-size="9" fill="#9f1239">Eigenvalues &amp; Trace</text>

    <line x1="295" y1="121" x2="325" y2="121" stroke="#475569" stroke-width="1.5" marker-end="url(#mat-arrow)"/>

    <rect x="330" y="100" width="160" height="42" rx="8" fill="#e0e7ff" stroke="#4f46e5" stroke-width="1.5"/>
    <text x="410" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#312e81">Cayley–Hamilton</text>
    <text x="410" y="133" text-anchor="middle" font-size="9" fill="#3730a3">A satisfies char. eq.</text>

    <line x1="490" y1="121" x2="520" y2="121" stroke="#475569" stroke-width="1.5" marker-end="url(#mat-arrow)"/>

    <rect x="525" y="100" width="140" height="42" rx="8" fill="#ccfbf1" stroke="#0d9488" stroke-width="1.5"/>
    <text x="595" y="118" text-anchor="middle" font-size="10.5" font-weight="700" fill="#134e4a">Diagonalization</text>
    <text x="595" y="133" text-anchor="middle" font-size="9" fill="#115e59">A = PDP⁻¹</text>
  </svg>`,
  'Matrices connect arithmetic operations to geometric transformations, linear system solvability, and spectral properties.'
)}

<h3 data-sec="1. Matrix Types, Algebra &amp; Transpose">1. Matrix Types, Algebra &amp; Transpose</h3>
${C('A matrix $A = [a_{ij}]_{m \\times n}$ is a rectangular array of $m$ rows and $n$ columns. Addition/subtraction require identical orders ($m \\times n$). Matrix multiplication $AB$ is defined only when the number of columns of $A$ equals the number of rows of $B$: $(m \\times p)(p \\times n) \\to (m \\times n)$.')}

${T(
  ['Matrix Type', 'Defining Condition', 'Key Property / Fact'],
  [
    ['Square matrix', '$m = n$', 'Diagonal, trace, determinant, inverse defined only here'],
    ['Diagonal matrix', '$a_{ij} = 0$ for $i \\ne j$', '$\\det(D) = \\prod a_{ii}$, $D^k = \\text{diag}(a_{11}^k, \\dots, a_{nn}^k)$'],
    ['Scalar matrix', 'Diagonal with all $a_{ii} = c$', 'Scalar matrix $cI$ commutes with every $n \\times n$ matrix'],
    ['Identity matrix ($I$)', 'Diagonal with all $a_{ii} = 1$', '$AI = IA = A$, $\\det(I) = 1$, $I^k = I$'],
    ['Upper / Lower triangular', '$a_{ij} = 0$ for $i > j$ (or $i < j$)', '$\\det(A) =$ product of main diagonal entries'],
    ['Symmetric', '$A^T = A$', 'Every square $A = \\tfrac{1}{2}(A+A^T) + \\tfrac{1}{2}(A-A^T)$'],
    ['Skew-symmetric', '$A^T = -A$', 'All diagonal entries are $0$; odd-order $\\det(A) = 0$'],
    ['Orthogonal', '$A^T A = A A^T = I$', '$A^{-1} = A^T$ and $\\det(A) = \\pm 1$'],
    ['Idempotent / Nilpotent', '$A^2 = A$ / $A^k = O$', 'Idempotent eigenvalues $\\in \\{0, 1\\}$; nilpotent $\\det = 0$'],
  ]
)}

${bento(
  span(6, F('Transpose Reversal Law', '$(AB)^T = B^T A^T$', 'Order reverses! Also $(A^T)^T = A$, $(kA)^T = kA^T$')),
  span(6, F('Trace Properties', '$\\operatorname{tr}(A) = \\sum_{i=1}^n a_{ii} = \\sum \\lambda_i$', 'Linear; $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$'))
)}

${VS(
  'Matrix Multiplication vs Scalar Algebra',
  ['Generally non-commutative: $AB \\ne BA$', '$AB = O$ does NOT imply $A = O$ or $B = O$', 'Cancellation fails: $AB = AC \\not\\Rightarrow B = C$ (unless $A$ is invertible)'],
  ['Scalar Multiplication & Addition', 'Commutative: $ab = ba$', 'Zero-product property holds', 'Cancellation holds for $a \\ne 0$']
)}

${NCERT('For any square matrix $A$ with real entries, $A + A^T$ is always symmetric and $A - A^T$ is always skew-symmetric.')}
${trap('In JAM BT, questions like "$P + P^T = I$" or "$A + A^T - 2I = 0$" test direct entry-wise addition and trig identities (watch radians vs degrees!).')}

<h3 data-sec="2. Determinants, Cofactors &amp; Properties">2. Determinants, Cofactors &amp; Properties</h3>
${C('The determinant $\\det(A)$ or $|A|$ is a scalar assigned to every square matrix. Geometrically, $|\\det(A)|$ is the area (2D) or volume (3D) scaling factor of the linear map $x \\mapsto Ax$; a negative sign indicates orientation reversal (reflection).')}

${bento(
  span(6, F('2×2 Determinant', '$\\begin{vmatrix} a & b \\\\ c & d \\end{vmatrix} = ad - bc$', 'Primary JAM BT computation')),
  span(6, F('Scaling Law ($n \\times n$)', '$\\det(kA) = k^n \\det(A)$', 'Most tested determinant trap!')),
  span(6, F('Product & Power', '$\\det(AB) = \\det(A)\\det(B)$', '$\\det(A^m) = (\\det A)^m$')),
  span(6, F('Transpose & Inverse', '$\\det(A^T) = \\det(A)$', '$\\det(A^{-1}) = 1/\\det(A)$'))
)}

${MAP(
  'Geometric Meaning of 2×2 Determinant (Signed Area Scaling)',
  `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="mat-vec" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
      </marker>
    </defs>
    <!-- Left: Unit square -->
    <g transform="translate(80, 125)">
      <line x1="-20" y1="0" x2="140" y2="0" stroke="#94a3b8" stroke-width="1"/>
      <line x1="0" y1="15" x2="0" y2="-100" stroke="#94a3b8" stroke-width="1"/>
      <polygon points="0,0 70,0 70,-70 0,-70" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
      <line x1="0" y1="0" x2="70" y2="0" stroke="#1d4ed8" stroke-width="2" marker-end="url(#mat-vec)"/>
      <line x1="0" y1="0" x2="0" y2="-70" stroke="#dc2626" stroke-width="2" marker-end="url(#mat-vec)"/>
      <text x="35" y="-32" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Area = 1</text>
      <text x="74" y="14" font-size="10" fill="#1d4ed8">e₁ = (1,0)</text>
      <text x="6" y="-76" font-size="10" fill="#dc2626">e₂ = (0,1)</text>
    </g>

    <!-- Transform arrow -->
    <line x1="255" y1="75" x2="345" y2="75" stroke="#475569" stroke-width="2" marker-end="url(#mat-vec)"/>
    <text x="300" y="65" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Matrix A</text>
    <text x="300" y="92" text-anchor="middle" font-size="9.5" fill="#475569">scales area by |det A|</text>

    <!-- Right: Parallelogram -->
    <g transform="translate(410, 125)">
      <line x1="-20" y1="0" x2="210" y2="0" stroke="#94a3b8" stroke-width="1"/>
      <line x1="0" y1="15" x2="0" y2="-100" stroke="#94a3b8" stroke-width="1"/>
      <polygon points="0,0 110,-25 160,-95 50,-70" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <line x1="0" y1="0" x2="110" y2="-25" stroke="#1d4ed8" stroke-width="2" marker-end="url(#mat-vec)"/>
      <line x1="0" y1="0" x2="50" y2="-70" stroke="#dc2626" stroke-width="2" marker-end="url(#mat-vec)"/>
      <text x="82" y="-45" text-anchor="middle" font-size="11" font-weight="700" fill="#92400e">Area = |ad − bc|</text>
      <text x="115" y="-18" font-size="10" fill="#1d4ed8">Ae₁ = (a,c)</text>
      <text x="55" y="-76" font-size="10" fill="#dc2626">Ae₂ = (b,d)</text>
    </g>
  </svg>`,
  'If det(A) = 0, the parallelogram collapses to a line or point (linearly dependent columns), so A has no inverse.'
)}

${T(
  ['Row / Column Operation', 'Effect on det(A)'],
  [
    ['Swap two rows/columns ($R_i \\leftrightarrow R_j$)', 'Multiplies $\\det(A)$ by $-1$'],
    ['Multiply one row/column by $k$', 'Multiplies $\\det(A)$ by $k$'],
    ['Add multiple of one row to another ($R_i \\to R_i + kR_j$)', 'Determinant is UNCHANGED'],
    ['Two identical or proportional rows/columns', '$\\det(A) = 0$'],
    ['Any row/column is entirely zeros', '$\\det(A) = 0$'],
  ]
)}

${DEF('Minor $M_{ij}$ &amp; Cofactor $C_{ij}$', 'For an $n \\times n$ matrix $A$, the minor $M_{ij}$ is the determinant of the $(n-1)\\times(n-1)$ submatrix obtained by deleting row $i$ and column $j$. The cofactor is $C_{ij} = (-1)^{i+j} M_{ij}$. Expanding along row $i$: $\\det(A) = \\sum_{j=1}^n a_{ij} C_{ij}$.')}
${key('Cofactor expansion with a WRONG row gives zero: $\\sum_{j=1}^n a_{ij} C_{kj} = 0$ for $i \\ne k$.')}

<h3 data-sec="3. Adjoint, Inverse &amp; Matrix Rank">3. Adjoint, Inverse &amp; Matrix Rank</h3>
${C('The adjoint $\\operatorname{adj}(A)$ is the transpose of the cofactor matrix: $\\operatorname{adj}(A) = [C_{ij}]^T$. A square matrix is invertible (non-singular) if and only if $\\det(A) \\ne 0$.')}

${bento(
  span(6, F('Inverse Formula', '$A^{-1} = \\frac{1}{\\det(A)} \\operatorname{adj}(A)$', 'Requires $\\det(A) \\ne 0$')),
  span(6, F('2×2 Inverse Shortcut', '$\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad-bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}$', 'Swap diag, negate off-diag')),
  span(6, F('Adjoint Determinant', '$\\det(\\operatorname{adj} A) = (\\det A)^{n-1}$', 'For $n \\times n$ matrix $A$')),
  span(6, F('Inverse Reversal Law', '$(AB)^{-1} = B^{-1} A^{-1}$', 'Also $(A^T)^{-1} = (A^{-1})^T$'))
)}

${DEF('Rank of a Matrix, $\\operatorname{rank}(A)$ or $\\rho(A)$', 'The rank is the order of the largest non-vanishing minor of $A$, equivalently the number of non-zero rows (pivots) in its row echelon form. Always $0 \\le \\rho(A) \\le \\min(m, n)$, and $\\rho(A) = 0 \\iff A = O$.')}

${MAP(
  'Rank &amp; Invertibility Flowchart (n × n Matrix A)',
  `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="mat-fl" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="20" y="50" width="145" height="46" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/>
    <text x="92" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Square matrix A</text>
    <text x="92" y="85" text-anchor="middle" font-size="9.5" fill="#0369a1">Compute det(A)</text>

    <line x1="165" y1="62" x2="235" y2="35" stroke="#16a34a" stroke-width="1.6" marker-end="url(#mat-fl)"/>
    <text x="195" y="38" font-size="9.5" font-weight="700" fill="#15803d">≠ 0</text>

    <line x1="165" y1="84" x2="235" y2="112" stroke="#dc2626" stroke-width="1.6" marker-end="url(#mat-fl)"/>
    <text x="195" y="112" font-size="9.5" font-weight="700" fill="#b91c1c">= 0</text>

    <rect x="240" y="12" width="195" height="48" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
    <text x="337" y="32" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Non-singular (Invertible)</text>
    <text x="337" y="48" text-anchor="middle" font-size="9.5" fill="#166534">ρ(A) = n · A⁻¹ exists</text>

    <rect x="240" y="88" width="195" height="48" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
    <text x="337" y="108" text-anchor="middle" font-size="11" font-weight="700" fill="#7f1d1d">Singular (Not Invertible)</text>
    <text x="337" y="124" text-anchor="middle" font-size="9.5" fill="#991b1b">ρ(A) &lt; n · Check minors</text>

    <line x1="435" y1="36" x2="480" y2="36" stroke="#16a34a" stroke-width="1.5" marker-end="url(#mat-fl)"/>
    <rect x="485" y="12" width="180" height="48" rx="8" fill="#f0fdf4" stroke="#15803d" stroke-width="1.2"/>
    <text x="575" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#14532d">Unique solution</text>
    <text x="575" y="48" text-anchor="middle" font-size="9.5" fill="#166534">x = A⁻¹b for any b</text>

    <line x1="435" y1="112" x2="480" y2="112" stroke="#dc2626" stroke-width="1.5" marker-end="url(#mat-fl)"/>
    <rect x="485" y="88" width="180" height="48" rx="8" fill="#fef2f2" stroke="#b91c1c" stroke-width="1.2"/>
    <text x="575" y="108" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7f1d1d">Use [A | b] echelon</text>
    <text x="575" y="124" text-anchor="middle" font-size="9.5" fill="#991b1b">None or ∞ solutions</text>
  </svg>`,
  'Elementary row operations do not change the rank of a matrix.'
)}

${STEPS('Finding Rank via Row Echelon Form', [
  'Apply row operations ($R_i \\leftrightarrow R_j$, $R_i \\to kR_i$, $R_i \\to R_i + cR_j$) to create zeros below each pivot.',
  'Move all zero rows to the bottom.',
  'Count the number of non-zero rows — that integer is $\\rho(A)$.',
])}

${trap('Do NOT confuse $\\det(A^{-1}) = 1/\\det(A)$ with $\\det(3A) = 3^n \\det(A)$. If $AX + 3B = 0$ (2×2), then $\\det(X) = \\det(-3 A^{-1} B) = (-3)^2 \\det(A)^{-1} \\det(B)$, NOT $-3 \\det(A)^{-1}\\det(B)$!')}

<h3 data-sec="4. Systems of Linear Equations (Ax = b)">4. Systems of Linear Equations (Ax = b)</h3>
${C('Consider $m$ linear equations in $n$ unknowns written as $Ax = b$, with augmented matrix $[A \\mid b]$. Consistency is governed completely by the Rouché–Capelli theorem comparing $\\rho(A)$ and $\\rho([A \\mid b])$.')}

${MATRIX(
  'Rouché–Capelli Theorem: Complete Classification',
  ['Case', 'Condition', 'Number of Solutions', 'Geometric Meaning (2D/3D)'],
  [
    ['Consistent (Unique)', '$\\rho(A) = \\rho([A \\mid b]) = n$', 'Exactly 1', 'Lines/planes meet at a point'],
    ['Consistent (Infinite)', '$\\rho(A) = \\rho([A \\mid b]) = r < n$', '$\\infty$ ($n-r$ free vars)', 'Coincident lines / common line'],
    ['Inconsistent', '$\\rho(A) < \\rho([A \\mid b])$', '0 (No solution)', 'Parallel / non-intersecting'],
    ['Homogeneous ($b = 0$)', '$\\rho(A) = n$', 'Trivial only ($x = 0$)', 'Origin is unique intersection'],
    ['Homogeneous ($b = 0$)', '$\\rho(A) < n$ ($\\det A = 0$)', '$\\infty$ non-trivial', 'Line/plane through origin'],
  ]
)}

${MAP(
  'Decision Tree: Solving Ax = b',
  `<svg viewBox="0 0 680 140" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="mat-dt" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
      </marker>
    </defs>
    <rect x="20" y="45" width="135" height="44" rx="8" fill="#f3e8ff" stroke="#7e22ce" stroke-width="1.5"/>
    <text x="87" y="64" text-anchor="middle" font-size="10.5" font-weight="700" fill="#581c87">Compare ranks</text>
    <text x="87" y="80" text-anchor="middle" font-size="9.5" fill="#6b21a8">ρ(A) vs ρ([A|b])</text>

    <line x1="155" y1="56" x2="215" y2="30" stroke="#dc2626" stroke-width="1.5" marker-end="url(#mat-dt)"/>
    <text x="178" y="34" font-size="9" font-weight="700" fill="#b91c1c">&lt;</text>
    <rect x="220" y="10" width="155" height="38" rx="7" fill="#fee2e2" stroke="#dc2626" stroke-width="1.3"/>
    <text x="297" y="33" text-anchor="middle" font-size="10" font-weight="700" fill="#7f1d1d">Inconsistent (No sol.)</text>

    <line x1="155" y1="78" x2="215" y2="96" stroke="#16a34a" stroke-width="1.5" marker-end="url(#mat-dt)"/>
    <text x="180" y="97" font-size="9" font-weight="700" fill="#15803d">=</text>
    <rect x="220" y="76" width="155" height="42" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.3"/>
    <text x="297" y="94" text-anchor="middle" font-size="10" font-weight="700" fill="#14532d">Consistent</text>
    <text x="297" y="109" text-anchor="middle" font-size="9" fill="#166534">Compare r with n</text>

    <line x1="375" y1="86" x2="435" y2="62" stroke="#0284c7" stroke-width="1.5" marker-end="url(#mat-dt)"/>
    <text x="400" y="65" font-size="9" font-weight="700" fill="#0369a1">r = n</text>
    <rect x="440" y="42" width="215" height="38" rx="7" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.3"/>
    <text x="547" y="65" text-anchor="middle" font-size="10" font-weight="700" fill="#0c4a6e">Unique: x = A⁻¹b (or Cramer)</text>

    <line x1="375" y1="106" x2="435" y2="112" stroke="#d97706" stroke-width="1.5" marker-end="url(#mat-dt)"/>
    <text x="400" y="122" font-size="9" font-weight="700" fill="#92400e">r &lt; n</text>
    <rect x="440" y="92" width="215" height="38" rx="7" fill="#fef3c7" stroke="#d97706" stroke-width="1.3"/>
    <text x="547" y="115" text-anchor="middle" font-size="10" font-weight="700" fill="#78350f">Infinite: (n − r) free parameters</text>
  </svg>`,
  'A homogeneous system Ax = 0 is ALWAYS consistent because x = 0 is always a solution.'
)}

${bento(
  span(12, F('Cramer’s Rule (when $\\det A \\ne 0$)', '$x_i = \\frac{\\det(A_i)}{\\det(A)}$', 'Replace column $i$ of $A$ with $b$'))
)}

<h3 data-sec="5. Eigenvalues, Eigenvectors &amp; Cayley–Hamilton">5. Eigenvalues, Eigenvectors &amp; Cayley–Hamilton</h3>
${C('A non-zero vector $v$ is an eigenvector of square matrix $A$ with eigenvalue $\\lambda$ if $Av = \\lambda v$, meaning $A$ only stretches (or reverses) $v$ without rotating it off its span. Eigenvalues are the roots of the characteristic equation $\\det(A - \\lambda I) = 0$.')}

${MAP(
  'Geometric Meaning of an Eigenvector',
  `<svg viewBox="0 0 680 135" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="mat-eig" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
      </marker>
    </defs>
    <!-- Left: arbitrary vector rotates -->
    <g transform="translate(110, 105)">
      <line x1="-60" y1="0" x2="110" y2="0" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="0" y1="15" x2="0" y2="-85" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="0" y1="0" x2="55" y2="-35" stroke="#64748b" stroke-width="2" marker-end="url(#mat-eig)"/>
      <line x1="0" y1="0" x2="25" y2="-75" stroke="#dc2626" stroke-width="2" marker-end="url(#mat-eig)"/>
      <text x="62" y="-32" font-size="10" fill="#475569">x (general)</text>
      <text x="32" y="-70" font-size="10" font-weight="700" fill="#dc2626">Ax (rotated!)</text>
    </g>

    <!-- Right: eigenvector stays on line -->
    <g transform="translate(450, 105)">
      <line x1="-60" y1="0" x2="160" y2="0" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="0" y1="15" x2="0" y2="-85" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="-25" y1="12" x2="135" y2="-65" stroke="#93c5fd" stroke-width="1.5" stroke-dasharray="4 3"/>
      <line x1="0" y1="0" x2="52" y2="-25" stroke="#2563eb" stroke-width="2.5" marker-end="url(#mat-eig)"/>
      <line x1="0" y1="0" x2="104" y2="-50" stroke="#16a34a" stroke-width="2" marker-end="url(#mat-eig)"/>
      <text x="48" y="-10" font-size="10" font-weight="700" fill="#1d4ed8">v</text>
      <text x="108" y="-44" font-size="10" font-weight="700" fill="#15803d">Av = λv</text>
      <text x="65" y="18" text-anchor="middle" font-size="9.5" fill="#475569">Direction unchanged (λ = 2)</text>
    </g>
  </svg>`,
  'Eigenvalues scale eigenvectors along their own line: Av = λv.'
)}

${bento(
  span(6, F('Sum of Eigenvalues', '$\\lambda_1 + \\lambda_2 + \\dots + \\lambda_n = \\operatorname{tr}(A)$', 'Quick sanity check!')),
  span(6, F('Product of Eigenvalues', '$\\lambda_1 \\lambda_2 \\cdots \\lambda_n = \\det(A)$', '$\\lambda = 0 \\iff A$ is singular')),
  span(6, F('2×2 Characteristic Eq.', '$\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$', 'Memorize for speed')),
  span(6, F('Cayley–Hamilton Theorem', '$p(A) = O$ where $p(\\lambda) = \\det(A - \\lambda I)$', 'Finds $A^{-1}$ and $A^k$'))
)}

${DERIVE('Eigenvalues of Related Matrices (if $A$ has eigenvalue $\\lambda$)', [
  ['$A^T$', 'Same eigenvalues $\\lambda$ as $A$.'],
  ['$kA,\\; A + cI$', 'Eigenvalues $k\\lambda$ and $\\lambda + c$.'],
  ['$A^m$', 'Eigenvalues $\\lambda^m$ (positive integer $m$).'],
  ['$A^{-1}$', 'Eigenvalues $1/\\lambda$ (if $A$ is invertible).'],
])}

<h3 data-sec="6. Rotation Matrices &amp; Diagonalization">6. Rotation Matrices &amp; Diagonalization</h3>
${C('A 2D rotation matrix $R(\\theta) = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}$ (or its transpose $P$) is orthogonal: $R^T R = I$, $\\det(R) = 1$. An $n \\times n$ matrix $A$ is diagonalizable ($A = PDP^{-1}$) iff it has $n$ linearly independent eigenvectors.')}

${MAP(
  '2D Rotation Matrix Action &amp; Diagonalization',
  `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
    <defs>
      <marker id="mat-rot" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
        <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
      </marker>
    </defs>
    <g transform="translate(120, 95)">
      <line x1="-20" y1="0" x2="110" y2="0" stroke="#94a3b8" stroke-width="1"/>
      <line x1="0" y1="15" x2="0" y2="-80" stroke="#94a3b8" stroke-width="1"/>
      <line x1="0" y1="0" x2="75" y2="0" stroke="#2563eb" stroke-width="2" marker-end="url(#mat-rot)"/>
      <line x1="0" y1="0" x2="53" y2="-53" stroke="#16a34a" stroke-width="2" marker-end="url(#mat-rot)"/>
      <path d="M 38 0 A 38 38 0 0 0 27 -27" fill="none" stroke="#d97706" stroke-width="1.5"/>
      <text x="44" y="-12" font-size="10" font-weight="700" fill="#92400e">α</text>
      <text x="79" y="12" font-size="9.5" fill="#1d4ed8">v</text>
      <text x="58" y="-56" font-size="9.5" fill="#15803d">R(α)v</text>
    </g>
    <rect x="275" y="25" width="380" height="72" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
    <text x="465" y="47" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">P + Pᵀ = I  for Rotation Matrix P(α)</text>
    <text x="465" y="66" text-anchor="middle" font-size="10" fill="#334155">Off-diagonals cancel: sinα + (−sinα) = 0</text>
    <text x="465" y="83" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">Diagonals give 2 cosα = 1 ⇒ α = π/3 (60°)</text>
  </svg>`,
  'Rotation matrices preserve length and angle; every real symmetric matrix is orthogonally diagonalizable.'
)}

${key('Distinct eigenvalues $\\implies$ always diagonalizable. Real symmetric matrices always have real eigenvalues and orthogonal eigenvectors.')}

<h3 data-sec="Worked examples">Worked examples</h3>

${ex(
  '1. JAM BT 2026 Q34 (MSQ) — Equal 2×2 Determinants',
  'Select the value(s) of $x$ for which the determinants $\\begin{vmatrix} 2 & 4 \\\\ 5 & 1 \\end{vmatrix}$ and $\\begin{vmatrix} 2x & 6 \\\\ 4 & x \\end{vmatrix}$ are equal.',
  'LHS $= 2(1) - 4(5) = 2 - 20 = -18$. RHS $= 2x(x) - 6(4) = 2x^2 - 24$. Setting equal: $2x^2 - 24 = -18 \\implies 2x^2 = 6 \\implies x^2 = 3 \\implies x = \\pm\\sqrt{3}$. (Note: check exact signs carefully in MSQ options!)'
)}

${ex(
  '2. JAM BT 2025 Q02 (MCQ) — Rotation Matrix Transpose',
  'If $P = \\begin{pmatrix} \\cos\\alpha & \\sin\\alpha \\\\ -\\sin\\alpha & \\cos\\alpha \\end{pmatrix}$ and $P + P^T = I$, find $\\alpha \\in [0, \\pi/2]$.',
  '$P^T = \\begin{pmatrix} \\cos\\alpha & -\\sin\\alpha \\\\ \\sin\\alpha & \\cos\\alpha \\end{pmatrix}$. Adding gives $P + P^T = \\begin{pmatrix} 2\\cos\\alpha & 0 \\\\ 0 & 2\\cos\\alpha \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$. Thus $2\\cos\\alpha = 1 \\implies \\cos\\alpha = \\tfrac{1}{2} \\implies \\alpha = \\pi/3$.'
)}

${ex(
  '3. JAM BT 2021 Q10 (MCQ) — Matrix Equation Determinant',
  'Let $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$ and $B = \\begin{pmatrix} 2 & -5 \\\\ 0 & 1 \\end{pmatrix}$. If $AX + 3B = 0$, find $\\det(X)$.',
  '$AX = -3B \\implies \\det(A)\\det(X) = \\det(-3B) = (-3)^2 \\det(B) = 9\\det(B)$. Here $\\det(A) = 2-1 = 1$ and $\\det(B) = 2-0 = 2$. Therefore $\\det(X) = \\frac{9 \\times 2}{1} = 18$.'
)}

${ex(
  '4. JAM BT 2020 Q43 (NAT) — Symmetric Trig Matrix',
  'Let $A = \\begin{pmatrix} \\sin\\theta & \\cos\\theta \\\\ \\cos\\theta & \\sin\\theta \\end{pmatrix}$ and $A + A^T - 2I = 0$. Find $\\theta$ (in degrees).',
  'Since $A$ is symmetric, $A^T = A$, so $2A = 2I \\implies A = I$. Equating entries: $\\sin\\theta = 1$ and $\\cos\\theta = 0 \\implies \\theta = 90^\\circ$.'
)}

${ex(
  '5. Classic Archetype — Consistency of Linear System',
  'For what value of $k$ does the system $x + 2y = 3$, $2x + ky = 6$ have infinitely many solutions?',
  'Here $\\det(A) = k - 4 = 0 \\implies k = 4$. When $k = 4$, the second equation is $2(x + 2y) = 6$, identical to the first, so $\\rho(A) = \\rho([A|b]) = 1 < 2 \\implies$ infinitely many solutions.'
)}

${ex(
  '6. Classic Archetype — Eigenvalues &amp; Trace',
  'For $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$, find its eigenvalues and verify Cayley–Hamilton.',
  '$\\operatorname{tr}(A) = 7$, $\\det(A) = 12 - 2 = 10$. Characteristic eq.: $\\lambda^2 - 7\\lambda + 10 = 0 \\implies (\\lambda - 5)(\\lambda - 2) = 0$, so $\\lambda = 5, 2$. Checking $A^2 - 7A + 10I = O$ confirms Cayley–Hamilton.'
)}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check matrix order before multiplying: $(m\\times p)(p\\times n) \\to (m\\times n)$.',
  'Always apply $\\det(kA) = k^n \\det(A)$ for $n \\times n$ matrices (for $2\\times 2$, $(-3)^2 = +9$).',
  'Remember reversal laws: $(AB)^T = B^T A^T$ and $(AB)^{-1} = B^{-1} A^{-1}$.',
  'For $Ax = b$, use Rouché–Capelli: unique if $\\rho(A)=\\rho([A|b])=n$, infinite if $< n$, none if $\\rho(A) < \\rho([A|b])$.',
  'For $2\\times 2$ eigenvalues, use $\\lambda^2 - \\operatorname{tr}(A)\\lambda + \\det(A) = 0$.',
  'Check NAT units carefully: radians vs degrees for trig matrix questions.',
])}
{{CTA}}`
