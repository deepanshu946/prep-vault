---
chapter: sets-relations-functions
name: Sets, Relations & Functions (with Inverse Trigonometric Functions)
nta_topics: ["Unit 1 Sets, Relations and Functions: sets and their representation; union, intersection and complement of sets and their algebraic properties; power set; relation, type of relations, equivalence relations; functions; one-one, into and onto functions; the composition of functions (Vedantu + Careers360 mirrors agree)", "Unit 14 Trigonometry (part): inverse trigonometrical functions and their properties (Vedantu mirror, verify)"]
ncert: ["XI: Sets", "XI: Relations and Functions", "XII: Relations and Functions", "XII: Inverse Trigonometric Functions"]
reference_books: ["Cengage (G. Tewani), Algebra: Set Theory and Relations; Calculus: Relations and Functions", "Cengage (G. Tewani), Trigonometry: Inverse Trigonometric Functions", "S. L. Loney, Plane Trigonometry: Inverse Circular Functions"]
tier: high
confidence: high
---
## Subtopics (revision order)
- sets: operations, Venn counting, power set, Cartesian product.
- relations: counting relations, reflexive/symmetric/transitive checks, equivalence relations and classes.
- functions: domain and range, one-one/onto, counting maps, composition, inverse, GIF and fractional part, functional equations.
- inverse-trig: principal ranges, sin^-1(sin x) style graphs, sum formulas, telescoping, domain of compositions.

## Must-know formulas
### Sets
**Union (2 sets)**: $n(A\cup B)=n(A)+n(B)-n(A\cap B)$
**Union (3 sets)**: $n(A\cup B\cup C)=\sum n(A)-\sum n(A\cap B)+n(A\cap B\cap C)$
**De Morgan**: $(A\cup B)'=A'\cap B'$, $(A\cap B)'=A'\cup B'$
**Difference**: $A-B=A\cap B'$; $n(A-B)=n(A)-n(A\cap B)$
**Power set / product**: $n(P(A))=2^{n}$; $n(A\times B)=mn$; relations from A to B: $2^{mn}$.
### Relations on a set with n elements
**All relations**: $2^{n^2}$. **Reflexive**: $2^{n^2-n}$. **Symmetric**: $2^{n(n+1)/2}$. **Reflexive and symmetric**: $2^{n(n-1)/2}$. **Antisymmetric**: $2^{n}\cdot 3^{n(n-1)/2}$. (All checked by brute force for n = 3.)
**Equivalence relations**: Bell number $B_n$: $B_1=1,B_2=2,B_3=5,B_4=15$ (n = 3 checked by brute force).
### Functions, $|A|=m$, $|B|=n$
**All maps**: $n^m$. **One-one** ($m\le n$): ${}^nP_m=\frac{n!}{(n-m)!}$. **Bijections** ($m=n$): $n!$.
**Onto** ($m\ge n$): $\sum_{k=0}^{n}(-1)^k\binom{n}{k}(n-k)^m$; to 2 elements: $2^m-2$; 4 to 3: $81-48+3=36$.
**Inverse of composition**: $(f\circ g)^{-1}=g^{-1}\circ f^{-1}$; $f^{-1}$ exists iff f is a bijection.
**GIF**: $x-1<[x]\le x$; $[x+n]=[x]+n$ ($n\in\mathbb Z$); $[x]+[-x]=0$ if $x\in\mathbb Z$, else $-1$; $x=[x]+\{x\}$, $0\le\{x\}<1$.
**Period**: if $f$ has period $T$, $f(ax+b)$ has period $T/|a|$; $|\sin x|$, $|\cos x|$, $\sin^4x+\cos^4x$ have period $\pi$, $\pi$, $\pi/2$; $\{x\}$ has period 1.
### Inverse trigonometric functions
**Principal ranges**: $\sin^{-1}:[-\tfrac\pi2,\tfrac\pi2]$, $\cos^{-1}:[0,\pi]$, $\tan^{-1}:(-\tfrac\pi2,\tfrac\pi2)$, $\cot^{-1}:(0,\pi)$, $\sec^{-1}:[0,\pi]-\{\tfrac\pi2\}$, $\csc^{-1}:[-\tfrac\pi2,\tfrac\pi2]-\{0\}$.
**Complementary**: $\sin^{-1}x+\cos^{-1}x=\tfrac\pi2$ ($|x|\le1$); $\tan^{-1}x+\cot^{-1}x=\tfrac\pi2$; $\sec^{-1}x+\csc^{-1}x=\tfrac\pi2$ ($|x|\ge1$).
**Negative argument**: $\sin^{-1}(-x)=-\sin^{-1}x$, $\tan^{-1}(-x)=-\tan^{-1}x$; $\cos^{-1}(-x)=\pi-\cos^{-1}x$, $\cot^{-1}(-x)=\pi-\cot^{-1}x$.
**Reciprocal**: $\csc^{-1}x=\sin^{-1}\frac1x$, $\sec^{-1}x=\cos^{-1}\frac1x$; $\cot^{-1}x=\tan^{-1}\frac1x$ for $x>0$, $=\pi+\tan^{-1}\frac1x$ for $x<0$.
**tan sum**: $\tan^{-1}x+\tan^{-1}y=\tan^{-1}\frac{x+y}{1-xy}$ if $xy<1$; $=\pi+\tan^{-1}\frac{x+y}{1-xy}$ if $x,y>0,\ xy>1$ (check: $\tan^{-1}2+\tan^{-1}3=\tfrac{3\pi}4$).
**tan difference**: $\tan^{-1}x-\tan^{-1}y=\tan^{-1}\frac{x-y}{1+xy}$ ($xy>-1$).
**Double angle**: $2\tan^{-1}x=\sin^{-1}\frac{2x}{1+x^2}$ ($|x|\le1$) $=\cos^{-1}\frac{1-x^2}{1+x^2}$ ($x\ge0$) $=\tan^{-1}\frac{2x}{1-x^2}$ ($|x|<1$).
**sin sum**: $\sin^{-1}x+\sin^{-1}y=\sin^{-1}\!\big(x\sqrt{1-y^2}+y\sqrt{1-x^2}\big)$ for $x,y\ge0$, $x^2+y^2\le1$.
**cos sum**: $\cos^{-1}x+\cos^{-1}y=\cos^{-1}\!\big(xy-\sqrt{1-x^2}\sqrt{1-y^2}\big)$ for $x,y\in[0,1]$ (checked at 0.3, 0.4).
**Triple**: $3\sin^{-1}x=\sin^{-1}(3x-4x^3)$ for $|x|\le\tfrac12$.
**Conversion**: $\sin^{-1}x=\tan^{-1}\frac{x}{\sqrt{1-x^2}}$ ($|x|<1$); draw the right triangle.

## Standard results and shortcuts
- $\sin^{-1}(\sin x)=x$ only for $x\in[-\tfrac\pi2,\tfrac\pi2]$; for $x\in[\tfrac\pi2,\tfrac{3\pi}2]$ it is $\pi-x$; for $x\in[\tfrac{3\pi}2,\tfrac{5\pi}2]$ it is $x-2\pi$. So $\sin^{-1}(\sin5)=5-2\pi$.
- $\cos^{-1}(\cos x)=x$ on $[0,\pi]$, $2\pi-x$ on $[\pi,2\pi]$. So $\cos^{-1}(\cos5)=2\pi-5$ and (PYQ 20240131s2-q72) $a^2+b^2=8\pi^2-40\pi+50$.
- Telescoping: $\tan^{-1}\frac{1}{1+n+n^2}=\tan^{-1}(n+1)-\tan^{-1}n$; more generally $\tan^{-1}\frac{a_{k+1}-a_k}{1+a_ka_{k+1}}=\tan^{-1}a_{k+1}-\tan^{-1}a_k$.
- $f$ strictly increasing: solutions of $f(x)=f^{-1}(x)$ are exactly the solutions of $f(x)=x$.
- Domain of $\sin^{-1}g(x)$ or $\cos^{-1}g(x)$: solve $-1\le g(x)\le1$; for a fraction $\frac{p}{q}$ use $|p|\le|q|$, i.e. $p^2\le q^2$, $q\ne0$.
- Range of $\frac{ax^2+bx+c}{px^2+qx+r}$: put $y=f(x)$, require real x: discriminant of the resulting quadratic in x is $\ge0$.
- Even part $\frac{f(x)+f(-x)}2$, odd part $\frac{f(x)-f(-x)}2$; the only function both even and odd is 0.
- $f(x+y)=f(x)+f(y)$ (continuous) gives $f(x)=kx$; $f(x+y)=f(x)f(y)$ gives $a^x$; $f(xy)=f(x)+f(y)$ gives $k\ln x$.
- Number of equivalence relations containing a fixed set of pairs: close under reflexive, then symmetric, then transitive, count what was added.
- Smallest equivalence relation containing R = reflexive-symmetric-transitive closure; the largest is $A\times A$.

## Method templates
1. **Is R reflexive / symmetric / transitive?** Rewrite the condition as "g(x) = g(y)" if possible (then R is an equivalence). E.g. $\sec^2x-\tan^2y=1\iff\tan^2x=\tan^2y$, so equivalence (PYQ 20250129s1-q04). Otherwise test one counterexample per property with small numbers.
2. **Count elements of a relation** given by an inequality or equation on integers: list by one variable (row by row), count the other; for $4x^2+y^2<52$ go x = -3..3 and count y. Watch symmetry to halve work.
3. **Minimum pairs to add for equivalence**: add missing $(a,a)$, then reverses, then transitive closures (they form classes; within a class of size k all $k^2$ pairs are needed). PYQ 20250123s1-q14: 3 + 2 + 2 = 7.
4. **Counting one-one / onto maps with a constraint**: fix the constrained images first (count valid pairs), then arrange the rest with ${}^nP_r$. PYQ 20240405s1-q70: 4 ordered pairs summing to 14 times $5\cdot4\cdot3=60$ gives 240.
5. **Domain of a mixed function**: intersect each condition (log argument > 0 and base, roots $\ge0$, denominators $\ne0$, $\sin^{-1}$/$\cos^{-1}$ argument in $[-1,1]$). Solve rational inequalities by sign scheme, not by cross-multiplying.
6. **Equation with $\sin^{-1}$, $\cos^{-1}$**: convert everything to one function with $\cos^{-1}x=\tfrac\pi2-\sin^{-1}x$, then take sin (or cos) of both sides; finally check each root against principal ranges.
7. **Sum of inverse tangents**: write the general term as a difference $\frac{a-b}{1+ab}$ and telescope; for $n$ terms the answer is $\tan^{-1}a_{n+1}-\tan^{-1}a_1$.
8. **[x] and {x} equations**: put $x=I+f$ with $I\in\mathbb Z$, $0\le f<1$; solve for f in terms of I, then impose $0\le f<1$ to get finitely many I.

## Common traps and misconceptions
- $\tan^{-1}x+\tan^{-1}y$ formula needs $xy<1$; with $xy>1$ add $\pi$ (both positive) or subtract $\pi$ (both negative).
- $\cot^{-1}x\ne\tan^{-1}\frac1x$ for $x<0$ (ranges differ: $(0,\pi)$ vs $(-\tfrac\pi2,\tfrac\pi2)$).
- $\sin^{-1}(\sin x)$ is not $x$ outside the principal interval; it is a zigzag (sawtooth) graph.
- $(\sin^{-1}x)^{-1}\ne\sin^{-1}x$ notation; $\sin^{-1}x$ means inverse, not reciprocal.
- "Onto" depends on the codomain stated; the same rule can be onto on one codomain and into on another.
- Empty relation on a non-empty set is symmetric and transitive but not reflexive.
- Function from A to B must use every element of A exactly once; a relation need not.
- For $f\circ g$ the domain is $\{x\in D_g: g(x)\in D_f\}$, not just $D_g$.
- $[-x]\ne-[x]$ for non-integers: $[-2.3]=-3$.
- "Number of subsets differ by 56": $2^m-2^n=56\Rightarrow m=6,n=3$ (factor as $2^n(2^{m-n}-1)$).
- 2019-era "mathematical reasoning" (tautology, negation) questions are tagged here but that topic is out of the current syllabus (verify); do not revise it.

## How JEE Main asks it
- Mostly MCQ (67 of 85 tagged in 2019/24/25); numericals ask for a count (relations, maps, elements of S) or a sum like $72\sum a$.
- Relations: "R is: (reflexive only / equivalence / ...)" or "number of elements in R / minimum to add".
- Functions: domain or range of a composite expression, number of one-one/onto maps with a side condition, functional equations, GIF equations.
- Inverse trig: domain of $\sin^{-1}(\text{rational})$, values like $\sin^{-1}(\sin 5)$, solution sets of inverse-trig equations, telescoping $\tan^{-1}$ sums. Often merged with another chapter (distance of a point, an AP, a determinant).

## PYQ evidence
85 tagged (2019/24/25): functions 32, relations 21, inverse-trig 20, sets 12; plus 35 tagged in 2026 papers. Several "sets" items from 2019 are logic questions (out of syllabus).
- jee_main-20250123s1-q14: "Let $R = \{(1, 2), (2, 3), (3, 3)\}$ be a relation defined on the set $\{1, 2, 3, 4\}$. Then the minimum number of elements, needed to be added in R so that R becomes an equivalence relation, is:" (answer 7)
- jee_main-20250129s1-q04: "Define a relation R on the interval $[0, \frac{\pi}{2})$ by xRy if and only if $\sec^{2}x - \tan^{2}y = 1$. Then R is:" (answer: an equivalence relation)
- jee_main-20240405s1-q70: "Let $A = \{1, 3, 7, 9, 11\}$ and $B = \{2, 4, 5, 7, 8, 10, 12\}$. Then the total number of one-one maps $f: A \to B$, such that $f(1) + f(3) = 14$, is:" (answer 240, brute-force checked)
- jee_main-20240409s1-q70: "If the domain of the function $f(x) = \sin^{-1}\left(\frac{x-1}{2x+3}\right)$ is $\mathbf{R} - (\alpha, \beta)$, then $12\alpha\beta$ is equal to:" (answer 32, checked numerically)
- jee_main-20250129s1-q21: "Let $S = \{x : \cos^{-1} x = \pi + \sin^{-1} x + \sin^{-1}(2x + 1)\}$. Then $\sum_{x \in S}(2x - 1)^2$ is equal to ___." (answer 5)

## Figures worth drawing
- Venn diagram of three sets with the seven regions labelled (for the inclusion-exclusion formula).
- Graphs of $\sin^{-1}(\sin x)$ (sawtooth) and $\cos^{-1}(\cos x)$ (triangle wave) over $[-2\pi,2\pi]$ with breakpoints marked.
- Table of the six inverse functions: domain, principal range, and a thumbnail graph.
- Graphs of $[x]$ and $\{x\}$.
- Arrow diagrams: one-one into, onto not one-one, bijection.

## Needs verification
- NTA places inverse trigonometric functions in Unit 14 Trigonometry (Vedantu mirror only); our taxonomy keeps them here. Confirm against the NTA PDF.
- Whether "mathematical reasoning" is fully removed from the current syllabus (recalled as removed from 2024; the mirror's Unit 1 text does not include it). Not in main lists.
- Unit 1 middle wording ("type of relations", "into") taken from mirrors; not checked against the NTA PDF word for word.
