// JEE Main Mathematics Ch 06: Sequences & Series
// Build and lint: node tools/notes/build_sheet.mjs math/sequences-series --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../base.mjs'
import { DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-sequences-series.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Progressions, means, inequalities, and summation tricks: arithmetic and geometric progressions, inserting AMs/GMs, AM–GM–HM optimization, power sums, AGP, telescoping cancellation, and factorial limits.',
  refs: ['NCERT XI · Sequences and Series', 'Cengage Algebra · Progression & Series'],
  scope: 'AP & GP · infinite GP · HP (PYQs) · inserted means · AM ≥ G ≥ H · power sums · AGP · telescoping & factorial series.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Medium (1–2 Qs / shift)'],
  ['PYQ Split', 'AP/GP/HP 64% · Special Series 36%'],
  ['Format', '76% MCQ · 24% Numerical'],
  ['Syllabus', 'NTA Unit 6 + Special Series (PYQs)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every series question reduces to spotting a progression (AP/GP), applying AM–GM, or telescoping differences.')}

${h3(1, 'Arithmetic & Geometric Progressions (AP & GP)')}
${C(r`<p>An <b>AP</b> adds a constant difference $d$ at each step; a <b>GP</b> multiplies by a constant ratio $r$. Use <b>symmetric term choices</b> whenever the sum or product is given.</p>`)}
${SPLIT(G.apGpGrowth, [
  F('AP: Term & Sum', r`$a_n=a+(n-1)d,\quad S_n=\dfrac{n}{2}[2a+(n-1)d]=\dfrac{n}{2}(a+l)$`, r`$a_n$ from end $=l-(n-1)d$; $a_n=S_n-S_{n-1}$ ($n\ge 2$)`),
  F('GP: Term, Finite & Infinite Sum', r`$a_n=ar^{n-1},\quad S_n=\dfrac{a(r^n-1)}{r-1}\ (r\neq 1)$<br>$S_\infty=\dfrac{a}{1-r}\ (|r|\lt 1)$`, r`verify $|r|\lt 1$ before using $S_\infty$`),
  F('Symmetric Choices & Equal Blocks', r`AP: $a-d,a,a+d$ &nbsp;|&nbsp; GP: $\tfrac{a}{r},a,ar$`, r`AP: $S_{3n}=3(S_{2n}-S_n)$; GP blocks in GP`),
].join(''), 52)}
${grid(2,
  NCERT(r`<p>$a,b,c$ in <b>AP</b>: $2b=a+c$; <b>GP</b>: $b^2=ac$; <b>HP</b>: $b=\frac{2ac}{a+c}$.</p>`),
  box('trap', 'Trap — d ≠ 0 & Sign of r', r`<p>“Non-constant AP” $\implies d\neq 0$. In GP, $b^2=ac$ leaves the sign of $r$ unfixed.</p>`),
)}

<!--pb-->
${bento(
  span(6, F('AP Quadratic Sum Test', r`$S_n=An^2+Bn \iff \text{AP}$<br>$d=2A,\quad a=A+B$`, r`constant term $\neq 0 \implies$ AP starts at $n=2$`)),
  span(6, F('Classic AP Shortcuts (m ≠ n)', r`$a_m=n,\,a_n=m \Rightarrow a_{m+n}=0$<br>$S_p=q,\,S_q=p \Rightarrow S_{p+q}=-(p+q)$`, r`common terms of two APs have $d=\operatorname{lcm}(d_1,d_2)$`)),
)}

${h3(2, 'HP, Insertion of Means & AM–GM–HM Inequality')}
${C(r`<p>For positive reals $a,b\gt 0$, the three Pythagorean means obey $A\ge G\ge H$ with equality iff $a=b$. Inserting $n$ means between $a$ and $b$ creates $n+2$ total terms.</p>`)}
${GALLERY('Semicircle Proof (A ≥ G ≥ H) & Inserted Means', G.amGmHmSemicircle, G.meansNumberLine)}
${bento(
  span(6, F('Three Means & HP (a, b > 0)', r`$A=\dfrac{a+b}{2},\quad G=\sqrt{ab},\quad H=\dfrac{2ab}{a+b}$`, r`exact identity: $G^2=AH$; HP = reciprocal AP`)),
  span(6, F('AM–GM Inequality (n positive reals)', r`$\dfrac{x_1+x_2+\dots+x_n}{n}\ge (x_1x_2\cdots x_n)^{1/n}$`, r`equality iff $x_1=x_2=\dots=x_n$`)),
  span(6, F('Sum of n Inserted AMs', r`$d=\dfrac{b-a}{n+1},\quad \sum_{k=1}^{n}A_k=\dfrac{n(a+b)}{2}=nA$`, r`excludes endpoints $a$ and $b$`)),
  span(6, F('Product of n Inserted GMs', r`$r=\left(\dfrac{b}{a}\right)^{\!1/(n+1)},\quad \prod_{k=1}^{n}G_k=(ab)^{n/2}=G^n$`, r`valid for $a,b\gt 0$ (or odd $n$)`)),
)}
${MATRIX('Quick Comparison: AP vs GP vs HP',
  ['Feature', 'AP (Arithmetic)', 'GP (Geometric)', 'HP (Harmonic · PYQs)'],
  [
    ['Rule', r`$a_{k+1}-a_k=d$`, r`$a_{k+1}/a_k=r$`, r`$\frac{1}{a_{k+1}}-\frac{1}{a_k}=d$`],
    ['3-Term Test', r`$2b=a+c$`, r`$b^2=ac$`, r`$b=\frac{2ac}{a+c}$`],
    ['Mean of $a,b$', r`$A=\frac{a+b}{2}$`, r`$G=\sqrt{ab}$`, r`$H=\frac{2ab}{a+b}$`],
    ['4 Symmetric Terms', r`$a-3d,a-d,a+d,a+3d$`, r`$\frac{a}{r^3},\frac{a}{r},ar,ar^3$`, r`reciprocals of AP`],
  ],
)}
${box('key', 'Key Idea — Equal-Sum & HP Shortcut', r`<p>To find the $n$th term of an HP, invert all given terms, compute the AP term $a_n^{\text{AP}}$, and invert back. Never average the HP terms directly.</p>`)}

<!--pb-->
${h3(3, 'Special Series: Power Sums, Products & AGP')}
${C(r`<p>Although NTA Unit 6 explicitly names AP, GP, means, and AM–GM, <b>special series</b> account for ~36% of tagged JEE Main PYQs. Memorize the core sums and self-check values at $n=10$.</p>`)}
${T('Standard Summation Formulas & n = 10 Self-Checks',
  ['Series', 'Closed Form (k = 1 to n)', 'Check at n = 10', 'Notes / PYQ Tip'],
  [
    [r`$\sum k$`, r`$\dfrac{n(n+1)}{2}$`, '55', r`triangular numbers`],
    [r`$\sum k^2$`, r`$\dfrac{n(n+1)(2n+1)}{6}$`, '385', r`also $\frac{2n+1}{3}\sum k$`],
    [r`$\sum k^3$`, r`$\left[\dfrac{n(n+1)}{2}\right]^2$`, '3025', r`equals $(\sum k)^2$`],
    [r`$\sum k(k+1)$`, r`$\dfrac{n(n+1)(n+2)}{3}$`, '440', r`general: divide by $m+1$`],
    [r`$\sum \dfrac{1}{k(k+1)}$`, r`$1-\dfrac{1}{n+1}$`, '10/11', r`limit as $n\to\infty$ is $1$`],
    [r`$\sum \dfrac{1}{k(k+1)(k+2)}$`, r`$\dfrac{1}{4}-\dfrac{1}{2(n+1)(n+2)}$`, '65/264', r`limit as $n\to\infty$ is $\frac{1}{4}$`],
  ],
)}
${bento(
  span(6, F('Infinite AGP ($|r|<1$)', r`$\sum_{k=0}^{\infty}(a+kd)r^k=\dfrac{a}{1-r}+\dfrac{dr}{(1-r)^2}$`, r`for finite AGP, compute $S-rS$ explicitly`)),
  span(6, F('Surds & Exponential Series', r`$\sum_{k=1}^{n-1}\dfrac{1}{\sqrt{k}+\sqrt{k+1}}=\sqrt{n}-1 \quad|\quad \sum_{k=0}^{\infty}\dfrac{1}{k!}=e$`, r`rationalize surds to expose telescoping`)),
)}
${GALLERY('Telescoping Cancellation Blueprint', G.telescopingDiagram)}
${bento(
  span(12, F('High-Yield Telescoping Splits (Method of Differences)', r`$\dfrac{1}{k(k+1)(k+2)}=\dfrac{1}{2}\!\left[\dfrac{1}{k(k+1)}-\dfrac{1}{(k+1)(k+2)}\right] \quad|\quad \dfrac{k}{k^4+k^2+1}=\dfrac{1}{2}\!\left[\dfrac{1}{k^2-k+1}-\dfrac{1}{k^2+k+1}\right]$`, r`for factorials: $\dfrac{(k+1)(k+2)(k+3)-1}{(k+3)!}=\dfrac{1}{k!}-\dfrac{1}{(k+3)!}$`)),
)}
${grid(2,
  STEPS('Finite AGP / S − rS Recipe', [
    r`Write $S$ term-by-term with powers of $r$ aligned.`,
    r`Write $rS$ shifted one column right.`,
    r`Subtract $S-rS$: the middle becomes a pure GP.`,
    r`Sum the GP and divide by $(1-r)$.`,
  ]),
  box('key', 'Key Idea — Weighted AM–GM Splits', r`<p>To maximize $x^2y^3$ given $x+y=5$ ($x,y\gt 0$), split $x$ into $2$ equal parts ($\frac{x}{2}$) and $y$ into $3$ equal parts ($\frac{y}{3}$): the 5-term AM–GM forces equality at $x=2,\,y=3$, giving max $2^2\cdot 3^3=108$.</p>`),
)}

<!--pb-->
${h3(4, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Two AP Sums (JEE Main 2024)', r`<p>$S_{20}=790$, $S_{10}=145$. Find $S_{15}-S_5$.</p><p><b>Method:</b> $2a+9d=29$ and $2a+19d=79\Rightarrow d=5,\,a=-8$. Hence $S_{15}=405$, $S_5=10$.</p>`, r`Answer: $405-10 = \mathbf{395}$`),
  ex('Example 2 · AP Terms in GP (JEE Main 2024)', r`<p>2nd, 8th, 44th terms of non-constant AP ($a=1$) form a GP. Find $S_{20}$.</p><p><b>Method:</b> $(1+7d)^2=(1+d)(1+43d)\Rightarrow 6d^2-30d=0\Rightarrow d=5$. $S_{20}=10(2+95)$.</p>`, r`Answer: $\mathbf{970}$`),
)}
${grid(2,
  ex('Example 3 · Polygon Angles in AP (JEE Main 2025)', r`<p>Angles of an $n$-gon in AP ($d=6^\circ$, max $219^\circ$). Find $n$.</p><p><b>Method:</b> $\frac{n}{2}[438-6(n-1)]=180(n-2)\Rightarrow n^2-14n-120=0\Rightarrow (n-20)(n+6)=0$.</p>`, r`Answer: $n = \mathbf{20}$`),
  ex('Example 4 · Finite AGP (JEE Main 2019)', r`<p>Evaluate $S=\sum_{k=1}^{20}\dfrac{k}{2^k}$.</p><p><b>Method:</b> $\frac{S}{2}=\left(\frac{1}{2}+\dots+\frac{1}{2^{20}}\right)-\frac{20}{2^{21}}=1-\frac{1}{2^{20}}-\frac{10}{2^{20}}=1-\frac{11}{2^{20}}$; double both sides.</p>`, r`Answer: $\mathbf{2-\dfrac{11}{2^{19}}}$`),
)}
${grid(2,
  ex('Example 5 · Factorial Limit (JEE Main 2025)', r`<p>Find $\lim_{n\to\infty}\sum_{k=1}^{n}\dfrac{k^3+6k^2+11k+5}{(k+3)!}$.</p><p><b>Method:</b> $T_k=\frac{(k+1)(k+2)(k+3)-1}{(k+3)!}=\frac{1}{k!}-\frac{1}{(k+3)!}$. Survivors: $\frac{1}{1!}+\frac{1}{2!}+\frac{1}{3!}$.</p>`, r`Answer: $\mathbf{\dfrac{5}{3}}$`),
  ex('Example 6 · AM–GM Optimization (PYQ Archetype)', r`<p>Find the minimum of $f(x)=4x+\dfrac{9}{x}$ for $x\gt 0$.</p><p><b>Method:</b> $\frac{4x+9/x}{2}\ge \sqrt{4x\cdot\frac{9}{x}}=6\Rightarrow f(x)\ge 12$, attained at $4x=\frac{9}{x}\Rightarrow x=\frac{3}{2}$.</p>`, r`Answer: $\min f = \mathbf{12}$ at $x=\frac{3}{2}$`),
)}

${h3(5, 'Last-Minute Checklist & Common Traps')}
${grid(2,
  DIMCHK('Sanity Checks', [
    r`In $T_n=S_n-S_{n-1}$, check $T_1=S_1$ separately (watch constant terms).`,
    r`Telescoping shift $m$: count <b>$m$ survivors</b> at each end.`,
    r`Verify AM–GM equality is <b>attainable</b> in the domain.`,
  ]),
  box('trap', 'Quick Traps', r`<p>• “Between $a,b$” excludes endpoints ($n+2$ terms).<br>• Verify $|r|\lt 1$ before using $\frac{a}{1-r}$.<br>• Check upper limit ($\sum_{k=1}^{n-1}$ vs $\sum_{k=1}^n$).</p>`),
)}
${PTS('Before You Enter the Exam Hall', [
  r`AP: $S_n=\frac{n}{2}[2a+(n-1)d]$; GP: $S_\infty=\frac{a}{1-r}$ ($|r|\lt 1$); HP: flip to AP.`,
  r`Means ($a,b\gt 0$): $A\ge G\ge H$, $G^2=AH$; $n$ AMs sum $=nA$; $n$ GMs product $=G^n$.`,
  r`Power sums at $n=10$: $\sum k=55$, $\sum k^2=385$, $\sum k^3=3025=55^2$.`,
  r`AGP: $S-rS$ trick; infinite AGP $=\frac{a}{1-r}+\frac{dr}{(1-r)^2}$.`,
  r`Factorial telescoping: split numerator into $(k+1)(k+2)(k+3)+c$.`,
])}
{{CTA}}`
