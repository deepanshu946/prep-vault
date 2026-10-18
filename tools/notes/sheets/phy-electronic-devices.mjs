// JEE Main Physics, Electronic Devices: long concept sheet. Build with: node tools/notes/build_sheet.mjs phy/electronic-devices --dpi 55
// Sources: Opus brief content/learn/research/jee_main/phy/electronic-devices.md + Haiku notes electronic-devices-concepts.md; every formula and example re-derived (numbers rechecked in Python).
// Left out on purpose (brief): transistors, communication systems, op-amps, XOR/XNOR, the "acceptor level 6 eV" PYQ typo, the Shockley equation (form varies by book).
// Figures come from ./figs/phy-electronic-devices.mjs (drawn by a Haiku agent, checked in the main session). Pages are packed automatically (autopage.mjs).
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/phy-electronic-devices.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'From energy bands to circuits: what makes a semiconductor, how doping and the p-n junction give a diode, how diodes rectify, what Zener diodes, LEDs, photodiodes and solar cells do, and how logic gates combine. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XII · Semiconductor Electronics: Materials, Devices and Simple Circuits'],
  scope: 'energy bands · intrinsic and extrinsic semiconductors · p-n junction diode and its I-V characteristics · rectifiers · Zener diode as a regulator · LED, photodiode, solar cell · logic gates (OR, AND, NOT, NAND, NOR).',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Energy bands and semiconductors')}
${SPLIT(G.bands, [DEF('Energy bands', r`In a solid the electron energy levels merge into bands. The <b>valence band</b> is full; the <b>conduction band</b> above it is where electrons can carry current; between them lies the <b>forbidden gap</b> $E_g$. The size of the gap sorts materials: no gap in a conductor, a small gap ($\sim1$ eV) in a semiconductor, a large gap ($>3$ eV) in an insulator.`)].join(''), 96)}
${T('Conductor, semiconductor, insulator', ['', 'Conductor', 'Semiconductor', 'Insulator'], [
  [r`Bands`, 'valence and conduction bands overlap', r`narrow gap: Si $1.1$ eV, Ge $0.72$ eV, GaAs $1.42$ eV`, r`wide gap, $E_g>3$ eV`],
  [r`Resistivity ($\Omega$ m)`, r`$10^{-8}$ to $10^{-2}$`, r`$10^{-5}$ to $10^{6}$`, r`$10^{11}$ to $10^{19}$`],
  [r`Effect of heating`, 'resistance rises', 'resistance <b>falls</b> (more carriers)', 'little change']])}
${C(r`<ul class="cl">
<li><b>Intrinsic</b> (pure) semiconductor: each broken bond frees an electron and leaves a hole, so $n_e=n_h=n_i$. Heat or light across the gap makes pairs.</li>
<li><b>n-type</b>: doped with a pentavalent atom (P, As): the extra electron is a <b>donor</b> level just below the conduction band; majority carriers are electrons. <b>p-type</b>: doped with a trivalent atom (B, Al, In): an <b>acceptor</b> level just above the valence band; majority carriers are holes.</li>
<li>Doped crystals are still <b>electrically neutral</b>; "n" or "p" names the majority carrier, not a net charge.</li>
</ul>`)}
${grid(3,
  F('Mass-action law', r`$n_en_h=n_i^2$`, r`at equilibrium for any doping: n-type with $N_D\gg n_i$: $n_e\approx N_D$, $n_h=\dfrac{n_i^2}{N_D}$`),
  F('Conductivity', r`$\sigma=e(n_e\mu_e+n_h\mu_h),\ \ \rho=\dfrac1\sigma$`, r`$\mu$ mobility; $v_d=\mu E$`),
  F('Photon across the gap', r`$\lambda_{max}=\dfrac{hc}{E_g}=\dfrac{1240}{E_g(\text{eV})}$ nm`, r`light of longer wavelength cannot lift an electron over the gap`))}
${grid(2,
  box('trap', 'Trap', r`<p>Heating <b>lowers</b> a semiconductor's resistance (more pairs), opposite to a metal. A crystal does not become charged by doping.</p>`),
  QC(r`Silicon has $n_i=1.5\times10^{10}\ \text{cm}^{-3}$ and is doped with $N_D=10^{15}\ \text{cm}^{-3}$. Hole density?`, r`$n_h=\dfrac{n_i^2}{N_D}=\dfrac{2.25\times10^{20}}{10^{15}}=2.25\times10^5\ \text{cm}^{-3}$.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'The p-n junction diode')}
${SPLIT(G.pnJunction, [DEF('p-n junction', r`Joining p and n material, holes diffuse into the n side and electrons into the p side. They leave behind fixed ions, so a <b>depletion layer</b> forms with no free carriers and an internal field that opposes further diffusion. The potential difference across it is the <b>barrier potential</b>, about $0.7$ V for Si and $0.3$ V for Ge.`)].join(''), 96)}
${SPLIT(G.diodeIV, [PTS('Biasing', [
  r`<b>Forward bias</b> (p to the positive terminal): the external voltage lowers the barrier and thins the depletion layer; current is negligible until the <b>knee</b> voltage, then rises steeply.`,
  r`<b>Reverse bias</b>: the barrier grows and the layer widens; only a tiny, nearly constant <b>reverse saturation current</b> of minority carriers flows, until breakdown at a large reverse voltage.`,
  r`An ideal diode is a wire in forward bias and an open gap in reverse.`
])].join(''), 96)}
${grid(3,
  F('Dynamic resistance', r`$r_d=\dfrac{\Delta V}{\Delta I}$`, r`inverse slope of the forward curve at the operating point (very large in reverse)`),
  F('Knee voltage', r`Si $\approx0.7$ V, Ge $\approx0.3$ V`, r`below it the forward current is negligible`),
  F('Depletion width', r`$N_Ax_p=N_Dx_n$`, r`the layer reaches farther into the more lightly doped side`))}
${STEPS('Diode in a circuit', [
  r`Decide for each diode whether it is forward biased (anode more positive than cathode by the knee voltage).`,
  r`Replace a forward diode by a wire (or a $0.7$ V drop); remove any reverse-biased diode.`,
  r`Solve the resulting resistor circuit.`])}
${grid(2,
  box('trap', 'Trap', r`<p>Check the polarity before replacing a diode: a reverse-biased diode carries <b>no</b> current in the circuit problems. For a precise current use $0.7$ V for silicon unless told otherwise.</p>`),
  QC(r`A $10$ V cell, a $1$ k$\Omega$ resistor and a forward-biased silicon diode in series. Current?`, r`$I=\dfrac{10-0.7}{1000}=9.3$ mA.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Rectifiers')}
${C(r`<p>A diode passes current only one way, so it turns alternating voltage into pulsating direct voltage: <b>rectification</b>. A capacitor across the load (a filter) smooths the pulses by charging at the peaks.</p>`)}
${FIGROW(G.halfWave, G.fullWave)}
${T('Half-wave against full-wave (ideal diodes, peak $V_m$)', ['', 'Half-wave', 'Full-wave'], [
  ['Diodes', 'one', 'two (centre-tap) or four (bridge)'],
  ['Output frequency', r`$f$ (same as input)`, r`$2f$ (mains $50$ Hz gives $100$ Hz)`],
  [r`Average (dc) value`, r`$V_{dc}=\dfrac{V_m}{\pi}$`, r`$V_{dc}=\dfrac{2V_m}{\pi}$`],
  ['Ripple factor', r`$1.21$`, r`$0.48$`],
  ['Efficiency', r`$\dfrac{4}{\pi^2}\approx40.5\%$`, r`$\dfrac{8}{\pi^2}\approx81.1\%$`]], r`Books often quote $40.6\%$ and $81.2\%$ for the same ideal-diode efficiencies; use the value among the options.`)}
${grid(2,
  box('key', 'Key idea', r`<p>Full-wave rectification uses both half-cycles, so it has twice the frequency, twice the average value and a smoother output than half-wave.</p>`),
  box('trap', 'Trap', r`<p>$V_{dc}$ is the <b>average</b> of the output, not its RMS value. For a sine input the RMS is $V_m/\sqrt2$ (full-wave) or $V_m/2$ (half-wave).</p>`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Zener diode, LED, photodiode and solar cell')}
${SPLIT(G.zenerReg, [DEF('Zener diode', r`A heavily doped diode designed to work in reverse <b>breakdown</b>, where the voltage across it stays almost fixed at $V_Z$ while the current varies widely. In reverse bias it can hold a load at $V_Z$ against changes in the supply: a voltage regulator.`)].join(''), 96)}
${grid(3,
  F('Regulator currents', r`$I_s=\dfrac{V_{in}-V_Z}{R_s}$<br>$I_L=\dfrac{V_Z}{R_L},\ \ I_Z=I_s-I_L$`, r`$I_Z\ge0$ is needed for regulation`),
  F('Largest Zener current', r`$I_{Z,max}=\dfrac{P_{max}}{V_Z}$`, r`power rating over the Zener voltage`),
  F('Safe series resistor', r`$R_{s,min}=\dfrac{V_{in}-V_Z}{I_{Z,max}}$`, r`worst case: the load is removed and the Zener takes all of $I_s$`))}
${SPLIT(G.photoIV, [T('Light-sensitive and light-emitting diodes', ['Device', 'Bias', 'Action'], [
  ['LED', 'forward', r`electrons and holes recombine at the junction and emit a photon of energy about $E_g$, $\lambda=\dfrac{1240}{E_g}$ nm`],
  ['Photodiode', 'reverse', r`photons with $h f\ge E_g$ make pairs; reverse current rises with the light intensity`],
  ['Solar cell', 'none', r`light makes pairs across the junction; the cell delivers power: I-V curve in the <b>fourth quadrant</b> ($V_{oc}$, $I_{sc}$)`]])].join(''), 96)}
${grid(2,
  box('trap', 'Trap', r`<p>A Zener regulates in <b>reverse</b> breakdown; forward it is an ordinary diode. An LED is forward biased and emits; a photodiode is <b>reverse</b> biased and detects. A solar cell needs no bias.</p>`),
  QC(r`A $10$ V, $0.4$ W Zener runs from $15$ V. Smallest safe series resistance?`, r`$I_{Z,max}=\dfrac{0.4}{10}=0.04$ A; $R_s=\dfrac{15-10}{0.04}=125\ \Omega$.`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Logic gates')}
${SPLIT(G.gates, [DEF('Logic gate', r`A circuit with one or two inputs and one output, each either $0$ (low) or $1$ (high), whose output follows a fixed rule given by its <b>truth table</b>. A small circle (bubble) on a symbol means inversion: AND with a bubble is NAND, OR with a bubble is NOR.`)].join(''), 96)}
${T('Truth tables', [r`$A$`, r`$B$`, 'OR', 'AND', 'NAND', 'NOR', r`NOT $A$`], [
  ['0', '0', '0', '0', '1', '1', '1'],
  ['0', '1', '1', '0', '1', '0', '1'],
  ['1', '0', '1', '0', '1', '0', '0'],
  ['1', '1', '1', '1', '0', '0', '0']], r`$Y=A+B$ (OR) · $Y=A\cdot B$ (AND) · $Y=\bar A$ (NOT) · $Y=\overline{A\cdot B}$ (NAND) · $Y=\overline{A+B}$ (NOR)`)}
${grid(2,
  F('De Morgan', r`$\overline{A+B}=\bar A\cdot\bar B$<br>$\overline{A\cdot B}=\bar A+\bar B$`, r`push a bar inward and swap $+$ and $\cdot$`),
  F('Identities', r`$A+\bar A=1,\ A\cdot\bar A=0$<br>$A+AB=A,\ \bar{\bar A}=A$`, r`also $A+A=A$ and $A\cdot A=A$`))}
${T('Universal gates', ['To make', 'From NAND', 'From NOR'], [
  ['NOT', r`tie the two inputs: $\overline{A\cdot A}=\bar A$`, r`tie the two inputs: $\overline{A+A}=\bar A$`],
  ['AND', 'NAND followed by a NOT', 'NOT on each input, then NOR'],
  ['OR', 'NOT on each input, then NAND', 'NOR followed by a NOT']], r`NAND and NOR can build every other gate, so each is called a <b>universal gate</b>.`)}
${STEPS('A gate circuit in four steps', [
  r`Label every internal wire.`,
  r`Fill the truth table column by column, wire by wire (four rows for two inputs, eight for three).`,
  r`Match the output column to a named gate, or simplify with De Morgan first.`,
  r`Shortcut: test the all-zero input; an output of $1$ points to NAND or NOR style, $0$ to AND or OR style. One mixed input then decides.`])}
${grid(2,
  box('trap', 'Trap', r`<p>Do not skip a bubble: it inverts the output. One wrong column in a table carries through to the answer; check each internal wire.</p>`),
  QC(r`$Y=\overline{A+B}+A\bar B$ with $A=0$, $B=1$. Value of $Y$?`, r`$\overline{0+1}=0$ and $A\bar B=0\cdot0=0$, so $Y=0$.`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Worked examples')}
${grid(2,
  ex('Zener, two supplies', r`<p>A $10$ V Zener rated $0.5$ W runs from $25$ V. Series resistor to protect it?</p>`, r`$I_{Z,max}=\dfrac{0.5}{10}=0.05$ A; $R_s=\dfrac{25-10}{0.05}=300\ \Omega$`),
  ex('Zener with a load', r`<p>$V_{in}=20$ V, $R_s=500\ \Omega$, $V_Z=10$ V, $R_L=1$ k$\Omega$. Find $I_s$, $I_L$, $I_Z$.</p>`, r`$I_s=\dfrac{10}{500}=20$ mA; $I_L=\dfrac{10}{1000}=10$ mA; $I_Z=20-10=10$ mA ($\ge0$: regulating)`))}
${grid(2,
  ex('Half-wave average', r`<p>A half-wave rectifier has a peak input of $10$ V. Average output?</p>`, r`$V_{dc}=\dfrac{V_m}{\pi}=\dfrac{10}{\pi}\approx3.18$ V`),
  ex('Full-wave frequency', r`<p>A full-wave rectifier is fed from $50$ Hz mains. Output frequency?</p>`, r`$2\times50=100$ Hz`))}
${grid(2,
  ex('LED colour', r`<p>An LED has $E_g=2.0$ eV. Wavelength emitted? And for GaAs ($1.42$ eV)?</p>`, r`$\dfrac{1240}{2.0}=620$ nm (red); GaAs: $\dfrac{1240}{1.42}\approx873$ nm (infrared)`),
  ex('Dynamic resistance', r`<p>On the forward curve $\Delta V=0.1$ V gives $\Delta I=2$ mA. $r_d$?</p>`, r`$r_d=\dfrac{\Delta V}{\Delta I}=\dfrac{0.1}{2\times10^{-3}}=50\ \Omega$`))}
${grid(2,
  ex('Hole density', r`<p>Silicon: $n_i=1.5\times10^{10}$ cm$^{-3}$, $N_D=10^{15}$ cm$^{-3}$. Minority carrier density?</p>`, r`$n_h=\dfrac{n_i^2}{N_D}=2.25\times10^5$ cm$^{-3}$ (mass-action law)`),
  ex('A gate from NANDs', r`<p>Two NAND gates: the first takes $A$ and $B$; its output goes to both inputs of the second. Output?</p>`, r`first: $\overline{AB}$; second ties its inputs, so it inverts: $\overline{\overline{AB}}=AB$, an AND gate`))}

${h3(7, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Which way is each diode biased? Is the quantity average or RMS? Which $hc$ does the question give? Did you check every bubble on the gate symbols?</p>`)}
<ul class="check">
  <li>Gap: conductor none, semiconductor about $1$ eV, insulator $>3$ eV; heating lowers a semiconductor's resistance.</li>
  <li>$n_en_h=n_i^2$; $\sigma=e(n_e\mu_e+n_h\mu_h)$; $n$-type donors give electrons, $p$-type acceptors give holes; both neutral.</li>
  <li>Forward: knee $0.7$ V (Si), $0.3$ V (Ge); reverse: tiny saturation current; $r_d=\Delta V/\Delta I$.</li>
  <li>Half-wave: $f$, $V_{dc}=V_m/\pi$; full-wave: $2f$, $V_{dc}=2V_m/\pi$.</li>
  <li>Zener (reverse): $I_{Z,max}=P/V_Z$, $R_s=(V_{in}-V_Z)/I_{Z,max}$; LED forward, photodiode reverse, solar cell fourth quadrant.</li>
  <li>OR $A+B$, AND $AB$, NOT $\bar A$, NAND $\overline{AB}$, NOR $\overline{A+B}$; De Morgan; NAND and NOR are universal.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}`, { title: 'Electronic Devices', meta })
