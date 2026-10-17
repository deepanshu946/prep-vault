---
chapter: integral-calculus
name: Integral Calculus
nta_topics: ["Unit 9 Integral calculus: integral as an anti-derivative; fundamental integrals involving algebraic, trigonometric, exponential and logarithmic functions; integration by substitution, by parts and by partial fractions; integration using trigonometric identities; evaluation of simple integrals of the type dx/(x^2±a^2), dx/sqrt(x^2±a^2), dx/(a^2-x^2), dx/sqrt(a^2-x^2), dx/(ax^2+bx+c), dx/sqrt(ax^2+bx+c), (px+q)dx/(ax^2+bx+c), (px+q)dx/sqrt(ax^2+bx+c), sqrt(a^2±x^2)dx, sqrt(x^2-a^2)dx; fundamental theorem of calculus, properties of definite integrals, evaluation of definite integrals, determining areas of the regions bounded by simple curves in standard form (recalled; first, fourth and fifth items partly confirmed on eSaral; verify)"]
ncert: ["XII: Integrals", "XII: Application of Integrals"]
reference_books: ["R.D. Sharma (Class XII): Indefinite Integrals; Definite Integrals; Areas of Bounded Regions", "Cengage (G. Tewani) Integral Calculus: Indefinite Integration; Definite Integration; Area"]
tier: high
confidence: high
---
## Subtopics (revision order)
- indefinite: standard integrals, substitution, by parts, partial fractions, trig-identity tricks, $e^x(f+f')$.
- definite: FTC, King's property, even/odd, periodicity, Leibniz, limit as a sum, $[x]$ and $|x|$ integrands, Beta-type reductions (seen in PYQs).
- area: area between curves, choosing $dx$ vs $dy$ strips, regions given by inequalities.

## Must-know formulas
### Indefinite (omit $+C$)
**Power/log/exp**: $\int x^n dx=\frac{x^{n+1}}{n+1}$ ($n\ne-1$); $\int\frac{dx}{x}=\ln|x|$; $\int a^x dx=\frac{a^x}{\ln a}$.
**Trig**: $\int\tan x=\ln|\sec x|$; $\int\cot x=\ln|\sin x|$; $\int\sec x=\ln|\sec x+\tan x|$; $\int\csc x=\ln|\csc x-\cot x|=\ln|\tan\frac x2|$.
**Standard algebraic forms**:
- $\int\frac{dx}{x^2+a^2}=\frac1a\tan^{-1}\frac xa$
- $\int\frac{dx}{x^2-a^2}=\frac1{2a}\ln\left|\frac{x-a}{x+a}\right|$; $\int\frac{dx}{a^2-x^2}=\frac1{2a}\ln\left|\frac{a+x}{a-x}\right|$
- $\int\frac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\frac xa$; $\int\frac{dx}{\sqrt{x^2\pm a^2}}=\ln\left|x+\sqrt{x^2\pm a^2}\right|$
- $\int\sqrt{a^2-x^2}\,dx=\frac x2\sqrt{a^2-x^2}+\frac{a^2}{2}\sin^{-1}\frac xa$
- $\int\sqrt{x^2\pm a^2}\,dx=\frac x2\sqrt{x^2\pm a^2}\pm\frac{a^2}{2}\ln\left|x+\sqrt{x^2\pm a^2}\right|$
Check (differentiate): $\frac{d}{dx}\frac1{2a}\ln\frac{x-a}{x+a}=\frac1{2a}\left(\frac1{x-a}-\frac1{x+a}\right)=\frac{1}{x^2-a^2}$. Check area: $\int_0^a\sqrt{a^2-x^2}dx=\frac{a^2}{2}\cdot\frac\pi2=\frac{\pi a^2}{4}$ (quarter circle).
**By parts**: $\int u\,v\,dx=u\int v-\int\left(u'\int v\right)dx$ (ILATE to pick $u$).
**$e^x$ pair**: $\int e^x\left(f(x)+f'(x)\right)dx=e^x f(x)$. Check $f=x$: $\int e^x(x+1)=xe^x$.
**$e^{ax}\sin bx$**: $\int e^{ax}\sin bx\,dx=\frac{e^{ax}}{a^2+b^2}(a\sin bx-b\cos bx)$; $\cos$: $\frac{e^{ax}}{a^2+b^2}(a\cos bx+b\sin bx)$.
**$\frac{f'}{f}$ and $f^nf'$**: $\int\frac{f'}{f}=\ln|f|$; $\int f^n f'=\frac{f^{n+1}}{n+1}$.

### Definite
**FTC**: $\int_a^b f=F(b)-F(a)$, $F'=f$; $\frac{d}{dx}\int_a^x f(t)dt=f(x)$.
**King's**: $\int_a^b f(x)dx=\int_a^b f(a+b-x)dx$.
**Even/odd**: $\int_{-a}^a f=2\int_0^a f$ (even), $0$ (odd).
**Doubling**: $\int_0^{2a}f=2\int_0^a f$ if $f(2a-x)=f(x)$; $0$ if $f(2a-x)=-f(x)$.
**Periodic (period $T$)**: $\int_0^{nT}f=n\int_0^T f$; $\int_a^{a+T}f=\int_0^T f$.
**$\frac{1}{1+a^x}$ / $\frac1{1+e^{g}}$ trick**: if $g$ odd, $\int_{-a}^{a}\frac{h(x)}{1+e^{g(x)}}dx=\int_0^a h(x)dx$ for even $h$. Check $h=1$, $g=x$: $\int_{-a}^a\frac{dx}{1+e^x}=a$ (pair $x,-x$: $\frac1{1+e^x}+\frac1{1+e^{-x}}=1$).
**Limit as a sum**: $\lim_{n\to\infty}\frac1n\sum_{r=1}^{n}f\!\left(\frac rn\right)=\int_0^1 f(x)dx$ (replace $\frac rn\to x$, $\frac1n\to dx$; limits from $\lim r/n$ at both ends).
**Wallis**: $\int_0^{\pi/2}\sin^n x\,dx=\frac{n-1}{n}\cdot\frac{n-3}{n-2}\cdots\times\left(\frac\pi2\text{ if }n\text{ even, }1\text{ if odd}\right)$. Check $n=2$: $\frac12\cdot\frac\pi2=\frac\pi4$. Correct.
**Beta form** (as defined in the PYQ): $\beta(m,n)=\int_0^1x^{m-1}(1-x)^{n-1}dx=\frac{(m-1)!(n-1)!}{(m+n-1)!}$ for positive integers. Check $m=n=1$: 1.
**Bounds**: $m(b-a)\le\int_a^b f\le M(b-a)$; $\left|\int f\right|\le\int|f|$.

### Area
**Between curves**: $A=\int_a^b\left(y_{top}-y_{bottom}\right)dx$ or $\int_c^d(x_{right}-x_{left})dy$.
**Standard areas**: circle $\pi r^2$; ellipse $\pi ab$; parabola $y^2=4ax$ and its latus rectum: $\frac83a^2$; $y^2=4ax$ and $x^2=4ay$: $\frac{16a^2}{3}$; parabola and chord: $\frac23\times$(enclosing rectangle). Check $y^2=4x,x^2=4y$ ($a=1$): $\int_0^4(2\sqrt x-\frac{x^2}4)dx=\frac{32}{3}-\frac{16}{3}=\frac{16}{3}$. Correct.

## Standard results and shortcuts
- $\int_0^{\pi/2}\frac{\sin^n x}{\sin^n x+\cos^n x}dx=\frac\pi4$ (King's).
- $\int_0^{\pi/2}\ln\sin x\,dx=-\frac\pi2\ln2$.
- $\int_0^{\pi}x f(\sin x)dx=\frac\pi2\int_0^\pi f(\sin x)dx$.
- $\int_a^b\frac{\sqrt{x}}{\sqrt x+\sqrt{a+b-x}}dx=\frac{b-a}{2}$.
- $\int_0^n[x]dx=\frac{n(n-1)}2$ for integer $n$; $\int_0^n\{x\}dx=\frac n2$.
- $\int\frac{dx}{a\sin x+b\cos x}$: write as $\frac{1}{r}\int\csc(x+\alpha)dx$, $r=\sqrt{a^2+b^2}$.
- $\int\frac{dx}{a+b\cos x}$: substitute $t=\tan\frac x2$.
- $\int\frac{x^2\pm1}{x^4+kx^2+1}dx$: divide by $x^2$, put $t=x\mp\frac1x$.
- $\int\sin^m x\cos^n x$ with $m+n$ a negative even integer: put $t=\tan x$ (or $t=\cot x$) (PYQ jee_main-20260122s1-q23).
- Area enclosed by $|x|+|y|=a$ is $2a^2$.

## Method templates
1. **Indefinite, "find $f$ in the answer form"**: differentiate the given answer form, or substitute the inner function shown in the answer ($t=\cot x$, $t=1+x^{1/3}$). Matching forms is faster than integrating from scratch.
2. **Rational function**: degree of numerator $\ge$ denominator: divide first; then partial fractions ($\frac{A}{x-a}$, $\frac{B}{(x-a)^2}$, $\frac{Cx+D}{x^2+px+q}$). For $\frac{px+q}{ax^2+bx+c}$: write $px+q=\lambda(2ax+b)+\mu$.
3. **Definite with symmetric limits or $\frac{1}{1+e^{x}}$**: try odd/even split first, then King's. Add the integral to its King's twin: $2I=\int(\text{something simple})$.
4. **$|f(x)|$ or $[f(x)]$ inside**: find where $f$ changes sign / crosses integers, split the interval, integrate piecewise.
5. **Limit of a sum**: pull out $\frac1n$, express the summand as $f(r/n)$, read limits as $\lim r/n$ for first and last $r$.
6. **Area from inequalities**: sketch every boundary, find intersection points, decide strip direction (pick the one with fewer pieces), integrate top minus bottom. Re-check that the region actually lies where you think (test a point).
7. **Function defined by an integral equation** ($f(x)=\int_0^x f+\dots$): differentiate to get an ODE; or if the integral has constant limits, call it $k$ and solve for $k$.
8. **Reduction / Beta form**: substitute $t=x^k$ to reach $\int_0^1t^{m-1}(1-t)^{n-1}dt$, then match constants.

## Common traps and misconceptions
- $\int\frac{dx}{x}=\ln|x|$: modulus matters on negative intervals.
- King's replaces $x$ by $a+b-x$ with the SAME limits; on $\int_{-a}^{a}$ it is just $x\to-x$, i.e. the even/odd split.
- Substitution in a definite integral: change the limits, or back-substitute; never both.
- Do not apply FTC across a discontinuity (e.g. $\int_{-1}^1\frac{dx}{x^2}$ is not $-2$).
- $\sqrt{1-\sin2x}=|\sin x-\cos x|$, sign depends on the interval (PYQ jee_main-20240129s2-q88: on $[\pi/6,\pi/4]$ and $[\pi/4,\pi/3]$ the sign flips).
- Area is always positive: integrate $|y|$ or split at roots; a signed integral can give 0 for a non-zero area.
- Leibniz: forgetting the chain factor $b'(x)$.

## How JEE Main asks it
Definite integrals dominate (properties, symmetric limits, $e^x$ denominators, modulus/GIF integrands). Area questions give a region by inequalities and ask a value or "$k\times$area" integer. Indefinite integrals ask for $f(\text{value})$ after matching an answer form. Numerical-value items often ask $9\alpha^2$, $3\alpha+4\beta-\gamma$ style combinations.

## PYQ evidence
162 tagged: definite 78, area 57, indefinite 27. Some definite-integral PYQs are tagged under area and vice versa (e.g. jee_main-20240405s1-q75 is a pure definite integral tagged area).
- jee_main-20260406s2-q20: "The value of the integral $$\int_{-1}^{1} \left(\frac{x^{3} + |x| + 1}{x^{2} + 2|x| + 1}\right) dx$$ is equal to :"
- jee_main-20240405s2-q74: "Let $\beta(m, n) = \int_{0}^{1} x^{m-1}(1-x)^{n-1} \, dx$, m, n > 0. If $\int_{0}^{1} (1-x^{10})^{20} \, dx = a \times \beta(b, c)$, then $100(a + b + c)$ equals ___"
- jee_main-20260406s2-q19: "The area of the region $\{(x, y) : x^{2} - 8x \le y \le -x\}$ is :"
- jee_main-20240129s2-q88: "If $\int_{\frac{\pi}{6}}^{\frac{\pi}{3}} \sqrt{1 - \sin 2x} dx = \alpha + \beta \sqrt{2} + \gamma \sqrt{3}$, where $\alpha, \beta$ and $\gamma$ are rational numbers, then $3\alpha + 4\beta - \gamma$ is equal to ___." (answer 6)
- jee_main-20260128s1-q19: "If $\displaystyle\int\left(\dfrac{1 - 5\cos^2 x}{\sin^5 x \cos x}\right)dx = f(x) + C$, where $C$ is the constant of integration, then $f\left(\dfrac{\pi}{6}\right) - f\left(\dfrac{\pi}{4}\right)$ is equal to"

## Figures worth drawing
- Region between parabola and line with the vertical strip and limits marked.
- Two parabolas $y^2=4ax$, $x^2=4ay$ with shaded overlap ($16a^2/3$).
- Graph of $[x]$ under which $\int_0^n[x]dx$ is a staircase of rectangles.
- Property table: King's, even/odd, periodic, doubling, with a one-line example each.

## Needs verification
- Whether "Beta function" style questions are within the syllabus (the 2024 PYQ defines $\beta$ in the stem, so no prior knowledge needed).
- Exact NTA list of "simple integrals of the type ..." (recalled from older syllabus; confirm the $\sqrt{ax^2+bx+c}$ forms are still listed).
