---
chapter: trigonometry
name: Trigonometry
nta_topics: ["Unit 14 Trigonometry: trigonometrical identities and trigonometrical functions, inverse trigonometrical functions and their properties (Vedantu mirror only, verify). Inverse trig is covered in our sets-relations-functions brief."]
ncert: ["XI: Trigonometric Functions", "XII: Inverse Trigonometric Functions (see sets-relations-functions)"]
reference_books: ["S. L. Loney, Plane Trigonometry: Trigonometrical Ratios of Compound Angles; Trigonometrical Equations; Relations between the Sides and Angles of a Triangle", "Cengage (G. Tewani), Trigonometry: Trigonometric Ratios and Transformation Formulas; Trigonometric Equations; Properties and Solutions of Triangle"]
tier: low
confidence: high
---
## Subtopics (revision order)
- identities-equations: ratios and signs, compound/multiple/sub-multiple angles, sum-product transformations, standard values, range and extreme values, conditional identities, general solutions and counting solutions in an interval.
- heights-triangles: sine/cosine rules, area, circumradius and inradius, heights and distances. Low priority: not in the mirror's Unit 14 text (4 of 5 tagged items are from 2019).

## Must-know formulas
### Compound and multiple angles
**Sum/difference**: $\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B$; $\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B$; $\tan(A\pm B)=\frac{\tan A\pm\tan B}{1\mp\tan A\tan B}$.
**Product of sums**: $\sin(A+B)\sin(A-B)=\sin^2A-\sin^2B$; $\cos(A+B)\cos(A-B)=\cos^2A-\sin^2B$.
**Double**: $\sin2A=2\sin A\cos A=\frac{2\tan A}{1+\tan^2A}$; $\cos2A=\cos^2A-\sin^2A=1-2\sin^2A=2\cos^2A-1=\frac{1-\tan^2A}{1+\tan^2A}$; $\tan2A=\frac{2\tan A}{1-\tan^2A}$.
**Triple**: $\sin3A=3\sin A-4\sin^3A$; $\cos3A=4\cos^3A-3\cos A$; $\tan3A=\frac{3\tan A-\tan^3A}{1-3\tan^2A}$.
**Half angle**: $\tan\frac A2=\frac{\sin A}{1+\cos A}=\frac{1-\cos A}{\sin A}$; $\cot A-\tan A=2\cot2A$.
### Transformations
**Sum to product**: $\sin C+\sin D=2\sin\frac{C+D}2\cos\frac{C-D}2$; $\sin C-\sin D=2\cos\frac{C+D}2\sin\frac{C-D}2$; $\cos C+\cos D=2\cos\frac{C+D}2\cos\frac{C-D}2$; $\cos C-\cos D=-2\sin\frac{C+D}2\sin\frac{C-D}2$.
**Product to sum**: $2\sin A\cos B=\sin(A+B)+\sin(A-B)$; $2\cos A\cos B=\cos(A+B)+\cos(A-B)$; $2\sin A\sin B=\cos(A-B)-\cos(A+B)$.
**Triple products**: $\sin\theta\sin(60^\circ-\theta)\sin(60^\circ+\theta)=\frac14\sin3\theta$; same with cos gives $\frac14\cos3\theta$; with tan gives $\tan3\theta$.
**Cosine doubling product**: $\cos\theta\cos2\theta\cos4\theta\cdots\cos2^{n-1}\theta=\frac{\sin2^n\theta}{2^n\sin\theta}$.
**Sines in AP**: $\sum_{k=0}^{n-1}\sin(\alpha+k\beta)=\frac{\sin\frac{n\beta}2}{\sin\frac\beta2}\sin\left(\alpha+\frac{(n-1)\beta}2\right)$; same with cos on the right for cosines.
### Values and ranges
**Standard values**: $\sin18^\circ=\frac{\sqrt5-1}4$, $\cos36^\circ=\frac{\sqrt5+1}4$, $\tan15^\circ=2-\sqrt3$, $\tan75^\circ=2+\sqrt3$, $\tan22.5^\circ=\sqrt2-1$.
**Range**: $a\sin x+b\cos x\in[-\sqrt{a^2+b^2},\sqrt{a^2+b^2}]$.
**Powers**: $\sin^4x+\cos^4x=1-\frac12\sin^22x\in[\frac12,1]$; $\sin^6x+\cos^6x=1-3\sin^2x\cos^2x\in[\frac14,1]$.
**In a triangle** ($A+B+C=\pi$): $\tan A+\tan B+\tan C=\tan A\tan B\tan C$.
### General solutions ($n\in\mathbb Z$)
**sin**: $\sin x=\sin\alpha\Rightarrow x=n\pi+(-1)^n\alpha$. **cos**: $\cos x=\cos\alpha\Rightarrow x=2n\pi\pm\alpha$. **tan**: $\tan x=\tan\alpha\Rightarrow x=n\pi+\alpha$.
**Squares**: $\sin^2x=\sin^2\alpha$ (or cos, tan) $\Rightarrow x=n\pi\pm\alpha$.
### Triangle (low priority, see subtopics)
**Sine rule**: $\frac a{\sin A}=\frac b{\sin B}=\frac c{\sin C}=2R$. **Cosine rule**: $\cos A=\frac{b^2+c^2-a^2}{2bc}$. **Projection**: $a=b\cos C+c\cos B$.
**Area**: $\Delta=\frac12bc\sin A=\sqrt{s(s-a)(s-b)(s-c)}=\frac{abc}{4R}=rs$.
**Inradius**: $r=\frac\Delta s=4R\sin\frac A2\sin\frac B2\sin\frac C2$; **half angle** $\tan\frac A2=\sqrt{\frac{(s-b)(s-c)}{s(s-a)}}$.

## Standard results and shortcuts
- $\cos^2A-\sin^2B$ and $\sin^2A-\sin^2B$ factor at once as products (PYQ 20260122s1-q24: $\frac{\cos^248^\circ-\sin^212^\circ}{\sin^224^\circ-\sin^26^\circ}=\frac{3+\sqrt5}2$, checked).
- Telescoping tangent: $\tan^{-1}\frac{2^{p-1}}{1+2^{2p-1}}=\tan^{-1}2^p-\tan^{-1}2^{p-1}$.
- $a\cos\theta+b\sin\theta=c$: solvable iff $|c|\le\sqrt{a^2+b^2}$; divide by $\sqrt{a^2+b^2}$ and write as $\cos(\theta-\phi)$, or use $t=\tan\frac\theta2$.
- $e^{\sin x}$, $2^{\cos x}$ type equations: bound the trig part first ($e^{\sin x}\in[e^{-1},e]$); PYQ 20240131s2-q61 has $e^{\sin x}=1+\sqrt3>e$, so 0 solutions.
- Given $\cot x$ and the quadrant, get $\sin x$, $\cos x$ with signs from ASTC before simplifying long expressions.
- Two poles of heights a, b: lines from each top to the other's foot cross at height $\frac{ab}{a+b}$ (independent of the distance).

## Method templates
1. **Simplify a long expression with $\sin7x$, $\cos\frac{13x}2$ etc.**: group as $\sin P\cos Q+\cos P\sin Q$ or $\cos P\cos Q-\sin P\sin Q$ to collapse to one ratio of a combined angle; then use the given ratio and quadrant.
2. **Number of solutions in an interval**: reduce to $\sin x=k$, $\cos x=k$, $\tan x=k$ (factor, use identities), check $|k|\le1$, then count intersections on a sketch over the interval; remove points where a denominator or tan is undefined.
3. **$a\cos\theta+b\sin\theta=c$ with a restricted root**: use $t=\tan\frac\theta2$ to get a quadratic in t, or square carefully and reject extraneous roots against the given interval (PYQ 20240405s1-q63: $\cos\theta=\frac4{3\sqrt6-2}$; PYQ 20240129s1-q64: $\tan\alpha=\frac{\sqrt{10}-10}{12}$, both checked numerically).
4. **Product of cosines with doubling angles**: multiply and divide by $\sin\theta$ (or $2^n\sin\theta$) and collapse with $2\sin\theta\cos\theta=\sin2\theta$.
5. **Max/min**: reduce to a single ratio or to $\sqrt{a^2+b^2}\sin(x+\phi)$; for quadratics in $\sin x$ complete the square and respect $[-1,1]$.
6. **Triangle with two sides and an angle given**: cosine rule gives a quadratic in the third side, keep the admissible root (natural, positive), then use $\cos3C=4\cos^3C-3\cos C$ etc. (PYQ 20240406s2-q84: $c=9$, answer 39, checked).
7. **Heights and distances**: draw the figure, write $\tan(\text{elevation})=\frac{\text{height}}{\text{horizontal distance}}$ for each observer, eliminate the unknown distance.

## Common traps and misconceptions
- $\sin x=\sin\alpha$ general solution is $n\pi+(-1)^n\alpha$, not $2n\pi\pm\alpha$ (that is for cos).
- Squaring an equation like $4\cos\theta-3\sin\theta=1$ introduces extra roots; always check against the interval.
- Dividing by $\cos x$ or $\sin x$ loses roots where they vanish.
- $\tan x$ and $\sec x$ are undefined at odd multiples of $\frac\pi2$: exclude these from solution counts.
- Degrees vs radians: $\sin5$ means 5 radians.
- Sign of $\sqrt{1-\sin^2x}$ depends on the quadrant.
- $\sin^4x+\cos^4x$ minimum is $\frac12$, not 0.
- Ambiguous case in triangles: SSA data can give two triangles.

## How JEE Main asks it
- About one per paper, almost all MCQ (27 of 31 tagged in 2019/24/25).
- Typical: number of solutions of a trig equation in an interval, value of a compound expression given $\cot x$ and quadrant, exact-value ratios with $18^\circ$/$36^\circ$-family angles, $a\cos\theta+b\sin\theta=c$, equations mixing trig with exponentials. Inverse trig (domain, $\sin^{-1}(\sin x)$, telescoping) shows up under this chapter too in our tags.
- Triangle and heights: mostly 2019; one 2024 numerical used the cosine rule.

## PYQ evidence
31 tagged (2019/24/25): identities-equations 26, heights-triangles 5 (4 from 2019, 1 from 2024); plus 22 in 2026 papers. Small sample.
- jee_main-20240131s2-q61: "The number of solutions, of the equation $e^{\sin x} - 2e^{-\sin x} = 2$ is" (answer 0)
- jee_main-20240405s1-q63: "Suppose $\theta\in[0,\frac{\pi}{4}]$ is a solution of $4\cos\theta-3\sin\theta=1$. Then $\cos\theta$ is equal to:" (answer $\frac4{3\sqrt6-2}$)
- jee_main-20240406s2-q84: "In a triangle ABC, BC = 7, AC = 8, AB = $\alpha \in \mathbb{N}$ and $\cos A = \frac{2}{3}$. If $49\cos(3C) + 42 = \frac{m}{n}$, where $\gcd(m, n) = 1$, then $m + n$ is equal to ___" (answer 39)
- jee_main-20190408s2-q75: "Two vertical poles of height, 20 m and 80 m stand apart on a horizontal plane. The height (in meters) of the point of intersection of the lines joining the top of each pole to the foot of the other, from this horizontal plane is:" (answer 16)
- jee_main-20260122s1-q24: "If $\dfrac{\cos^2 48° − \sin^2 12°}{\sin^2 24° − \sin^2 6°} = \dfrac{\alpha + \beta\sqrt{5}}{2}$, where $\alpha, \beta \in \mathbb{N}$, then $\alpha + \beta$ is equal to" (2026 paper; answer 4)

## Figures worth drawing
- ASTC quadrant wheel with signs, and the allied-angle rule ($\frac{n\pi}2\pm\theta$).
- Graphs of $\sin x$, $\cos x$, $\tan x$ over $[-2\pi,2\pi]$ with a horizontal line $y=k$ to illustrate counting solutions.
- Table of exact values for 0, 15, 18, 30, 36, 45, 54, 60, 72, 75, 90 degrees.
- Triangle with a, b, c, A, B, C, R and r labelled; two-poles figure for $\frac{ab}{a+b}$.

## Needs verification
- Unit 14 wording comes from one mirror (Vedantu); heights and distances / properties of triangles are recalled as removed from 2024. The same Vedantu page also lists "Height & Distance" in a weightage table, so it contradicts itself. Confirm on the NTA PDF before printing the triangle box.
- jee_main-20260405s1-q24 is stored as $\tan^{-1}\frac{2^{p-1}}{1+2^{2p}}$ with key 2048; the key fits $\frac{2^{p-1}}{1+2^{2p-1}}$ (telescopes to $\tan^{-1}2^{11}$). Stored stem probably has an exponent error; not quoted. Flag to PYQ reviewers.
- jee_main-20260123s2-q15 stem as stored contains "150/2" and "80" where the paper surely had $15\theta/2$ and $8\theta$; not used.
