// JEE Main Mathematics Ch 09: Differential Equations
// Build and lint: node tools/notes/build_sheet.mjs math/differential-equations --dpi 70
import { C, F, bento, box, grid, h3, span } from '../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, STEPS } from '../blocks.mjs'
import * as G from './figs/math-differential-equations.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Order, degree, and forming DEs from curve families; then solving first-order ODEs via variable separation, homogeneous substitution, linear integrating factors, Bernoulli reduction, exact differentials, and curve/growth applications.',
  refs: ['NCERT XII · Differential Equations'],
  scope: 'order, degree & formation · separable & reducible · homogeneous · linear (in y and x) · Bernoulli · exact-differential groups · slope, growth & cooling.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Low–Med (1–2 Qs / shift)'],
  ['PYQ Split', 'Solving 96% · Order/Degree/Form 4%'],
  ['Sample', '75 tagged PYQs (high confidence)'],
  ['Syllabus', 'NTA Unit 10 (Differential Eqs)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Count arbitrary constants to form an ODE; pick the right integrating method to invert it.')}

${h3(1, 'Order, Degree & Formation')}
${C(r`<p>An <b>ordinary differential equation (ODE)</b> links an unknown function $y(x)$ to its derivatives. Always clear radicals and check polynomial structure before reading degree.</p>`)}
${bento(
  span(6, DEF('Order & Degree', r`<b>Order</b> = highest derivative present. <b>Degree</b> = power of the highest derivative once the DE is polynomial in all derivatives (undefined inside $\sin, e^{(\cdot)}, \ln$, etc.).`)),
  span(6, DEF('Formation of a DE', r`A family with $n$ <b>independent</b> arbitrary constants yields an ODE of order $n$: differentiate $n$ times and eliminate all constants.`)),
  span(6, F('Classic Order-1 & Order-2 Checks', r`$(y'')^2+\sin(y')=0\Rightarrow\text{ord }2,\ \text{deg undef.}$`, r`$y''=\sqrt{1+(y')^2}\Rightarrow(y'')^2=1+(y')^2\ (\text{ord }2,\text{deg }2)$`)),
  span(6, F('Standard Curve-Family Orders', r`$\text{Lines: }y''=0\ (\text{ord }2)\ \mid\ \text{All circles: ord }3$`, r`fixed radius $r$ or parabolas $y^2=4a(x-h)$: ord $2$`)),
)}
${grid(2,
  NCERT(r`<p>Circles through $(0,0)$ with centre on $y=x$: $x^2+y^2-2a(x+y)=0$ has $n=1$ constant, so it produces an order-1 ODE.</p>`),
  box('trap', 'Trap — Radicals & Transcendentals', r`<p>Do not read degree from $y'=\sqrt{y''}$ as $\tfrac{1}{2}$: square to $(y')^2=y''$ (order $2$, degree $1$). Never try to “rationalise” across $\sin(y')$ or $e^{y'}$.</p>`),
)}

${h3(2, 'First-Order Solver Decision Tree & Methods')}
${MAP('First-Order ODE Solver Decision Flowchart', G.decisionTree, 'Check types in order: separable → linear in y → linear in x → homogeneous → Bernoulli/f(y) → exact groups.')}

<!--pb-->
${bento(
  span(5, F('Variables Separable', r`$y'=f(x)g(y)\Rightarrow \int\tfrac{dy}{g}=\int f\,dx+C$`, r`note constant roots $g(y)=0$`)),
  span(7, F('Reducible to Separable', r`$y'=f(ax+by+c)\xrightarrow{t=ax+by+c} \tfrac{dt}{dx}=a+bf(t)$`, r`separates directly in $t$ and $x$`)),
  span(6, F('Homogeneous (Degree 0)', r`$y'=F\!\left(\tfrac{y}{x}\right)\xrightarrow{y=vx} \int\tfrac{dv}{F(v)-v}=\ln|x|+C$`, r`note roots where $F(v)=v$`)),
  span(6, F('Bernoulli Reduction (n ≠ 0, 1)', r`$y'+Py=Qy^n\xrightarrow{z=y^{1-n}} z'+(1-n)Pz=(1-n)Q$`, r`check coeff $(1-n)P$, not $P$`)),
  span(6, F('Linear in y (Standard Form)', r`$y'+P(x)y=Q(x),\ \text{IF}=e^{\int P\,dx}$`, r`$y\cdot\text{IF}=\int Q\cdot\text{IF}\,dx+C$`)),
  span(6, F('Linear in x (Swap Roles)', r`$x'+P(y)x=Q(y),\ \text{IF}=e^{\int P\,dy}$`, r`$x\cdot\text{IF}=\int Q\cdot\text{IF}\,dy+C$`)),
  span(12, F('Hidden Linear & Fractional-Linear Reductions', r`$f'(y)y'+Pf(y)=Q\ \text{is linear in }t=f(y) \quad|\quad \dfrac{dy}{dx}=\dfrac{ax+by+c}{a'x+b'y+c'}$`, r`if $a/a'\neq b/b'$: shift origin to intersection (homogeneous); if $a/a'=b/b'$: put $t=ax+by$`)),
)}
${h3(3, 'Integrating Factors & Exact-Differential Groups')}
${GALLERY('Curve Families, Orthogonal Trajectories & Slope Fields', G.familyOrthoPlot, G.slopeFieldPlot)}
${MATRIX('Exact-Differential Groups to Spot Immediately',
  ['Differential Form', 'Exact Derivative', 'Quick Verification / Use'],
  [
    [r`$x\,dy+y\,dx$`, r`$d(xy)$`, r`Product rule; $\div\,xy\to d(\ln(xy))$`],
    [r`$(x\,dy-y\,dx)/x^2$`, r`$d(y/x)$`, r`Mirror: $(y\,dx-x\,dy)/y^2=d(x/y)$`],
    [r`$(x\,dy-y\,dx)/(x^2+y^2)$`, r`$d(\tan^{-1}(y/x))$`, r`Divide top & bottom by $x^2$`],
    [r`$(x\,dx+y\,dy)/(x^2+y^2)$`, r`$d(\tfrac{1}{2}\ln(x^2+y^2))$`, r`Pair with $\tan^{-1}(y/x)$`],
  ],
)}
${box('key', 'Quick Integrating Factors (Drop |·| Using Domain)', r`<p>$P=\dfrac{k}{x}$ ($x\gt 0$) $\Rightarrow \text{IF}=x^k$ · $\tan x\Rightarrow\sec x$ · $\cot x\Rightarrow\sin x$ · $-\dfrac{2x}{x^2-4}$ ($x\gt 2$) $\Rightarrow \dfrac{1}{x^2-4}$.</p>`)}

<!--pb-->
${h3(4, 'Applications & Method Templates')}
${bento(
  span(4, F('Tangent Slope', r`$y'=g(x,y)$`, r`apply point $(x_0,y_0)$`)),
  span(4, F('Growth / Decay', r`$N=N_0e^{kt}$`, r`$t_{1/2}=\ln 2/|k|$`)),
  span(4, F('Newton Cooling', r`$T-T_s=(T_0-T_s)e^{-kt}$`, r`$T'=-k(T-T_s)$`)),
)}
${grid(2,
  STEPS('Exam Execution Playbook', [
    r`Write standard form ($y'+Py=Q$ or $x'+Py=Q$) first.`,
    r`Check: sep → lin($y$/$x$) → homog → Bernoulli → exact.`,
    r`Keep $+C$ exact, plug IC right away, then evaluate target.`,
  ]),
  box('trap', 'Common Sign & Domain Traps', r`<p><b>Sign of $P$:</b> $(x^2-4)y'-2xy=\dots\Rightarrow P=-\frac{2x}{x^2-4}$. <b>Bernoulli:</b> coeff is $(1-n)P$, not $P$. <b>Modulus:</b> drop $|x|$ via domain. <b>$+C$:</b> plug IC after adding $+C$.</p>`),
)}

${h3(5, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Ex 1 · Bernoulli in x(y) (JEE Main 2026)', r`<p>$2y^2x'-2xy+x^2=0$ ($y\gt 1$), $x(e)=e$; find $x(e^2)$. Put $z=1/x$: $z'+z/y=1/(2y^2)$, IF $=y$. So $y/x=\tfrac{1}{2}\ln y+C$. $x(e)=e\Rightarrow C=\tfrac{1}{2}$. At $y=e^2$: $e^2/x=\tfrac{3}{2}$.</p>`, r`Answer: $x(e^2)=\mathbf{2e^2/3}$`),
  ex('Ex 2 · Linear ODE + Extrema (JEE Main 2026)', r`<p>$(x^2-4)y'-2xy+2x(x^2-4)^2=0$ ($x\gt 2$) through $(3,15)$. IF $=\frac{1}{x^2-4}\Rightarrow \frac{y}{x^2-4}=-x^2+C$. IC gives $C=12$, so $f=(x^2-4)(12-x^2)=-(x^2-8)^2+16$.</p>`, r`Answer: Local max $= \mathbf{16}$ (at $x=2\sqrt{2}$)`),
)}
${grid(2,
  ex('Ex 3 · Formation of DE (JEE Main 2024)', r`<p>Circles through $(0,0)$ with centre $(a,a)$ on $y=x$: $x^2+y^2-2a(x+y)=0$. Differentiate: $a=\frac{x+yy'}{1+y'}$. Substitute & clear $(1+y')$: $(x^2+y^2)(1+y')=2(x+y)(x+yy')$.</p>`, r`Answer: $\mathbf{(x^2-y^2-2xy)y'=x^2-y^2+2xy}$`),
  ex('Ex 4 · Tangent Slope (JEE Main 2019)', r`<p>Slope is $2y/x^2$ through centre $(1,1)$ of $x^2+y^2-2x-2y=0$. Separate: $dy/y=2dx/x^2\Rightarrow\ln|y|=-2/x+C$. Plug $(1,1)$: $C=2\Rightarrow\ln|y|=2-2/x$.</p>`, r`Answer: $\mathbf{y=e^{2-2/x}}$`),
)}

${DIMCHK('Quick Sanity Checks', [
  r`Differentiate $y(x)$ and plug back into the ODE — both sides must match.`,
  r`Verify $(x_0,y_0)$ satisfies your solution and re-read what the question asks.`,
])}

${h3(6, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Order = highest derivative; degree needs polynomial in derivatives (undef inside $\sin, e^{(\cdot)}, \ln$).`,
  r`Family of $n$ independent constants $\implies$ order-$n$ ODE (lines: $2$; all circles: $3$; origin + centre on $y=x$: $1$).`,
  r`Linear $y'+P(x)y=Q(x)$: $\text{IF}=e^{\int P\,dx}$; Bernoulli $z=y^{1-n}$ gives $z'+(1-n)Pz=(1-n)Q$.`,
  r`Exact groups: $d(xy)$, $d(y/x)$, $d(\tan^{-1}(y/x))$, $d(\tfrac{1}{2}\ln(x^2+y^2))$.`,
  r`Separable 2026 pattern: $y'=(1+x+x^2)(1-y+y^2)$, $y(0)=\tfrac{1}{2}\implies 2y(1)-1=\sqrt{3}\tan\!\left(\tfrac{11\sqrt{3}}{12}\right)$.`,
])}
{{CTA}}`