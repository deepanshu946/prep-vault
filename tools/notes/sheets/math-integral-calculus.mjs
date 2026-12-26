// JEE Main Mathematics Ch 08: Integral Calculus
// Build and lint: node tools/notes/build_sheet.mjs math/integral-calculus --dpi 70
import { C, F, bento, box, grid, h3, span } from '../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-integral-calculus.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A high-yield calculus pillar linking antiderivatives to definite integrals and bounded areas. Master standard algebraic/trig forms, King’s and symmetry properties, modulus and GIF splitting, limit-of-a-sum, and choosing dx vs dy strips.',
  refs: ['NCERT XII · Integrals', 'NCERT XII · Application of Integrals'],
  scope: 'indefinite forms · substitution, by parts & partial fractions · FTC & definite properties · [x], |x|, Leibniz & Beta reductions · area between curves.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (3–4 Qs / shift)'],
  ['PYQ Split', 'Definite 48% · Area 35% · Indefinite 17%'],
  ['Format', 'Mostly MCQ + Integer Area/Definite'],
  ['Syllabus', 'NTA Unit 9 (Integral Calculus)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Antiderivatives power FTC; symmetry collapses definite integrals; absolute differences turn signed integrals into area.')}

${h3(1, 'Indefinite Integration — Standard Forms & Core Rules')}
${C(r`<p>Every indefinite integral carries an arbitrary constant $+C$ (omitted below). Always verify an unfamiliar antiderivative by <b>differentiating</b> it back.</p>`)}
${DEF('Antiderivative & Substitution Principle', r`If $F'(x)=f(x)$, then $\int f(x)\,dx=F(x)+C$. Substituting $t=g(x)$ replaces $g'(x)\,dx$ by $dt$ directly.`)}
${bento(
  span(6, F('Power, Log & Exponential', r`$\int x^n dx=\dfrac{x^{n+1}}{n+1}\ (n\ne -1)$<br>$\int\dfrac{dx}{x}=\ln|x|,\quad \int a^x dx=\dfrac{a^x}{\ln a}$`, r`never drop $|x|$ on negative intervals`)),
  span(6, F('Chain-Rule Recognition', r`$\int\dfrac{f'(x)}{f(x)}\,dx=\ln|f(x)|$<br>$\int [f(x)]^n f'(x)\,dx=\dfrac{[f(x)]^{n+1}}{n+1}$`, r`spot the inner derivative first`)),
  span(6, F('Trigonometric Basic Integrals', r`$\int\tan x=\ln|\sec x|,\quad \int\cot x=\ln|\sin x|$<br>$\int\sec x=\ln|\sec x+\tan x|,\quad \int\csc x=\ln|\tan\tfrac{x}{2}|$`, r`also $\csc x$: $\ln|\csc x-\cot x|$`)),
  span(6, F('Cancellation Pair & Damped Trig', r`$\int e^x(f(x)+f'(x))\,dx=e^x f(x)$<br>$\int e^{ax}\sin bx\,dx=\dfrac{e^{ax}}{a^2+b^2}(a\sin bx-b\cos bx)$`, r`for $\cos bx$: $(a\cos bx+b\sin bx)$`)),
)}
${bento(
  span(12, F('Standard Algebraic Quadratic Forms', r`$\int\dfrac{dx}{x^2+a^2}=\dfrac{1}{a}\tan^{-1}\!\dfrac{x}{a}\quad|\quad \int\dfrac{dx}{x^2-a^2}=\dfrac{1}{2a}\ln\left|\dfrac{x-a}{x+a}\right|\quad|\quad \int\dfrac{dx}{a^2-x^2}=\dfrac{1}{2a}\ln\left|\dfrac{a+x}{a-x}\right|$`)),
  span(12, F('Standard Radical Forms', r`$\int\dfrac{dx}{\sqrt{a^2-x^2}}=\sin^{-1}\!\dfrac{x}{a}\quad|\quad \int\dfrac{dx}{\sqrt{x^2\pm a^2}}=\ln\!\left|x+\sqrt{x^2\pm a^2}\right|$<br>$\int\sqrt{a^2-x^2}\,dx=\dfrac{x}{2}\sqrt{a^2-x^2}+\dfrac{a^2}{2}\sin^{-1}\!\dfrac{x}{a}\quad|\quad \int\sqrt{x^2\pm a^2}\,dx=\dfrac{x}{2}\sqrt{x^2\pm a^2}\pm\dfrac{a^2}{2}\ln\!\left|x+\sqrt{x^2\pm a^2}\right|$`)),
)}
${grid(2,
  NCERT(r`<p><b>Quick check:</b> $\int_0^a\sqrt{a^2-x^2}\,dx = \frac{a^2}{2}\cdot\frac{\pi}{2}=\frac{\pi a^2}{4}$ (quarter circle of radius $a$).</p>`),
  box('key', 'ILATE Rule for Integration by Parts', r`<p>$\int u\,v\,dx = u\int v - \int(u'\int v)\,dx$. Choose $u$ in order: <b>I</b>nverse trig, <b>L</b>og, <b>A</b>lgebraic, <b>T</b>rig, <b>E</b>xponential.</p>`),
)}

${h3(2, 'Techniques — Partial Fractions, Trig Tricks & Answer-Form Matching')}
${MATRIX('Pattern → Best Substitution / Technique',
  ['Integrand Form', 'Action / Substitution', 'Why It Works'],
  [
    [r`$\dfrac{px+q}{ax^2+bx+c}$ or $\dfrac{px+q}{\sqrt{ax^2+bx+c}}$`, r`Write $px+q=\lambda(2ax+b)+\mu$`, r`Splits into $\frac{f'}{f}$ (or $\frac{f'}{\sqrt{f}}$) + complete-the-square`],
    [r`Rational $\dfrac{P(x)}{Q(x)}$, $\deg P\ge\deg Q$`, r`Polynomial division, then partial fractions`, r`Handles $\frac{A}{x-a}$, $\frac{B}{(x-a)^2}$, $\frac{Cx+D}{x^2+px+q}$`],
    [r`$\dfrac{dx}{a\sin x+b\cos x}$`, r`Write as $\dfrac{1}{r}\int\csc(x+\alpha)\,dx$`, r`$r=\sqrt{a^2+b^2}$, $\tan\alpha=b/a$`],
    [r`$\dfrac{dx}{a+b\cos x}$ (or $+c\sin x$)`, r`Substitute $t=\tan\tfrac{x}{2}$`, r`$\cos x=\frac{1-t^2}{1+t^2}$, $\sin x=\frac{2t}{1+t^2}$, $dx=\frac{2\,dt}{1+t^2}$`],
    [r`$\dfrac{x^2\pm 1}{x^4+kx^2+1}$`, r`Divide by $x^2$; put $t=x\mp\tfrac{1}{x}$`, r`Turns numerator directly into $dt$`],
    [r`$\sin^m x\cos^n x$, $m+n$ neg. even int.`, r`Substitute $t=\tan x$ (or $\cot x$)`, r`Pulls out $\sec^2 x\,dx=dt$ and a polynomial in $t$`],
  ],
)}
${grid(2,
  STEPS('Matching a Given Answer Form (PYQ Shortcut)', [
    r`When asked for $f(x)$ inside $\int g(x)\,dx = \text{form}(f(x))+C$, <b>differentiate the RHS</b> directly.`,
    r`Alternatively, substitute the exact inner expression shown in the options (e.g. $t=\cot x$ or $t=1+x^{1/3}$).`,
  ]),
  box('trap', 'Trap — Constant of Integration & |x|', r`<p>When evaluating $f(a)-f(b)$ from $\int g(x)\,dx=f(x)+C$, the constant $C$ cancels, but sign of $x$ inside $\ln|x|$ or $\sqrt{x^2}=|x|$ still matters!</p>`),
)}

<!--pb-->
${h3(3, 'Definite Integration — FTC, Properties & Symmetry')}
${C(r`<p>Definite integrals compute <b>net signed area</b>. In JEE Main, almost every definite-integral problem simplifies dramatically once you apply symmetry before attempting an antiderivative.</p>`)}
${GALLERY('Riemann Sums & King’s Property Symmetry', G.riemannSigned, G.kingsSym)}
${bento(
  span(12, F('FTC & Leibniz Rule (Differentiation Under the Integral)', r`$\int_a^b f(x)\,dx=F(b)-F(a)\qquad|\qquad \dfrac{d}{dx}\int_{g(x)}^{h(x)}f(t)\,dt=f(h(x))\,h'(x)-f(g(x))\,g'(x)$`, r`for variable limits, never forget the chain factors $h'(x)$ and $g'(x)$`)),
  span(6, F('King’s Property (Queen of Definite)', r`$\int_a^b f(x)\,dx=\int_a^b f(a+b-x)\,dx$`, r`add $I$ to its twin: $2I=\int_a^b[f(x)+f(a+b-x)]\,dx$`)),
  span(6, F('Even/Odd & Doubling Rule', r`$\int_{-a}^a f=2\int_0^a f$ (even), $0$ (odd)<br>$\int_0^{2a}f=2\int_0^a f$ if $f(2a-x)=f(x)$, else $0$`)),
  span(6, F('Periodic Functions (Period T)', r`$\int_0^{nT}f(x)\,dx=n\int_0^T f(x)\,dx$<br>$\int_a^{a+T}f(x)\,dx=\int_0^T f(x)\,dx$`)),
  span(6, F('Bounds & Triangle Inequality', r`$m(b-a)\le\int_a^b f(x)\,dx\le M(b-a)$<br>$\left|\int_a^b f(x)\,dx\right|\le\int_a^b |f(x)|\,dx$`)),
  span(12, F('Signature 1/(1+e^g) Identity (g odd, h even)', r`$\int_{-a}^{a}\dfrac{h(x)}{1+e^{g(x)}}\,dx=\int_0^a h(x)\,dx\qquad\text{(pair }x,-x:\ \dfrac{1}{1+e^g}+\dfrac{1}{1+e^{-g}}=1\text{)}$`)),
)}
${grid(2,
  box('trap', 'Trap — Discontinuities & Limit Changes', r`<p><b>Never</b> apply FTC across a discontinuity: $\int_{-1}^1\frac{dx}{x^2}\ne -2$ (it diverges). On substitution, change the limits <b>or</b> back-substitute — never both.</p>`),
  box('key', 'Key Idea — Symmetry First', r`<p>On $\int_{-a}^a$ or $\int_0^{\pi/2}$ or $\int_0^\pi$, check odd/even split first, then King’s twin $f(a+b-x)$, before integrating directly.</p>`),
)}

${h3(4, 'High-Yield Definite Shortcuts, Limit as a Sum & Reductions')}
${SPLIT(G.gifStaircase, [
  F('Limit as a Riemann Sum', r`$\lim_{n\to\infty}\dfrac{1}{n}\sum_{r=1}^{n}f\!\left(\dfrac{r}{n}\right)=\int_0^1 f(x)\,dx$`, r`replace $r/n\to x$, $1/n\to dx$; read limits at first & last $r$`),
  F('Wallis Formula (Positive Int. n)', r`$\int_0^{\pi/2}\sin^n x\,dx=\dfrac{n-1}{n}\cdot\dfrac{n-3}{n-2}\cdots\times\begin{cases}\pi/2 & n\text{ even}\\ 1 & n\text{ odd}\end{cases}$`),
  F('Beta Function Reduction', r`$\beta(m,n)=\int_0^1 x^{m-1}(1-x)^{n-1}\,dx=\dfrac{(m-1)!(n-1)!}{(m+n-1)!}$`, r`for $m,n\in\mathbb{N}$; substitute $t=x^k$ to match form`),
].join(''), 72)}
${bento(
  span(6, F('Classic King’s Results', r`$\int_0^{\pi/2}\dfrac{\sin^n x}{\sin^n x+\cos^n x}\,dx=\dfrac{\pi}{4}$<br>$\int_a^b\dfrac{\sqrt{x}}{\sqrt{x}+\sqrt{a+b-x}}\,dx=\dfrac{b-a}{2}$`)),
  span(6, F('Log-Sine & x·f(sin x) Results', r`$\int_0^{\pi/2}\ln(\sin x)\,dx=-\dfrac{\pi}{2}\ln 2$<br>$\int_0^{\pi}x f(\sin x)\,dx=\dfrac{\pi}{2}\int_0^{\pi}f(\sin x)\,dx$`)),
  span(6, F('GIF & Fractional-Part Integrals (n ∈ ℤ)', r`$\int_0^n [x]\,dx=\dfrac{n(n-1)}{2},\qquad \int_0^n \{x\}\,dx=\dfrac{n}{2}$`)),
  span(6, F('Integral Equations Strategy', r`$f=g+\int_0^x f\Rightarrow$ differentiate (ODE)<br>$f=g+\int_0^1 f\Rightarrow$ set integral $=k$, solve`)),
)}
${box('key', 'Splitting |f(x)| and [f(x)] Integrands', r`<p>Find every zero of $f(x)$ (for modulus) or every integer crossing of $f(x)$ (for GIF) inside $[a,b]$. Split the interval into sub-intervals where the sign or integer value stays constant, then integrate piecewise.</p>`)}

<!--pb-->
${h3(5, 'Application of Integrals — Area Between Curves')}
${C(r`<p>Area is always <b>non-negative</b>: integrate $|y_{\text{top}}-y_{\text{bottom}}|$ or split at every crossing. Choose the strip direction ($dx$ vs $dy$) that keeps the region in a <b>single integral</b>.</p>`)}
${GALLERY('Choosing Vertical (dx) vs Horizontal (dy) Strips', G.areaTwoCurves, G.stripVertical, G.stripHorizontal)}
${bento(
  span(6, F('Area Formulas (dx vs dy)', r`$A=\int_a^b(y_{\text{top}}-y_{\text{bot}})\,dx$<br>$A=\int_c^d(x_{\text{right}}-x_{\text{left}})\,dy$`)),
  span(6, F('Quick Standard Areas', r`Circle $\pi r^2$ · Ellipse $\pi ab$ · $|x|+|y|=a \implies 2a^2$<br>$y^2=4ax$ & LR: $\tfrac{8}{3}a^2$ · Two parabolas: $\tfrac{16}{3}a^2$`)),
)}
${grid(2,
  STEPS('5-Step Area-from-Inequalities Workflow', [
    r`Sketch every boundary curve (parabola, line, circle, $|x|$).`,
    r`Solve pairs simultaneously for <b>all intersection points</b>.`,
    r`Test one interior point in the given inequality to shade the true region.`,
    r`Pick $dx$ or $dy$ strip to minimize the number of pieces.`,
    r`Integrate top minus bottom (or right minus left) and verify $A\gt 0$.`,
  ]),
  DIMCHK('Common Area & Definite Pitfalls', [
    r`$\sqrt{1-\sin 2x}=|\sin x-\cos x|$: sign flips at $x=\tfrac{\pi}{4}$!`,
    r`Parabola + chord area shortcut: $\tfrac{2}{3}\times$(enclosing rectangle).`,
    r`In Leibniz rule, never forget the chain factors $h'(x)$ and $g'(x)$.`,
    r`Always check if the curve crosses the axis before integrating $y\,dx$.`,
  ]),
)}

${h3(6, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Symmetric Even/Odd Split (JEE Main 2026)', r`<p>Evaluate $I=\int_{-1}^{1}\dfrac{x^3+|x|+1}{x^2+2|x|+1}\,dx$.</p><p><b>Thought process:</b> Note $x^2+2|x|+1=(|x|+1)^2$ is even. The odd term $\frac{x^3}{(|x|+1)^2}$ integrates to $0$. The remaining term $\frac{|x|+1}{(|x|+1)^2}=\frac{1}{|x|+1}$ is even, so $I=2\int_0^1\frac{dx}{x+1}=2[\ln(x+1)]_0^1$.</p>`, r`Answer: $\mathbf{2\ln 2 = \ln 4}$`),
  ex('Example 2 · Beta Function Reduction (JEE Main 2024)', r`<p>Given $\beta(m,n)=\int_0^1 x^{m-1}(1-x)^{n-1}\,dx$ and $\int_0^1(1-x^{10})^{20}\,dx=a\,\beta(b,c)$, find $100(a+b+c)$.</p><p><b>Thought process:</b> Set $t=x^{10}$, so $x=t^{1/10}$ and $dx=\frac{1}{10}t^{-9/10}\,dt$. Thus $I=\frac{1}{10}\int_0^1 t^{\frac{1}{10}-1}(1-t)^{21-1}\,dt=\frac{1}{10}\beta(\frac{1}{10},21)$. Read off $a=\frac{1}{10},\,b=\frac{1}{10},\,c=21$.</p>`, r`Answer: $100(0.1+0.1+21) = \mathbf{2120}$`),
)}
${grid(2,
  ex('Example 3 · Area from Inequalities (JEE Main 2026)', r`<p>Find the area of $R=\{(x,y):x^2-8x\le y\le -x\}$.</p><p><b>Thought process:</b> Boundaries meet where $x^2-8x=-x \implies x(x-7)=0 \implies x=0,\,7$. Test $(3,-10)$: $-15\le -10\le -3$ holds, so $y=-x$ is on top. Thus $A=\int_0^7(7x-x^2)\,dx=\left[\frac{7x^2}{2}-\frac{x^3}{3}\right]_0^7=\frac{343}{2}-\frac{343}{3}$.</p>`, r`Answer: $\mathbf{\dfrac{343}{6}}$`),
  ex('Example 4 · Modulus Inside Trig Root (JEE Main 2024)', r`<p>If $\int_{\pi/6}^{\pi/3}\sqrt{1-\sin 2x}\,dx=\alpha+\beta\sqrt{2}+\gamma\sqrt{3}$ ($\alpha,\beta,\gamma\in\mathbb{Q}$), find $3\alpha+4\beta-\gamma$.</p><p><b>Thought process:</b> $\sqrt{1-\sin 2x}=|\sin x-\cos x|$ flips sign at $\frac{\pi}{4}$. Split: $\int_{\pi/6}^{\pi/4}(\cos x-\sin x)\,dx+\int_{\pi/4}^{\pi/3}(\sin x-\cos x)\,dx=[\sin x+\cos x]_{\pi/6}^{\pi/4}-[\sin x+\cos x]_{\pi/4}^{\pi/3}=2\sqrt{2}-1-\sqrt{3}$. So $\alpha=-1,\,\beta=2,\,\gamma=-1$.</p>`, r`Answer: $3(-1)+4(2)-(-1) = \mathbf{6}$`),
)}
${grid(2,
  ex('Example 5 · Negative Even Trig Sum (JEE Main 2026)', r`<p>Let $\int\dfrac{1-5\cos^2 x}{\sin^5 x\cos x}\,dx=f(x)+C$. Find $f(\frac{\pi}{6})-f(\frac{\pi}{4})$.</p><p><b>Thought process:</b> Powers sum to $-6$ (even negative), so put $t=\tan x$ after multiplying top & bottom by $\sec^6 x$: $\int\frac{(1+t^2)(t^2-4)}{t^5}\,dt=\int(t^{-1}-3t^{-3}-4t^{-5})\,dt=\ln|t|+\frac{3}{2}t^{-2}+t^{-4}+C$. Evaluate at $t=1/\sqrt{3}$ and $t=1$: $(-\frac{1}{2}\ln 3+\frac{9}{2}+9)-(\frac{3}{2}+1)$.</p>`, r`Answer: $\mathbf{11-\tfrac{1}{2}\ln 3}$`),
  ex('Example 6 · King’s + 1/(1+e^x) Trick (JEE Main Pattern)', r`<p>Evaluate $I=\int_{-\pi/2}^{\pi/2}\dfrac{\cos^2 x}{1+e^x}\,dx$.</p><p><b>Thought process:</b> Replace $x\to -x$ (King’s on symmetric limits): $I=\int_{-\pi/2}^{\pi/2}\frac{\cos^2 x}{1+e^{-x}}\,dx$. Since $h(x)=\cos^2 x$ is even and $g(x)=x$ is odd, add both copies: $2I=\int_{-\pi/2}^{\pi/2}\cos^2 x\,dx=2\int_0^{\pi/2}\cos^2 x\,dx=2\cdot\frac{\pi}{4}$.</p>`, r`Answer: $\mathbf{\dfrac{\pi}{4}}$`),
)}

${h3(7, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Standard quadratic/radical forms: check sign inside $\ln\left|\frac{x-a}{x+a}\right|$ vs $\ln\left|\frac{a+x}{a-x}\right|$ and $\frac{1}{a}$ before $\tan^{-1}$.`,
  r`Always try <b>odd/even split</b>, then <b>King’s property</b> ($x\mapsto a+b-x$), then $1/(1+e^g)$ pairing before brute-force integration.`,
  r`Split $|f(x)|$ at roots and $[f(x)]$ at integer crossings; $\sqrt{1-\sin 2x}=|\sin x-\cos x|$ flips at $\pi/4$.`,
  r`Never apply FTC across a discontinuity; in substitution, change limits <b>or</b> back-substitute — never both.`,
  r`Area: test an interior point, pick the strip ($dx$ or $dy$) with fewer pieces, and remember $y^2=4ax,\,x^2=4ay \implies \frac{16}{3}a^2$.`,
])}
{{CTA}}`
