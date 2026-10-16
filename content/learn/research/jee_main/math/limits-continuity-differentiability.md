---
chapter: limits-continuity-differentiability
name: Limits, Continuity & Differentiability (with Applications of Derivatives)
nta_topics: ["Unit 8 Limit, continuity and differentiability: real-valued functions, algebra of functions, polynomial, rational, trigonometric, logarithmic and exponential functions, inverse function; graphs of simple functions; limits, continuity and differentiability; differentiation of sum, difference, product and quotient; differentiation of trigonometric, inverse trigonometric, logarithmic, exponential, composite and implicit functions; derivatives of order up to two; applications of derivatives: rate of change of quantities, monotonic increasing and decreasing functions, maxima and minima of functions of one variable (recalled; partial wording confirmed on eSaral; verify)"]
ncert: ["XI: Limits and Derivatives", "XII: Continuity and Differentiability", "XII: Application of Derivatives"]
reference_books: ["R.D. Sharma (Class XI/XII): Limits; Continuity; Differentiability; Differentiation; Increasing and Decreasing Functions; Maxima and Minima", "Cengage (G. Tewani) Calculus: Limits; Continuity and Differentiability; Methods of Differentiation; Monotonicity and Maxima-Minima"]
tier: high
confidence: high
---
## Subtopics (revision order)
- limits: standard limits, $0/0$ and $\infty/\infty$ forms, $1^\infty$, series expansion, L'Hospital, limits at infinity.
- continuity-differentiability: continuity at a point, piecewise functions, greatest-integer/modulus/max-min functions, points of non-differentiability.
- derivatives: product/quotient/chain rule, implicit, parametric, logarithmic differentiation, inverse-trig simplification, second derivative, Leibniz rule for $\frac{d}{dx}\int$.
- applications-of-derivatives: rate of change, monotonicity, local/absolute extrema, tangent/normal slope (basic), optimisation.

## Must-know formulas
### Limits
**Standard trig/exp/log limits** ($x\to0$): $\frac{\sin x}{x}\to1$, $\frac{\tan x}{x}\to1$, $\frac{1-\cos x}{x^2}\to\frac12$, $\frac{e^x-1}{x}\to1$, $\frac{a^x-1}{x}\to\ln a$, $\frac{\ln(1+x)}{x}\to1$, $\frac{(1+x)^n-1}{x}\to n$. Check: $x=0.01$: $(1-\cos0.01)/10^{-4}=0.49999$.
**Algebraic**: $\lim_{x\to a}\frac{x^n-a^n}{x-a}=na^{n-1}$. Check $n=2,a=3$: $(x^2-9)/(x-3)=x+3\to6=2\cdot3$.
**$1^\infty$ form**: if $f\to1,\ g\to\infty$: $\lim f^{g}=e^{\lim g(f-1)}$. Check: $(1+1/n)^n\to e^{n\cdot(1/n)}=e$.
**$e$ limits**: $\lim_{x\to0}(1+x)^{1/x}=e$; $\lim_{x\to\infty}(1+\frac ax)^{bx}=e^{ab}$.
**Series (to the order JEE needs)**: $\sin x=x-\frac{x^3}{6}+\frac{x^5}{120}$; $\cos x=1-\frac{x^2}{2}+\frac{x^4}{24}$; $\tan x=x+\frac{x^3}{3}+\frac{2x^5}{15}$; $e^x=1+x+\frac{x^2}{2}+\frac{x^3}{6}$; $\ln(1+x)=x-\frac{x^2}{2}+\frac{x^3}{3}$; $\sin^{-1}x=x+\frac{x^3}{6}$; $\tan^{-1}x=x-\frac{x^3}{3}$; $(1+x)^n=1+nx+\frac{n(n-1)}{2}x^2$.
**Rational function at $\infty$**: $\lim\frac{a_0x^m+\dots}{b_0x^n+\dots}=\frac{a_0}{b_0}$ if $m=n$; $0$ if $m<n$; $\pm\infty$ if $m>n$.
**L'Hospital**: for $0/0$ or $\infty/\infty$, $\lim\frac fg=\lim\frac{f'}{g'}$ (if the latter exists).
**Sandwich**: $g\le f\le h$ and $\lim g=\lim h=L\Rightarrow\lim f=L$ (e.g. $x\sin\frac1x\to0$).

### Continuity and differentiability
**Continuity at $a$**: $\lim_{x\to a^-}f=\lim_{x\to a^+}f=f(a)$.
**Differentiability at $a$**: $Lf'(a)=\lim_{h\to0^+}\frac{f(a-h)-f(a)}{-h}$ equals $Rf'(a)=\lim_{h\to0^+}\frac{f(a+h)-f(a)}{h}$, finite.
**Greatest integer**: $[x]$ discontinuous at every integer; $[g(x)]$ can only break where $g(x)$ is an integer (and $g$ crosses it).

### Derivatives
**Basic**: $(x^n)'=nx^{n-1}$; $(a^x)'=a^x\ln a$; $(\ln x)'=1/x$; $(\log_a x)'=\frac{1}{x\ln a}$; $(\tan x)'=\sec^2x$; $(\sec x)'=\sec x\tan x$; $(\cot x)'=-\csc^2x$; $(\csc x)'=-\csc x\cot x$.
**Inverse trig**: $(\sin^{-1}x)'=\frac{1}{\sqrt{1-x^2}}$, $(\cos^{-1}x)'=-\frac{1}{\sqrt{1-x^2}}$, $(\tan^{-1}x)'=\frac{1}{1+x^2}$, $(\cot^{-1}x)'=-\frac1{1+x^2}$, $(\sec^{-1}x)'=\frac{1}{|x|\sqrt{x^2-1}}$.
**Quotient**: $\left(\frac uv\right)'=\frac{u'v-uv'}{v^2}$.
**Parametric**: $\frac{dy}{dx}=\frac{dy/dt}{dx/dt}$; $\frac{d^2y}{dx^2}=\frac{d}{dt}\!\left(\frac{dy}{dx}\right)\Big/\frac{dx}{dt}$ (NOT $\frac{y''_t}{x''_t}$). Check $x=t,y=t^2$: $dy/dx=2t$, $d^2y/dx^2=2$.
**Implicit $F(x,y)=0$**: $\frac{dy}{dx}=-\frac{F_x}{F_y}$. Check circle $x^2+y^2=r^2$: $-x/y$.
**Logarithmic**: $y=u^v\Rightarrow\frac{y'}{y}=v'\ln u+\frac{vu'}{u}$. Check $x^x$: $y'=x^x(1+\ln x)$, at $x=1$ gives 1.
**Leibniz rule**: $\frac{d}{dx}\int_{a(x)}^{b(x)}f(t)\,dt=f(b)b'-f(a)a'$. Check $\int_0^{x^2}t\,dt=x^4/2$, derivative $2x^3=x^2\cdot2x$. Yes.
**Inverse function**: $(f^{-1})'(f(a))=\frac1{f'(a)}$.

### Applications
**Rate of change**: $\frac{dy}{dt}=\frac{dy}{dx}\frac{dx}{dt}$ (e.g. sphere $\frac{dV}{dt}=4\pi r^2\frac{dr}{dt}$).
**Tangent / normal at $(x_1,y_1)$**: slope $m=f'(x_1)$; tangent $y-y_1=m(x-x_1)$; normal $y-y_1=-\frac1m(x-x_1)$.
**Monotonic**: $f'\ge0$ on $I$ (zero only at isolated points) $\Rightarrow$ increasing.
**First derivative test**: $f'$ changes $+\to-$ at $c$: local max; $-\to+$: local min.
**Second derivative test**: $f'(c)=0,\ f''(c)<0$: max; $f''(c)>0$: min; $f''(c)=0$: test fails (use sign of $f'$ or higher derivative).
**Absolute extrema on $[a,b]$**: compare $f$ at critical points (where $f'=0$ or undefined) and at $a,b$.

## Standard results and shortcuts
- $\lim_{x\to0}\frac{x-\sin x}{x^3}=\frac16$; $\frac{\tan x-x}{x^3}\to\frac13$; $\frac{\tan x-\sin x}{x^3}\to\frac12$ (from series; check $\frac13+\frac16=\frac12$).
- $\lim_{x\to\infty}\left(\frac{x+a}{x+b}\right)^{x}=e^{a-b}$.
- $|x-a|$ is continuous everywhere, not differentiable at $a$; $|x-a|^k$, $k>1$, is differentiable at $a$.
- $(x-a)|x-a|$ is differentiable at $a$; $|f(x)|$ fails where $f$ has a simple root (sign change, $f'\ne0$).
- $\max\{f,g\}$ / $\min\{f,g\}$ is non-differentiable where the graphs cross at an angle ($f=g$, $f'\ne g'$).
- Differentiable $\Rightarrow$ continuous; not conversely.
- $x^n e^{-x}$ on $x>0$ has max at $x=n$; $x^{1/x}$ max at $x=e$; $(1/x)^x$ max at $x=1/e$.
- AM-GM for optimisation: fixed sum $\Rightarrow$ product max when parts are equal.
- Fixed perimeter: rectangle of max area is a square; fixed area: min perimeter is a square.
- Number of real roots of a polynomial is at most (number of real roots of $f'$) + 1 (Rolle).
- $\frac{d}{dx}\tan^{-1}\frac{a\cos x-b\sin x}{b\cos x+a\sin x}=-1$ when written as $\tan^{-1}\frac ab-x$ (reduce, then differentiate; mind the branch).

## Method templates
1. **$0/0$ limit with trig/exp**: expand each factor in series to the first non-cancelling order (usually $x^3$), or multiply/divide to make standard limits. For "find $a,b$ so the limit is finite": force the constant and $x$ coefficients of the numerator to vanish, then read the limit.
2. **$1^\infty$**: write $e^{\lim g(f-1)}$ immediately; for $\left(\frac{\text{poly}}{\text{poly}}\right)^{x}$ compute $\lim x\cdot(\text{ratio}-1)$.
3. **Continuity/differentiability of piecewise, $[\,]$, $|\,|$, max/min**: list candidate points (pieces' joints, where inside of $[\,]$ is an integer, where inside of $|\,|$ is zero, where $f=g$); at each, compare LHL/RHL/value and LHD/RHD. Count, do not guess from the graph alone.
4. **Leibniz + extrema**: for $f(x)=\int_0^{g(x)}h(t)dt$, $f'=h(g(x))g'(x)$; critical points come from zeros of BOTH factors; check sign change of $f'$ at each.
5. **Derivative of composed inverse-trig expression**: substitute $x=\sin\theta,\ \tan\theta,\dots$ and simplify to a linear function of $\theta$ on the given interval before differentiating.
6. **Absolute max/min on closed interval / range of $f$**: critical points + endpoints, evaluate, pick largest/smallest. Range of continuous $f$ on $[a,b]$ is $[\min,\max]$.
7. **Functional equation** ($f(x+y)=f(x)f(y)$, $f(x)=\int f + \dots$): differentiate (or put $y=h$) to get an ODE in $f$, use given value at a point.
8. **Polynomial from extrema data**: $f'(x)=k(x-a)(x-b)\cdots$; integrate, use limit/condition to fix constants.

## Common traps and misconceptions
- $\frac{\sin x}{x}\to1$ only in radians and only as $x\to0$; $\frac{\sin x}{x}\to0$ as $x\to\infty$.
- Replacing $\sin x$ by $x$ inside a difference ($\tan x-\sin x$) gives a wrong 0: expand to $x^3$.
- $[x]$ limits: $\lim_{x\to2^-}[x]=1$, $\lim_{x\to2^+}[x]=2$; $\{x\}$ jumps from near 1 to 0.
- $\sqrt{x^2}=|x|$: at $x\to-\infty$, $\sqrt{(3x+2)^2}\to-(3x+2)$ (PYQ jee_main-20250123s2-q07 style).
- $f'(c)=0$ is not sufficient for an extremum ($x^3$ at 0); extremum can occur where $f'$ does not exist ($|x|$ at 0).
- Continuity of $f$ at $a$ needs $f(a)$ defined; a removable discontinuity is still a discontinuity.
- Local max value can be less than a local min value; absolute extrema need endpoint checks.
- $f(x)=x^{2025}-x^{2000}$ type: minimum is at the interior critical point, not at an endpoint (both endpoints give 0).
- Second derivative of parametric curves: divide by $dx/dt$ once more.

## How JEE Main asks it
Mostly MCQ, some integer type. Typical: limit value or "find $a+b$ for finite limit"; count points of discontinuity/non-differentiability (integer answer); $dy/dx$ of an inverse-trig composite at a point; number of local maxima/minima of $\int_0^{x^2}(\dots)dt$; range of a function on an interval; sum of local minimum values of a piecewise function; polynomial with given extrema and limit condition.

## PYQ evidence
157 tagged (2019, 2024, 2025, 2026 papers): continuity-differentiability 44, applications-of-derivatives 42, limits 37, derivatives 34. No tagged stem mentions Rolle or Lagrange MVT. Some 2019 stems lost brackets in extraction (e.g. `f'3`).
- jee_main-20260406s1-q17: "The value of $\lim_{x \to 0} \left(\dfrac{x^2 \sin^2 x}{x^4 - \sin^2 x}\right)$ is:"
- jee_main-20260402s2-q25: "The number of points in the interval $[2, 4]$, at which the function $f(x) = \left[x^{2} - x - \frac{1}{2}\right]$, where $[\cdot]$ denotes the greatest integer function, is discontinuous, is ________." (answer 10)
- jee_main-20250122s2-q08: "Let $f(x) = \int_{0}^{x^2} \frac{t^2 - 8t + 15}{e^t} dt, x \in \mathbf{R}$. Then the numbers of local maximum and local minimum points of $f$, respectively, are:"
- jee_main-20260402s2-q18: "Let $f(x)$ be a polynomial of degree 5, and have extrema at $x = 1$ and $x = -1$. If $\lim_{x \to 0}\left(\frac{f(x)}{x^{3}}\right) = -5$, then $f(2) - f(-2)$ is equal to:"
- jee_main-20260404s1-q25: "The number of points, at which the function $f(x) = \max\left\{6x, 2 + 3x^2\right\} + \left|x - 1\right|\cos\left|x^2 - \frac{1}{4}\right|, x \in (-\pi, \pi)$, is not differentiable, is ______." (answer 3)

## Figures worth drawing
- Graph of $y=[x]$ and $y=\{x\}$ showing jumps (open/closed dots).
- $y=|x|$ (corner), $y=x|x|$ (smooth), $y=\max(f,g)$ with crossing points marked.
- Sign chart of $f'$ with $+/-$ intervals and local max/min labels.
- Table of series expansions to $x^3$ / $x^4$.

## Needs verification
- Whether Rolle's and Lagrange's mean value theorems are still in the NTA 2024+ syllabus: eSaral lists them; recall says removed. No tagged PYQ uses them.
- Whether "tangents and normals" is still listed under applications of derivatives (recalled: removed in the 2024 reduction; slope-of-tangent ideas still appear inside other questions).
