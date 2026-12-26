// JEE Main Mathematics Ch 01: Sets, Relations & Functions (with Inverse Trigonometric Functions)
// Build and lint: node tools/notes/build_sheet.mjs math/sets-relations-functions --dpi 75
import { C, F, T, bento, box, grid, h3, span } from '../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-sets-relations-functions.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'The foundation of JEE Calculus and Algebra: set algebra, counting relations and equivalence classes, domain/range and map counting, greatest-integer and fractional-part functions, and principal branches and identities of inverse trigonometric functions.',
  refs: ['NCERT XI · Sets; Relations & Functions', 'NCERT XII · Relations & Functions; Inverse Trig'],
  scope: 'sets · Venn counting · relations & equivalence · functions, domain, range & map counting · [x] & {x} · inverse trigonometric functions.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (2–3 Qs / shift)'],
  ['PYQ Split', 'Functions 38% · Relations 25% · ITF 24% · Sets 13%'],
  ['Format', '79% MCQ · 21% Numerical'],
  ['Syllabus', 'NTA Unit 1 + Unit 14 (ITF)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every function is a restricted relation; restricting a function to a monotonic branch gives its inverse.')}

${h3(1, 'Sets, Algebra & Venn Counting')}
${C(r`<p>A <b>set</b> is a well-defined unordered collection of distinct objects. Use <b>inclusion–exclusion</b> for counting and <b>De Morgan’s laws</b> to flip complements between unions and intersections.</p>`)}
${DEF('Power Set & Cartesian Product', r`If $|A|=m$ and $|B|=n$, then $P(A)$ has $2^m$ subsets ($2^m-1$ non-empty) and $A\times B$ has $mn$ ordered pairs.`)}
${SPLIT(G.venn3, [
  F('2-Set Union & Difference', r`$n(A\cup B)=n(A)+n(B)-n(A\cap B)$<br>$n(A-B)=n(A)-n(A\cap B)$`, r`$A\Delta B=(A-B)\cup(B-A)$ (symmetric difference)`),
  F('De Morgan & Distributive Laws', r`$(A\cup B)'=A'\cap B',\quad (A\cap B)'=A'\cup B'$<br>$A\cap(B\cup C)=(A\cap B)\cup(A\cap C)$`),
  F('3-Set Inclusion–Exclusion', r`$n(A\cup B\cup C)=\sum n(A)-\sum n(A\cap B)+n(A\cap B\cap C)$`, r`exactly 2 sets: $\sum n(A\cap B)-3n(A\cap B\cap C)$`),
].join(''), 74)}
${grid(2,
  NCERT(r`<p>Subset-count difference $2^m-2^n=56$ factors as $2^n(2^{m-n}-1)=8\times 7 \implies n=3,\,m=6$.</p>`),
  box('trap', 'Trap', r`<p><b>Mathematical Reasoning</b> (tautology, negation) was removed from JEE Main; 2019 PYQs tagged under Sets belong to that dropped topic.</p>`),
)}

${h3(2, 'Relations & Equivalence Classes')}
${C(r`<p>A <b>relation</b> $R$ from $A$ to $B$ is any subset of $A\times B$. On a set $A$ with $|A|=n$, an <b>equivalence relation</b> partitions $A$ into disjoint equivalence classes.</p>`)}
${bento(
  span(6, F('Total & Reflexive Relations', r`$\text{All}=2^{n^2},\quad \text{Refl}=2^{n^2-n}$`, r`diagonal has $n$ pairs`)),
  span(6, F('Symmetric & Refl+Sym', r`$\text{Sym}=2^{n(n+1)/2},\quad \text{R+S}=2^{n(n-1)/2}$`, r`choose upper triangle`)),
  span(5, F('Antisymmetric Relations', r`$\text{Anti}=2^n\cdot 3^{n(n-1)/2}$`, r`each off-diag pair: $(a,b)$, $(b,a)$, or neither`)),
  span(7, F('Equivalence Relations (Bell Numbers $B_n$)', r`$B_1=1,\ B_2=2,\ B_3=5,\ B_4=15,\ B_5=52$`, r`partitions of $n$ elements; smallest $\Delta=\{(a,a)\}$, largest $A\times A$`)),
)}
${MATRIX('Checking Properties of a Relation $R$ on $A$',
  ['Property', 'Condition for all $a,b,c\\in A$', 'Quick Test / Counterexample'],
  [
    ['<b>Reflexive</b>', r`$(a,a)\in R\ \forall a\in A$`, r`Every diagonal pair present; empty $R$ fails if $A\neq\emptyset$`],
    ['<b>Symmetric</b>', r`$(a,b)\in R \implies (b,a)\in R$`, r`Reverse every arrow; empty $R$ is vacuously symmetric`],
    ['<b>Transitive</b>', r`$(a,b),(b,c)\in R \implies (a,c)\in R$`, r`No broken 2-step chain; empty $R$ is vacuously transitive`],
    ['<b>Equivalence</b>', r`Reflexive + Symmetric + Transitive`, r`Look for $g(x)=g(y)$ form (e.g. $\sec^2x-\tan^2y=1 \iff \tan^2x=\tan^2y$)`],
  ],
)}
${grid(2,
  STEPS('Minimum Pairs to Make $R$ an Equivalence', [
    r`<b>Reflexive:</b> add every missing $(a,a)$ for $a\in A$.`,
    r`<b>Symmetric:</b> add $(b,a)$ for every $(a,b)\in R$.`,
    r`<b>Transitive:</b> merge connected nodes into classes; each class of size $k$ needs all $k^2$ pairs.`,
  ]),
  box('key', 'Key Idea — Integer Inequality Counts', r`<p>To count integer pairs in $4x^2+y^2 \lt 52$, iterate over the tighter variable ($x=-3\dots 3$) and count valid $y$ values per row using $\pm$ symmetry.</p>`),
)}

${h3(3, 'Functions — Domain, Range & Counting Maps')}
${C(r`<p>A <b>function</b> $f:A\to B$ assigns each $x\in A$ a <b>unique</b> $f(x)\in B$. Every element of $A$ must be used exactly once.</p>`)}
${GALLERY('Visualizing Injectivity, Surjectivity & Bijections', G.mapOneOneInto, G.mapManyOneOnto, G.mapBijection)}
${bento(
  span(5, F('Total & One-One Maps', r`$\text{All}=n^m,\quad \text{1–1}={}^nP_m=\dfrac{n!}{(n-m)!}$`, r`$|A|=m,\ |B|=n$; 1–1 requires $m\le n$`)),
  span(7, F('Onto Maps (Surjections, $m\\ge n$) & Bijections', r`$\text{Onto}=\sum_{k=0}^{n}(-1)^k\binom{n}{k}(n-k)^m\ \ (4\to 3: 36)$`, r`for $n=2$: $2^m-2$; bijection iff 1–1 & onto ($m=n\implies n!$)`)),
  span(6, F('Rational Quadratic Range', r`$y=\dfrac{ax^2+bx+c}{px^2+qx+r} \implies \Delta_x \ge 0$`, r`solve $x$-quadratic discriminant $\ge 0$; check common factors!`)),
  span(6, F('Even–Odd Decomposition & Period', r`$f_e=\dfrac{f(x)+f(-x)}{2},\quad f_o=\dfrac{f(x)-f(-x)}{2}$`, r`period of $f(ax+b)$ is $T/|a|$; $|\sin x|,|\cos x|\to \pi$; $\sin^4x+\cos^4x\to \pi/2$`)),
)}
${grid(2,
  STEPS('5-Rule Domain Checklist', [
    r`Even roots $\sqrt{g(x)}$: require $g(x)\ge 0$.`,
    r`Denominators: require $q(x)\neq 0$.`,
    r`Logarithm $\log_b a$: $a \gt 0$, $b \gt 0$, $b\neq 1$.`,
    r`$\sin^{-1}g(x), \cos^{-1}g(x)$: $-1\le g(x)\le 1$.`,
    r`Solve rational inequalities by <b>sign scheme</b>, never cross-multiply.`,
  ]),
  box('trap', 'Trap — Composition & Codomain', r`<p>Domain of $f\circ g$ is $\{x\in D_g : g(x)\in D_f\}$, not $D_g$. Also, changing the <b>codomain</b> changes whether $f$ is onto or into!</p>`),
)}

${h3(4, 'Special Functions ([x], {x}), Inverse & Functional Equations')}
${C(r`<p>Every real number splits uniquely as $x=[x]+\{x\}$, where $[x]\in\mathbb{Z}$ is the <b>greatest integer</b> $\le x$ and $0\le\{x\}\lt 1$ is the <b>fractional part</b>.</p>`)}
${GALLERY('Step & Sawtooth Graphs', G.gifPlot, G.fracPlot)}
${bento(
  span(6, F('Greatest Integer Function [x]', r`$x-1 \lt [x]\le x,\quad [x+n]=[x]+n\ (n\in\mathbb{Z})$`, r`$[x]+[-x]=0$ if $x\in\mathbb{Z}$, else $-1$`)),
  span(6, F('Fractional Part & Composition Inverse', r`$\{x\}=x-[x]\in[0,1),\quad (f\circ g)^{-1}=g^{-1}\circ f^{-1}$`, r`if $f$ is strictly increasing, $f(x)=f^{-1}(x) \iff f(x)=x$`)),
  span(12, F('Cauchy Functional Equations (Continuous $f$)', r`$f(x+y)=f(x)+f(y)\Rightarrow kx \quad|\quad f(x+y)=f(x)f(y)\Rightarrow a^x \quad|\quad f(xy)=f(x)+f(y)\Rightarrow k\ln x$`, r`also $f(x)+f(1/x)=f(x)f(1/x) \implies f(x)=1\pm x^n$`)),
)}
${grid(2,
  STEPS('Solving [x] & {x} Equations', [
    r`Write $x = I + f$ with $I\in\mathbb{Z}$ and $0\le f\lt 1$.`,
    r`Express $f$ in terms of $I$, then enforce $0\le f\lt 1$ to get finitely many integers $I$.`,
  ]),
  box('trap', 'Trap — Negative Arguments in [x]', r`<p>$[-x]\neq -[x]$ for non-integers! For example, $[-2.3]=-3$ and $\{-2.3\}=0.7$ (never negative).</p>`),
)}
${box('key', 'Key Idea — Even/Odd & Symmetry Checks', r`<p>Only $f(x)=0$ is both even and odd. Also, $f(a+x)=f(a-x)$ means symmetry about $x=a$, while $f(x+T)=f(x)$ means period $T$. For invertible $f$, the graphs of $y=f(x)$ and $y=f^{-1}(x)$ are reflections in $y=x$.</p>`)}

${h3(5, 'Inverse Trigonometric Functions — Principal Branches')}
${C(r`<p>Because trigonometric functions are periodic, their domains are restricted to monotonic <b>principal branches</b> so that inverses exist cleanly.</p>`)}
${T('The Six Inverse Trigonometric Functions',
  ['Function', 'Domain', 'Principal Range', 'Symmetry / Monotonicity'],
  [
    [r`$\sin^{-1}x$`, r`$[-1, 1]$`, r`$[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]$`, r`Odd ($\sin^{-1}(-x)=-\sin^{-1}x$), strictly $\uparrow$`],
    [r`$\cos^{-1}x$`, r`$[-1, 1]$`, r`$[0, \pi]$`, r`$\cos^{-1}(-x)=\pi-\cos^{-1}x$, strictly $\downarrow$`],
    [r`$\tan^{-1}x$`, r`$\mathbb{R}$`, r`$(-\tfrac{\pi}{2}, \tfrac{\pi}{2})$`, r`Odd ($\tan^{-1}(-x)=-\tan^{-1}x$), strictly $\uparrow$`],
    [r`$\cot^{-1}x$`, r`$\mathbb{R}$`, r`$(0, \pi)$`, r`$\cot^{-1}(-x)=\pi-\cot^{-1}x$, strictly $\downarrow$`],
    [r`$\sec^{-1}x$`, r`$(-\infty,-1]\cup[1,\infty)$`, r`$[0, \pi]-\{\tfrac{\pi}{2}\}$`, r`$\sec^{-1}(-x)=\pi-\sec^{-1}x$, $\uparrow$ on each piece`],
    [r`$\csc^{-1}x$`, r`$(-\infty,-1]\cup[1,\infty)$`, r`$[-\tfrac{\pi}{2}, \tfrac{\pi}{2}]-\{0\}$`, r`Odd ($\csc^{-1}(-x)=-\csc^{-1}x$), $\downarrow$ on each piece`],
  ],
)}
${GALLERY('Principal Branch Graphs', G.arcsinPlot, G.arccosPlot, G.arctanPlot)}
${bento(
  span(6, F('Complementary Pairs', r`$\sin^{-1}x+\cos^{-1}x=\tfrac{\pi}{2}\quad (|x|\le 1)$<br>$\tan^{-1}x+\cot^{-1}x=\tfrac{\pi}{2}\quad (x\in\mathbb{R})$`, r`also $\sec^{-1}x+\csc^{-1}x=\tfrac{\pi}{2}$ for $|x|\ge 1$`)),
  span(6, F('Reciprocal Identities (Watch Sign!)', r`$\csc^{-1}x=\sin^{-1}\!\tfrac{1}{x},\quad \sec^{-1}x=\cos^{-1}\!\tfrac{1}{x}$<br>$\cot^{-1}x=\tan^{-1}\!\tfrac{1}{x}\ (x\gt 0),\ \ \pi+\tan^{-1}\!\tfrac{1}{x}\ (x\lt 0)$`, r`never drop the $+\pi$ when $x\lt 0$ in $\cot^{-1}x$`)),
)}

<!--pb-->
${h3(6, 'Composition Waves & ITF Identities')}
${C(r`<p>For $x$ outside the principal branch, $\sin^{-1}(\sin x)$ and $\cos^{-1}(\cos x)$ fold back as periodic <b>sawtooth</b> and <b>triangle</b> waves. Always locate the $2\pi$-interval first.</p>`)}
${GALLERY('Composition Wave Graphs', G.arcsinSinPlot, G.arccosCosPlot)}
${bento(
  span(12, F('Sum of Arctangents (Check $xy$!)', r`$\tan^{-1}x+\tan^{-1}y=\tan^{-1}\!\dfrac{x+y}{1-xy}\ (xy\lt 1) \quad|\quad \pi+\tan^{-1}\!\dfrac{x+y}{1-xy}\ (x,y\gt 0,\ xy\gt 1)$`, r`if $x,y\lt 0$ and $xy\gt 1$, subtract $\pi$; e.g. $\tan^{-1}2+\tan^{-1}3=\tfrac{3\pi}{4}$`)),
  span(6, F('Arctan Difference ($xy > -1$)', r`$\tan^{-1}x-\tan^{-1}y=\tan^{-1}\!\dfrac{x-y}{1+xy}$`, r`use for telescoping differences`)),
  span(6, F('Telescoping $\\tan^{-1}$ Series', r`$\tan^{-1}\!\dfrac{1}{1+n+n^2}=\tan^{-1}(n+1)-\tan^{-1}n$`, r`general: $\tan^{-1}\!\frac{a_{k+1}-a_k}{1+a_k a_{k+1}}=\tan^{-1}a_{k+1}-\tan^{-1}a_k$`)),
  span(12, F('Double & Triple Angle Identities', r`$2\tan^{-1}x=\sin^{-1}\!\dfrac{2x}{1+x^2}\ (|x|\le 1)=\cos^{-1}\!\dfrac{1-x^2}{1+x^2}\ (x\ge 0)=\tan^{-1}\!\dfrac{2x}{1-x^2}\ (|x|\lt 1)$<br>$3\sin^{-1}x=\sin^{-1}(3x-4x^3)\ (|x|\le\tfrac{1}{2})$`)),
  span(6, F('Arcsin & Arccos Addition ($x,y \\ge 0$)', r`$\sin^{-1}x+\sin^{-1}y=\sin^{-1}\!\big(x\sqrt{1-y^2}+y\sqrt{1-x^2}\big)$<br>$\cos^{-1}x+\cos^{-1}y=\cos^{-1}\!\big(xy-\sqrt{1-x^2}\sqrt{1-y^2}\big)$`, r`$\sin^{-1}$ form needs $x^2+y^2\le 1$; $\cos^{-1}$ form needs $x,y\in[0,1]$`)),
  span(6, F('Quick Triangle Conversion', r`$\sin^{-1}x=\tan^{-1}\!\dfrac{x}{\sqrt{1-x^2}}\quad (|x|\lt 1)$`, r`draw a right triangle with opp $=x$, hyp $=1$; adjust sign if $x\lt 0$`)),
)}
${grid(2,
  DIMCHK('ITF Sanity Checks Before Boxing Answers', [
    r`Check output lies in the <b>principal range</b> (e.g. $\cos^{-1}$ cannot be negative).`,
    r`For $\sin^{-1}(\sin 5)$: $5\in(\tfrac{3\pi}{2},\tfrac{5\pi}{2}) \implies 5-2\pi\approx -1.28\in[-\tfrac{\pi}{2},\tfrac{\pi}{2}]$.`,
    r`For $\cos^{-1}(\cos 5)$: $5\in(\pi,2\pi) \implies 2\pi-5\approx 1.28\in[0,\pi]$.`,
  ]),
  box('trap', 'Trap — Notation & Sign', r`<p>$(\sin^{-1}x)^{-1} \neq \sin^{-1}x$: the $-1$ denotes functional inverse, not reciprocal. Also $\sin^{-1}x+\sin^{-1}y=\pi$ forces $x=y=1$.</p>`),
)}

${h3(7, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Equivalence Closure (JEE Main 2025)', r`<p>Let $R=\{(1,2),(2,3),(3,3)\}$ on $A=\{1,2,3,4\}$. Find the minimum number of pairs to add so $R$ becomes an equivalence relation.</p><p><b>Thought process:</b> Add missing reflexive pairs $(1,1),(2,2),(4,4)$ [3]. Add symmetric reverses $(2,1),(3,2)$ [2]. Now $\{1,2,3\}$ is one connected class of size $3$ needing $3^2=9$ pairs; we have $7$, missing $(1,3),(3,1)$ [2].</p>`, r`Answer: $3+2+2 = \mathbf{7}$`),
  ex('Example 2 · Equivalence Shortcut (JEE Main 2025)', r`<p>Define $R$ on $[0,\tfrac{\pi}{2})$ by $xRy \iff \sec^2 x-\tan^2 y=1$. Classify $R$.</p><p><b>Thought process:</b> Rewrite $\sec^2 x = 1+\tan^2 x$. Then $(1+\tan^2 x)-\tan^2 y=1 \iff \tan^2 x = \tan^2 y$. Any relation of the form $g(x)=g(y)$ is automatically reflexive, symmetric, and transitive.</p>`, r`Answer: <b>Equivalence relation</b>`),
)}
${grid(2,
  ex('Example 3 · Constrained 1–1 Maps (JEE Main 2024)', r`<p>Let $A=\{1,3,7,9,11\}$ and $B=\{2,4,5,7,8,10,12\}$. Count 1–1 maps $f:A\to B$ with $f(1)+f(3)=14$.</p><p><b>Thought process:</b> Fix $(f(1),f(3))\in B\times B$ summing to $14$ with $f(1)\neq f(3)$: $(2,12),(12,2),(4,10),(10,4)$ gives $4$ pairs ($7+7$ invalid since 1–1). Remaining $3$ elements of $A$ map to remaining $5$ of $B$ in $ {}^5P_3=5\cdot 4\cdot 3=60$ ways.</p>`, r`Answer: $4\times 60 = \mathbf{240}$`),
  ex('Example 4 · ITF Domain (JEE Main 2024)', r`<p>Domain of $f(x)=\sin^{-1}\!\left(\dfrac{x-1}{2x+3}\right)$ is $\mathbb{R}-(\alpha,\beta)$. Find $12\alpha\beta$.</p><p><b>Thought process:</b> Need $\left|\frac{x-1}{2x+3}\right|\le 1 \iff (x-1)^2\le (2x+3)^2$ with $x\neq -\tfrac{3}{2}$. Difference of squares: $(3x+2)(-x-4)\le 0 \iff (3x+2)(x+4)\ge 0$, so $x\notin (-4,-\tfrac{2}{3})$. Thus $\alpha=-4,\ \beta=-\tfrac{2}{3}$.</p>`, r`Answer: $12(-4)(-\tfrac{2}{3}) = \mathbf{32}$`),
)}
${grid(2,
  ex('Example 5 · Sawtooth & Triangle Wave (JEE Main 2024)', r`<p>Let $a=\sin^{-1}(\sin 5)$ and $b=\cos^{-1}(\cos 5)$. Find $a^2+b^2$.</p><p><b>Thought process:</b> Since $5\in(\tfrac{3\pi}{2},2\pi)$, $\sin^{-1}(\sin 5)=5-2\pi$. Since $5\in(\pi,2\pi)$, $\cos^{-1}(\cos 5)=2\pi-5=-a$. Hence $a^2+b^2=2(2\pi-5)^2$.</p>`, r`Answer: $\mathbf{8\pi^2-40\pi+50}$`),
  ex('Example 6 · ITF Equation (JEE Main 2025)', r`<p>Let $S=\{x:\cos^{-1}x=\pi+\sin^{-1}x+\sin^{-1}(2x+1)\}$. Find $\sum_{x\in S}(2x-1)^2$.</p><p><b>Thought process:</b> Domain: $x\in[-1,0]$. Replace $\cos^{-1}x=\tfrac{\pi}{2}-\sin^{-1}x$ to get $\sin^{-1}(2x+1)=-\tfrac{\pi}{2}-2\sin^{-1}x$. Take $\sin$: $2x+1=-\cos(2\sin^{-1}x)=2x^2-1 \implies x^2-x-1=0$. Only $x=\tfrac{1-\sqrt{5}}{2}\in[-1,0]$ satisfies the original equation.</p>`, r`Answer: $(2x-1)^2=(-\sqrt{5})^2 = \mathbf{5}$`),
)}

${h3(8, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Relations on $n$ elements: $\text{Refl}=2^{n^2-n}$, $\text{Sym}=2^{n(n+1)/2}$, $\text{Equiv}=B_n$ ($1,2,5,15,52$).`,
  r`Maps $A(m)\to B(n)$: $\text{All}=n^m$, $\text{1–1}={}^nP_m$, $\text{Onto}=\sum_{k=0}^n(-1)^k\binom{n}{k}(n-k)^m$.`,
  r`Domain: check $\sqrt{\ge 0}$, $\log(\gt 0,\text{base}\neq 1)$, denom $\neq 0$, $\sin^{-1}/\cos^{-1}\in[-1,1]$; use sign scheme.`,
  r`ITF negative & reciprocal: $\cos^{-1}(-x)=\pi-\cos^{-1}x$; $\cot^{-1}x=\pi+\tan^{-1}(1/x)$ when $x\lt 0$.`,
  r`$\tan^{-1}x+\tan^{-1}y$: add $\pi$ if $x,y\gt 0$ and $xy\gt 1$; always verify roots of ITF equations against principal ranges.`,
])}
{{CTA}}`
