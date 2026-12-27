import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM MA revision sheet for Vector Spaces & Linear Transformations — subspaces, basis & dimension, Grassmann formula, rank-nullity, matrix representations, change of basis, and Gram-Schmidt.',
  refs: ['Hoffman & Kunze — Linear Algebra', 'S. Kumaresan — Linear Algebra: A Geometric Approach', 'IIT JAM MA PYQs (2016–2026)'],
  scope: 'Vector spaces, subspaces, linear independence, basis & dimension, sum/intersection/direct sum, linear transformations, kernel & image, rank-nullity theorem, matrix representation, change of basis, inner product spaces & Gram-Schmidt',
}
export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs (2016–26)', '40 total · 20 MCQ · 8 MSQ · 12 NAT'],
  ['Split', 'Linear Transformations 23 · Basis & Dim 17'],
  ['Top Themes', 'Polynomial spaces Pₙ(ℝ), rank–nullity, hyperplane intersections, [T]ᴮ'],
  ['Frequent Traps', 'Forgetting 0 ∈ W, confusing dim Pₙ = n+1 with n, linear functional scaling'],
])}
${MAP('Big-Picture Architecture of Vector Spaces & Linear Maps', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="jvs-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569"/>
    </marker>
  </defs>
  <rect x="10" y="20" width="120" height="50" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="70" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Vector Space V</text>
  <text x="70" y="57" text-anchor="middle" font-size="9.5" fill="#334155">Subspaces W ≤ V</text>

  <line x1="130" y1="45" x2="158" y2="45" stroke="#475569" stroke-width="1.5" marker-end="url(#jvs-arr)"/>

  <rect x="160" y="20" width="130" height="50" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="225" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Basis &amp; Dim</text>
  <text x="225" y="57" text-anchor="middle" font-size="9.5" fill="#334155">Span, LI, U+W, U∩W</text>

  <line x1="290" y1="45" x2="318" y2="45" stroke="#475569" stroke-width="1.5" marker-end="url(#jvs-arr)"/>

  <rect x="320" y="20" width="150" height="50" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="395" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Linear Map T: V→W</text>
  <text x="395" y="57" text-anchor="middle" font-size="9.5" fill="#334155">ker T, im T, rank–nullity</text>

  <line x1="470" y1="45" x2="498" y2="45" stroke="#475569" stroke-width="1.5" marker-end="url(#jvs-arr)"/>

  <rect x="500" y="20" width="170" height="50" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="585" y="42" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Matrix [T]ᴮᶜ</text>
  <text x="585" y="57" text-anchor="middle" font-size="9.5" fill="#334155">Change of basis P⁻¹AP</text>

  <rect x="160" y="92" width="350" height="44" rx="8" fill="#f8fafc" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="335" y="111" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Inner Product Space (V, ⟨·,·⟩)</text>
  <text x="335" y="126" text-anchor="middle" font-size="9.5" fill="#475569">Cauchy–Schwarz · Orthogonality · Gram–Schmidt · Isometries</text>
  <line x1="70" y1="70" x2="70" y2="114" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="70" y1="114" x2="158" y2="114" stroke="#64748b" stroke-width="1.2" marker-end="url(#jvs-arr)"/>
  <line x1="510" y1="114" x2="585" y2="114" stroke="#64748b" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="585" y1="114" x2="585" y2="72" stroke="#64748b" stroke-width="1.2" marker-end="url(#jvs-arr)"/>
</svg>`, 'JAM MA treats vector spaces, linear maps, matrices, and inner products as one connected story: dimensions constrain kernels, kernels constrain matrices, and inner products give geometric length and angle.')}

<h3 data-sec="Vector Spaces & Subspaces">1. Vector Spaces &amp; Subspaces</h3>
${C('A <b>vector space</b> $(V, +, \\cdot)$ over a field $\\mathbb{F}$ (in JAM MA almost always $\\mathbb{R}$ or $\\mathbb{C}$) consists of an abelian group $(V, +)$ together with scalar multiplication $\\mathbb{F} \\times V \\to V$ satisfying associativity, distributivity over both vector and scalar addition, and $1 \\cdot v = v$.')}
${DEF('One-Step Subspace Test', 'A non-empty subset $W \\subseteq V$ is a subspace ($W \\le V$) iff for all $u, w \\in W$ and all $\\alpha, \\beta \\in \\mathbb{F}$, $\\alpha u + \\beta w \\in W$. Equivalently: (1) $0 \\in W$, (2) closed under $+$, (3) closed under scalar multiplication.')}
${bento(
  span(6, F('Non-empty Check', '$0 \\in W$', 'always test first; rules out affine shifts like $x+y=1$')),
  span(6, F('Intersection of Subspaces', '$\\bigcap_{i \\in I} W_i \\le V$', 'arbitrary intersection is always a subspace')),
  span(12, F('Union of Two Subspaces', '$W_1 \\cup W_2 \\le V \\iff W_1 \\subseteq W_2 \\text{ or } W_2 \\subseteq W_1$', 'never a subspace unless one contains the other')),
)}
${T(['Vector Space $V$ (over $\\mathbb{R}$)', 'Standard Definition', '$\\dim_{\\mathbb{R}} V$', 'Common Subspace Constraint'],
  [
    ['$\\mathbb{R}^n$', '$n$-tuples of reals', '$n$', 'Homogeneous system $Ax = 0$'],
    ['$P_n(\\mathbb{R})$', 'Polynomials of degree $\\le n$ (plus $0$)', '$n + 1$', '$p(a)=0$, $p(-x)=p(x)$, $xp\'(x)=kp(x)$'],
    ['$M_{m\\times n}(\\mathbb{R})$', '$m \\times n$ real matrices', '$mn$', '$\\operatorname{tr}(A)=0$, $A^T=A$, $A^T=-A$'],
    ['$\\operatorname{Sym}_n(\\mathbb{R})$', 'Symmetric $n\\times n$ matrices ($A^T=A$)', '$\\frac{n(n+1)}{2}$', 'Trace zero $\\Rightarrow \\frac{n(n+1)}{2}-1$'],
    ['$\\operatorname{Skew}_n(\\mathbb{R})$', 'Skew-symmetric ($A^T=-A$)', '$\\frac{n(n-1)}{2}$', 'Diagonal entries automatically $0$'],
    ['$\\mathbb{C}^n$ over $\\mathbb{R}$ vs $\\mathbb{C}$', 'Complex $n$-tuples', '$2n$ (over $\\mathbb{R}$), $n$ (over $\\mathbb{C}$)', 'Watch the base field in MSQs!'],
  ]
)}
${trap('<b>Affine vs Linear:</b> $\{p \\in P_n(\\mathbb{R}) : \\deg p = k\}$ is <b>NOT</b> a subspace (missing $0$ and not closed under addition). Similarly, $\{A \\in M_n : \\det A = 0\}$ is NOT a subspace for $n \\ge 2$ (sum of two singular matrices can be invertible).')}

<h3 data-sec="Linear Independence, Basis & Dimension">2. Linear Independence, Span, Basis &amp; Dimension</h3>
${C('A subset $S = \\{v_1, \\dots, v_k\\}$ is <b>linearly independent (LI)</b> if $c_1 v_1 + \\dots + c_k v_k = 0 \\implies c_1 = \\dots = c_k = 0$. It <b>spans</b> $V$ if every vector in $V$ is a finite linear combination of elements of $S$. A <b>basis</b> is a linearly independent spanning set.')}
${bento(
  span(6, F('Basis Equivalence ($\\dim V = n$)', '$|S|=n \\text{ and (LI } \\lor \\text{ spans } V)$', 'either property alone suffices when size equals $n$')),
  span(6, F('Coordinate Vector', '$[v]_{\\mathcal{B}} = (c_1,\\dots,c_n)^T \\in \\mathbb{F}^n$', 'unique representation in an ordered basis $\\mathcal{B}$')),
  span(6, F('LI Size Bound', '$|S_{\\text{LI}}| \\le \\dim V$', 'any $n+1$ vectors in $\\mathbb{R}^n$ are LD')),
  span(6, F('Spanning Size Bound', '$|S_{\\text{span}}| \\ge \\dim V$', 'any fewer than $n$ vectors cannot span $\\mathbb{R}^n$')),
)}
${SOURCE('JAM MA Core Test', 'For $k$ vectors in $\\mathbb{R}^n$, form matrix $A$ with those vectors as rows (or columns). They are LI $\\iff \\operatorname{rank}(A) = k$, and form a basis of $\\mathbb{R}^n$ $\\iff k=n$ and $\\det(A) \\neq 0$.')}
${key('<b>Polynomial Basis Trick (JAM 2024 q49):</b> Any set of polynomials $\\{p_0, p_1, \\dots, p_n\\}$ with strictly increasing degrees $\\deg(p_k) = k$ (such as falling factorials $s_k(x) = x(x-1)\\cdots(x-k+1)$) is automatically a basis of $P_n(\\mathbb{R})$.')}

<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" style="margin:8px 0">
  <rect x="8" y="8" width="664" height="139" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="28" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Visualizing Subspace Sum (U + W) &amp; Intersection (U ∩ W) — Grassmann's Law</text>
  <ellipse cx="245" cy="88" rx="115" ry="44" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="1.8"/>
  <ellipse cx="415" cy="88" rx="115" ry="44" fill="#dcfce7" fill-opacity="0.7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="195" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">U</text>
  <text x="195" y="100" text-anchor="middle" font-size="9.5" fill="#1e40af">dim U</text>
  <text x="465" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">W</text>
  <text x="465" y="100" text-anchor="middle" font-size="9.5" fill="#166534">dim W</text>
  <text x="330" y="84" text-anchor="middle" font-size="10.5" font-weight="700" fill="#7c2d12">U ∩ W</text>
  <text x="330" y="99" text-anchor="middle" font-size="9" fill="#9a3412">counted twice!</text>
  <text x="340" y="140" text-anchor="middle" font-size="10" font-weight="600" fill="#334155">dim(U + W) = dim U + dim W − dim(U ∩ W)  |  Direct sum V = U ⊕ W ⇔ U ∩ W = {0} and U + W = V</text>
</svg>

<h3 data-sec="Sum, Intersection & Direct Sum">3. Sum, Intersection &amp; Direct Sum</h3>
${C('Given two subspaces $U, W \\le V$, their <b>sum</b> is $U + W = \\{u + w : u \\in U, w \\in W\\}$, the smallest subspace containing $U \\cup W$. Their <b>intersection</b> $U \\cap W$ is the largest subspace contained in both.')}
${bento(
  span(6, F('Grassmann Formula', '$\\dim(U+W) = \\dim U + \\dim W - \\dim(U\\cap W)$', 'exact for all finite-dimensional $U, W$')),
  span(6, F('Direct Sum Criterion', '$V = U \\oplus W \\iff U+W=V \\text{ and } U\\cap W=\\{0\\}$', 'implies unique decomposition $v = u+w$')),
)}
${VS('Computing $U + W$ vs $U \\cap W$ in Practice',
  ['<b>For $U + W$:</b> Pool spanning vectors of $U$ and $W$ into rows of a matrix, row-reduce; nonzero rows form a basis of $U + W$.', '<b>Useful bound:</b> $\\dim(U + W) \\le \\dim V$, so $\\dim(U \\cap W) \\ge \\dim U + \\dim W - \\dim V$.'],
  ['<b>For $U \\cap W$:</b> Write the defining linear equations of $U$ and $W$ together as one homogeneous system $Ax = 0$; find $\\operatorname{nullity}(A) = n - \\operatorname{rank}(A)$.', '<b>Quick check:</b> In $\\mathbb{R}^4$, two distinct hyperplanes always intersect in a subspace of dimension $2$.']
)}
${trap('<b>Three Subspaces:</b> Grassmann\'s formula does <b>NOT</b> generalize simply as inclusion-exclusion to $U + W + Z$. Always check directly using spanning sets or $Ax=0$.')}

<h3 data-sec="Linear Transformations, Kernel & Image">4. Linear Transformations, Kernel &amp; Image</h3>
${C('A map $T: V \\to W$ is a <b>linear transformation</b> if $T(\\alpha u + \\beta v) = \\alpha T(u) + \\beta T(v)$ for all $u, v \\in V$ and $\\alpha, \\beta \\in \\mathbb{F}$. A linear map is uniquely determined by its values on a basis of $V$.')}
${bento(
  span(6, F('Kernel (Null Space)', '$\\ker(T) = \\{v \\in V : T(v) = 0\\}$', 'subspace of $V$; $T$ injective $\\iff \\ker T = \\{0\\}$')),
  span(6, F('Image (Range Space)', '$\\operatorname{im}(T) = \\{T(v) : v \\in V\\}$', 'subspace of $W$; $T$ surjective $\\iff \\operatorname{im} T = W$')),
  span(12, F('Finite-Dim Square Map ($\\dim V = \\dim W = n$)', '$T \\text{ injective} \\iff T \\text{ surjective} \\iff T \\text{ bijective (isomorphism)}$', 'fails in infinite dimensions (e.g. shift on $\\mathbb{R}[x]$)')),
)}

<svg viewBox="0 0 680 160" width="100%" xmlns="http://www.w3.org/2000/svg" style="margin:8px 0">
  <defs>
    <marker id="jvs-arr2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="jvs-arr3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="25" y="18" width="210" height="122" rx="14" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="130" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e3a8a">Domain V (dim = n)</text>
  <ellipse cx="130" cy="96" rx="74" ry="30" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="130" y="93" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">ker(T)</text>
  <text x="130" y="108" text-anchor="middle" font-size="9" fill="#7f1d1d">dim = nullity(T)</text>
  <text x="130" y="57" text-anchor="middle" font-size="9.5" fill="#1e40af">V / ker(T) ≅ im(T)</text>

  <rect x="445" y="18" width="210" height="122" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.6"/>
  <text x="550" y="38" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Codomain W (dim = m)</text>
  <ellipse cx="550" cy="82" rx="80" ry="32" fill="#dcfce7" stroke="#15803d" stroke-width="1.5"/>
  <text x="550" y="79" text-anchor="middle" font-size="10.5" font-weight="700" fill="#166534">im(T)</text>
  <text x="550" y="94" text-anchor="middle" font-size="9" fill="#14532d">dim = rank(T)</text>
  <circle cx="550" cy="126" r="4" fill="#dc2626"/>
  <text x="566" y="130" font-size="9.5" font-weight="700" fill="#991b1b">0_W</text>

  <line x1="237" y1="68" x2="466" y2="68" stroke="#2563eb" stroke-width="1.8" marker-end="url(#jvs-arr2)"/>
  <text x="340" y="60" text-anchor="middle" font-size="11" font-weight="700" fill="#1e40af">T : V → W</text>
  <line x1="205" y1="100" x2="544" y2="126" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4 3" marker-end="url(#jvs-arr3)"/>
  <text x="355" y="128" text-anchor="middle" font-size="9" fill="#991b1b">all of ker(T) collapses to 0_W</text>
</svg>

${key('<b>Linear Functional Kernel Lemma (JAM 2025 q24):</b> If $f_1, f_2: V \\to \\mathbb{F}$ are nonzero linear functionals with $\\ker(f_1) \\subseteq \\ker(f_2)$, then $f_2 = c f_1$ for some nonzero scalar $c \\in \\mathbb{F}$, so $\\ker(f_1) = \\ker(f_2)$.')}

<h3 data-sec="Rank–Nullity Theorem & Matrix Representation">5. Rank–Nullity Theorem &amp; Matrix Representation</h3>
${bento(
  span(12, F('Rank–Nullity Theorem', '$\\operatorname{rank}(T) + \\operatorname{nullity}(T) = \\dim(V)$', 'also written $\\dim(\\operatorname{im} T) + \\dim(\\ker T) = \\dim V$')),
  span(6, F('Composition Rank Bound', '$\\operatorname{rank}(ST) \\le \\min(\\operatorname{rank} S, \\operatorname{rank} T)$', 'exact for invertible $S$ or $T$')),
  span(6, F('Sylvester Inequality', '$\\operatorname{rank}(A)+\\operatorname{rank}(B)-n \\le \\operatorname{rank}(AB)$', 'for $A_{m\\times n}, B_{n\\times p}$')),
)}
${DEF('Matrix Representation $[T]_{\\mathcal{B}}^{\\mathcal{C}}$', 'Let $\\mathcal{B} = \\{v_1,\\dots,v_n\\}$ be an ordered basis of $V$ and $\\mathcal{C}$ an ordered basis of $W$. The $j$-th column of $[T]_{\\mathcal{B}}^{\\mathcal{C}}$ is the coordinate vector $[T(v_j)]_{\\mathcal{C}}$. Then $[T(v)]_{\\mathcal{C}} = [T]_{\\mathcal{B}}^{\\mathcal{C}} [v]_{\\mathcal{B}}$ for all $v \\in V$.')}

<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" style="margin:8px 0">
  <defs>
    <marker id="jvs-arr4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#334155"/>
    </marker>
  </defs>
  <rect x="65" y="18" width="170" height="44" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
  <text x="150" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">(V, basis B)</text>
  <text x="150" y="52" text-anchor="middle" font-size="9" fill="#334155">v ∈ V</text>

  <rect x="445" y="18" width="170" height="44" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.5"/>
  <text x="530" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">(V, basis B)</text>
  <text x="530" y="52" text-anchor="middle" font-size="9" fill="#334155">T(v) ∈ V</text>

  <rect x="65" y="96" width="170" height="44" rx="8" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="150" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">(V, basis C)</text>
  <text x="150" y="130" text-anchor="middle" font-size="9" fill="#334155">[v]_C = P⁻¹[v]_B</text>

  <rect x="445" y="96" width="170" height="44" rx="8" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="530" y="116" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">(V, basis C)</text>
  <text x="530" y="130" text-anchor="middle" font-size="9" fill="#334155">[T(v)]_C</text>

  <line x1="235" y1="40" x2="442" y2="40" stroke="#334155" stroke-width="1.5" marker-end="url(#jvs-arr4)"/>
  <text x="340" y="32" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">A = [T]_B</text>

  <line x1="235" y1="118" x2="442" y2="118" stroke="#334155" stroke-width="1.5" marker-end="url(#jvs-arr4)"/>
  <text x="340" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#831843">B = [T]_C = P⁻¹ A P</text>

  <line x1="150" y1="96" x2="150" y2="65" stroke="#334155" stroke-width="1.5" marker-end="url(#jvs-arr4)"/>
  <text x="115" y="83" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">P = [I]_C→B</text>

  <line x1="530" y1="62" x2="530" y2="93" stroke="#334155" stroke-width="1.5" marker-end="url(#jvs-arr4)"/>
  <text x="556" y="83" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">P⁻¹</text>
</svg>

<h3 data-sec="Change of Basis & Similarity">6. Change of Basis &amp; Similarity</h3>
${C('Two square matrices $A, B \\in M_n(\\mathbb{F})$ are <b>similar</b> ($B = P^{-1}AP$ for invertible $P$) iff they represent the same linear operator $T: V \\to V$ with respect to two different bases. Similarity preserves <b>trace, determinant, rank, nullity, characteristic polynomial, eigenvalues, and minimal polynomial</b>.')}
${bento(
  span(6, F('Similarity Formula', '$[T]_{\\mathcal{C}} = P^{-1} [T]_{\\mathcal{B}} P$', 'columns of $P$ are $[c_j]_{\\mathcal{B}}$')),
  span(6, F('Shift on $P_n(\\mathbb{R})$', '$T(p)(x) = p(x+1)$', 'upper-triangular matrix with all $1$s on diagonal')),
)}
${trap('<b>Direction of $P$:</b> Always double-check whether $P$ maps $\\mathcal{C} \\to \\mathcal{B}$ or $\\mathcal{B} \\to \\mathcal{C}$. If columns of $P$ are new basis vectors written in the old basis, then $[T]_{\\text{new}} = P^{-1}[T]_{\\text{old}} P$.')}

<h3 data-sec="Inner Product Spaces & Gram–Schmidt">7. Inner Product Spaces &amp; Gram–Schmidt</h3>
${C('An <b>inner product</b> $\\langle \\cdot, \\cdot \\rangle: V \\times V \\to \\mathbb{F}$ satisfies conjugate symmetry, linearity in the first argument, and positive-definiteness ($\\langle v,v \\rangle \\ge 0$ with equality iff $v=0$). It induces norm $\\|v\\| = \\sqrt{\\langle v,v \\rangle}$ and orthogonality $u \\perp v \\iff \\langle u,v \\rangle = 0$.')}
${bento(
  span(6, F('Cauchy–Schwarz Inequality', '$|\\langle u, v \\rangle| \\le \\|u\\| \\, \\|v\\|$', 'equality iff $u, v$ are linearly dependent')),
  span(6, F('Pythagorean Theorem', '$u \\perp v \\implies \\|u+v\\|^2 = \\|u\\|^2 + \\|v\\|^2$', 'extends to any orthogonal set')),
  span(12, F('Orthogonal Projection of $v$ onto $u$', '$\\operatorname{proj}_u(v) = \\frac{\\langle v, u \\rangle}{\\langle u, u \\rangle} u$', 'component perpendicular to $u$ is $v - \\operatorname{proj}_u(v)$')),
)}

<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" style="margin:8px 0">
  <defs>
    <marker id="jvs-arr5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="jvs-arr6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="jvs-arr7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
  </defs>
  <rect x="8" y="8" width="664" height="134" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1"/>
  <text x="340" y="27" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Gram–Schmidt Step: Orthogonalizing v₂ Against u₁</text>
  <line x1="120" y1="118" x2="540" y2="118" stroke="#0f172a" stroke-width="2" marker-end="url(#jvs-arr5)"/>
  <text x="556" y="122" font-size="11" font-weight="700" fill="#0f172a">u₁</text>

  <line x1="120" y1="118" x2="310" y2="48" stroke="#2563eb" stroke-width="2" marker-end="url(#jvs-arr6)"/>
  <text x="205" y="72" font-size="11" font-weight="700" fill="#1e40af">v₂</text>

  <line x1="120" y1="118" x2="310" y2="118" stroke="#ca8a04" stroke-width="3.2"/>
  <text x="215" y="133" text-anchor="middle" font-size="9.5" font-weight="700" fill="#a16207">proj(u₁, v₂)</text>

  <line x1="310" y1="118" x2="310" y2="50" stroke="#16a34a" stroke-width="2" stroke-dasharray="4 3" marker-end="url(#jvs-arr7)"/>
  <rect x="298" y="106" width="12" height="12" fill="none" stroke="#16a34a" stroke-width="1.4"/>
  <text x="415" y="84" font-size="10.5" font-weight="700" fill="#166534">u₂ = v₂ − proj(u₁, v₂)</text>
  <text x="415" y="99" font-size="9.5" fill="#334155">orthogonal: ⟨u₁, u₂⟩ = 0</text>
  <text x="415" y="113" font-size="9.5" fill="#334155">then normalize: e₂ = u₂ / ‖u₂‖</text>
</svg>

${STEPS('Gram–Schmidt Orthogonalization Algorithm', [
  'Set $u_1 = v_1$.',
  'For $k = 2, \\dots, m$, subtract projections onto all previous orthogonal vectors: $u_k = v_k - \\sum_{j=1}^{k-1} \\frac{\\langle v_k, u_j \\rangle}{\\langle u_j, u_j \\rangle} u_j$.',
  'Normalize to obtain an orthonormal basis: $e_k = u_k / \\|u_k\\|$.',
])}
${key('<b>Isometries (JAM 2026 q28):</b> A linear map $F: \\mathbb{R}^n \\to \\mathbb{R}^n$ preserving distances $d(F(P), F(Q)) = d(P, Q)$ satisfies $\\|F(v)\\| = \\|v\\|$ for all $v$, hence is an <b>orthogonal transformation</b> ($F^T F = I$, $\\det F = \\pm 1$).')}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Hyperplane Intersection (JAM MA 2025 · q46 · NAT)',
  'In $\\mathbb{R}^4$, let $V_1: x+y+2w=0$, $V_2: 2y+z+w=0$, and $V_3: x+3y+z+3w=0$. Find $\\dim(V_1 \\cap V_2 \\cap V_3)$.',
  'Write the coefficient matrix $A = \\begin{pmatrix} 1 & 1 & 0 & 2 \\\\ 0 & 2 & 1 & 1 \\\\ 1 & 3 & 1 & 3 \\end{pmatrix}$. Notice that $\\text{Row}_3 = \\text{Row}_1 + \\text{Row}_2$! Since Row 1 and Row 2 are linearly independent, $\\operatorname{rank}(A) = 2$. By rank–nullity, $\\dim(V_1 \\cap V_2 \\cap V_3) = 4 - 2 = \\mathbf{2}$.')}
${ex('2. Value of a Linear Functional from a Basis (JAM MA 2025 · q47 · NAT)',
  'Let $T: \\mathbb{R}^3 \\to \\mathbb{R}$ be linear with $T(1,1,1)=0$, $T(1,-1,1)=0$, and $T(0,0,1)=16$. Find $T(\\tfrac{1}{2}, \\tfrac{2}{3}, \\tfrac{3}{4})$.',
  'Let $v = (\\tfrac{1}{2}, \\tfrac{2}{3}, \\tfrac{3}{4}) = a(1,1,1) + b(1,-1,1) + c(0,0,1)$. Then $a+b = \\tfrac{1}{2}$, $a-b = \\tfrac{2}{3}$, and $a+b+c = \\tfrac{3}{4}$. Subtracting the first from the third gives $c = \\tfrac{3}{4} - \\tfrac{1}{2} = \\tfrac{1}{4}$. Therefore $T(v) = a(0)+b(0)+c(16) = \\tfrac{1}{4}(16) = \\mathbf{4}$.')}
${ex('3. Subspace of Polynomials (JAM MA 2025 · q58 · NAT)',
  'Find the dimension of $H = \\{p(x) \\in P_3(\\mathbb{R}) : x p\'(x) = 3 p(x)\\}$.',
  'Let $p(x) = a_0 + a_1 x + a_2 x^2 + a_3 x^3$. Then $xp\'(x) = a_1 x + 2a_2 x^2 + 3a_3 x^3$. Equating coefficients of $xp\'(x) = 3p(x)$ gives $0 = 3a_0$, $a_1 = 3a_1$, $2a_2 = 3a_2$, $3a_3 = 3a_3$. Thus $a_0=a_1=a_2=0$ and $a_3$ is free. Hence $H = \\operatorname{span}\\{x^3\\}$ and $\\dim(H) = \\mathbf{1}$.')}
${ex('4. Composition Nullity on $P_4(\\mathbb{R})$ (JAM MA 2025 · q49 · NAT)',
  'Let $T, S: P_4(\\mathbb{R}) \\to P_4(\\mathbb{R})$ be $T(p)=xp\'(x)$ and $S(p)=(x+1)p\'(x)$. Find $\\operatorname{nullity}(S \\circ T)$.',
  'We want $p \\in P_4(\\mathbb{R})$ with $S(T(p)) = 0$. Since $S(q) = (x+1)q\'(x) = 0 \\iff q\'(x) = 0 \\iff q$ is constant, we need $T(p) = xp\'(x) = c$ (constant). Evaluating at $x=0$ forces $c=0$, so $xp\'(x)=0 \\implies p\'(x)=0 \\implies p$ is constant. Thus $\\ker(S \\circ T) = \\operatorname{span}\\{1\\}$ and $\\operatorname{nullity}(S \\circ T) = \\mathbf{1}$.')}
${ex('5. Linear Functionals & Kernel Inclusion (JAM MA 2025 · q24 · MCQ)',
  'Let $f_1, f_2, f_3: \\mathbb{R}^4 \\to \\mathbb{R}$ be nonzero linear maps with $\\ker(f_1) \\subseteq \\ker(f_2) \\cap \\ker(f_3)$. Define $T(v) = (f_1(v), f_2(v), f_3(v))$. Find $\\operatorname{nullity}(T)$.',
  'Since $\\ker(f_1) \\subseteq \\ker(f_2) \\cap \\ker(f_3)$, we have $\\ker(T) = \\ker(f_1) \\cap \\ker(f_2) \\cap \\ker(f_3) = \\ker(f_1)$. Because $f_1: \\mathbb{R}^4 \\to \\mathbb{R}$ is nonzero, $\\operatorname{rank}(f_1) = 1$. By rank–nullity, $\\operatorname{nullity}(T) = \\dim \\ker(f_1) = 4 - 1 = \\mathbf{3}$.')}
${ex('6. Even Polynomials with a Root (JAM MA 2024 · q45 · NAT)',
  'Find the dimension of $V = \\{f \\in P_{12}(x) : f(-x) = f(x) \\text{ for all } x \\in \\mathbb{R} \\text{ and } f(2024) = 0\\}$.',
  'An even polynomial in $P_{12}(x)$ has the form $f(x) = a_0 + a_2 x^2 + a_4 x^4 + a_6 x^6 + a_8 x^8 + a_{10} x^{10} + a_{12} x^{12}$, which has $7$ free parameters (dimension $7$). The single nonzero linear constraint $f(2024) = 0$ removes $1$ degree of freedom. Thus $\\dim(V) = 7 - 1 = \\mathbf{6}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the JAM MA exam', [
  'Always verify the <b>base field</b> ($\mathbb{R}$ vs $\mathbb{C}$): $\dim_{\\mathbb{R}} \\mathbb{C}^n = 2n$.',
  'Remember $\\dim P_n(\\mathbb{R}) = n + 1$, NOT $n$.',
  'Check whether a subset contains $0$ before testing subspace closure.',
  'In hyperplane intersection problems, check immediately for row dependencies before full row reduction.',
  'Use $\\ker(f_1) \\subseteq \\ker(f_2) \\implies f_2 = cf_1$ for nonzero linear functionals.',
  'For matrix representations $[T]_{\\mathcal{B}}^{\\mathcal{C}}$, compute $T(b_j)$ and express each result as a <b>column</b> vector in basis $\\mathcal{C}$.',
  'For inner products, verify positive-definiteness and linearity in the first slot; normalize only at the end of Gram–Schmidt.',
])}
{{CTA}}`
