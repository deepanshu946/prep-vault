// JEE Main Mathematics Ch 04: Permutations & Combinations
// Build and lint: node tools/notes/build_sheet.mjs math/permutations-combinations --dpi 70
import { C, F, bento, box, grid, h3, span } from '../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS } from '../blocks.mjs'
import * as G from './figs/math-permutations-combinations.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'The toolkit of JEE counting: fundamental principle of counting, restricted and circular arrangements, selections and divisors, stars-and-bars distributions, derangements, and geometry/path counts.',
  refs: ['NCERT XI · Permutations and Combinations'],
  scope: 'FPC · P(n,r) & C(n,r) · identical & circular arrangements · selections, divisors & Legendre · distribution & derangements · geometry & lattice paths.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Low–Med (~1 Q / shift)'],
  ['PYQ Split', '100% Counting (40 tagged + 22 in ’26)'],
  ['Format', '65% MCQ · 35% Numerical'],
  ['Syllabus', 'NTA Unit 4 (NCERT XI)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'First ask: does order matter? Then check repetition, identical items, circular symmetry, and box/object labels.')}

${h3(1, 'Fundamental Principle, P(n, r) & C(n, r)')}
${C(r`<p><b>Permutations</b> count ordered arrangements; <b>combinations</b> count unordered selections. Every arrangement equals a selection followed by ordering: $ {}^nP_r = r!\,{}^nC_r$.</p>`)}
${DEF('Addition vs Multiplication Principle', r`If task A happens in $m$ ways and task B in $n$ ways: <b>A AND B</b> (sequential) $\implies m\times n$ ways; <b>A OR B</b> (mutually exclusive) $\implies m+n$ ways.`)}
${SPLIT(G.pascalFig, [
  F('Permutations & Combinations', r`$ {}^nP_r=\dfrac{n!}{(n-r)!},\quad {}^nC_r=\binom{n}{r}=\dfrac{n!}{r!(n-r)!}$`, r`repetition: $n^r$ · symmetry: $\binom{n}{x}=\binom{n}{y}\Rightarrow x=y$ or $x+y=n$`),
  F('Pascal & Absorption Identities', r`$\binom{n}{r}+\binom{n}{r-1}=\binom{n+1}{r},\quad \binom{n}{r}=\dfrac{n}{r}\binom{n-1}{r-1}$`),
  F('Identical Objects (Multinomial)', r`$\text{Ways}=\dfrac{n!}{p!\,q!\,r!}$`, r`MISSISSIPPI (11: 4I, 4S, 2P) $\to 34650$`),
].join(''), 72)}
${box('trap', 'Trap — Leading Zero & Digit Count', r`<p>An $n$-digit number <b>cannot start with 0</b>. Fix the first digit from $\{1,\dots,9\}$ first, then fill the rest. Always check whether endpoints like “between 100 and 1000” are included.</p>`)}

${h3(2, 'Restricted Arrangements, Circular & Word Rank')}
${C(r`<p>Place the most <b>restricted objects first</b> (fixed ends, vowels, even places). Use the <b>string/block</b> method for “always together” and the <b>gap</b> method for “never together”.</p>`)}
${GALLERY('Visualizing Restrictions & Circular Symmetry', G.gapStringMethod, G.circularPerm)}
${bento(
  span(6, F('Always Together (String Method)', r`$\text{Ways}=(n-k+1)!\cdot k!$`, r`glue $k$ items into 1 block, then permute inside`)),
  span(6, F('Never Together (Gap Method)', r`$\text{Ways}=(n-k)!\cdot{}^{n-k+1}P_k$`, r`arrange the other $(n-k)$ first, pick $k$ gaps`)),
  span(6, F('Round Table (Distinct Seats)', r`$\text{Ways}=(n-1)!$`, r`no fixed reference; clockwise $\neq$ anticlockwise`)),
  span(6, F('Necklace / Garland (Flip Allowed)', r`$\text{Ways}=\dfrac{(n-1)!}{2}\quad (n\ge 3)$`, r`clockwise $=$ anticlockwise; numbered seats are linear $n!$`)),
)}
${grid(2,
  STEPS('Dictionary Rank of a Word (e.g. SACHIN → 601)', [
    r`List letters alphabetically; move left to right through the target word.`,
    r`At each slot, count remaining letters <b>smaller</b> than the current letter, multiply by $(\text{remaining})!$ (divide by repeats! if any).`,
    r`Sum all contributions and add <b>1</b> (for the word itself).`,
  ]),
  box('trap', 'Trap — Identical vs Numbered Seats', r`<p>$(n-1)!$ applies <b>only</b> when circular seats are indistinguishable. Chairs numbered $1\dots n$ around a table are arranged in $n!$ linear ways. Necklace division by 2 holds only for $n\ge 3$.</p>`),
)}

${h3(3, 'Selections, Divisors & Legendre’s Formula')}
${C(r`<p>When selecting from distinct or identical groups, count <b>choices per type</b> independently and subtract the empty selection if “at least one” is required.</p>`)}
${bento(
  span(6, F('At Least One (Distinct)', r`$\text{Non-empty}=2^n-1$`, r`each item: pick or skip`)),
  span(6, F('At Least One (Identical Groups)', r`$\text{Non-empty}=(p+1)(q+1)(r+1)-1$`, r`from $p,q,r$ alike; pick $0\dots p$ of type 1`)),
  span(6, F('Divisors of N = p₁ᵃ¹ p₂ᵃ² ⋯', r`$\tau(N)=\prod(a_i+1),\quad \sigma(N)=\prod\dfrac{p_i^{a_i+1}-1}{p_i-1}$`, r`360 ($2^3 3^2 5^1$): $\tau=24$; 12 ($2^2 3^1$): $\sigma=28$`)),
  span(6, F('Exponent of Prime p in n! (Legendre)', r`$v_p(n!)=\sum_{k\ge 1}\left\lfloor\dfrac{n}{p^k}\right\rfloor$`, r`in $100!$: $v_2=50+25+12+6+3+1=97$`)),
)}
${grid(2,
  STEPS('r-Letter Words from Repeated Letters', [
    r`Split into exclusive <b>multiplicity patterns</b> (e.g. all distinct; 1 pair + 2 distinct; 2 pairs; 3 alike + 1).`,
    r`For each pattern: <b>choose</b> letters first, then <b>arrange</b> using $\dfrac{r!}{\text{repeats}!}$, and sum.`,
  ]),
  box('key', 'Key Idea — “At Least” Committees', r`<p>Always split into mutually exclusive cases or use <b>Total − Complement</b>. Never “pick 1 mandatory, then pick any from the rest”—that <b>double counts</b> overlapping teams.</p>`),
)}

${h3(4, 'Distribution, Grouping & Derangements')}
${C(r`<p>Before picking a formula, classify both <b>objects</b> and <b>boxes</b> as identical or distinct, and check whether empty boxes are allowed.</p>`)}
${MATRIX('The 2 × 2 Distribution Matrix',
  ['Objects / Boxes', 'Distinct Boxes (r)', 'Identical Boxes (r)'],
  [
    ['<b>Identical (n)</b><br><small>empty ok / none empty</small>', r`$\binom{n+r-1}{r-1}\ \Big/\ \binom{n-1}{r-1}$<br><small>stars &amp; bars</small>`, r`Integer partitions $p_{\le r}(n)$<br><small>enumerate by case</small>`],
    ['<b>Distinct (n)</b><br><small>empty ok / none empty</small>', r`$r^n\ \Big/\ \sum_{k=0}^{r}(-1)^k\binom{r}{k}(r-k)^n$<br><small>none empty = onto maps</small>`, r`Stirling $S(n,r)$ or sum<br><small>count unlabelled groups</small>`],
  ],
)}
${NCERT(r`<p><b>Quick Cell Test:</b> Swapping two items changes the outcome $\implies$ objects are <b>distinct</b> (people, named books). Swapping two boxes changes who gets what $\implies$ boxes are <b>distinct</b> (children, labelled bins). Identical-into-identical has no closed form—list partitions manually (e.g. $5$ balls into $\le 3$ identical bins: $5,\,4+1,\,3+2,\,3+1+1,\,2+2+1 \to 5$ ways).</p>`)}
${F('Onto Maps & Restricted-Choice Benchmarks', r`$\text{Onto }(m\to 2)=2^m-2,\quad \text{Onto }(4\to 3)=36,\quad \text{Onto }(5\to 3)=150$`, r`matches “distinct objects into distinct boxes, none empty”`)}
${GALLERY('Stars & Bars and Derangements', G.starsAndBars, G.derangementFig)}
${bento(
  span(6, F('Stars & Bars with Bounds', r`$x_1+\dots+x_r=n,\ x_i\ge k \implies \binom{n-kr+r-1}{r-1}$`, r`subtract lower bounds first; for upper bounds, use inclusion–exclusion`)),
  span(6, F('Terms in Multinomial Expansion', r`$(x_1+x_2+\dots+x_r)^n \text{ has } \binom{n+r-1}{r-1}\text{ terms}$`, r`same count as non-negative integer solutions`)),
  span(6, F('Division into Groups', r`$\text{Unequal: }\dfrac{n!}{p!\,q!\,s!}\quad|\quad k\text{ equal of size }m:\dfrac{(km)!}{(m!)^k\,k!}$`, r`6 into 3 pairs: $15$; multiply by $k!$ if handed to $k$ distinct people`)),
  span(6, F('Derangements (No Fixed Points)', r`$D_n=n!\sum_{k=0}^{n}\dfrac{(-1)^k}{k!}=(n-1)(D_{n-1}+D_{n-2})$`, r`memorize: $D_1=0,\ D_2=1,\ D_3=2,\ D_4=9,\ D_5=44$`)),
)}
${box('trap', 'Trap — Language & Equal Groups', r`<p>Unlabelled equal groups always divide by $k!$ to kill group order. Also watch exam wording: in JEE Main 2025 (24 Jan S1, Q25), “3-digit numbers divisible by 2 and 3, <b>not divisible by 4 and 9</b>” gave key <b>125</b> = multiples of 6 minus multiples of 36 (i.e. not divisible by <i>both</i>, not “by neither”).</p>`)}

${h3(5, 'Geometry Counting, Lattice Paths & Stories')}
${SPLIT(G.latticePaths, [
  F('Lines & Triangles (n pts, m collinear)', r`$\text{Lines}=\binom{n}{2}-\binom{m}{2}+1,\quad \Delta=\binom{n}{3}-\binom{m}{3}$`),
  F('Diagonals & Chessboard Rectangles', r`$\text{Diagonals}=\binom{n}{2}-n;\quad \text{Rects }n\times n=\binom{n+1}{2}^2$`, r`$8\times 8$ chessboard: $36^2 = 1296$ rectangles`),
  F('Lattice Paths & Max Intersections', r`$\text{Paths}=\binom{m+n}{m};\quad n\text{ lines}:\binom{n}{2};\ n\text{ circles}:2\binom{n}{2}$`),
].join(''), 72)}
${grid(2,
  box('key', 'Series “First to Win k” Shortcut', r`<p>Player A wins the series in game $k+j$ ($0\le j\le k-1$) in $\binom{k-1+j}{j}$ ways. First to 5: $\sum_{j=0}^{4}\binom{4+j}{j}=\binom{9}{4}=\mathbf{126}$.</p>`),
  box('key', 'Lift / Floor Pattern', r`<p>Choose which people leave together, then assign distinct floors in order. E.g. 9 people leaving as $(4,5)$ across 10 floors: $\binom{9}{4}\cdot 10\cdot 9 = \mathbf{11340}$.</p>`),
)}

${h3(6, 'Worked Examples (PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Distribution with Lower Bounds (JEE Main 2024)', r`<p>Find ways to distribute 21 identical apples among 3 children so each gets at least 2.</p><p><b>Thought process:</b> Give 2 apples to each child first (6 used). Remaining $21-6=15$ identical apples go to 3 distinct children with $x_i\ge 0$. Stars &amp; bars: $\binom{15+3-1}{3-1}=\binom{17}{2}=\frac{17\times 16}{2}$.</p>`, r`Answer: $\mathbf{136}$`),
  ex('Example 2 · Digit Sum with Upper Bound (JEE Main 2024)', r`<p>Count integers between 100 and 1000 with digit sum 14.</p><p><b>Thought process:</b> Let digits be $a,b,c$ with $a\ge 1$, $b,c\ge 0$, $a+b+c=14$. Set $a'=a-1\ge 0$: $a'+b+c=13$ gives $\binom{15}{2}=105$. Subtract violators ($a\ge 10$, $b\ge 10$, or $c\ge 10$): $a'\ge 9\Rightarrow \binom{6}{2}=15$; $b\ge 10\Rightarrow \binom{5}{2}=10$; $c\ge 10\Rightarrow \binom{5}{2}=10$. Total $=105-(15+10+10)$.</p>`, r`Answer: $\mathbf{70}$`),
)}
${grid(2,
  ex('Example 3 · 4-Letter Words from DISTRIBUTION (JEE Main 2024)', r`<p>Count 4-letter words formed using letters of <b>DISTRIBUTION</b>.</p><p><b>Thought process:</b> Letters: <b>I×3, T×2</b>, and 7 singles (D,S,R,B,U,O,N) — 9 distinct kinds. Split by repetition pattern:<br>• 4 distinct: $\binom{9}{4}\cdot 4!=126\cdot 24=3024$<br>• 1 pair + 2 distinct: $\binom{2}{1}\binom{8}{2}\cdot\frac{4!}{2!}=2\cdot 28\cdot 12=672$<br>• 2 pairs: $\binom{2}{2}\cdot\frac{4!}{2!2!}=6$<br>• 3 alike + 1 distinct: $\binom{1}{1}\binom{8}{1}\cdot\frac{4!}{3!}=32$.</p>`, r`Answer: $3024+672+6+32=\mathbf{3734}$`),
  ex('Example 4 · Minimum Multiplicity Words (JEE Main 2025)', r`<p>Count 6-letter words from <b>MATHS</b> where every used letter appears at least twice.</p><p><b>Thought process:</b> 5 distinct letters. Valid partitions of 6 with parts $\ge 2$:<br>• (6): $\binom{5}{1}\cdot 1 = 5$<br>• (4, 2): $5\cdot 4\cdot\frac{6!}{4!2!}=20\cdot 15=300$<br>• (3, 3): $\binom{5}{2}\cdot\frac{6!}{3!3!}=10\cdot 20=200$<br>• (2, 2, 2): $\binom{5}{3}\cdot\frac{6!}{2!2!2!}=10\cdot 90=900$.</p>`, r`Answer: $5+300+200+900=\mathbf{1405}$`),
)}

${h3(7, 'Last-Minute Checklist')}
${grid(2,
  DIMCHK('Sanity Checks Before Boxing Answers', [
    r`Check whether <b>order matters</b> ($P$ vs $C$) and whether <b>0 can lead</b>.`,
    r`Check <b>identical vs distinct</b> for BOTH objects and boxes.`,
    r`For equal groups, did you divide by $k!$? For necklace, is $n\ge 3$?`,
    r`Verify integer upper bounds (e.g. digits $\le 9$) via inclusion–exclusion.`,
  ]),
  PTS('Must-Memorize Benchmarks', [
    r`MISSISSIPPI $=34650$; SACHIN rank $=601$; 360 has $24$ divisors.`,
    r`$100!$: power of $2$ is $97$; $8\times 8$ chessboard has $1296$ rectangles.`,
    r`Derangements: $D_1=0,\ D_2=1,\ D_3=2,\ D_4=9,\ D_5=44$.`,
    r`6 items into 3 unlabelled pairs $=15$; onto $4\to 3$ maps $=36$.`,
  ]),
)}
{{CTA}}`
