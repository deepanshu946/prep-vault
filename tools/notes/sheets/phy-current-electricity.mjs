// JEE Main Physics, Current Electricity: long concept sheet. Build and check with: node tools/notes/build_sheet.mjs phy/current-electricity --dpi 55
// Sources: Opus brief content/learn/research/jee_main/phy/current-electricity.md + Haiku notes current-electricity-concepts.md; every formula and example re-derived (numbers rechecked in Python).
// Figures come from ./figs/phy-current-electricity.mjs. Pages are packed automatically (autopage.mjs).
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/phy-current-electricity.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Charges in motion in conductors: drift velocity, resistance and resistivity, resistor networks and heating, cells with internal resistance, Kirchhoff\'s laws and bridges, meters, and the charging of a capacitor through a resistor. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XII · Current Electricity'],
  scope: 'current and drift velocity · Ohm\'s law and resistivity · temperature dependence · series and parallel · power and heating · cells and internal resistance · Kirchhoff\'s laws · Wheatstone and metre bridge · potentiometer · ammeter and voltmeter · RC circuits.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Electric current and drift velocity')}
${DEF('Electric current', r`The charge crossing a cross-section per unit time, $I=dq/dt$ (ampere, C/s). Current is a scalar: it has a sense along the wire, but currents add algebraically at a junction, not as vectors. The conventional direction is that of positive charge, <b>opposite</b> to the flow of electrons.`)}
${SPLIT(G.drift_s, C(r`<ul class="cl">
<li>The free electrons of a metal move randomly at about $10^5$ m/s and collide with the lattice every $\tau\sim10^{-14}$ s. An electric field adds a tiny steady <b>drift</b> against $\vec E$, of the order of $10^{-4}$ m/s.</li>
<li>The current is carried at the drift speed, but the field that sets all the electrons moving travels along the wire at nearly the speed of light, so a lamp lights at once.</li>
<li>Current density $J=I/A$ (A/m$^2$) is a vector along $\vec E$; it tells how the current is spread over the cross-section.</li>
</ul>`), 62)}
${grid(3,
  F('Current and charge', r`$I=\dfrac{dq}{dt}$<br>$q=\displaystyle\int I\,dt$`, r`charge passed = area under the $I$-$t$ graph; for steady current $q=It$`),
  F('Current from drift', r`$I=neAv_d$`, r`$n$ free electrons per m$^3$, $A$ area, $v_d$ drift speed`),
  F('Drift speed and mobility', r`$v_d=\dfrac{eE\tau}{m}$<br>$\mu=\dfrac{v_d}{E}=\dfrac{e\tau}{m}$`, r`mobility in m$^2$/(V s); $e=1.6\times10^{-19}$ C`))}
${DERIVE('From the electron picture to Ohm\'s law', [
  [r`$I=\dfrac{\Delta q}{\Delta t}=\dfrac{(nA\,v_d\Delta t)\,e}{\Delta t}=neAv_d$`, r`electrons in a length $v_d\Delta t$ cross the section in time $\Delta t$`],
  [r`$v_d=a\tau=\dfrac{eE}{m}\tau$`, 'after each collision the speed starts again from zero on average'],
  [r`$J=nev_d=\dfrac{ne^2\tau}{m}E=\sigma E$`, r`so $\sigma=\dfrac{ne^2\tau}m$ and $\rho=\dfrac1\sigma=\dfrac{m}{ne^2\tau}$`],
  [r`$V=El,\ I=JA\ \Rightarrow\ R=\dfrac VI=\dfrac{\rho l}{A}$`, 'uniform wire of length $l$']])}
${grid(2,
  WHY(r`<p>In a wire of changing cross-section the current $I$ is the same everywhere (charge does not pile up), so $J$, $E$ and $v_d$ are all proportional to $1/A$: the electrons drift fastest where the wire is thinnest.</p>`),
  box('trap', 'Trap', r`<p>Drift speed is not the speed of the signal and not the thermal speed. For the same field, a hotter wire has a smaller $\tau$, hence a smaller $v_d$ and a larger resistivity.</p>`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, "Ohm's law, resistance and resistivity")}
${DEF("Ohm's law", r`For many conductors at constant temperature the potential difference is proportional to the current, $V=IR$. $R$ is the <b>resistance</b> of that particular piece (ohm, $\Omega$); the <b>resistivity</b> $\rho$ ($\Omega$ m) belongs to the material, and the conductivity is $\sigma=1/\rho$.`)}
${SPLIT(G.viGraphs, PTS('Ohmic and non-ohmic', [
  r`<b>Ohmic</b>: a straight $V$-$I$ line through the origin, constant $R$ (metals at constant temperature).`,
  r`<b>Non-ohmic</b>: a curved or one-way graph. A lamp filament curves because it heats and $R$ rises; a diode conducts one way, with a threshold voltage.`,
  r`For a non-ohmic device $R=V/I$ at the working point, not $dV/dI$.`
]), 96)}
${grid(3,
  F('Resistance of a wire', r`$R=\dfrac{\rho l}{A}$`, r`$l$ in m, $A$ in m$^2$; $A=\pi r^2=\dfrac{\pi d^2}{4}$ for a round wire`),
  F('Conductance, conductivity', r`$G=\dfrac1R,\ \ \sigma=\dfrac1\rho$`, r`siemens (S) and S/m; $\vec J=\sigma\vec E$ is Ohm's law at a point`),
  F('Resistivity of a metal', r`$\rho=\dfrac{m}{ne^2\tau}$`, r`copper $1.7\times10^{-8}\ \Omega$ m; nichrome about $10^{-6}\ \Omega$ m`))}
${T('Stretching and cutting a wire (volume and material fixed)', ['Change', 'Resistance', 'Why'], [
  ['Length $\\times n$', r`$R\to n^2R$`, r`area falls to $A/n$, so $R\propto l/A\propto l^2$`],
  ['Small stretch by $x\\%$', r`$R$ rises by about $2x\\%$`, r`$(1+x)^2\approx1+2x$`],
  ['Radius scaled by $k$', r`$R\to R/k^4$`, r`$l\propto1/r^2$ and $A\propto r^2$`],
  [r`Cut into $n$ equal pieces, pieces in parallel`, r`$R/n^2$`, r`each piece $R/n$, then $n$ in parallel`],
  [r`Two wires of the same material and mass`, r`$R\propto l^2$`, 'same volume, so $A\\propto1/l$']])}
${grid(2,
  box('key', 'Key idea', r`<p>Resistance depends on shape; resistivity does not. Heaters use nichrome (high $\rho$, high melting point, resists oxidation); standard resistors use manganin or constantan (almost no change with temperature).</p>`),
  QC(r`Two wires of the same material and mass have lengths $l$ and $2l$. Ratio of their resistances?`, r`same volume, $A\propto1/l$, so $R\propto l^2$: $1:4$.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Temperature and the colour code')}
${SPLIT(G.rhoT, [C(r`<ul class="cl">
<li><b>Metals</b>: more lattice vibration at higher $T$ shortens $\tau$, so $\rho$ <b>rises</b> ($\alpha>0$).</li>
<li><b>Semiconductors</b>: more carriers are freed at higher $T$ (larger $n$), so $\rho$ <b>falls</b> ($\alpha<0$).</li>
<li><b>Alloys</b> (manganin, constantan, nichrome): $\rho$ nearly constant, $\alpha\approx0$.</li>
</ul>`)].join(''), 96)}
${grid(3,
  F('Resistance and temperature', r`$R_T=R_0\left[1+\alpha(T-T_0)\right]$`, r`$\alpha$ in K$^{-1}$, taken from the reference $T_0$; the same form holds for $\rho$; valid over a modest range`),
  F('Ratio at two temperatures', r`$\dfrac{R_2}{R_1}=\dfrac{1+\alpha t_2}{1+\alpha t_1}$`, r`with $t$ measured from the reference (usually $0^\circ$C)`),
  F('Zero net change with $T$', r`$R_1\alpha_1+R_2\alpha_2=0$`, r`two resistors in series with opposite-sign $\alpha$: the total $R$ stays almost constant`))}
${T('Four-band resistor colour code', ['Black', 'Brown', 'Red', 'Orange', 'Yellow', 'Green', 'Blue', 'Violet', 'Grey', 'White'], [
  ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9']], r`Bands: first digit, second digit, multiplier $10^n$, tolerance (gold $5\%$, silver $10\%$, none $20\%$). Red-violet-orange-gold reads $27\times10^3\,\Omega=27\ \text{k}\Omega\pm5\%$. Mnemonic: B B ROY of Great Britain had a Very Good Wife.`)}
${grid(2,
  box('trap', 'Trap', r`<p>A semiconductor's resistance <b>falls</b> as it warms; $\alpha$ is negative. A cold lamp filament has a much lower resistance than a glowing one, so a bulb is most likely to fail at the moment it is switched on.</p>`),
  CHK(r`<p>For a small temperature change, $\Delta R=R\alpha\,\Delta T$. If $R\alpha\,\Delta T$ comes out larger than $R$ itself, the linear formula is being pushed too far.</p>`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Resistor networks, power and heating')}
${VS({ title: 'Series', items: [r`same current $I$ through each`, r`$V$ divides in proportion to $R$: $V_1=V\dfrac{R_1}{R_1+R_2}$`, r`$R=R_1+R_2+\dots$ (larger than any one)`, r`power $\propto R$: the bigger $R$ is hotter`] }, { title: 'Parallel', items: [r`same potential difference $V$ across each`, r`$I$ divides inversely to $R$: $I_1=I\dfrac{R_2}{R_1+R_2}$`, r`$\dfrac1R=\dfrac1{R_1}+\dfrac1{R_2}+\dots$ (smaller than any one)`, r`power $\propto1/R$: the smaller $R$ is hotter`] })}
${grid(3,
  F('Two in parallel', r`$R=\dfrac{R_1R_2}{R_1+R_2}$`, r`$n$ equal resistors $R$: series $nR$, parallel $R/n$`),
  F('Electric power', r`$P=VI=I^2R=\dfrac{V^2}{R}$`, r`watt; use $I^2R$ in series, $V^2/R$ in parallel`),
  F('Heat produced', r`$H=I^2Rt=VIt=\dfrac{V^2t}{R}$`, r`joule; $1\ \text{kWh}=3.6\times10^6$ J`))}
${grid(3,
  F('Rated bulb', r`$R=\dfrac{V^2}{P}$`, r`from the rated $V$ and $P$; at another voltage $V'$ the power is $P(V'/V)^2$, $R$ held fixed`),
  F('Bulbs in series', r`$P=\dfrac{P_1P_2}{P_1+P_2}$`, r`bulbs rated for the same voltage; the lower-wattage bulb has the larger $R$ and glows brighter`),
  F('Bulbs in parallel', r`$P=P_1+P_2$`, r`each gets the full rated voltage; the higher-wattage bulb glows brighter`))}
${T('Standard equivalent resistances', ['Network', 'Equivalent resistance'], [
  [r`A wire of resistance $R$ bent into a circle, between diametrically opposite points`, r`$R/4$`],
  [r`The same ring, between points subtending angle $\theta$ at the centre`, r`$R\theta(2\pi-\theta)/4\pi^2$`],
  [r`Cube of 12 equal resistors $R$: across an edge, a face diagonal, a body diagonal`, r`$7R/12,\ \ 3R/4,\ \ 5R/6$`],
  [r`Infinite ladder: each section a series $R$ and a shunt $R$`, r`$(1+\sqrt5)R/2$, from $x=R+Rx/(R+x)$`],
  [r`Symmetric star of three $R_Y$ replaced by a delta`, r`$R_\Delta=3R_Y$`]])}
${STEPS('Reducing a network', [
  r`Mark points that must be at the same potential (a symmetry, or a balanced bridge). Join them with a wire, or delete a resistor joining them.`,
  r`Find series and parallel groups, replace them, redraw after each step.`,
  r`If the network still will not reduce, use Kirchhoff's laws or the node-voltage method (section 6).`])}
${grid(2,
  box('key', 'Key idea', r`<p>Two bulbs in series: the <b>dimmer-rated</b> (lower watt) one shines brighter. In parallel: the <b>higher-watt</b> one does. The same bulb can be either, depending on the wiring.</p>`),
  box('trap', 'Trap', r`<p>Ideal ammeter: $R=0$ (a wire). Ideal voltmeter: $R=\infty$ (an open gap). Replace them that way before simplifying a circuit; a voltmeter branch carries no current.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Cells: emf and internal resistance')}
${DEF('EMF and internal resistance', r`The emf $\varepsilon$ of a cell is the work it does per unit charge in driving charge round the whole circuit; it equals the terminal voltage when no current flows. The chemicals inside also resist the current, so a real cell is an ideal emf $\varepsilon$ in series with an internal resistance $r$.`)}
${SPLIT(G.cellTerminal, [F('Terminal voltage', r`discharging: $V=\varepsilon-Ir=\dfrac{\varepsilon R}{R+r}$<br>charging: $V=\varepsilon+Ir$`, r`$V=\varepsilon$ only when $I=0$; $V=0$ at short circuit, $I=\varepsilon/r$`),
  F('Internal resistance from readings', r`$r=R\left(\dfrac\varepsilon V-1\right)$`, r`$V$ measured across the external resistance $R$`)].join(''), 96)}
${grid(3,
  F('Current in the circuit', r`$I=\dfrac{\varepsilon}{R+r}$`, r`$R$ = total external resistance`),
  F('Power to the load', r`$P=I^2R=\dfrac{\varepsilon^2R}{(R+r)^2}$`, r`the cell also wastes $I^2r$ inside`),
  F('Efficiency', r`$\eta=\dfrac{V}{\varepsilon}=\dfrac{R}{R+r}$`, r`rises with $R$`))}
${DERIVE('Maximum power transfer (R varied, r fixed)', [
  [r`$P=\dfrac{\varepsilon^2R}{(R+r)^2}$`, 'power in the load'],
  [r`$\dfrac{dP}{dR}=0\ \Rightarrow\ (R+r)-2R=0\ \Rightarrow\ R=r$`, 'condition for the maximum'],
  [r`$P_{max}=\dfrac{\varepsilon^2}{4r}$, $\ \eta=50\%$`, 'half the power is lost inside the cell']])}
${T('Combinations of cells (each of emf $\\varepsilon$, resistance $r$)', ['Arrangement', 'Equivalent emf', 'Equivalent resistance', 'Best when'], [
  [r`$n$ in series, aiding`, r`$n\varepsilon$`, r`$nr$`, r`$R\gg nr$`],
  [r`$m$ in parallel`, r`$\varepsilon$`, r`$r/m$`, r`$R\ll r/m$`],
  [r`$m$ rows of $n$ cells (mixed)`, r`$n\varepsilon$`, r`$nr/m$`, r`$R=nr/m$ (most current)`],
  [r`Two unequal cells in parallel`, r`$\dfrac{\varepsilon_1r_2+\varepsilon_2r_1}{r_1+r_2}$`, r`$\dfrac{r_1r_2}{r_1+r_2}$`, 'reverse the sign of $\\varepsilon$ for a reversed cell'],
  [r`Two cells in series, opposing`, r`$\varepsilon_1-\varepsilon_2$`, r`$r_1+r_2$`, 'the stronger cell sets the current direction']])}
${grid(2,
  box('trap', 'Trap', r`<p>Maximum power in the load occurs at $R=r$ but the efficiency is then only $50\%$. If instead $R$ is fixed and $r$ varies, the load power is largest at $r=0$.</p>`),
  QC(r`A cell of emf $2$ V gives $1.8$ V across a $9\ \Omega$ resistor. Its internal resistance?`, r`$r=R\left(\dfrac\varepsilon V-1\right)=9\left(\dfrac{2}{1.8}-1\right)=1\ \Omega$.`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, "Kirchhoff's laws and the Wheatstone bridge")}
${DEF("Kirchhoff's laws", r`<b>Junction rule</b>: the currents into a node sum to zero, $\sum I=0$ (charge does not pile up). <b>Loop rule</b>: the potential changes around any closed loop sum to zero, $\sum\Delta V=0$ (the electrostatic field is conservative; energy is conserved).`)}
${SPLIT(G.kirchhoff, STEPS('Using the loop rule', [
  r`Guess a current in every branch. A negative answer later just means the true direction is opposite.`,
  r`Write junction equations (one fewer than the number of nodes).`,
  r`Go round each loop: crossing a resistor <b>with</b> the current gives $-IR$, <b>against</b> it $+IR$; crossing a cell from $-$ to $+$ gives $+\varepsilon$, from $+$ to $-$ gives $-\varepsilon$ (internal $r$ counts as a resistor).`,
  r`Use as many independent loops as there are unknown currents left; solve and check on a loop not used.`]), 96)}
${grid(2,
  F('Node-voltage shortcut', r`$V_J=\dfrac{\sum\varepsilon_i/R_i}{\sum1/R_i}$`, r`branches meeting at node $J$, their other ends at $0$ V; $\varepsilon_i$ taken with sign towards $J$. Current in a branch $=(\varepsilon_i-V_J)/R_i$`),
  F('Counting equations', r`$b$ branches, $n$ nodes: $n-1$ junction and $b-n+1$ loop equations`, r`these are all independent; a drawn-out circuit often needs only one extra equation`))}
${SPLIT(G.wheatstone, PTS('Wheatstone bridge', [
  r`Four resistors in a diamond, a galvanometer $G$ across the middle, a cell across the other corners.`,
  r`<b>Balanced</b> when $\dfrac PQ=\dfrac RS$ (that is, $PS=QR$): the two middle corners are at the same potential and $G$ reads zero, so it may be removed (or replaced by a wire) without changing anything.`,
  r`With the bridge balanced the cell and the galvanometer can be interchanged and it stays balanced.`,
  r`If it is not balanced, solve with Kirchhoff's laws, or look for a symmetry.`
]), 96)}
${grid(2,
  box('trap', 'Trap', r`<p>Do not guess signs inside a loop. Choose a direction round it, then apply the sign rule to every element. A wrong sign on one cell is the commonest error in two-cell circuits, especially when one cell turns out to be <b>charging</b>.</p>`),
  CHK(r`<p>After solving, check the junction rule at a node you did not use, and check that the power given out by the cells equals the heat $\sum I^2R$ in the resistors.</p>`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Galvanometer, ammeter and voltmeter')}
${DEF('Galvanometer', r`A sensitive instrument that deflects fully for a small current $I_g$ and has its own resistance $G$. Alone it can measure only tiny currents and voltages; a <b>shunt</b> or a <b>series resistance</b> converts it.`)}
${SPLIT(G.conversion, [F('Ammeter of range $I$', r`$S=\dfrac{I_gG}{I-I_g}=\dfrac{G}{n-1}$`, r`$n=I/I_g$; shunt $S$ in parallel with $G$; $R_A=\dfrac{GS}{G+S}\approx S$ (small)`),
  F('Voltmeter of range $V$', r`$R=\dfrac{V}{I_g}-G=G(n-1)$`, r`$n=V/(I_gG)$; $R$ in series; $R_V=G+R$ (large)`)].join(''), 96)}
${grid(2,
  WHY(r`<p>The shunt must carry nearly all the current, so it is small; the voltmeter must draw almost no current from the circuit, so it is large. A real ammeter adds its resistance in series; a real voltmeter shunts the element it measures. Both therefore disturb the circuit a little.</p>`),
  box('trap', 'Trap', r`<p>Do not swap the two formulas. Check the size of the answer: a shunt is far smaller than $G$, a series resistance far larger. The ammeter range goes up when $S$ goes down.</p>`))}`

// ------------------------------------------------------------ 8
const s8 = r`${h3(8, 'Metre bridge and potentiometer')}
${SPLIT(G.meterBridge, PTS('Metre bridge', [
  r`A Wheatstone bridge whose two lower arms are the two parts of one uniform $100$ cm wire, so their resistances are proportional to their lengths.`,
  r`At balance (no deflection in $G$): $\dfrac RS=\dfrac{l}{100-l}$, so $S=\dfrac{R(100-l)}{l}$. Here $l$ is the length from the end $A$ on the side of $R$, in cm. If the unknown $X$ is in that gap instead, $X=\dfrac{Rl}{100-l}$: read off which resistor sits on which side.`,
  r`Take $l$ near $50$ cm for the least error. Interchange $R$ and $S$ and average the two readings to cancel the end errors.`,
  r`Only the length ratio matters; the cell's emf and the wire's resistance drop out.`
]), 96)}
${SPLIT(G.potentiometer, [PTS('Potentiometer', [
  r`A long uniform wire carrying a steady current has a potential difference proportional to length. The <b>potential gradient</b> is $k=\dfrac{V_{AB}}{L}=\dfrac{I\rho}{A}$ (V/m).`,
  r`At balance no current flows through the test cell, so $\varepsilon=kl$ and $\dfrac{\varepsilon_1}{\varepsilon_2}=\dfrac{l_1}{l_2}$: it reads the true emf, as an ideal voltmeter would.`,
  r`A smaller gradient (a longer wire, or a series resistance in the driver circuit) gives a longer balance length and greater sensitivity. The driver emf must exceed the emf measured, with matching polarity.`
]), DERIVE('Internal resistance of a cell', [
  [r`$\varepsilon=kl_1$`, 'open circuit: no current, balance length $l_1$'],
  [r`$V=\dfrac{\varepsilon R}{R+r}=kl_2$`, 'cell closed through $R$: balance length $l_2$'],
  [r`$\dfrac{l_1}{l_2}=\dfrac{R+r}{R}\ \Rightarrow\ r=R\left(\dfrac{l_1}{l_2}-1\right)$`, '']], true)].join(''), 96)}
${NOTE(r`<p>The metre bridge is named in the NTA topic list; the potentiometer is in older lists and may have been dropped, so it is here for completeness. Learn the formulas, but the circuit-solving sections above carry the most weight.</p>`)}`

// ------------------------------------------------------------ 9
const s9 = r`${h3(9, 'Charging a capacitor through a resistor')}
${DEF('Time constant', r`$\tau=RC$ (seconds) sets the pace of every charge or discharge through a resistor $R$ of a capacitor $C$. After time $\tau$ a charging capacitor holds $63\%$ of its final charge, and a discharging one is down to $37\%$ ($1/e$).`)}
${SPLIT(G.rcCurves, [F('Charging (battery $\\varepsilon$)', r`$q=C\varepsilon\left(1-e^{-t/RC}\right)$<br>$I=\dfrac\varepsilon Re^{-t/RC}$`, r`the current starts at $\varepsilon/R$ and falls to zero`),
  F('Discharging', r`$q=Q_0e^{-t/RC}$<br>$I=\dfrac{Q_0}{RC}e^{-t/RC}$`, r`half the charge is left after $t=RC\ln2=0.693\,RC$`)].join(''), 96)}
${grid(2,
  F('Energy during charging', r`battery gives $C\varepsilon^2$; stored $\tfrac12C\varepsilon^2$; heat $\tfrac12C\varepsilon^2$`, r`half is always lost in the resistor, whatever its value; on discharge all the stored energy becomes heat`),
  T('Two limiting instants', ['Moment', 'Capacitor acts as'], [
    [r`$t=0$ (uncharged)`, 'a wire (short circuit)'],
    [r`$t\to\infty$ (steady state)`, 'a gap: no current in its branch']]))}
${grid(2,
  box('key', 'Key idea', r`<p>In a steady d.c. network, delete every capacitor branch, solve the resistors, then read the capacitor's voltage as the potential difference between its two ends in that solved circuit.</p>`),
  LINK(r`<p>The energy $\tfrac12CV^2$ and the series and parallel rules for $C$ come from <b>Electrostatics</b>. The same exponential reappears for an $L$-$R$ circuit in <b>Electromagnetic Induction</b>.</p>`))}
${NOTE(r`<p>NCERT treats capacitors and resistors separately and the transient formulas are outside its text; they are included because RC time-constant questions are asked.</p>`)}`

// ------------------------------------------------------------ 10
const s10 = r`${h3(10, 'Worked examples')}
${grid(2,
  ex('Drift speed', r`<p>A wire of cross-section $1\ \text{mm}^2$ carries $1$ A. Take $n=8.5\times10^{28}\ \text{m}^{-3}$. Find $v_d$.</p>`, r`$v_d=\dfrac{I}{neA}\approx7.4\times10^{-5}$ m/s (with $A=10^{-6}\ \text{m}^2$)`),
  ex('Stretched, then bent', r`<p>A $3\ \Omega$ wire is stretched to twice its length, then bent into a circle. Resistance between two diametrically opposite points?</p>`, r`stretch: $4\times3=12\ \Omega$; two halves of $6\ \Omega$ in parallel: $3\ \Omega$`))}
${grid(2,
  ex('Series or parallel cells', r`<p>Four cells, each $1.5$ V and $0.5\ \Omega$, drive an external $2\ \Omega$. Current for all in series, and all in parallel?</p>`, r`series: $6/(2+2)=1.5$ A; parallel: $1.5/(2+0.125)\approx0.71$ A`),
  ex('Aiding and opposing', r`<p>Cells $10$ V ($1\ \Omega$) and $4$ V ($2\ \Omega$) with a $7\ \Omega$ resistor in one loop. Current if they aid, and if they oppose?</p>`, r`$I=\dfrac{\varepsilon_1\pm\varepsilon_2}{R+r_1+r_2}$: aiding $14/10=1.4$ A; opposing $6/10=0.6$ A`))}
${grid(2,
  ex('Meter conversions', r`<p>A galvanometer ($G=50\ \Omega$, $I_g=2$ mA) is to read $1$ A, and separately $10$ V. Find $S$ and $R$.</p>`, r`$S=\dfrac{I_gG}{I-I_g}=0.1/0.998\approx0.10\ \Omega$ (parallel); $R=10/0.002-50=4950\ \Omega$ (series)`),
  ex('Metre bridge', r`<p>$R=10\ \Omega$ in the left gap; balance at $l=40$ cm. Find the unknown resistance.</p>`, r`$R/S=l/(100-l)=40/60$, so $S=10\times60/40=15\ \Omega$`))}
${grid(2,
  ex('Potentiometer', r`<p>Open-circuit balance at $60$ cm; with $2\ \Omega$ across the cell, balance at $50$ cm. Internal resistance?</p>`, r`$r=R(l_1/l_2-1)=2(60/50-1)=0.4\ \Omega$`),
  ex('Bulbs in series', r`<p>A $100$ W and a $60$ W bulb, both rated $220$ V, are in series across $220$ V. Which is brighter, and what does the $60$ W bulb dissipate?</p>`, r`$R=484\ \Omega$ and $807\ \Omega$; $I=220/1291=0.17$ A; the $60$ W bulb gives $I^2R=23$ W (the $100$ W one only $14$ W)`))}
${grid(2,
  ex('Two cells, three resistors', r`<p>Branches meet at $J$: $12$ V with $2\ \Omega$, $6$ V with $1\ \Omega$ (other ends at $0$ V, cells pushing towards $J$), and $3\ \Omega$ from $J$ to $0$ V. Find $V_J$ and the three currents.</p>`, r`$V_J=\dfrac{12/2+6/1}{1/2+1+1/3}=\dfrac{72}{11}\approx6.5$ V; currents $30/11$ A, $-6/11$ A (the $6$ V cell is being charged) and $24/11$ A in the $3\ \Omega$`),
  ex('Capacitor discharge', r`<p>A $2\ \mu$F capacitor discharges through $1\ \text{M}\Omega$. How long until its voltage halves?</p>`, r`$\tau=RC=2$ s; $t=\tau\ln2=1.39$ s`))}

${h3(11, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Is the circuit in steady state (capacitors open) or switching on (capacitors short)? Is a cell charging or discharging? Is a meter ideal? Are lengths in cm for the metre bridge and in m for $\rho l/A$?</p>`)}
<ul class="check">
  <li>$I=neAv_d$, $v_d=eE\tau/m$, $\rho=m/ne^2\tau$; $R=\rho l/A$; stretching to $n$ times the length multiplies $R$ by $n^2$.</li>
  <li>$R_T=R_0(1+\alpha\Delta T)$: metals $\alpha>0$, semiconductors $\alpha<0$, alloys about $0$.</li>
  <li>Series: same $I$, $R$ adds. Parallel: same $V$, $1/R$ adds. Power $I^2R$ in series, $V^2/R$ in parallel.</li>
  <li>Cell: $V=\varepsilon-Ir$; maximum load power at $R=r$ ($\varepsilon^2/4r$, $50\%$ efficient); series adds $\varepsilon$ and $r$, parallel keeps $\varepsilon$ and divides $r$.</li>
  <li>Kirchhoff: $\sum I=0$ at nodes, $\sum\Delta V=0$ round loops; balanced bridge $P/Q=R/S$ means delete the galvanometer.</li>
  <li>Shunt $S=I_gG/(I-I_g)$, series $R=V/I_g-G$; metre bridge $R/S=l/(100-l)$; potentiometer $\varepsilon_1/\varepsilon_2=l_1/l_2$, $r=R(l_1/l_2-1)$.</li>
  <li>RC: $\tau=RC$; $63\%$ charged after $\tau$; half the charge left after $0.693\,\tau$; half the battery's energy is lost as heat.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s8}${s9}${s10}`, { title: 'Current Electricity', meta })
