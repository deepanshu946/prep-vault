// JEE Main Mathematics Ch 07: Limits, Continuity & Differentiability (with Applications of Derivatives)
// Build and lint: node tools/notes/build_sheet.mjs math/limits-continuity-differentiability --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-limits-continuity-differentiability.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'The core engine of JEE Calculus: evaluating indeterminate forms via series and L’Hôpital, checking continuity and non-differentiability on piecewise, [x], |x|, and max/min functions, mastering chain/implicit/parametric/Leibniz differentiation, and classifying monotonicity and extrema.',
  refs: ['NCERT XI · Limits & Derivatives', 'NCERT XII · Continuity & Differentiability; Application of Derivatives'],
  scope: 'limits & indeterminate forms · series expansions · continuity & differentiability · differentiation & Leibniz rule · monotonicity, extrema & optimisation.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (3–5 Qs / shift)'],
  ['PYQ Split', 'C&D 28% · AOD 27% · Limits 24% · Deriv 22%'],
  ['Format', '76% MCQ · 24% Numerical'],
  ['Syllabus', 'NTA Unit 8 (Limits, C&D, AOD)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every calculus tool builds left to right: a finite limit defines continuity, smoothness gives derivatives, and the sign of f′ drives extrema.')}

${h3(1, 'Limits, Indeterminate Forms & Series')}
${C(r`<p>Always check the <b>form</b> first ($0/0$, $\infty/\infty$, $1^\infty$, $0\cdot\infty$, $\infty-\infty$). For differences like $\tan x-\sin x$, substitute Maclaurin series up to the first non-cancelling term (usually $x^3$).</p>`)}
${SPLIT(G.sandwichPlot, [
  F('Algebraic & Standard Trig (x → 0)', r`$\lim_{x\to a}\dfrac{x^n-a^n}{x-a}=na^{n-1}$<br>$\dfrac{\sin x}{x},\dfrac{\tan x}{x}\to 1,\quad \dfrac{1-\cos x}{x^2}\to\dfrac{1}{2}$`),
  F('Exp, Log & Binomial (x → 0)', r`$\dfrac{e^x-1}{x}\to 1,\quad \dfrac{a^x-1}{x}\to\ln a$<br>$\dfrac{\ln(1+x)}{x}\to 1,\quad \dfrac{(1+x)^n-1}{x}\to n$`),
  F('1<sup>∞</sup> Form & e-Limits', r`$f\to 1,\ g\to\infty \implies \lim f^g=e^{\lim g(f-1)}$<br>$\lim_{x\to\infty}\left(\dfrac{x+a}{x+b}\right)^x=e^{a-b}$`),
].join(''), 74)}
${bento(
  span(7, F('Order-3 Trig Shortcuts (x → 0)', r`$\dfrac{x-\sin x}{x^3}\to\tfrac{1}{6},\ \ \dfrac{\tan x-x}{x^3}\to\tfrac{1}{3},\ \ \dfrac{\tan x-\sin x}{x^3}\to\tfrac{1}{2}$`)),
  span(5, F('L’Hôpital & Limits at ∞', r`$0/0,\ \infty/\infty:\ \lim\frac{f}{g}=\lim\frac{f'}{g'}$`, r`rational: $a_0/b_0$ ($m=n$), $0$ ($m\lt n$)`)),
)}
${box('key', 'Key Idea — Sandwich & Radians Rule', r`<p>If $g\le f\le h$ near $a$ and $\lim g=\lim h=L$, then $\lim f=L$ (e.g. $x\sin(1/x)\to 0$). Always work in <b>radians</b>; as $x\to-\infty$, replace $\sqrt{x^2}$ with $-x$.</p>`)}
${T('Essential Maclaurin Series (Expand Around x = 0)',
  ['Function', 'Expansion (to JEE order)', 'Function', 'Expansion (to JEE order)'],
  [
    [r`$\sin x$`, r`$x-\dfrac{x^3}{6}+\dfrac{x^5}{120}$`, r`$e^x$`, r`$1+x+\dfrac{x^2}{2}+\dfrac{x^3}{6}$`],
    [r`$\cos x$`, r`$1-\dfrac{x^2}{2}+\dfrac{x^4}{24}$`, r`$\ln(1+x)$`, r`$x-\dfrac{x^2}{2}+\dfrac{x^3}{3}$`],
    [r`$\tan x$`, r`$x+\dfrac{x^3}{3}+\dfrac{2x^5}{15}$`, r`$\sin^{-1}x$`, r`$x+\dfrac{x^3}{6}+\dfrac{3x^5}{40}$`],
    [r`$(1+x)^n$`, r`$1+nx+\dfrac{n(n-1)}{2}x^2$`, r`$\tan^{-1}x$`, r`$x-\dfrac{x^3}{3}+\dfrac{x^5}{5}$`],
  ],
)}
${NCERT(r`<p><b>Quick Check:</b> $x=0.01\implies (1-\cos 0.01)/10^{-4}\approx 0.49999\to\frac{1}{2}$. For rational limits at $\infty$, divide numerator &amp; denominator by the highest power of $x$.</p>`)}

${h3(2, 'Continuity & Differentiability')}
${C(r`<p>A function is <b>continuous</b> at $a$ iff $\text{LHL}=\text{RHL}=f(a)$. It is <b>differentiable</b> at $a$ iff $\text{LHD}=\text{RHD}$ (finite). Differentiability implies continuity; never the reverse.</p>`)}
${GALLERY('Types of Discontinuity & Corner Non-Differentiability', G.removablePlot, G.jumpPlot, G.cornerPlot)}
${bento(
  span(6, F('Continuity Condition at a', r`$\lim_{x\to a^-}f(x)=\lim_{x\to a^+}f(x)=f(a)$`, r`a removable hole is still discontinuous`)),
  span(6, F('Differentiability Condition at a', r`$Lf'(a)=\lim_{h\to 0^+}\dfrac{f(a-h)-f(a)}{-h}=Rf'(a)$`, r`both one-sided derivatives must be equal and finite`)),
)}
${MATRIX('Candidate Points to Test (Count — Do Not Guess!)',
  ['Expression', 'Continuity Breaks', 'Differentiability Breaks'],
  [
    [r`Piecewise function`, r`At branch joints ($x=a$)`, r`At joints: check $f$ continuous first, then LHD $=$ RHD`],
    [r`$[g(x)]$ (greatest integer)`, r`Where $g(x)\in\mathbb{Z}$ and $g$ crosses it`, r`Discontinuous $\implies$ automatically non-differentiable`],
    [r`$|x-a|^k$`, r`Continuous everywhere ($k\gt 0$)`, r`Fails at $a$ for $0\lt k\le 1$; smooth for $k\gt 1$`],
    [r`$|f(x)|$ (smooth $f$)`, r`Continuous wherever $f$ is`, r`Simple roots: $f(a)=0$ and $f'(a)\neq 0$`],
    [r`$\max\{f,g\},\ \min\{f,g\}$`, r`Continuous if $f,g$ are`, r`Crossings where $f(a)=g(a)$ and $f'(a)\neq g'(a)$`],
  ],
)}
${grid(2,
  DEF('Key Smoothness Rule', r`For $(x-a)|x-a|$: both LHD and RHD equal $0$ at $x=a$, so it is differentiable at $a$ (and $f'(x)=2|x-a|$). In general, $g(x)|x-a|$ is differentiable at $a$ iff $g(a)=0$ (when $g$ is continuous).`),
  box('trap', 'Trap — One-Sided Limits of [x] & {x}', r`<p>At any integer $n$: $\lim_{x\to n^-}[x]=n-1$ while $\lim_{x\to n^+}[x]=n$. Similarly, $\{x\}$ approaches $1$ from the left and $0$ from the right.</p>`),
)}

${h3(3, 'Differentiation Rules & Leibniz Rule')}
${C(r`<p>For complicated inverse-trig composites, substitute $x=\sin\theta$ or $\tan\theta$ and simplify to a linear expression on the given interval <b>before</b> differentiating.</p>`)}
${bento(
  span(6, F('Product & Quotient Rules', r`$(uv)'=u'v+uv'\quad|\quad \left(\dfrac{u}{v}\right)'=\dfrac{u'v-uv'}{v^2}$`)),
  span(6, F('Implicit & Inverse Function', r`$F=0\Rightarrow y'=-F_x/F_y$<br>$(f^{-1})'(f(a))=1/f'(a)$`)),
  span(6, F('Logarithmic Differentiation', r`$y=u^v \implies \dfrac{y'}{y}=v'\ln u+\dfrac{vu'}{u}$`, r`classic: $(x^x)'=x^x(1+\ln x)$`)),
  span(6, F('Parametric First & Second Derivative', r`$\dfrac{dy}{dx}=\dfrac{dy/dt}{dx/dt},\qquad \dfrac{d^2y}{dx^2}=\dfrac{d/dt(dy/dx)}{dx/dt}$`)),
  span(12, F('Leibniz Rule (Newton–Leibniz Integral Derivative)', r`$\dfrac{d}{dx}\int_{a(x)}^{b(x)}f(t)\,dt = f\!\big(b(x)\big)b'(x)-f\!\big(a(x)\big)a'(x)$`, r`if $f$ is continuous, critical points of $\int_0^{g(x)}h(t)\,dt$ come from zeros of BOTH $h(g(x))$ and $g'(x)$`)),
)}
${T('Standard & Inverse Trigonometric Derivatives',
  ['Function', 'Derivative', 'Function', 'Derivative'],
  [
    [r`$\tan x,\ \cot x$`, r`$\sec^2x,\ -\csc^2x$`, r`$\sin^{-1}x$`, r`$\dfrac{1}{\sqrt{1-x^2}}$`],
    [r`$\sec x,\ \csc x$`, r`$\sec x\tan x,\ -\csc x\cot x$`, r`$\cos^{-1}x$`, r`$-\dfrac{1}{\sqrt{1-x^2}}$`],
    [r`$a^x,\ \log_a x$`, r`$a^x\ln a,\ \dfrac{1}{x\ln a}$`, r`$\tan^{-1}x,\ \cot^{-1}x$`, r`$\dfrac{1}{1+x^2},\ -\dfrac{1}{1+x^2}$`],
    [r`$\ln|x|,\ x^n$`, r`$\dfrac{1}{x},\ nx^{n-1}$`, r`$\sec^{-1}x$`, r`$\dfrac{1}{|x|\sqrt{x^2-1}}$`],
  ],
)}
${grid(2,
  box('key', 'Key Idea — Inverse-Trig Shortcut', r`<p>$\dfrac{d}{dx}\tan^{-1}\!\dfrac{a\cos x-b\sin x}{b\cos x+a\sin x}=\dfrac{d}{dx}\!\left(\tan^{-1}\dfrac{a}{b}-x\right)=-1$ (divide top & bottom by $b\cos x$; mind the branch shift $\pm\pi$).</p>`),
  box('trap', 'Trap — Parametric Second Derivative', r`<p><b>Never</b> write $\dfrac{d^2y}{dx^2}=\dfrac{y''(t)}{x''(t)}$. Always differentiate $\dfrac{dy}{dx}$ with respect to $t$ and divide by $\dfrac{dx}{dt}$ once more.</p>`),
)}

<!--pb-->
${h3(4, 'Applications of Derivatives, Extrema & MVT')}
${C(r`<p>For continuous $f$ on $[a,b]$, the <b>range</b> is $[\min,\max]$ over all interior critical points (where $f'=0$ or undefined) <b>plus endpoints</b> $a,b$. Note: Rolle/LMVT & tangents/normals have reduced NTA syllabus weight.</p>`)}
${GALLERY('Mean Value Theorem & Extrema Geometry', G.lmvtPlot, G.extremaPlot)}
${bento(
  span(6, F('Rate of Change & Tangent/Normal Slope', r`$\dfrac{dy}{dt}=\dfrac{dy}{dx}\dfrac{dx}{dt}\quad|\quad m_T=f'(x_1),\ \ m_N=-\dfrac{1}{m_T}$`)),
  span(6, F('Monotonicity & Rolle’s Root Bound', r`$f'\ge 0$ (zero at isolated pts) $\Rightarrow\ \uparrow$`, r`real roots of $P(x)\le$ (real roots of $P'(x)$) $+1$`)),
  span(6, F('First Derivative Test at c', r`$+ \to -$: local max$\quad|\quad - \to +$: local min`, r`same sign on both sides $\implies$ inflection / neither`)),
  span(6, F('Second Derivative Test (f′(c) = 0)', r`$f''(c)\lt 0$: max $\,|\,$ $f''(c)\gt 0$: min<br>$f''(c)=0$: inconclusive`)),
  span(12, F('High-Frequency Optimisation Extrema (x > 0)', r`$x^n e^{-x}$ max at $x=n\quad|\quad x^{1/x}$ max at $x=e\quad|\quad (1/x)^x$ max at $x=1/e$`)),
)}
${grid(2,
  STEPS('5-Step Method for Local / Global Extrema', [
    r`Differentiate $f'(x)$ (use Leibniz rule if $f$ is an integral).`,
    r`Find all critical points: $f'(x)=0$ or undefined.`,
    r`Plot signs of $f'$ (wavy curve) across the domain.`,
    r`Count $+\to -$ (max) and $-\to +$ (min) transitions.`,
    r`For global extrema on $[a,b]$, also compare $f(a)$ and $f(b)$.`,
  ]),
  box('trap', 'Trap — Critical Points ≠ Extrema', r`<p>$f'(c)=0$ does <b>not</b> guarantee an extremum ($x^3$ at $0$ is an inflection). Also, an extremum can occur where $f'$ fails to exist ($|x|$ at $0$), and a local max can be smaller than a local min.</p>`),
)}

${h3(5, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Series Limit & Unknowns (JEE Main Style)', r`<p>Find $a,b$ such that $\lim_{x\to 0}\dfrac{x(1+a\cos x)-b\sin x}{x^3}=1$.</p><p><b>Thought process:</b> Expand $\cos x=1-\frac{x^2}{2}$ and $\sin x=x-\frac{x^3}{6}$. Numerator: $(1+a-b)x+\left(\frac{b}{6}-\frac{a}{2}\right)x^3+O(x^5)$. For a finite limit, $1+a-b=0\implies b=a+1$. Equating $x^3$-coeff to $1$: $\frac{a+1}{6}-\frac{a}{2}=1\implies -\frac{a}{3}=\frac{5}{6}$.</p>`, r`Answer: $a=-\mathbf{\frac{5}{2}},\quad b=-\mathbf{\frac{3}{2}}$`),
  ex('Example 2 · 1<sup>∞</sup> Limit + Series (JEE Main Style)', r`<p>Evaluate $L=\lim_{x\to 0}\left(\dfrac{1+\tan x}{1+\sin x}\right)^{1/x^3}$.</p><p><b>Thought process:</b> Form is $1^\infty$, so $L=e^{\lim \frac{1}{x^3}\left(\frac{1+\tan x}{1+\sin x}-1\right)}=e^{\lim \frac{\tan x-\sin x}{x^3(1+\sin x)}}$. Since $1+\sin x\to 1$ and $\frac{\tan x-\sin x}{x^3}\to\frac{1}{2}$, the exponent is $\frac{1}{2}$.</p>`, r`Answer: $\mathbf{e^{1/2}}=\sqrt{e}$`),
)}
${grid(2,
  ex('Example 3 · Discontinuity of [g(x)] (JEE Main 2026)', r`<p>Count points in $[2,4]$ where $f(x)=\left[x^2-x-\tfrac{1}{2}\right]$ is discontinuous.</p><p><b>Thought process:</b> Let $g(x)=x^2-x-\frac{1}{2}$. Its derivative $2x-1\gt 0$ on $[2,4]$, so $g$ strictly increases from $g(2)=1.5$ to $g(4)=11.5$. Jumps occur whenever $g(x)$ crosses an integer in $(1.5,11.5)$: $2,3,\dots,11$.</p>`, r`Answer: $\mathbf{10}$ points`),
  ex('Example 4 · Non-Differentiability (JEE Main 2026)', r`<p>Count points in $(-\pi,\pi)$ where $f(x)=\max\{6x,2+3x^2\}+|x-1|\cos|x^2-\tfrac{1}{4}|$ is not differentiable.</p><p><b>Thought process:</b> $\max\{6x,2+3x^2\}$ fails where $3x^2-6x+2=0\implies x=1\pm\frac{1}{\sqrt{3}}$ (distinct slopes, both in $(-\pi,\pi)$: <b>2 pts</b>). Since $\cos$ is even, $\cos|x^2-\frac{1}{4}|=\cos(x^2-\frac{1}{4})$ is smooth; $|x-1|$ fails at $x=1$ since $\cos\frac{3}{4}\neq 0$ (<b>1 pt</b>).</p>`, r`Answer: $2+1=\mathbf{3}$ points`),
)}
${grid(2,
  ex('Example 5 · Leibniz Rule & Extrema (JEE Main 2025)', r`<p>Let $f(x)=\int_0^{x^2}\dfrac{t^2-8t+15}{e^t}\,dt$, $x\in\mathbb{R}$. Find the number of local max and local min points of $f$.</p><p><b>Thought process:</b> By Leibniz rule, $f'(x)=\frac{2x(x^2-3)(x^2-5)}{e^{x^2}}$. Five simple roots: $-\sqrt{5},-\sqrt{3},0,\sqrt{3},\sqrt{5}$. Since $e^{x^2}\gt 0$, signs of $f'$ alternate $-,+,-,+,-,+$ from left to right. Thus $+\to -$ at $-\sqrt{3},\sqrt{3}$ and $-\to +$ at $-\sqrt{5},0,\sqrt{5}$.</p>`, r`Answer: $\mathbf{2}$ local max, $\mathbf{3}$ local min`),
  ex('Example 6 · Polynomial from Extrema (JEE Main 2026)', r`<p>Degree-5 polynomial $f(x)$ has extrema at $x=\pm 1$ and $\lim_{x\to 0}\frac{f(x)}{x^3}=-5$. Find $f(2)-f(-2)$.</p><p><b>Thought process:</b> The limit forces $f(x)=ax^5+bx^4-5x^3$. Then $f'(x)=x^2(5ax^2+4bx-15)$. Setting $f'(1)=f'(-1)=0$ gives $5a\pm 4b-15=0\implies b=0,\ a=3$. So $f(x)=3x^5-5x^3$ is odd, and $f(2)=96-40=56$.</p>`, r`Answer: $2f(2)=\mathbf{112}$`),
)}

${h3(6, 'Last-Minute Checklist')}
${DIMCHK('Quick Sanity Checks', [
  r`$1^\infty$ limit: compute $\lim g(f-1)$, then take $e^{\text{result}}$.`,
  r`$[g(x)]$ jumps: count integers crossed in the range of $g$.`,
  r`Parametric $d^2y/dx^2$: divide by $dx/dt$ a second time.`,
])}
${PTS('Before You Enter the Exam Hall', [
  r`Order-3 limits: $(x-\sin x)/x^3\to\frac{1}{6}$, $(\tan x-x)/x^3\to\frac{1}{3}$, $(\tan x-\sin x)/x^3\to\frac{1}{2}$.`,
  r`C&amp;D candidates: joints, $g(x)\in\mathbb{Z}$ for $[g]$, simple roots for $|f|$, crossings for $\max/\min$.`,
  r`Leibniz rule: $f'(x)=h(g(x))g'(x)$; check zeros of both factors. Global extrema: include endpoints.`,
])}
{{CTA}}`