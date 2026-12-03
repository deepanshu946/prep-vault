// M.Sc. Physics (CSIR NET PS, GATE PH, JEST, TIFR PH) — Electronics
import { C, F, T, box, grid, h3 } from '../../base.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../../blocks.mjs'
import { figDiodeIV, figBJTLoadLine, figBodeFilter, figSchmitt, fig555Astable, figKMap } from './figs/phy-msc-electronics.mjs'

const r = String.raw

export const meta = {
  lede: 'Complete Electronics & Digital Circuits for CSIR NET PS, GATE PH, JEST, and TIFR PH: PN/Zener diodes, rectifiers, clippers/clampers, BJT/MOSFET biasing & small-signal models, feedback & oscillators, op-amps & active filters, Boolean/K-maps, sequential logic, 555 timer, and ADC/DAC.',
  refs: ['Boylestad & Nashelsky · Electronic Devices', 'Sedra & Smith · Microelectronic Circuits', 'Millman & Halkias · Integrated Electronics', 'Malvino & Leach · Digital Principles'],
  scope: 'Shockley diode, Zener regulator & rectifiers · clippers & clampers · BJT biasing, stability S & hybrid-pi · JFET/MOSFET pinch-off & saturation · negative feedback topologies & Barkhausen oscillators · ideal/practical op-amps & slew rate · active filters & Schmitt hysteresis · Boolean algebra & Karnaugh maps · combinational & sequential flip-flops/counters · 555 timer & ADC/DAC.',
}

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

// ---------------------------------------------------------------- 1. Diodes, rectifiers, clippers & clampers
const s1 = r`${h3(1, 'Semiconductor diodes, Zener regulators, rectifiers & wave shaping')}
${C(r`<p>An ideal PN junction conducts exponentially above knee voltage $V_\gamma$ ($\sim 0.7\text{ V}$ Si, $\sim 0.3\text{ V}$ Ge) and blocks reverse current until avalanche or Zener breakdown clamps the voltage across $V_Z$, enabling DC power supplies, wave clippers, and DC level clampers.</p>`)}
${SPLIT(figDiodeIV, [
  F('Shockley diode law & Zener regulation', r`$I=I_0(e^{V/(\eta V_T)}-1)$, $\ V_T=\dfrac{k_BT}{q}\approx 25.9\text{ mV}$ ($300\text{ K}$)<br>Dynamic resistance: $r_d=\dfrac{\eta V_T}{I_D}$ ($\eta=1$ Ge, $2$ Si low-$I$)<br>Shunt Zener ($V_Z$): turns ON iff $V_{\text{Th}}=V_{\text{in}}\dfrac{R_L}{R_S+R_L}\ge V_Z$<br>$I_Z=I_S-I_L=\dfrac{V_{\text{in}}-V_Z}{R_S}-\dfrac{V_Z}{R_L}$, $\ I_{Z\min}\le I_Z\le I_{Z\max}$`, r`Zener dissipation $P_Z=V_Z I_Z$; max load current sets $R_{L,\min}$`),
  F('Rectifiers, ripple & clippers/clampers', r`Half-wave ($f$): $V_{\text{dc}}=\frac{V_m}{\pi}$, $r=1.21$, $\eta=40.6\%$, $\text{PIV}=V_m$<br>Full-wave ($2f$): $V_{\text{dc}}=\frac{2V_m}{\pi}$, $r=0.482$, $\eta=81.2\%$<br>Center-tap $\text{PIV}=2V_m$ · Bridge $\text{PIV}=V_m$ · $r_{RC}=\frac{1}{2\sqrt{3}fRC}$ (FWR)<br>Clamper ($C+D$): shifts DC level keeping peak-to-peak intact!`, r`clipper limits amplitude ($V_{\text{out}}$ flat above $V_{\text{ref}}+V_\gamma$); clamper shifts entire wave`)].join(''), 80)}
${grid(2,
  F('Special diodes: LED, Solar, Varactor', r`Photodiode ($I_{\text{rev}}\propto \Phi_{\text{opt}}$) · LED ($h\nu\ge E_g$) · Varactor $C_j\propto(V_{bi}+V_R)^{-1/2}$<br>Solar cell: $V_{\text{oc}}=V_T\ln(1+I_{\text{sc}}/I_0)$, fill factor FF $=\dfrac{P_{\max}}{V_{\text{oc}}I_{\text{sc}}}$`, r`tunnel diode exhibits negative differential resistance ($dI/dV\lt 0$)`),
  box('trap', 'Trap: Zener turn-on check', r`<p><b>NEVER assume Zener breakdown blindly!</b> Compute open-Zener divider $V_{\text{Th}}=V_{\text{in}}\frac{R_L}{R_S+R_L}$ first: Zener clamps ONLY if $V_{\text{Th}}\gt V_Z$; otherwise $I_Z=0$.</p>`))}`

// ---------------------------------------------------------------- 2. BJT biasing & small-signal models
const s2 = r`${h3(2, 'Bipolar junction transistors: biasing, stability & small-signal')}
${C(r`<p>In active operation (EB forward $V_{BE}\approx 0.7\text{ V}$, CB reverse), collector current follows base current via $I_C=\beta I_B+(\beta+1)I_{CBO}$, while thermal leakage threatens Q-point runaway unless emitter degeneration stabilizes bias. Small AC signals linearize into the hybrid-$\pi$ or $h$-parameter two-port.</p>`)}
${SPLIT(figBJTLoadLine, [
  F('BJT DC modes & voltage-divider bias', r`Active: $I_C=\beta I_B$, $\ I_E=(\beta+1)I_B$, $\ \alpha=\dfrac{\beta}{\beta+1}$<br>Saturation check: force $V_{CE,\text{sat}}\approx 0.2\text{ V}$ and verify $I_B\gt I_C/\beta$<br>Thevenin bias: $V_{\text{Th}}=V_{CC}\dfrac{R_2}{R_1+R_2}$, $\ R_{\text{Th}}=R_1\parallel R_2$<br>$I_B=\dfrac{V_{\text{Th}}-V_{BE}}{R_{\text{Th}}+(\beta+1)R_E}$, $\ S=\dfrac{\partial I_C}{\partial I_{CBO}}=\dfrac{1+\beta}{1+\beta R_E/(R_E+R_{\text{Th}})}$`, r`fixed bias ($R_E=0$) has poor stability $S=1+\beta$; divider $R_{\text{Th}}\ll\beta R_E\Rightarrow S\approx 1$`),
  F('Small-signal hybrid-$\\pi$ & CE/CB/CC gains', r`$g_m=\dfrac{I_{CQ}}{V_T}\approx \dfrac{I_{CQ}}{26\text{ mV}}$, $\ r_\pi=\dfrac{\beta}{g_m}=h_{ie}$, $\ r_e=\dfrac{\alpha}{g_m}\approx\dfrac{26\text{ mV}}{I_E}$<br>Unbypassed $R_E$ CE gain: $A_v=\dfrac{-\beta R_L'}{r_\pi+(\beta+1)R_E}\approx -\dfrac{R_L'}{R_E}$<br>Bypassed $C_E$: $A_v=-g_m(R_C\parallel R_L\parallel r_o)$ ($180^\circ$ invert!)`, r`Emitter follower (CC): $A_v\approx 1$, $R_{\text{in}}\approx\beta R_L$, $R_{\text{out}}\approx r_e+R_S/\beta$ (buffer)`)].join(''), 80)}
${T('BJT amplifier configurations comparison', ['Topology', 'Voltage gain $A_v$', 'Current gain $A_i$', 'Input / Output $Z$'], [
  [r`<b>Common Emitter (CE)</b>`, r`High, inverted ($-g_m R_L'$)`, r`High ($\approx -\beta$)`, r`Medium $r_\pi$ / High $R_C$`],
  [r`<b>Common Base (CB)</b>`, r`High, non-inv ($+g_m R_L'$)`, r`$\approx \alpha \lesssim 1$`, r`Very low ($r_e$) / High $R_C$`],
  [r`<b>Common Collector (CC)</b>`, r`$\lesssim 1$, non-inverting`, r`High ($\approx 1+\beta$)`, r`Very high ($\beta R_L$) / Very low`]
])}
${grid(2,
  F('Miller capacitance, thermal & Class A/B', r`Miller input capacitance: $C_{\text{in}}=C_\mu(1+|A_v|)$, output $C_\mu(1-1/A_v)$<br>Thermal stability: $P_D=V_{CE}I_C$, runaway avoided when $V_{CEQ}\le V_{CC}/2$<br>Max efficiency: Class-A (inductive) $50\%$, Class-B push-pull $\frac{\pi}{4}\approx 78.5\%$`, r`unity-gain cutoff $f_T = \beta f_\beta = g_m/[2\pi(C_\pi+C_\mu)]$` ),
  QC(r`If CE amplifier voltage gain $A_v=-100$ and base-collector $C_\mu=2\text{ pF}$, find Miller input capacitance.`, r`$C_M=C_\mu(1+|A_v|)=2(101)=202\text{ pF}$ (limits high-frequency $f_H$!).`))}`

// ---------------------------------------------------------------- 3. FETs: JFET, MOSFET, feedback & oscillators
const s3 = r`${h3(3, 'Field-effect transistors, negative feedback & oscillators')}
${C(r`<p>FETs are voltage-controlled unipolar devices drawing zero DC gate current ($R_{\text{in}}\to\infty$). Wrapping amplifiers in negative feedback trades excess open-loop gain for bandwidth, linearity, and tailored port impedances, whereas positive loop feedback at unit gain sustains sinusoidal oscillation.</p>`)}
${grid(3,
  F('JFET & MOSFET DC equations', r`JFET ($V_{GS}\le 0$): $I_D=I_{DSS}\left(1-\dfrac{V_{GS}}{V_P}\right)^2$ ($V_{DS}\ge V_{GS}-V_P$)<br>Enhancement MOSFET ($K=\mu_n C_{ox}\frac{W}{L}$, $V_{\text{ov}}=V_{GS}-V_{th}$):<br>Linear ($V_{DS}\lt V_{\text{ov}}$): $I_D=K[V_{\text{ov}}V_{DS}-\frac{1}{2}V_{DS}^2]$<br>Saturation ($V_{DS}\ge V_{\text{ov}}$): $I_D=\frac{1}{2}K V_{\text{ov}}^2(1+\lambda V_{DS})$`, r`transconductance $g_m=\frac{\partial I_D}{\partial V_{GS}}=K V_{\text{ov}}=\sqrt{2K I_D}$`),
  F('Negative feedback & 4 topologies', r`Closed-loop gain: $A_f=\dfrac{A}{1+A\beta}$, $\ \text{BW}_f=\text{BW}(1+A\beta)$<br>Sensitivities shrink: $\dfrac{dA_f}{A_f}=\dfrac{1}{1+A\beta}\dfrac{dA}{A}$ (GBW constant)<br>Series mixing $\to R_{\text{in}}(1+A\beta)\uparrow$ · Shunt $\to R_{\text{in}}/(1+A\beta)\downarrow$<br>Voltage sampling $\to R_{\text{out}}/(1+A\beta)\downarrow$ · Current $\to R_{\text{out}}(1+A\beta)\uparrow$`, r`mnemonic: S-increase / P(shunt)-decrease (Series-Shunt = VCVS)`),
  F('Barkhausen criterion & oscillators', r`Sustained oscillation: $A\beta=1\implies |A\beta|=1$ &amp; $\angle(A\beta)=2\pi n$<br>RC Phase-shift (3 stages): $f=\dfrac{1}{2\pi\sqrt{6}RC}$, $\ |A|\ge 29$<br>Wien bridge: $f=\dfrac{1}{2\pi RC}$, $\ A_v=1+\dfrac{R_f}{R_1}\ge 3$<br>Colpitts ($C_1,C_2,L$): $f=\dfrac{1}{2\pi\sqrt{L C_{\text{eq}}}}$, $C_{\text{eq}}=\dfrac{C_1C_2}{C_1+C_2}$`, r`Hartley ($L_1,L_2,C$): $L_{\text{eq}}=L_1+L_2+2M$; crystal $Q\sim 10^4\text{--}10^6$`))}
${grid(2,
  WHY(r`<p><b>Invariant GBW under negative feedback:</b> $A_f\omega_{3\text{dB}}=A_0\omega_p$ stays constant as $\beta$ trades gain down to extend bandwidth.</p>`),
  QC(r`Open-loop $A=10^4$, $f_{3\text{dB}}=100\text{ Hz}$. With $\beta=0.01$, find $A_f$ and $\text{BW}_f$.`, r`$1+A\beta=101\implies A_f\approx 99$, $\text{BW}_f=10.1\text{ kHz}$ (GBW $=1\text{ MHz}$).`))}`

// ---------------------------------------------------------------- 4. Operational amplifiers & active filters
const s4 = r`${h3(4, 'Operational amplifiers, active filters & Schmitt triggers')}
${C(r`<p>An ideal op-amp exhibits $A_{\text{ol}}\to\infty$, $R_{\text{in}}\to\infty$, $R_{\text{out}}\to 0$, and $BW\to\infty$. Under negative feedback, input voltages track via the virtual short $v_+=v_-$, whereas positive feedback creates latching hysteresis in comparators and Schmitt triggers.</p>`)}
${FIGROW(figBodeFilter, figSchmitt)}
${grid(3,
  F('Core op-amp circuits (virtual short)', r`Inverting: $A_v=-\dfrac{R_f}{R_1}$ ($R_{\text{in}}=R_1$)<br>Non-inverting: $A_v=1+\dfrac{R_f}{R_1}$ ($R_{\text{in}}\to\infty$)<br>Diff amp ($R_2/R_1=R_4/R_3$): $V_o=\dfrac{R_2}{R_1}(V_2-V_1)$<br>Integrator ($C_f,R_1$): $V_o=-\dfrac{1}{R_1C_f}\int V_i\,dt$ (use parallel $R_f$ for DC)`, r`practical op-amp limits: $\text{CMRR}=20\log(A_d/A_{cm})$, $\text{SR}=2\pi f_{\max}V_p$`),
  F('1st & 2nd order active filters & wavegen', r`1st-order LPF ($R_f\parallel C_f$): $H(s)=\dfrac{-R_f/R_1}{1+s R_f C_f}$, $f_c=\dfrac{1}{2\pi R_f C_f}$<br>1st-order HPF ($C_1$ in series): $f_c=\dfrac{1}{2\pi R_1 C_1}$, rolloff $+20\text{ dB/dec}$<br>Log amp ($D$ in fb): $V_o=-V_T\ln(V_i/(I_0 R_1))$`, r`2nd-order Sallen-Key ($R_1,R_2,C_1,C_2$): $\omega_c=(R_1R_2C_1C_2)^{-1/2}$`),
  F('Schmitt trigger & triangular wavegen', r`Inv. Schmitt ($V_{\text{ref}}=0$ on $+$, feedback $R_1,R_2$):<br>$V_{\text{UTP}}=+\beta V_{\text{sat}}$, $\ V_{\text{LTP}}=-\beta V_{\text{sat}}$, $\ \beta=\dfrac{R_1}{R_1+R_2}$<br>Non-inv Schmitt ($V_i$ through $R_1$ to $+$, $R_2$ from $V_o$):<br>$V_{\text{UTP}}=-V_{\text{LTP}}=\dfrac{R_1}{R_2}V_{\text{sat}}$`, r`astable square+triangle generator: Schmitt driving op-amp integrator`))}
${box('trap', 'Trap: Negative vs positive op-amp feedback', r`<p><b>Verify feedback polarity before writing $v_+=v_-$!</b> Feedback purely to $(+)$ creates comparator/Schmitt hysteresis sliding to $\pm V_{\text{sat}}$ when $v_+\gtrless v_-$, never virtual short.</p>`)}`

// ---------------------------------------------------------------- 5. Digital logic & Karnaugh maps
const s5 = r`${h3(5, 'Digital logic, Boolean algebra & Karnaugh maps')}
${C(r`<p>Combinational circuits compute Boolean functions $f(A,B,C,D)$ from universal NAND/NOR gates. Canonical Sum-of-Products ($\sum m_i$) and Product-of-Sums ($\prod M_j$) simplify systematically via De Morgan laws or adjacent Gray-coded cell groupings on Karnaugh maps.</p>`)}
${SPLIT(figKMap, [
  F('Boolean identities & universal gates', r`De Morgan: $\overline{A\cdot B}=\bar{A}+\bar{B}$, $\ \overline{A+B}=\bar{A}\cdot\bar{B}$<br>Absorption: $A+AB=A$, $\ A+\bar{A}B=A+B$<br>Consensus: $AB+\bar{A}C+BC = AB+\bar{A}C$<br>XOR / XNOR: $A\oplus B=A\bar{B}+\bar{A}B$, $\ \overline{A\oplus B}=AB+\bar{A}\bar{B}$`, r`NAND needed for NOT/AND/OR/XOR: $1, 2, 3, 4$; NOR for NOT/OR/AND/XNOR: $1, 2, 3, 4$`),
  F('Combinational blocks & number codes', r`Half adder: $S=A\oplus B,\ C=AB$ · Full adder $C_{\text{out}}=AB+C_{\text{in}}(A\oplus B)$<br>$2^n:1$ MUX selects $1$ of $2^n$ inputs with $n$ select lines (universal!)<br>Excess-3 / Gray code: Gray $G_i = B_{i+1}\oplus B_i$ (MSB $G_n=B_n$)`, r`2's complement negates via invert-all-bits + 1; range $[-2^{n-1}, 2^{n-1}-1]$`)].join(''), 80)}
${grid(2,
  F('Combinational decoders, parity & comparators', r`$n:2^n$ decoder activates unique minterm line; realize any $F$ + OR gate<br>Even parity bit: $P=B_0\oplus B_1\oplus\dots\oplus B_{n-1}$ · 1-bit Eq: $\overline{A\oplus B}$<br>Carry-lookahead adder cuts ripple delay from $O(N)$ to $O(1)$`, r`magnitude comparator outputs $A\gt B$, $A=B$, $A\lt B$`),
  QC(r`How many minimum 2-input NAND gates realize $F = AB + CD$ and XOR $A\oplus B$?`, r`$F=AB+CD$ takes $3$ NANDs ($F=\overline{\overline{AB}\cdot\overline{CD}}$); XOR takes $4$ NANDs (or $5$ NORs).`))}`

// ---------------------------------------------------------------- 6. Sequential circuits, flip-flops, 555 timer & ADC/DAC
const s6 = r`${h3(6, 'Sequential flip-flops, counters, 555 timer & ADC/DAC')}
${C(r`<p>Sequential logic adds 1-bit edge-triggered memory (SR, JK, D, T flip-flops) to track state over clock ticks in counters and shift registers. Mixed-signal interfaces rely on the 555 timer IC and resistor/comparator topologies converting between analog voltages and $N$-bit words.</p>`)}
${SPLIT(fig555Astable, [
  F('555 Timer & multivibrator formulas', r`Astable ($R_A, R_B, C$, switches $\frac{1}{3}V_{CC}\leftrightarrow\frac{2}{3}V_{CC}$):<br>$t_H=0.693(R_A+R_B)C$, $\ t_L=0.693 R_B C$, $\ T=0.693(R_A+2R_B)C$<br>Duty cycle: $D=\dfrac{R_A+R_B}{R_A+2R_B}\gt 50\%$, $\ f=\dfrac{1.44}{(R_A+2R_B)C}$<br>Monostable trigger pulse width: $t_W = 1.1 R C$`, r`placing diode across $R_B$ decouples $t_H=0.693 R_A C$, enabling $D\le 50\%$`),
  F('ADC & DAC performance comparison', r`Resolution step ($N$-bit, full-scale $V_{\text{ref}}$): $\Delta V=\dfrac{V_{\text{ref}}}{2^N-1}$ or $\frac{V_{\text{ref}}}{2^N}$<br>R-2R ladder DAC: constant $R_{\text{out}}=R$ (only 2 resistor values!)<br>Flash ADC: $2^N-1$ comparators, $1$ clk cycle (fastest)<br>SAR ADC: $N$ clk cycles (binary search) · Dual-slope: $2^{N+1}$ cycles (noise-immune)`, r`quantization RMS error $\sigma_q=\Delta V/\sqrt{12}$, max SNR $=6.02N+1.76\text{ dB}$`)].join(''), 80)}
${T('Characteristic equations of flip-flops & counter scaling', ['Flip-Flop', 'Characteristic $Q_{n+1}$', 'Excitation ($0\\to 1$, $1\\to 0$)', 'Forbidden / Toggle'], [
  [r`<b>SR</b>`, r`$S+\bar{R}Q_n$`, r`$(S=1,R=0)$ / $(0,1)$`, r`Forbidden $S=R=1$`],
  [r`<b>JK</b>`, r`$J\bar{Q}_n+\bar{K}Q_n$`, r`$(1,\times)$ / $(\times,1)$`, r`Toggles when $J=K=1$`],
  [r`<b>D (Delay)</b>`, r`$D$`, r`$D=1$ / $D=0$`, r`$N$-bit ring counter: mod-$N$ ($2^N$ Johnson mod-$2N$)`],
  [r`<b>T (Toggle)</b>`, r`$T\oplus Q_n$`, r`$T=1$ / $T=1$`, r`Mod-$M$ ripple counter needs $n=\lceil\log_2 M\rceil$ FFs`]
])}`

// ---------------------------------------------------------------- 7. Worked examples (7 pairs = 14 high-yield problems)
const s7 = r`${h3(7, 'Worked examples across all four exams')}
${grid(2,
  ex('1. Zener regulator load range check (GATE/CSIR)', r`<p>A $10\text{ V}$ Zener ($I_{Z\min}=2\text{ mA}, I_{Z\max}=40\text{ mA}$) has $V_{\text{in}}=20\text{ V}$ through $R_S=200\,\Omega$. Find minimum and maximum load resistance $R_L$ for regulation.</p><p>$I_S=\frac{20-10}{200}=50\text{ mA}$. Max $I_L = 50-2=48\text{ mA}\implies R_{L\min}=\frac{10}{0.048}=208.3\,\Omega$. Min $I_L = 50-40=10\text{ mA}\implies R_{L\max}=\frac{10}{0.010}=1\text{ k}\Omega$.</p>`, r`$208.3\,\Omega \le R_L \le 1.0\text{ k}\Omega$.`),
  ex('2. Clipper & clamper output extremes (GATE)', r`<p>A $\pm 10\text{ V}$ sine wave enters a positive clamper (shunt diode cathode up, $V_\gamma=0$) with $C$ in series, in parallel with $R_L$. Find steady-state $V_{\text{out}}$ swing.</p><p>Diode conducts at negative peak $-10\text{ V}$, charging $C$ to $+10\text{ V}$ so $V_{\text{out}}=V_{\text{in}}+10\text{ V}$.</p>`, r`Swings from $0\text{ V}$ to $+20\text{ V}$ (peak-to-peak stays $20\text{ V}$!).`))}
${grid(2,
  ex('3. BJT active vs saturation check (CSIR/GATE)', r`<p>In CE circuit with $V_{CC}=10\text{ V}, R_C=2\text{ k}\Omega, R_B=200\text{ k}\Omega, \beta=100, V_{BE}=0.7\text{ V}$ ($R_E=0$), find $V_{CE}$.</p><p>$I_B=\frac{10-0.7}{200\text{ k}}=46.5\,\mu\text{A}$. Active $I_C=\beta I_B=4.65\text{ mA}$, giving $V_{CE}=10-4.65(2)=0.70\text{ V}\gt 0.2\text{ V}$, so active!</p>`, r`$I_C=4.65\text{ mA},\ V_{CE}=0.70\text{ V}$ (active mode).`),
  ex('4. Small-signal CE voltage gain with emitter resistance (CSIR)', r`<p>A BJT with $\beta=100, I_{CQ}=2.6\text{ mA}$ drives $R_C=4\text{ k}\Omega$ with unbypassed $R_E=100\,\Omega$. Find $|A_v|$ ($V_T=26\text{ mV}$).</p><p>$g_m=\frac{2.6}{26}=0.1\text{ S}\implies r_\pi=\frac{100}{0.1}=1\text{ k}\Omega$. $A_v=-\frac{\beta R_C}{r_\pi+(1+\beta)R_E}=-\frac{400\text{ k}}{1\text{ k}+10.1\text{ k}}\approx -36.0$.</p>`, r`$A_v\approx -36.0$ (with bypassed $R_E$, $-g_m R_C=-400$!).`))}
${MEM(r`<p><b>Quick diode &amp; transistor sanity:</b> Check open-Zener $V_{\text{Th}}\gt V_Z$ before assuming breakdown; check $I_B\gt I_C/\beta$ before trusting saturation; check unbypassed $R_E$ degeneration before picking $-g_m R_C$!</p>`)}
${grid(2,
  ex('5. Wien bridge oscillator frequency & gain (GATE/CSIR)', r`<p>Design a Wien bridge oscillator using $R=10\text{ k}\Omega, C=15.9\text{ nF}$ and non-inverting op-amp resistor $R_1=10\text{ k}\Omega$. Find $f_0$ and minimum $R_f$.</p><p>$f_0=\frac{1}{2\pi\times 10^4\times 15.9\times 10^{-9}}\approx 1.00\text{ kHz}$. Gain $\ge 3\implies 1+R_f/R_1=3\implies R_f=20\text{ k}\Omega$.</p>`, r`$f_0\approx 1.00\text{ kHz}$, $R_f\ge 20\text{ k}\Omega$.`),
  ex('6. Colpitts tank frequency & feedback ratio (CSIR/GATE)', r`<p>A Colpitts oscillator uses $C_1=0.1\,\mu\text{F}, C_2=0.4\,\mu\text{F}$, and $L=10\text{ mH}$. Find oscillation frequency $f_0$.</p><p>$C_{\text{eq}}=\frac{0.1\times 0.4}{0.5}=0.08\,\mu\text{F}$. Then $f_0=\frac{1}{2\pi\sqrt{10^{-2}\times 8\times 10^{-8}}}=\frac{1}{2\pi\sqrt{8}\times 10^{-4.5}}\approx 5.63\text{ kHz}$.</p>`, r`$C_{\text{eq}}=0.08\,\mu\text{F}\implies f_0\approx 5.63\text{ kHz}$.`))}
${grid(2,
  ex('7. Non-inverting summing & difference op-amp (CSIR/GATE)', r`<p>An ideal op-amp has $V_1=2\text{ V}$ through $10\text{ k}\Omega$ to $(-)$ with feedback $30\text{ k}\Omega$, while $(+)$ receives $V_2=1\text{ V}$ directly. Find $V_{\text{out}}$.</p><p>Virtual short: $v_-=v_+=1\text{ V}$. KCL at $(-)$: $\frac{2-1}{10\text{ k}}=\frac{1-V_{\text{out}}}{30\text{ k}}\implies 3=1-V_{\text{out}}\implies V_{\text{out}}=-2\text{ V}$.</p>`, r`$V_{\text{out}}=-2\text{ V}$ (or superposition: $-3(2)+4(1)=-2\text{ V}$!).`),
  ex('8. Slew-rate full-power bandwidth limit (GATE)', r`<p>An op-amp has slew rate $\text{SR}=0.5\text{ V}/\mu\text{s}$ and outputs a $5\text{ V}$ amplitude sine wave. Find maximum undistorted frequency.</p><p>$2\pi f_{\max} V_p \le \text{SR} \implies f_{\max}=\frac{0.5\times 10^6}{2\pi(5)}\approx 15.9\text{ kHz}$.</p>`, r`$f_{\max}\approx 15.9\text{ kHz}$.`))}
${grid(2,
  box('key', 'Exam strategy: Op-amp node KCL vs superposition', r`<p>Whenever multiple voltages feed BOTH $(+)$ and $(-)$ inputs under negative feedback, NEVER guess inverting formulas blindly: first find $v_+$ via voltage divider, set $v_-=v_+$, and write ONE KCL equation at the $(-)$ node!</p>`),
  QC(r`In a K-map, if a 4-variable function has minterms $\sum m(0,1,4,5,8,9,12,13)$, what is the simplified SOP expression?`, r`8 cells cover both $C=0,1$ and $B,A$, fixed ONLY at $\bar{C}=1\implies F=\bar{C}$!`))}
${grid(2,
  ex('9. Non-inverting Schmitt trigger hysteresis (CSIR)', r`<p>A Schmitt trigger ($V_{\text{sat}}=\pm 12\text{ V}$) connects $V_{\text{in}}$ through $10\text{ k}\Omega$ to $(+)$, $R_2=30\text{ k}\Omega$ from $V_{\text{out}}$ to $(+)$, and $(-)$ grounded. Find $V_{\text{UTP}}, V_{\text{LTP}}$.</p><p>Threshold occurs when $v_+=0$: $\frac{V_{\text{in}}}{10}+\frac{V_{\text{out}}}{30}=0\implies V_{\text{in}}=-\frac{V_{\text{out}}}{3}$. Switching at $\pm 12\text{ V}$ gives $\pm 4\text{ V}$.</p>`, r`$V_{\text{UTP}}=+4\text{ V}$, $V_{\text{LTP}}=-4\text{ V}$, hysteresis $\Delta V=8\text{ V}$.`),
  ex('10. Active filter gain & cutoff from Bode plot (GATE/CSIR)', r`<p>An inverting op-amp has $R_1=10\text{ k}\Omega$, and feedback has $R_f=100\text{ k}\Omega\parallel C_f=15.9\text{ nF}$. Find DC gain (dB) and $-3\text{ dB}$ frequency.</p><p>DC gain $|A_0|=R_f/R_1=10$ ($20\text{ dB}$). Corner $f_c=\frac{1}{2\pi R_f C_f}=\frac{1}{2\pi\times 10^5\times 15.9\times 10^{-9}}\approx 100\text{ Hz}$.</p>`, r`$A_{\text{dc}}=20\text{ dB}$, $f_c\approx 100\text{ Hz}$ (LPF!).`))}
${grid(2,
  ex('11. Karnaugh map simplification with don\'t-cares (GATE)', r`<p>Simplify $F(A,B,C,D)=\sum m(1,3,7,11,15)+d(0,2,5)$ using a 4-variable K-map.</p><p>Octet? Minterms $1,3,7,11,15$ + $d(5)$: quad $(3,7,11,15)=CD$, and quad $(0,1,2,3)$ or $(1,3,5,7)$ using $d(0,2,5)$ gives $\bar{A}\bar{B}$ or $\bar{A}D$. Thus $F=CD+\bar{A}D$ (minimal 2 terms!).</p>`, r`$F = CD + \bar{A}D = D(\bar{A}+C)$ (check covers $1,3,7,11,15$).`),
  ex('12. Sequential JK counter modulus & sequence (CSIR/GATE)', r`<p>Two falling-edge JK flip-flops have $J_A=K_A=1$, and $J_B=Q_A,\ K_B=1$ clocked synchronously by CLK, starting at $(Q_B,Q_A)=00$. Find the modulus.</p><p>Trace $(Q_B,Q_A)$: from $00\to (J_B=0\implies 01)\to (J_B=1,K_B=1\implies 10)\to (J_B=0,K_B=1\implies 01)$. Thus once entering $\{01,10\}$ it toggles cleanly $01\leftrightarrow 10$.</p>`, r`Steady cycle $01\leftrightarrow 10$ (modulus $2$, period $2T_{\text{clk}}$).`))}
${grid(2,
  ex('13. 555 Timer astable frequency & duty cycle (GATE/CSIR)', r`<p>A 555 astable uses $R_A=2\text{ k}\Omega, R_B=4\text{ k}\Omega, C=0.1\,\mu\text{F}$. Find frequency $f$ and duty cycle $D$.</p><p>$t_H=0.693(6\text{ k})(0.1\,\mu)=0.416\text{ ms}$, $t_L=0.693(4\text{ k})(0.1\,\mu)=0.277\text{ ms}$. $D=\frac{6}{10}=60\%$, $f=\frac{1.44}{10\text{ k}\times 0.1\,\mu}=1.44\text{ kHz}$.</p>`, r`$f=1.44\text{ kHz}$, duty cycle $D=60\%$.`),
  ex('14. 8-bit DAC step size & Flash ADC comparators (GATE)', r`<p>An 8-bit DAC uses $V_{\text{ref}}=5.12\text{ V}$ with full-scale defined as $(2^8-1)$ steps or $\frac{255}{256}V_{\text{ref}}$ ($1\text{ LSB}=V_{\text{ref}}/256$). Find $1\text{ LSB}$ and comparators in an 8-bit Flash ADC.</p><p>$\text{LSB}=5.12/256=20\text{ mV}$. An 8-bit Flash ADC needs $2^8-1=255$ comparators.</p>`, r`Step size $=20\text{ mV}$; Flash ADC comparators $=255$.`))}
${grid(2,
  ex('15. Enhancement MOSFET saturation $I_D$ & $g_m$ (GATE/CSIR)', r`<p>An $n$-MOSFET has $K=2\text{ mA/V}^2, V_{th}=1\text{ V}, V_{GS}=3\text{ V}, V_{DS}=4\text{ V}$ ($\lambda=0$). Find $I_D$ and $g_m$.</p><p>Since $V_{DS}=4\ge V_{GS}-V_{th}=2\text{ V}$, device is in saturation: $I_D=\frac{1}{2}(2)(3-1)^2=4\text{ mA}$; $g_m=K(V_{GS}-V_{th})=2(2)=4\text{ mA/V}=4\text{ mS}$.</p>`, r`$I_D=4\text{ mA}$, $g_m=4\text{ mS}$ (active/saturation).`),
  ex('16. Binary-weighted & R-2R 4-bit DAC output (CSIR/GATE)', r`<p>A 4-bit R-2R DAC with $V_{\text{ref}}=8\text{ V}$ receives binary input $1010_2$ (MSB=$8$). Find analog output $V_{\text{out}}$.</p><p>Decimal weight $=10$; $V_{\text{out}}=V_{\text{ref}}\cdot\frac{\text{Decimal}}{2^4}=8\times\frac{10}{16}=5.0\text{ V}$.</p>`, r`$V_{\text{out}}=5.0\text{ V}$ (full-scale $15/16\times 8=7.5\text{ V}$).`))}
${grid(2,
  ex('17. Johnson vs Ring counter modulus & states (GATE/CSIR)', r`<p>A 4-bit flip-flop chain is wired as a Ring counter vs a Twisted-Ring (Johnson) counter. Compare unused states and output frequency ratios for $f_{\text{clk}}=120\text{ kHz}$.</p><p>4-bit Ring has $N=4$ used ($12$ unused), dividing clock by $4\to 30\text{ kHz}$. Johnson feeds $\bar{Q}_3\to D_0$, giving $2N=8$ used states ($8$ unused) and dividing clock by $8\to 15\text{ kHz}$.</p>`, r`Ring: mod-$4$ ($30\text{ kHz}$); Johnson: mod-$8$ ($15\text{ kHz}$).`),
  ex('18. Practical inverting op-amp integrator break frequency (GATE)', r`<p>An integrator ($R_1=10\text{ k}\Omega, C_f=10\text{ nF}$) places $R_f=100\text{ k}\Omega$ in parallel with $C_f$ to stabilize DC drift. Above what frequency does it integrate accurately?</p><p>Feedback corner frequency $f_a=\frac{1}{2\pi R_f C_f}=\frac{1}{2\pi(10^5)(10^{-8})}\approx 159\text{ Hz}$; for $f\gtrsim 10 f_a\approx 1.6\text{ kHz}$, $|Z_{C_f}|\ll R_f$ ensures clean integration.</p>`, r`DC gain $-10$; corner $f_a\approx 159\text{ Hz}$ (good integrator for $f\gg 159\text{ Hz}$).`))}
${T('Digital logic family comparison (TTL vs CMOS)', ['Family', 'Noise Margin', 'Fan-out', 'Power / Prop. Delay'], [
  [r`<b>Standard TTL</b> ($5\text{ V}$)`, r`$\sim 0.4\text{ V}$`, r`$10$`, r`$10\text{ mW}$ / $\sim 10\text{ ns}$`],
  [r`<b>CMOS (4000 / 74HC)</b>`, r`$\sim 30\text{--}45\%\ V_{DD}$`, r`$\gt 50$`, r`$\mu\text{W}$ static ($P\propto CV^2 f$) / $8\text{ ns}$`],
  [r`<b>ECL (Emitter-Coupled)</b>`, r`Lowest ($\sim 0.2\text{ V}$)`, r`$\sim 25$`, r`High ($\sim 25\text{ mW}$) / Fastest ($\lt 1\text{ ns}$)`]
])}`

// ---------------------------------------------------------------- 8. Checklist
const s8 = r`${h3(8, 'Last-minute checklist')}
${MEM(r`<p><b>Quick Electronics numbers:</b> $V_T\approx 26\text{ mV}$ ($300\text{ K}$), $V_{BE}\approx 0.7\text{ V}$ (Si), HWR/FWR $V_{\text{dc}}=\frac{V_m}{\pi}, \frac{2V_m}{\pi}$, RC Phase-shift $f=\frac{1}{2\pi\sqrt{6}RC}$ ($A\ge 29$), Wien $f=\frac{1}{2\pi RC}$ ($A\ge 3$), 555 astable $D=\frac{R_A+R_B}{R_A+2R_B}$.</p>`)}
${PTS('Last-minute physics & exam sanity checklist', [
  r`<b>Zener turn-on check:</b> Compute open-Zener divider $V_{\text{Th}}$ first; if $V_{\text{Th}}\lt V_Z$, Zener is OFF!`,
  r`<b>Clamper vs Clipper:</b> Clampers preserve peak-to-peak amplitude and shift DC; clippers flatten peaks.`,
  r`<b>BJT saturation trap:</b> Always check $I_B \gt I_C/\beta$ or $V_{CE}\gt 0.2\text{ V}$ before trusting $I_C=\beta I_B$.`,
  r`<b>Feedback impedance mnemonic:</b> Series mixing raises $R_{\text{in}}$; Shunt lowers $R_{\text{in}}$; Voltage sampling lowers $R_{\text{out}}$; Current raises $R_{\text{out}}$.`,
  r`<b>Op-amp feedback sign:</b> Verify negative feedback exists before writing $v_+=v_-$; positive feedback gives comparator/Schmitt hysteresis.`,
  r`<b>Universal gates & XOR:</b> XOR uses $4$ NAND or $5$ NOR gates; consensus theorem eliminates $BC$ from $AB+\bar{A}C+BC$.`,
  r`<b>JK & counters:</b> Mod-$M$ ripple counter propagation delay scales as $n t_{pd}$; synchronous counter delay is $1\,t_{pd}$.`,
  r`<b>Flash vs SAR ADC:</b> Flash uses $2^N-1$ comparators ($1$ cycle); SAR uses $1$ comparator ($N$ cycles).`,
  r`<b>Op-amp slew rate &amp; CMRR:</b> Full-power sine bandwidth caps at $f_{\max}=\mathrm{SR}/(2\pi V_p)$; instrumentation amp boosts CMRR without hurting $R_{\text{in}}$.`,
  r`<b>555 astable duty cycle:</b> Because charging runs through $R_A+R_B$ and discharging only through $R_B$, $D=\frac{R_A+R_B}{R_A+2R_B}\gt 50\%$ unless bypassed by a diode.`,
  r`<b>Op-amp gain-bandwidth product:</b> Unity-gain $f_T=A_{\text{OL}} f_c = |A_{\text{CL}}|\cdot f_{\text{3dB}}$ remains constant; cascading identical stages narrows total bandwidth.`,
  r`<b>BJT vs MOSFET saturation checks:</b> BJT active requires $V_{CE}\gt 0.2\text{ V}$ &amp; $I_B\lt I_C/\beta$; MOSFET saturation requires $V_{DS}\ge V_{GS}-V_{\text{th}}$.`
])}
{{CTA}}`

export const html = r`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s8}`
