// JEE Main Physics, Electromagnetic Induction & Alternating Current: long concept sheet. Build with: node tools/notes/build_sheet.mjs phy/emi-ac --dpi 55
// Sources: Opus brief content/learn/research/jee_main/phy/emi-ac.md + Haiku notes emi-ac-concepts.md; every formula and example re-derived (numbers rechecked in Python).
// Left out on purpose: the fan-blade example and form/peak factors (marked verify in the notes). Half-power points are given only as the high-Q form; the bandwidth R/L is exact.
// Figures come from ./figs/phy-emi-ac.mjs. Pages are packed automatically (autopage.mjs).
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, SPLIT, PTS, WHY, MEM, CHK, LINK, QC } from '../blocks.mjs'
import * as G from './figs/phy-emi-ac.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'A changing magnetic flux makes an emf: this chapter follows that idea from a single loop to motional emf, inductors and LR circuits, then to alternating current in R, L and C, resonance, the generator and the transformer. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XII · Electromagnetic Induction; Alternating Current'],
  scope: 'Faraday\'s and Lenz\'s laws · motional emf · eddy currents · self and mutual inductance · LR circuit · peak and RMS values · reactance and impedance · series LCR and resonance · power and power factor · LC oscillations · AC generator and transformer.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, "Magnetic flux, Faraday's law and Lenz's law")}
${DEF("Faraday's law", r`An emf is induced in a loop whenever the magnetic flux through it changes. Its size is the rate of change of flux, $\varepsilon=-N\dfrac{d\Phi}{dt}$, where the flux through one turn is $\Phi=BA\cos\theta$ (weber, Wb) and $\theta$ is the angle between $\vec B$ and the <b>normal</b> to the loop.`)}
${SPLIT(G.faradayLoop_s, C(r`<ul class="cl">
<li>Only the <b>change</b> of flux matters, not its value. Flux can change because $B$ changes, the area changes, or the angle $\theta$ changes.</li>
<li><b>Lenz's law</b> (the minus sign): the induced current flows so that its own field <b>opposes the change</b> in flux, not the flux itself. This is energy conservation: if it helped the change, the effect would feed itself without limit.</li>
<li>The induced electric field circulates round the loop; unlike an electrostatic field it is <b>not conservative</b>, $\oint\vec E\cdot d\vec l=-d\Phi/dt$.</li>
</ul>`), 62)}
${grid(3,
  F('Flux', r`$\Phi=BA\cos\theta$`, r`$\theta$ from the normal; given the angle with the <b>plane</b>, use $\sin$ instead`),
  F('Average emf', r`$\varepsilon_{avg}=N\dfrac{|\Delta\Phi|}{\Delta t}$`, r`for a loop pulled out or rotated: $\Delta\Phi=BA(\cos\theta_1-\cos\theta_2)$`),
  F('Induced charge', r`$q=\dfrac{N|\Delta\Phi|}{R}$`, r`independent of how fast the flux changes; $R$ = total resistance`))}
${grid(2,
  F('Changing field, fixed loop', r`$\varepsilon=A\dfrac{dB}{dt}$ (one turn, $B\perp$ loop)`, r`if $\Phi(t)$ is given, differentiate: $I=\dfrac{1}{R}\left|\dfrac{d\Phi}{dt}\right|$`),
  F('Rotating coil', r`$\Phi=NBA\cos\omega t,\ \ \varepsilon=NBA\omega\sin\omega t$`, r`peak emf $\varepsilon_0=NBA\omega$; this is the AC generator`))}
${grid(2,
  box('trap', 'Trap', r`<p>The angle in $\Phi=BA\cos\theta$ is with the normal. Lenz's law opposes the <b>change</b>: if the flux through a loop is decreasing, the induced field points the same way as the original.</p>`),
  QC(r`$N=100$ turns, the flux changes by $0.02$ Wb, total resistance $10\ \Omega$. Charge that flows?`, r`$q=\dfrac{N\Delta\Phi}{R}=0.2$ C, however long it takes.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Motional emf and eddy currents')}
${SPLIT(G.motionalEMF, [DEF('Motional emf', r`A conductor of length $l$ moving at speed $v$ across a field $B$ (all three mutually perpendicular) has an emf $\varepsilon=Blv$. It is Faraday's law in another form: the area swept per second is $lv$, so the flux through the circuit changes at the rate $Blv$.`),
  DERIVE('From the Lorentz force', [
    [r`$F=qvB$ along the rod`, 'each charge is pushed to one end'],
    [r`$qE=qvB\ \Rightarrow\ E=vB$`, 'charge piles up until the electric force balances'],
    [r`$\varepsilon=El=Blv$`, 'potential difference across the rod']], true)].join(''), 96)}
${grid(3,
  F('Rod on rails', r`$I=\dfrac{Blv}{R},\ \ F=BIl=\dfrac{B^2l^2v}{R}$`, r`the magnetic force opposes the motion (Lenz); power $Fv=I^2R$`),
  F('Terminal speed', r`$v_t=\dfrac{FR}{B^2l^2}$`, r`when an applied force $F$ balances the magnetic drag`),
  F('Rotating rod or disc', r`$\varepsilon=\tfrac12B\omega l^2$`, r`about one end, or from centre to rim of a disc of radius $l$; the $\tfrac12$ is the average speed along the rod`))}
${PTS('Eddy currents', [
  r`When a bulk conductor (a metal plate, a core) is in a changing flux, currents circulate inside it and, by Lenz's law, <b>oppose</b> the change. They heat the metal.`,
  r`Used for <b>magnetic braking</b> and damping (a galvanometer coil on a metal frame, induction furnaces); reduced in transformer and motor cores by <b>laminating</b> them, thin insulated sheets that cut the current paths.`
])}
${grid(2,
  WHY(r`<p>Pulling a metal plate out of a magnet is hard because the eddy currents make a force opposing the motion. The work you do is turned into heat, so energy is conserved.</p>`),
  box('trap', 'Trap', r`<p>$\varepsilon=Blv$ needs $\vec B$, $\vec v$ and the rod mutually perpendicular; otherwise take only the perpendicular components, $\varepsilon=(\vec v\times\vec B)\cdot\vec l$. In the Earth's field a horizontal wire uses the horizontal component $B_H$ when it falls and the vertical component $B_V$ when it moves sideways.</p>`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Self and mutual inductance')}
${DEF('Inductance', r`A changing current in a coil changes its own flux, and so induces an emf in the same coil: $\varepsilon=-L\dfrac{dI}{dt}$. $L$ (henry) depends only on geometry and the core material. <b>Mutual inductance</b> $M$ does the same between two coils: $\varepsilon_2=-M\dfrac{dI_1}{dt}$, with $M_{12}=M_{21}$.`)}
${grid(3,
  F('Definition', r`$N\Phi=LI,\ \ N_2\Phi_2=MI_1$`, r`flux linked with the coil per unit current`),
  F('Long solenoid', r`$L=\mu_0n^2Al=\dfrac{\mu_0N^2A}{l}$`, r`$n=N/l$; multiply by $\mu_r$ with a core; fixed $N$ and $A$ gives $L\propto1/l$`),
  F('Energy and density', r`$U=\tfrac12LI^2$<br>$u=\dfrac{B^2}{2\mu_0}$`, r`energy stored in the magnetic field of the coil`))}
${grid(3,
  F('Coaxial solenoids', r`$M=\mu_0n_1n_2\pi r_1^2\,l$`, r`$r_1$ the radius of the inner one; equals $\dfrac{\mu_0N_1N_2A_1}{l}$`),
  F('Small loop in a large loop', r`$M=\dfrac{\mu_0a}{2R}$`, r`small loop of area $a$ at the centre of a large circular loop of radius $R$ (field at the centre $\mu_0I/2R$)`),
  F('Coupling', r`$M=k\sqrt{L_1L_2},\ \ 0\le k\le1$`, r`$k=1$ when all the flux of one coil links the other`))}
${grid(2,
  F('Inductors in series or parallel', r`series: $L=L_1+L_2$<br>parallel: $\dfrac1L=\dfrac1{L_1}+\dfrac1{L_2}$`, r`when the coils are not coupled`),
  WHY(r`<p>An inductor opposes <b>changes</b> of current, as mass opposes changes of velocity: $L$ is the electrical inertia. That is why the current in a coil cannot jump, and why $\tfrac12LI^2$ plays the part of $\tfrac12mv^2$.</p>`))}
${grid(2,
  box('trap', 'Trap', r`<p>$M$ and $L$ are fixed by geometry; never use $M>\sqrt{L_1L_2}$. Convert mH and $\mu$F to SI before using them.</p>`),
  LINK(r`<p>The energy density $\dfrac{B^2}{2\mu_0}$ is the magnetic partner of $\tfrac12\varepsilon_0E^2$ in <b>Electrostatics</b>.</p>`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'The LR circuit')}
${SPLIT(G.lrGrowth, [DEF('Growth and decay', r`The current in an inductor cannot change instantly. Connected to a battery through a resistor it grows to $E/R$; shorted through the resistor it dies away. Both follow an exponential with the time constant $\tau=L/R$.`),
  C(r`<p>$R$ is the <b>total</b> resistance in the loop, including the battery's internal resistance.</p>`)].join(''), 96)}
${grid(3,
  F('Growth (battery $E$)', r`$I=\dfrac ER\left(1-e^{-t/\tau}\right)$`, r`$V_L=Ee^{-t/\tau}$; after $\tau$ the current is $63\%$ of $E/R$`),
  F('Decay', r`$I=I_0e^{-t/\tau}$`, r`after $\tau$ the current is $37\%$ of $I_0$`),
  F('Time to reach a fraction $f$', r`$t=\tau\ln\dfrac{1}{1-f}$`, r`$80\%$ takes $\tau\ln5\approx1.6\,\tau$`))}
${T('Inductor against capacitor at the two extreme instants', ['Element', 'Just after switching on', 'Long after (steady state)'], [
  ['Inductor', 'acts as a gap: no current yet', 'acts as a plain wire (only its own resistance)'],
  ['Capacitor', 'acts as a wire: uncharged', 'acts as a gap: no current']])}
${grid(2,
  box('key', 'Key idea', r`<p>For the current just after a switch is closed, replace each inductor by an open gap and each uncharged capacitor by a wire. For a long time afterwards, do the opposite.</p>`),
  box('trap', 'Trap', r`<p>Leave out the internal resistance of the battery and $\tau$ and the final current are both wrong. Opening a circuit with a large $L$ suddenly gives a huge emf $L\,dI/dt$, which is why a spark appears at the switch.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Alternating current: R, L and C alone')}
${DEF('Alternating voltage', r`A sinusoidal source $V=V_0\sin\omega t$ with $\omega=2\pi f$. Its mean over a full cycle is zero, so we use the <b>RMS</b> value, the steady value that would give the same heating: $V_{rms}=\dfrac{V_0}{\sqrt2}$, $I_{rms}=\dfrac{I_0}{\sqrt2}$. Meters and the "220 V" of the mains are RMS (peak about $311$ V).`)}
${SPLIT(G.acWaves, C(r`<ul class="cl">
<li><b>Resistor</b>: $V$ and $I$ in phase, $I_0=V_0/R$.</li>
<li><b>Inductor</b>: $I$ <b>lags</b> $V$ by $90^\circ$; reactance $X_L=\omega L$ (grows with frequency; blocks high frequencies).</li>
<li><b>Capacitor</b>: $I$ <b>leads</b> $V$ by $90^\circ$; reactance $X_C=\dfrac{1}{\omega C}$ (falls with frequency; blocks DC).</li>
<li>Pure $L$ or pure $C$: average power is <b>zero</b> (the energy only shuttles in and out).</li>
</ul>`), 96)}
${grid(3,
  F('RMS and peak', r`$V_{rms}=\dfrac{V_0}{\sqrt2}\approx0.707\,V_0$`, r`sinusoidal waveform only; same for current`),
  F('Mean over a half cycle', r`$\dfrac{2I_0}{\pi}\approx0.637\,I_0$`, r`the mean over a full cycle is $0$`),
  F('Reactance', r`$X_L=\omega L,\ \ X_C=\dfrac1{\omega C}$`, r`ohm; $\omega=2\pi f$, and $\omega=100\pi$ for $50$ Hz mains`))}
${box('mem', 'Remember', r`<p>"CIVIL": in a Capacitor the current $I$ leads $V$; in an inductor $L$, $V$ leads $I$. Mains: $\omega=100\pi\approx314$ rad/s, so $\pi$ in a given $L$ or $C$ usually cancels.</p>`)}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Series LCR circuit, power and power factor')}
${SPLIT(G.lcrPhasor, [PTS('Phasors', [
  r`The same current $I$ flows through all three elements. $V_R$ is along $I$, $V_L$ leads it by $90^\circ$, $V_C$ lags it by $90^\circ$.`,
  r`The voltages add as <b>vectors</b>, not numbers: $V=\sqrt{V_R^2+(V_L-V_C)^2}$.`,
  r`Divide by $I$ for the impedance triangle: sides $R$ and $X_L-X_C$, hypotenuse $Z$.`
])].join(''), 96)}
${grid(3,
  F('Impedance', r`$Z=\sqrt{R^2+(X_L-X_C)^2}$`, r`$I_{rms}=\dfrac{V_{rms}}{Z}$; only $RL$: $\sqrt{R^2+\omega^2L^2}$; only $RC$: $\sqrt{R^2+\dfrac{1}{\omega^2C^2}}$`),
  F('Phase angle', r`$\tan\phi=\dfrac{X_L-X_C}{R}$`, r`$\phi>0$: inductive, current lags; $\phi<0$: capacitive, current leads`),
  F('Average power', r`$P=V_{rms}I_{rms}\cos\phi=I_{rms}^2R$`, r`power factor $\cos\phi=\dfrac RZ$; given $V(t)$ and $I(t)$: $P=\tfrac12V_0I_0\cos\phi$`))}
${grid(2,
  F('Wattless current', r`$I_{rms}\sin\phi$`, r`the component of the current that is $90^\circ$ out of phase with $V$; it carries no average power`),
  F('Apparent power', r`$S=V_{rms}I_{rms}$, $\ \ P=S\cos\phi$`, r`volt-ampere; $\cos\phi=1$ for a pure resistance, $0$ for a pure $L$ or $C$`))}
${STEPS('Series LCR numbers', [
  r`Find $X_L=\omega L$ and $X_C=1/\omega C$ in ohms first (check for $X_L=X_C$: then $Z=R$ and $\cos\phi=1$).`,
  r`$Z=\sqrt{R^2+(X_L-X_C)^2}$, then $I=V/Z$ and $\cos\phi=R/Z$.`,
  r`$P=I^2R$ (or $VI\cos\phi$). A $3$-$4$-$5$ triangle gives $\cos\phi=0.6$ at once.`])}
${grid(2,
  box('trap', 'Trap', r`<p>Average power is $\tfrac12V_0I_0\cos\phi$ or $V_{rms}I_{rms}\cos\phi$, never $V_0I_0$. Do not add $V_R$, $V_L$, $V_C$ as numbers: $V_L$ and $V_C$ point in opposite directions.</p>`),
  QC(r`$V=V_0\sin\omega t$ with $V_0=100$ V, $I=0.1\sin(\omega t+60^\circ)$ A. Average power?`, r`$P=\tfrac12\times100\times0.1\times\cos60^\circ=2.5$ W.`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Resonance and LC oscillations')}
${DEF('Resonance', r`When $X_L=X_C$ the two reactances cancel, the impedance is smallest ($Z=R$), the current is largest and in phase with the source ($\phi=0$). It happens at $\omega_0=\dfrac1{\sqrt{LC}}$.`)}
${SPLIT(G.resonanceCurve, [PTS('Features', [
  r`As $\omega$ rises from zero the current climbs to its peak at $\omega_0$ and then falls again.`,
  r`At resonance $V_L=V_C=QV$: each can be far larger than the supply voltage, though they cancel in the loop.`,
  r`A small $R$ gives a tall, sharp peak (high $Q$); a large $R$ a low, broad one.`
])].join(''), 96)}
${T('Series LCR against frequency', ['Frequency', 'Reactances', 'Circuit behaves as', 'Current'], [
  [r`$\omega<\omega_0$`, r`$X_C>X_L$`, 'capacitive', r`leads $V$ ($\phi<0$)`],
  [r`$\omega=\omega_0$`, r`$X_L=X_C$`, 'purely resistive', 'in phase with $V$, at its maximum'],
  [r`$\omega>\omega_0$`, r`$X_L>X_C$`, 'inductive', r`lags $V$ ($\phi>0$)`]])}
${grid(3,
  F('Resonant frequency', r`$\omega_0=\dfrac{1}{\sqrt{LC}},\ \ f_0=\dfrac{1}{2\pi\sqrt{LC}}$`, r`$Z=R,\ I_{max}=V/R,\ \cos\phi=1$`),
  F('Quality factor', r`$Q=\dfrac{\omega_0L}{R}=\dfrac1R\sqrt{\dfrac LC}=\dfrac{\omega_0}{\Delta\omega}$`, r`high $Q$ means a sharp resonance`),
  F('Bandwidth', r`$\Delta\omega=\dfrac RL$`, r`half-power points at about $\omega_0\pm\dfrac R{2L}$ when $Q$ is large`))}
${grid(2,
  F('LC oscillations (no resistance)', r`$\omega=\dfrac1{\sqrt{LC}},\ \ q=Q_0\cos\omega t$<br>$I_{max}=\dfrac{Q_0}{\sqrt{LC}}=V_0\sqrt{\dfrac CL}$`, r`from $\dfrac{Q_0^2}{2C}=\tfrac12LI_{max}^2$: the energy moves between the capacitor and the inductor, total constant`),
  LINK(r`<p>$LC$ oscillations are SHM: $L\leftrightarrow m$, $\dfrac1C\leftrightarrow k$, $q\leftrightarrow x$, $I\leftrightarrow v$, so $\omega=\sqrt{k/m}$ becomes $\dfrac{1}{\sqrt{LC}}$. See <b>Oscillations</b>.</p>`))}`

// ------------------------------------------------------------ 8
const s8 = r`${h3(8, 'AC generator, transformer and power transmission')}
${SPLIT(G.transformer_s, [C(r`<ul class="cl">
<li><b>Generator</b>: a coil of $N$ turns rotating at $\omega$ in a uniform field has flux $NBA\cos\omega t$, so $\varepsilon=NBA\omega\sin\omega t$.</li>
<li><b>Transformer</b>: an alternating current in the primary makes an alternating flux in the iron core, which links the secondary. Each turn has the same emf, so the voltages are in the ratio of the turns. It does <b>not</b> work on DC, since a steady current gives no changing flux.</li>
<li>Losses: resistance of the windings, eddy currents (laminated core), hysteresis, flux leakage.</li>
</ul>`)].join(''), 62)}
${grid(3,
  F('Ideal transformer', r`$\dfrac{V_s}{V_p}=\dfrac{N_s}{N_p}=\dfrac{I_p}{I_s}$`, r`step-up if $N_s>N_p$; power in = power out`),
  F('Efficiency', r`$\eta=\dfrac{V_sI_s}{V_pI_p}$`, r`apply it to the power, not to the voltage`),
  F('Line loss', r`$P_{loss}=I^2R_{line}=\left(\dfrac PV\right)^2R_{line}$`, r`sending the same power at a higher voltage lowers $I$ and cuts the loss as $1/V^2$`))}
${grid(2,
  box('key', 'Key idea', r`<p>A step-up transformer raises the voltage and lowers the current by the same factor, so the power is unchanged. Power is sent at high voltage so the heating loss $I^2R$ in the lines is small.</p>`),
  box('trap', 'Trap', r`<p>An ideal transformer conserves <b>power</b>, not voltage. Chain: turns ratio gives the secondary voltage, power conservation gives the current, and efficiency multiplies the output power only.</p>`))}`

// ------------------------------------------------------------ 9
const s9 = r`${h3(9, 'Worked examples')}
${grid(2,
  ex('Hidden resonance', r`<p>A series circuit has $L=\dfrac{100}{\pi}$ mH, $C=\dfrac{10^{-3}}{\pi}$ F, $R=10\ \Omega$ on $220$ V, $50$ Hz. Power factor?</p>`, r`$X_L=100\pi\times0.1/\pi=10\ \Omega$ and $X_C=1/(100\pi\times10^{-3}/\pi)=10\ \Omega$, so $Z=R$ and $\cos\phi=1$`),
  ex('LC peak current', r`<p>A $100\ \mu$F capacitor charged to $12$ V is joined to $6.4$ mH. Maximum current?</p>`, r`$I_{max}=V_0\sqrt{C/L}=12\times\sqrt{0.0156}=12\times0.125=1.5$ A`))}
${grid(2,
  ex('Current from flux', r`<p>The flux through a coil is $\Phi=5t^2-36t+1$ (Wb) and the resistance is $8\ \Omega$. Current at $t=2$ s?</p>`, r`$\varepsilon=\dfrac{d\Phi}{dt}=10t-36=-16$ V; $|I|=16/8=2$ A`),
  ex('Transformer', r`<p>Primary $230$ V, turns ratio $10:1$ (step-down), load $46\ \Omega$. Power in the load?</p>`, r`$V_s=23$ V; $P=V_s^2/R=529/46=11.5$ W`))}
${grid(2,
  ex('Rod on rails', r`<p>A rod $l=1$ m moves at $v=5$ m/s with $B=0.2$ T on rails closed by $2\ \Omega$. Emf, current, drag?</p>`, r`$\varepsilon=Blv=1$ V; $I=0.5$ A; $F=BIl=0.1$ N, against the motion`),
  ex('Rotating disc', r`<p>A disc of radius $0.5$ m turns at $10$ rad/s in $B=0.4$ T (along the axis). Emf between centre and rim?</p>`, r`$\tfrac12B\omega r^2=\tfrac12\times0.4\times10\times0.25=0.5$ V`))}
${grid(2,
  ex('LR current', r`<p>$L=2$ H, $R=10\ \Omega$, $E=20$ V (no internal resistance). Time constant and the current at $t=\tau$?</p>`, r`$\tau=L/R=0.2$ s; $I=2\left(1-e^{-1}\right)\approx1.26$ A`),
  ex('Q and bandwidth', r`<p>$L=0.5$ H, $C=2\ \mu$F, $R=10\ \Omega$. Find $Q$ and $\Delta\omega$.</p>`, r`$\omega_0=1/\sqrt{LC}=1000$ rad/s; $Q=\omega_0L/R=50$; $\Delta\omega=R/L=20$ rad/s`))}
${grid(2,
  ex('Power factor', r`<p>A series circuit has $R=3\ \Omega$ and net reactance $4\ \Omega$ on $100$ V (RMS). Power factor and power?</p>`, r`$Z=5\ \Omega$, $\cos\phi=0.6$; $I=20$ A; $P=I^2R=1200$ W $(=VI\cos\phi)$`),
  ex('Transmission loss', r`<p>$1$ MW is sent over a line of $10\ \Omega$ at $11$ kV, and then at $110$ kV. Loss in each case?</p>`, r`$P_{loss}=(P/V)^2R$: about $83$ kW at $11$ kV, about $0.83$ kW at $110$ kV`))}

${h3(10, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Is the angle with the normal or the plane? Is the quantity RMS or peak? Does the circuit sit at resonance ($X_L=X_C$)? Are mH and $\mu$F in SI?</p>`)}
<ul class="check">
  <li>$\varepsilon=-N\,d\Phi/dt$; $\Phi=BA\cos\theta$; $q=N\Delta\Phi/R$; Lenz: oppose the <b>change</b>.</li>
  <li>Motional: $Blv$; rotating rod or disc $\tfrac12B\omega l^2$; rod on rails $F=B^2l^2v/R$, $v_t=FR/B^2l^2$.</li>
  <li>$L=\mu_0N^2A/l$; $U=\tfrac12LI^2$; LR: $\tau=L/R$, growth $I=\dfrac ER(1-e^{-t/\tau})$; inductor is a gap at once, a wire later.</li>
  <li>$V_{rms}=V_0/\sqrt2$; $X_L=\omega L$ (current lags), $X_C=1/\omega C$ (current leads); $Z=\sqrt{R^2+(X_L-X_C)^2}$.</li>
  <li>$P=V_{rms}I_{rms}\cos\phi=I^2R$, $\cos\phi=R/Z$; pure $L$ or $C$: $P=0$; $P=\tfrac12V_0I_0\cos\phi$ from $V(t),I(t)$.</li>
  <li>Resonance $\omega_0=1/\sqrt{LC}$, $Z=R$; $Q=\omega_0L/R$, $\Delta\omega=R/L$; $LC$ peak current $V_0\sqrt{C/L}$.</li>
  <li>Transformer $V_s/V_p=N_s/N_p=I_p/I_s$ (ideal); line loss $(P/V)^2R$; no transformer action with DC.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}${s8}${s9}`, { title: 'Electromagnetic Induction & AC', meta })
