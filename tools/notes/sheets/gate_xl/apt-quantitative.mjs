// GATE XL General Aptitude Ch 01: Quantitative Aptitude
// Build and lint: node tools/notes/build_sheet.mjs apt/quantitative --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/apt-quantitative.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'High-scoring quantitative toolkit for GATE XL General Aptitude: divisibility and remainders, percentages, profit–loss, ratio and alligation, time–work, relative speed and boats, mensuration, progressions, and logarithms.',
  refs: ['GATE XL Official GA Syllabus (Quantitative Aptitude)', 'GATE XL PYQs 2016–2026 (32 tagged questions)'],
  scope: 'number system & cyclicity · percentages, P&L, SI/CI & alligation · time–work & pipes · TSD, trains & boats · mensuration & geometry · AP/GP, series & logarithms.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (32 PYQs, 2016–2026)'],
  ['PYQ Split', 'Arithmetic 94% (30) · Series 6% (2)'],
  ['Format', '97% MCQ (31) · 3% NAT (1)'],
  ['Syllabus', 'Arithmetic · Estimation · Series'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'GATE XL Quantitative Aptitude builds from integer properties and ratios to rates, geometry, and pattern series.')}

${h3(1, 'Number System, Divisibility, Remainders & Cyclicity')}
${C(r`<p>Most GATE arithmetic traps collapse quickly once you know the <b>prime factorisation</b>, <b>divisibility tests</b>, and <b>last-digit cyclicity</b>.</p>`)}
${bento(
  span(6, F('Division Algorithm & HCF–LCM', r`$N = D\cdot Q + R,\quad 0\le R \lt D$<br>$\mathrm{HCF}(a,b)\times \mathrm{LCM}(a,b) = a\cdot b$`, r`for fractions: $\mathrm{HCF}=\frac{\mathrm{HCF(num)}}{\mathrm{LCM(den)}}$, $\mathrm{LCM}=\frac{\mathrm{LCM(num)}}{\mathrm{HCF(den)}}$`)),
  span(6, F('Number & Sum of Divisors', r`$N = p_1^{a_1}p_2^{a_2}\cdots p_k^{a_k} \implies d(N)=\prod(a_i+1)$`, r`perfect square iff every exponent $a_i$ is even`)),
  span(6, F('Remainder & Fermat Shortcut', r`$(a+b)\bmod m = (a\bmod m + b\bmod m)\bmod m$<br>$a^{p-1}\equiv 1\pmod p\quad (p\text{ prime},\ p\nmid a)$`, r`Euler: $a^{\phi(n)}\equiv 1\pmod n$ for $\gcd(a,n)=1$`)),
  span(6, F('Trailing Zeros in $n!$', r`$Z(n!)=\left\lfloor\dfrac{n}{5}\right\rfloor+\left\lfloor\dfrac{n}{25}\right\rfloor+\left\lfloor\dfrac{n}{125}\right\rfloor+\cdots$`, r`count factors of $5$ since factors of $2$ are always plentiful`)),
)}
${MATRIX('Quick Divisibility Tests & Unit-Digit Cyclicity',
  ['Rule / Base', 'Test / Cycle', 'Example / Trap'],
  [
    ['<b>2, 4, 8</b>', r`Last $1, 2, 3$ digits divisible by $2, 4, 8$`, r`$3124$: $24\div 4 \implies$ div by $4$`],
    ['<b>3, 9</b>', r`Sum of digits divisible by $3, 9$`, r`Same remainder mod $9$ as digit sum`],
    ['<b>11</b>', r`$|(\text{odd pos sum})-(\text{even pos sum})|$ div by $11$`, r`$1331$: $|(1+3)-(3+1)|=0$`],
    ['<b>Cycle 1: 0,1,5,6</b>', r`Unit digit never changes`, r`$6^{2026}\to 6,\ 5^{99}\to 5$`],
    ['<b>Cycle 2: 4, 9</b>', r`$4$: $(4,6)$ · $9$: $(9,1)$`, r`Odd power keeps digit; even flips`],
    ['<b>Cycle 4: 2,3,7,8</b>', r`Divide exponent by $4$ (rem $0\to 4$)`, r`$7^{100}=7^4\to 1;\ 2^{2026}=2^2\to 4$`],
  ],
)}
${grid(2,
  NCERT(r`<p><b>Calendar Odd Days:</b> Ordinary year = $365 = 52\text{ wk}+1$ odd day; leap year = $2$ odd days. Day shift from Date A to Date B is $(\Delta\text{days})\bmod 7$.</p>`),
  box('trap', 'Trap — Odd-Day & Negative Remainders', r`<p>Always convert negative remainders to $[0, D-1]$ by adding $D$. Also, century years (1900, 2100) are leap years <b>only</b> if divisible by $400$.</p>`),
)}

${h3(2, 'Percentages, Profit–Loss, SI/CI, Ratio & Alligation')}
${C(r`<p>Convert every percentage into a <b>multiplying factor</b> ($+r\% \to 1+r/100$) so successive changes and profit–loss chain in one line.</p>`)}
${bento(
  span(6, F('Successive % Change & Base Flip', r`$\text{Net}\% = a + b + \dfrac{ab}{100}$<br>$+x\%\text{ then }-x\% \implies -\dfrac{x^2}{100}\%$`, r`if $A$ is $r\%$ more than $B$, $B$ is $\frac{r}{100+r}\times 100\%$ less than $A$`)),
  span(6, F('Profit, Loss & Marked Price', r`$\mathrm{SP} = \mathrm{CP}\!\left(1\pm\dfrac{P/L}{100}\right) = \mathrm{MP}\!\left(1-\dfrac{d}{100}\right)$`, r`equal SP with $+x\%$ and $-x\%$: <b>always loss</b> of $\frac{x^2}{100}\%$`)),
  span(6, F('Simple vs Compound Interest', r`$\mathrm{SI}=\dfrac{PRT}{100},\quad A_{\mathrm{CI}}=P\!\left(1+\dfrac{R}{100}\right)^T$`, r`2-yr diff: $\mathrm{CI}-\mathrm{SI}=P\!\left(\frac{R}{100}\right)^2$`)),
  span(6, F('Ratio, Proportion & Replacement', r`Mean prop of $a,b$: $\sqrt{ab}$ · 4th prop: $\frac{bc}{a}$<br>Remaining pure $= x\!\left(1-\dfrac{y}{x}\right)^n$`, r`removing $y$ from $x$ and replacing with water $n$ times`)),
)}
${SPLIT(G.vennRatioVisual, [
  DEF('Alligation Rule', r`When mixing cheaper ($C$) and dearer ($D$) ingredients to get mean cost $M$ ($C\le M\le D$): $\frac{\text{Qty}(C)}{\text{Qty}(D)}=\frac{D-M}{M-C}$. Always use <b>CP</b> for $C, D, M$ — never mix SP with CP!`),
  F('2-Set & 3-Set Counting', r`$n(A\cup B)=n(A)+n(B)-n(A\cap B)$<br>$n(A\cup B\cup C)=\sum n(A)-\sum n(A\cap B)+n(A\cap B\cap C)$`, r`neither = $n(U)-n(A\cup B)$`),
].join(''), 58)}
${grid(2,
  STEPS('Fast Alligation Workflow', [
    r`Convert every price to the <b>same unit & basis</b> (usually Cost Price per kg).`,
    r`If SP and profit% are given: $\mathrm{CP}_{\text{mix}} = \dfrac{\mathrm{SP}}{1+p/100}$.`,
    r`Cross-subtract diagonally: $(D-M) : (M-C)$.`,
  ]),
  box('key', 'Key Idea — Fraction-to-% Table', r`<p>$\frac{1}{6}=16.67\%$, $\frac{1}{7}=14.28\%$, $\frac{1}{8}=12.5\%$, $\frac{1}{9}=11.11\%$, $\frac{1}{11}=9.09\%$, $\frac{1}{12}=8.33\%$. Saves 20 seconds per question.</p>`),
)}

<!--pb-->
${h3(3, 'Time, Work & Pipes–Cisterns')}
${C(r`<p>Treat total work as the <b>LCM of individual days/hours</b>. Every worker’s efficiency becomes an integer number of units per day — zero fractions!</p>`)}
${bento(
  span(6, F('Work Rate & Combined Time', r`$\text{Work} = \text{Rate}\times\text{Time}$<br>$T_{\text{together}} = \dfrac{ab}{a+b}\quad (\text{2 workers})$`, r`inlet $= +$ units/h; outlet/leak $= -$ units/h`)),
  span(6, F('Chain Rule (Man–Days–Hours)', r`$\dfrac{M_1 D_1 H_1 E_1}{W_1} = \dfrac{M_2 D_2 H_2 E_2}{W_2}$`, r`wages split in the ratio of <b>work done</b> (not days)`)),
)}
${grid(2,
  STEPS('Alternate-Day Work Method', [
    r`Take Total Work $W = \mathrm{LCM}(\text{times})$.`,
    r`Compute work done in <b>one full cycle</b> (e.g., 2 days for A then B).`,
    r`Divide $W$ by cycle work; handle the <b>remaining units</b> day by day in order.`,
  ]),
  box('trap', 'Trap — Pipe Overflow & Leak', r`<p>If a tank fills in $a$ hours without a leak and $b$ hours with a leak ($b\gt a$), the leak alone empties the full tank in $\dfrac{ab}{b-a}$ hours.</p>`),
)}

<!--pb-->
${h3(4, 'Time–Speed–Distance (TSD), Trains & Boats–Streams')}
${C(r`<p>Keep units consistent before substituting: multiply km/h by $\mathbf{\tfrac{5}{18}}$ to get m/s, and m/s by $\mathbf{\tfrac{18}{5}}$ to get km/h.</p>`)}
${SPLIT(G.tsdGraph, [
  F('Core & Average Speed', r`$D = S\times T$<br>$S_{\text{avg}} = \dfrac{\text{Total Dist}}{\text{Total Time}} = \dfrac{2v_1 v_2}{v_1+v_2}$`, r`harmonic mean applies <b>only</b> for equal distances`),
  F('Relative Speed', r`Opposite: $v_{\text{rel}} = v_1 + v_2$<br>Same dir: $v_{\text{rel}} = |v_1 - v_2|$`, r`meeting time $= \dfrac{\text{initial gap}}{v_{\text{rel}}}$`),
  F('Trains & Bridges', r`Pole/person: $t = \dfrac{L_{\text{train}}}{v}$<br>Platform/train: $t = \dfrac{L_1+L_2}{v_{\text{rel}}}$`, r`add lengths whether moving same or opposite`),
  F('Boats & Streams ($u$: boat, $v$: stream)', r`$v_d = u+v,\quad v_u = u-v$<br>$u = \dfrac{v_d+v_u}{2},\quad v = \dfrac{v_d-v_u}{2}$`, r`round-trip time for dist $d$: $\frac{d}{u+v}+\frac{d}{u-v}$`),
].join(''), 52)}
${grid(2,
  DIMCHK('TSD Sanity Checks', [
    r`<b>Constant distance:</b> $S_1:S_2 = T_2:T_1$ (inverse ratio).`,
    r`<b>Late/Early shortcut:</b> $D = \dfrac{S_1 S_2}{|S_1-S_2|}\cdot \Delta T$ (in hours!).`,
    r`Average speed for equal distances is <b>strictly less</b> than $\frac{v_1+v_2}{2}$.`,
  ]),
  box('trap', 'Trap — Arithmetic vs Harmonic Mean', r`<p>If a traveller moves at $40$ km/h and $60$ km/h for <b>equal times</b>, $S_{\text{avg}}=50$. For <b>equal distances</b>, $S_{\text{avg}}=\frac{2\cdot 40\cdot 60}{100}=48$ km/h.</p>`),
)}

<!--pb-->
${h3(5, 'Mensuration & Plane / Solid Geometry')}
${C(r`<p>GATE XL frequently embeds a geometry shortcut inside a word problem: right-triangle altitudes, tangent circles, and scaling of areas ($k^2$) and volumes ($k^3$).</p>`)}
${MAP('2D & 3D Geometry Reference', G.mensurationShapes, 'Always check whether the question asks for curved surface area (CSA), total surface area (TSA), or volume (V).')}
${bento(
  span(6, F('Triangles & Shortest Distance', r`Heron: $A=\sqrt{s(s-a)(s-b)(s-c)},\ s=\frac{a+b+c}{2}$<br>Min dist from vertex to base $b$: $h = \dfrac{2A}{b}$`, r`right $\triangle$: $a^2+b^2=c^2$; triples $(3,4,5),(5,12,13),(8,15,17)$`)),
  span(6, F('Touching Circles & Scaling', r`External tangent circles: $O_1 O_2 = r_1 + r_2$<br>Internal tangent circles: $O_1 O_2 = |r_1 - r_2|$`, r`scaling linear dim by $k \implies$ area $\times k^2$, vol $\times k^3$`)),
)}
${T('2D Area & Perimeter Quick Table',
  ['Shape', 'Perimeter / Circumference', 'Area / Diagonal'],
  [
    ['<b>Square (side $a$)</b>', r`$4a$`, r`$a^2$ · diag $= a\sqrt{2}$`],
    ['<b>Rectangle ($l,b$)</b>', r`$2(l+b)$`, r`$lb$ · diag $= \sqrt{l^2+b^2}$`],
    ['<b>Equilateral $\\triangle$ (side $a$)</b>', r`$3a$`, r`$\frac{\sqrt{3}}{4}a^2$ · height $= \frac{\sqrt{3}}{2}a$`],
    ['<b>Trapezium (parallel $a,b$)</b>', r`sum of 4 sides`, r`$\frac{1}{2}(a+b)h$`],
    ['<b>Circle (radius $r$)</b>', r`$2\pi r$`, r`$\pi r^2$`],
  ],
)}

<!--pb-->
${h3(6, 'Progressions (AP / GP / HP), Series & Logarithms')}
${C(r`<p>For series questions, check <b>first differences</b>, <b>second differences</b>, or a <b>Fibonacci recurrence</b> ($F_n=F_{n-1}+F_{n-2}$). For logarithms, move everything to a common base immediately.</p>`)}
${bento(
  span(6, F('Arithmetic Progression (AP)', r`$a_n = a + (n-1)d$<br>$S_n = \dfrac{n}{2}[2a+(n-1)d] = \dfrac{n}{2}(a+l)$`, r`first $n$ naturals: $\frac{n(n+1)}{2}$; squares: $\frac{n(n+1)(2n+1)}{6}$`)),
  span(6, F('Geometric Progression (GP)', r`$a_n = ar^{n-1},\quad S_n = a\dfrac{r^n-1}{r-1}\ (r\neq 1)$<br>$S_\infty = \dfrac{a}{1-r}\quad (|r|\lt 1)$`, r`for positive $x,y$: $\mathrm{AM}\ge\mathrm{GM}\ge\mathrm{HM}$`)),
  span(12, F(r`Core Logarithm Laws ($a,b,x,y > 0,\ b\neq 1$)`, r`$\log_b(xy)=\log_b x+\log_b y \quad|\quad \log_b\!\left(\dfrac{x}{y}\right)=\log_b x-\log_b y \quad|\quad \log_b(x^k)=k\log_b x \quad|\quad \log_b a = \dfrac{\ln a}{\ln b}$`, r`also $\log_b 1 = 0$, $\log_b b = 1$, and $b^{\log_b x} = x$`)),
)}
${grid(2,
  box('key', 'Key Idea — Permutation Counting', r`<p><b>Adjacent-distinct digits:</b> multiply choices position by position ($5\times 4\times 4$ for 3-digit odd numbers). <b>Arrangements of $n$ distinct items:</b> $n!$ (e.g. $4!=24$).</p>`),
  box('trap', 'Trap — AM = GM Equality', r`<p>If $\ln\!\left(\frac{x+y}{2}\right)=\frac{1}{2}(\ln x+\ln y)$, then $\frac{x+y}{2}=\sqrt{xy}$, which forces $\mathbf{x=y}$ immediately — no algebra needed!</p>`),
)}

<!--pb-->
${h3(7, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Triangle Shortest Road (GATE XL 2025)', r`<p>Villages $P,Q,R$ form a triangle with $PQ=13$, $QR=14$, $RP=15$ km. Find the minimum road length from $P$ to straight road $QR$.</p><p><b>Shortcut:</b> Minimum distance = altitude $h$ to base $QR=14$. Semi-perimeter $s=(13+14+15)/2=21$. By Heron: $A=\sqrt{21\cdot 8\cdot 7\cdot 6}=\sqrt{7056}=84\text{ km}^2$. So $h=2A/14=168/14=12$.</p>`, r`Answer: $\mathbf{12\text{ km}}$`),
  ex('Example 2 · Alligation & Profit (GATE XL 2025)', r`<p>Potato $P$ costs ₹800/5 kg, $Q$ costs ₹800/4 kg. Mixture sells at ₹192/kg with $8\%$ profit. Find $P:Q$ ratio by weight.</p><p><b>Shortcut:</b> $C_P=160$, $C_Q=200$ ₹/kg. Mean cost $M = \frac{192}{1.08} = \frac{1600}{9}$ ₹/kg. By alligation: $P:Q = \left(200-\frac{1600}{9}\right):\left(\frac{1600}{9}-160\right) = \frac{200}{9}:\frac{160}{9} = 5:4$.</p>`, r`Answer: $\mathbf{5:4}$`),
)}
${grid(2,
  ex('Example 3 · Equal SP Profit/Loss (GATE XL 2024)', r`<p>Two items are sold at the same price: one at $10\%$ profit, the other at $10\%$ loss. Find overall profit or loss %.</p><p><b>Shortcut:</b> Equal SP with $+x\%$ and $-x\%$ always gives a net loss of $\frac{x^2}{100}\% = \frac{10^2}{100}\% = 1\%$ loss.</p>`, r`Answer: $\mathbf{1\%\text{ loss}}$`),
  ex('Example 4 · Logarithms & AM–GM (GATE XL 2024)', r`<p>For $x,y\gt 0$, if $\ln\!\left(\frac{x+y}{2}\right)=\frac{1}{2}[\ln x+\ln y]$, find $\frac{x}{y}+\frac{y}{x}$.</p><p><b>Shortcut:</b> Exponentiate both sides: $\frac{x+y}{2}=\sqrt{xy} \implies (\sqrt{x}-\sqrt{y})^2=0 \implies x=y$. Therefore $\frac{x}{y}+\frac{y}{x}=1+1=2$.</p>`, r`Answer: $\mathbf{2}$`),
)}
${grid(2,
  ex('Example 5 · 2-Set Venn Counting (GATE XL 2024)', r`<p>Among $10{,}000$ students, $1{,}500$ like neither core nor other branches. Core is $\frac{1}{4}$ of other; $500$ like both. Find those who like core.</p><p><b>Shortcut:</b> $n(C\cup O)=10000-1500=8500$. Let $n(C)=x$, then $n(O)=4x$. By inclusion–exclusion: $x+4x-500=8500 \implies 5x=9000 \implies x=1800$.</p>`, r`Answer: $\mathbf{1{,}800}$`),
  ex('Example 6 · Difference Series & Stairs (GATE XL 2023/24)', r`<p>Find $x$ in the sequence $6, 9, 14, x, 30, 41$. Also find $F(5)$ for climbing 5 stairs taking 1 or 2 steps.</p><p><b>Shortcut:</b> Differences are $+3,+5,\ldots,+11$ (odd numbers): $x=14+7=21$ (check: $21+9=30$). Stairs follow Fibonacci: $F(1)=1,F(2)=2,F(3)=3,F(4)=5,F(5)=8$.</p>`, r`Answer: $x=\mathbf{21}$, $F(5)=\mathbf{8}$`),
)}

${h3(8, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Convert units immediately: $\text{km/h}\times\frac{5}{18}=\text{m/s}$; prices to <b>CP per unit</b> before applying alligation.`,
  r`Equal SP with $+x\%,-x\% \implies \mathbf{x^2/100\%}$ loss; equal distances at $v_1,v_2 \implies S_{\text{avg}}=\frac{2v_1v_2}{v_1+v_2}$.`,
  r`Time–Work: let Total Work $= \mathrm{LCM}(\text{times})$; handle alternate-day remainders step by step.`,
  r`Mensuration: check CSA vs TSA vs Volume; remember $(3,4,5),(5,12,13),(8,15,17)$ and $h=2A/b$.`,
  r`Log & Series: $\ln\frac{x+y}{2}=\frac{1}{2}(\ln x+\ln y)\implies x=y$; always test first/second differences and Fibonacci recurrences.`,
])}
{{CTA}}`
