// GATE XL General Aptitude Ch 02: Logical & Analytical Reasoning (apt/reasoning, theme 'indigo')
// Build and lint: node tools/notes/build_sheet.mjs apt/reasoning --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/apt-reasoning.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete GATE General Aptitude reasoning toolkit: deductive logic and syllogisms, analytical puzzles (seating, blood relations, clocks, calendars, directions), data interpretation, spatial aptitude (cubes, paper folding, mirrors), and flowchart/cryptarithmetic tracing.',
  refs: ['GATE XL General Aptitude Official Syllabus', 'PYQs 2016–2026 (34 tagged questions)'],
  scope: 'logic · syllogisms & statements · seating & blood relations · directions · clocks & calendars · data interpretation · spatial cubes & folding · algorithms & flowcharts.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (3–4 Qs / paper in GA)'],
  ['PYQ Split', 'Logic 32% · Spatial 32% · Puzzles 18% · DI 18%'],
  ['Format', '97% MCQ · 3% NAT (34 PYQs, 2016–2026)'],
  ['Syllabus', 'GATE XL General Aptitude — Reasoning'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Translate verbal constraints into diagrams (Venns, trees, nets, charts) before eliminating options.')}

${h3(1, 'Deductive Logic, Syllogisms & Statements')}
${C(r`<p><b>Deductive logic</b> tests whether a conclusion <em>must</em> follow from given premises—never bring outside world knowledge. Always test a conclusion by trying to draw a <b>counterexample Venn diagram</b>.</p>`)}
${G.syllogismVenns}
${MATRIX('Syllogism Conversion & Quick Rules',
  ['Statement', 'Valid Conversion', 'Complement / Note'],
  [
    ['<b>All A are B</b>', r`Some B are A`, r`Does <em>not</em> imply All B are A or Some A are not B`],
    ['<b>No A is B</b>', r`No B is A`, r`Implies Some A are not B & Some B are not A`],
    ['<b>Some A are B</b>', r`Some B are A`, r`At least one element in $A\cap B$ (possibly all)`],
    ['<b>Some A are not B</b>', r`<em>No standard conversion</em>`, r`Does <em>not</em> imply Some B are not A`],
  ],
)}
${bento(
  span(6, DEF('Conditionals & Contrapositive', r`$P\to Q \equiv \neg Q\to \neg P$ (<b>contrapositive</b>, always valid). The converse ($Q\to P$) and inverse ($\neg P\to \neg Q$) are <em>not</em> implied by $P\to Q$.`)),
  span(6, DEF('De Morgan & Quantifier Negation', r`$\neg(P\land Q)\equiv \neg P\lor\neg Q$; $\neg(P\lor Q)\equiv \neg P\land\neg Q$.<br>Negation of “All A are B” is “Some A are not B”.`)),
  span(6, F('Order & Ranking Inequalities', r`Chain $A\gt B$, $B\gt C \implies A\gt C$`, r`List distinct variables vertically from largest to smallest; pin fixed bounds first`)),
  span(6, F('Either–Or Complementary Pair', r`Some A are B + No A is B`, r`If neither follows alone &amp; both share exact terms, check Either I or II`)),
)}
${grid(2,
  STEPS('Statements, Assumptions & Conclusions', [
    r`<b>Assumption:</b> an unstated premise the author takes for granted for the statement to make sense.`,
    r`<b>Negation test:</b> negate the option; if the original statement collapses, it is a valid assumption.`,
    r`<b>Conclusion:</b> must be 100% certain from the given facts alone (reject words like <em>always, only, never</em> unless stated).`,
  ]),
  box('trap', 'Trap — Everyday Bias', r`<p>In GATE syllogisms, “Some patients with high BP have diabetes” means $\ge 1$, not “not all”. Never assume an empty region unless explicitly excluded.</p>`),
)}

${h3(2, 'Analytical Puzzles — Seating, Blood Relations & Directions')}
${C(r`<p>Spatial-verbal puzzles become mechanical once drawn with a consistent convention. Fix the <b>most constrained</b> person first, then branch outward.</p>`)}
${G.seatingBloodTree}
${bento(
  span(6, F('Circular Seating ($N$ people)', r`Angle $=360^\circ/N$; opposite $=N/2$ steps`, r`Facing IN: Left = CW, Right = ACW. Facing OUT: Left = ACW, Right = CW`)),
  span(6, F('Linear Seating (North-facing)', r`Left = West, Right = East`, r`Ends are positions $1$ and $N$. For South-facing, swap Left and Right`)),
  span(6, F('Direction Sense (Pythagoras)', r`Net $d=\sqrt{(\Delta x)^2+(\Delta y)^2}$`, r`Always track $(x,y)$ coordinates; 1 right turn $= -90^\circ$ (CW), 1 left $= +90^\circ$`)),
  span(6, F('Shadow Rule (Sun)', r`Morning (East): shadow points West`, r`Evening (West): shadow points East. At 12 noon: minimal/no lateral shadow`)),
)}
${grid(2,
  STEPS('Solving Blood Relation Chains', [
    r`Break compound phrases (“my mother’s only son’s wife”) from <b>right to left</b> or from the speaker outward.`,
    r`Draw squares for males, circles for females, double-bar ($=$) for spouses, horizontal bar ($-$) for siblings.`,
    r`Watch <b>“only son”</b> (may still have daughters!) vs <b>“only child”</b>.`,
  ]),
  box('key', 'Key Idea — Adjacent Swap & Graph Puzzles', r`<p>Minimum adjacent swaps to rearrange a string equals the count of <b>inversions</b> (pairs out of order with matching letters matched left-to-right). For guard/vertex-cover puzzles, greedily pick the highest-degree junction and verify every edge is covered.</p>`),
)}

${h3(3, 'Clocks, Calendars & Counting Rules')}
${C(r`<p>Clock and calendar questions reduce to modular arithmetic. Memorize the exact angular speeds and odd-day counts to solve them in under 30 seconds.</p>`)}
${bento(
  span(6, F('Clock Angle Between Hands ($H:M$)', r`$\theta = \left|30H - \tfrac{11}{2}M\right|$`, r`Minute hand: $6^\circ$/min; Hour hand: $0.5^\circ$/min; relative speed $=5.5^\circ$/min`)),
  span(6, F('Special Clock Alignments (12 h / 24 h)', r`Coincide ($0^\circ$): $11/22$ &nbsp;|&nbsp; Opposite ($180^\circ$): $11/22$`, r`Right angle ($90^\circ$): $22/44$ times. Exact coincide every $65\tfrac{5}{11}$ min`)),
  span(6, F('Calendar Odd Days', r`Normal year (365 d): $1$ odd day &nbsp;|&nbsp; Leap (366 d): $2$`, r`Leap year: div by $4$, except centuries must be div by $400$ (1900 no, 2000 yes)`)),
  span(6, F('Century Odd Days (Modulo 7)', r`100 yr: $5$ &nbsp;|&nbsp; 200 yr: $3$ &nbsp;|&nbsp; 300 yr: $1$ &nbsp;|&nbsp; 400 yr: $0$`, r`Day code: Sun=0, Mon=1, Tue=2, Wed=3, Thu=4, Fri=5, Sat=6`)),
)}
${MATRIX('Quick Clock & Calendar Reference',
  ['Quantity', 'Formula / Value', 'Exam Shortcut'],
  [
    ['<b>Hands coincide</b> after $H$ o’clock', r`$M = \frac{60}{11}H$ min`, r`e.g. between 3 & 4: $180/11 = 16\tfrac{4}{11}$ min past 3`],
    ['<b>Reflex angle</b>', r`$360^\circ - \theta$ (if $\theta \lt 180^\circ$)`, r`Always check if question asks acute or reflex`],
    ['<b>Fast/slow clock</b>', r`True time $= \text{Clock} \times \frac{\text{total}}{\text{total}\pm\text{gain/loss}}$`, r`Compare against a standard 24-hour interval`],
    ['<b>Same calendar year</b>', r`Add $6$ (after leap) or $11$ yr`, r`Leap year repeats after $28$ yr (within same century)`],
  ],
)}

${h3(4, 'Data Interpretation — Tables, Bars, Lines & Pies')}
${C(r`<p><b>Data Interpretation (DI)</b> rewards estimation and ratio comparison over exact long division. Always read axis units, legends, and base years before calculating.</p>`)}
${G.diChartTypes}
${bento(
  span(6, F('Percentage Change & Base', r`$\%\,\Delta = \dfrac{\text{New}-\text{Old}}{\text{Old}}\times 100\%$`, r`Denominator is ALWAYS the reference (“than”, “over”, “from”) value`)),
  span(6, F('Percentage Points vs %', r`$40\% \to 50\%$ is $+10$ pp, $+25\%$ relative`, r`Never confuse absolute pp difference with relative % growth`)),
  span(6, F('Pie Chart Conversion', r`$1\% = 3.6^\circ \iff \theta^\circ = \dfrac{\text{Part}}{\text{Total}}\times 360^\circ$`, r`Quarter circle $=90^\circ=25\%$; semicircle $=180^\circ=50\%$`)),
  span(6, F('Successive % & CAGR', r`Net $= a+b+\dfrac{ab}{100}$; $\text{CAGR}=\left(\tfrac{V_f}{V_i}\right)^{1/n}-1$`, r`For $+x\%$ then $-x\%$, net change is always $-x^2/100\%$`)),
)}
${grid(2,
  DIMCHK('DI Speed & Accuracy Checks', [
    r`<b>Fraction-to-% table:</b> $\tfrac{1}{6}=16.67\%$, $\tfrac{1}{7}=14.29\%$, $\tfrac{1}{8}=12.5\%$, $\tfrac{1}{9}=11.11\%$, $\tfrac{1}{11}=9.09\%$.`,
    r`<b>Cross-multiply ratios:</b> to compare $\tfrac{a}{b}$ vs $\tfrac{c}{d}$, compare $ad$ vs $bc$ (zero division needed).`,
    r`<b>Word-to-equation DI:</b> translate “twice V plus Y is 50” into $2V+Y=50$ and eliminate variables cleanly.`,
  ]),
  box('trap', 'Trap — Weighted Average', r`<p>The average of two group averages is <em>not</em> their simple mean unless the groups have equal size. Always compute $\frac{n_1\bar{x}_1+n_2\bar{x}_2}{n_1+n_2}$.</p>`),
)}

<!--pb-->
${h3(5, 'Spatial Aptitude — Cubes, Paper Folding & Mirrors')}
${C(r`<p>Spatial aptitude accounts for <b>~32% of GATE XL reasoning PYQs</b>. Avoid mentally rotating complex shapes blindly—label corners or edges and track opposite pairs systematically.</p>`)}
${G.spatialCubeFold}
${MATRIX('Cube Painting & Cutting (n × n × n from n−1 cuts per axis)',
  ['Painted Faces', 'Location on Cube', 'Count Formula (if n ≥ 2)', 'Example (n = 3, 27 small cubes)'],
  [
    ['<b>3 faces painted</b>', 'Corners (vertices)', r`$8$ (always constant)`, r`$8$`],
    ['<b>2 faces painted</b>', 'Edges (excluding corners)', r`$12(n-2)$`, r`$12$`],
    ['<b>1 face painted</b>', 'Face centers', r`$6(n-2)^2$`, r`$6$`],
    ['<b>0 faces painted</b>', 'Interior core', r`$(n-2)^3$`, r`$1$`],
  ],
)}
${bento(
  span(6, F('Minimum Straight Cuts ($P$ Pieces)', r`$\min (a+b+c-3)$ for $a\cdot b\cdot c=P$`, r`For $8=2\times 2\times 2$ equal cubes: $1+1+1=3$ cuts`)),
  span(6, F('Mirror vs Water Images', r`Mirror (vertical axis): L ↔ R, T/B fixed`, r`Water (horizontal axis): T ↔ B, L/R fixed. Clock mirror: $11{:}60 - T$`)),
  span(6, F('2D Tile Sequences', r`Track rotation ($90^\circ$ CW/ACW) + shading parity`, r`Separate independent features (dot position, line count, color flip)`)),
  span(6, F('Paper Folding & Punching', r`Unfold in <b>reverse order</b> of folds`, r`Each fold doubles the hole count unless punched on a fold line`)),
)}
${box('tip', 'Tip — Checking Valid 3D Cube Views from a Net', r`<p>1. Find all <b>3 opposite pairs</b> first (skip one square in a straight line). 2. Eliminate any option showing an opposite pair simultaneously. 3. For remaining options, check the <b>cyclic clockwise order</b> of three adjacent faces around a shared vertex.</p>`)}

${h3(6, 'Algorithms, Flowcharts & Cryptarithmetic')}
${C(r`<p>Even with fewer direct PYQs in recent XL sets, algorithmic reasoning appears in the official GATE GA syllabus. Trace every variable in a compact <b>iteration table</b> rather than in your head.</p>`)}
${bento(
  span(6, DEF('Flowchart Symbols', r`<b>Oval:</b> Start/Stop &nbsp;|&nbsp; <b>Parallelogram:</b> Input/Output &nbsp;|&nbsp; <b>Rectangle:</b> Process/Assignment &nbsp;|&nbsp; <b>Diamond:</b> Decision (Yes/No branch).`)),
  span(6, DEF('Trace Table Method', r`Create columns for loop index $i$, accumulators, and condition boolean. Update row-by-row until the exit condition turns <b>False</b>. Watch off-by-one ($ \lt $ vs $\le$).`)),
  span(12, F('Cryptarithmetic Rules (e.g., SEND + MORE = MONEY)', r`Each letter = distinct digit $0\dots 9$ &nbsp;|&nbsp; Leading digits $\neq 0$ &nbsp;|&nbsp; Max carry of adding two digits + 1 is $1$`, r`Column-wise modulo 10 equations + parity checks eliminate branches instantly (e.g., M = 1 in SEND+MORE=MONEY)`)),
)}
${grid(2,
  STEPS('Quick Loop Complexity & Output Check', [
    r`Identify the <b>update rule</b> ($i{+}{=}1$, $i{*}{=}2$, or $i{/}{=}2$).`,
    r`Check whether the print/return is <b>inside</b> or <b>outside</b> the loop.`,
    r`For nested loops, test $n=2, 3$ to spot closed-form sums (e.g. $n(n+1)/2$).`,
  ]),
  box('trap', 'Trap — Integer Division & Modulo', r`<p>In pseudocode, integer division truncates: $7/2 = 3$. Modulo gives the remainder: $7 \bmod 2 = 1$. Always verify the condition on the <b>final</b> boundary value.</p>`),
)}

${h3(7, 'Worked Examples (GATE GA PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Age Ordering (GATE XL 2026)', r`<p>Four people P, Q, R, S have different ages. P: “I am younger than S.” Q: “I am neither the youngest nor the oldest.” R: “P is older than me.” Who is the youngest?</p><p><b>Thought process:</b> From P and R, we get the strict chain $S  \gt  P  \gt  R$. Since Q is neither the youngest nor the oldest, Q must lie strictly between S and R. Thus $R$ is strictly younger than P, S, and Q.</p>`, r`Answer: <b>R</b>`),
  ex('Example 2 · Distinct Digit Inequalities (GATE XL 2025)', r`<p>A 5-digit number $PQRST$ uses distinct integers $\{1,2,3,4,5\}$ with $P \lt Q$, $S \gt P \gt T$, and $R \lt T$. Find $P$.</p><p><b>Thought process:</b> Chain the inequalities: $R  \lt  T  \lt  P$. Also $Q  \gt  P$ and $S  \gt  P$. So exactly <b>two</b> digits ($R, T$) are smaller than $P$, and <b>two</b> digits ($Q, S$) are larger than $P$. The median of $\{1,2,3,4,5\}$ is $3$.</p>`, r`Answer: $P = \mathbf{3}$`),
)}
${grid(2,
  ex('Example 3 · Linear System DI (GATE XL 2025)', r`<p>A bag has V, Y, R, G balls with: (i) $Y+2V=50$, (ii) $V+G=50$, (iii) $Y+R=50$, (iv) $V+2R=50$. Compare the counts.</p><p><b>Thought process:</b> From (i) and (iii): $Y+2V=Y+R \implies R=2V$. Substitute into (iv): $V+4V=50 \implies V=10$. Then $R=20$, $Y=50-20=30$, and $G=50-10=40$. Strictly ordered: $V  \lt  R  \lt  Y  \lt  G$.</p>`, r`Answer: $V=10,\ R=20,\ Y=30,\ G=40$`),
  ex('Example 4 · Minimum Cube Cuts (GATE XL 2024)', r`<p>A cube is to be cut into 8 pieces of equal size and shape using straight cuts that go all the way through. Find the minimum number of cuts.</p><p><b>Thought process:</b> To factor $8 = a\cdot b\cdot c$ with minimal $(a-1)+(b-1)+(c-1)$, choose $a=b=c=2$. One cut along each of the 3 mutually perpendicular axes halves the cube along length, width, and height: $1+1+1=3$ cuts.</p>`, r`Answer: <b>3 cuts</b>`),
)}
${grid(2,
  ex('Example 5 · Clock Angle (Classic GATE GA)', r`<p>Find the smaller angle between the hour and minute hands of a clock at $3{:}40$.</p><p><b>Thought process:</b> Use $\theta = |30H - \frac{11}{2}M|$ with $H=3$ and $M=40$: $\theta = |90 - 220| = 130^\circ$. Since $130^\circ  \lt  180^\circ$, it is already the smaller angle.</p>`, r`Answer: $\mathbf{130^\circ}$`),
  ex('Example 6 · DI Percentage Change (Classic GATE GA)', r`<p>From the chart in Section 4, Revenue grows from ₹40 lakh (2021) to ₹75 lakh (2025), while Cost grows from ₹30 lakh to ₹48 lakh. Find the percentage growth in Profit.</p><p><b>Thought process:</b> Profit in 2021 $= 40-30 = 10$. Profit in 2025 $= 75-48 = 27$. Growth $= \frac{27-10}{10}\times 100\% = 170\%$.</p>`, r`Answer: $\mathbf{+170\%}$`),
)}

${h3(8, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`Syllogisms: test every conclusion with a <b>counterexample Venn</b>; contrapositive $\neg Q\to\neg P$ is valid, converse is not.`,
  r`Circular seating: facing IN $\Rightarrow$ Left = CW; facing OUT $\Rightarrow$ Left = ACW. Track blood relations with $\square$ (M), $\circ$ (F), $=$ (spouse).`,
  r`Clocks: $\theta=|30H-\tfrac{11}{2}M|$; hands coincide/opposite 11 times in 12 h, right-angled 22 times. Calendars: leap yr = 2 odd days.`,
  r`DI: base of % change is always the reference value; $1\%=3.6^\circ$ in pie charts; compare ratios via cross-multiplication.`,
  r`Spatial: alternate squares in a cube net are opposite and never touch in 3D; painted $n^3$ cube has 8 (3-face), $12(n-2)$ (2-face), $6(n-2)^2$ (1-face).`,
])}
{{CTA}}`
