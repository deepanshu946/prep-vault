// GATE CS: Digital Logic (cs/digital-logic)
// Build and lint: node tools/notes/build_sheet.mjs cs/digital-logic --exam gate_cs --dpi 70
import { C, F, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, DIMCHK, GALLERY, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/cs-digital-logic.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete last-minute revision guide for GATE CS Digital Logic: number representation & IEEE 754 floating-point, Boolean algebra & K-map minimization, combinational circuits (adders, CLA, MUX, decoders, hazards), and sequential circuits (flip-flops, FSMs, counters, shift registers & timing).',
  refs: ['GATE CS Official Syllabus (Digital Logic)', 'Morris Mano — Digital Design', 'GATE CS PYQs 2010–2026 (112 tagged questions)'],
  scope: 'number representation & IEEE 754 · Boolean algebra & K-maps · combinational circuits · sequential circuits, FSMs & timing.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'High (112 PYQs, 2010–2026)'],
  ['Subtopic Split', 'Boolean 34% · Number Rep 29% · Seq 21% · Comb 15%'],
  ['Format', '65% MCQ (73) · 22% NAT (25) · 13% MSQ (14)'],
  ['Textbooks', 'Morris Mano · Patterson & Hennessy (IEEE 754)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every GATE Digital Logic problem chains from binary encoding and Boolean laws into combinational datapaths, flip-flop state machines, and clock timing constraints.')}

${h3(1, 'Number Representation & Base Systems')}
${C(r`<p>Master radix conversions, complements, and signed integer ranges. In GATE CS, <b>two’s complement overflow</b> and <b>IEEE 754 single-precision hex conversion</b> are tested almost every single year (33 PYQs).</p>`)}
${bento(
  span(6, F('Positional Radix Value', r`$(d_{n-1}\cdots d_0 . d_{-1}\cdots d_{-m})_r = \sum_{i=-m}^{n-1} d_i\,r^i$`, r`digit constraint: $0 \le d_i \lt r$ for every valid digit`)),
  span(6, F('Diminished Radix & Radix Complement', r`$(r-1)\text{'s} = (r^n-1)-N,\qquad r\text{'s} = r^n - N$`, r`2's comp $= \text{1's comp} + 1$; flip bits right of first $1$`)),
  span(6, F('Unsigned & Signed $n$-bit Ranges', r`Unsigned: $[0,\ 2^n-1]$<br>2's comp: $[-2^{n-1},\ 2^{n-1}-1]$`, r`Sign-mag & 1's comp: $[-(2^{n-1}-1),\ 2^{n-1}-1]$ (two zeros)`)),
  span(6, F('2\'s Complement Overflow Rules', r`$V = C_n \oplus C_{n-1}$`, r`equivalently: same-sign addends produce opposite-sign sum`)),
)}
${MATRIX('Comparison of $n$-bit Signed Integer Representations',
  ['Representation', 'Range', 'Zero(s)', 'Negation Rule', 'Key Property'],
  [
    ['<b>Sign–Magnitude</b>', r`$[-(2^{n-1}-1),\ 2^{n-1}-1]$`, r`Two ($+0,-0$)`, 'Flip MSB only', 'Simple multiply/divide'],
    ['<b>1\'s Complement</b>', r`$[-(2^{n-1}-1),\ 2^{n-1}-1]$`, r`Two ($+0,-0$)`, 'Bitwise NOT all bits', 'End-around carry on add'],
    ['<b>2\'s Complement</b>', r`$[-2^{n-1},\ 2^{n-1}-1]$`, 'Unique ($0$)', 'Invert bits + $1$', 'No end-around carry; asymmetric'],
    ['<b>Excess-$K$ (Biased)</b>', r`$[-K,\ 2^n-1-K]$`, 'Unique', 'Encode $x + K$', 'Used in IEEE 754 exponents'],
  ],
)}
${grid(2,
  DEF('Sign Extension', r`To widen a signed <b>2’s complement</b> number from $n$ to $m$ bits ($m>n$), replicate the MSB (sign bit) $m-n$ times. For unsigned numbers, zero-extend with leading $0$s.`),
  box('trap', 'Trap — Asymmetric 2\'s Complement Negation', r`<p>In $n$-bit 2’s complement, $-(-2^{n-1}) = -2^{n-1}$ (overflow!). For 4-bit ($[-8,7]$), negating $1000_2 = -8$ returns $1000_2$ again.</p>`),
)}

${h3(2, 'IEEE 754 Floating-Point & Binary Codes')}
${C(r`<p>IEEE 754 encodes real numbers in sign–exponent–mantissa form so hardware can compare magnitudes as unsigned integers (for same sign).</p>`)}
${MAP('IEEE 754 32-bit Single Precision Bit Layout', G.ieee754Layout, 'Bias is 127 for single precision (8-bit E) and 1023 for double precision (11-bit E).')}
${MATRIX('IEEE 754 Special & Normal Exponent Cases (Single Precision, Bias = 127)',
  ['Exponent Bits $E$', 'Fraction Bits $F$', 'Meaning', 'Value Formula'],
  [
    ['$E = 0$', '$F = 0$', 'Signed Zero', r`$(-1)^S \times 0$`],
    ['$E = 0$', '$F \ne 0$', 'Subnormal (Denormalized)', r`$(-1)^S \times (0.F)_2 \times 2^{-126}$`],
    [r`$1 \le E \le 254$`, r`Any $F$`, 'Normalized', r`$(-1)^S \times (1.F)_2 \times 2^{E-127}$`],
    [r`$E = 255$`, r`$F = 0$`, r`Infinity ($\pm\infty$)`, r`$(-1)^S \times \infty$`],
    ['$E = 255$', '$F \\ne 0$', 'Not-a-Number (invalid)', 'Invalid op ($0/0,\\ \\infty-\\infty$)'],
  ],
)}
${bento(
  span(6, F('Double Precision (64-bit) Format', r`$S=1,\quad E=11\ (\text{bias }1023),\quad F=52$`, r`value $=(-1)^S(1.F)_2\times 2^{E-1023}$; ~15–17 decimal digits`)),
  span(6, F('Binary Codes: Gray, BCD & Excess-3', r`$G_i = B_{i+1}\oplus B_i,\qquad B_i = B_{i+1}\oplus G_i$`, r`BCD uses $0000\text{–}1001$; Excess-3 is self-complementing`)),
)}
${grid(2,
  STEPS('Hex → Decimal (IEEE 754 Single)', [
    r`Expand each hex digit to 4 bits; split as $1 \mid 8 \mid 23$ bits.`,
    r`Read sign $S$, exponent $E$ (decimal), and fraction $F$.`,
    r`Compute $(-1)^S \times (1 + F) \times 2^{E-127}$ for normalized numbers.`,
  ]),
  box('key', 'Key Idea — Floating-Point Addition Alignment', r`<p>To add $X+Y$ in IEEE 754, shift the <b>smaller-exponent</b> mantissa right by $|E_X - E_Y|$, add/subtract aligned significands, then normalize and round (default: <i>round to nearest, ties to even</i>).</p>`),
)}

${h3(3, 'Boolean Algebra, Laws & Canonical Forms')}
${C(r`<p>Boolean algebra is the highest-frequency GATE CS subtopic (38 PYQs). Know duality, De Morgan’s theorem, consensus elimination, and functional completeness cold.</p>`)}
${bento(
  span(6, F('De Morgan\'s Theorems', r`$\overline{A + B} = \bar{A}\cdot\bar{B},\qquad \overline{A\cdot B} = \bar{A} + \bar{B}$`, r`complement of SOP $\leftrightarrow$ dual POS with complemented literals`)),
  span(6, F('Absorption & Distributive Laws', r`$A + AB = A,\qquad A + \bar{A}B = A + B$` + '<br>' + r`$A + BC = (A+B)(A+C)$`, r`second distributive law holds in Boolean algebra only`)),
  span(6, F('Consensus (Redundancy) Theorem', r`$AB + \bar{A}C + BC = AB + \bar{A}C$`, r`dual: $(A+B)(\bar{A}+C)(B+C)=(A+B)(\bar{A}+C)$`)),
  span(6, F('XOR & XNOR Core Identities', r`$A\oplus B = A\bar{B}+\bar{A}B,\quad A\oplus A = 0,\quad A\oplus 1 = \bar{A}$` + '<br>' + r`$\overline{A\oplus B} = A\odot B = AB + \bar{A}\bar{B}$`, r`XOR is associative, commutative & self-inverting`)),
)}
${SPLIT(G.logicGates, [
  DEF('Principle of Duality', r`Swap $+\leftrightarrow\cdot$ and $0\leftrightarrow 1$ (leave variables unchanged). Every valid Boolean identity has a valid dual.`),
  DEF('Self-Dual Functions', r`$f(x_1,\dots,x_n) = \overline{f(\bar{x}_1,\dots,\bar{x}_n)}$. For $n$ variables, there are exactly $2^{2^{n-1}}$ self-dual functions (and they always have $2^{n-1}$ minterms).`),
].join(''), 66)}
${MATRIX('Functional Completeness & Counting Boolean Functions ($n$ variables)',
  ['Property / Gate Set', 'Formula / Fact', 'Key Exam Trap'],
  [
    ['Total $n$-var Boolean functions', r`$2^{2^n}$`, r`For $n=2$: $16$; $n=3$: $256$; $n=4$: $65536$`],
    ['Neutral functions (equal 0s & 1s)', r`$\binom{2^n}{2^{n-1}}$`, 'Every self-dual function is neutral (converse false)'],
    ['Universal gates (2-input)', 'NAND, NOR only', 'Need 1,2,3 NANDs for NOT, AND, OR; 4 for XOR'],
    ['Complete sets with constants', r`$\{\text{AND},\text{NOT}\},\ \{\text{OR},\text{NOT}\},\ \{2:1\text{ MUX}\}$`, r`$\{\text{AND},\text{OR}\}$ alone is monotonic (incomplete)`],
    ['Minterms & Maxterms', r`$\sum m(S) = \prod M(U\setminus S)$`, r`$\overline{\sum m(S)} = \sum m(U\setminus S)$`],
  ],
)}

${h3(4, 'Karnaugh Maps (K-Maps) & Minimization')}
${C(r`<p>K-maps arrange minterms in <b>Gray-code order</b> ($00,01,11,10$) so adjacent cells differ in exactly 1 bit, allowing visual cancellation of variables.</p>`)}
${SPLIT(G.kmap4Var, [
  STEPS('Minimal SOP via K-Map', [
    r`Plot all $1$s (minterms) and $X$s (don't-cares).`,
    r`Identify all <b>Prime Implicants (PIs)</b>: largest groups of $2^k$ adjacent $1$s/$X$s (edges and corners wrap around).`,
    r`Circle <b>Essential PIs (EPIs)</b> first — each covers at least one $1$ covered by no other PI.`,
    r`Cover remaining uncovered $1$s with the fewest/largest remaining PIs. Multiple minimal SOPs occur in cyclic maps.`,
  ]),
  box('trap', 'Trap — Multiple Minimal SOPs & Don\'t-Cares', r`<p>Don't-cares ($d$) may be treated as $1$ to enlarge groups, but you <b>never</b> have to cover a don't-care alone. Also, a cyclic K-map (no EPIs) yields <b>more than one</b> minimal SOP — watch out for MSQ questions!</p>`),
].join(''), 66)}
${grid(2,
  DEF('SOP vs POS Minimization', r`To find minimal <b>POS</b>, group the <b>$0$s</b> (maxterms) on the K-map and complement each product term via De Morgan’s law. Minimal SOP and minimal POS need <i>not</i> have the same literal count.`),
  DIMCHK('Quick Minimization Sanity Checks', [
    r`A group of $2^k$ cells in an $n$-var K-map produces a term with $n - k$ literals.`,
    r`A $2\times 2$ quad eliminates 2 variables; a $4\times 2$ octet eliminates 3 variables.`,
    r`Verify your simplified term covers every given minterm and zero non-minterms.`,
  ]),
)}

${h3(5, 'Combinational Circuits: Adders, Subtractors & Comparators')}
${C(r`<p>Combinational outputs depend <b>strictly on present inputs</b> (zero memory). Focus on gate counts, propagation delays, and cascading formulas.</p>`)}
${SPLIT(G.halfAdder, [
  F('Half Adder (HA)', r`$S = A\oplus B,\qquad C = AB$`, r`2 gates: 1 XOR + 1 AND`),
  F('Full Adder (FA)', r`$S = A\oplus B\oplus C_{\text{in}}$` + '<br>' + r`$C_{\text{out}} = AB + C_{\text{in}}(A\oplus B)$`, r`needs 2 HAs + 1 OR gate`),
  F('Half & Full Subtractor', r`$D = A\oplus B\oplus B_{\text{in}}$` + '<br>' + r`$B_{\text{out}} = \bar{A}B + B_{\text{in}}\overline{(A\oplus B)}$`, r`same structure with $\bar{A}$ on borrow terms`),
].join(''), 64)}
${bento(
  span(6, F('Carry-Lookahead Adder (CLA)', r`$G_i = A_i B_i,\quad P_i = A_i\oplus B_i$` + '<br>' + r`$C_{i+1} = G_i + P_i C_i$`, r`eliminates ripple delay; $O(\log n)$ tree delay`)),
  span(6, F('Ripple-Carry Adder (RCA) Delay', r`$T_{\text{RCA}} = (n-1)t_{\text{carry}} + \max(t_{\text{carry}}, t_{\text{sum}})$`, r`linear $O(n)$ delay because $C_i$ ripples sequentially`)),
  span(6, F("Binary 2's Comp Adder-Subtractor", r`Add: $M=0 \implies A+B$` + '<br>' + r`Sub: $M=1 \implies A+\bar{B}+1$`, r`XOR each $B_i$ with $M$; set $C_0 = M$`)),
  span(6, F('Magnitude Comparator (1-bit)', r`$A>B:\ A\bar{B},\quad A<B:\ \bar{A}B,\quad A=B:\ A\odot B$`, r`for $n$-bit: check MSB equality downward`)),
)}
${grid(2,
  NCERT(r`<p><b>Carry-Lookahead Expansion:</b> $C_1 = G_0 + P_0 C_0$; $C_2 = G_1 + P_1 G_0 + P_1 P_0 C_0$; $C_3 = G_2 + P_2 G_1 + P_2 P_1 G_0 + P_2 P_1 P_0 C_0$. All carries compute in <b>2 gate levels</b> (AND-OR) after $G_i, P_i$ are ready.</p>`),
  box('key', 'Key Idea — BCD Adder Correction', r`<p>Add two BCD digits in binary. If the sum is $S > 9$ or carry $C = 1$ (i.e., $K = C_{\text{out}} + S_3 S_2 + S_3 S_1 = 1$), add $0110_2$ ($6$) to correct into valid BCD.</p>`),
)}

${h3(6, 'MUX, Demux, Decoders, Encoders & Hazards')}
${C(r`<p>Multiplexers and decoders act as <b>universal combinational building blocks</b>. GATE loves cascading a decoder into a MUX or asking which Boolean function a $4:1$ MUX implements.</p>`)}
${MAP('Cascaded 2:4 Active-High Decoder → 4:1 Multiplexer', G.decoderMux, 'Because only one decoder output D_k is 1 at a time, Y = 1 iff the MUX select (S1,S0) matches the active decoder line (A,B).')}
${MATRIX('Core Combinational Building Blocks',
  ['Block', 'Inputs → Outputs', 'Key Implementation Formula / Fact'],
  [
    ['<b>$2^n:1$ MUX</b>', r`$2^n$ data, $n$ select $\to 1$`, r`Implements <b>any</b> $(n+1)$-var function (using $1$ var + $0,1$ on inputs)`],
    ['<b>$1:2^n$ DEMUX</b>', r`$1$ data, $n$ select $\to 2^n$`, 'Identical to $n:2^n$ decoder with data on Enable pin'],
    ['<b>$n:2^n$ Decoder</b>', r`$n$ in $\to 2^n$ minterms`, r`Realizes any $n$-var SOP by OR-ing selected minterms`],
    ['<b>$2^n:n$ Priority Encoder</b>', r`$2^n$ in $\to n$ code + $V$`, 'Outputs index of highest-priority active input; $V=1$ if any active'],
    ['<b>Parity Generator</b>', r`$n$ bits $\to$ 1 parity bit`, r`Even parity: $P = b_0\oplus b_1\oplus\cdots\oplus b_{n-1}$`],
  ],
)}
${grid(2,
  DEF('Shannon Expansion Theorem', r`For any Boolean function: $F(x, y_1,\dots) = \bar{x}\,F(0, y_1,\dots) + x\,F(1, y_1,\dots)$. Directly maps a function onto a $2:1$ MUX with select line $x$.`),
  VS(
    { title: 'Static-1 Hazard (SOP)', items: ['Output momentarily drops $1\to 0\to 1$', 'Occurs between adjacent $1$s in different K-map groups', '<b>Fix:</b> add redundant consensus term bridging the two groups'] },
    { title: 'Static-0 & Dynamic Hazards', items: ['Static-0: output spikes $0\to 1\to 0$ (fix in POS)', 'Dynamic: output toggles multiple times ($0\to 1\to 0\to 1$)', 'Two-level minimal SOP/POS eliminates dynamic hazards if static-free'] },
  ),
)}
${box('key', 'Key Idea — Building Large MUX from Smaller MUX', r`<p>To build an $N:1$ MUX using $K:1$ MUXes, sum $\lceil N/K \rceil + \lceil N/K^2 \rceil + \cdots$ until reaching $1$. Example: $16:1$ from $4:1$ needs $4 + 1 = 5$ MUXes; $8:1$ from $2:1$ needs $4 + 2 + 1 = 7$ MUXes.</p>`)}

${h3(7, 'Latches & Flip-Flops (Characteristic & Excitation)')}
${C(r`<p><b>Latches</b> are level-sensitive (transparent when Enable is active). <b>Flip-flops</b> are edge-triggered (sample only on rising $\uparrow$ or falling $\downarrow$ clock edge). Know every characteristic and excitation row cold (24 PYQs).</p>`)}
${MATRIX('Flip-Flop Master Table: Characteristic Equation & Excitation Table',
  ['Flip-Flop', 'Characteristic $Q(t+1)$', '$0\to 0$', '$0\to 1$', '$1\to 0$', '$1\to 1$', 'Special Behaviour'],
  [
    ['<b>SR</b>', r`$S + \bar{R}Q\quad (SR=0)$`, r`$S=0,R=X$`, r`$S=1,R=0$`, r`$S=0,R=1$`, r`$S=X,R=0$`, 'Forbidden: $S=R=1$'],
    ['<b>D</b>', r`$D$`, r`$D=0$`, r`$D=1$`, r`$D=0$`, r`$D=1$`, 'Delay / transparent sample'],
    ['<b>JK</b>', r`$J\bar{Q} + \bar{K}Q$`, r`$J=0,K=X$`, r`$J=1,K=X$`, r`$J=X,K=1$`, r`$J=X,K=0$`, 'Toggle when $J=K=1$'],
    ['<b>T</b>', r`$T\oplus Q = T\bar{Q}+\bar{T}Q$`, r`$T=0$`, r`$T=1$`, r`$T=1$`, r`$T=0$`, 'Toggle when $T=1$'],
  ],
)}
${SPLIT(G.jkStates, [
  DEF('Race-Around Condition (JK Latch)', r`When $J=K=1$ in a level-triggered JK latch and clock pulse width $t_{\text{clk}} > t_{pd}$, the output toggles uncontrollably multiple times within one pulse.`),
  PTS('Eliminating Race-Around', [
    r`Use <b>edge-triggered</b> flip-flops (samples only at $\uparrow$ or $\downarrow$ edge).`,
    r`Use <b>Master–Slave JK</b> configuration (master responds on high, slave updates on low).`,
    r`Ensure clock pulse width $t_{\text{pw}} < t_{pd}$ (impractical in modern ICs).`,
  ]),
].join(''), 62)}
${bento(
  span(6, F('FF Conversion Template', r`$Q_{\text{target}}(t+1) = Q_{\text{given}}(t+1)$`, r`express target FF inputs in terms of given inputs & $Q$`)),
  span(6, F('T from JK / D from JK / D from T', r`$J=K=T;\quad J=D,\ K=\bar{D};\quad T = D\oplus Q$`, r`verify each with excitation table in 5 seconds`)),
)}

${h3(8, 'Counters, Shift Registers & FSMs')}
${C(r`<p>Counters and shift registers are the most common sequential circuit diagrams in GATE CS. Always check whether the clock is <b>common (synchronous)</b> or <b>cascaded from $Q$/$\bar{Q}$ (ripple/asynchronous)</b>.</p>`)}
${MATRIX('Counter & Shift Register Comparison',
  ['Circuit Type', 'Clocking & States', 'Output Freq / Max Delay', 'Key Formula / Trap'],
  [
    ['<b>Ripple (Async) Up/Down</b>', r`$n$-bit, Mod-$2^n$, $Q\to\text{CLK}$`, r`$f_{\text{clk}}/2^n$; delay $= n\,t_{pd}$`, r`Decoding glitches; $\bar{Q}\to\text{CLK}$ (pos-edge) = UP`],
    ['<b>Synchronous Counter</b>', r`$n$-bit, shared CLK`, r`delay $= t_{cq} + t_{\text{gate}}$`, 'Fastest; no ripple decoding glitches'],
    ['<b>Ring Counter</b>', r`$n$ FFs, <b>$n$ states</b>`, r`$f_{\text{clk}}/n$`, r`Feedback: $D_0 = Q_{n-1}$ (needs preset $100\dots 0$)`],
    ['<b>Johnson (Twisted Ring)</b>', r`$n$ FFs, <b>$2n$ states</b>`, r`$f_{\text{clk}}/(2n)$`, r`Feedback: $D_0 = \overline{Q_{n-1}}$ (unused states $= 2^n - 2n$)`],
    ['<b>Shift Register (SISO/SIPO)</b>', r`$n$ FFs, shift per CLK`, 'Serial in $n$ clocks; parallel 1', r`Left shift $\equiv \times 2$; right shift $\equiv \div 2$`],
  ],
)}
${VS(
  { title: 'Mealy Machine', items: ['Output depends on <b>present state AND input</b>: $y = g(Q, x)$', 'Fewer states typically than equivalent Moore machine', 'Output reacts immediately (can glitch on input change)'] },
  { title: 'Moore Machine', items: ['Output depends on <b>present state ONLY</b>: $y = g(Q)$', 'Synchronous, glitch-free outputs (delayed by 1 clock)', r`Equivalence: at most $S_{\text{Mealy}}\times |\Sigma|$ states`] },
)}
${grid(2,
  DEF('Self-Starting Counter', r`A counter is <b>self-starting</b> if every unused/invalid state transitions into the main counting cycle within a finite number of clock pulses (no isolated lock-out loops).`),
  box('trap', 'Trap — Saturating Up/Down Counters', r`<p>Unlike Mod-4 wrap-around counters ($11\to 00$), a <b>saturating</b> counter clamps at $11$ when counting up and at $00$ when counting down (as tested in GATE CS 2026s1-q33).</p>`),
)}

${h3(9, 'Sequential Timing Constraints & Clock Skew')}
${C(r`<p>Modern GATE CS questions test setup/hold timing violations and maximum operating frequency $f_{\max}$ across cascaded flip-flops with combinational logic and clock skew.</p>`)}
${MAP('Flip-Flop Setup, Hold & Clock-to-Q Timing Window', G.timingWaveform, 'Data D must stay strictly stable from t_su before the active clock edge until t_h after it.')}
${bento(
  span(6, F('Setup Constraint (Max Frequency)', r`$T_{\text{clk}} \ge t_{cq,\max} + t_{\text{comb},\max} + t_{su} - t_{\text{skew}}$`, r`$f_{\max} = 1 / T_{\text{clk},\min}$ (positive skew helps setup)`)),
  span(6, F('Hold Constraint (Race Free)', r`$t_{cq,\min} + t_{\text{comb},\min} \ge t_h + t_{\text{skew}}$`, r`independent of $T_{\text{clk}}$; positive skew hurts hold!`)),
)}
${DERIVE('Converting State Diagram → Synchronous Circuit (D FF)', [
  [r`$\text{Count states } M \implies n = \lceil \log_2 M \rceil$`, 'minimum number of flip-flops required'],
  [r`$\text{Write } Q(t),\ x \longrightarrow Q(t+1)$`, 'build Next-State table (include saturating/reset rules)'],
  [r`$\text{For D FF: } D_i = Q_i(t+1)$`, 'for JK/T FF, fill inputs via excitation table'],
  [r`$\text{Minimize each } D_i \text{ using K-map}$`, 'include unused states as don\'t-cares ($X$) unless self-starting'],
])}

${h3(10, 'Worked Examples (GATE CS PYQ Archetypes)')}
${ex('Example 1 · IEEE 754 Single Precision Hex → Decimal (NAT · 2026s2-q31)',
  r`<p>Find the decimal value of the 32-bit IEEE 754 number <code>0xC2710000</code>.</p>
     <p><b>Thought:</b> Expand to binary: $C=1100,\ 2=0010,\ 7=0111,\ 1=0001$ (rest $0$).<br>
     Split $1\mid 8\mid 23$: $S=1$ (negative), $E = 10000100_2 = 128+4 = 132$, $F = 11100010\dots_2 = \frac{1}{2}+\frac{1}{4}+\frac{1}{8}+\frac{1}{128} = 0.8828125$.<br>
     Unbiased exponent $= E - 127 = 5$. Value $= -(1.8828125)\times 2^5 = -(32 + 16 + 8 + 4 + 0.25) = -60.25$.</p>`,
  r`$-60.25$`)}
${ex('Example 2 · 4-Bit 2\'s Complement Overflow (MSQ · 2026s2-q30)',
  r`<p>Given 4-bit 2's complement numbers $N_1=1011\ (-5),\ N_2=1101\ (-3),\ N_3=1010\ (-6),\ N_4=1001\ (-7)$, check which additions overflow the $[-8, +7]$ range.</p>
     <p><b>Thought:</b> Overflow occurs whenever sum falls outside $[-8,7]$:<br>
     $N_1+N_2 = -8$ (valid: $1000_2$) · $N_1+N_3 = -11$ (<b>overflow</b>) · $N_2+N_3 = -9$ (<b>overflow</b>) · $N_1+N_4 = -12$ (<b>overflow</b>).</p>`,
  r`Any pair summing below $-8$ overflows; $N_1+N_2 = -8$ does NOT overflow.`)}
${ex('Example 3 · 4-Variable K-Map Minimal SOP (MCQ · 2026s2-q32)',
  r`<p>Minimize $F(A,B,C,D) = \sum m(0,1,2,3,8,9,10,11)$.</p>
     <p><b>Thought:</b> Look at the binary pattern: $m_0..m_3$ have $AB=00$, and $m_8..m_{11}$ have $AB=10$, across <i>all</i> four values of $CD$. So $A, C, D$ all vary while $B$ is fixed at $0$. This forms one wrap-around octet.</p>`,
  r`Minimal SOP: $F = \bar{B}$`)}
${ex('Example 4 · Boolean Equivalence with XOR (MSQ · 2026s1-q31)',
  r`<p>Simplify $F(P,Q) = (\bar{P}+Q) \oplus (\bar{P}Q)$.</p>
     <p><b>Thought:</b> Notice $\bar{P}Q$ implies $\bar{P}+Q$. Let $A=\bar{P}+Q,\ B=\bar{P}Q$. Since $B \subseteq A$, $A\oplus B = A\bar{B} = (\bar{P}+Q)(P+\bar{Q}) = \bar{P}\bar{Q} + PQ = P\odot Q$ (XNOR)!</p>`,
  r`$F = P\odot Q = PQ + \bar{P}\bar{Q} = \overline{P\oplus Q}$`)}
${ex('Example 5 · 2:4 Decoder Cascaded into 4:1 MUX (NAT · 2026s2-q33)',
  r`<p>Inputs $A,B$ drive an active-high $2:4$ decoder whose outputs $D_0..D_3$ feed inputs $I_0..I_3$ of a $4:1$ MUX with selects $S_1,S_0$. Out of 16 combinations of $(A,B,S_1,S_0)$, how many produce $Y=1$?</p>
     <p><b>Thought:</b> $Y = D_k$ where $k = (S_1 S_0)_2$. Since $D_k = 1 \iff (AB)_2 = k$, we need $A=S_1$ and $B=S_0$. Out of 16 combinations, exactly <b>4</b> match ($00,01,10,11$). (Note: if any $D_i$ lines are inverted or permuted, count matching rows directly.)</p>`,
  r`$4$ combinations (for direct mapping $D_k \to I_k$)`)}
${ex('Example 6 · Max Clock Frequency with Setup & Skew (NAT Archetype)',
  r`<p>A synchronous pipeline has $t_{cq,\max}=2\text{ ns}$, $t_{\text{comb},\max}=6\text{ ns}$, $t_{su}=1\text{ ns}$, and positive clock skew $t_{\text{skew}}=0.5\text{ ns}$. Find $f_{\max}$.</p>
     <p><b>Thought:</b> $T_{\text{clk}} \ge 2 + 6 + 1 - 0.5 = 8.5\text{ ns} \implies f_{\max} = 1 / 8.5\text{ ns} \approx 117.65\text{ MHz}$. Always check hold: $t_{cq,\min}+t_{\text{comb},\min} \ge t_h + 0.5\text{ ns}$.</p>`,
  r`$f_{\max} \approx 117.65\text{ MHz}$`)}

${h3(11, 'Last-Minute Exam Checklist')}
${PTS('Must-Verify Before Submitting Any Digital Logic Answer', [
  r`<b>2's Complement:</b> Check MSB-to-LSB bit width; $-2^{n-1}$ is valid, $+2^{n-1}$ overflows.`,
  r`<b>IEEE 754:</b> Single bias $= 127$ (8-bit $E$, 23-bit $F$); double bias $= 1023$ (11-bit $E$, 52-bit $F$). Always check $E=0$ and $E=255$.`,
  r`<b>K-Maps:</b> Double-check Gray-code ordering ($00,01,11,10$) and wrap-around edges/corners; watch for multiple minimal SOPs in MSQs.`,
  r`<b>MUX/Decoder:</b> Confirm active-high vs active-low outputs/enables and which input is MSB vs LSB.`,
  r`<b>Counters:</b> Distinguish synchronous (shared CLK) from ripple ($Q$ or $\bar{Q}$ driving CLK) and pos-edge vs neg-edge triggering.`,
  r`<b>Timing:</b> Positive skew <b>increases</b> $f_{\max}$ (helps setup) but <b>worsens</b> hold margin.`,
  r`<b>Boolean Identities:</b> Verify with a quick 2-variable truth table test whenever unsure on MSQ options.`,
])}
{{CTA}}
`
