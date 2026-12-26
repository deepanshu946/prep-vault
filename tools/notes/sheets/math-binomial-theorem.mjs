// JEE Main Mathematics Ch 05: Binomial Theorem
// Build and lint: node tools/notes/build_sheet.mjs math/binomial-theorem --dpi 70
import { C, F, bento, box, grid, h3, span } from '../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-binomial-theorem.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A compact, high-scoring algebra chapter: positive integral expansions, general and middle terms, greatest coefficient vs greatest term, generating-function sums, modular remainders, surd conjugate pairing, and rational or multinomial term counts.',
  refs: ['NCERT XI · Binomial Theorem'],
  scope: 'expansion & general term · middle & greatest term · coefficient sums · remainders & divisibility · surd integral parts · rational & multinomial terms.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Low (~1 Q / shift)'],
  ['PYQ Split', '22 MCQ · 17 Numerical (2019/24/25)'],
  ['Hot Focus', 'Constant term · Σf(r)Cᵣ · mod m'],
  ['Syllabus', 'NTA Unit 5 (Positive index)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Everything stems from the general term Tᵣ₊₁: substitute x=±1 for sums, compare consecutive terms for the peak, and reduce modulo m for remainders.')}

${h3(1, 'Expansion, General Term & Middle Term')}
${C(r`<p>For a positive integer $n\in\mathbb{N}$, the binomial expansion has exactly <b>$n+1$ terms</b> with symmetric coefficients $C_r=\binom{n}{r}=\binom{n}{n-r}$. Always index terms carefully: $T_{r+1}$ carries $\binom{n}{r}$, not $T_r$.</p>`)}
${DEF('Binomial Coefficient & Pascal Rule', r`$\binom{n}{r}=\dfrac{n!}{r!(n-r)!}$ counts $r$-subsets of $n$ items; symmetry $\binom{n}{r}=\binom{n}{n-r}$ and Pascal rule $\binom{n}{r}+\binom{n}{r-1}=\binom{n+1}{r}$.`)}
${bento(
  span(7, F('Binomial Theorem & General Term', r`$(x+y)^n=\sum_{r=0}^{n}\binom{n}{r}x^{n-r}y^r,\quad T_{r+1}=\binom{n}{r}x^{n-r}y^r$`, r`for $(x-y)^n$, insert $(-1)^r$`)),
  span(5, F('r-th Term from the End', r`$T_{r\text{ from end}}=T_{n-r+2\text{ from start}}$`, r`same as $T_r$ of $(y+x)^n$`)),
  span(6, F('Middle Term(s)', r`$n\text{ even: }T_{\frac{n}{2}+1}\ |\ n\text{ odd: }T_{\frac{n+1}{2}},T_{\frac{n+3}{2}}$`)),
  span(6, F('Multinomial Term Count', r`$(x_1+\dots+x_k)^n\to\binom{n+k-1}{k-1}\text{ terms}$`)),
)}
${grid(2,
  NCERT(r`<p>Consecutive ratio: $\frac{\binom{n}{r}}{\binom{n}{r-1}}=\frac{n-r+1}{r}$. If $\binom{n}{r-1},\binom{n}{r},\binom{n}{r+1}$ are in AP, $n^2-(4r+1)n+4r^2-2=0$.</p>`),
  box('trap', 'Trap — Off-by-One', r`<p><b>$T_{r+1}$</b> carries $\binom{n}{r}$ (5th term: $r=4$). In $(a-\frac{1}{x})^n$, keep $(-1)^r$ in the coeff. “Term” includes $x$; “coefficient” does not.</p>`),
)}
${GALLERY('Pascal’s Triangle & Coefficient Symmetry', G.pascalTriangle, G.coeffSymmetryPlot)}

${h3(2, 'Greatest Coefficient & Greatest Term')}
${C(r`<p>The <b>greatest binomial coefficient</b> depends only on $n$ and sits at the middle. The <b>greatest term</b> in $(1+x)^n$ depends on both $n$ and $x$, peaking where the consecutive-term ratio crosses $1$.</p>`)}
${bento(
  span(5, F('Greatest Coefficient', r`$n\text{ even: }\binom{n}{n/2}\quad|\quad n\text{ odd: }\binom{n}{(n\pm 1)/2}$`, r`depends only on $n$`)),
  span(7, F('Greatest Term of (1 + x)ⁿ (x > 0)', r`$\dfrac{T_{r+1}}{T_r}=\dfrac{n-r+1}{r}\,x \implies r=\left\lfloor\dfrac{(n+1)x}{1+x}\right\rfloor$`, r`if $\frac{(n+1)x}{1+x}=k\in\mathbb{Z}$, then $T_k$ and $T_{k+1}$ tie`)),
)}
${SPLIT(G.greatestTermPlot, [
  STEPS('Finding the Greatest Term in (a + bx)ⁿ', [
    r`Factor out $|a|^n$ to get $|a|^n\left(1+\left|\tfrac{b}{a}x\right|\right)^n$.`,
    r`Set $u=\left|\tfrac{b}{a}x\right|\gt 0$ and compute $m=\dfrac{(n+1)u}{1+u}$.`,
    r`If $m\notin\mathbb{Z}$, greatest term is $T_{\lfloor m\rfloor+1}$. If $m\in\mathbb{Z}$, $T_m$ and $T_{m+1}$ tie.`,
  ]),
  box('trap', 'Trap — Coefficient vs Term', r`<p>Do not confuse greatest <b>coefficient</b> (binomial $\binom{n}{r}$ only) with greatest <b>term</b> (includes $x^r$ and constants). For negative $x$, compare $|T_{r+1}|/|T_r|$.</p>`),
].join(''), 58)}
${box('key', 'Key Idea — Equal Consecutive Terms', r`<p>If $T_r=T_{r+1}$ in $(1+x)^n$, then $\frac{n-r+1}{r}x=1$, giving an immediate linear equation for $n$ or $x$. When $m=\frac{(n+1)x}{1+x}$ is an integer, <b>both</b> $T_m$ and $T_{m+1}$ share the peak.</p>`)}

<!--pb-->
${h3(3, 'Sums of Binomial Coefficients (Cᵣ = ⁿCᵣ)')}
${C(r`<p>Most coefficient-sum problems are solved in one line by choosing the right operation on $(1+x)^n$: substitute $x=\pm 1$, differentiate, integrate, or multiply two expansions and match a coefficient.</p>`)}
${MATRIX('Master Table of Binomial Coefficient Sums',
  ['Sum Identity', 'Generating Trick', 'Closed-Form Value'],
  [
    [r`$\sum C_r$, $\sum(-1)^r C_r$`, r`Put $x=1$ and $x=-1$ in $(1+x)^n$`, r`$2^n$, and $0$ (even $=$ odd $=2^{n-1}$)`],
    [r`$\sum rC_r$`, r`Diff. $(1+x)^n$, put $x=1$`, r`$n\,2^{n-1}$`],
    [r`$\sum r^2C_r$`, r`$r^2=r(r-1)+r$; diff. twice`, r`$n(n+1)\,2^{n-2}$`],
    [r`$\sum C_r/(r+1)$`, r`Integrate $(1+x)^n$ on $[0,1]$`, r`$(2^{n+1}-1)/(n+1)$`],
    [r`$\sum C_r^2$, $\sum C_rC_{r+k}$`, r`Coeff. of $x^n$ in $(1+x)^{2n}$`, r`$\binom{2n}{n}$, $\binom{2n}{n+k}$`],
    [r`$\sum rC_r^2$`, r`$rC_r=n\binom{n-1}{r-1}$ + Vandermonde`, r`$n\binom{2n-1}{n-1}$`],
    [r`$\sum(-1)^rC_r^2$`, r`Coeff. of $x^n$ in $(1-x^2)^n$`, r`$0$ ($n$ odd), $(-1)^{n/2}\binom{n}{n/2}$ ($n$ even)`],
    [r`$\sum_{r=k}^{m}\binom{r}{k}$`, r`Hockey-stick (Pascal’s rule)`, r`$\binom{m+1}{k+1}$`],
  ],
)}
${bento(
  span(7, F('Polynomial & GP Series', r`$\sum\text{coeffs}=f(1);\quad \text{even part}=\tfrac{f(1)+f(-1)}{2}$`, r`$\sum_{k=0}^n x^k(1+x)^{n-k}=(1+x)^{n+1}-x^{n+1}$`)),
  span(5, F('AGP Sum in t = 1 + x', r`$\sum_{k=1}^{n}k\,t^k=\frac{t(1-t^n)}{(1-t)^2}-\frac{n t^{n+1}}{1-t}$`)),
)}
${box('key', 'Key Idea — Quadratic Weighting & Bounds', r`<p>Split $\sum(\alpha r^2+\beta r+\gamma)C_r$ into the three standard sums (e.g. $\sum(4r^2+2r+1)C_r = 2^n(n+1)^2$). Check if the sum starts at $r=0$ or $r=1$.</p>`)}

${h3(4, 'Remainders, Surd Integral Parts & Rational Terms')}
${GALLERY('Modular Reduction & Conjugate Pairing', G.modFlow, G.surdConjugate)}
${bento(
  span(6, F('Remainder / Divisibility Rule', r`$a=km\pm 1 \implies a^n\equiv (\pm 1)^n\pmod{m}$`)),
  span(6, F('Rational Terms in (a¹/ᵖ + b¹/ᑫ)ⁿ', r`Need $p\mid(n-r)$ and $q\mid r$, $0\le r\le n$`)),
)}
${grid(2,
  STEPS('Integral Part of (a + √b)ⁿ (0 < a − √b < 1)', [
    r`Set $I+f=(a+\sqrt{b})^n$, $f'=(a-\sqrt{b})^n\in(0,1)$.`,
    r`Add: odd $\sqrt{b}$ terms cancel $\to$ even $I+f+f'$.`,
    r`Since $0\lt f+f'\lt 2$, $f+f'=1\implies I$ is <b>odd</b>.`,
  ]),
  DIMCHK('Quick Sanity Checks', [
    r`Remainder $0\le r\lt m$ (shift negative results by $+m$).`,
    r`Mod-7 powers: $2^3\equiv 1$, $4^3\equiv 1$, $8\equiv 1$, $25\equiv 4$.`,
    r`Check if $a,b$ share a prime base in $(a^{1/p}+b^{1/q})^n$.`,
  ]),
)}

<!--pb-->
${h3(5, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Constant Term in Product (JEE Main 2024)', r`<p>If the constant term in $(1+2x-3x^3)\left(\tfrac{3}{2}x^2-\tfrac{1}{3x}\right)^9$ is $p$, find $108p$.</p><p><b>Solution:</b> General term of $\left(\tfrac{3}{2}x^2-\tfrac{1}{3x}\right)^9$ is $T_{r+1}=\binom{9}{r}(\tfrac{3}{2})^{9-r}(-\tfrac{1}{3})^r x^{18-3r}$. Match powers $0, -1, -3$ from the front factor:</p><p>• $18-3r=0\implies r=6$: $\binom{9}{6}\frac{3^3}{2^3}\frac{1}{3^6}=\frac{84}{8\cdot 27}=\frac{7}{18}$.<br>• $18-3r=-1$: non-integer $r$ (no contribution).<br>• $18-3r=-3\implies r=7$: $(-3)\binom{9}{7}\frac{3^2}{2^2}(-\frac{1}{3^7})=\frac{3\cdot 36}{4\cdot 243}=\frac{1}{9}$.</p><p>So $p=\frac{7}{18}+\frac{1}{9}=\frac{1}{2}$.</p>`, r`Answer: $108p = 108\cdot\tfrac{1}{2} = \mathbf{54}$`),
  ex('Example 2 · Coefficient Sums (JEE Main 2024)', r`<p>Let $\alpha=\sum_{r=0}^{n}(4r^2+2r+1)\binom{n}{r}$ and $\beta=\left(\sum_{r=0}^{n}\frac{\binom{n}{r}}{r+1}\right)+\frac{1}{n+1}$. If $140\lt\frac{2\alpha}{\beta}\lt 281$, find $n$.</p><p><b>Solution:</b> Split $\alpha$ using standard sums:</p><p>$\alpha=4n(n+1)2^{n-2}+2n2^{n-1}+2^n=2^n[(n^2+n)+n+1]=2^n(n+1)^2$.</p><p>For $\beta$: $\beta=\frac{2^{n+1}-1}{n+1}+\frac{1}{n+1}=\frac{2^{n+1}}{n+1}$.</p><p>Hence $\frac{2\alpha}{\beta}=\frac{2\cdot 2^n(n+1)^2}{2^{n+1}/(n+1)}=(n+1)^3$. Testing $140\lt(n+1)^3\lt 281$ gives $(n+1)^3=6^3=216$.</p>`, r`Answer: $n = \mathbf{5}$`),
)}
${grid(2,
  ex('Example 3 · AGP in (1 + x)ᵏ (JEE Main 2024)', r`<p>Let $S(x)=(1+x)+2(1+x)^2+\dots+60(1+x)^{60}$ ($x\neq 0$). If $60^2 S(60)=a\cdot b^b+b$ ($a,b\in\mathbb{N}$), find $a+b$.</p><p><b>Solution:</b> Put $t=1+x$ and use the AGP formula:</p><p>$S(x)=\dfrac{t(1-t^{60})}{(1-t)^2}-\dfrac{60\,t^{61}}{1-t}$. Since $1-t=-x$,</p><p>$x^2 S(x)=t(1-t^{60})+60x\,t^{61}=t+t^{61}(60x-1)$.</p><p>At $x=60$, $t=61$ and $60(60)-1=3599$, so $60^2 S(60)=3599\cdot 61^{61}+61$. Thus $a=3599$, $b=61$.</p>`, r`Answer: $a+b = 3599+61 = \mathbf{3660}$`),
  ex('Example 4 · Remainder & Surd Part (JEE Main 2026)', r`<p><b>Statement I:</b> $25^{13}+2^{11}+8^{13}+31^3$ is divisible by $7$.<br><b>Statement II:</b> The integral part of $(7+4\sqrt{3})^{25}$ is an odd number.</p><p><b>Solution (I):</b> Reduce mod $7$ using $2^3\equiv 1$, $4^3\equiv 1$, $8\equiv 1$, $25\equiv 4$, $31\equiv 3$:<br>• $25^{13}\equiv 4^{13}=4(4^3)^4\equiv 4$<br>• $2^{11}=2^2(2^3)^3\equiv 4$<br>• $8^{13}\equiv 1^{13}=1$<br>• $31^3\equiv 3^3=27\equiv 6$.<br>Sum $\equiv 4+4+1+6=15\equiv 1\pmod 7\neq 0$. So <b>I is False</b>.</p><p><b>Solution (II):</b> $7-4\sqrt{3}=\frac{1}{7+4\sqrt{3}}\in(0,1)$. By conjugate pairing, $I+f+f'$ is an even integer with $f+f'=1$, so $I$ is odd. So <b>II is True</b>.</p>`, r`Answer: <b>Statement I is False, Statement II is True</b>`),
)}

${h3(6, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Always write $T_{r+1}=\binom{n}{r}x^{n-r}y^r$; for $(x-y)^n$, include $(-1)^r$ in the coefficient.`,
  r`Greatest coefficient sits at $\lfloor n/2\rfloor$; greatest term of $(1+x)^n$ sits at $r=\lfloor (n+1)x/(1+x)\rfloor$ (tie if integer).`,
  r`Memorise the 4 workhorse sums: $\sum C_r=2^n$, $\sum rC_r=n2^{n-1}$, $\sum r^2C_r=n(n+1)2^{n-2}$, $\sum\frac{C_r}{r+1}=\frac{2^{n+1}-1}{n+1}$.`,
  r`For mod $m$ remainders, find the smallest $k$ with $a^k\equiv\pm 1\pmod m$; shift any negative result into $[0,m)$.`,
  r`Integral part of $(a+\sqrt{b})^n$ with $0\lt a-\sqrt{b}\lt 1$: pair with conjugate $(a-\sqrt{b})^n$ so $f+f'=1$ and $I$ is odd.`,
  r`Positive integral index only in JEE Main; number of terms in $(x_1+\dots+x_k)^n$ is $\binom{n+k-1}{k-1}$.`,
])}
{{CTA}}`
