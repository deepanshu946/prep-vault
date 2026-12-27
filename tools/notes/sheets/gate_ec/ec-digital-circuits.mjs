// GATE EC: Digital Circuits (ec/digital-circuits)
// Build and lint: node tools/notes/build_sheet.mjs ec/digital-circuits --exam gate_ec --dpi 70
import { C, F, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, DIMCHK, MAP, MATRIX, NCERT, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/ec-digital-circuits.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete last-minute revision guide for GATE EC Digital Circuits: Boolean algebra & K-map minimization, number systems & complements, combinational circuits (adders, CLA, MUX, decoders, hazards), sequential circuits (flip-flops, counters, shift registers, FSMs & timing), ADC/DAC conversion, and CMOS/TTL logic families & 555 timer.',
  refs: ['GATE EC Official Syllabus (Digital Circuits)', 'Morris Mano — Digital Design', 'GATE EC PYQs 2010–2026 (171 tagged questions)'],
  scope: 'Boolean algebra & K-maps · combinational & sequential circuits · ADC/DAC · logic families & 555 timing.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (171 PYQs, 2010–2026)'],
  ['Subtopic Split', 'Boolean 71% · Seq 15% · Comb 8% · ADC/DAC 6%'],
  ['Format', '71% MCQ (122) · 26% NAT (45) · 2% MSQ (4)'],
  ['Textbooks', 'Morris Mano · Tocci & Widmer · Millman & Halkias'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Every GATE EC Digital Circuits problem chains from Boolean minimization and binary coding into combinational blocks, flip-flop counters/FSMs, ADC/DAC converters, and CMOS/TTL logic families.')}

${h3(1, 'Number Systems, Complements & Binary Codes')}
${C(r`<p>Master radix conversions, complements, signed integer ranges, and Gray/BCD codes. GATE EC tests <b>2’s complement overflow</b> and base-conversion arithmetic directly.</p>`)}
${bento(
  span(6, F('Positional Radix Value', r`$(d_{n-1}\cdots d_0 . d_{-1}\cdots d_{-m})_r = \sum_{i=-m}^{n-1} d_i\,r^i$`, r`digit constraint: $0 \le d_i \lt r$ for every valid digit`)),
  span(6, F('Diminished Radix & Radix Complement', r`$(r-1)\text{'s} = (r^n-1)-N,\qquad r\text{'s} = r^n - N$`, r`2's comp $= \text{1's comp} + 1$; flip bits left of first $1$ from LSB`)),
  span(6, F('Unsigned & Signed $n$-bit Ranges', r`Unsigned: $[0,\ 2^n-1]$<br>2's comp: $[-2^{n-1},\ 2^{n-1}-1]$`, r`Sign-mag & 1's comp: $[-(2^{n-1}-1),\ 2^{n-1}-1]$ (two zeros)`)),
  span(6, F('2\'s Complement Overflow & Gray Code', r`$V = C_n \oplus C_{n-1}$<br>$G_i = B_{i+1}\oplus B_i,\quad B_i = B_{i+1}\oplus G_i$`, r`BCD uses $0000\text{–}1001$; Excess-3 is self-complementing`)),
)}
${MATRIX('Comparison of $n$-bit Signed Integer Representations',
  ['Representation', 'Range', 'Zero(s)', 'Negation Rule', 'Key Property'],
  [
    ['<b>Sign–Magnitude</b>', r`$[-(2^{n-1}-1),\ 2^{n-1}-1]$`, r`Two ($+0,-0$)`, 'Flip MSB only', 'Simple multiply/divide'],
    ['<b>1\'s Complement</b>', r`$[-(2^{n-1}-1),\ 2^{n-1}-1]$`, r`Two ($+0,-0$)`, 'Bitwise NOT all bits', 'End-around carry on add'],
    ['<b>2\'s Complement</b>', r`$[-2^{n-1},\ 2^{n-1}-1]$`, 'Unique ($0$)', 'Invert bits + $1$', 'No end-around carry; asymmetric'],
    ['<b>Excess-$K$ (Biased)</b>', r`$[-K,\ 2^n-1-K]$`, 'Unique', 'Encode $x + K$', 'Preserves unsigned order'],
  ],
)}
${grid(2,
  DEF('Sign Extension', r`To widen a signed <b>2’s complement</b> number from $n$ to $m$ bits ($m>n$), replicate the MSB (sign bit) $m-n$ times. For unsigned numbers, zero-extend with leading $0$s.`),
  box('trap', 'Trap — Asymmetric 2\'s Complement Negation', r`<p>In $n$-bit 2’s complement, $-(-2^{n-1}) = -2^{n-1}$ (overflow!). For 4-bit ($[-8,7]$), negating $1000_2 = -8$ returns $1000_2$ again.</p>`),
)}

${h3(2, 'Boolean Algebra, Laws & Canonical Forms')}
${C(r`<p>Boolean algebra is the <b>#1 highest-frequency GATE EC subtopic</b> (122 PYQs, 71% of the chapter). Know duality, De Morgan’s theorem, consensus elimination, majority gates, and functional completeness cold.</p>`)}
${bento(
  span(6, F('De Morgan\'s Theorems', r`$\overline{A + B} = \bar{A}\cdot\bar{B},\qquad \overline{A\cdot B} = \bar{A} + \bar{B}$`, r`complement of SOP $\leftrightarrow$ dual POS with complemented literals`)),
  span(6, F('Absorption & Distributive Laws', r`$A + AB = A,\qquad A + \bar{A}B = A + B$` + '<br>' + r`$A + BC = (A+B)(A+C)$`, r`second distributive law holds in Boolean algebra only`)),
  span(6, F('Consensus (Redundancy) Theorem', r`$AB + \bar{A}C + BC = AB + \bar{A}C$`, r`dual: $(A+B)(\bar{A}+C)(B+C)=(A+B)(\bar{A}+C)$`)),
  span(6, F('XOR & XNOR Core Identities', r`$A\oplus B = A\bar{B}+\bar{A}B,\quad A\oplus A = 0,\quad A\oplus 1 = \bar{A}$` + '<br>' + r`$\overline{A\oplus B} = A\odot B = AB + \bar{A}\bar{B}$`, r`XOR is associative, commutative & self-inverting`)),
)}
${SPLIT(G.logicGates, [
  DEF('Principle of Duality & Majority Gate', r`Swap $+\leftrightarrow\cdot$ and $0\leftrightarrow 1$ (leave variables unchanged). A 3-input <b>majority gate</b> outputs $F = XY + YZ + ZX$ (self-dual!).`),
  DEF('Self-Dual Functions', r`$f(x_1,\dots,x_n) = \overline{f(\bar{x}_1,\dots,\bar{x}_n)}$. For $n$ variables, there are $2^{2^{n-1}}$ self-dual functions (always $2^{n-1}$ minterms).`),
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

${h3(3, 'Karnaugh Maps (K-Maps) & Minimization')}
${C(r`<p>K-maps arrange minterms in <b>Gray-code order</b> ($00,01,11,10$) so adjacent cells differ in exactly 1 bit, allowing visual cancellation of variables.</p>`)}
${SPLIT(G.kmap4Var, [
  STEPS('Minimal SOP via K-Map', [
    r`Plot all $1$s (minterms) and $X$s (don't-cares).`,
    r`Identify all <b>Prime Implicants (PIs)</b>: largest groups of $2^k$ adjacent $1$s/$X$s (edges and corners wrap around).`,
    r`Circle <b>Essential PIs (EPIs)</b> first — each covers at least one $1$ covered by no other PI.`,
    r`Cover remaining uncovered $1$s with the fewest/largest remaining PIs. Multiple minimal SOPs occur in cyclic maps.`,
  ]),
  box('trap', 'Trap — Multiple Minimal SOPs & Don\'t-Cares', r`<p>Don't-cares ($d$) may be treated as $1$ to enlarge groups, but you <b>never</b> have to cover a don't-care alone. A cyclic K-map (no EPIs) yields <b>more than one</b> minimal SOP — watch out for MSQ questions!</p>`),
].join(''), 66)}
${grid(2,
  DEF('SOP vs POS Minimization', r`To find minimal <b>POS</b>, group the <b>$0$s</b> (maxterms) on the K-map and complement each product term via De Morgan’s law. Minimal SOP and minimal POS need <i>not</i> have the same literal count.`),
  DIMCHK('Quick Minimization Sanity Checks', [
    r`A group of $2^k$ cells in an $n$-var K-map produces a term with $n - k$ literals.`,
    r`A $2\times 2$ quad eliminates 2 variables; a $4\times 2$ octet eliminates 3 variables.`,
    r`Verify your simplified term covers every given minterm and zero non-minterms.`,
  ]),
)}

${h3(4, 'Combinational Circuits: Adders, Subtractors & Comparators')}
${C(r`<p>Combinational outputs depend <b>strictly on present inputs</b> (zero memory). Focus on gate counts, propagation delays, and cascading formulas.</p>`)}
${SPLIT(G.halfAdder, [
  F('Half Adder (HA)', r`$S = A\oplus B,\qquad C = AB$`, r`2 gates: 1 XOR + 1 AND`),
  F('Full Adder (FA)', r`$S = A\oplus B\oplus C_{\text{in}}$` + '<br>' + r`$C_{\text{out}} = AB + C_{\text{in}}(A\oplus B)$`, r`needs 2 HAs + 1 OR gate (note: $C_{\text{out}}$ is a majority gate!)`),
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

${h3(5, 'MUX, Demux, Decoders, Encoders & Hazards')}
${C(r`<p>Multiplexers and decoders act as <b>universal combinational building blocks</b>. GATE EC frequently asks you to read the Boolean function $f(x,y,z)$ realized by a $4:1$ MUX.</p>`)}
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

${h3(6, 'Latches & Flip-Flops (Characteristic & Excitation)')}
${C(r`<p><b>Latches</b> are level-sensitive (transparent when Enable is active). <b>Flip-flops</b> are edge-triggered (sample only on rising $\uparrow$ or falling $\downarrow$ clock edge). Know every characteristic and excitation row cold (26 sequential PYQs).</p>`)}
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

${h3(7, 'Counters, Shift Registers & FSMs')}
${C(r`<p>Counters and shift registers are classic GATE EC diagram questions. Always check whether the clock is <b>common (synchronous)</b> or <b>cascaded from $Q$/$\bar{Q}$ (ripple/asynchronous)</b>.</p>`)}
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
  box('trap', 'Trap — Counting 0 to 64 (Number of States)', r`<p>To count from $0$ to $64$ <i>inclusive</i> requires $65$ distinct states! Since $2^6 = 64 < 65 \le 128 = 2^7$, you need <b>$7$ flip-flops</b>, not $6$.</p>`),
)}

${h3(8, 'Sequential Timing Constraints & Clock Skew')}
${C(r`<p>Setup/hold timing constraints determine the maximum operating frequency $f_{\max}$ of cascaded flip-flops with combinational logic and clock skew.</p>`)}
${MAP('Flip-Flop Setup, Hold & Clock-to-Q Timing Window', G.timingWaveform, 'Data D must stay strictly stable from t_su before the active clock edge until t_h after it.')}
${bento(
  span(6, F('Setup Constraint (Max Frequency)', r`$T_{\text{clk}} \ge t_{cq,\max} + t_{\text{comb},\max} + t_{su} - t_{\text{skew}}$`, r`$f_{\max} = 1 / T_{\text{clk},\min}$ (positive skew helps setup)`)),
  span(6, F('Hold Constraint (Race Free)', r`$t_{cq,\min} + t_{\text{comb},\min} \ge t_h + t_{\text{skew}}$`, r`independent of $T_{\text{clk}}$; positive skew hurts hold!`)),
)}
${DERIVE('Converting State Diagram → Synchronous Circuit (D FF)', [
  [r`$\text{Count states } M \implies n = \lceil \log_2 M \rceil$`, 'minimum number of flip-flops required'],
  [r`$\text{Write } Q(t),\ x \longrightarrow Q(t+1)$`, 'build Next-State table (include reset rules)'],
  [r`$\text{For D FF: } D_i = Q_i(t+1)$`, 'for JK/T FF, fill inputs via excitation table'],
  [r`$\text{Minimize each } D_i \text{ using K-map}$`, 'include unused states as don\'t-cares ($X$) unless self-starting'],
])}

${h3(9, 'ADC & DAC Conversion (EC Core)')}
${C(r`<p>ADCs and DACs are a signature GATE EC topic (10 PYQs). Memorize step size $\Delta$, maximum quantization error, <b>$\text{SNR} = 6.02n + 1.76\text{ dB}$</b>, data rate $n f_s$, and comparator/conversion-time formulas for each architecture.</p>`)}
${MAP('Analog-to-Digital & Digital-to-Analog Conversion Pipeline', G.adcDacFlow, 'Nyquist sampling requires f_s ≥ 2 f_max; each quantized sample is encoded into n bits giving data rate R_b = n · f_s.')}
${bento(
  span(6, F('Resolution & Step Size ($\Delta$)', r`$\Delta = \dfrac{V_{\text{FS}}}{2^n}\quad\text{(or }\dfrac{V_{\text{FS}}}{2^n - 1}\text{)}$`, r`$n$-bit converter has $2^n$ quantization levels`)),
  span(6, F('Quantization Error & SQNR (Sine)', r`$|e_q| \le \dfrac{\Delta}{2},\qquad \sigma_q^2 = \dfrac{\Delta^2}{12}$<br>$\text{SNR}_{\max} = 6.02n + 1.76\text{ dB}$`, r`for full-scale sinusoid; $+6.02\text{ dB}$ per extra bit`)),
  span(6, F('ADC Output Data Rate & Nyquist', r`$R_b = n \cdot f_s\text{ bps},\qquad f_s \ge 2 f_{\max}$`, r`e.g. $10$-bit at $1\text{ MHz} \implies 10\text{ Mbps}$`)),
  span(6, F('DAC Output (R-2R / Weighted-R)', r`$V_{\text{out}} = V_{\text{ref}} \sum_{i=0}^{n-1} b_i\,2^{-(n-i)}$`, r`R-2R uses only 2 resistor values ($R, 2R$)`)),
)}
${MATRIX('Comparison of $n$-Bit ADC Architectures',
  ['ADC Type', 'Comparators / Hardware', 'Max Conversion Time', 'Key Trait'],
  [
    ['<b>Flash (Parallel)</b>', r`$2^n - 1$ comparators + priority enc.`, r`$1\ T_{\text{clk}}$ (fastest!)`, 'Expensive for high $n$; video/RF use'],
    ['<b>SAR (Successive Approx.)</b>', r`$1$ comp. + DAC + SAR register`, r`$n\ T_{\text{clk}}$`, 'Binary search; most common general ADC'],
    ['<b>Counter / Ramp</b>', r`$1$ comp. + DAC + counter`, r`$(2^n - 1)\ T_{\text{clk}}$ (worst)`, 'Simple; slow, signal-dependent time'],
    ['<b>Dual-Slope Integrating</b>', r`Integrator + comp. + counter`, r`$2^{n+1}\ T_{\text{clk}}$`, 'Best noise rejection (DMMs); rejects $50/60\text{ Hz}$'],
  ],
)}

${h3(10, 'Logic Families, Memory & 555 Timer')}
${C(r`<p>Know noise margins, fan-out, propagation delay, power-delay product (FOM), CMOS dynamic power, and 555 astable/monostable timing formulas.</p>`)}
${bento(
  span(6, F('Noise Margins (High & Low)', r`$\text{NM}_H = V_{OH} - V_{IH},\qquad \text{NM}_L = V_{IL} - V_{OL}$`, r`must be $> 0$; higher = better noise immunity`)),
  span(6, F('Fan-Out & Power-Delay Product', r`$\text{FO} = \min\!\left(\dfrac{I_{OH}}{I_{IH}},\ \dfrac{I_{OL}}{I_{IL}}\right)$<br>$\text{PDP} = P_{\text{avg}} \cdot t_{pd}$`, r`PDP (in Joules) is the Figure of Merit (FOM)`)),
  span(6, F('CMOS Dynamic Switching Power', r`$P_{\text{dyn}} = \alpha\,C_L\,V_{DD}^2\,f$`, r`static power $\approx 0$ (no DC path from $V_{DD}$ to GND)`)),
  span(6, F('555 Timer (Astable & Monostable)', r`Astable: $T = 0.693(R_A + 2R_B)C$<br>Mono: $T_p = 1.1\,R\,C$`, r`astable duty cycle $D = \dfrac{R_A+R_B}{R_A+2R_B} > 50\%$`)),
)}
${MATRIX('Digital Logic Families Quick Comparison',
  ['Family', 'Supply & Logic', 'Noise Margin / Power', 'Speed ($t_{pd}$)', 'Key Feature'],
  [
    ['<b>CMOS</b>', r`$3\text{–}15\text{ V}$ (MOSFET)`, 'Highest NM · Lowest static P', 'Medium–Fast', 'Highest fan-out & density'],
    ['<b>TTL (74xx)</b>', r`$5\text{ V}$ (BJT)`, r`$\sim 0.4\text{ V}$ · Medium P`, r`Fast ($\sim 10\text{ ns}$)`, 'Open-collector wired-AND'],
    ['<b>ECL</b>', r`$-5.2\text{ V}$ (non-sat BJT)`, 'Low NM · Highest P', 'Fastest ($<1\text{ ns}$)', 'Current-mode, no saturation'],
  ],
)}

${h3(11, 'Worked Examples (GATE EC PYQ Archetypes)')}
${ex('Example 1 · 10-Bit ADC SNR & Data Rate (MCQ · GATE EC 2025-q27)',
  r`<p>A 10-bit ADC has sampling frequency $f_s = 1\text{ MHz}$ and full-scale voltage $3.3\text{ V}$. Find the maximum SNR (dB) and output data rate (Mbps) for a sinusoidal input.</p>
     <p><b>Thought:</b> $\text{SNR}_{\max} = 6.02(10) + 1.76 = 61.96\text{ dB}$ (independent of $V_{\text{FS}}$!). Data rate $R_b = n \cdot f_s = 10 \times 1\text{ MHz} = 10\text{ Mbps}$.</p>`,
  r`$\text{SNR}_{\max} = 61.96\text{ dB},\qquad R_b = 10\text{ Mbps}$`)}
${ex('Example 2 · JK Toggle Frequency Divider (NAT · GATE EC 2026-q20)',
  r`<p>A negative edge-triggered JK flip-flop has $J = K = 1$ (Logic High) and a $10\text{ Hz}$ square wave applied to its CLK input. Find the output $Q$ frequency.</p>
     <p><b>Thought:</b> With $J=K=1$, the FF toggles once every falling edge of CLK, so output period $T_Q = 2 T_{\text{clk}} \implies f_Q = f_{\text{clk}}/2 = 10/2 = 5.00\text{ Hz}$.</p>`,
  r`$f_Q = 5.00\text{ cycles/second}$`)}
${ex('Example 3 · Ripple Counter Flip-Flop Count (MCQ · GATE EC 2026-q19)',
  r`<p>How many flip-flops are required to design a binary ripple counter that counts from $(0)_{10}$ to $(64)_{10}$?</p>
     <p><b>Thought:</b> Counting $0$ through $64$ inclusive requires $65$ unique states. We need $2^n \ge 65$. Since $2^6 = 64 < 65$ and $2^7 = 128 \ge 65$, we need $n = 7$ flip-flops.</p>`,
  r`$7$ flip-flops`)}
${ex('Example 4 · 3-Input Majority Logic Gate (MCQ · GATE EC 2025-q24)',
  r`<p>A 3-input majority gate has output $F = 1$ if two or more inputs among $X, Y, Z$ are $1$, else $0$. Write its Boolean expression.</p>
     <p><b>Thought:</b> Minterms with $\ge 2$ ones are $m_3(011), m_5(101), m_6(110), m_7(111)$. Pairing each with $m_7$ on a K-map yields $XY + YZ + ZX$ (which is identical to Full Adder $C_{\text{out}}$).</p>`,
  r`$F = XY + YZ + ZX$`)}
${ex('Example 5 · 4-Variable K-Map Minimal SOP (MCQ Archetype)',
  r`<p>Minimize $F(w,x,y,z) = \sum m(0,1,2,3,8,9,10,11)$.</p>
     <p><b>Thought:</b> Rows $wx = 00$ and $wx = 10$ are completely filled across all four columns of $yz$. This wrap-around octet cancels $w, y, z$, leaving only $x = 0$.</p>`,
  r`Minimal SOP: $F = \bar{x}$`)}
${ex('Example 6 · Max Clock Frequency with Setup & Skew (NAT Archetype)',
  r`<p>A synchronous pipeline has $t_{cq,\max}=2\text{ ns}$, $t_{\text{comb},\max}=6\text{ ns}$, $t_{su}=1\text{ ns}$, and positive clock skew $t_{\text{skew}}=0.5\text{ ns}$. Find $f_{\max}$.</p>
     <p><b>Thought:</b> $T_{\text{clk}} \ge 2 + 6 + 1 - 0.5 = 8.5\text{ ns} \implies f_{\max} = 1 / 8.5\text{ ns} \approx 117.65\text{ MHz}$. Always check hold: $t_{cq,\min}+t_{\text{comb},\min} \ge t_h + 0.5\text{ ns}$.</p>`,
  r`$f_{\max} \approx 117.65\text{ MHz}$`)}

${h3(12, 'Last-Minute Exam Checklist')}
${PTS('Must-Verify Before Submitting Any Digital Circuits Answer', [
  r`<b>Boolean & K-Maps:</b> Double-check Gray-code ordering ($00,01,11,10$), wrap-around edges/corners, and consensus terms. Test tricky MSQs with a quick truth table.`,
  r`<b>MUX/Decoder:</b> Confirm active-high vs active-low outputs/enables and which input is MSB vs LSB.`,
  r`<b>Counters:</b> Distinguish synchronous (shared CLK) from ripple ($Q$ or $\bar{Q}$ driving CLK). For counting $0$ to $N$ inclusive, you need $\lceil \log_2(N+1) \rceil$ FFs.`,
  r`<b>ADC/DAC:</b> $\text{SNR} = 6.02n + 1.76\text{ dB}$ for a full-scale sine wave; data rate $= n \cdot f_s$. Flash needs $2^n-1$ comparators; SAR needs $n$ clocks.`,
  r`<b>Timing:</b> Positive skew <b>increases</b> $f_{\max}$ (helps setup) but <b>worsens</b> hold margin.`,
  r`<b>Logic Families:</b> CMOS static power $\approx 0$, dynamic power $\alpha C_L V_{DD}^2 f$; ECL is fastest (non-saturating); 555 astable duty cycle is always $> 50\%$.`,
])}
{{CTA}}
`
