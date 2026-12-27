// GATE EE: Electrical & Electronics Measurement (ee/ee-electrical-and-electronics-measurement)
// Build and lint: node tools/notes/build_sheet.mjs ee/ee-electrical-and-electronics-measurement --exam gate_ee --dpi 70
import { C, F, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DERIVE, DIMCHK, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS, VS } from '../../blocks.mjs'
import * as G from './figs/ee-ee-electrical-and-electronics-measurement.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Complete last-minute revision guide for GATE EE Electrical & Electronics Measurement: error analysis & uncertainty propagation, analog meters (PMMC, MI, EMMC, range extension), DC & AC bridges (Wheatstone, Kelvin, Maxwell, Hay, Schering, Wien), wattmeters & energy meters, digital voltmeters (dual-slope, SAR, 3½-digit), potentiometers, CT/PT instrument transformers, and CRO/Lissajous figures.',
  refs: ['GATE EE Official Syllabus (Electrical & Electronic Measurements)', 'A. K. Sawhney — Electrical & Electronic Measurements', 'GATE EE PYQs 2010–2026 (26 tagged questions)'],
  scope: 'error analysis · resistance & AC bridges · power & energy · analog & digital meters · CT/PT & potentiometers · CRO.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Medium-High (26 PYQs, 2010–2026)'],
  ['Subtopic Split', 'Bridges 38% · Power/Energy 23% · DVM/Meters 19% · Error/CT/CRO 19%'],
  ['Format', '73% MCQ (19) · 23% NAT (6) · 4% MSQ (1)'],
  ['Textbooks', 'A. K. Sawhney · Cooper & Helfrick · Golding & Widdis'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Measurement spans static/statistical error bounds, analog/digital indicating instruments, null-balance DC/AC bridges (highest weightage), power & energy meters, CT/PT isolation & potentiometers, and CRO waveform/phase diagnostics.')}

${h3(1, 'Error Analysis, Units & Uncertainty Propagation')}
${C(r`<p>Every measured quantity deviates from the true value due to <b>gross</b> (human/parallax), <b>systematic</b> (instrumental, environmental, observational), or <b>random</b> (unpredictable statistical) errors. In GATE EE, worst-case limiting error (maximum possible error) and Gaussian RSS standard deviation are tested heavily on bridge and power-factor calculations.</p>`)}
${bento(
  span(4, F('Absolute & Relative Error', r`$\delta A = A_m - A_t,\quad \varepsilon_r = \dfrac{\delta A}{A_t}$`, r`correction $C = -\delta A$`),
  ),
  span(4, F('Sum / Difference ($X = A \pm B$)', r`$\delta X = \pm(\delta A + \delta B)$`, r`relative error can blow up if $A \approx B$`)),
  span(4, F('Product / Quotient ($X = AB$ or $A/B$)', r`$\dfrac{\delta X}{X} = \pm\!\left(\dfrac{\delta A}{A} + \dfrac{\delta B}{B}\right)$`, r`worst-case adds magnitudes`)),
  span(6, F('Power Law ($X = A^m B^n / C^p$)', r`$\dfrac{\delta X}{X} = \pm\!\left(|m|\dfrac{\delta A}{A} + |n|\dfrac{\delta B}{B} + |p|\dfrac{\delta C}{C}\right)$`, r`always take absolute values of exponents`)),
  span(6, F('Guaranteed Accuracy (% of Reading)', r`$\varepsilon_{\text{rdg}} = \varepsilon_{\text{FSD}} \times \dfrac{\text{Full Scale}}{\text{Reading}}$`, r`error grows sharply at low scale deflection`, 'trap')),
  span(6, F('Sample Mean & Standard Deviation', r`$\bar{x} = \dfrac{1}{n}\sum x_i,\quad s = \sqrt{\dfrac{\sum (x_i - \bar{x})^2}{n-1}}$`, r`probable error $= 0.6745\,\sigma$`)),
  span(6, F('Statistical (RSS) Propagation', r`$\sigma_y = \sqrt{\sum_i \left(\dfrac{\partial y}{\partial x_i}\right)^{\!2} \sigma_i^2}$`, r`used for independent random errors`)),
)}
${VS(
  { title: 'Limiting (Worst-Case) Error', items: [
    'Use for manufacturer tolerance specs ($\pm x\%$)',
    'Errors <b>add linearly</b>: $\delta y = \sum |\partial y/\partial x_i|\,\delta x_i$',
    'Always gives the <b>upper bound</b> (conservative)',
    'Example: power factor $W/(VI)$ adds $2\%+1\%+1\%=4\%$',
  ]},
  { title: 'Gaussian / RSS Standard Deviation', items: [
    'Use for independent random uncertainties ($\sigma_i$)',
    'Errors combine in <b>quadrature</b>: $\sqrt{\sum (\partial y/\partial x_i)^2\sigma_i^2}$',
    'Gives smaller, statistically expected spread',
    'Example: parallel $R_1\parallel R_2$ uses partial derivatives',
  ]},
)}
${grid(2,
  DEF('Accuracy vs Precision', r`<b>Accuracy</b> is closeness to the true value (governed by systematic error). <b>Precision</b> is repeatability of readings (governed by random error and resolution). An instrument can be precise without being accurate (constant bias/offset).`),
  box('key', 'Parallel Resistor Error Identity', r`<p>For $R = \dfrac{R_1 R_2}{R_1 + R_2}$, $\dfrac{\partial R}{\partial R_1} = \left(\dfrac{R_2}{R_1+R_2}\right)^{\!2}$ and $\dfrac{\partial R}{\partial R_2} = \left(\dfrac{R_1}{R_1+R_2}\right)^{\!2}$. Thus $\sigma_R = \sqrt{\left(\frac{R_2}{R_1+R_2}\right)^4 \Delta R_1^2 + \left(\frac{R_1}{R_1+R_2}\right)^4 \Delta R_2^2}$.</p>`),
)}

${h3(2, 'Measurement of Resistance & DC Bridges')}
${C(r`<p>Resistance measurement splits into three decades: <b>low</b> ($<1\,\Omega$: Kelvin double bridge, ammeter–voltmeter), <b>medium</b> ($1\,\Omega$ to $100\text{ k}\Omega$: Wheatstone bridge, ohmmeter), and <b>high</b> ($>100\text{ k}\Omega$: Megger, loss-of-charge, direct deflection with guard terminal). Resistance & AC bridges carry the <b>highest weightage</b> (10/26 PYQs).</p>`)}
${SPLIT(G.wheatstoneBridge, [
  DEF('Wheatstone Bridge Null Condition', r`At balance ($I_g = 0$), the opposite-arm products are equal: $P\cdot S = Q\cdot R \implies R_x = S = \dfrac{Q}{P}R$. Bridge sensitivity is maximized when all four arms are equal ($P=Q=R=S$).`),
  STEPS('Solving Unbalanced Wheatstone Bridge', [
    r`Replace the bridge across terminals $B\text{–}D$ by its <b>Thevenin equivalent</b>: $V_{\text{th}} = E\left(\dfrac{R}{R+S} - \dfrac{P}{P+Q}\right)$ (for $r=0$).`,
    r`Compute $R_{\text{th}} = (P\parallel Q) + (R\parallel S)$.`,
    r`Galvanometer current: $I_g = \dfrac{V_{\text{th}}}{R_{\text{th}} + R_g}$.`,
  ]),
].join(''), 56)}
${bento(
  span(6, F('Wheatstone Balance & Voltage Sensitivity', r`$R_x = \dfrac{Q\,R}{P},\qquad S_v = \dfrac{\theta}{E\cdot(\Delta R/R)}$`, r`max sensitivity when $P=Q=R=S$`)),
  span(6, F('Kelvin Double Bridge (Low $R < 1\,\Omega$)', r`$R_x = \dfrac{P}{Q}R + \dfrac{q\,r}{p+q+r}\!\left(\dfrac{P}{Q} - \dfrac{p}{q}\right)$`, r`set $p/q = P/Q$ to cancel lead $r$`)),
  span(6, F('Loss-of-Charge Method (High $R$)', r`$v(t) = V_0\,e^{-t/RC} \implies R = \dfrac{t}{C\ln(V_0/V)}$`, r`measures insulation resistance ($>1\text{ M}\Omega$)`)),
  span(6, F('Ammeter–Voltmeter Systematic Error', r`$\text{Short shunt: } R_m = R_t\!\left(1 + \dfrac{R_a}{R_t}\right)$`, r`long shunt best for low $R$; short shunt best for high $R$`)),
)}
${MATRIX('Resistance Measurement Methods by Range',
  ['Range', 'Typical Value', 'Preferred Method', 'Key Feature / Error Source'],
  [
    ['<b>Low $R$</b>', r`$< 1\,\Omega$`, 'Kelvin Double Bridge, Potentiometer', 'Eliminates contact & lead resistance error'],
    ['<b>Medium $R$</b>', r`$1\,\Omega$–$100\text{ k}\Omega$`, 'Wheatstone Bridge, Substitution', 'Null method; limited by $G$ sensitivity'],
    ['<b>High $R$</b>', r`$> 100\text{ k}\Omega$`, 'Megger, Loss-of-Charge', 'Uses <b>guard terminal</b> to bypass leakage'],
  ],
)}

${h3(3, 'AC Bridges for Inductance, Capacitance & Frequency')}
${C(r`<p>All four-arm AC bridges share the universal complex balance condition $Z_1 Z_4 = Z_2 Z_3$, which yields <b>two real equations</b>: one for magnitudes ($|Z_1||Z_4| = |Z_2||Z_3|$) and one for phase angles ($\theta_1 + \theta_4 = \theta_2 + \theta_3$). Always memorize which bridge matches low-$Q$, medium-$Q$, high-$Q$, capacitance/$\tan\delta$, and frequency.</p>`)}
${SPLIT(G.maxwellBridge, [
  DEF('Maxwell Inductance–Capacitance Bridge', r`Arm 1 has $R_1 \parallel C_1$, arms 2 and 3 are pure resistors $R_2, R_3$, and arm 4 is the unknown coil $R_x + j\omega L_x$. Both balance equations are <b>frequency-independent</b>, ideal for <b>medium-$Q$ coils ($1 < Q < 10$)</b>.`),
  bento(
    span(12, F('Maxwell Bridge Balance & $Q$-Factor', r`$L_x = R_2 R_3 C_1,\quad R_x = \dfrac{R_2 R_3}{R_1},\quad Q = \omega R_1 C_1$`, r`best for $1 < Q < 10$; unsuited for high $Q$ (needs huge $R_1$)`)),
  ),
].join(''), 58)}
${MATRIX('Complete AC Bridge Selector Cheat-Table (Must Memorize)',
  ['Bridge', 'Measures', 'Balance Equations', 'Best Range / Key Feature'],
  [
    ['<b>Maxwell L-C</b>', r`$L_x, R_x$`, r`$L_x = R_2 R_3 C_1,\; R_x = R_2 R_3/R_1$`, r`Medium $Q$ ($1 < Q < 10$); $f$-indep.`],
    ['<b>Hay Bridge</b>', r`$L_x, R_x$`, r`$L_x = \frac{R_2 R_3 C_1}{1+(\omega R_1 C_1)^2},\; Q = \frac{1}{\omega R_1 C_1}$`, r`High $Q$ ($Q > 10$); $f$-dependent`],
    ['<b>Anderson</b>', r`$L_x$ (low $Q$)`, r`$L_x = \frac{C R_3}{R_4}\left[r(R_2+R_4)+R_2 R_4\right]$`, r`Very low $Q$ ($Q < 1$); precise`],
    ['<b>Owen</b>', r`$L_x, R_x$`, r`$L_x = R_2 R_3 C_1,\; R_x = R_3 C_1 / C_2$`, r`Incremental $L$; wide range`],
    ['<b>Schering</b>', r`$C_x, \tan\delta$`, r`$C_x = \frac{R_4}{R_3}C_2,\; D = \tan\delta = \omega R_4 C_4$`, r`HV capacitor loss & permittivity`],
    ['<b>Wien Bridge</b>', r`Frequency $f$`, r`$f = \dfrac{1}{2\pi\sqrt{R_1 R_2 C_1 C_2}}$`, r`$R_1=R_2, C_1=C_2 \Rightarrow f = \frac{1}{2\pi RC}$`],
    ['<b>De Sauty</b>', r`Ideal $C_x$`, r`$C_x = C_2 \dfrac{R_4}{R_3}$`, r`Lossless capacitors only`],
  ],
)}
${DIMCHK('AC Bridge Phase Check', [r`Two adjacent arms must supply opposite-sign phase shifts so $\theta_1 + \theta_4 = \theta_2 + \theta_3$.`, r`If arms 2 and 3 are purely resistive ($\theta_2=\theta_3=0$), arm 1 and arm 4 must have opposite signs (one capacitive, one inductive).`])}

${h3(4, 'Analog Indicating Instruments & Range Extension')}
${C(r`<p>Every analog indicating instrument requires three torques: <b>deflecting torque ($T_d$)</b> to move the pointer, <b>controlling torque ($T_c$)</b> (spring: $T_c = K\theta$, gravity: $T_c = K\sin\theta$) to restore equilibrium, and <b>damping torque</b> (eddy current, air friction, or fluid friction) to eliminate oscillations. At steady state, $T_d = T_c$.</p>`)}
${MATRIX('Analog Meter Types Comparison (PMMC vs MI vs EMMC vs Electrostatic)',
  ['Instrument', 'Operating Supply', 'Deflecting Torque $T_d$', 'Scale Shape', 'Primary Use / Note'],
  [
    ['<b>PMMC</b>', 'DC only', r`$T_d = NBIA \propto I_{\text{avg}}$`, 'Linear / Uniform', 'Highest sensitivity; eddy-current damping'],
    ['<b>Moving Iron (MI)</b>', 'AC & DC', r`$T_d = \frac{1}{2}I^2\frac{dL}{d\theta} \propto I_{\text{rms}}^2$`, 'Non-linear (cramped at 0)', 'Air-friction damping; reads true RMS'],
    ['<b>Electrodynamometer</b>', 'AC & DC', r`$T_d = I_1 I_2 \cos\phi \frac{dM}{d\theta}$`, 'Square-law (A/V); linear (W)', 'Transfer instrument; standard wattmeter'],
    ['<b>Electrostatic</b>', 'AC & DC (HV)', r`$T_d = \frac{1}{2}V^2\frac{dC}{d\theta} \propto V_{\text{rms}}^2$`, 'Non-linear (square-law)', 'Draws zero DC current; HV voltmeter'],
    ['<b>Rectifier Type</b>', 'AC (via bridge)', r`$\propto I_{\text{avg}}$ (reads $1.11\,I_{\text{avg}}$)`, 'Linear (AC)', 'Form factor $= 1.11$ (calibrated for sine)'],
  ],
)}
${SPLIT(G.ammeterShunt, [
  DEF('AC Ammeter Shunt Condition (All Frequencies)', r`To extend a moving-iron ammeter range by factor $m = I/I_m$ <b>independently of frequency</b>, the shunt coil must have the exact same <b>time constant</b> as the meter coil: $\dfrac{L_{\text{sh}}}{R_{\text{sh}}} = \dfrac{L_m}{R_m}$.`),
  bento(
    span(6, F('DC Ammeter Shunt ($m = I/I_m$)', r`$R_{\text{sh}} = \dfrac{R_m}{m - 1}$`, r`use manganin (low temp coeff)`)),
    span(6, F('DC Voltmeter Multiplier ($m = V/V_m$)', r`$R_{\text{se}} = R_m(m - 1)$`, r`sensitivity $S = 1/I_{\text{fsd}}\;(\Omega/\text{V})$`)),
  ),
].join(''), 58)}
${box('trap', 'Trap — PMMC on AC & Rectifier Waveform Error', r`<p>A PMMC meter connected to a pure sinusoidal AC reads <b>zero</b> (average value is 0). A full-wave rectifier meter reads <b>$1.11 \times V_{\text{avg}}$</b>; if fed a square wave ($V_{\text{rms}} = V_{\text{avg}}$), it reads $11\%$ <i>high</i> (over-reads by factor $1.11$). For a half-wave rectifier, form factor is $1.57$ (rms) or $2.22$ relative to full-wave average.</p>`)}

${h3(5, 'Measurement of Power & Energy')}
${C(r`<p>Power & energy measurement accounts for <b>6 of 26 PYQs</b>. Master the electrodynamometer wattmeter error due to pressure-coil inductance, the <b>two-wattmeter method</b> for balanced/unbalanced 3-phase loads, the 3-voltmeter method, and single-phase induction energy meter calibration.</p>`)}
${SPLIT(G.twoWattmeterPlot, [
  DEF('Two-Wattmeter Method (3-Phase, 3-Wire)', r`For any balanced 3-phase load: $W_1 = V_L I_L \cos(30^\circ - \phi)$ and $W_2 = V_L I_L \cos(30^\circ + \phi)$. Total power $P = W_1 + W_2$, reactive power $Q = \sqrt{3}(W_1 - W_2)$, and $\tan\phi = \sqrt{3}\dfrac{W_1 - W_2}{W_1 + W_2}$.`),
  bento(
    span(12, F(r`3-$\phi$ Power Factor (Balanced)`, r`$\cos\phi = \cos\!\left[\tan^{-1}\!\left(\sqrt{3}\dfrac{W_1 - W_2}{W_1 + W_2}\right)\right]$`, r`valid for balanced 3-wire loads`)),
    span(12, F(r`3-Voltmeter Method (1-$\phi$ Power)`, r`$P = \dfrac{V_s^2 - V_R^2 - V_L^2}{2R}$`, r`load in series with known $R$`)),
  ),
].join(''), 58)}
${bento(
  span(6, F(r`Wattmeter Error (PC Inductance $\beta$)`, r`$\text{CF} = \dfrac{\cos\phi}{\cos\beta\,\cos(\phi - \beta)}$`, r`reads <i>high</i> for lagging pf; <i>low</i> for leading pf`, 'trap')),
  span(6, F('Energy Meter Constant & % Error', r`$E_{\text{meas}} = \dfrac{N_{\text{rev}}}{K}\;\text{(kWh)},\quad \%\varepsilon = \dfrac{E_{\text{meas}} - E_{\text{true}}}{E_{\text{true}}}\times 100$`, r`meter constant $K$ in rev/kWh`)),
  span(12, F('Synchronizing an Alternator to Grid', r`Match 4 conditions: $\;V_1 = V_2,\quad f_1 = f_2,\quad \text{phase sequence},\quad \text{phase angle } \Delta\theta = 0$`, r`uses synchroscope, voltmeter, frequency meter, & lamps`)),
)}
${MATRIX('Two-Wattmeter Special Load Cases (Instant Recall)',
  ['Load Power Factor', 'Angle $\\phi$', 'Wattmeter Readings', 'Key Observation'],
  [
    ['<b>UPF (Pure R)</b>', r`$0^\circ$`, r`$W_1 = W_2 > 0$`, 'Equal positive readings'],
    ['<b>pf = 0.866 lag</b>', r`$30^\circ$`, r`$W_1 = 2 W_2$`, 'Ratio $W_2/W_1 = 0.5$'],
    ['<b>pf = 0.5 lag</b>', r`$60^\circ$`, r`$W_2 = 0,\; W_1 = P$`, 'One wattmeter reads zero'],
    ['<b>pf &lt; 0.5 lag</b>', r`$60^\circ < \phi < 90^\circ$`, r`$W_1 > 0,\; W_2 < 0$`, 'Reverse PC/CC of $W_2$'],
    ['<b>ZPF (Pure L/C)</b>', r`$90^\circ$`, r`$W_2 = -W_1,\; P = 0$`, 'Equal & opposite readings'],
  ],
)}
${grid(2,
  DEF('Creeping in Energy Meters', r`Slow continuous rotation of the aluminium disc when only the pressure coil is energized (no load current). Prevented by drilling <b>two diametrically opposite holes</b> in the disc.`),
  DEF('Phantom (Fictitious) Loading', r`Tests high-rating energy meters at rated power with low energy consumption: pressure coil gets rated $V$, current coil gets rated $I$ from a separate low-voltage source.`),
)}

${h3(6, 'Digital Voltmeters (DVMs) & Displays')}
${C(r`<p>Digital voltmeters convert analog voltage into a discrete count displayed on a $3\tfrac{1}{2}$-digit or $4\tfrac{1}{2}$-digit readout. The <b>dual-slope integrating DVM</b> is the standard precision architecture because it inherently rejects 50/60 Hz power-line hum (NMRR) and is independent of clock frequency and RC drift.</p>`)}
${bento(
  span(4, F('Resolution of $n$-Full-Digit DVM', r`$R = \dfrac{1}{10^n}$`, r`for $3\tfrac{1}{2}$ digits: $1/1000 = 0.001$`)),
  span(4, F('Sensitivity on Range $V_{\text{fs}}$', r`$S = R \times V_{\text{fs}}$`, r`e.g. $0.001 \times 1\text{ V} = 1\text{ mV}$`)),
  span(4, F('Max Reading ($3\tfrac{1}{2}$-Digit)', r`$\text{Max} = 1999$`, r`half digit displays only $0$ or $1$`)),
  span(6, F('Dual-Slope Integrating DVM Relation', r`$V_{\text{in}}\,T_1 = V_{\text{ref}}\,T_2 \implies V_{\text{in}} = V_{\text{ref}}\dfrac{T_2}{T_1}$`, r`$R, C$ and clock drift cancel out!`)),
  span(6, F('Power-Line Hum Rejection', r`$T_1 = \dfrac{k}{f_{\text{line}}}\quad (k \in \mathbb{Z}^+)$`, r`e.g. $T_1 = 20\text{ ms}$ (or $100\text{ ms}$) rejects 50 Hz`)),
)}
${MATRIX('ADC / DVM Architecture Comparison',
  ['Type', 'Conversion Time', 'Noise Rejection', 'Key Trade-off'],
  [
    ['<b>Ramp / Single-Slope</b>', 'Variable (slow)', 'Moderate', 'Depends on $R, C$ & clock stability'],
    ['<b>Dual-Slope Integrating</b>', 'Slow (20–100 ms)', '<b>Excellent</b> (NMRR)', 'Independent of $R, C$ & clock drift'],
    ['<b>Successive Approx. (SAR)</b>', r`Fast ($n$ clock cycles)`, 'Low', 'Needs sample-and-hold; fixed speed'],
    ['<b>Flash (Parallel)</b>', 'Fastest (1 cycle)', 'Low', r`Requires $2^n - 1$ comparators`],
  ],
)}

${h3(7, 'Potentiometers & Instrument Transformers (CT / PT)')}
${C(r`<p><b>Potentiometers</b> measure unknown DC/AC voltages by null comparison — drawing <b>zero current</b> at balance, so they introduce zero loading error. <b>Instrument transformers (CT and PT)</b> extend AC meters/relays to high currents and voltages while providing galvanic isolation.</p>`)}
${SPLIT(G.ctPtFlow, [
  DEF('CT vs PT Safety & Connection Rules', r`<b>CT (Current Transformer)</b>: primary connected in <b>series</b> with line (few turns); secondary rated 5 A or 1 A. <b>NEVER open-circuit CT secondary</b> while energized (causes huge flux, core saturation, dangerous HV, and insulation failure). <b>PT (Potential Transformer)</b>: primary connected in <b>parallel</b>; secondary rated 110 V; never short-circuit secondary.`),
  bento(
    span(6, F('Transformation Ratio ($R$) vs Nominal ($K_n$)', r`$R = \dfrac{I_p}{I_s},\qquad K_n = \dfrac{N_s}{N_p}\;(\text{CT})$`, r`ratio error $= \frac{K_n - R}{R}\times 100\%$`)),
    span(6, F('DC Potentiometer Unknown Voltage', r`$V_x = V_{\text{std}}\dfrac{L_x}{L_{\text{std}}}$`, r`standardize first with Weston cell (1.0186 V)`)),
  ),
].join(''), 58)}
${bento(
  span(6, F('CT Ratio (Approx.) & Phase Angle Error', r`$R \approx n + \dfrac{I_e\sin(\alpha+\delta)}{I_s},\quad \theta \approx \dfrac{180^\circ}{\pi}\dfrac{I_e\cos(\alpha+\delta)}{n I_s}$`, r`$I_e$: exciting current; $\delta$: burden angle`)),
  span(6, F('AC Potentiometer Types', r`$\text{Polar: } V\angle\theta\qquad\text{vs}\qquad \text{Coordinate: } V_x + jV_y$`, r`must match freq, magnitude, & phase`)),
)}

${h3(8, 'Cathode Ray Oscilloscope (CRO) & Lissajous Figures')}
${C(r`<p>The CRO displays instantaneous voltage waveforms using electrostatic deflection of an electron beam. In XY mode, applying two sinusoids produces <b>Lissajous figures</b> used to measure unknown frequency ratios and phase angles.</p>`)}
${SPLIT(G.lissajousPlot, [
  DEF('Electrostatic Deflection & Sensitivity', r`Beam deflection on the screen is $D = \dfrac{L\,l_d\,V_d}{2\,d\,V_a}$, where $V_a$ is the accelerating anode voltage and $V_d$ is the deflecting plate voltage. Deflection sensitivity $S = \dfrac{D}{V_d}\;(\text{m/V})$ is inversely proportional to $V_a$.`),
  bento(
    span(12, F('Frequency Ratio (Lissajous)', r`$\dfrac{f_y}{f_x} = \dfrac{n_h\text{ (horiz. tangencies)}}{n_v\text{ (vert. tangencies)}}$`, r`count edge touches of enclosing box`)),
    span(12, F(r`Phase Angle $\phi$ (Same Freq)`, r`$\sin\phi = \dfrac{y_0}{Y_m} = \dfrac{x_0}{X_m}$`, r`0°/180°: line · 90°: circle (if $X_m=Y_m$)`)),
  ),
].join(''), 56)}

${h3(9, 'Worked examples')}
${ex('Ex 1 · Balanced Wheatstone Bridge & Accuracy (GATE EE 2022 / 2026)',
  r`<p>In a balanced Wheatstone bridge ABCD, $R_{AB} = 1\text{ k}\Omega \pm 2.1\%$, $R_{BC} = 100\,\Omega \pm 0.5\%$, $R_{DA} = 300\,\Omega \pm 0.4\%$, and $R_{CD}$ is unknown. Find $R_{CD}$ and its limiting error.</p>
  <p><b>Solution:</b> Opposite-arm balance: $R_{AB}\cdot R_{CD} = R_{BC}\cdot R_{DA} \implies R_{CD} = \dfrac{100 \times 300}{1000} = 30\,\Omega$.<br>
  Limiting error (quotient/product adds magnitudes): $\%\varepsilon_{CD} = 2.1\% + 0.5\% + 0.4\% = 3.0\%$.</p>`,
  r`Answer: $R_{CD} = 30\,\Omega \pm 3.0\%$ (i.e., $30\,\Omega \pm 0.9\,\Omega$).`
)}
${ex('Ex 2 · Moving-Iron Ammeter Shunt for All Frequencies (GATE EE 2018)',
  r`<p>A 0–1 A MI ammeter has $R_m = 50\text{ m}\Omega$ and $L_m = 0.1\text{ mH}$. Find the shunt resistance $R_{\text{sh}}$ and time constant $\tau_{\text{sh}}$ to extend its range to 0–10 A for all operating frequencies.</p>
  <p><b>Solution:</b> Multiplication factor $m = I/I_m = 10/1 = 10$.<br>
  $R_{\text{sh}} = \dfrac{R_m}{m-1} = \dfrac{50}{9} = 5.56\text{ m}\Omega$.<br>
  For frequency independence, $\tau_{\text{sh}} = \tau_m = \dfrac{L_m}{R_m} = \dfrac{0.1\times 10^{-3}}{50\times 10^{-3}} = 2\text{ ms}$.</p>`,
  r`Answer: $\tau_{\text{sh}} = 2\text{ ms},\; R_{\text{sh}} = 5.56\text{ m}\Omega$.`
)}
${ex('Ex 3 · Worst-Case Error in Power Factor (GATE EE 2017 S1)',
  r`<p>A single-phase load measures $V = 220\text{ V} \pm 1\%$, $I = 5.0\text{ A} \pm 1\%$, and $W = 555\text{ W} \pm 2\%$. Find the worst-case error in calculated power factor.</p>
  <p><b>Solution:</b> $\text{pf} = \dfrac{W}{V \cdot I}$. Since it is a pure product/quotient, worst-case relative errors simply add:<br>
  $\%\varepsilon_{\text{pf}} = \%\varepsilon_W + \%\varepsilon_V + \%\varepsilon_I = 2\% + 1\% + 1\% = 4\%$.</p>`,
  r`Answer: $4\%$ (check: if asked for absolute error, multiply by $\text{pf} = 555/(220\times 5) = 0.5045$).`
)}
${ex('Ex 4 · Standard Deviation of Parallel Resistors (GATE EE 2017 S2)',
  r`<p>Two resistors $R_1, R_2$ have independent additive uncertainties $\Delta R_1, \Delta R_2$. Find the standard deviation $\sigma_R$ of $R = R_1 \parallel R_2$.</p>
  <p><b>Solution:</b> $R = \dfrac{R_1 R_2}{R_1+R_2} \implies \dfrac{\partial R}{\partial R_1} = \left(\dfrac{R_2}{R_1+R_2}\right)^{\!2}$, $\dfrac{\partial R}{\partial R_2} = \left(\dfrac{R_1}{R_1+R_2}\right)^{\!2}$.<br>
  By RSS: $\sigma_R = \sqrt{\left(\dfrac{R_2}{R_1+R_2}\right)^{\!4} \Delta R_1^2 + \left(\dfrac{R_1}{R_1+R_2}\right)^{\!4} \Delta R_2^2}$.</p>`,
  r`Answer: $\sigma_R = \dfrac{\sqrt{R_2^4\,\Delta R_1^2 + R_1^4\,\Delta R_2^2}}{(R_1 + R_2)^2}$.`
)}
${ex('Ex 5 · Three-Voltmeter Method for Active Power (GATE EE 2025)',
  r`<p>A single-phase RL load is connected to a $200\text{ V}$ AC source through a $2\,\Omega$ resistor. Readings: $V_s = 200\text{ V}$, $V_R = 9\text{ V}$, $V_L = 195\text{ V}$. Find load active power.</p>
  <p><b>Solution:</b> By law of cosines on the phasor triangle, $V_s^2 = V_R^2 + V_L^2 + 2 V_R V_L \cos\phi_L$, and since $I = V_R/R$, active power is:<br>
  $P = \dfrac{V_s^2 - V_R^2 - V_L^2}{2R} = \dfrac{200^2 - 9^2 - 195^2}{2\times 2} = \dfrac{40000 - 81 - 38025}{4} = \dfrac{1894}{4} = 473.5\text{ W}$ (use exact measured $V_L$).</p>`,
  r`Answer: $P = \dfrac{V_s^2 - V_R^2 - V_L^2}{2R}$ — instant 1-line NAT shortcut.`
)}
${ex('Ex 6 · Two-Wattmeter Method on Balanced Load',
  r`<p>Two wattmeters connected to a balanced 3-phase load read $W_1 = 2000\text{ W}$ and $W_2 = -500\text{ W}$. Find total active power and power factor.</p>
  <p><b>Solution:</b> $P = W_1 + W_2 = 2000 + (-500) = 1500\text{ W}$.<br>
  $\tan\phi = \sqrt{3}\dfrac{W_1 - W_2}{W_1 + W_2} = \sqrt{3}\dfrac{2500}{1500} = 2.887 \implies \phi = 70.9^\circ \implies \cos\phi = 0.327$.</p>`,
  r`Answer: $P = 1500\text{ W},\; \text{pf} = 0.327$ (lagging).`
)}

${h3(10, 'Last-minute checklist')}
${PTS('Last-Minute Exam Checklist', [
  r`<b>Limiting vs RSS:</b> Add linearly for $\pm\%$ specs; add in quadrature ($\sqrt{\sum}$) for independent $\sigma_i$.`,
  r`<b>Wheatstone & Kelvin:</b> $P S = Q R$ at balance; Kelvin cancels lead $r$ when $p/q = P/Q$.`,
  r`<b>AC Bridges:</b> Maxwell = medium $Q$ ($1<Q<10$); Hay = high $Q$ ($Q>10$); Anderson = low $Q$ ($Q<1$); Schering = $C_x$ & $\tan\delta$; Wien = frequency.`,
  r`<b>Range Extension:</b> Shunt $R_{\text{sh}} = R_m/(m-1)$; AC MI shunt needs $\tau_{\text{sh}} = \tau_m$ ($L_{\text{sh}}/R_{\text{sh}} = L_m/R_m$).`,
  r`<b>Two-Wattmeter:</b> $\text{pf}=0.5 \Rightarrow W_2=0$; $\text{pf}<0.5 \Rightarrow W_2<0$; $\text{pf}=0 \Rightarrow W_2=-W_1$.`,
  r`<b>Dual-Slope DVM:</b> $V_{\text{in}} = V_{\text{ref}} T_2/T_1$; rejects 50 Hz hum when $T_1 = k/50\text{ s}$.`,
  r`<b>CT vs PT:</b> CT in series, secondary <b>never open</b>; PT in parallel, secondary <b>never short</b>.`,
  r`<b>Lissajous:</b> $f_y/f_x = n_h/n_v$; same-freq phase $\sin\phi = y_0/Y_m$.`,
])}
{{CTA}}
`
