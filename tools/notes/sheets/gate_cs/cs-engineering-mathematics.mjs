// GATE CS Engineering Mathematics — Comprehensive Revision Sheet (v2.1+)
// Build & lint: node tools/notes/build_sheet.mjs cs/engineering-mathematics --exam gate_cs --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/cs-engineering-mathematics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE CS revision guide for Engineering Mathematics (189 PYQs, 2010–2026): Discrete Mathematics (logic, sets, relations, posets, lattices, groups, combinatorics, graph theory), Linear Algebra (matrices, determinants, rank, linear systems, eigenvalues, LU), Probability & Statistics (Bayes, RVs, Binomial, Poisson, Normal, Exponential, Uniform), and Calculus (limits, continuity, MVT, extrema, integration).',
  refs: ['GATE CS Official Syllabus', 'Kenneth H. Rosen · Discrete Mathematics', 'Gilbert Strang · Linear Algebra', 'Sheldon Ross · Probability'],
  scope: 'discrete-math (58) · linear-algebra (53) · probability-statistics (49) · calculus (29) · 189 tagged PYQs.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', '13–15 Marks (~189 PYQs)'],
  ['PYQ Split', 'DM 31% · LA 28% · PS 26% · Calc 15%'],
  ['Format', '53% MCQ · 38% NAT · 9% MSQ'],
  ['Syllabus', 'GATE CS Official'],
])}
${MAP('Big-Picture Concept Map — Engineering Mathematics', G.conceptMap, 'All four official GATE CS Engineering Mathematics subtopics with their 2010–2026 PYQ share.')}

${h3(1, 'Discrete Math I — Propositional & First-Order Logic')}
${C(r`<p>Propositional logic manipulates Boolean truth values with connectives ($\neg,\land,\lor,\to,\leftrightarrow$). First-order (predicate) logic adds quantifiers $\forall$ (for all) and $\exists$ (there exists). Most GATE CS logic questions test <b>equivalence</b>, <b>tautology/satisfiability</b>, or <b>negating nested quantifiers</b>.</p>`)}
${bento(
  span(6, F('Implication & Contrapositive', r`$p\to q \equiv \neg p\lor q \equiv \neg q\to \neg p$`, r`converse $q\to p$ and inverse $\neg p\to\neg q$ are NOT equivalent to $p\to q$`)),
  span(6, F('De Morgan’s Laws', r`$\neg(p\land q)\equiv \neg p\lor\neg q,\quad \neg(p\lor q)\equiv \neg p\land\neg q$`, r`push negation inward and flip $\land\leftrightarrow\lor$`)),
  span(6, F('Quantifier Negation', r`$\neg(\forall x\,P(x))\equiv \exists x\,\neg P(x)$`, r`$\neg(\exists x\,P(x))\equiv \forall x\,\neg P(x)$; flip quantifier and negate body`)),
  span(6, F('Biconditional & XOR', r`$p\leftrightarrow q\equiv(p\to q)\land(q\to p)$`, r`$p\oplus q\equiv(p\lor q)\land\neg(p\land q)\equiv\neg(p\leftrightarrow q)$`)),
)}
${T('Rules of Inference (Quick Recognition)',
  ['Rule', 'Premises', 'Conclusion', 'Common Trap'],
  [
    ['<b>Modus Ponens</b>', r`$p,\ p\to q$`, r`$q$`, 'Valid; affirming the antecedent'],
    ['<b>Modus Tollens</b>', r`$\neg q,\ p\to q$`, r`$\neg p$`, 'Valid; denying the consequent'],
    ['<b>Hypothetical Syllogism</b>', r`$p\to q,\ q\to r$`, r`$p\to r$`, 'Transitivity of implication'],
    ['<b>Affirming Consequent</b>', r`$q,\ p\to q$`, r`$p$`, '<b>Fallacy!</b> ($p$ could be false)'],
  ],
)}
${grid(2,
  DEF('Tautology, Contradiction & Satisfiability', r`A formula is a <b>tautology</b> if true under all assignments, a <b>contradiction</b> if false under all, and <b>satisfiable</b> if true under at least one. A formula $\phi$ is a tautology iff $\neg\phi$ is unsatisfiable.`),
  box('trap', 'Trap — Quantifier Order Matters', r`<p>$\exists x\,\forall y\,P(x,y)$ implies $\forall y\,\exists x\,P(x,y)$, but the <b>converse is false</b>. Also $\forall x(P(x)\lor Q(x))$ is weaker than $(\forall x\,P(x))\lor(\forall x\,Q(x))$.</p>`),
)}

${h3(2, 'Discrete Math II — Sets, Relations, Posets & Lattices')}
${C(r`<p>For a finite set $A$ with $|A|=n$, there are $2^n$ subsets and $2^{n^2}$ binary relations on $A$. Relations are classified by reflexivity, symmetry, antisymmetry, and transitivity—leading to <b>equivalence relations</b> (partitions) and <b>partial orders</b> (Hasse diagrams and lattices).</p>`)}
${bento(
  span(4, F('Reflexive Relations', r`count $= 2^{n(n-1)}$`, r`all $(a,a)\in R$`)),
  span(4, F('Symmetric Relations', r`count $= 2^{n(n+1)/2}$`, r`$(a,b)\in R\Rightarrow(b,a)\in R$`)),
  span(4, F('Antisymmetric Relations', r`count $= 2^n\cdot 3^{n(n-1)/2}$`, r`$(a,b),(b,a)\in R\Rightarrow a=b$`)),
  span(6, F('Equivalence Relation', r`reflexive + symmetric + transitive`, r`partitions $A$ into disjoint equivalence classes; count = Bell number $B_n$`)),
  span(6, F('Partial Order (Poset)', r`reflexive + antisymmetric + transitive`, r`drawn as Hasse diagram (no loops, no transitive edges)`)),
)}
${SPLIT(
  MAP('Hasse Diagram — Divisibility Poset (D₁₂, |)', G.hasseDiagram),
  PTS('Key Poset Properties', [
    r`<b>Minimal element</b>: $1$ (also least element). <b>Maximal element</b>: $12$ (also greatest element).`,
    r`<b>Cover relation</b>: edge drawn only when no intermediate element exists (e.g., $2\mid 6$ is drawn, $1\mid 6$ is omitted).`,
    r`<b>Lattice</b>: every pair $(a,b)$ has a unique <b>LUB</b> (join $\operatorname{lcm}(a,b)$) and <b>GLB</b> (meet $\gcd(a,b)$).`,
    r`<b>Complement</b> of $a$: $b$ with $a\lor b=12$ and $a\land b=1$ (here $4$ and $3$ are complements).`,
  ]),
  68,
)}
${grid(2,
  DEF('Injection, Surjection & Bijection', r`For $f:A\to B$ with $|A|=m,|B|=n$: total functions $=n^m$; injective $=P(n,m)$ (needs $m\le n$); surjective $=\sum_{k=0}^n(-1)^k\binom{n}{k}(n-k)^m$ (needs $m\ge n$); bijective $=n!$ (when $m=n$).`),
  box('key', 'Key Idea — Symmetric & Antisymmetric', r`<p>A relation is <b>both</b> symmetric and antisymmetric iff it is a subset of the identity relation $\{(a,a):a\in A\}$ (count $=2^n$).</p>`),
)}

<!--pb-->
${h3(3, 'Discrete Math III — Combinatorics, Recurrences & Groups')}
${C(r`<p>Counting problems rely on the <b>Addition/Multiplication rules</b>, <b>Pigeonhole Principle</b>, <b>Inclusion–Exclusion</b>, and <b>generating functions</b>. Algebraic structures build sequentially: closure → associativity → identity → inverses → commutativity.</p>`)}
${bento(
  span(6, F('Stars & Bars (Non-neg Ints)', r`$x_1+\dots+x_k=n:\ \binom{n+k-1}{k-1}$`, r`for positive ints ($x_i\ge 1$): $\binom{n-1}{k-1}$`)),
  span(6, F('Derangements $D_n$', r`$D_n=n!\sum_{k=0}^n\dfrac{(-1)^k}{k!}\approx\dfrac{n!}{e}$`, r`permutations with no fixed points ($D_1=0,D_2=1,D_3=2,D_4=9$)`)),
  span(6, F('Inclusion–Exclusion (3 Sets)', r`$|A\cup B\cup C|=\sum|A|-\sum|A\cap B|+|A\cap B\cap C|$`, r`alternating signs for arbitrary $n$ sets`)),
  span(6, F('Pigeonhole Principle', r`$\lceil n/k \rceil$ items in some bin`, r`for $n$ objects placed into $k$ containers`)),
)}
${MATRIX('Algebraic Structures Hierarchy',
  ['Structure', 'Closure', 'Associative', 'Identity $e$', 'Inverse $a^{-1}$', 'Commutative'],
  [
    ['<b>Semigroup</b>', 'Yes', 'Yes', 'No', 'No', 'No'],
    ['<b>Monoid</b>', 'Yes', 'Yes', 'Yes', 'No', 'No'],
    ['<b>Group</b> $(G,*)$', 'Yes', 'Yes', 'Yes', 'Yes', 'No'],
    ['<b>Abelian Group</b>', 'Yes', 'Yes', 'Yes', 'Yes', 'Yes'],
  ],
)}
${grid(2,
  DEF('Lagrange’s Theorem & Cyclic Groups', r`For any subgroup $H$ of finite group $G$, $|H|$ divides $|G|$. The order of every element $a\in G$ divides $|G|$. Every group of prime order $p$ is cyclic and abelian.`),
  box('key', 'Key Idea — Linear Recurrence', r`<p>For $a_n=c_1a_{n-1}+c_2a_{n-2}$, solve $r^2-c_1r-c_2=0$. Distinct roots give $a_n=A r_1^n+B r_2^n$; repeated root $r$ gives $(A+Bn)r^n$.</p>`),
)}

${h3(4, 'Discrete Math IV — Graph Theory & Trees')}
${C(r`<p>A simple undirected graph $G=(V,E)$ with $n=|V|$ vertices and $m=|E|$ edges satisfies the <b>handshaking lemma</b>. GATE CS frequently tests trees, bipartite graphs, Eulerian vs Hamiltonian conditions, graph coloring, and Euler’s planar formula.</p>`)}
${MAP('Graph Theory Property Hierarchy', G.graphHierarchy, 'Quick visual map connecting trees, bipartite graphs, Eulerian trails, Hamiltonian cycles, and planar graphs.')}
${bento(
  span(4, F('Handshaking Lemma', r`$\sum_{v\in V}\deg(v)=2m$`, r`even # of odd-degree vertices`)),
  span(4, F('Complete Graph $K_n$', r`$m=\binom{n}{2}=\dfrac{n(n-1)}{2}$`, r`$\chi(K_n)=n$; regular of degree $n-1$`)),
  span(4, F('Euler Planar Formula', r`$V-E+F=2$`, r`simple planar: $E\le 3V-6$ (no $K_5,K_{3,3}$)`)),
  span(6, F('Tree Characterization', r`$m=n-1$, connected, acyclic`, r`unique path between any two vertices; $\chi=2$`)),
  span(6, F('Chromatic Number $\chi(G)$', r`$\chi(C_n)=2$ (even), $3$ (odd)`, r`every planar graph is 4-colorable ($\chi\le 4$)`)),
)}
${VS(
  { title: 'Eulerian Graph', items: [r`Visits every <b>edge</b> exactly once.`, r`Euler circuit iff connected & <b>all degrees even</b>.`, r`Euler path iff connected & 0 or 2 odd-degree vertices.`, r`Decidable in polynomial time $O(V+E)$.`] },
  { title: 'Hamiltonian Graph', items: [r`Visits every <b>vertex</b> exactly once.`, r`No simple necessary & sufficient condition.`, r`Dirac: $\deg(v)\ge n/2$ ($n\ge 3$) is sufficient.`, r`NP-complete decision problem.`] },
)}

<!--pb-->
${h3(5, 'Linear Algebra I — Matrices, Determinants & Rank')}
${C(r`<p>Linear Algebra accounts for 28% of GATE CS Engineering Mathematics (53 PYQs). Focus on <b>determinant scaling</b>, <b>rank–nullity</b>, <b>special matrices</b> (orthogonal, symmetric, skew-symmetric, idempotent), and <b>elementary row operations</b>.</p>`)}
${bento(
  span(6, F('Determinant Scaling & Product', r`$\det(kA)=k^n\det(A),\quad \det(AB)=\det(A)\det(B)$`, r`for $n\times n$ matrix $A$; $\det(A^{-1})=1/\det(A)$`)),
  span(6, F('Rank–Nullity Theorem', r`$\operatorname{rank}(A)+\operatorname{nullity}(A)=n$`, r`for $m\times n$ matrix $A$ ($n$ = number of columns)`)),
  span(6, F('Trace & Product of Eigenvalues', r`$\operatorname{tr}(A)=\sum\lambda_i,\quad \det(A)=\prod\lambda_i$`, r`trace is invariant under similarity $P^{-1}AP$`)),
  span(6, F('Orthogonal Matrix $Q$', r`$Q^TQ=QQ^T=I\implies Q^{-1}=Q^T$`, r`$\det(Q)=\pm 1$; preserves length $\|Qx\|=\|x\|$`)),
)}
${T('Special Square Matrices — Quick Properties',
  ['Type', 'Definition', 'Eigenvalues', 'Key Property'],
  [
    ['<b>Symmetric</b>', r`$A^T=A$`, 'Always real', r`Eigenvectors for distinct $\lambda$ are orthogonal`],
    ['<b>Skew-symmetric</b>', r`$A^T=-A$`, 'Zero or pure imaginary', r`Odd $n\implies\det(A)=0$; diagonal $=0$`],
    ['<b>Idempotent</b>', r`$A^2=A$`, r`$\lambda\in\{0,1\}$`, r`$\operatorname{rank}(A)=\operatorname{tr}(A)$`],
    ['<b>Nilpotent</b>', r`$A^k=0$`, 'All $\lambda=0$', r`$\operatorname{tr}(A)=0,\ \det(A)=0$`],
  ],
)}
${box('trap', 'Trap — Null Space & Singular Matrix', r`<p>If any non-zero vector $\mathbf{v}\ne\mathbf{0}$ lies in $\operatorname{Null}(A)$ (e.g., $(0,1,0,\dots,0)$), then $A\mathbf{v}=\mathbf{0}$, so $0$ is an eigenvalue, $\det(A)=0$, $A$ is singular, and $\operatorname{rank}(A)\le n-1$.</p>`)}

${h3(6, 'Linear Algebra II — Linear Systems Ax = b & Eigenvalues')}
${C(r`<p>For a linear system $A\mathbf{x}=\mathbf{b}$ with $m$ equations and $n$ unknowns, solution existence and uniqueness depend solely on comparing $\operatorname{rank}(A)$ with $\operatorname{rank}([A\mid\mathbf{b}])$ (Rouché–Capelli theorem).</p>`)}
${SPLIT(
  MAP('Geometric Action of Eigenvalues & Eigenvectors', G.eigenGeom),
  PTS('Eigenvalue Takeaways', [
    r`Symmetric $A=\begin{pmatrix}2&1\\1&2\end{pmatrix}$ maps the unit circle into an ellipse aligned along its orthogonal eigenvectors.`,
    r`$\mathbf{v}_1=(1,1)/\sqrt{2}$ is stretched by $\lambda_1=3$; $\mathbf{v}_2=(-1,1)/\sqrt{2}$ is preserved with $\lambda_2=1$.`,
    r`<b>Characteristic equation</b>: $\det(A-\lambda I)=0$.`,
    r`<b>Cayley–Hamilton</b>: every matrix satisfies its own characteristic polynomial $p(A)=0$.`,
  ]),
  78,
)}
${MATRIX('Consistency & Solutions of Ax = b (m × n)',
  ['Condition', 'System Type', 'Number of Solutions'],
  [
    [r`$\operatorname{rank}(A) \lt \operatorname{rank}([A\mid\mathbf{b}])$`, 'Inconsistent', 'No solution (0)'],
    [r`$\operatorname{rank}(A)=\operatorname{rank}([A\mid\mathbf{b}])=n$`, 'Consistent (full column rank)', 'Unique solution (1)'],
    [r`$\operatorname{rank}(A)=\operatorname{rank}([A\mid\mathbf{b}]) \lt n$`, 'Consistent (underdetermined)', r`Infinitely many ($n-r$ free vars)`],
  ],
)}
${bento(
  span(6, F('Algebraic vs Geometric Multiplicity', r`$1 \le \operatorname{GM}(\lambda) \le \operatorname{AM}(\lambda) \le n$`, r`diagonalizable iff $\operatorname{GM}(\lambda)=\operatorname{AM}(\lambda)$ for all $\lambda$`)),
  span(6, F('Eigenvalues of Powers & Inverses', r`$A^k\to\lambda^k,\quad A^{-1}\to 1/\lambda,\quad A+cI\to\lambda+c$`, r`same eigenvectors; $\max\operatorname{AM}=n$ for any $n\times n$ matrix`)),
)}

<!--pb-->
${h3(7, 'Probability & Statistics I — Axioms, Bayes & Random Variables')}
${C(r`<p>Probability & Statistics contributes 49 PYQs (26%). The most common traps involve <b>conditional probability / urn models</b>, <b>mutually exclusive vs independent</b> events, and <b>linearity of expectation</b> (which holds even for dependent variables!).</p>`)}
${MAP('Polya Urn Probability Tree (2-Step Model)', G.bayesTree, 'Drawing a ball and replacing it with two of the same color: P(equal R and B after 2 steps) = P(RB) + P(BR) = 1/6 + 1/6 = 1/3.')}
${bento(
  span(6, F('Conditional & Bayes Theorem', r`$P(H_k\mid E)=\dfrac{P(H_k)\,P(E\mid H_k)}{\sum_i P(H_i)\,P(E\mid H_i)}$`, r`denominator is total probability $P(E)$`)),
  span(6, F('Linearity of Expectation & Variance', r`$E[aX+bY]=aE[X]+bE[Y]$`, r`for independent $X,Y$: $\operatorname{Var}(aX+bY)=a^2\operatorname{Var}(X)+b^2\operatorname{Var}(Y)$`)),
  span(6, F('Independence vs Mutual Exclusion', r`$P(A\cap B)=P(A)P(B)$ (indep.)`, r`if $P(A),P(B)\gt 0$, disjoint events are NEVER independent`)),
  span(6, F('Variance & Covariance', r`$\operatorname{Var}(X)=E[X^2]-(E[X])^2$`, r`$\operatorname{Cov}(X,Y)=E[XY]-E[X]E[Y]$`)),
)}
${grid(2,
  STEPS('Expectation & Variance Shortcut', [
    r`Decompose complex random variables into indicator variables $X=\sum I_k$.`,
    r`Use linearity $E[X]=\sum E[I_k]=\sum P(A_k)$ (no independence needed!).`,
    r`For variance, check independence first; otherwise add $2\operatorname{Cov}(X_i,X_j)$.`,
  ]),
  box('key', 'Key Idea — Markov & Chebyshev Bounds', r`<p><b>Markov</b> ($X\ge 0$): $P(X\ge a)\le E[X]/a$.<br><b>Chebyshev</b>: $P(|X-\mu|\ge k\sigma)\le 1/k^2$.</p>`),
)}

${h3(8, 'Probability & Statistics II — Standard Distributions')}
${C(r`<p>Recognize distribution PDFs/PMFs instantly by their algebraic form—GATE CS frequently gives an explicit Gaussian $f(x)$ or Poisson/Exponential formula and asks for $\mu$, $\sigma^2$, or a tail probability.</p>`)}
${T('Discrete & Continuous Distributions Summary',
  ['Distribution', 'PMF / PDF', 'Mean $E[X]$', 'Variance $\\operatorname{Var}(X)$'],
  [
    ['<b>Binomial</b>$(n,p)$', r`$\binom{n}{k}p^k(1-p)^{n-k}$`, r`$np$`, r`$np(1-p)$`],
    [r`<b>Poisson</b>$(\lambda)$`, r`$e^{-\lambda}\lambda^k/k!$`, r`$\lambda$`, r`$\lambda$`],
    [r`<b>Geometric</b>$(p)$`, r`$(1-p)^{k-1}p,\ k\ge 1$`, r`$1/p$`, r`$(1-p)/p^2$`],
    [r`<b>Uniform</b>$(a,b)$`, r`$1/(b-a),\ x\in[a,b]$`, r`$(a+b)/2$`, r`$(b-a)^2/12$`],
    [r`<b>Exponential</b>$(\lambda)$`, r`$\lambda e^{-\lambda x},\ x\ge 0$`, r`$1/\lambda$`, r`$1/\lambda^2$`],
    [r`<b>Normal</b>$(\mu,\sigma^2)$`, r`$\dfrac{1}{\sigma\sqrt{2\pi}}e^{-(x-\mu)^2/(2\sigma^2)}$`, r`$\mu$`, r`$\sigma^2$`],
  ],
)}
${grid(2,
  MAP('Normal Empirical Rule (68–95–99.7%)', G.normalRule, 'Match the exponent −(x−μ)²/(2σ²) directly to read μ and σ.'),
  MAP('Binomial vs Poisson Approximation', G.binomPoisson, 'For large n and small p, Poisson(λ = np) closely tracks Binomial(n, p).'),
)}

<!--pb-->
${h3(9, 'Calculus — Limits, Continuity, MVT, Extrema & Integration')}
${C(r`<p>Calculus (29 PYQs, 15%) emphasizes <b>L’Hôpital’s rule</b>, <b>continuity & differentiability at piece-wise/abs-value points</b>, <b>Mean Value Theorems</b>, <b>local/global extrema</b>, and <b>symmetric definite integrals</b>.</p>`)}
${SPLIT(
  MAP('Extrema & Inflection Points — f(x) = x³ − 3x', G.calculusExtrema),
  PTS('Calculus Takeaways', [
    r`<b>First derivative test</b>: $f'(x)=3x^2-3=0\implies x=\pm 1$ (critical points).`,
    r`<b>Second derivative test</b>: $f''(x)=6x$. $f''(-1)=-6\lt 0$ (local max); $f''(1)=6\gt 0$ (local min).`,
    r`<b>Inflection point</b>: $f''(x)=0$ with sign change at $x=0$.`,
    r`<b>Even/Odd Integral</b>: on $[-a,a]$, odd terms integrate to $0$; even terms double: $2\int_0^a f(x)\,dx$.`,
  ]),
  78,
)}
${bento(
  span(6, F('Standard Limits', r`$\lim_{x\to 0}\dfrac{\sin x}{x}=1,\quad \lim_{x\to\infty}\left(1+\dfrac{a}{x}\right)^x=e^a$`, r`L’Hôpital applies ONLY to $0/0$ or $\infty/\infty$`)),
  span(6, F('Lagrange MVT & Rolle’s Theorem', r`$f'(c)=\dfrac{f(b)-f(a)}{b-a}$ for some $c\in(a,b)$`, r`requires continuity on $[a,b]$ & differentiability on $(a,b)$`)),
  span(6, F('Definite Integral Symmetry', r`$\int_{-a}^a (f_{\text{even}}+f_{\text{odd}})\,dx=2\int_0^a f_{\text{even}}\,dx$`, r`King’s rule: $\int_a^b f(x)\,dx=\int_a^b f(a+b-x)\,dx$`)),
  span(6, F('Taylor Series (Maclaurin)', r`$e^x=\sum\dfrac{x^n}{n!},\quad \sin x=x-\dfrac{x^3}{3!}+\dots$`, r`$\cos x=1-\dfrac{x^2}{2!}+\dots$ (useful for limits)`)),
)}

<!--pb-->
${h3(10, 'Worked Examples (GATE CS PYQ Archetypes) & Checklist')}
${grid(2,
  ex('Ex 1 · Determinant Scaling (2026s2-q55)', r`<p>Given a $4\times 4$ matrix $A$ with $\det(A)=3$, find $\det(2A)$.</p><p><b>Thought:</b> Factor $2$ out of each of the $n=4$ rows: $\det(kA)=k^n\det(A)$.</p>`, r`$\det(2A)=2^4\times 3 = 16\times 3 = \mathbf{48}$`),
  ex('Ex 2 · Infinite Solutions (2026s2-q38)', r`<p>System: $ax+y=b$ and $16x+ay=24$ has multiple solutions. Find $ab$.</p><p><b>Thought:</b> Infinite solutions $\implies \frac{a}{16}=\frac{1}{a}=\frac{b}{24}\implies a^2=16\implies a=\pm 4$. For $a=4$: $b=6$ ($ab=24$). For $a=-4$: $b=-6$ ($ab=24$).</p>`, r`$a\cdot b = \mathbf{24}$ (same for both signs!)`),
  ex('Ex 3 · Polya Urn Probability (2026s1-q35)', r`<p>Urn has 1 red, 1 blue. Pick uniformly, replace with another of the same color. Find $P(\text{equal R, B after 2 steps})$.</p><p><b>Thought:</b> Paths are $(R,B)$ and $(B,R)$: $\frac{1}{2}\cdot\frac{1}{3}+\frac{1}{2}\cdot\frac{1}{3}$.</p>`, r`$P = \frac{1}{6}+\frac{1}{6} = \mathbf{1/3}$`),
  ex('Ex 4 · Normal PDF Match (2026s2-q35)', r`<p>Given $f(x)=\dfrac{1}{3\sqrt{2\pi}}\exp\left(-\dfrac{x^2}{18}\right)$, identify mean $\mu$ and variance $\sigma^2$.</p><p><b>Thought:</b> Compare with $\dfrac{1}{\sigma\sqrt{2\pi}}\exp\left(-\dfrac{(x-\mu)^2}{2\sigma^2}\right)$.</p>`, r`$\mu=\mathbf{0},\ \sigma=\mathbf{3},\ \sigma^2=\mathbf{9}$`),
  ex('Ex 5 · Equivalence Relation (2026s2-q36)', r`<p>On $\{1,\dots,10\}$, $(x,y)\in R$ iff $xy$ is a perfect square. Check R, S, T.</p><p><b>Thought:</b> $x^2$ is a square (reflexive). $xy=yx$ (symmetric). If $xy=a^2, yz=b^2$, then $xz=(ab/y)^2\in\mathbb{Z}$ (transitive).</p>`, r`<b>Reflexive, Symmetric & Transitive</b> (Equivalence)`),
  ex('Ex 6 · Symmetric Integral (2026s2-q37)', r`<p>Evaluate $I(a)=\int_{-1}^1(3x^2-ax+1)\,dx$.</p><p><b>Thought:</b> $-ax$ is odd $\implies\int_{-1}^1(-ax)\,dx=0$. Remaining even part: $2\int_0^1(3x^2+1)\,dx=2[x^3+x]_0^1=4$.</p>`, r`$I(a)=\mathbf{4}$ (independent of $a$!)`),
)}
${PTS('Last-Minute Exam Checklist', [
  r`<b>Logic</b>: always verify quantifier order ($\exists x\forall y \implies \forall y\exists x$, not vice versa).`,
  r`<b>Relations</b>: check reflexive, symmetric, antisymmetric, transitive independently; remember $2^{n(n-1)}$ reflexive, $2^{n(n+1)/2}$ symmetric.`,
  r`<b>Graphs</b>: verify handshaking ($\sum\deg=2m$), tree ($m=n-1$), Eulerian (all even degrees), planar ($m\le 3n-6$).`,
  r`<b>Linear Algebra</b>: $\det(kA)=k^n\det(A)$, $\operatorname{tr}(A)=\sum\lambda_i$, $\det(A)=\prod\lambda_i$, rank + nullity $=n$.`,
  r`<b>Probability</b>: match Normal exponent $-(x-\mu)^2/(2\sigma^2)$; check Poisson ($\mu=\sigma^2=\lambda$) vs Binomial ($\sigma^2\lt\mu$).`,
  r`<b>Calculus</b>: drop odd terms on $[-a,a]$; check L’Hôpital conditions ($0/0$ or $\infty/\infty$) before differentiating.`,
])}
{{CTA}}`
