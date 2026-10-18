// JEE Main Physics, Dual Nature of Radiation and Matter: long concept sheet. Build with: node tools/notes/build_sheet.mjs phy/dual-nature --dpi 55
// Sources: Opus brief content/learn/research/jee_main/phy/dual-nature.md + Haiku notes dual-nature-concepts.md; every formula and example re-derived (numbers rechecked in Python).
// Left out on purpose: X-rays, Compton scattering and Davisson-Germer (not in the listed topics), the thermionic example from the notes (its answer did not recompute).
// Figures come from ./figs/phy-dual-nature.mjs (drawn by a Haiku agent, checked in the main session). Pages are packed automatically (autopage.mjs).
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/phy-dual-nature.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Light behaves as a wave in interference and as a stream of photons in the photoelectric effect, and matter has a wavelength too. The sheet builds the photon picture, explains the photoelectric effect and its graphs from Einstein\'s equation, then gives the de Broglie wavelength for every case a numerical can use. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XII · Dual Nature of Radiation and Matter'],
  scope: 'photons · photoelectric effect and the observations of Hertz and Lenard · work function, threshold, stopping potential · Einstein\'s equation · photocurrent and stopping-potential graphs · matter waves and the de Broglie wavelength.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Light as photons')}
${DEF('Photon', r`Light of frequency $f$ is absorbed and emitted in packets of energy $E=hf$ (Planck's constant $h=6.626\times10^{-34}$ J s). A photon has no rest mass, moves at $c$, and carries momentum $p=\dfrac Ec=\dfrac h\lambda$. The intensity of a beam is the number of photons crossing unit area per second times the energy of one photon, so doubling the intensity doubles the photons, not the energy of each.`)}
${grid(3,
  F('Photon energy', r`$E=hf=\dfrac{hc}{\lambda}$`, r`$E(\text{eV})=\dfrac{1240}{\lambda(\text{nm})}$; papers use $1237$, $1240$ or $1242$: use the value printed in the question`),
  F('Photon momentum', r`$p=\dfrac h\lambda=\dfrac Ec$`, r`no mass formula: for a photon $E=pc$`),
  F('Photons per second', r`$n=\dfrac PE=\dfrac{P\lambda}{hc}$`, r`source of power $P$; with intensity $I$ on area $A$: $\dfrac{IA}{hf}$ per second`))}
${grid(2,
  box('key', 'Key idea', r`<p>At equal power, a source of longer wavelength emits <b>more</b> photons, since each carries less energy: the photon count is proportional to $\lambda$ (300 nm and 500 nm give $3:5$).</p>`),
  QC(r`A $1$ mW laser emits light of wavelength $632.8$ nm. Photons per second?`, r`$n=\dfrac{P\lambda}{hc}=\dfrac{10^{-3}\times632.8\times10^{-9}}{6.626\times10^{-34}\times3\times10^8}\approx3.2\times10^{15}$ per second.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'The photoelectric effect')}
${DEF('Photoelectric effect', r`When light of high enough frequency falls on a metal surface, electrons are ejected. The <b>work function</b> $\phi$ is the least energy needed to free an electron from the metal (it depends on the metal). The <b>threshold frequency</b> $f_0=\dfrac{\phi}{h}$ is the lowest frequency that works.`)}
${SPLIT(G.photocell, [PTS('Hertz and Lenard: what is observed', [
  r`There is a <b>threshold frequency</b> $f_0$ for each metal: below it no electrons come out, however intense the light or long the exposure.`,
  r`Above $f_0$ emission is <b>instantaneous</b> (no time lag), even for very faint light.`,
  r`The photocurrent is proportional to the <b>intensity</b>; the maximum kinetic energy of the electrons does <b>not</b> depend on intensity, only on the frequency.`,
  r`A reverse (retarding) voltage $V_0$, the <b>stopping potential</b>, just stops the fastest electrons: $K_{max}=eV_0$.`
])].join(''), 96)}
${C(r`<p><b>Why the wave picture fails.</b> A wave would give each electron energy that grows with intensity, let a dim beam work slowly after a delay, and let any frequency work given time. None of this is seen. Einstein's photon picture: <b>one photon gives all its energy to one electron</b> in one event; if $hf\lt\phi$ the electron cannot escape, if $hf\gt\phi$ the surplus is its kinetic energy.</p>`)}
${grid(2,
  WHY(r`<p>Energy is conserved for each photon-electron pair: $hf=\phi+K$. Electrons deeper in the metal lose some energy on the way out, so $K_{max}$ is the energy of the <b>fastest</b> electrons; most leave slower.</p>`),
  box('trap', 'Trap', r`<p>Below the threshold there is no current at all, not a small one. Emission needs <b>frequency</b> above $f_0$; making a low-frequency beam brighter does nothing.</p>`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, "Einstein's photoelectric equation")}
${grid(3,
  F('Einstein\'s equation', r`$K_{max}=hf-\phi=eV_0$`, r`$\phi$ and $K_{max}$ in the same unit (eV or J)`),
  F('Threshold', r`$f_0=\dfrac\phi h,\ \ \lambda_0=\dfrac{hc}{\phi}$`, r`at $f=f_0$, $K_{max}=0$; $\lambda_0(\text{nm})=\dfrac{1240}{\phi(\text{eV})}$`),
  F('Wavelength form', r`$K_{max}=hc\left(\dfrac1\lambda-\dfrac1{\lambda_0}\right)$`, r`in eV: $1240\left(\dfrac1\lambda-\dfrac1{\lambda_0}\right)$ with $\lambda$ in nm`))}
${grid(3,
  F('Stopping potential', r`$V_0=\dfrac he\,f-\dfrac{\phi}{e}$`, r`straight line in $f$: slope $\dfrac he$ for every metal, intercept on the $f$ axis $f_0$`),
  F('Fastest electron', r`$v_{max}=\sqrt{\dfrac{2K_{max}}{m_e}}$`, r`non-relativistic; $K_{max}$ in joules`),
  F('Volts directly', r`$V_0(\text{V})=\dfrac{1240}{\lambda(\text{nm})}-\phi(\text{eV})$`, r`the stopping potential in volts has the same number as $K_{max}$ in eV`))}
${STEPS('Photoelectric numericals', [
  r`Photon energy in eV: $E=1240/\lambda(\text{nm})$ (or $hf$ with $h=4.136\times10^{-15}$ eV s).`,
  r`$K_{max}=E-\phi$ in eV; this is also $V_0$ in volts. If $E\lt\phi$ the answer is: no emission.`,
  r`Two readings of $V_0$ (two wavelengths or frequencies): subtract the two Einstein equations; $\phi$ cancels and leaves $\dfrac{hc}{e}\left(\dfrac1{\lambda_1}-\dfrac1{\lambda_2}\right)=V_{01}-V_{02}$.`,
  r`Only a fraction of photons free an electron: multiply the photon rate by that efficiency to get the number of electrons.`])}
${grid(2,
  box('trap', 'Trap', r`<p>Doubling the frequency does <b>not</b> double $K_{max}$: $\phi$ is subtracted first. Convert $\phi$ and $K$ to the same unit before subtracting, and keep $1$ eV $=1.6\times10^{-19}$ J.</p>`),
  QC(r`Threshold wavelength $380$ nm; light of $260$ nm falls on the metal. Maximum kinetic energy?`, r`$1240\left(\dfrac1{260}-\dfrac1{380}\right)\approx1.5$ eV.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Photocurrent and stopping-potential graphs')}
${FIGROW(G.photocurrentI, G.photocurrentF)}
${SPLIT(G.stoppingLines, [PTS('Reading the graphs', [
  r`<b>$I$ against $V$</b>: the current is zero at $V=-V_0$, rises with the anode voltage and flattens at the <b>saturation current</b>, when every emitted electron is collected.`,
  r`Saturation current depends on <b>intensity</b> (the number of photons per second); the stopping potential depends on <b>frequency</b> and the metal.`,
  r`<b>$V_0$ against $f$</b>: a straight line of slope $h/e$ (the same for every metal), with an intercept $-\phi/e$ on the voltage axis and $f_0$ on the frequency axis. Two metals give <b>parallel</b> lines; the one with the larger $\phi$ is shifted to the right.`
])].join(''), 96)}
${SPLIT(G.kmaxLine_s, [T('What changes what', ['If you...', 'Saturation current', r`$K_{max}$ and $V_0$`], [
  ['double the intensity (same $f$)', 'doubles', 'unchanged'],
  ['raise the frequency (same photon rate)', 'unchanged', 'increase'],
  ['use a metal with a larger $\\phi$ (same $f$)', 'unchanged', 'decrease; may stop emission']])].join(''), 62)}
${grid(2,
  F('Slope trick', r`$h=e\times$ slope of the $V_0$-$f$ line`, r`two points on the line give $h$ without knowing the metal; $K_{max}$ against $f$ has slope $h$ directly`),
  box('trap', 'Trap', r`<p>The x-intercept of the $V_0$ graph is the <b>threshold frequency</b>, where the stopping potential is zero. The stopping potential itself is read on the voltage axis. Retarding voltages are drawn negative; the stopping potential is the magnitude.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Matter waves: the de Broglie wavelength')}
${DEF('de Broglie hypothesis', r`If light, a wave, behaves as particles with momentum $p=h/\lambda$, then particles should behave as waves: a particle of momentum $p$ has the wavelength $\lambda=\dfrac hp$. It is only noticeable for the tiny momenta of atomic particles; a $1$ kg object at $1$ m/s has $\lambda\approx6.6\times10^{-34}$ m.`)}
${T('The wavelength in each situation', ['Situation', 'Wavelength', 'Notes'], [
  ['Momentum $p$ or speed $v$', r`$\lambda=\dfrac hp=\dfrac{h}{mv}$`, 'any particle'],
  ['Kinetic energy $K$', r`$\lambda=\dfrac{h}{\sqrt{2mK}}$`, r`$K=\dfrac{h^2}{2m\lambda^2}$`],
  [r`Charge $q$ accelerated through $V$ from rest`, r`$\lambda=\dfrac{h}{\sqrt{2mqV}}$`, r`electron: $\dfrac{1.227}{\sqrt V}$ nm; proton: $\dfrac{0.0286}{\sqrt V}$ nm ($V$ in volts)`],
  ['Thermal particle at temperature $T$', r`$\lambda=\dfrac{h}{\sqrt{3mk_BT}}$`, 'the value given in the question wins; some books use $\\sqrt{2\\pi mk_BT}$'],
  ['Photon', r`$\lambda=\dfrac hp=\dfrac{hc}{E}$`, 'never $h/\\sqrt{2mK}$; for a photon $E=pc$']])}
${grid(3,
  F('Same momentum', r`$\lambda$ equal for any mass or charge`, r`kinetic energies then go as $\dfrac1m$: $\dfrac{K_p}{K_e}=\dfrac{m_e}{m_p}$`),
  F('Same kinetic energy', r`$\lambda\propto\dfrac{1}{\sqrt m}$`, r`electron to proton $\sqrt{1836}\approx43$; $\lambda_p:\lambda_d:\lambda_\alpha=1:\dfrac1{\sqrt2}:\dfrac12$`),
  F('Same accelerating voltage', r`$\lambda\propto\dfrac{1}{\sqrt{mq}}$`, r`$\lambda_p:\lambda_d:\lambda_\alpha=1:\dfrac1{\sqrt2}:\dfrac{1}{\sqrt8}$`))}
${grid(3,
  F(r`Electron and photon of the same $\lambda$`, r`$\dfrac{K_e}{E_{ph}}=\dfrac{v}{2c}$`, r`non-relativistic: $\dfrac{p^2/2m}{pc}$; at $v=0.25c$ the ratio is $\dfrac18$`),
  F('Same speed', r`$\lambda\propto\dfrac1m$`, r`for the same $v$, a heavier particle has a shorter wavelength`),
  F('Head-on, then stuck together', r`$\lambda=\dfrac{\lambda_x\lambda_y}{|\lambda_x-\lambda_y|}$`, r`momenta add as vectors, so $\dfrac1\lambda=\left|\dfrac1{\lambda_x}-\dfrac1{\lambda_y}\right|$`))}
${grid(2,
  box('trap', 'Trap', r`<p>The formula $1.227/\sqrt V$ nm is for <b>electrons</b> and slow (non-relativistic) speeds only. For an $\alpha$ particle at the same $V$ the wavelength is $\dfrac1{\sqrt8}$ of the proton's, because it has $4\times$ the mass and $2\times$ the charge.</p>`),
  LINK(r`<p>Matter waves explain Bohr's quantisation: a stable electron orbit holds a whole number of wavelengths, $2\pi r=n\lambda$, which gives $L=n\hbar$. See <b>Atoms and Nuclei</b>.</p>`))}
${NOTE(r`<p>X-ray production, Compton scattering and the Davisson-Germer experiment are discussed in textbooks but are not in the topics listed for this chapter, so they are left out here.</p>`)}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Worked examples')}
${grid(2,
  ex('Maximum kinetic energy', r`<p>The threshold wavelength is $380$ nm and the light has $260$ nm. $K_{max}$?</p>`, r`$K_{max}=1240\left(\dfrac1{260}-\dfrac1{380}\right)\approx1.5$ eV`),
  ex('Threshold wavelength', r`<p>A metal has $\phi=2.14$ eV and a stopping potential of $2$ V is measured. The wavelength used?</p>`, r`$hf=2.14+2=4.14$ eV, so $\lambda=1240/4.14\approx300$ nm`))}
${grid(2,
  ex('Work function from two readings', r`<p>$V_0$ is $8$ V for wavelength $\lambda$ and $2$ V for $3\lambda$. Find $\phi$ and the threshold wavelength.</p>`, r`$\dfrac{hc}{\lambda}-\phi=8$, $\dfrac{hc}{3\lambda}-\phi=2$; subtract: $\dfrac{2}{3}\dfrac{hc}{\lambda}=6$, $\dfrac{hc}\lambda=9$ eV, $\phi=1$ eV, $\lambda_0=1240$ nm`),
  ex('Threshold frequency', r`<p>A metal's work function is $6.63$ eV. Threshold frequency?</p>`, r`$f_0=\dfrac{6.63\times1.6\times10^{-19}}{6.63\times10^{-34}}=1.6\times10^{15}$ Hz`))}
${grid(2,
  ex('Work function from $V_0$', r`<p>Light of $1.2\times10^{15}$ Hz gives a stopping potential of $2.5$ V. Find $\phi$.</p>`, r`$hf=4.136\times10^{-15}\times1.2\times10^{15}=4.96$ eV; $\phi=4.96-2.5\approx2.46$ eV`),
  ex('Photons from two sources', r`<p>Two $200$ W sources emit $300$ nm and $500$ nm light. Ratio of photons per second?</p>`, r`$n=\dfrac{P\lambda}{hc}\propto\lambda$: $n_{300}:n_{500}=3:5$`))}
${grid(2,
  ex('Electron through $100$ V', r`<p>de Broglie wavelength of an electron accelerated through $100$ V?</p>`, r`$\lambda=\dfrac{1.227}{\sqrt{100}}=0.123$ nm`),
  ex(r`Proton and $\alpha$`, r`<p>A proton has $\lambda$ and an $\alpha$ particle $2\lambda$. Ratio of their speeds?</p>`, r`$v\propto\dfrac{1}{m\lambda}$: $\dfrac{v_p}{v_\alpha}=\dfrac{4m_p\times2\lambda}{m_p\times\lambda}=8$`))}
${grid(2,
  ex('Electron and photon', r`<p>An electron at $0.25c$ has the same wavelength as a photon. Ratio of their energies?</p>`, r`$\dfrac{K_e}{E_{ph}}=\dfrac{v}{2c}=\dfrac18$`),
  ex('Equal kinetic energy', r`<p>An electron and a proton have the same kinetic energy. Ratio of the wavelengths?</p>`, r`$\dfrac{\lambda_e}{\lambda_p}=\sqrt{\dfrac{m_p}{m_e}}\approx43$`))}

${h3(7, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Is $hf$ above the work function at all? Which hc value does the question use? Is a graph asking about intensity (current) or frequency (stopping potential)? Is the particle an electron, a proton or a photon?</p>`)}
<ul class="check">
  <li>$E=hf=hc/\lambda=1240/\lambda(\text{nm})$ eV; $p=h/\lambda=E/c$; photons per second $P\lambda/hc$.</li>
  <li>$K_{max}=hf-\phi=eV_0$; threshold $f_0=\phi/h$; below it, no emission at any intensity.</li>
  <li>Intensity sets the photocurrent; frequency sets $K_{max}$ and $V_0$; emission is instantaneous.</li>
  <li>$V_0$-$f$ line: slope $h/e$ (same for all metals), intercept on the $f$ axis $f_0$; two metals give parallel lines.</li>
  <li>$\lambda=h/p=h/\sqrt{2mK}=h/\sqrt{2mqV}$; electron $1.227/\sqrt V$ nm; same momentum means same $\lambda$.</li>
  <li>Photon: $E=pc$, never the mass formula; electron and photon of the same $\lambda$: $K_e/E=v/2c$.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}`, { title: 'Dual Nature of Radiation and Matter', meta })
