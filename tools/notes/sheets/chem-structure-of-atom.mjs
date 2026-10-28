// JEE Main Chemistry, Structure of Atom: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/structure-of-atom --dpi 55
// Sources: Opus brief chem/structure-of-atom.md + Haiku notes structure-of-atom-concepts.md; every number recomputed in Python (tools/notes/out/_calc2.py pattern); tools/notes/chemcheck.py for equations.
// Left off: black-body radiation detail and the orbital magnetic moment formula (brief marks the unit's wording `verify`); Planck's idea appears only as one line.
// Reused figure: the hydrogen level ladder from the Physics sheet (figs/phy-atoms-nuclei.mjs), same physics.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-structure-of-atom.mjs'
import { hLevels } from './figs/phy-atoms-nuclei.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'How the atom is built, from light and the photoelectric effect through de Broglie waves and the uncertainty principle, the Bohr model and the hydrogen spectrum, to orbitals, quantum numbers and the rules for filling electrons. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XI · Structure of Atom'],
  scope: 'electromagnetic radiation and the photoelectric effect · hydrogen spectrum · Bohr model · dual nature and de Broglie relation · Heisenberg uncertainty principle · quantum mechanical model, ψ and ψ² · quantum numbers · shapes of s, p and d orbitals · spin · Aufbau, Pauli and Hund · half-filled and filled stability.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Light as wave and as photons')}
${C(r`<ul class="cl">
<li>Light is an electromagnetic wave: electric and magnetic fields oscillating at right angles, with wavelength $\lambda$, frequency $\nu$ and speed $c=\lambda\nu=3\times10^8$ m s$^{-1}$ in vacuum. The <b>wavenumber</b> $\bar\nu=1/\lambda$ counts waves per metre (or per cm).</li>
<li>It also behaves as a stream of quanta, <b>photons</b>: energy comes in whole packets $E=h\nu$ (Planck), and a photon carries momentum $p=h/\lambda$ but has no rest mass. Shorter wavelength means a more energetic photon.</li>
</ul>`)}
${grid(3,
  F('Wave relation', r`$c=\lambda\nu,\quad \bar\nu=\dfrac1\lambda$`, r`$\nu$ in Hz (s$^{-1}$); $\bar\nu$ in m$^{-1}$ or cm$^{-1}$; $1$ nm $=10^{-9}$ m, $1$ Å $=10^{-10}$ m`),
  F('Photon energy', r`$E=h\nu=\dfrac{hc}{\lambda}$`, r`$h=6.626\times10^{-34}$ J s; $E(\text{eV})=\dfrac{1240}{\lambda(\text{nm})}$; $N$ photons carry $Nh\nu$`),
  F('Per mole of photons', r`$E_m=N_A\dfrac{hc}{\lambda}$`, r`$=\dfrac{1.196\times10^5}{\lambda(\text{nm})}$ kJ mol$^{-1}$; $1$ eV per atom $=96.485$ kJ mol$^{-1}$`))}
${T('Electromagnetic spectrum (increasing wavelength, decreasing energy)', ['Region', 'Wavelength (rough)', 'Note'], [
  [r`$\gamma$ rays`, r`$\lt0.01$ nm`, 'nuclear transitions'],
  ['X rays', '0.01 to 10 nm', 'inner-shell electrons'],
  ['ultraviolet', '10 to 400 nm', 'Lyman series of H'],
  ['visible', '400 to 750 nm', 'violet (400) to red (750); Balmer lines'],
  ['infrared', '750 nm to 1 mm', 'Paschen, Brackett, Pfund; molecular vibrations'],
  ['microwave and radio', r`$\gt1$ mm`, 'rotations; radio waves']])}
${DEF('Planck', r`Radiation is emitted or absorbed only in whole quanta, $E=nh\nu$ ($n=1,2,\dots$), not continuously; this ends the failure of classical physics on black-body radiation. $h=6.626\times10^{-34}$ J s.`)}
${grid(2,
  F('Number of photons', r`$N=\dfrac{P\,\lambda}{hc}\ \text{per second}$`, r`a source of power $P$ emitting wavelength $\lambda$; energy divided by the energy of one photon`),
  F('Photon momentum', r`$p=\dfrac h\lambda=\dfrac Ec$`, r`a photon has no rest mass; it can still push on a surface`))}
${grid(2,
  box('key', 'Key idea', r`<p>Frequency does not change when light enters a medium; wavelength and speed do. Colour is fixed by the frequency, and photon energy $h\nu$ is too.</p>`),
  QC(r`Energy of a photon of $400$ nm in eV and in kJ per mole?`, r`$\dfrac{1240}{400}=3.1$ eV; $3.1\times96.485\approx299$ kJ mol$^{-1}$.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'The photoelectric effect')}
${SPLIT(G.photoKE_s, [DEF('Photoelectric effect', r`Light of high enough frequency knocks electrons out of a metal surface. It cannot be explained by the wave picture (more intensity should eventually eject electrons at any frequency); Einstein explained it with photons: one photon gives its whole energy to one electron.`),
  PTS('What the experiment shows', [
    r`No emission below the <b>threshold frequency</b> $\nu_0$, however intense the light.`,
    r`Above $\nu_0$ emission is instantaneous; $KE_{max}$ grows with frequency, not with intensity.`,
    r`The <b>number</b> of photoelectrons (the current) is proportional to intensity.`
  ])].join(''), 62)}
${grid(3,
  F('Einstein equation', r`$h\nu=\phi_0+KE_{max}$`, r`work function $\phi_0=h\nu_0=\dfrac{hc}{\lambda_0}$ (eV: $\dfrac{1240}{\lambda_0\ \text{nm}}$)`),
  F('Stopping potential', r`$eV_0=KE_{max}$`, r`$V_0=\dfrac he(\nu-\nu_0)$; the $V_0$ against $\nu$ line has slope $h/e$ for every metal`),
  F('Two cases of one metal', r`$\dfrac{KE_1}{KE_2}=\dfrac{E_1-\phi_0}{E_2-\phi_0}$`, r`write $E-\phi_0$ for each, divide, and solve for $\phi_0$`))}
${grid(2,
  box('trap', 'Trap', r`<p>Doubling the intensity doubles the photocurrent, not $KE_{max}$ or $V_0$. Doubling the frequency does <b>not</b> double $KE_{max}$: it is $h\nu-\phi_0$. Below threshold nothing comes out at any intensity.</p>`),
  QC(r`Light of $200$ nm falls on a metal of threshold $300$ nm. Stopping potential?`, r`$\dfrac{1240}{200}-\dfrac{1240}{300}=6.20-4.13=2.07$ eV, so $V_0=2.07$ V.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Dual nature of matter and the uncertainty principle')}
${SPLIT(G.standingWave_s, [DEF('de Broglie relation', r`Every moving particle has a wavelength $\lambda=h/p=h/mv$. It is large enough to matter only for tiny masses (electrons, atoms): a $0.1$ kg ball at $30$ m s$^{-1}$ has $\lambda\approx2\times10^{-34}$ m. This is what makes an electron in a Bohr orbit a standing wave: $2\pi r=n\lambda$.`)].join(''), 62)}
${grid(3,
  F('de Broglie wavelength', r`$\lambda=\dfrac hp=\dfrac{h}{\sqrt{2m\,KE}}$`, r`SI units (kg, m s$^{-1}$, J); use the mass of the particle given, not the electron's`),
  F('Electron through $V$ volts', r`$\lambda=\dfrac{h}{\sqrt{2meV}}\approx\dfrac{12.27}{\sqrt V}$ Å`, r`$V=100$ gives $1.23$ Å`),
  F('In the $n$th Bohr orbit', r`$\lambda_n=\dfrac{2\pi r_n}{n}=\dfrac{2\pi n\,a_0}{Z}$`, r`from $2\pi r_n=n\lambda$; H, $n=2$: $4\pi a_0=6.65$ Å`))}
${SPLIT(G.dBroglie_s, [DEF('Heisenberg uncertainty principle', r`The position and momentum of a small particle cannot both be known exactly: $\Delta x\cdot\Delta p\ge\dfrac h{4\pi}$. It is negligible for a cricket ball and decisive for an electron in an atom, which is why a fixed orbit (known $r$ and $v$) cannot exist.`),
  F('Uncertainty', r`$\Delta x\,\Delta p\ge\dfrac{h}{4\pi},\quad \Delta v_{min}=\dfrac{h}{4\pi m\,\Delta x}$`, r`$\Delta x=1$ Å for an electron: $\Delta v\approx5.8\times10^5$ m s$^{-1}$`)].join(''), 62)}
${grid(2,
  box('trap', 'Trap', r`<p>The uncertainty bound uses $h/4\pi$, not $h/2\pi$. Convert $\Delta x$ to metres and keep SI throughout. For protons and neutrons put their own mass in $\lambda=h/mv$.</p>`),
  QC(r`Which has the longer de Broglie wavelength at the same speed, an electron or a proton?`, r`$\lambda\propto1/m$, so the electron (about $1836$ times longer).`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, "The Bohr model and the hydrogen spectrum")}
${DEF("Bohr's postulates", r`The electron of a hydrogen-like species (nucleus $Ze$, one electron) moves in certain circular stationary orbits without radiating, those with angular momentum $mvr=\dfrac{nh}{2\pi}$ ($n=1,2,3,\dots$). It radiates or absorbs a photon only in a jump between orbits, with $h\nu=\Delta E$. It works only for one-electron species: H, He$^+$, Li$^{2+}$, Be$^{3+}$.`)}
${DERIVE('Bohr orbits: radius and energy', [
  [r`$\dfrac{mv^2}{r}=\dfrac{1}{4\pi\varepsilon_0}\dfrac{Ze^2}{r^2}$`, 'Coulomb force supplies the centripetal force'],
  [r`$mvr=\dfrac{nh}{2\pi}$`, 'quantisation of angular momentum'],
  [r`$r_n=\dfrac{n^2}{Z}\,a_0,\ \ a_0=0.529$ Å $=52.9$ pm`, 'eliminate $v$'],
  [r`$E_n=K+U=-K=-13.6\,\dfrac{Z^2}{n^2}$ eV`, r`$K=\dfrac{Ze^2}{8\pi\varepsilon_0r}$ and $U=-2K$`]], true)}
${grid(3,
  F('Radius', r`$r_n=52.9\,\dfrac{n^2}{Z}$ pm`, r`grows as $n^2$; ground orbit of H: $52.9$ pm`),
  F('Speed', r`$v_n=2.18\times10^6\,\dfrac Zn$ m s$^{-1}$`, r`$\approx\dfrac{c}{137}\dfrac Zn$; falls as $1/n$`),
  F('Energy', r`$E_n=-13.6\,\dfrac{Z^2}{n^2}$ eV`, r`$=-2.18\times10^{-18}\dfrac{Z^2}{n^2}$ J per atom $=-1312\dfrac{Z^2}{n^2}$ kJ mol$^{-1}$`))}
${grid(3,
  F('Energy parts', r`$KE=-E,\ \ PE=2E$`, r`so $KE:PE:E=1:-2:-1$`),
  F('Scalings', r`$r\propto\dfrac{n^2}Z,\ v\propto\dfrac Zn,\ E\propto\dfrac{Z^2}{n^2}$`, r`take ratios: every constant cancels; period $\propto\dfrac{n^3}{Z^2}$, frequency $\propto\dfrac{Z^2}{n^3}$`),
  F('Ionisation energy', r`$IE_n=13.6\,\dfrac{Z^2}{n^2}$ eV`, r`H ground: $13.6$ eV ($1312$ kJ mol$^{-1}$); He$^+$: $54.4$ eV; H from $n=2$: $3.4$ eV`))}
${STEPS('Solving a Bohr-model question', [
  r`Identify the species and its $Z$ (H $1$, He$^+$ $2$, Li$^{2+}$ $3$, Be$^{3+}$ $4$); the model fails for anything with two or more electrons.`,
  r`If a radius, speed or energy is given, divide by the hydrogen ground-state value to get $\dfrac{n^2}{Z}$, $\dfrac Zn$ or $\dfrac{Z^2}{n^2}$, then solve for whole-number $n$.`,
  r`For a jump use $\Delta E=13.6Z^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$ eV, then $\lambda=\dfrac{1240}{\Delta E}$ nm; for a ratio of two lines the constants cancel.`,
  r`Check units: eV per atom, J per atom, kJ per mole ($\times96.485$ from eV); an energy <b>required</b> is positive.`])}
${SPLIT(hLevels, [C(r`<ul class="cl">
<li>A jump from a higher level $n_2$ to a lower $n_1$ emits a photon of $\Delta E=13.6Z^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$ eV.</li>
<li>Lines ending on the same $n_1$ form a <b>series</b>; the first line (longest $\lambda$) has $n_2=n_1+1$, the <b>series limit</b> (shortest $\lambda$) has $n_2=\infty$.</li>
<li>Absorption is the reverse: only the exact energy difference is taken up. A jump between degenerate orbitals ($2p_x\to2p_y$) has $\Delta E=0$ and gives no line.</li>
</ul>`)].join(''), 96)}
${grid(3,
  F('Rydberg formula', r`$\dfrac1\lambda=RZ^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$`, r`$R=1.097\times10^7$ m$^{-1}$ ($=109677$ cm$^{-1}$), $n_2\gt n_1$; $\lambda=\dfrac{1240}{\Delta E\ (\text{eV})}$ nm`),
  F('Lines from level $n$', r`$\dfrac{n(n-1)}2$`, r`all paths down to the ground state; between $n_2$ and $n_1$: $\dfrac{(n_2-n_1)(n_2-n_1+1)}2$`),
  F('Series limit', r`$\lambda_\infty=\dfrac{n_1^2}{RZ^2}$`, r`for an ion divide the hydrogen value by $Z^2$ (He$^+$ Lyman limit $91.2/4=22.8$ nm)`))}
${T('Series of hydrogen', ['Series', r`$n_1$`, 'Region', 'First line (nm)', 'Limit (nm)'], [
  ['Lyman', '1', 'ultraviolet', '121.5', '91.2'],
  ['Balmer', '2', 'visible', '656.3', '364.6'],
  ['Paschen', '3', 'infrared', '1875', '820.4'],
  ['Brackett', '4', 'infrared', '4051', '1459'],
  ['Pfund', '5', 'infrared', '7458', '2279']], r`The first Balmer line (H$_\alpha$, red) is the $3\to2$ jump; the $1\to2$ excitation of H needs $10.2$ eV ($984$ kJ mol$^{-1}$).`)}
${grid(2,
  VS({ title: 'Why Bohr succeeded', items: [
      r`Explains the sharp lines of H, He$^+$, Li$^{2+}$ and the Rydberg formula.`,
      r`Gives the radius and ionisation energy of one-electron species.`] },
    { title: 'Why it fails', items: [
      r`Multi-electron atoms (He, H$^-$): electron repulsion is ignored.`,
      r`Fine structure, Zeeman and Stark splitting; violates the uncertainty principle (exact $r$ and $v$); no orbital shapes or bonding.`] }),
  box('trap', 'Trap', r`<p>$r\propto n^2/Z$ but $v\propto Z/n$ and $E\propto Z^2/n^2$. $n=2$ is the <b>first</b> excited state. Levels are negative: "energy required" is the magnitude. Forgetting $Z^2$ in $1/\lambda$ for He$^+$ and Li$^{2+}$ is the commonest slip.</p>`))}
${grid(2,
  box('key', 'Key idea', r`<p>Same-series lines of H: $\dfrac{\lambda_{4\to2}}{\lambda_{3\to2}}=\dfrac{1/4-1/9}{1/4-1/16}=\dfrac{20}{27}$, so $656$ nm becomes $486$ nm, without $R$. He$^+$ $4\to2$ equals H $2\to1$ in wavelength, since $4\times\dfrac{3}{16}=\dfrac34$.</p>`),
  QC(r`Which Be$^{3+}$ orbit has the same radius as the first H orbit?`, r`$r\propto\dfrac{n^2}{Z}$: $\dfrac{n^2}{4}=1$ gives $n=2$.`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Quantum mechanical model, quantum numbers and orbitals')}
${C(r`<ul class="cl">
<li>The electron is a wave. Solving the Schrödinger equation gives a wave function $\psi$ for each allowed energy; $\psi$ itself has no meaning, but $\psi^2$ at a point is the <b>probability density</b> of finding the electron there. An <b>orbital</b> is a region of high probability, not a path; each holds at most two electrons.</li>
<li>Every orbital is named by three quantum numbers that come out of the mathematics ($n$, $l$, $m_l$); the fourth, spin, is added from experiment.</li>
</ul>`)}
${T('The four quantum numbers', ['Number', 'Name', 'Allowed values', 'Tells'], [
  [r`$n$`, 'principal', r`$1,2,3,\dots$`, 'shell, size and energy'],
  [r`$l$`, 'azimuthal', r`$0,1,\dots,n-1$ ($s,p,d,f$)`, r`subshell, shape; $L=\sqrt{l(l+1)}\,\dfrac h{2\pi}$`],
  [r`$m_l$`, 'magnetic', r`$-l,\dots,0,\dots,+l$ ($2l+1$ values)`, 'orientation: number of orbitals in the subshell'],
  [r`$m_s$`, 'spin', r`$+\tfrac12,\ -\tfrac12$`, 'spin direction of the electron']])}
${T('Shells and subshells', ['Shell', r`$n$`, 'Subshells', 'Orbitals ($n^2$)', 'Electrons ($2n^2$)'], [
  ['K', '1', '1s', '1', '2'], ['L', '2', '2s 2p', '4', '8'], ['M', '3', '3s 3p 3d', '9', '18'], ['N', '4', '4s 4p 4d 4f', '16', '32']],
  r`Orbitals in a subshell $2l+1$ ($s$ 1, $p$ 3, $d$ 5, $f$ 7); electrons $2(2l+1)$ ($2,6,10,14$).`)}
${grid(3,
  F('Nodes', r`$\text{radial}=n-l-1,\ \ \text{angular}=l$`, r`total $n-1$; 2s has $1$ radial node, 3p has $1$ radial and $1$ angular`),
  F('Probability', r`$\psi^2$ and $4\pi r^2\psi^2$`, r`$\psi^2$ is per unit volume; $4\pi r^2\psi^2$ is the radial distribution (per unit $r$)`),
  F('Spin', r`$m_s=\pm\tfrac12$`, r`two electrons in an orbital must have opposite spins; spin is not a solution of the Schrödinger equation`))}
${VS({ title: 'Orbit (Bohr)', items: [
    r`A definite circular path around the nucleus at fixed $r$ and $v$.`,
    r`Ruled out by the uncertainty principle; $n$ alone fixes it; holds $2n^2$ electrons in a shell.`] },
  { title: 'Orbital (quantum mechanics)', items: [
    r`A region where $\psi^2$ is large, with a shape fixed by $l$ and $m_l$ and no definite path.`,
    r`Described by $n$, $l$, $m_l$; holds at most $2$ electrons of opposite spin.`] })}
${SPLIT(G.orbitalShapes, [PTS('Reading the shapes', [
    r`<b>s</b>: a sphere, no angular node, same in every direction. <b>p</b>: two lobes along an axis, one nodal plane through the nucleus (3 orientations).`,
    r`<b>d</b>: four lobes (two nodal planes) for $d_{xy}$, $d_{xz}$, $d_{yz}$ (between the axes) and $d_{x^2-y^2}$ (on the x and y axes); $d_{z^2}$ has two lobes on the z axis and a ring in the xy plane (5 orientations).`,
    r`The <b>sign</b> of $\psi$ changes across a node; $\psi^2$, the probability, is always positive.`,
    r`Same shape, bigger size and more nodes as $n$ grows ($2s$ is a larger sphere than $1s$).`])].join(''), 96)}
${SPLIT(G.radialPlots, [PTS('Radial distribution', [
    r`The curve of $4\pi r^2\psi^2$ against $r$ gives the chance of finding the electron at distance $r$ in any direction; each orbital has $n-l$ peaks.`,
    r`$1s$ peaks at $a_0=52.9$ pm; $2s$ has a small inner peak, a node and a big outer peak; $3s$ has two nodes. An outer $s$ electron therefore has some probability close to the nucleus (<b>penetration</b>), more than $p$ or $d$ of the same shell: the reason for $s\lt p\lt d\lt f$ energy order in a shell.`,
    r`$2p$ and $3d$ have no radial node ($n-l-1=0$).`])].join(''), 96)}
${grid(2,
  box('trap', 'Trap', r`<p>Check validity: $l\lt n$, $|m_l|\le l$, $m_s=\pm\tfrac12$. $(n=2,l=2)$ is impossible (no 2d). In hydrogen the energy depends on $n$ only: $3s=3p=3d$; in many-electron atoms it depends on $n+l$.</p>`),
  QC(r`How many electrons in an atom can have $n=3$, $l=1$?`, r`The $3p$ subshell: $3$ orbitals, so $6$ electrons.`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Filling electrons: configurations and magnetism')}
${SPLIT(G.aufbau_s, [VS({ title: 'The three rules', items: [
      r`<b>Aufbau</b>: fill the lowest energy first, in order of rising $(n+l)$; if two have the same $(n+l)$, the lower $n$ first.`,
      r`<b>Pauli</b>: no two electrons share all four quantum numbers, so an orbital holds at most two, of opposite spin.`,
      r`<b>Hund</b>: degenerate orbitals are filled singly with parallel spins before any pairing.`] },
    { title: 'Order of filling', items: [
      r`1s 2s 2p 3s 3p 4s 3d 4p 5s 4d 5p 6s 4f 5d 6p 7s 5f 6d 7p.`,
      r`4s fills before 3d but is also the <b>first to be lost</b> on ionisation.`] })].join(''), 62)}
${T('First-row d-block: configurations and unpaired electrons', ['Element', 'Sc', 'Ti', 'V', 'Cr', 'Mn', 'Fe', 'Co', 'Ni', 'Cu', 'Zn'], [
  ['3d / 4s', '1 / 2', '2 / 2', '3 / 2', '5 / 1', '5 / 2', '6 / 2', '7 / 2', '8 / 2', '10 / 1', '10 / 2'],
  ['unpaired', '1', '2', '3', '6', '5', '4', '3', '2', '1', '0']],
  r`The two exceptions in the first row: Cr ($3d^5\,4s^1$) and Cu ($3d^{10}\,4s^1$), both gaining the extra stability of a half-filled or filled $d$ subshell (more exchange energy, more symmetry).`)}
${T('Other exceptions to remember', ['Element', 'Expected', 'Actual', 'Unpaired'], [
  ['Nb (41)', r`$4d^3\,5s^2$`, r`$4d^4\,5s^1$`, '5'], ['Mo (42)', r`$4d^4\,5s^2$`, r`$4d^5\,5s^1$`, '6'], ['Ru (44)', r`$4d^6\,5s^2$`, r`$4d^7\,5s^1$`, '4'], ['Rh (45)', r`$4d^7\,5s^2$`, r`$4d^8\,5s^1$`, '3'],
  ['Pd (46)', r`$4d^8\,5s^2$`, r`$4d^{10}\,5s^0$`, '0'], ['Ag (47)', r`$4d^9\,5s^2$`, r`$4d^{10}\,5s^1$`, '1'], ['Pt (78)', r`$5d^8\,6s^2$`, r`$5d^9\,6s^1$`, '2'], ['Au (79)', r`$5d^9\,6s^2$`, r`$5d^{10}\,6s^1$`, '1']])}
${grid(2,
  T('Ions: take $ns$ first', ['Ion', 'Configuration', 'Unpaired'], [
    [r`$\ce{Fe^{2+}}$`, r`$[\text{Ar}]\,3d^6$`, '4'], [r`$\ce{Fe^{3+}}$, $\ce{Mn^{2+}}$`, r`$[\text{Ar}]\,3d^5$`, '5'], [r`$\ce{Co^{2+}}$`, r`$3d^7$`, '3'], [r`$\ce{Ni^{2+}}$`, r`$3d^8$`, '2'], [r`$\ce{Cu^{2+}}$`, r`$3d^9$`, '1'], [r`$\ce{Cu^{+}}$, $\ce{Zn^{2+}}$`, r`$3d^{10}$`, '0'], [r`$\ce{Cr^{3+}}$`, r`$3d^3$`, '3'], [r`$\ce{Ti^{3+}}$`, r`$3d^1$`, '1']]),
  T('Spin-only magnetic moment', [r`unpaired $n$`, 'μ (BM)'], [
    ['1', '1.73'], ['2', '2.83'], ['3', '3.87'], ['4', '4.90'], ['5', '5.92'], ['6', '6.93']],
    r`$\mu=\sqrt{n(n+2)}$ BM; a species with no unpaired electron is <b>diamagnetic</b>, otherwise paramagnetic.`))}
${grid(2,
  T('Unpaired electrons in ground-state atoms', ['Atom', 'Outer configuration', 'Unpaired'], [
    ['B, Al', r`$ns^2np^1$`, '1'], ['C, Si', r`$ns^2np^2$`, '2'], ['N, P', r`$ns^2np^3$`, '3'], ['O, S', r`$ns^2np^4$`, '2'], ['F, Cl', r`$ns^2np^5$`, '1'], ['Ne, Ar', r`$ns^2np^6$`, '0']],
    r`Hund: the three $p$ orbitals fill singly before pairing, so $N$ has $3$ and $O$ only $2$.`),
  T('Energy order from $n+l$', ['Subshell', '$n+l$', 'Rank'], [
    ['5s', '5', '1'], ['4d', '6', '2 (lower $n$ than 5p, 6s)'], ['5p', '6', '3'], ['6s', '6', '4'], ['4f', '7', '5']],
    r`Same $n+l$: the lower $n$ is lower in energy (4d $\lt$ 5p $\lt$ 6s).`))}
${grid(2,
  box('key', 'Key idea', r`<p>To count unpaired electrons: write the configuration (for an ion remove the highest-$n$ electrons first), draw one box per orbital, place electrons singly first (Hund), then count the single arrows.</p>`),
  box('trap', 'Trap', r`<p>Fe$^{2+}$ is $3d^6$, not $3d^4\,4s^2$. Pd has <b>no</b> $5s$ electron and no unpaired electron. The $(n+l)$ order applies to many-electron atoms only.</p>`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Worked examples')}
${grid(2,
  ex('Photon in He$^+$', r`<p>Wavelength of the photon emitted when He$^+$ falls from $n=2$ to $n=1$?</p>`, r`$\Delta E=13.6\times4\times\left(1-\dfrac14\right)=40.8$ eV; $\lambda=\dfrac{1240}{40.8}=30.4$ nm`),
  ex('Identify the orbit', r`<p>The radius of a Bohr orbit of He$^+$ is $105.8$ pm ($a_0=52.9$ pm). Which orbit is it?</p>`, r`$r=\dfrac{n^2}{2}\times52.9=105.8\Rightarrow n^2=4$, $n=2$`))}
${grid(2,
  ex('Ionisation of Be$^{3+}$', r`<p>Ionisation energy of Be$^{3+}$ from its ground state in kJ mol$^{-1}$?</p>`, r`$Z=4$: $13.6\times16=217.6$ eV; $217.6\times96.485=2.10\times10^4$ kJ mol$^{-1}$`),
  ex('Excitation of H', r`<p>Energy to excite one mole of H atoms from $n=1$ to $n=2$?</p>`, r`$10.2$ eV per atom; $10.2\times96.485\approx984$ kJ mol$^{-1}$`))}
${grid(2,
  ex('Series limit', r`<p>Balmer series limit of H ($R=1.097\times10^7$ m$^{-1}$)?</p>`, r`$\lambda=\dfrac{4}{R}=\dfrac{4}{1.097\times10^7}=364.6$ nm`),
  ex('Counting lines', r`<p>Lines in the spectrum from atoms excited to $n=5$ (all paths), and how many are in the Balmer series?</p>`, r`$\dfrac{5\times4}{2}=10$ lines; Balmer lines end on $n=2$ from $n=3,4,5$: $3$`))}
${grid(2,
  ex('de Broglie wavelength', r`<p>Wavelength of an electron accelerated through $100$ V?</p>`, r`$\dfrac{12.27}{\sqrt{100}}=1.23$ Å`),
  ex('Uncertainty', r`<p>Minimum uncertainty in the speed of an electron confined within $1\times10^{-10}$ m?</p>`, r`$\Delta v=\dfrac{6.626\times10^{-34}}{4\pi\times9.109\times10^{-31}\times10^{-10}}=5.8\times10^5$ m s$^{-1}$`))}
${grid(2,
  ex('Orbital electrons', r`<p>How many electrons of a Cr atom have $m_l=0$?</p>`, r`Cr: $1s^22s^22p^63s^23p^63d^54s^1$. The four $s$ subshells give $2+2+2+1=7$; $2p$ and $3p$ each put $2$ in the $m_l=0$ orbital: $4$; $3d$ puts $1$. Total $12$`),
  ex('Magnetic moment', r`<p>Which has the larger spin-only moment, Fe$^{2+}$ or Mn$^{2+}$?</p>`, r`$\ce{Fe^{2+}}$: $3d^6$, $4$ unpaired, $\sqrt{24}=4.90$ BM; $\ce{Mn^{2+}}$: $3d^5$, $5$ unpaired, $\sqrt{35}=5.92$ BM: Mn$^{2+}$`))}
${grid(2,
  ex('Angular momentum', r`<p>Orbital angular momentum of a $3d$ electron, in units of $\dfrac{h}{2\pi}$?</p>`, r`$l=2$: $L=\sqrt{l(l+1)}=\sqrt6\ \dfrac{h}{2\pi}\approx2.45\ \dfrac{h}{2\pi}$`),
  ex('Energy order', r`<p>Arrange $4d$, $5s$, $6s$, $4f$ in increasing energy.</p>`, r`$n+l$: $5s=5$, $4d=6$, $6s=6$, $4f=7$; tie $4d$ and $6s$ goes to the lower $n$: $5s\lt4d\lt6s\lt4f$`))}
${grid(2,
  ex('Bohr orbit wavelength', r`<p>de Broglie wavelength of the electron in the third orbit of H ($a_0=52.9$ pm)?</p>`, r`$r_3=9a_0=476$ pm; $\lambda=\dfrac{2\pi r_3}{3}=997$ pm $=9.97$ Å`),
  ex('Threshold frequency', r`<p>Threshold frequency of a metal with work function $4.13$ eV?</p>`, r`$\nu_0=\dfrac{\phi_0}{h}=\dfrac{4.13\times1.602\times10^{-19}}{6.626\times10^{-34}}=1.0\times10^{15}$ Hz`))}

${h3(8, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Which species ($Z$) and which levels ($n_1,n_2$)? Per atom or per mole? eV, J or erg? Is it a one-electron species at all?</p>`)}
<ul class="check">
  <li>$E=h\nu=hc/\lambda$; $E(\text{eV})=1240/\lambda(\text{nm})$; $KE_{max}=h\nu-\phi_0$; $eV_0=KE_{max}$; $1$ eV per atom $=96.485$ kJ mol$^{-1}$.</li>
  <li>$\lambda=h/mv$; $\Delta x\,\Delta p\ge h/4\pi$; Bohr: $2\pi r=n\lambda$, $mvr=nh/2\pi$.</li>
  <li>$r\propto n^2/Z$, $v\propto Z/n$, $E=-13.6Z^2/n^2$ eV; $KE=-E$, $PE=2E$.</li>
  <li>$1/\lambda=RZ^2(1/n_1^2-1/n_2^2)$; lines $n(n-1)/2$; first line $n_2=n_1+1$, limit $n_2=\infty$; limit for an ion $=$ H value$/Z^2$.</li>
  <li>$l=0..n-1$, $m_l=-l..+l$, orbitals $n^2$, electrons $2n^2$; radial nodes $n-l-1$, angular $l$.</li>
  <li>Aufbau $(n+l)$, Pauli, Hund; Cr, Cu (and Nb, Mo, Ru, Rh, Pd, Ag, Pt, Au) exceptions; ions lose $ns$ first; $\mu=\sqrt{n(n+2)}$ BM.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}`, { title: 'Atomic Structure', meta })
