// JEE Main Mathematics Ch 14: Trigonometry
// Build and lint: node tools/notes/build_sheet.mjs math/trigonometry --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-trigonometry.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A compact high-yield toolkit for JEE Main Trigonometry: ASTC & allied angles, compound/multiple/sub-multiple identities, sum–product transformations, exact 15°/18°/36° values, ranges & general solutions, plus the low-priority triangle & heights toolkit.',
  refs: ['NCERT XI · Trigonometric Functions', 'NCERT XII · Inverse Trig (see Ch 01)'],
  scope: 'ASTC & allied angles · compound, multiple & half angles · sum↔product · exact values & ranges · general solutions · counting roots · triangle & heights (low priority).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Low (~1 Q / shift)'],
  ['PYQ Split', 'Identities & Eqns 84% · Triangles/Heights 16%'],
  ['Format', '87% MCQ · 13% Numerical'],
  ['Syllabus', 'NTA Unit 14 (ITF in Ch 01)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Collapse compound ratios first, check domain/range bounds, then count roots on a sketch over the given interval.')}

${h3(1, 'Ratios, ASTC Signs & Allied Angles')}
${C(r`<p>Determine the sign of a ratio from the <b>ASTC wheel</b> and whether the co-ratio flips from the multiple of $\tfrac{\pi}{2}$: <b>odd</b> multiples ($\tfrac{\pi}{2}, \tfrac{3\pi}{2}$) flip $\sin\leftrightarrow\cos$, $\tan\leftrightarrow\cot$; <b>even</b> multiples ($\pi, 2\pi$) keep the ratio unchanged.</p>`)}
${SPLIT(G.astcUnitCircle, [
  F('Allied-Angle Rule (nπ/2 ± θ)', r`Odd $n$: flip ratio; even $n$: keep ratio; sign from ASTC`),
  F('Even / Odd & Periodicity', r`$\cos(-x)=\cos x,\ \ \sin(-x)=-\sin x,\ \ \tan(-x)=-\tan x$`, r`periods: $\sin,\cos\to 2\pi$ · $\tan,\cot\to \pi$`),
  F('Pythagorean Identities', r`$\sin^2x+\cos^2x=1,\ \ 1+\tan^2x=\sec^2x,\ \ 1+\cot^2x=\csc^2x$`, r`use $\sec x\pm\tan x$ reciprocal pair`),
].join(''), 70)}
${grid(2,
  NCERT(r`<p>Degrees vs radians: $\pi\text{ rad}=180^\circ$. In JEE, $\sin 5$ always means $5$ <b>radians</b> ($\approx 286^\circ$, Quadrant IV).</p>`),
  box('trap', 'Trap — Square Root Sign', r`<p>$\sqrt{1-\sin^2 x}=|\cos x|$, which equals $-\cos x$ in Quadrants II and III. Always check ASTC first!</p>`),
)}
${DEF('Quick Quadrant Ratio Recipe', r`Given $\cot x$ (or any ratio) and the quadrant: draw a right triangle with positive legs to read $|\sin x|, |\cos x|$, then attach the ASTC sign <b>before</b> substituting into compound expressions.`)}

<!--pb-->
${h3(2, 'Compound, Multiple & Sub-Multiple Angles')}
${bento(
  span(6, F('Sum & Difference', r`$\sin(A\pm B)=\sin A\cos B\pm\cos A\sin B$<br>$\cos(A\pm B)=\cos A\cos B\mp\sin A\sin B$`)),
  span(6, F('Tangent Sum & Product Factoring', r`$\tan(A\pm B)=\dfrac{\tan A\pm\tan B}{1\mp\tan A\tan B}$<br>$\sin(A+B)\sin(A-B)=\sin^2A-\sin^2B$`)),
  span(12, F('Double-Angle Formulas', r`$\sin 2A=2\sin A\cos A=\dfrac{2\tan A}{1+\tan^2 A}\qquad \tan 2A=\dfrac{2\tan A}{1-\tan^2 A}$<br>$\cos 2A=\cos^2A-\sin^2A=1-2\sin^2A=2\cos^2A-1=\dfrac{1-\tan^2A}{1+\tan^2A}$`)),
  span(6, F('Triple-Angle Formulas', r`$\sin 3A=3\sin A-4\sin^3A$<br>$\cos 3A=4\cos^3A-3\cos A$<br>$\tan 3A=\dfrac{3\tan A-\tan^3A}{1-3\tan^2A}$`)),
  span(6, F('Difference of Squares & Half-Angle', r`$\cos^2A-\sin^2B=\cos(A+B)\cos(A-B)$<br>$\tan\dfrac{A}{2}=\dfrac{\sin A}{1+\cos A}=\dfrac{1-\cos A}{\sin A}$<br>$\cot A-\tan A=2\cot 2A$`)),
)}

${h3(3, 'Sum–Product Transformations & Telescoping Products')}
${bento(
  span(6, F('Sum → Product (C, D)', r`$\sin C+\sin D=2\sin\tfrac{C+D}{2}\cos\tfrac{C-D}{2}$<br>$\sin C-\sin D=2\cos\tfrac{C+D}{2}\sin\tfrac{C-D}{2}$<br>$\cos C+\cos D=2\cos\tfrac{C+D}{2}\cos\tfrac{C-D}{2}$<br>$\cos C-\cos D=-2\sin\tfrac{C+D}{2}\sin\tfrac{C-D}{2}$`)),
  span(6, F('Product → Sum (2AB)', r`$2\sin A\cos B=\sin(A+B)+\sin(A-B)$<br>$2\cos A\cos B=\cos(A+B)+\cos(A-B)$<br>$2\sin A\sin B=\cos(A-B)-\cos(A+B)$`, r`watch the reversed order in $2\sin A\sin B$`)),
  span(5, F('60° Triple Products', r`$\sin\theta\sin(60^\circ-\theta)\sin(60^\circ+\theta)=\tfrac{1}{4}\sin 3\theta$`, r`cos $\to \tfrac{1}{4}\cos 3\theta$; tan $\to \tan 3\theta$`)),
  span(7, F('Cosine Doubling Product', r`$\cos\theta\cos 2\theta\cos 4\theta\cdots\cos 2^{n-1}\theta=\dfrac{\sin 2^n\theta}{2^n\sin\theta}$`, r`multiply & divide by $2^n\sin\theta$`)),
  span(12, F('Sum of Sines / Cosines in AP', r`$\sum_{k=0}^{n-1}\sin(\alpha+k\beta)=\dfrac{\sin(n\beta/2)}{\sin(\beta/2)}\sin\!\left(\alpha+\dfrac{(n-1)\beta}{2}\right)$`, r`same factor with $\cos$ on the right for cosines; triangle identity ($A+B+C=\pi$): $\tan A+\tan B+\tan C=\tan A\tan B\tan C$`)),
)}
${grid(2,
  box('key', 'Key Idea — Collapse Long Expressions', r`<p>Group terms like $\sin 7x\cos\tfrac{x}{2}+\cos 7x\sin\tfrac{x}{2}$ into a single $\sin(P\pm Q)$ before substituting values or finding ranges.</p>`),
  box('trap', 'Trap — Missing Factor in Doubling', r`<p>To telescope $\cos\theta\cos 2\theta\cdots\cos 2^{n-1}\theta$, multiply and divide by $2^n\sin\theta$ — never assume $\sin\theta\neq 0$ without checking $\theta=k\pi$.</p>`),
)}

<!--pb-->
${h3(4, 'Standard Exact Values & Range / Extremal Bounds')}
${T('Must-Know Exact Values (0°–90°)',
  ['Angle', '0°', '15°', '18°', '30°', '36°', '45°', '54°', '60°', '72°', '75°', '90°'],
  [
    ['<b>sin</b>', r`$0$`, r`$\tfrac{\sqrt{6}-\sqrt{2}}{4}$`, r`$\tfrac{\sqrt{5}-1}{4}$`, r`$\tfrac{1}{2}$`, r`$\tfrac{\sqrt{10-2\sqrt{5}}}{4}$`, r`$\tfrac{1}{\sqrt{2}}$`, r`$\tfrac{\sqrt{5}+1}{4}$`, r`$\tfrac{\sqrt{3}}{2}$`, r`$\tfrac{\sqrt{10+2\sqrt{5}}}{4}$`, r`$\tfrac{\sqrt{6}+\sqrt{2}}{4}$`, r`$1$`],
    ['<b>cos</b>', r`$1$`, r`$\tfrac{\sqrt{6}+\sqrt{2}}{4}$`, r`$\tfrac{\sqrt{10+2\sqrt{5}}}{4}$`, r`$\tfrac{\sqrt{3}}{2}$`, r`$\tfrac{\sqrt{5}+1}{4}$`, r`$\tfrac{1}{\sqrt{2}}$`, r`$\tfrac{\sqrt{10-2\sqrt{5}}}{4}$`, r`$\tfrac{1}{2}$`, r`$\tfrac{\sqrt{5}-1}{4}$`, r`$\tfrac{\sqrt{6}-\sqrt{2}}{4}$`, r`$0$`],
    ['<b>tan</b>', r`$0$`, r`$2-\sqrt{3}$`, r`–`, r`$\tfrac{1}{\sqrt{3}}$`, r`–`, r`$1$`, r`–`, r`$\sqrt{3}$`, r`–`, r`$2+\sqrt{3}$`, r`$\infty$`],
  ],
)}
${SPLIT(G.phasorTriangle, [
  F('Linear Combination Range', r`$a\sin x+b\cos x \in [-\sqrt{a^2+b^2},\ \sqrt{a^2+b^2}]$`, r`$a\cos\theta+b\sin\theta=c$ solvable iff $|c|\le\sqrt{a^2+b^2}$`),
  F('Even Powers & Extra Value', r`$\sin^4x+\cos^4x=1-\tfrac{1}{2}\sin^2 2x \in [\tfrac{1}{2},1]$<br>$\sin^6x+\cos^6x=1-\tfrac{3}{4}\sin^2 2x \in [\tfrac{1}{4},1]$`, r`$\tan 22.5^\circ=\sqrt{2}-1,\ \ \cot 22.5^\circ=\sqrt{2}+1$`),
].join(''), 62)}

${h3(5, 'Graphs, General Solutions & Counting Roots')}
${C(r`<p>To count solutions of a trigonometric equation in an interval, reduce it to $\sin x=k$, $\cos x=k$, or $\tan x=k$, verify $|k|\le 1$ (for $\sin,\cos$), and <b>count intersections</b> with $y=k$ on a sketch. Exclude points where denominators or $\tan x,\sec x$ are undefined.</p>`)}
${GALLERY('Standard Graphs over [−π, 2π] with Solution-Counting Line', G.sinGraph, G.cosGraph, G.tanGraph)}
${MATRIX('General Solutions (n ∈ ℤ)',
  ['Equation', 'General Solution', 'Watch Out'],
  [
    [r`$\sin x = \sin\alpha$`, r`$x = n\pi + (-1)^n\alpha$`, r`NOT $2n\pi\pm\alpha$ (that is for $\cos$)`],
    [r`$\cos x = \cos\alpha$`, r`$x = 2n\pi \pm \alpha$`, r`$\cos x = 1 \implies 2n\pi$; $\cos x = -1 \implies (2n+1)\pi$`],
    [r`$\tan x = \tan\alpha$`, r`$x = n\pi + \alpha$`, r`Exclude $\alpha = (2k+1)\tfrac{\pi}{2}$`],
    [r`$\sin^2x=\sin^2\alpha$ (or cos, tan)`, r`$x = n\pi \pm \alpha$`, r`Same formula for all three squared ratios`],
  ],
)}
${grid(2,
  STEPS('Solving a cos θ + b sin θ = c', [
    r`Check solvability: $|c|\le\sqrt{a^2+b^2}$.`,
    r`Divide by $R=\sqrt{a^2+b^2}$ to write $\cos(\theta-\phi)=c/R$, OR substitute $t=\tan\tfrac{\theta}{2}$.`,
    r`If you square, <b>always reject extraneous roots</b> against the given interval.`,
  ]),
  DIMCHK('Common Equation Traps', [
    r`Dividing by $\sin x$ or $\cos x$ loses roots where they vanish — <b>factor instead</b>.`,
    r`For $e^{\sin x}$, $2^{\cos x}$ equations, bound the trig part first: $e^{\sin x}\in[e^{-1}, e]$.`,
    r`$\tan x,\sec x$ are undefined at odd multiples of $\tfrac{\pi}{2}$.`,
  ]),
)}

<!--pb-->
${h3(6, 'Triangle Toolkit & Heights (Low Priority — Verify NTA PDF)')}
${grid(3,
  G.triangleToolkit,
  G.twoPoles,
  box('key', 'Heights & SSA Note', r`<p>Write $\tan(\text{elev})=\tfrac{h}{d}$ for each observer and eliminate $d$. Poles $20,80\,\text{m} \implies h = \tfrac{1600}{100} = 16\,\text{m}$. Watch the <b>SSA ambiguous case</b> (2 triangles possible).</p>`),
)}
${bento(
  span(12, F('Sine, Cosine, Area & Inradius', r`$\dfrac{a}{\sin A}=\dfrac{b}{\sin B}=\dfrac{c}{\sin C}=2R \quad|\quad \cos A=\dfrac{b^2+c^2-a^2}{2bc} \quad|\quad \Delta=\tfrac{1}{2}bc\sin A=\dfrac{abc}{4R}=rs \quad|\quad h=\dfrac{ab}{a+b}$`, r`projection: $a=b\cos C+c\cos B$ · Heron: $\Delta=\sqrt{s(s-a)(s-b)(s-c)}$`)),
)}

${h3(7, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Ex 1 · Exp + Trig Bound (JEE Main 2024)', r`<p>Solutions of $e^{\sin x} - 2e^{-\sin x} = 2$? Set $t=e^{\sin x}\gt 0$: $t^2-2t-2=0 \implies t=1+\sqrt{3}\approx 2.732$. Since $e^{\sin x}\le e\approx 2.718$, impossible.</p>`, r`Answer: $\mathbf{0}$ solutions`),
  ex('Ex 2 · a cos θ + b sin θ = c (JEE Main 2024)', r`<p>$\theta\in[0,\tfrac{\pi}{4}]$, $4\cos\theta-3\sin\theta=1$. Square $3\sin\theta=4\cos\theta-1$: $25\cos^2\theta-8\cos\theta-8=0 \implies \cos\theta=\tfrac{4\pm 6\sqrt{6}}{25}$. Take $+$ ($\cos\theta\ge\tfrac{1}{\sqrt{2}}$).</p>`, r`Answer: $\mathbf{\dfrac{4}{3\sqrt{6}-2}}$`),
)}
${grid(2,
  ex('Ex 3 · Diff. of Squares (JEE Main 2026)', r`<p>$\dfrac{\cos^2 48^\circ-\sin^2 12^\circ}{\sin^2 24^\circ-\sin^2 6^\circ} = \dfrac{\cos 60^\circ\cos 36^\circ}{\sin 30^\circ\sin 18^\circ} = \dfrac{\sqrt{5}+1}{\sqrt{5}-1} = \dfrac{3+\sqrt{5}}{2} = \dfrac{\alpha+\beta\sqrt{5}}{2}$.</p>`, r`Answer: $\alpha+\beta = \mathbf{4}$`),
  ex('Ex 4 · Cosine Rule & cos 3C (JEE Main 2024)', r`<p>$BC=7,AC=8,AB=\alpha\in\mathbb{N}$, $\cos A=\tfrac{2}{3} \implies 3\alpha^2-32\alpha+45=0 \implies \alpha=9$. Then $\cos C=\tfrac{2}{7}$, $\cos 3C=-\tfrac{262}{343}$, $49\cos 3C+42=\tfrac{32}{7}$.</p>`, r`Answer: $m+n = \mathbf{39}$`),
)}

${h3(8, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`ASTC: odd $n\tfrac{\pi}{2}$ flips ratio; even keeps. $\sin 5$ means $5$ radians ($\approx 286^\circ$).`,
  r`Exact: $\sin 18^\circ=\tfrac{\sqrt{5}-1}{4}$, $\cos 36^\circ=\tfrac{\sqrt{5}+1}{4}$, $\tan 15^\circ=2-\sqrt{3}$, $\tan 22.5^\circ=\sqrt{2}-1$.`,
  r`Ranges & eqns: $a\sin x+b\cos x\in[-\sqrt{a^2+b^2},\sqrt{a^2+b^2}]$; $\sin^4x+\cos^4x\in[\tfrac{1}{2},1]$; never divide by $\sin x,\cos x$.`,
])}
{{CTA}}`
