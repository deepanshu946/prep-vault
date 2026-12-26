// JEE Main Mathematics Ch 13: Statistics & Probability
// Build and lint: node tools/notes/build_sheet.mjs math/statistics-probability --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-statistics-probability.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'High-scoring NTA Unit 14: measures of central tendency and dispersion (population variance, SD, mean deviation, shifting/scaling, combined and corrected data), classical counting probability, conditional probability, independence, Bayes theorem, and discrete random variables.',
  refs: ['NCERT XI · Statistics; Probability', 'NCERT XII · Probability'],
  scope: 'mean, median, mode · mean deviation, variance, SD & CV · combined/corrected data · counting, addition & conditional probability · independence · total probability & Bayes · discrete random variables & binomial B(n,p).',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Medium–High (2 Qs / shift)'],
  ['PYQ Split', 'Probability 51% · Statistics 41% · Distributions 8%'],
  ['Format', 'MCQ + Numerical (scaled μ+σ²)'],
  ['Syllabus', 'NTA Unit 14 (XII Probability)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Statistics summarizes data with mean and spread; probability models uncertainty using the same mean and variance machinery.')}

${h3(1, 'Measures of Central Tendency (Grouped & Ungrouped)')}
${C(r`<p>For grouped data with class marks $x_i$, frequencies $f_i$, and total count $N=\sum f_i$, JEE uses the <b>population</b> formulas (divide by $N$, never $N-1$).</p>`)}
${bento(
  span(6, F('Arithmetic Mean & Assumed Mean', r`$\bar x=\dfrac{\sum f_ix_i}{N}=a+\dfrac{\sum f_id_i}{N}\quad (d_i=x_i-a)$`, r`first $n$ naturals: $\bar x=\frac{n+1}{2}$`)),
  span(6, F('Median (Grouped Data)', r`$M=l+\dfrac{\frac{N}{2}-C}{f}\cdot h$`, r`$l$ lower boundary, $C$ prev cum. freq, $f$ class freq, $h$ width`)),
  span(6, F('Mode (Grouped Data)', r`$\text{Mode}=l+\dfrac{f_1-f_0}{2f_1-f_0-f_2}\cdot h$`, r`$f_1$ modal class freq; $f_0,f_2$ adjacent`)),
  span(6, F('Empirical Relation', r`$\text{Mode}\approx 3\,\text{Median}-2\,\text{Mean}$`, r`for moderately skewed distributions`)),
)}
${grid(2,
  NCERT(r`<p>If classes are discontinuous (e.g. $10\text{–}19,\ 20\text{–}29$), convert to continuous boundaries ($9.5\text{–}19.5,\ 19.5\text{–}29.5$) before reading $l$ and $h$ for median or mode.</p>`),
  box('key', 'Key Idea — Minimizing Deviations', r`<p>$\sum (x_i-\bar x)=0$. The sum of squared deviations $\sum(x_i-a)^2$ is minimum at $a=\bar x$; the sum of absolute deviations $\sum|x_i-a|$ is minimum at $a=\text{Median}$.</p>`),
)}
${MATRIX('Quick Comparison — Mean vs Median vs Mode',
  ['Measure', 'Outlier Sensitivity', 'Key Algebraic Property'],
  [
    ['<b>Mean</b> $\\bar x$', 'High (uses every value)', r`$\sum(x_i-\bar x)=0$; shifts &amp; scales as $a\bar x+b$`],
    ['<b>Median</b> $M$', 'Low (middle position)', r`Minimizes $\sum|x_i-a|$; needs continuous boundaries`],
    ['<b>Mode</b>', 'Low (most frequent)', r`Roughly $3\,\text{Median}-2\,\text{Mean}$ for skewed data`],
  ],
)}

<!--pb-->
${h3(2, 'Dispersion — Mean Deviation, Variance, SD & CV')}
${C(r`<p><b>Variance</b> $\sigma^2$ measures average squared distance from the mean. <b>Standard deviation</b> $\sigma=\sqrt{\sigma^2}$ carries the same unit as the data; <b>CV</b> compares relative spread.</p>`)}
${bento(
  span(6, F('Mean Deviation (MD) about a', r`$\text{MD}(a)=\dfrac{\sum f_i|x_i-a|}{N}$`, r`$a$ is mean or median; scales by $|k|$ under $y=kx+b$`)),
  span(6, F('Variance & Standard Deviation', r`$\sigma^2=\dfrac{\sum f_i(x_i-\bar x)^2}{N}=\dfrac{\sum f_ix_i^2}{N}-\bar x^2$`, r`$\sigma=\sqrt{\sigma^2}$; first $n$ naturals: $\sigma^2=\frac{n^2-1}{12}$`)),
  span(6, F('Shift & Scale (y = ax + b)', r`$\bar y=a\bar x+b,\quad \sigma_y^2=a^2\sigma_x^2,\quad \sigma_y=|a|\sigma_x$`, r`adding $b$ leaves $\sigma^2,\sigma,\text{MD}$ unchanged`)),
  span(6, F('Coefficient of Variation (CV)', r`$\text{CV}=\dfrac{\sigma}{\bar x}\times 100$`, r`lower CV $\implies$ more consistent data`)),
  span(12, F('Combined Variance of Two Groups', r`$\bar x=\dfrac{n_1\bar x_1+n_2\bar x_2}{n_1+n_2},\quad \sigma^2=\dfrac{n_1(\sigma_1^2+d_1^2)+n_2(\sigma_2^2+d_2^2)}{n_1+n_2}\quad (d_i=\bar x_i-\bar x)$`)),
)}
${T('Worked Template — Frequency Table Layout for MD & Variance',
  ['$x_i$', '$f_i$', '$f_ix_i$', '$|x_i-\\bar x|$', '$f_i|x_i-\\bar x|$', '$f_ix_i^2$'],
  [
    ['2', '3', '6', '2', '6', '12'],
    ['4', '4', '16', '0', '0', '64'],
    ['6', '3', '18', '2', '6', '108'],
    ['<b>Sum</b>', '<b>$N=10$</b>', '<b>40 ($\\bar x=4$)</b>', '—', '<b>12 (MD $=1.2$)</b>', '<b>184 ($\\sigma^2=2.4$)</b>'],
  ],
)}
${grid(2,
  STEPS('Corrected / Missing Observation Recipe', [
    r`Always route through $\sum x$, $\sum x^2$, and $n$ — never patch $\sigma^2$ directly.`,
    r`<b>Corrected data:</b> subtract wrong $x,x^2$; add right $x,x^2$; keep $n$ unchanged.`,
    r`<b>Two missing $a,b$:</b> extract $a+b$ from $\bar x$ and $a^2+b^2$ from $\sigma^2$, then solve.`,
  ]),
  box('key', 'Shortcut — Shifted Sum of Squares', r`<p>Given $\sum(x_i+c)^2$ and $\sum(x_i-c)^2$ over $n$ items:<br><b>Subtract</b> $\to 4c\sum x_i$ (gives $\bar x$ immediately).<br><b>Add</b> $\to 2\sum x_i^2+2nc^2$ (gives $\sigma^2$ immediately).</p>`),
)}
${DEF('Population vs Sample Variance', r`JEE Main always uses <b>population variance</b> $\sigma^2=\frac{1}{N}\sum f_i(x_i-\bar x)^2$ (divide by $N$, not $N-1$). Also useful: $\sum f_ix_i^2 = N(\sigma^2+\bar x^2)$.`)}
${DIMCHK('Statistics Sanity Checks', [
  r`Variance $\sigma^2\ge 0$ always; $\sigma=0 \iff$ every observation is identical.`,
  r`$\text{MD}(\text{median})\le\text{MD}(\text{mean})\le\sigma$ for any dataset.`,
  r`Adding a constant shifts $\bar x$ only; multiplying by $a$ scales $\sigma^2$ by $a^2$ and $\sigma,\text{MD}$ by $|a|$.`,
])}

<!--pb-->
${h3(3, 'Probability — Classical, Addition & Independence')}
${C(r`<p>For equally likely outcomes in sample space $S$, $P(A)=\frac{n(A)}{n(S)}$ and $P(A')=1-P(A)$. Always fix whether draws are <b>ordered/unordered</b> and <b>with/without replacement</b> first.</p>`)}
${SPLIT(G.vennOps, [
  F('Addition Rule (2 & 3 Events)', r`$P(A\cup B)=P(A)+P(B)-P(A\cap B)$`, r`3 events: $\sum P(A)-\sum P(A\cap B)+P(A\cap B\cap C)$`),
  F('Conditional & Multiplication', r`$P(A|B)=\dfrac{P(A\cap B)}{P(B)}\implies P(A\cap B)=P(A)P(B|A)$`),
  F('At Least One (Independent)', r`$P\!\left(\bigcup A_i\right)=1-\prod(1-p_i)$`, r`PYQ: $\frac12,\frac13,\frac14,\frac18\to 1-\frac{7}{32}=\frac{25}{32}$`),
].join(''), 74)}
${MAP('Mutually Exclusive vs Independent Events', G.vennIndep, 'Exclusive events with non-zero probabilities are ALWAYS dependent — if A happens, B cannot.')}
${grid(2,
  MATRIX('Quick Event Formulas & Bounds',
    ['Event', 'Expression'],
    [
      ['Neither $A$ nor $B$', r`$P(A'\cap B')=1-P(A\cup B)$`],
      ['Exactly one of $A,B$', r`$P(A)+P(B)-2P(A\cap B)$`],
      ['Bonferroni lower bound', r`$P(A\cap B)\ge P(A)+P(B)-1$`],
      ['Strictly increasing $k$ dice', r`$\binom{6}{k}/6^k\ \ (k=3:\frac{20}{216}=\frac{5}{54})$`],
    ],
  ),
  box('trap', 'Trap — Independence Assumption', r`<p>Never assume independence from wording. Always verify $P(A\cap B)=P(A)P(B)$. If $A,B$ are independent, then $(A,B'),(A',B),(A',B')$ are also independent.</p>`),
)}

<!--pb-->
${h3(4, 'Total Probability & Bayes Theorem')}
${C(r`<p>When $E_1,E_2,\dots,E_k$ partition the sample space $S$, a two-stage experiment splits naturally into a <b>tree diagram</b>: multiply along branches, add matching outcomes.</p>`)}
${MAP('Two-Stage Probability Tree', G.bayesTree, 'Total probability sums the highlighted tips; Bayes divides one highlighted tip by that sum.')}
${bento(
  span(6, F('Law of Total Probability', r`$P(A)=\sum_{i=1}^{k}P(E_i)\,P(A|E_i)$`, r`probability of the final observed result $A$`)),
  span(6, F('Bayes Theorem (Posterior)', r`$P(E_m|A)=\dfrac{P(E_m)\,P(A|E_m)}{\sum_{i=1}^{k}P(E_i)\,P(A|E_i)}$`, r`given $A$ occurred, chance it came from cause $E_m$`)),
)}
${DEF('Partition of Sample Space', r`Events $E_1,\dots,E_k$ form a <b>partition</b> of $S$ if they are pairwise disjoint ($E_i\cap E_j=\emptyset$ for $i\neq j$), exhaustive ($\bigcup E_i=S$), and each has $P(E_i)\gt 0$.`)}
${grid(2,
  STEPS('Solving Any Bayes Story Problem', [
    r`Identify the mutually exclusive causes $E_1,\dots,E_k$ and their priors $P(E_i)$.`,
    r`Write likelihoods $P(A|E_i)$ carefully (update counts if without replacement).`,
    r`Multiply $P(E_i)P(A|E_i)$ for each branch, sum for denominator, divide target branch by sum.`,
  ]),
  box('trap', 'Trap — Consecutive Letter Counts', r`<p>In <b>“letter from KANPUR or ANANTPUR, AN visible”</b> problems, count <b>adjacent pairs</b>, not just letters! KANPUR has 5 pairs (1 AN); ANANTPUR has 7 pairs (2 ANs).</p>`),
)}

<!--pb-->
${h3(5, 'Discrete Random Variables & Binomial Distribution')}
${C(r`<p>A <b>random variable</b> $X$ assigns a real number to each outcome. Its distribution table satisfies $p_i\ge 0$ and $\sum p_i=1$.</p>`)}
${bento(
  span(6, F('Mean & Variance of Discrete X', r`$\mu=E(X)=\sum x_ip_i,\quad \sigma^2=\sum x_i^2p_i-\mu^2$`, r`always check $0\le p_i\le 1$ to reject bad roots`)),
  span(6, F('Linear Change (aX + b)', r`$E(aX+b)=aE(X)+b$<br>$\text{Var}(aX+b)=a^2\text{Var}(X)$`, r`same shift/scale law as sample variance`)),
  span(12, F('Binomial Distribution B(n, p) — Quick Reference', r`$P(X=r)=\binom{n}{r}p^rq^{n-r}\quad (q=1-p),\qquad \mu=np,\qquad \sigma^2=npq$`)),
)}
${GALLERY('Distribution Shapes: Discrete Binomial & Continuous Bell Intuition', G.binomPlot, G.bellPlot)}
${grid(2,
  DIMCHK('Probability Sanity Checks', [
    r`Every probability obeys $0\le p_i\le 1$ and $\sum p_i=1$.`,
    r`Variance $\sigma^2\ge 0$ always; if $\sum x_i^2p_i-\mu^2\lt 0$, recheck arithmetic.`,
    r`In $B(n,p)$, variance $npq$ is always strictly less than mean $np$.`,
  ]),
  box('key', 'Note — Binomial in NTA Syllabus', r`<p>Binomial distribution is recalled as trimmed from recent NTA wording (last direct PYQ hit in 2019), but keeping $P(X=r)=\binom{n}{r}p^rq^{n-r}$, $\mu=np$, $\sigma^2=npq$ ready costs almost zero effort.</p>`),
)}

${h3(6, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Combined Variance (JEE Main 2026)', r`<p>4 observations have mean $1$, variance $13$. 6 observations have mean $2$, variance $1$. Find the variance of all 10 observations.</p><p><b>Solution:</b> $\bar x=\frac{4(1)+6(2)}{10}=1.6$. Deviations: $d_1=1-1.6=-0.6$, $d_2=2-1.6=0.4$.<br>$\sigma^2=\frac{4(13+0.36)+6(1+0.16)}{10}=\frac{53.44+6.96}{10}$.</p>`, r`Answer: $\sigma^2 = \mathbf{6.04}$`),
  ex('Example 2 · Shifted Sum of Squares (JEE Main 2026)', r`<p>For 20 observations, $\sum(x_i+5)^2=2500$ and $\sum(x_i-5)^2=100$. Find $\bar x/\sigma$.</p><p><b>Solution:</b> Subtract: $20\sum x_i=2400\implies \sum x_i=120\implies \bar x=6$.<br>Add: $2\sum x_i^2+2(20)(25)=2600\implies \sum x_i^2=800$.<br>$\sigma^2=\frac{800}{20}-6^2=40-36=4\implies \sigma=2$.</p>`, r`Answer: $\bar x/\sigma = 6/2 = \mathbf{3}$`),
)}
${grid(2,
  ex('Example 3 · Double-Headed Coin (JEE Main 2026)', r`<p>A bag has $N$ fair coins and $1$ double-headed coin. One coin is picked at random and tossed. If $P(H)=\frac{9}{16}$, find $N$.</p><p><b>Solution:</b> By total probability:<br>$P(H)=\frac{N}{N+1}\cdot\frac{1}{2}+\frac{1}{N+1}\cdot 1=\frac{N+2}{2(N+1)}=\frac{9}{16}$.<br>Cross-multiply: $8(N+2)=9(N+1)\implies 8N+16=9N+9$.</p>`, r`Answer: $N = \mathbf{7}$`),
  ex('Example 4 · Bayes Envelope Letters (JEE Main 2026)', r`<p>A letter came from KANPUR or ANANTPUR (equally likely). Two consecutive letters <b>AN</b> are visible. Find $P(\text{ANANTPUR}\mid\text{AN})$.</p><p><b>Solution:</b> Adjacent pairs:<br>KANPUR (5 pairs: KA, <b>AN</b>, NP, PU, UR) $\implies P(\text{AN}|K)=\frac{1}{5}$.<br>ANANTPUR (7 pairs: <b>AN</b>, NA, <b>AN</b>, NT, TP, PU, UR) $\implies P(\text{AN}|A)=\frac{2}{7}$.<br>$P(A|\text{AN})=\frac{2/7}{1/5+2/7}=\frac{10/35}{17/35}$.</p>`, r`Answer: $\mathbf{\frac{10}{17}}$`),
)}
${grid(2,
  ex('Example 5 · Random Variable Story (JEE Main 2025)', r`<p>A coin is tossed 3 times. $X$ = number of times a tail follows a head (HT). Find $64(\mu+\sigma^2)$.</p><p><b>Solution:</b> List all 8 outcomes: HHH(0), HHT(1), HTH(1), HTT(1), THH(0), THT(1), TTH(0), TTT(0).<br>So $P(X=0)=\frac{1}{2}$, $P(X=1)=\frac{1}{2}$.<br>$\mu=\frac{1}{2}$, $E(X^2)=\frac{1}{2}$, $\sigma^2=\frac{1}{2}-\frac{1}{4}=\frac{1}{4}$.</p>`, r`Answer: $64(\frac{1}{2}+\frac{1}{4}) = \mathbf{48}$`),
  ex('Example 6 · Binomial Distribution (JEE Main 2019)', r`<p>A binomial variate $X\sim B(n,p)$ has mean $8$ and variance $4$. If $P(X\le 2)=\frac{k}{2^{16}}$, find $k$.</p><p><b>Solution:</b> $np=8$, $npq=4\implies q=\frac{1}{2}$, $p=\frac{1}{2}$, $n=16$.<br>$P(X\le 2)=\frac{\binom{16}{0}+\binom{16}{1}+\binom{16}{2}}{2^{16}}=\frac{1+16+120}{2^{16}}$.</p>`, r`Answer: $k = \mathbf{137}$`),
)}

${MATRIX('High-Frequency PYQ Traps — Do Not Lose Marks Here',
  ['Topic', 'Common Mistake', 'Correct Rule'],
  [
    ['Variance formula', r`Dividing by $N-1$ (sample form)`, r`Always divide by $N$ (population form)`],
    ['Grouped median', r`Using discontinuous limits like $10$`, r`Convert to continuous boundary $9.5$`],
    ['Event wording', r`Equating exclusive with independent`, r`Exclusive $\implies P(A\cap B)=0$ (dependent)`],
    ['Random variable $k$', r`Keeping all roots of $\sum p_i=1$`, r`Enforce $0\le p_i\le 1$ on every entry`],
  ],
)}
${h3(7, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Variance uses $\frac{1}{N}$ (population form); $\sigma^2=\frac{\sum f_ix_i^2}{N}-\bar x^2$. First $n$ naturals: mean $\frac{n+1}{2}$, var $\frac{n^2-1}{12}$.`,
  r`Under $y=ax+b$: $\bar y=a\bar x+b$, $\sigma_y^2=a^2\sigma_x^2$, $\sigma_y=|a|\sigma_x$, MD scales by $|a|$.`,
  r`For corrected/merged data, always update $\sum x$, $\sum x^2$, and $n$ — never adjust $\sigma^2$ directly.`,
  r`Mutually exclusive $\ne$ independent. Check $P(A\cap B)=P(A)P(B)$; at least one of independent events is $1-\prod(1-p_i)$.`,
  r`For Bayes, draw the tree, check adjacent pairs carefully, and verify $0\le p_i\le 1$, $\sum p_i=1$ in random-variable tables.`,
])}
{{CTA}}`
