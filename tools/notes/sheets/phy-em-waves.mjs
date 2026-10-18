// JEE Main Physics, Electromagnetic Waves: long concept sheet. Build with: node tools/notes/build_sheet.mjs phy/em-waves --dpi 55
// Sources: Opus brief content/learn/research/jee_main/phy/em-waves.md + Haiku notes em-waves-concepts.md; every formula and example re-derived (numbers rechecked in Python).
// Left out on purpose: the conduction-to-displacement ratio (marked verify) and sharp spectrum limits (sources disagree; ranges are given as approximate).
// Figures come from ./figs/phy-em-waves.mjs. Pages are packed automatically (autopage.mjs).
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/phy-em-waves.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Maxwell\'s displacement current completes Ampere\'s law and predicts waves of electric and magnetic fields. The sheet explains displacement current, what an electromagnetic wave is and how its fields are related, how it carries energy and momentum, and the electromagnetic spectrum from radio to gamma rays. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XII · Electromagnetic Waves'],
  scope: 'displacement current · Ampere-Maxwell law · electromagnetic waves and their transverse nature · E = cB · energy, intensity, momentum and radiation pressure · the electromagnetic spectrum and its uses.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, "Displacement current and Maxwell's correction")}
${DEF('Displacement current', r`While a capacitor charges, a current $I$ flows in the wires but no charge crosses the gap between the plates. Maxwell noticed that the electric flux in the gap is changing, and defined a <b>displacement current</b> $I_d=\varepsilon_0\dfrac{d\Phi_E}{dt}$ there. It is not a flow of charge: it is a changing electric field that acts, for magnetism, like a current.`)}
${SPLIT(G.displacementCurrent_s, C(r`<ul class="cl">
<li>Ampere's law $\oint\vec B\cdot d\vec l=\mu_0I$ gives different answers for two surfaces bounded by the same loop, one through the wire and one bulging through the gap. Adding $I_d$ removes the contradiction.</li>
<li>In the gap $I_d$ <b>equals</b> the wire current $I$, so the total current is continuous round the circuit.</li>
<li>$I_d$ exists only while the field is changing: it is zero for a steady DC field.</li>
<li>The other half of the story: a changing $\vec E$ produces a $\vec B$ (this correction), and a changing $\vec B$ produces an $\vec E$ (Faraday). Together they let the fields sustain each other as a wave.</li>
</ul>`), 62)}
${grid(3,
  F('Displacement current', r`$I_d=\varepsilon_0\dfrac{d\Phi_E}{dt}$`, r`for plates of area $A$: $I_d=\varepsilon_0A\dfrac{dE}{dt}=C\dfrac{dV}{dt}$`),
  F('Ampere-Maxwell law', r`$\oint\vec B\cdot d\vec l=\mu_0\left(I_c+\varepsilon_0\dfrac{d\Phi_E}{dt}\right)$`, r`$I_c$ = conduction current through the loop`),
  F('AC across a capacitor', r`$I_{d,max}=V_0\,\omega C$`, r`$\omega=2\pi f$; equals the peak current in the wires`))}
${grid(2,
  box('trap', 'Trap', r`<p>Displacement current is not charge crossing the gap, and it does not exist in a steady DC circuit. Between the plates the conduction current is zero; $I_d$ takes over.</p>`),
  QC(r`A $12\ \mu$F capacitor has an AC voltage of amplitude $40$ V, $4$ kHz across it. Maximum displacement current between the plates?`, r`$V_0\omega C=40\times2\pi\times4000\times12\times10^{-6}\approx12$ A.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Electromagnetic waves: nature, speed and field relation')}
${DEF('Electromagnetic wave', r`A wave of oscillating electric and magnetic fields that sustain each other and travel through empty space. It is made by <b>accelerated charges</b> and needs no medium. $\vec E$, $\vec B$ and the direction of travel are mutually perpendicular, so the wave is <b>transverse</b>.`)}
${SPLIT(G.emWave, [PTS('Plane wave', [
  r`$\vec E$ and $\vec B$ are <b>in phase</b>: they reach their maximum and zero together, and the wave travels along $\vec E\times\vec B$.`,
  r`The wave carries no charge, so electric and magnetic fields do not deflect it.`,
  r`The direction of $\vec E$ is the direction of polarisation of the wave.`,
  r`On entering a medium the frequency (fixed by the source) does not change; the speed and the wavelength drop by the factor $n$.`
])].join(''), 96)}
${grid(3,
  F('Speed in vacuum', r`$c=\dfrac{1}{\sqrt{\mu_0\varepsilon_0}}=3\times10^8$ m/s`, r`$c=f\lambda=\dfrac\omega k$; Maxwell's theory gave this speed, which matched light`),
  F('Speed in a medium', r`$v=\dfrac{1}{\sqrt{\mu\varepsilon}}=\dfrac cn$`, r`$n=\sqrt{\mu_r\varepsilon_r}$; for a non-magnetic medium $n=\sqrt{\varepsilon_r}$`),
  F('Field relation', r`$\dfrac{E_0}{B_0}=c,\ \ E=cB$`, r`holds for peak and for instantaneous values; in a medium $E/B=v$`))}
${grid(2,
  F('Wave form', r`$E=E_0\sin(kz-\omega t),\ \ B=B_0\sin(kz-\omega t)$`, r`$k=\dfrac{2\pi}{\lambda}$; $kz-\omega t$ travels towards $+z$, $kz+\omega t$ towards $-z$`),
  STEPS(r`Direction of $\vec B$ from $\vec E$`, [
    r`Read the direction of travel from the sign in $kz\mp\omega t$ (minus: $+z$).`,
    r`Pick $\hat B$ so that $\hat E\times\hat B$ points along the travel direction.`,
    r`Use the cyclic triple, $\hat i\times\hat j=\hat k$, $\hat j\times\hat k=\hat i$, $\hat k\times\hat i=\hat j$.`,
    r`Magnitude: $B_0=E_0/c$.`]))}
${grid(2,
  box('trap', 'Trap', r`<p>A wrong sign in $kz\pm\omega t$ gives the opposite direction of travel and so the opposite $\hat B$. Read $\omega$ and $k$ straight off the argument: the speed is $\omega/k$. If both fields carry a common vector such as $(2\hat i+\hat j)$, its magnitude is $\sqrt5$ times the coefficient.</p>`),
  CHK(r`<p>$B_0=E_0/c$ is tiny: a $3$ V/m wave has $B_0=10$ nT. Both fields still carry equal energy, because $B$ is multiplied by $c$ in the energy.</p>`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Energy, intensity, momentum and radiation pressure')}
${DEF('Energy of a wave', r`The fields store energy, $\tfrac12\varepsilon_0E^2$ in the electric part and $\dfrac{B^2}{2\mu_0}$ in the magnetic part. For a plane wave these are <b>equal at every instant</b>. The energy moves with the wave at speed $c$; the intensity $I$ (W/m$^2$) is the average energy flowing through unit area per second.`)}
${grid(3,
  F('Energy density', r`$u=\varepsilon_0E^2=\dfrac{B^2}{\mu_0}$ (instantaneous)<br>$u_{avg}=\tfrac12\varepsilon_0E_0^2=\dfrac{B_0^2}{2\mu_0}$`, r`half in the electric field, half in the magnetic field`),
  F('Intensity', r`$I=u_{avg}\,c=\tfrac12\varepsilon_0cE_0^2=\varepsilon_0cE_{rms}^2$`, r`from intensity: $E_0=\sqrt{\dfrac{2I}{\varepsilon_0c}}$; $1$ W/m$^2$ gives $27$ V/m`),
  F('Point source', r`$I=\dfrac{P}{4\pi r^2}$`, r`$I\propto1/r^2$ and $E_0\propto1/r$ for an isotropic source`))}
${grid(2,
  F('Momentum', r`$p=\dfrac Uc$ (absorbed)<br>$p=\dfrac{2U}{c}$ (reflected)`, r`a wave carrying energy $U$ also carries momentum; reflection reverses it`),
  T('Radiation pressure at normal incidence', ['Surface', 'Pressure', 'Force on area $A$'], [
    ['Perfect absorber', r`$I/c$`, r`$IA/c$`],
    ['Perfect reflector', r`$2I/c$`, r`$2IA/c$`],
    [r`Reflects a fraction $r$`, r`$(1+r)I/c$`, r`$(1+r)IA/c$`]]))}
${grid(2,
  WHY(r`<p>A beam that is absorbed hands over its momentum $U/c$; one that bounces back reverses it, so the surface receives twice as much, $2U/c$. That is why a reflecting sail feels double the pressure of a black one. Radiation pressure is tiny, a few $10^{-6}$ Pa even for full sunlight, because $c$ is large.</p>`),
  box('trap', 'Trap', r`<p>Do not mix peak and RMS: $I=\tfrac12\varepsilon_0cE_0^2$ uses the <b>peak</b>, $I=\varepsilon_0cE_{rms}^2$ uses the RMS. A perfect absorber gets $I/c$, not $2I/c$. Convert W/cm$^2$ and cm$^2$ to SI before using the formulas.</p>`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'The electromagnetic spectrum')}
${SPLIT(G.spectrum, C(r`<p>All electromagnetic waves travel at $c$ in vacuum; they differ only in frequency and wavelength, and so in how they are produced, detected and used.</p><p>The wavelength ranges are approximate and overlap at their edges; the order is what matters.</p>`), 96)}
${T('The bands and what they do', ['Band', 'Wavelength (approx.)', 'Produced by', 'Used for'], [
  ['Radio', r`above $0.1$ m`, 'accelerated charges in antenna circuits', 'radio, TV, mobile phones'],
  ['Microwave', r`$1$ mm to $0.1$ m`, 'klystron, magnetron, Gunn diode', 'radar, microwave ovens, satellite links'],
  ['Infrared', r`$700$ nm to $1$ mm`, 'hot bodies, molecular vibrations', 'remote controls, thermal imaging, physiotherapy'],
  ['Visible', r`$400$ to $700$ nm`, 'electron transitions in atoms, hot bodies', 'vision, photography, photocells'],
  ['Ultraviolet', r`$1$ to $400$ nm`, 'the Sun, arcs, special lamps', 'sterilising water, LASIK; the ozone layer absorbs most of it'],
  ['X-rays', r`$10^{-3}$ to $1$ nm`, 'high-energy electrons striking a metal target', 'medical imaging, security scanners'],
  ['Gamma rays', r`below $10^{-3}$ nm`, 'nuclear decay', 'radiotherapy, sterilisation']])}
${grid(2,
  box('key', 'Key idea', r`<p>Frequency order (low to high): <b>R</b>adio, <b>M</b>icrowave, <b>I</b>nfrared, <b>V</b>isible, <b>U</b>ltraviolet, <b>X</b>-ray, <b>G</b>amma. Wavelength runs the other way. Ordering questions ask for one or the other, so read whether "ascending" refers to wavelength, frequency or energy.</p>`),
  LINK(r`<p>Photon energy $E=hf=\dfrac{hc}{\lambda}$: with $hc=1240$ eV nm, $500$ nm light has $2.5$ eV. Higher-frequency bands carry more energy per photon; see <b>Dual Nature</b>.</p>`))}
${grid(2,
  box('key', 'Two applications', r`<p>Greenhouse effect: the Earth emits <b>infrared</b>, which water vapour and carbon dioxide absorb and re-radiate back; visible light passes in. A microwave oven works because water molecules absorb microwaves; the oven walls reflect them.</p>`),
  NOTE(r`<p>The ranges differ slightly between textbooks; the ordering is what is examined.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Worked examples')}
${grid(2,
  ex('B from E', r`<p>A wave has $E_0=3$ V/m. Find $B_0$.</p>`, r`$B_0=E_0/c=3/(3\times10^8)=10^{-8}$ T $=10$ nT`),
  ex('Speed from the argument', r`<p>$E=E_0\sin(5\times10^6z-1.5\times10^{15}t)$. Find speed, frequency, wavelength, and the band.</p>`, r`$v=\omega/k=3\times10^8$ m/s; $f=\omega/2\pi=2.4\times10^{14}$ Hz; $\lambda=2\pi/k=1.26\ \mu$m: infrared`))}
${grid(2,
  ex('Direction of B', r`<p>A wave has $\vec E$ along $+\hat i$ and travels along $+\hat k$; then the same $\vec E$ with travel along $-\hat k$. Direction of $\vec B$ each time?</p>`, r`$+\hat k$: $\hat i\times\hat j=\hat k$, so $\vec B$ along $+\hat j$; $-\hat k$: need $\hat i\times\hat B=-\hat k$, so $\vec B$ along $-\hat j$`),
  ex('Intensity', r`<p>The peak electric field of a wave is $200$ V/m. Its intensity?</p>`, r`$I=\tfrac12\varepsilon_0cE_0^2=\tfrac12\times2.65\times10^{-3}\times4\times10^4\approx53$ W/m$^2$`))}
${grid(2,
  ex('Isotropic source', r`<p>A $1000$ W source radiates uniformly. Intensity and peak electric field $10$ m away?</p>`, r`$I=\dfrac{1000}{4\pi\times100}=0.80$ W/m$^2$; $E_0=\sqrt{\dfrac{2I}{\varepsilon_0c}}\approx24$ V/m`),
  ex('Force on a panel', r`<p>$50$ W/m$^2$ falls normally on a $1\ \text{m}^2$ panel that reflects $25\%$ and absorbs the rest. Force?</p>`, r`$F=\dfrac{(1+r)IA}{c}=\dfrac{1.25\times50}{3\times10^8}\approx2.1\times10^{-7}$ N`))}
${grid(2,
  ex('Momentum', r`<p>A surface absorbs $6.48\times10^5$ J of radiation. Momentum delivered?</p>`, r`$p=U/c=\dfrac{6.48\times10^5}{3\times10^8}=2.16\times10^{-3}$ kg m/s`),
  ex('In a medium', r`<p>Light of $600$ nm (vacuum) enters glass with $\varepsilon_r=2.25$, $\mu_r=1$. Speed, wavelength, frequency?</p>`, r`$n=1.5$: $v=2\times10^8$ m/s, $\lambda=400$ nm, frequency unchanged ($5\times10^{14}$ Hz)`))}
${grid(2,
  ex('Order the bands', r`<p>Arrange microwave, ultraviolet, infrared and X-rays in ascending wavelength.</p>`, r`X-rays, ultraviolet, infrared, microwave`),
  ex('Displacement current', r`<p>The field between the plates of a capacitor of area $A$ changes at rate $dE/dt$. Find $I_d$.</p>`, r`$I_d=\varepsilon_0\dfrac{d\Phi_E}{dt}=\varepsilon_0A\dfrac{dE}{dt}$, equal to the wire current`))}

${h3(6, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Peak or RMS? Which way does the wave travel (sign in $kz\pm\omega t$)? Is the question asking for wavelength, frequency or energy order? Are the units SI?</p>`)}
<ul class="check">
  <li>$I_d=\varepsilon_0\,d\Phi_E/dt=C\,dV/dt$; $I_{d,max}=V_0\omega C$; zero for a steady field; equals the wire current in the gap.</li>
  <li>$c=1/\sqrt{\mu_0\varepsilon_0}=f\lambda=\omega/k$; $v=c/n$; frequency stays the same in a medium.</li>
  <li>$E=cB$, in phase; travel along $\vec E\times\vec B$; transverse; no deflection by fields; no medium needed.</li>
  <li>$u_{avg}=\tfrac12\varepsilon_0E_0^2$, shared equally; $I=\tfrac12\varepsilon_0cE_0^2=\varepsilon_0cE_{rms}^2$; point source $P/4\pi r^2$.</li>
  <li>$p=U/c$ (absorbed), $2U/c$ (reflected); pressure $I/c$, $2I/c$, $(1+r)I/c$.</li>
  <li>Spectrum by frequency: radio, microwave, infrared, visible, UV, X-ray, gamma; wavelength is the reverse.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}`, { title: 'Electromagnetic Waves', meta })
