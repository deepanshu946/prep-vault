import { bento, span, F, C, T, box } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, PTS, MAP, PATTERN, MATRIX, TIMELINE, NCERT, SOURCE, DIMCHK } from '../../blocks.mjs'
const key = (html) => box('key', 'Key idea', html)
const trap = (html) => box('trap', 'Trap', html)
const ex = (title, q, a) => `<div class="ex"><div class="ex-h">${title}</div><div class="ex-q">${q}</div><div class="ex-a">${a}</div></div>`

export const meta = {
  lede: 'Complete IIT JAM MA revision of Group Theory: subgroups, Lagrange, cyclic & abelian groups, S_n, A_n, D_n, normal subgroups, quotient groups, homomorphisms, First Isomorphism Theorem, and Sylow counting.',
  refs: ['Gallian — Contemporary Abstract Algebra', 'Herstein — Topics in Algebra', 'IIT JAM MA PYQs (2016–2026)'],
  scope: 'Groups, subgroups, element order, center Z(G), cyclic groups, U(n), permutation groups S_n and A_n, dihedral groups D_n, cosets, Lagrange theorem, normal subgroups, quotient groups, homomorphisms, isomorphism theorems, conjugacy & Sylow counting',
}

export const html = String.raw`
{{HEADER}}
${PATTERN([
  ['PYQs', '58 (2016–2026): 31 MCQ, 10 MSQ, 17 NAT'],
  ['Weightage', 'Subgroups & Lagrange (25) > Permutation (15) > Homomorphisms (11) > Cyclic/Abelian (7)'],
  ['Focus', 'Element counting, centralizers, Z(G), surjective homomorphisms, quotient groups'],
  ['Traps', 'Converse of Lagrange fails (A₄), |Hom(G,H)| vs surjective count, Dₙ order = 2n']
])}

${MAP('Big-Picture Concept Map — Group Theory', `<svg viewBox="0 0 680 150" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="jgr-arr1" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <polygon points="0 0, 7 3.5, 0 7" fill="#334155"/>
    </marker>
  </defs>
  <rect x="10" y="50" width="110" height="46" rx="7" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="65" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">Group (G, *)</text>
  <text x="65" y="85" text-anchor="middle" font-size="9.5" fill="#4338ca">Axioms, |a|, Z(G)</text>

  <line x1="120" y1="73" x2="152" y2="73" stroke="#334155" stroke-width="1.3" marker-end="url(#jgr-arr1)"/>

  <rect x="155" y="16" width="125" height="44" rx="7" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="217" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#064e3b">Cyclic &amp; Abelian</text>
  <text x="217" y="50" text-anchor="middle" font-size="9.5" fill="#047857">ℤₙ, U(n), φ(d)</text>

  <rect x="155" y="86" width="125" height="44" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="217" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Non-Abelian</text>
  <text x="217" y="120" text-anchor="middle" font-size="9.5" fill="#c2410c">Sₙ, Aₙ, Dₙ, Q₈</text>

  <line x1="120" y1="64" x2="152" y2="42" stroke="#334155" stroke-width="1.2" marker-end="url(#jgr-arr1)"/>
  <line x1="120" y1="82" x2="152" y2="104" stroke="#334155" stroke-width="1.2" marker-end="url(#jgr-arr1)"/>

  <line x1="280" y1="38" x2="318" y2="62" stroke="#334155" stroke-width="1.2" marker-end="url(#jgr-arr1)"/>
  <line x1="280" y1="108" x2="318" y2="82" stroke="#334155" stroke-width="1.2" marker-end="url(#jgr-arr1)"/>

  <rect x="320" y="50" width="120" height="46" rx="7" fill="#fefce8" stroke="#ca8a04" stroke-width="1.5"/>
  <text x="380" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#713f12">Subgroups H ≤ G</text>
  <text x="380" y="85" text-anchor="middle" font-size="9.5" fill="#a16207">Cosets &amp; Lagrange</text>

  <line x1="440" y1="73" x2="472" y2="73" stroke="#334155" stroke-width="1.3" marker-end="url(#jgr-arr1)"/>

  <rect x="475" y="16" width="190" height="44" rx="7" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="570" y="36" text-anchor="middle" font-size="11" font-weight="700" fill="#0c4a6e">Normal N ◁ G &amp; G/N</text>
  <text x="570" y="50" text-anchor="middle" font-size="9.5" fill="#0369a1">Homomorphisms &amp; 1st Iso Thm</text>

  <rect x="475" y="86" width="190" height="44" rx="7" fill="#fdf2f8" stroke="#db2777" stroke-width="1.5"/>
  <text x="570" y="106" text-anchor="middle" font-size="11" font-weight="700" fill="#831843">Conjugacy &amp; Sylow</text>
  <text x="570" y="120" text-anchor="middle" font-size="9.5" fill="#be185d">Class Equation, nₚ | m, nₚ ≡ 1 (p)</text>

  <line x1="440" y1="64" x2="472" y2="42" stroke="#334155" stroke-width="1.2" marker-end="url(#jgr-arr1)"/>
  <line x1="440" y1="82" x2="472" y2="104" stroke="#334155" stroke-width="1.2" marker-end="url(#jgr-arr1)"/>
</svg>`, 'Flow from core group axioms to classification, cosets, quotient structures, and Sylow counting.')}

<h3 data-sec="Groups, Subgroups, Order & Center">1. Groups, Subgroups, Order &amp; Center</h3>
${C('A group $(G, *)$ is a non-empty set with an associative binary operation, a unique identity $e$, and a unique inverse $a^{-1}$ for every $a \\in G$. It is <b>abelian</b> if $ab = ba$ for all $a, b \\in G$.')}
${bento(
  span(6, F('One-Step Subgroup Test', '$H \\neq \\emptyset,\\; a,b \\in H \\implies ab^{-1} \\in H$', 'Fastest test for H ≤ G')),
  span(6, F('Finite Subgroup Test', '$H \\neq \\emptyset\\text{ finite},\\; a,b \\in H \\implies ab \\in H$', 'Closure alone suffices'))
)}
${bento(
  span(6, F('Order of $a^k$', '$|a^k| = \\dfrac{|a|}{\\gcd(|a|, k)}$', 'Assumes |a| < ∞')),
  span(6, F('Order of Product of Subgroups', '$|HK| = \\dfrac{|H||K|}{|H \\cap K|}$', 'HK ≤ G iff HK = KH'))
)}
${DEF('Center & Centralizer', `<ul>
<li><b>Center:</b> $Z(G) = \\{x \\in G : xg = gx \\; \\forall g \\in G\\}$. Always a <b>normal abelian</b> subgroup of $G$.</li>
<li><b>Centralizer of $a$:</b> $C_G(a) = \\{x \\in G : xa = ax\\}$. Always a subgroup of $G$ containing $\\langle a \\rangle$ and $Z(G)$.</li>
<li><b>Index formula:</b> $|G : C_G(a)| = |\\operatorname{cl}(a)|$, the size of the conjugacy class of $a$.</li>
</ul>`)}
${key('If $G/Z(G)$ is cyclic, then $G$ is <b>abelian</b> (so in fact $Z(G) = G$). Consequently, no group can have $|G:Z(G)| = p$ for a prime $p$.')}
${trap('For $G = O_2(\\mathbb{R}) = \\{A \\in M_2(\\mathbb{R}) : AA^T = I_2\\}$, $Z(G) = \\{I_2, -I_2\\}$ has cardinality <b>2</b> (not 1, and not all rotations, because reflections do not commute with non-trivial rotations other than $-I_2$).')}

<h3 data-sec="Cyclic, Abelian Groups & U(n)">2. Cyclic Groups, Abelian Groups &amp; $U(n)$</h3>
${C('A group $G$ is <b>cyclic</b> if $G = \\langle a \\rangle = \\{a^k : k \\in \\mathbb{Z}\\}$ for some generator $a \\in G$. Every cyclic group is abelian; every infinite cyclic group is isomorphic to $(\\mathbb{Z}, +)$, and every finite cyclic group of order $n$ is isomorphic to $(\\mathbb{Z}_n, +)$.')}
${bento(
  span(6, F('Generators of $\\mathbb{Z}_n$', '$\\#\\{\\text{gen. of } \\mathbb{Z}_n\\} = \\varphi(n)$', 'Euler totient function')),
  span(6, F('Elements of Order $d$ in $\\mathbb{Z}_n$', '$d \\mid n \\implies \\varphi(d)\\text{ elements}$', 'Unique subgroup of order d'))
)}
${bento(
  span(6, F('Direct Product Order', '$|(a, b)| = \\operatorname{lcm}(|a|, |b|)$', 'In G₁ × G₂')),
  span(6, F('Cyclic Direct Product', '$\\mathbb{Z}_m \\times \\mathbb{Z}_n \\cong \\mathbb{Z}_{mn} \\iff \\gcd(m,n) = 1$', 'Chinese Remainder Theorem'))
)}
${T(['Group', 'Structure / Order', 'Cyclic?'], [
  ['$U(p)$ ($p$ prime)', 'Order $p-1$', 'Always cyclic ($\\cong \\mathbb{Z}_{p-1}$)'],
  ['$U(2p^k)$ ($p$ odd)', 'Order $p^{k-1}(p-1)$', 'Always cyclic'],
  ['$U(p^k)$ ($p$ odd)', 'Order $p^{k-1}(p-1)$', 'Always cyclic'],
  ['$U(2^k)$ ($k \\ge 3$)', '$\\cong \\mathbb{Z}_2 \\times \\mathbb{Z}_{2^{k-2}}$', 'NOT cyclic (e.g. $U(8) \\cong V_4$)'],
  ['$U(mn)$, $\\gcd(m,n)=1$', '$\\cong U(m) \\times U(n)$', 'Check $\\gcd(\\varphi(m), \\varphi(n)) = 1$']
])}
${MAP('Subgroup Lattice of ℤ₁₂ vs Klein Four-Group V₄', `<svg viewBox="0 0 680 155" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Z_12 lattice -->
  <text x="190" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e1b4b">Subgroup Lattice of ℤ₁₂ (6 subgroups)</text>
  <line x1="190" y1="38" x2="120" y2="68" stroke="#64748b" stroke-width="1.4"/>
  <line x1="190" y1="38" x2="260" y2="68" stroke="#64748b" stroke-width="1.4"/>
  <line x1="120" y1="68" x2="120" y2="104" stroke="#64748b" stroke-width="1.4"/>
  <line x1="120" y1="68" x2="260" y2="104" stroke="#64748b" stroke-width="1.4"/>
  <line x1="260" y1="68" x2="260" y2="104" stroke="#64748b" stroke-width="1.4"/>
  <line x1="120" y1="104" x2="190" y2="134" stroke="#64748b" stroke-width="1.4"/>
  <line x1="260" y1="104" x2="190" y2="134" stroke="#64748b" stroke-width="1.4"/>

  <rect x="155" y="25" width="70" height="24" rx="5" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.3"/>
  <text x="190" y="41" text-anchor="middle" font-size="10" font-weight="700" fill="#1e1b4b">⟨1⟩ = ℤ₁₂</text>
  <rect x="85" y="56" width="70" height="24" rx="5" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="120" y="72" text-anchor="middle" font-size="10" font-weight="600" fill="#064e3b">⟨2⟩ (ord 6)</text>
  <rect x="225" y="56" width="70" height="24" rx="5" fill="#ecfdf5" stroke="#059669" stroke-width="1.3"/>
  <text x="260" y="72" text-anchor="middle" font-size="10" font-weight="600" fill="#064e3b">⟨3⟩ (ord 4)</text>
  <rect x="85" y="92" width="70" height="24" rx="5" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="120" y="108" text-anchor="middle" font-size="10" font-weight="600" fill="#713f12">⟨4⟩ (ord 3)</text>
  <rect x="225" y="92" width="70" height="24" rx="5" fill="#fefce8" stroke="#ca8a04" stroke-width="1.3"/>
  <text x="260" y="108" text-anchor="middle" font-size="10" font-weight="600" fill="#713f12">⟨6⟩ (ord 2)</text>
  <rect x="155" y="122" width="70" height="24" rx="5" fill="#f1f5f9" stroke="#475569" stroke-width="1.3"/>
  <text x="190" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">⟨0⟩ = {0}</text>

  <!-- Divider -->
  <line x1="360" y1="15" x2="360" y2="145" stroke="#e2e8f0" stroke-width="1.5" stroke-dasharray="4 3"/>

  <!-- V_4 lattice -->
  <text x="520" y="18" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c2d12">Klein Four-Group V₄ = ℤ₂ × ℤ₂</text>
  <line x1="520" y1="42" x2="435" y2="82" stroke="#64748b" stroke-width="1.4"/>
  <line x1="520" y1="42" x2="520" y2="82" stroke="#64748b" stroke-width="1.4"/>
  <line x1="520" y1="42" x2="605" y2="82" stroke="#64748b" stroke-width="1.4"/>
  <line x1="435" y1="82" x2="520" y2="128" stroke="#64748b" stroke-width="1.4"/>
  <line x1="520" y1="82" x2="520" y2="128" stroke="#64748b" stroke-width="1.4"/>
  <line x1="605" y1="82" x2="520" y2="128" stroke="#64748b" stroke-width="1.4"/>

  <rect x="490" y="30" width="60" height="24" rx="5" fill="#fff7ed" stroke="#ea580c" stroke-width="1.3"/>
  <text x="520" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#7c2d12">V₄</text>
  <rect x="405" y="72" width="60" height="24" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="435" y="88" text-anchor="middle" font-size="10" font-weight="600" fill="#7f1d1d">{e, a}</text>
  <rect x="490" y="72" width="60" height="24" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="520" y="88" text-anchor="middle" font-size="10" font-weight="600" fill="#7f1d1d">{e, b}</text>
  <rect x="575" y="72" width="60" height="24" rx="5" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
  <text x="605" y="88" text-anchor="middle" font-size="10" font-weight="600" fill="#7f1d1d">{e, c}</text>
  <rect x="490" y="118" width="60" height="24" rx="5" fill="#f1f5f9" stroke="#475569" stroke-width="1.3"/>
  <text x="520" y="134" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">{e}</text>
</svg>`, 'ℤ₁₂ has one unique subgroup per divisor of 12; V₄ is abelian of order 4 with three distinct subgroups of order 2.')}
${key('For any finite abelian group of order $n = p_1^{a_1} \\cdots p_k^{a_k}$, the <b>Fundamental Theorem of Finite Abelian Groups</b> says it decomposes uniquely into cyclic prime-power factors. If $n$ is square-free (like $35 = 5 \\cdot 7$ or $10 = 2 \\cdot 5$), there is a <b>unique</b> abelian group up to isomorphism: $\\mathbb{Z}_n$.')}

<h3 data-sec="Permutation Groups (Sₙ & Aₙ)">3. Permutation Groups ($S_n$ &amp; $A_n$)</h3>
${C('Every permutation $\\sigma \\in S_n$ decomposes uniquely (up to order) into <b>disjoint cycles</b>. Its order is $\\operatorname{lcm}$ of the cycle lengths. A $k$-cycle is a product of $k-1$ transpositions, so it is <b>even</b> if $k$ is odd, and <b>odd</b> if $k$ is even.')}
${bento(
  span(6, F('Order of $S_n$ and $A_n$', '$|S_n| = n!,\\quad |A_n| = \\dfrac{n!}{2}\\;(n \\ge 2)$', 'Aₙ is the kernel of sgn')),
  span(6, F('Center of $S_n$', '$Z(S_n) = \\{id\\}\\quad (n \\ge 3)$', 'Only trivial element commutes'))
)}
${bento(
  span(12, F('Count of Permutations with Cycle Type $(1^{k_1} 2^{k_2} \\cdots)$ in $S_n$', '$N = \\dfrac{n!}{\\prod_j (j^{k_j} \\cdot k_j!)}$', 'Centralizer size = ∏ (j^{k_j} · k_j!)'))
)}
${MAP('Disjoint Cycle Action: σ = (1 2 3)(4) ∈ S₄', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="jgr-cyc" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <polygon points="0 0, 7 3.5, 0 7" fill="#4f46e5"/>
    </marker>
    <marker id="jgr-fix" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
      <polygon points="0 0, 6 3, 0 6" fill="#059669"/>
    </marker>
  </defs>
  <!-- 3-cycle -->
  <text x="175" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#1e1b4b">3-Cycle (1 2 3) — Even, order 3</text>
  <circle cx="110" cy="76" r="18" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="110" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#1e1b4b">1</text>
  <circle cx="175" cy="40" r="18" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="175" y="44" text-anchor="middle" font-size="13" font-weight="700" fill="#1e1b4b">2</text>
  <circle cx="240" cy="76" r="18" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="240" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="#1e1b4b">3</text>
  <line x1="126" y1="67" x2="158" y2="49" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#jgr-cyc)"/>
  <line x1="192" y1="49" x2="223" y2="67" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#jgr-cyc)"/>
  <line x1="222" y1="76" x2="130" y2="76" stroke="#4f46e5" stroke-width="1.6" marker-end="url(#jgr-cyc)"/>

  <!-- Fixed point -->
  <text x="360" y="18" text-anchor="middle" font-size="11" font-weight="700" fill="#064e3b">Fixed Point (4)</text>
  <circle cx="360" cy="72" r="18" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <text x="360" y="76" text-anchor="middle" font-size="13" font-weight="700" fill="#064e3b">4</text>
  <path d="M 374 58 C 398 38, 398 92, 376 80" fill="none" stroke="#059669" stroke-width="1.5" marker-end="url(#jgr-fix)"/>

  <!-- Summary box -->
  <rect x="445" y="28" width="215" height="72" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="552" y="48" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">S₄ Cycle Type Summary (|S₄| = 24)</text>
  <text x="460" y="65" font-size="9.5" fill="#334155">e (1): ord 1, even | (ab) (6): ord 2, odd</text>
  <text x="460" y="79" font-size="9.5" fill="#334155">(ab)(cd) (3): ord 2, even | (abc) (8): ord 3, even</text>
  <text x="460" y="93" font-size="9.5" fill="#334155">(abcd) (6): ord 4, odd</text>
</svg>`, 'Conjugation in Sₙ preserves cycle type: τ(a₁ a₂ … aₖ)τ⁻¹ = (τ(a₁) τ(a₂) … τ(aₖ)).')}
${key('<b>Normal subgroups of $S_n$:</b> For $n = 4$: $\\{e\\}, V_4, A_4, S_4$ (where $V_4 = \\{e, (12)(34), (13)(24), (14)(23)\\}$). For $n \\ge 5$: ONLY $\\{e\\}, A_n, S_n$ because $A_n$ is <b>simple</b> for all $n \\ge 5$.')}
${trap('$A_4$ (order 12) has <b>no subgroup of order 6</b> — the classic counterexample to the converse of Lagrange’s theorem. Its element counts are: 1 of order 1, 3 of order 2, and 8 of order 3.')}

<h3 data-sec="Dihedral Groups (Dₙ)">4. Dihedral Groups ($D_n$)</h3>
${C('The dihedral group $D_n$ is the symmetry group of a regular $n$-gon. It has order $|D_n| = 2n$ and presentation $\\langle r, s \\mid r^n = e,\\; s^2 = e,\\; srs^{-1} = r^{-1} \\rangle$. It consists of $n$ rotations and $n$ reflections.')}
${MAP('Symmetries of a Square — Dihedral Group D₄ (|D₄| = 8)', `<svg viewBox="0 0 680 128" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <!-- Rotation square -->
  <rect x="65" y="26" width="68" height="68" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.6"/>
  <text x="60" y="22" font-size="10" font-weight="700" fill="#1e1b4b">1</text>
  <text x="135" y="22" font-size="10" font-weight="700" fill="#1e1b4b">2</text>
  <text x="135" y="106" font-size="10" font-weight="700" fill="#1e1b4b">3</text>
  <text x="58" y="106" font-size="10" font-weight="700" fill="#1e1b4b">4</text>
  <path d="M 88 52 A 16 16 0 1 1 88 70" fill="none" stroke="#4f46e5" stroke-width="1.6"/>
  <polygon points="88,48 88,56 82,52" fill="#4f46e5"/>
  <text x="99" y="120" text-anchor="middle" font-size="10" font-weight="600" fill="#312e81">r (90° rotation)</text>

  <!-- Reflection square -->
  <rect x="235" y="26" width="68" height="68" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
  <line x1="269" y1="18" x2="269" y2="104" stroke="#ea580c" stroke-width="1.6" stroke-dasharray="4 3"/>
  <text x="269" y="120" text-anchor="middle" font-size="10" font-weight="600" fill="#7c2d12">s (vertical flip)</text>

  <!-- Diagonal reflection -->
  <rect x="375" y="26" width="68" height="68" fill="#ecfdf5" stroke="#059669" stroke-width="1.6"/>
  <line x1="366" y1="17" x2="452" y2="103" stroke="#059669" stroke-width="1.6" stroke-dasharray="4 3"/>
  <text x="409" y="120" text-anchor="middle" font-size="10" font-weight="600" fill="#064e3b">sr (diagonal flip)</text>

  <!-- Key facts box -->
  <rect x="480" y="18" width="185" height="92" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="572" y="36" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Z(Dₙ) &amp; Reflections</text>
  <text x="492" y="54" font-size="9.5" fill="#334155">• n odd: Z(Dₙ) = {e}</text>
  <text x="492" y="69" font-size="9.5" fill="#334155">• n even: Z(Dₙ) = {e, r^(n/2)}</text>
  <text x="492" y="84" font-size="9.5" fill="#334155">• All reflections have order 2</text>
  <text x="492" y="99" font-size="9.5" fill="#334155">• #Subgroups of Dₙ = τ(n) + σ(n)</text>
</svg>`, 'For D₄ (n=4): τ(4)=3, σ(4)=7 → 10 subgroups total; 5 elements of order 2 (4 reflections + r²).')}

<h3 data-sec="Cosets, Lagrange's Theorem & Normal Subgroups">5. Cosets, Lagrange’s Theorem &amp; Normal Subgroups</h3>
${C('For $H \\le G$, the left cosets $aH$ partition $G$ into disjoint subsets of equal size $|H|$. The number of distinct left (or right) cosets is the <b>index</b> $[G : H]$.')}
${bento(
  span(6, F('Lagrange’s Theorem', '$|G| = [G : H] \\cdot |H|$', 'For finite G; |a| divides |G|')),
  span(6, F('Euler / Fermat Corollary', '$a^{|G|} = e\\quad \\forall a \\in G$', 'Also a^φ(n) ≡ 1 (mod n)'))
)}
${MAP('Coset Partition of Finite Group G by Subgroup H', `<svg viewBox="0 0 680 96" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <rect x="20" y="18" width="155" height="58" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="97" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e1b4b">H = eH</text>
  <text x="97" y="61" text-anchor="middle" font-size="9.5" fill="#4338ca">size |H| (contains e)</text>

  <rect x="180" y="18" width="155" height="58" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="257" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#064e3b">a₁H</text>
  <text x="257" y="61" text-anchor="middle" font-size="9.5" fill="#047857">size |H| (a₁ ∉ H)</text>

  <rect x="340" y="18" width="155" height="58" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
  <text x="417" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c2d12">a₂H</text>
  <text x="417" y="61" text-anchor="middle" font-size="9.5" fill="#c2410c">size |H|</text>

  <rect x="500" y="18" width="155" height="58" rx="6" fill="#f8fafc" stroke="#64748b" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="577" y="44" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">… aₖ₋₁H</text>
  <text x="577" y="61" text-anchor="middle" font-size="9.5" fill="#475569">k = [G : H] cosets total</text>
</svg>`, 'Every coset has the same cardinality |H| and any two left cosets are either identical or disjoint.')}
${key('<b>Normal Subgroup ($N \\trianglelefteq G$):</b> $gNg^{-1} = N \\;\\forall g \\in G \\iff gN = Ng$. Automatic criteria: (1) Every subgroup of an abelian group is normal. (2) Any subgroup of <b>index 2</b> is normal. (3) If $N$ is the <b>unique</b> subgroup of its order, $N \\trianglelefteq G$. (4) $\\ker(\\phi) \\trianglelefteq G$ for any homomorphism $\\phi$.')}

<h3 data-sec="Quotient Groups, Homomorphisms & Isomorphism Theorems">6. Quotient Groups, Homomorphisms &amp; Isomorphism Theorems</h3>
${C('If $N \\trianglelefteq G$, the set of cosets $G/N = \\{gN : g \\in G\\}$ is a group under $(aN)(bN) = (ab)N$ with order $|G/N| = [G:N]$. A map $\\phi: G \\to H$ is a <b>group homomorphism</b> if $\\phi(ab) = \\phi(a)\\phi(b)$.')}
${bento(
  span(6, F('Homomorphism Count (Cyclic)', '$|\\operatorname{Hom}(\\mathbb{Z}_m, \\mathbb{Z}_n)| = \\gcd(m, n)$', 'Image order divides gcd(m,n)')),
  span(6, F('Surjective $\\mathbb{Z}_m \\twoheadrightarrow \\mathbb{Z}_n$', '$n \\mid m \\implies \\varphi(n)\\text{ maps}$', '0 maps if n does not divide m'))
)}
${bento(
  span(6, F('Order under Homomorphism', '$|\\phi(a)| \\text{ divides } |a|$', 'Also |φ(a)| divides |H|')),
  span(6, F('First Isomorphism Theorem', '$G / \\ker(\\phi) \\cong \\operatorname{im}(\\phi)$', 'Foundation of quotient identification'))
)}
${MAP('First Isomorphism Theorem: Factoring φ through G / ker(φ)', `<svg viewBox="0 0 680 120" width="100%" xmlns="http://www.w3.org/2000/svg" font-family="system-ui, sans-serif">
  <defs>
    <marker id="jgr-iso" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
      <polygon points="0 0, 7 3.5, 0 7" fill="#0284c7"/>
    </marker>
  </defs>
  <rect x="70" y="20" width="90" height="36" rx="6" fill="#eef2ff" stroke="#4f46e5" stroke-width="1.5"/>
  <text x="115" y="42" text-anchor="middle" font-size="13" font-weight="700" fill="#1e1b4b">G</text>

  <rect x="330" y="20" width="150" height="36" rx="6" fill="#ecfdf5" stroke="#059669" stroke-width="1.5"/>
  <text x="405" y="42" text-anchor="middle" font-size="12" font-weight="700" fill="#064e3b">im(φ) ≤ H</text>

  <rect x="190" y="76" width="120" height="36" rx="6" fill="#f0f9ff" stroke="#0284c7" stroke-width="1.5"/>
  <text x="250" y="98" text-anchor="middle" font-size="12" font-weight="700" fill="#0c4a6e">G / ker(φ)</text>

  <line x1="160" y1="38" x2="326" y2="38" stroke="#0284c7" stroke-width="1.6" marker-end="url(#jgr-iso)"/>
  <text x="243" y="31" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0369a1">φ (homomorphism)</text>

  <line x1="125" y1="56" x2="188" y2="86" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jgr-iso)"/>
  <text x="135" y="80" text-anchor="middle" font-size="10" font-weight="600" fill="#0369a1">π (onto)</text>

  <line x1="310" y1="86" x2="380" y2="58" stroke="#0284c7" stroke-width="1.5" marker-end="url(#jgr-iso)"/>
  <text x="366" y="82" text-anchor="middle" font-size="10" font-weight="700" fill="#0369a1">φ̄ (≅ iso)</text>

  <rect x="515" y="24" width="150" height="80" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
  <text x="590" y="42" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Common Quotients</text>
  <text x="525" y="59" font-size="9.5" fill="#334155">ℝ / ℤ ≅ S¹ (unit circle)</text>
  <text x="525" y="74" font-size="9.5" fill="#334155">GLₙ(ℝ) / SLₙ(ℝ) ≅ ℝ*</text>
  <text x="525" y="89" font-size="9.5" fill="#334155">Sₙ / Aₙ ≅ ℤ₂ (n ≥ 2)</text>
</svg>`, 'For any homomorphism φ: G → H, the induced map φ̄(gK) = φ(g) is a well-defined isomorphism G/K ≅ im(φ).')}
${trap('<b>Homomorphism into an Abelian group:</b> If $H$ is abelian and $\\phi: G \\to H$ is a homomorphism, then the commutator subgroup $G\' = [G, G] \\subseteq \\ker(\\phi)$. Thus $\\phi$ factors through the abelianization $G/G\'$. Example: $S_4\' = A_4$, so $S_4/A_4 \\cong \\mathbb{Z}_2$ — there is NO surjective homomorphism from $S_4$ to $\\mathbb{Z}_6$!')}

<h3 data-sec="Counting Subgroups, Class Equation & Sylow Theorems">7. Counting Subgroups, Class Equation &amp; Sylow Theorems</h3>
${bento(
  span(6, F('Class Equation', '$|G| = |Z(G)| + \\sum_{i} [G : C_G(a_i)]$', 'Sum over non-central conjugacy classes')),
  span(6, F('Group of Order $p^2$', '$|G| = p^2 \\implies G \\text{ is abelian}$', 'Either ℤ_{p²} or ℤ_p × ℤ_p'))
)}
${DEF('Sylow Theorems (for $|G| = p^k m$, $p \\nmid m$)', `<ul>
<li><b>Sylow I (Existence):</b> $G$ has at least one subgroup of order $p^k$ (a Sylow $p$-subgroup, $P$).</li>
<li><b>Sylow II (Conjugacy):</b> All Sylow $p$-subgroups are conjugate. Hence $n_p = 1 \\iff P \\trianglelefteq G$.</li>
<li><b>Sylow III (Counting):</b> $n_p \\mid m$ and $n_p \\equiv 1 \\pmod{p}$.</li>
</ul>`)}
${T(['Order $|G|$', 'Classification up to Isomorphism'], [
  ['$p$ (prime)', 'Unique: $\\mathbb{Z}_p$ (cyclic)'],
  ['$p^2$', 'Two abelian: $\\mathbb{Z}_{p^2}$ and $\\mathbb{Z}_p \\times \\mathbb{Z}_p$'],
  ['$pq$ ($p < q$ primes, $p \\nmid q-1$)', 'Unique: $\\mathbb{Z}_{pq}$ (cyclic)'],
  ['$pq$ ($p < q$ primes, $p \\mid q-1$)', 'Two: $\\mathbb{Z}_{pq}$ and one non-abelian'],
  ['$2p$ ($p$ odd prime)', 'Two: $\\mathbb{Z}_{2p}$ and $D_p$']
])}

<h3 data-sec="Worked examples">Worked examples</h3>
${ex('1. Surjective Homomorphisms $C_n \\twoheadrightarrow C_{30}$ (JAM MA 2026 Q47)', 'If there is a surjective group homomorphism from $C_n$ to $C_{30}$, find the total number of distinct surjective homomorphisms.', 'Since $C_n \\twoheadrightarrow C_{30}$ exists, $30 \\mid n$. A homomorphism $\\phi: C_n \\to C_{30}$ is completely determined by $\\phi(1)$, and it is surjective iff $\\phi(1)$ is a <b>generator</b> of $C_{30}$. The number of generators of $C_{30}$ is $\\varphi(30) = \\varphi(2)\\varphi(3)\\varphi(5) = 1 \\cdot 2 \\cdot 4 = \\mathbf{8}$.')}
${ex('2. Surjective Homomorphisms $S_4 \\twoheadrightarrow \\mathbb{Z}_6$ (JAM MA 2025 Q60)', 'Find the number of surjective group homomorphisms from $S_4$ to $\\mathbb{Z}_6$.', 'Because $\\mathbb{Z}_6$ is abelian, any homomorphism $\\phi: S_4 \\to \\mathbb{Z}_6$ must kill the commutator subgroup $S_4\' = A_4$. Hence $\\phi$ factors through $S_4/A_4 \\cong \\mathbb{Z}_2$, so $|\\operatorname{im}(\\phi)|$ divides $2$. Since $|\\mathbb{Z}_6| = 6 > 2$, NO homomorphism can be surjective. Answer: $\\mathbf{0}$.')}
${ex('3. Elements of Order 5 and 7 in Abelian Group of Order 35 (JAM MA 2025 Q59)', 'Let $G$ be an abelian group of order $35$. Let $m = \\#\\{\\text{ord } 5\\}$ and $n = \\#\\{\\text{ord } 7\\}$. Find $m + n$.', 'Since $35 = 5 \\times 7$ is square-free (and $5 \\nmid 7-1$), $G \\cong \\mathbb{Z}_{35}$ is cyclic. In a cyclic group, there are $\\varphi(d)$ elements of order $d$ for every $d \\mid 35$. Thus $m = \\varphi(5) = 4$, $n = \\varphi(7) = 6$, and $m + n = 4 + 6 = \\mathbf{10}$.')}
${ex('4. Centralizer in $S_4$ (JAM MA 2025 Q52)', 'Let $\\sigma = (1\\;2\\;3) \\in S_4$. Find $|\\{\\tau \\in S_4 : \\tau \\sigma \\tau^{-1} = \\sigma\\}|$.', 'This set is the centralizer $C_{S_4}(\\sigma)$. The conjugacy class of a 3-cycle in $S_4$ has $\\binom{4}{3} \\cdot 2! = 8$ elements. By the orbit-stabilizer / index formula, $|C_{S_4}(\\sigma)| = |S_4| / |\\operatorname{cl}(\\sigma)| = 24 / 8 = \\mathbf{3}$ (precisely $\\langle (1\\;2\\;3) \\rangle$).')}
${ex('5. Counting $x^3 = id$ and $x^2 \\neq id$ in $S_4$ (JAM MA 2025 Q13)', 'Let $X = \\{x \\in S_4 : x^3 = id\\}$ and $Y = \\{x \\in S_4 : x^2 \\neq id\\}$. Compare $m = |X|$ and $n = |Y|$.', '$x^3 = id$ means $|x| \\in \\{1, 3\\}$: $m = 1\\text{ (id)} + 8\\text{ (3-cycles)} = \\mathbf{9}$. For $Y$: elements with $x^2 = id$ have $|x| \\in \\{1, 2\\}$, which is $1 + 6\\text{ (transpositions)} + 3\\text{ (double transpositions)} = 10$. Hence $n = 24 - 10 = \\mathbf{14}$. So $m < n$ (in fact $m = 9, n = 14$).')}
${ex('6. Center of Orthogonal Group $O_2(\\mathbb{R})$ (JAM MA 2024 Q12)', 'Let $G = \\{A \\in M_2(\\mathbb{R}) : AA^T = I_2\\}$. Find $|Z(G)|$.', 'Any matrix $A \\in Z(G)$ must commute with the reflection $S = \\operatorname{diag}(1, -1)$ (forcing $A$ to be diagonal) and with the rotation $R_{\\pi/2}$ (forcing equal diagonal entries). Since $A^T A = I_2$, the only possibilities are $I_2$ and $-I_2$. Thus $|Z(G)| = \\mathbf{2}$.')}

<h3 data-sec="Last-minute checklist">Last-minute checklist</h3>
${PTS('Before the exam', [
  'Check <b>cycle types of $S_4$</b>: 1 id, 6 $(ab)$, 3 $(ab)(cd)$, 8 $(abc)$, 6 $(abcd)$.',
  'Remember $|\\operatorname{Hom}(\\mathbb{Z}_m, \\mathbb{Z}_n)| = \\gcd(m,n)$; surjective iff $n \\mid m$ (count = $\\varphi(n)$).',
  'For $\\phi: S_n \\to A$ (abelian), $\\phi$ must factor through $S_n / A_n \\cong \\mathbb{Z}_2$ (for $n \\ge 2$).',
  'Never forget $A_4$ has <b>no subgroup of order 6</b>; $U(8) \\cong V_4$ is NOT cyclic.',
  'Always verify $Z(D_n)$: $\\{e\\}$ for odd $n$, $\\{e, r^{n/2}\\}$ for even $n$.'
])}
{{CTA}}`
