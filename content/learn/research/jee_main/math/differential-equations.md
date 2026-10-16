---
chapter: differential-equations
name: Differential Equations
nta_topics: ["Unit 10 Differential equations: ordinary differential equations, their order and degree; formation of differential equations; solution of differential equations by the method of separation of variables; solution of homogeneous and linear differential equations of the type dy/dx + p(x) y = q(x) (first three items confirmed on eSaral; last item recalled, verify)"]
ncert: ["XII: Differential Equations"]
reference_books: ["R.D. Sharma (Class XII): Differential Equations", "Cengage (G. Tewani) Integral Calculus: Differential Equations"]
tier: low
confidence: high
---
## Subtopics (revision order)
- order-degree-formation: order, degree (when defined), forming the DE of a family of curves.
- solving: variables separable (and reducible by substitution), homogeneous, linear first order, Bernoulli-type (reduces to linear), exact-differential groupings, applications (curve through a point, slope conditions).

## Must-know formulas
### Order, degree, formation
**Order**: highest derivative present. **Degree**: power of the highest derivative after the DE is made polynomial in all derivatives; NOT defined if a derivative sits inside $\sin$, $e^{(\cdot)}$, $\ln$, etc. Check: $\left(y''\right)^2+\sin(y')=0$ has order 2, degree undefined; $y''=\sqrt{1+(y')^2}$ squares to order 2, degree 2.
**Formation**: a family with $n$ independent arbitrary constants gives a DE of order $n$; differentiate $n$ times and eliminate. Check: $y=cx$ ($n=1$) gives $y=xy'$, order 1.

### Solving
**Variables separable**: $\frac{dy}{dx}=f(x)g(y)\Rightarrow\int\frac{dy}{g(y)}=\int f(x)dx+C$.
**Reducible**: $\frac{dy}{dx}=f(ax+by+c)$: put $t=ax+by+c$, $\frac{dt}{dx}=a+bf(t)$.
**Homogeneous**: $\frac{dy}{dx}=F\!\left(\frac yx\right)$: put $y=vx$, $\frac{dy}{dx}=v+x\frac{dv}{dx}$, then $\int\frac{dv}{F(v)-v}=\ln|x|+C$.
**Linear (in $y$)**: $\frac{dy}{dx}+P(x)y=Q(x)$: $\text{IF}=e^{\int P\,dx}$, solution $y\cdot\text{IF}=\int Q\cdot\text{IF}\,dx+C$. Check: $y'+y=1$: IF $=e^x$, $ye^x=e^x+C$, $y=1+Ce^{-x}$; substituting: $-Ce^{-x}+1+Ce^{-x}=1$. Correct.
**Linear (in $x$)**: $\frac{dx}{dy}+P(y)x=Q(y)$: $x\,e^{\int P\,dy}=\int Q\,e^{\int P\,dy}dy+C$.
**Bernoulli**: $\frac{dy}{dx}+Py=Qy^n$ ($n\ne0,1$): put $z=y^{1-n}$, giving $\frac{dz}{dx}+(1-n)Pz=(1-n)Q$ (linear). Check $n=2$, $P=0$, $Q=1$: $y'=y^2$; $z=1/y$, $z'=-1$, $z=-x+C$, $y=\frac{1}{C-x}$; and $y'=\frac{1}{(C-x)^2}=y^2$. Correct.
**Exact-differential groups**:
- $x\,dy+y\,dx=d(xy)$
- $\frac{x\,dy-y\,dx}{x^2}=d\!\left(\frac yx\right)$; $\frac{y\,dx-x\,dy}{y^2}=d\!\left(\frac xy\right)$
- $\frac{x\,dy-y\,dx}{x^2+y^2}=d\!\left(\tan^{-1}\frac yx\right)$
- $\frac{x\,dy+y\,dx}{xy}=d\left(\ln(xy)\right)$; $\frac{x\,dx+y\,dy}{x^2+y^2}=d\left(\tfrac12\ln(x^2+y^2)\right)$
Check the third: $\frac{d}{dx}\tan^{-1}\frac yx=\frac{1}{1+y^2/x^2}\cdot\frac{xy'-y}{x^2}=\frac{xy'-y}{x^2+y^2}$. Correct.

### Applications
**Slope condition**: "slope of tangent at $(x,y)$ is $g(x,y)$" means $\frac{dy}{dx}=g(x,y)$.
**Growth/decay**: $\frac{dN}{dt}=kN\Rightarrow N=N_0e^{kt}$; half-life $\frac{\ln 2}{|k|}$.
**Newton cooling**: $\frac{dT}{dt}=-k(T-T_s)\Rightarrow T-T_s=(T_0-T_s)e^{-kt}$.

## Standard results and shortcuts
- $\frac{dy}{dx}=\frac{ax+by+c}{a'x+b'y+c'}$ with $\frac a{a'}\ne\frac b{b'}$: shift origin to the intersection of the two lines, then homogeneous; with $\frac a{a'}=\frac b{b'}$: put $t=ax+by$.
- Linear DE with $P=\frac kx$: IF $=x^k$ (for $x>0$). With $P=\tan x$: IF $=\sec x$; $P=\cot x$: IF $=\sin x$; $P=-\frac{2x}{x^2-4}$: IF $=\frac{1}{x^2-4}$ (for $x>2$).
- Hidden linear form: $f'(y)\frac{dy}{dx}+P f(y)=Q$ is linear in $t=f(y)$ (e.g. $\cos y\,y'$ with $\sin y$; $\sec^2y\,y'$ with $\tan y$).
- Family of circles through origin with centre on $y=x$: $x^2+y^2-2a(x+y)=0$ ($1$ constant, order 1).
- All non-vertical lines: $y''=0$; all circles of radius $r$: order 2; all circles: order 3; all parabolas with axis along $x$-axis ($y^2=4a(x-h)$): order 2.

## Method templates
1. **Identify type in this order**: separable? linear in $y$? linear in $x$ (look at $\frac{dx}{dy}$)? homogeneous (all terms same total degree)? Bernoulli ($y^n$ on the right)? a hidden $f(y)$ substitution? exact groupings?
2. **Linear, solve and evaluate**: compute IF, integrate $Q\cdot$IF (often by parts or a perfect derivative), apply the initial point, then evaluate at the asked $x$. Most JEE answers come out as $y(\text{value})$ or a combination.
3. **Homogeneous**: divide by $x^n$, put $y=vx$, separate, use partial fractions in $v$, back-substitute $v=y/x$, apply the condition.
4. **Nested-radical or messy separable** (e.g. PYQ jee_main-20260122s2-q16): separate first, then a substitution chain ($t=\sqrt[4]{x}$, then $u=\sqrt{9+\sqrt x}$) that turns each side into $\frac{du}{u}$ form.
5. **Formation**: write the family, count constants $n$, differentiate $n$ times, eliminate. For "centre on a line": write the general member with that constraint first.
6. **Solution curve + calculus**: solve the DE, then the question continues with extrema, area, or a limit of $y(x)$; keep the constant in exact form.
7. **Integral equation** ($f(x)=\int_0^x\dots$): differentiate to get a DE; the initial condition comes from putting the lower limit into the equation.

## Common traps and misconceptions
- Degree is undefined if the DE is not polynomial in derivatives; do not "rationalise" across a $\sin(y')$.
- Clear radicals of derivatives before reading the degree: $y'=\sqrt{y''}$ becomes $(y')^2=y''$, so order 2, degree 1 (not 1/2); $y''=\sqrt{1+(y')^3}$ becomes $(y'')^2=1+(y')^3$, degree 2.
- Sign of $P$: write the DE in standard form $y'+Py=Q$ before reading $P$ (PYQ jee_main-20260123s2-q25: $(x^2-4)y'-2xy=\dots$ gives $P=-\frac{2x}{x^2-4}$).
- IF $=e^{\ln|x|}=|x|$; on the given domain drop the modulus correctly.
- Forgetting $+C$ before applying the initial condition.
- In homogeneous DEs, losing solutions where $F(v)-v=0$ (rarely asked, but note).
- Bernoulli: the new coefficient is $(1-n)P$, not $P$.

## How JEE Main asks it
Nearly all are "let $y=y(x)$ be the solution of ... with $y(a)=b$; find $y(c)$ / $\tan(y(1))$ / local max value". Mostly linear and homogeneous; Bernoulli in $x(y)$ appears; separable with heavy substitution appears in 2026. Order/degree and formation are rare (3 tagged), usually "DE of the family of circles ...".

## PYQ evidence
75 tagged: solving 72, order-degree-formation 3 (small sample for formation; one of the three, jee_main-20240409s1-q76, is actually a homogeneous solve).
- jee_main-20260402s2-q20: "Let $x = x(y)$ be the solution of the differential equation $2y^{2}\frac{dx}{dy} - 2xy + x^{2} = 0$, $y > 1$, $x(e) = e$. Then $x(e^{2})$ is equal to:"
- jee_main-20260123s2-q25: "If the solution curve $y = f(x)$ of the differential equation $$(x^2 - 4)y' - 2xy + 2x(x - 4)^2 = 0, \, x > 2,$$ passes through the point $(3, 15)$, then the local maximum value of $f$ is ______" (answer 16)
- jee_main-20240405s2-q76: "The differential equation of the family of circles passing through the origin and having centre at the line y = x is:"
- jee_main-20260404s1-q20: "Let $y = y(x)$ be the solution of the differential equation $\frac{dy}{dx} = (1 + x + x^2)(1 - y + y^2)$, $y(0) = \frac{1}{2}$. Then $(2y(1) - 1)$ is equal to:"
- jee_main-20190408s2-q83: "Given that the slope of the tangent to a curve $y = y(x)$ at any point $x, y$ is $\frac{2y}{x^2}$. If the curve passes through the centre of the circle $x^2 + y^2 - 2x - 2y = 0$, then its equation is"

## Figures worth drawing
- Decision flowchart: separable -> linear in y -> linear in x -> homogeneous -> Bernoulli -> substitution/exact.
- Table of exact-differential groups.
- Table of common integrating factors ($P=k/x$, $\tan x$, $\cot x$, constant).

## Needs verification
- Whether Bernoulli equations are formally in the NTA syllabus (recalled list says only separable, homogeneous and linear; PYQ jee_main-20260402s2-q20 needs the Bernoulli substitution anyway).
- The 2026 PYQ answers above are taken from the stored `answer` field (indices/values), not re-solved.
