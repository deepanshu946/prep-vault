// JEE Main Mathematics Ch 02: Complex Numbers & Quadratic Equations
// Build and lint: node tools/notes/build_sheet.mjs math/complex-quadratic --dpi 75
import { C, F, bento, box, grid, h3, span } from '../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-complex-quadratic.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A high-yield Algebra anchor linking geometry on the Argand plane with algebraic control of roots: modulus, Euler form, De Moivre, roots of unity, standard loci, Vieta & Newton sums, location of roots, and rational quadratic ranges.',
  refs: ['NCERT XI · Complex & Quadratic', 'Cengage Algebra · Theory of Eq.'],
  scope: 'complex algebra · conjugate & modulus · argument & Euler form · De Moivre · square roots · roots of unity · rotation & loci · Vieta & Newton sums · transformed & common roots · location of roots · rational range & modulus/exponential equations.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (2–3 Qs / shift)'],
  ['PYQ Split', 'Complex 53% · Quadratics 47% (75 tagged)'],
  ['Format', '75% MCQ · 25% Numerical'],
  ['Syllabus', 'NTA Unit 2 (NCERT XI)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Think geometrically on the Argand plane for complex problems; use Vieta, Newton sums, and parabola signs for quadratics.')}

${h3(1, 'Complex Algebra, Modulus, Conjugate & Argand Plane')}
${C(r`<p>A <b>complex number</b> $z=a+ib$ ($a,b\in\mathbb{R}$, $i^2=-1$) plots as $(a,b)$ on the <b>Argand plane</b>. Conjugation reflects in the real axis; multiplying by $i$ rotates anticlockwise by $90^\circ$.</p>`)}
${DEF('Real Part, Imaginary Part & Powers of i', r`$\operatorname{Re}z=\dfrac{z+\bar z}{2},\ \ \operatorname{Im}z=\dfrac{z-\bar z}{2i}$. Powers of $i$ repeat mod $4$: $i^{4k}=1,\ i^{4k+1}=i,\ i^{4k+2}=-1,\ i^{4k+3}=-i$; any four consecutive powers sum to $0$.`)}
${SPLIT(G.argandPlane, [
  F('Modulus & Conjugate Core', r`$|z|^2=z\bar z,\quad \overline{z_1z_2}=\bar z_1\bar z_2,\quad \overline{z_1/z_2}=\bar z_1/\bar z_2$`, r`$|z|=1 \iff \bar z=1/z$`),
  F('Product & Quotient Rules', r`$|z_1z_2|=|z_1||z_2|,\qquad \left|\dfrac{z_1}{z_2}\right|=\dfrac{|z_1|}{|z_2|}$`, r`$\arg(z_1z_2)=\arg z_1+\arg z_2,\ \arg\tfrac{z_1}{z_2}=\arg z_1-\arg z_2$ (mod $2\pi$)`),
  F('Expansion & Parallelogram Law', r`$|z_1+z_2|^2=|z_1|^2+|z_2|^2+2\operatorname{Re}(z_1\bar z_2)$<br>$|z_1+z_2|^2+|z_1-z_2|^2=2(|z_1|^2+|z_2|^2)$`),
].join(''), 72)}
${bento(
  span(6, F('Triangle Inequality', r`$\big||z_1|-|z_2|\big|\le |z_1\pm z_2|\le |z_1|+|z_2|$`, r`equality $|z_1+z_2|=|z_1|+|z_2|$ iff $\arg z_1=\arg z_2$`)),
  span(6, F('Square Root of a + ib', r`$\sqrt{a+ib}=\pm\!\left(\sqrt{\tfrac{|z|+a}{2}}+i\,\operatorname{sgn}(b)\sqrt{\tfrac{|z|-a}{2}}\right)$`, r`e.g. $\sqrt{3+4i}=\pm(2+i)$`)),
)}
${grid(2,
  NCERT(r`<p>Complex numbers have <b>no order relation</b>: $z_1\gt z_2$ is meaningless. Compare only real quantities: $|z|$, $\operatorname{Re}z$, $\arg z$.</p>`),
  box('trap', 'Trap — Radicals & Principal Argument', r`<p>$\sqrt{a}\sqrt{b}=\sqrt{ab}$ fails when both are negative: $\sqrt{-1}\sqrt{-1}=-1$. Also $\arg(\bar z)=-\arg z$ fails on the negative real axis ($\arg z=\pi$).</p>`),
)}

${h3(2, 'Polar / Euler Form, De Moivre & Roots of Unity')}
${C(r`<p>Every non-zero $z$ writes in <b>polar/Euler form</b> as $z=r(\cos\theta+i\sin\theta)=re^{i\theta}$, where $r=|z|$ and $\theta=\arg z\in(-\pi,\pi]$ is the <b>principal argument</b>.</p>`)}
${SPLIT(G.rootsOfUnity, [
  F('Euler & De Moivre Theorem', r`$(\cos\theta+i\sin\theta)^n=\cos n\theta+i\sin n\theta\ \ (n\in\mathbb{Z})$`, r`for $z=re^{i\theta}$: $z^n=r^n e^{in\theta}$`),
  F('Cube Roots of Unity (ω)', r`$\omega=e^{2\pi i/3}=\dfrac{-1+i\sqrt{3}}{2},\quad \omega^3=1,\quad 1+\omega+\omega^2=0$`, r`$1+\omega^n+\omega^{2n}=3$ if $3\mid n$, else $0$`),
  F('n-th Roots of Unity', r`$z_k=e^{2\pi ik/n}\ \ (k=0,1,\dots,n-1)$`, r`sum $=0$ ($n\gt 1$); product $=(-1)^{n-1}$`),
].join(''), 72)}
${MATRIX('High-Frequency Unit-Circle Values & Periods (Memorise)',
  ['Complex Number', 'Euler Form', 'Power Period', 'Key Identity'],
  [
    [r`$i$`, r`$e^{i\pi/2}$`, r`$4$`, r`$i^k+i^{k+1}+i^{k+2}+i^{k+3}=0$`],
    [r`$\omega=\frac{-1+i\sqrt{3}}{2}$`, r`$e^{i2\pi/3}$`, r`$3$`, r`$\omega^2=\bar\omega=\frac{-1-i\sqrt{3}}{2},\ \ \omega^3=1$`],
    [r`$-\omega=\frac{1-i\sqrt{3}}{2}$`, r`$e^{-i\pi/3}$`, r`$6$`, r`$(-\omega)^3=-1$ (sixth root of unity)`],
    [r`$\frac{1\pm i}{\sqrt{2}}$`, r`$e^{\pm i\pi/4}$`, r`$8$`, r`$\left(\frac{1+i}{1-i}\right)=i,\ \ \left(\frac{1+i}{\sqrt{2}}\right)^4=-1$`],
    [r`$\frac{\sqrt{3}\pm i}{2}$`, r`$e^{\pm i\pi/6}$`, r`$12$`, r`$e^{i\pi/6}=-i\omega,\ \ e^{-i\pi/6}=i\omega^2$`],
  ],
)}
${grid(2,
  STEPS('Finding Principal arg(z) ∈ (−π, π]', [
    r`Compute the acute reference angle $\alpha=\tan^{-1}\!\left|\dfrac{y}{x}\right|$.`,
    r`Assign by quadrant: <b>Q1</b> $+\alpha$, <b>Q2</b> $\pi-\alpha$, <b>Q3</b> $-(\pi-\alpha)$, <b>Q4</b> $-\alpha$.`,
    r`Axes: $+x\to 0$, $+y\to \tfrac{\pi}{2}$, $-x\to \pi$, $-y\to -\tfrac{\pi}{2}$.`,
  ]),
  STEPS('High-Power Reduction Template', [
    r`Convert $\tfrac{1\pm i}{\sqrt{2}}=e^{\pm i\pi/4}$ and $\tfrac{\sqrt{3}\pm i}{2}=e^{\pm i\pi/6}$ to Euler form.`,
    r`Reduce exponent modulo the period ($i$: $4$, $\omega$: $3$, $e^{i\pi/6}$: $12$, $e^{i\pi/4}$: $8$).`,
    r`Use $z+\tfrac{1}{z}=2\cos\theta \implies z^n+\tfrac{1}{z^n}=2\cos n\theta$ (for $|z|=1$).`,
  ]),
)}
${box('key', 'Key Idea — Quick Argument Identity (PYQ Pattern)', r`<p>If $z\omega=1$ and $\arg z-\arg\omega=\tfrac{\pi}{2}$, then $\omega=1/z$ gives $\arg\omega=-\arg z$, so $2\arg z=\tfrac{\pi}{2}\implies \arg z=\tfrac{\pi}{4}$. Therefore $z\bar\omega=z/\bar z=e^{2i\arg z}=i$ and $\bar z\omega=-i$ (independent of $|z|$!).</p>`)}

<!--pb-->
${h3(3, 'Complex Geometry, Rotation & Standard Loci')}
${C(r`<p>Treat differences $z_2-z_1$ as 2D vectors. Distances, internal divisions, rotations, circles, bisectors, ellipses, and disc extrema become one-line geometric facts.</p>`)}
${GALLERY('Standard Loci in the Argand Plane', G.locusApollonius, G.locusEllipse)}
${SPLIT(G.twoDiscs, [
  F('Distance & Section', r`$d=|z_1-z_2|,\quad z=\dfrac{mz_2+nz_1}{m+n}$`, r`internal division of $z_1z_2$ in ratio $m:n$`),
  F('Rotation (Coni Formula)', r`$\dfrac{z_3-z_1}{z_2-z_1}=\dfrac{|z_3-z_1|}{|z_2-z_1|}e^{i\theta}$`, r`$\theta$: CCW angle from $\vec{z_1z_2}$ to $\vec{z_1z_3}$`),
  F('Disc-to-Disc Extrema', r`$d_{\min}=|c_1-c_2|-r_1-r_2,\ \ d_{\max}=|c_1-c_2|+r_1+r_2$`, r`$d_{\min}=0$ if discs touch or overlap`),
].join(''), 72)}
${bento(
  span(6, F('Equilateral Triangle Test', r`$z_1^2+z_2^2+z_3^2=z_1z_2+z_2z_3+z_3z_1$`, r`rotate side by $\pm i$ (square) or $e^{\pm i\pi/3}$`)),
  span(6, F('Point-to-Circle Extrema (|z − z₀| = r)', r`$\min|z-a|=\big||a-z_0|-r\big|,\ \ \max=|a-z_0|+r$`)),
)}
${MATRIX('Standard Complex Loci Recognition Table',
  ['Equation / Condition', 'Geometric Locus', 'Centre / Key Parameters'],
  [
    [r`$|z-z_0|=r$`, 'Circle', r`centre $z_0$, radius $r$ ($|z-z_0|\le r$ is closed disc)`],
    [r`$|z-z_1|=|z-z_2|$`, 'Perpendicular bisector', r`midpoint of $z_1z_2$; $\perp$ to $z_1z_2$`],
    [r`$|z-z_1|=k|z-z_2|\ (k\neq 1)$`, 'Apollonius circle', r`centre $\frac{z_1-k^2z_2}{1-k^2}$, radius $\frac{k|z_1-z_2|}{|1-k^2|}$`],
    [r`$|z-z_1|+|z-z_2|=2a$`, r`Ellipse ($2a\gt |z_1-z_2|$)`, r`foci $z_1,z_2$; if $=$: segment; if $\lt$: empty`],
    [r`$\big||z-z_1|-|z-z_2|\big|=2a$`, 'Hyperbola branch', r`requires $0\lt 2a\lt |z_1-z_2|$; foci $z_1,z_2$`],
    [r`$\arg\!\left(\frac{z-z_1}{z-z_2}\right)=\frac{\pi}{2}$`, 'Semicircle (open ends)', r`diameter $z_1z_2$; angle $\alpha$ gives circular arc`],
  ],
)}
${box('trap', 'Trap — Line vs Circle in Modulus', r`<p>In $|z-z_1|=k|z-z_2|$, $k=1$ gives a <b>line</b> (bisector) and $k\neq 1$ gives an <b>Apollonius circle</b>. In $|z-z_1|+|z-z_2|=|z_1-z_2|$, the locus collapses to the <b>segment</b> $z_1z_2$ (not an ellipse).</p>`)}

<!--pb-->
${h3(4, 'Quadratic Equations, Vieta & Symmetric Functions')}
${C(r`<p>For $ax^2+bx+c=0$ ($a\neq 0$) with roots $\alpha,\beta$ and discriminant $D=b^2-4ac$, express symmetric targets in $\alpha+\beta$ and $\alpha\beta$ or step with Newton’s recurrence—never grind out radicals.</p>`)}
${SPLIT(G.parabolaDisc, [
  F('Roots & Vieta Relations', r`$x=\dfrac{-b\pm\sqrt{D}}{2a},\quad \alpha+\beta=-\dfrac{b}{a},\quad \alpha\beta=\dfrac{c}{a}$`, r`difference: $|\alpha-\beta|=\sqrt{D}/|a|$; from roots: $x^2-(\alpha+\beta)x+\alpha\beta=0$`),
  F('Symmetric Sums & Newton Recurrence', r`$\alpha^2+\beta^2=s^2-2p,\quad \alpha^3+\beta^3=s^3-3ps$<br>$aS_{n+2}+bS_{n+1}+cS_n=0$`, r`$s=\alpha+\beta,\ p=\alpha\beta,\ S_n=\alpha^n+\beta^n;\ S_4=(s^2-2p)^2-2p^2$`),
  F('Vertex / Extreme Value of f(x)', r`$f_{\text{ext}}=-\dfrac{D}{4a}\ \text{ at }\ x=-\dfrac{b}{2a}$`, r`min if $a\gt 0$; max if $a\lt 0$`),
].join(''), 72)}
${bento(
  span(5, F('Cubic Vieta (ax³ + bx² + cx + d = 0)', r`$\sum\alpha=-\dfrac{b}{a},\quad \sum\alpha\beta=\dfrac{c}{a},\quad \alpha\beta\gamma=-\dfrac{d}{a}$`)),
  span(7, F('Transformed Equations (f(x) = 0)', r`roots $\tfrac{1}{\alpha}$: $cx^2+bx+a=0$<br>roots $k\alpha$: $ax^2+bkx+ck^2=0$`, r`roots $\alpha+k$: replace $x$ by $x-k$`)),
  span(7, F('One Common Root Condition', r`$(c_1a_2-c_2a_1)^2=(a_1b_2-a_2b_1)(b_1c_2-b_2c_1)$`, r`both roots common: $\dfrac{a_1}{a_2}=\dfrac{b_1}{b_2}=\dfrac{c_1}{c_2}$`)),
  span(5, F('Sign of Roots (Real, D ≥ 0)', r`opposite sign $\iff \dfrac{c}{a}\lt 0$`, r`both $+ve$: $s\gt 0,\,p\gt 0$; both $-ve$: $s\lt 0,\,p\gt 0$`)),
)}
${grid(2,
  NCERT(r`<p><b>Conjugate-pair rules</b>: with <i>real</i> coefficients, complex roots occur as $p\pm iq$. With <i>rational</i> coefficients, surds occur as $p\pm\sqrt{q}$ and $D$ a perfect square gives rational roots.</p>`),
  box('trap', 'Trap — Complex Coeffs & a = 0', r`<p>If coefficients are complex, $D$-sign classification and conjugate-pair rule both <b>fail</b>! Also, when a parameter sits in $a$, test $a=0$ (linear case) separately.</p>`),
)}
${box('key', 'Key Idea — Newton Recurrence Speed Trick', r`<p>When asked for $\dfrac{a_{10}-2a_8}{2a_9}$ with $a_n=\alpha^n-\beta^n$ where $\alpha,\beta$ solve $x^2-6x-2=0$, replace $\alpha^2=6\alpha+2$ immediately: $a_{10}-2a_8=6a_9$, so the fraction is $\mathbf{3}$ in two seconds!</p>`)}

<!--pb-->
${h3(5, 'Nature, Location of Roots & Range Methods')}
${C(r`<p>Location-of-roots problems translate verbal root constraints into inequalities on three quantities: the discriminant $D$, the sign of $af(k)$, and the vertex position $-\dfrac{b}{2a}$ relative to $k$.</p>`)}
${SPLIT(G.rootLocation, [
  MATRIX('Location of Roots for f(x) = ax² + bx + c (a > 0)',
    ['Condition', 'Necessary & Sufficient Rules'],
    [
      [r`<b>Always $f(x)\gt 0$</b>`, r`$a\gt 0$ and $D\lt 0$ (no real roots)`],
      [r`<b>$k$ between roots</b>`, r`$f(k)\lt 0$ (guarantees $D\gt 0$ automatically)`],
      [r`<b>Both roots $\gt k$</b>`, r`$D\ge 0,\quad f(k)\gt 0,\quad -\dfrac{b}{2a}\gt k$`],
      [r`<b>Both roots $\lt k$</b>`, r`$D\ge 0,\quad f(k)\gt 0,\quad -\dfrac{b}{2a}\lt k$`],
      [r`<b>Both roots in $(k_1,k_2)$</b>`, r`$D\ge 0;\ f(k_1),f(k_2)\gt 0;\ k_1\lt -\tfrac{b}{2a}\lt k_2$`],
      [r`<b>Exactly one in $(k_1,k_2)$</b>`, r`$f(k_1)f(k_2)\lt 0$ (check endpoints separately)`],
    ],
  ),
].join(''), 72)}
${grid(2,
  STEPS('Range of Rational Quadratic (px² + qx + r ≠ 0)', [
    r`Cancel any common factor $(x-x_0)$ first and exclude the hole $y(x_0)$.`,
    r`Set $y=\dfrac{ax^2+bx+c}{px^2+qx+r}$ and cross-multiply to form a quadratic in $x$.`,
    r`For $x\in\mathbb{R}$, require $D_x(y)\ge 0$ (and check $x^2$-coeff $=0$ separately!).`,
  ]),
  STEPS('Modulus & Reciprocal-Exponential Equations', [
    r`<b>Modulus $|x-c|$:</b> split at each critical point, solve on each interval, keep only roots inside that interval; count <i>distinct</i> roots.`,
    r`<b>Shortcut:</b> for $(x-1)^2-5|x-1|+6=0$, substitute $t=|x-1|\ge 0$.`,
    r`<b>Reciprocal base:</b> for $(\sqrt{3}+\sqrt{2})^x+(\sqrt{3}-\sqrt{2})^x=10$, put $t=(\sqrt{3}+\sqrt{2})^x$ so $t+\tfrac{1}{t}=10$.`,
  ]),
)}
${grid(2,
  DIMCHK('Quick Sanity Checks Before Boxing Answers', [
    r`<b>Real vs distinct real:</b> “real roots” uses $D\ge 0$; “distinct real roots” uses $D\gt 0$.`,
    r`<b>When $a\lt 0$:</b> multiply every $f(k)$ test by $a$ ($af(k)\gt 0$ outside, $af(k)\lt 0$ between).`,
    r`<b>Modulus piece test:</b> plug every candidate back into the original $|x|$ equation.`,
  ]),
  box('trap', 'Trap — Holes & Boundary Case in Range', r`<p>If $y=a/p$ zeroes the $x^2$ term of $(py-a)x^2+(qy-b)x+(ry-c)=0$, solve the resulting linear equation directly—it is in the range iff $q(a/p)-b\neq 0$. Also verify if numerator and denominator share a real root (common factor).</p>`),
)}
${MATRIX('Quick Nature of Roots Decision Table (Real Coefficients, D = b² − 4ac)',
  ['Discriminant / Coeffs', 'Nature of Roots', 'Graph of y = ax² + bx + c (a > 0)'],
  [
    [r`$D\gt 0$ (perfect sq., $a,b,c\in\mathbb{Q}$)`, 'Two distinct rational roots', r`Crosses $x$-axis at two distinct points`],
    [r`$D\gt 0$ (not perfect sq.)`, r`Two distinct real (irrational pair $p\pm\sqrt{q}$)`, r`Crosses $x$-axis at two distinct points`],
    [r`$D=0$`, r`Two equal real roots ($-b/2a$)`, r`Touches $x$-axis tangentially at vertex`],
    [r`$D\lt 0$`, r`Complex conjugate pair ($p\pm iq$)`, r`Lies strictly above $x$-axis ($f(x)\gt 0\ \forall x$)`],
  ],
)}

<!--pb-->
${h3(6, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Min Distance Between Two Discs (JEE Main 2025)', r`<p>Let $|z_1-8-2i|\le 1$ and $|z_2-2+6i|\le 2$, $z_1,z_2\in\mathbb{C}$. Find $\min|z_1-z_2|$.</p><p><b>Thought process:</b> Centres are $c_1=(8,2)$ ($r_1=1$) and $c_2=(2,-6)$ ($r_2=2$). Distance between centres: $d=\sqrt{(8-2)^2+(2+6)^2}=\sqrt{36+64}=10$. Since $d\gt r_1+r_2$, discs are disjoint and the shortest segment lies on the line of centres.</p>`, r`Answer: $d-r_1-r_2 = 10-1-2 = \mathbf{7}$`),
  ex('Example 2 · Complex-Coefficient Quadratic (JEE Main 2026)', r`<p>Let $z_1,z_2\in\mathbb{C}$ be distinct roots of $z^2+4z-(1+12i)=0$. Find $|z_1|^2+|z_2|^2$.</p><p><b>Thought process:</b> Do <b>not</b> assume $z_2=\bar z_1$ (non-real coefficients!). Here $D=16+4(1+12i)=20+48i$. Since $|D|=52$, $\sqrt{D}=\pm\big(\sqrt{\tfrac{52+20}{2}}+i\sqrt{\tfrac{52-20}{2}}\big)=\pm(6+4i)$. Roots: $z_1=1+2i$ and $z_2=-5-2i$.</p>`, r`Answer: $(1^2+2^2)+((-5)^2+(-2)^2) = 5+29 = \mathbf{34}$`),
)}
${grid(2,
  ex('Example 3 · Transformed Quadratic (JEE Main 2024)', r`<p>If $2$ and $6$ are roots of $ax^2+bx+1=0$, find the quadratic with roots $\dfrac{1}{2a+b}$ and $\dfrac{1}{6a+b}$.</p><p><b>Thought process:</b> By Vieta: $2+6=-\tfrac{b}{a}\implies b=-8a$, and $2\cdot 6=\tfrac{1}{a}\implies a=\tfrac{1}{12}$, $b=-\tfrac{2}{3}$. Thus $2a+b=-\tfrac{1}{2}$ and $6a+b=-\tfrac{1}{6}$. New roots are $-2$ and $-6$ (sum $-8$, product $12$).</p>`, r`Answer: $\mathbf{x^2+8x+12=0}$`),
  ex('Example 4 · Modulus Equation (JEE Main 2024)', r`<p>Find the number of distinct real roots of $|x||x+2|-5|x+1|-1=0$.</p><p><b>Thought process:</b> Rewrite $|x||x+2|=|(x+1)^2-1|$. Let $u=|x+1|\ge 0$: $|u^2-1|-5u-1=0$. For $0\le u\lt 1$: $1-u^2-5u-1=0\implies u=0$ ($x=-1$). For $u\ge 1$: $u^2-5u-2=0\implies u=\tfrac{5+\sqrt{33}}{2}\gt 1$ (gives two roots $x=-1\pm u$).</p>`, r`Answer: $1+2 = \mathbf{3}$ distinct real roots`),
)}
${grid(2,
  ex('Example 5 · Range of Rational Quadratic (JEE Main 2024)', r`<p>If $\max+\min$ of $f(x)=\dfrac{2x^2-3x+8}{2x^2+3x+8}$ is $\dfrac{m}{n}$ with $\gcd(m,n)=1$, find $m+n$.</p><p><b>Thought process:</b> Denominator has $D=9-64\lt 0$ (always positive). Set $y=f(x)$: $2(y-1)x^2+3(y+1)x+8(y-1)=0$. Require $D_x\ge 0$: $9(y+1)^2-64(y-1)^2\ge 0 \implies (11-5y)(11y-5)\ge 0 \implies y\in[\tfrac{5}{11},\tfrac{11}{5}]$. Sum $=\tfrac{5}{11}+\tfrac{11}{5}=\tfrac{146}{55}$.</p>`, r`Answer: $m+n = 146+55 = \mathbf{201}$`),
  ex('Example 6 · Reciprocal-Base Exponential', r`<p>Solve $(\sqrt{3}+\sqrt{2})^x+(\sqrt{3}-\sqrt{2})^x=10$ for $x\in\mathbb{R}$.</p><p><b>Thought process:</b> Since $(\sqrt{3}+\sqrt{2})(\sqrt{3}-\sqrt{2})=1$, the bases are reciprocals! Put $t=(\sqrt{3}+\sqrt{2})^x\gt 0$: $t+\tfrac{1}{t}=10\implies t^2-10t+1=0\implies t=5\pm 2\sqrt{6}=(\sqrt{3}+\sqrt{2})^{\pm 2}$.</p>`, r`Answer: $\mathbf{x=\pm 2}$`),
)}

${h3(7, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Complex basics: $i^4=1$, $|z|^2=z\bar z$, $\sqrt{a+ib}$ sign follows $\operatorname{sgn}(b)$; find quadrant first for $\arg z\in(-\pi,\pi]$.`,
  r`Unity & powers: $1+\omega+\omega^2=0$, $1+\omega^n+\omega^{2n}=3$ iff $3\mid n$; convert $\tfrac{1\pm i}{\sqrt{2}},\tfrac{\sqrt{3}\pm i}{2}$ to Euler form.`,
  r`Loci: bisector $|z-z_1|=|z-z_2|$; Apollonius centre $\tfrac{z_1-k^2z_2}{1-k^2}$; ellipse $2a\gt |z_1-z_2|$; discs $d_{\min}=d-r_1-r_2$.`,
  r`Quadratics: never use conjugate-root rule or $D$-sign test for complex coefficients; check $a=0$ separately when parametric.`,
  r`Location & range: $k$ between roots $\iff af(k)\lt 0$; rational quadratic range via $D_x\ge 0$; test every $|x|$ root inside its interval.`,
])}
{{CTA}}`
