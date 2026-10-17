---
chapter: complex-quadratic
name: Complex Numbers & Quadratic Equations
nta_topics: ["Unit 2 Complex Numbers and Quadratic Equations: complex numbers as ordered pairs of reals; representation of complex numbers in the form a + ib and their representation in a plane, Argand diagram; algebra of complex numbers; modulus and argument (or amplitude) of a complex number; quadratic equations in real and complex number system and their solutions; relations between roots and coefficients; nature of roots; the formation of quadratic equations with given roots (first sentence quoted by Careers360 and Vedantu mirrors; rest summarised by fetcher, verify)"]
ncert: ["XI: Complex Numbers and Quadratic Equations"]
reference_books: ["Cengage (G. Tewani), Algebra: Complex Numbers; Theory of Equations", "S. L. Loney / Hall and Knight, Higher Algebra: Theory of Quadratic Equations"]
tier: high
confidence: high
---
## Subtopics (revision order)
- complex-numbers: algebra, conjugate and modulus, argument, polar and Euler form, De Moivre, roots of unity, square roots, geometry (loci, rotation, distance).
- quadratic-equations: roots and coefficients, nature of roots, symmetric functions, transformed equations, common roots, location of roots, range of quadratic and rational expressions, modulus/exponential equations reducible to quadratics.

## Must-know formulas
### Complex numbers
**Modulus and conjugate**: $|z|^2=z\bar z$; $\overline{z_1z_2}=\bar z_1\bar z_2$; $\operatorname{Re}z=\frac{z+\bar z}2$, $\operatorname{Im}z=\frac{z-\bar z}{2i}$.
**Product rules**: $|z_1z_2|=|z_1||z_2|$, $\left|\frac{z_1}{z_2}\right|=\frac{|z_1|}{|z_2|}$; $\arg(z_1z_2)=\arg z_1+\arg z_2$, $\arg\frac{z_1}{z_2}=\arg z_1-\arg z_2$ (both up to $2\pi$, then bring into $(-\pi,\pi]$).
**Triangle inequality**: $\big||z_1|-|z_2|\big|\le|z_1\pm z_2|\le|z_1|+|z_2|$.
**Expansion**: $|z_1+z_2|^2=|z_1|^2+|z_2|^2+2\operatorname{Re}(z_1\bar z_2)$.
**Parallelogram law**: $|z_1+z_2|^2+|z_1-z_2|^2=2(|z_1|^2+|z_2|^2)$.
**Polar / Euler**: $z=r(\cos\theta+i\sin\theta)=re^{i\theta}$, $r=|z|$, $\theta=\arg z\in(-\pi,\pi]$.
**De Moivre**: $(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta$ ($n\in\mathbb Z$).
**Square root**: $\sqrt{a+ib}=\pm\left(\sqrt{\tfrac{|z|+a}2}+i\,\operatorname{sgn}(b)\sqrt{\tfrac{|z|-a}2}\right)$; e.g. $\sqrt{3+4i}=\pm(2+i)$.
**Cube roots of unity**: $\omega=e^{2\pi i/3}=\frac{-1+i\sqrt3}2$; $\omega^3=1$, $1+\omega+\omega^2=0$; $1+\omega^n+\omega^{2n}=3$ if $3\mid n$, else 0.
**n-th roots of unity**: $e^{2\pi ik/n}$, $k=0..n-1$; sum 0 ($n>1$); product $(-1)^{n-1}$.
**Powers of i**: $i^{4k}=1$; any four consecutive powers sum to 0.
**Distance / section**: $|z_1-z_2|$ = distance; point dividing in $m:n$ is $\frac{mz_2+nz_1}{m+n}$.
**Rotation**: $\frac{z_3-z_1}{z_2-z_1}=\frac{|z_3-z_1|}{|z_2-z_1|}e^{i\theta}$, $\theta$ = angle from $z_1z_2$ to $z_1z_3$ (anticlockwise).
### Loci
**Perpendicular bisector**: $|z-z_1|=|z-z_2|$.
**Circle**: $|z-z_0|=r$; **Apollonius** $|z-z_1|=k|z-z_2|$ ($k\ne1$): circle, centre $\frac{z_1-k^2z_2}{1-k^2}$, radius $\frac{k|z_1-z_2|}{|1-k^2|}$ (checked $z_1=1,z_2=-1,k=2$: centre $-\tfrac53$, radius $\tfrac43$).
**Ellipse**: $|z-z_1|+|z-z_2|=2a$ with $2a>|z_1-z_2|$ (equal: segment; less: empty).
**Hyperbola branch**: $\big||z-z_1|-|z-z_2|\big|=2a<|z_1-z_2|$.
### Quadratic $ax^2+bx+c=0$ ($a\ne0$), roots $\alpha,\beta$
**Roots**: $x=\frac{-b\pm\sqrt D}{2a}$, $D=b^2-4ac$.
**Vieta**: $\alpha+\beta=-\frac ba$, $\alpha\beta=\frac ca$; $|\alpha-\beta|=\frac{\sqrt D}{|a|}$.
**Symmetric**: $\alpha^2+\beta^2=(\alpha+\beta)^2-2\alpha\beta$; $\alpha^3+\beta^3=(\alpha+\beta)^3-3\alpha\beta(\alpha+\beta)$.
**Newton recurrence**: $S_n=\alpha^n+\beta^n$ satisfies $aS_{n+2}+bS_{n+1}+cS_n=0$.
**Cubic** $ax^3+bx^2+cx+d$: $\sum\alpha=-\frac ba$, $\sum\alpha\beta=\frac ca$, $\alpha\beta\gamma=-\frac da$.
**Equation from roots**: $x^2-(\alpha+\beta)x+\alpha\beta=0$.
**Transformed**: roots $\frac1\alpha$: $cx^2+bx+a=0$; roots $k\alpha$: $ax^2+bkx+ck^2=0$; roots $\alpha+k$: replace $x$ by $x-k$.
**One common root**: $(c_1a_2-c_2a_1)^2=(a_1b_2-a_2b_1)(b_1c_2-b_2c_1)$; **both common**: $\frac{a_1}{a_2}=\frac{b_1}{b_2}=\frac{c_1}{c_2}$.
**Extreme value**: $ax^2+bx+c$ has min (a > 0) or max (a < 0) $-\frac{D}{4a}$ at $x=-\frac b{2a}$.

## Standard results and shortcuts
- Nature (real coefficients): $D>0$ two real distinct, $D=0$ equal, $D<0$ complex conjugate pair. Rational coefficients and D a perfect square: rational roots.
- Real coefficients: complex roots come in conjugate pairs; rational coefficients: $p+\sqrt q$ comes with $p-\sqrt q$.
- $ax^2+bx+c>0$ for all real x iff $a>0$ and $D<0$.
- Root location (a > 0, $f(x)=ax^2+bx+c$): k lies between the roots iff $f(k)<0$; both roots > k iff $D\ge0$, $f(k)>0$, $-\frac b{2a}>k$; both roots in $(k_1,k_2)$ iff $D\ge0$, $f(k_1)>0$, $f(k_2)>0$, $k_1<-\frac b{2a}<k_2$.
- Roots of opposite sign iff $\frac ca<0$.
- $|z_1-z_2|$ min over two discs = (distance between centres) - $r_1$ - $r_2$ (if positive); max = distance + $r_1$ + $r_2$. PYQ 20250129s1-q12: $10-1-2=7$.
- $|z|=1\iff\bar z=\frac1z$.
- $z\omega=1$ and $\arg z-\arg\omega=\frac\pi2$: then $\omega=\frac1z$, $\arg z=\frac\pi4$, so $z\bar\omega=\frac{z}{\bar z}=e^{2i\arg z}=i$ and $\bar z\omega=-i$ (|z| itself is not fixed).
- $a^x+a^{-x}$ type: $(\sqrt3+\sqrt2)^x+(\sqrt3-\sqrt2)^x=10$: the two bases multiply to 1; put $t=(\sqrt3+\sqrt2)^x$, $t+\frac1t=10$, $t=(\sqrt3\pm\sqrt2)^2$, $x=\pm2$.

## Method templates
1. **Symmetric function of roots**: never solve; express in $\alpha+\beta$ and $\alpha\beta$ (or use the Newton recurrence for $\alpha^n+\beta^n$). For $z_1+z_2=s$, $z_1z_2=p$: $z_1^3+z_2^3=s^3-3ps$, $z_1^4+z_2^4=(s^2-2p)^2-2p^2$.
2. **Equations with |x| or |x - a|**: split at each critical point, solve the quadratic on each interval, keep only roots inside that interval; count distinct roots (PYQ 20240405s1-q87: 3). For $(x-1)^2-5|x-1|+6=0$ put $t=|x-1|\ge0$.
3. **Range of $\frac{ax^2+bx+c}{px^2+qx+r}$**: set equal to y, rearrange to a quadratic in x, require $D\ge0$; the boundary values are the max and min (PYQ 20240404s1-q72).
4. **Condition on a parameter (roots real / both positive / one in an interval)**: write the location conditions ($D$, sign of $af(k)$, vertex position) and intersect.
5. **Locus of z**: put $z=x+iy$ and simplify, or recognise the standard locus first (bisector, circle, Apollonius, ellipse). For $\arg$ conditions draw the ray or arc.
6. **Max/min of |z - a| under a modulus constraint**: geometry: distance from point to centre $\pm$ radius.
7. **Powers of $i$, $\omega$, $\frac{1\pm i}{\sqrt2}$, $\frac{\sqrt3\pm i}{2}$**: convert to $re^{i\theta}$, reduce the exponent mod the period ($i$: 4, $\omega$: 3, $e^{i\pi/6}$: 12).
8. **Vertices of square / equilateral triangle**: rotate a side vector by $\pm i$ or $e^{\pm i\pi/3}$; equilateral iff $z_1^2+z_2^2+z_3^2=z_1z_2+z_2z_3+z_3z_1$.

## Common traps and misconceptions
- $\sqrt a\sqrt b=\sqrt{ab}$ fails when both are negative: $\sqrt{-1}\sqrt{-1}=-1$.
- $\arg$ is defined up to $2\pi$; principal value in $(-\pi,\pi]$; $\arg(\bar z)=-\arg z$ only for z not on the negative real axis. Find quadrant first, then use $\tan^{-1}\left|\frac yx\right|$.
- $|z_1+z_2|=|z_1|+|z_2|$ only when $\arg z_1=\arg z_2$.
- Complex numbers are not ordered: inequalities like $z_1>z_2$ are meaningless.
- Vieta with $a=0$: if the leading coefficient contains the parameter, check the $a=0$ case separately (equation is then linear).
- "Roots real" means $D\ge0$, "distinct real" $D>0$; a parameter question often hinges on this.
- In $|x|$ equations a root found on a piece must lie in that piece.
- Discriminant criterion for nature of roots needs real coefficients.
- Conjugate-pair rule needs real coefficients (e.g. $z^2+4z-(1+12i)=0$ has non-conjugate roots; there $|z_1|^2+|z_2|^2=34$, checked numerically).

## How JEE Main asks it
- MCQ dominant (56 of 75 tagged in 2019/24/25); numericals ask a count of real roots or a value like $12\alpha^2+\dots$, $m+n$.
- Complex: locus/region (two disc constraints, $|z-a|=|z-b|$), $\arg$ relations, powers via $\omega$/$i$, quadratic with complex coefficients, $z^3$ or $z^4$ sums.
- Quadratic: number of real solutions of modulus/exponential/radical equations, transformed-root equation, parameter from a root condition, range of a rational function, roots linked to an AP/GP.

## PYQ evidence
75 tagged (2019/24/25): complex-numbers 40, quadratic-equations 35; plus 35 in 2026 papers.
- jee_main-20250129s1-q12: "Let $|z_1 - 8 - 2i| \leq 1$ and $|z_2 - 2 + 6i| \leq 2$, $z_1, z_2 \in \mathbb{C}$. Then the minimum value of $|z_1 - z_2|$ is:" (answer 7)
- jee_main-20240405s1-q87: "The number of distinct real roots of the equation $|x||x + 2| - 5|x + 1| - 1 = 0$ is___" (answer 3, checked numerically)
- jee_main-20240404s1-q61: "If 2 and 6 are the roots of the equation $ax^{2} + bx + 1 = 0$, then the quadratic equation, whose roots are $\frac{1}{2a+b}$ and $\frac{1}{6a+b}$, is:" (answer $x^2+8x+12=0$)
- jee_main-20240404s1-q72: "Let the sum of the maximum and the minimum values of the function $f(x) = \frac{2x^2 - 3x + 8}{2x^2 + 3x + 8}$ be $\frac{m}{n}$, where $\gcd(m, n) = 1$. Then $m + n$ is equal to :" (answer 201, checked numerically)
- jee_main-20260405s2-q02: "Let $z_1$, $z_2 \in \mathbb{C}$ be the distinct solutions of the equation $z^2 + 4z - (1 + 12i) = 0$. Then $|z_1|^2 + |z_2|^2$ is equal to :" (2026 paper; value 34 checked numerically)

## Figures worth drawing
- Argand plane: z, $\bar z$, $-z$, $iz$ (rotation by 90 degrees), with modulus and argument marked.
- Unit circle with cube roots of unity (equilateral triangle) and the sixth roots.
- Locus thumbnails: bisector, circle, Apollonius circle, ellipse from $|z-z_1|+|z-z_2|=2a$.
- Two discs with the min/max distance segment along the line of centres.
- Parabola $y=ax^2+bx+c$ for $a>0$ with D > 0, D = 0, D < 0, and the root-location picture (k left of both roots: $f(k)>0$, vertex right of k).

## Needs verification
- NTA Unit 2 wording beyond the first sentence was summarised by the fetcher, not quoted; wording above is recalled to match. Confirm on the NTA PDF.
- jee_main-20240131s2-q62 stem as stored asks "$z_1^4+z_2^4$ equals" with answer 75, but $z_1^4+z_2^4=21+72i$ and $|z_1^4+z_2^4|=75$; the stored stem probably dropped modulus bars. Do not quote it without checking the source.
- jee_main-20190410s2-q62 ($z\omega=1$, $\arg z-\arg\omega=\frac\pi2$): the stored key (option 4, "$z\bar\omega=-i$") disagrees with the algebra ($z\bar\omega=i$, $\bar z\omega=-i$); the stored option text looks garbled. Flag for the PYQ reviewers; not quoted above.
