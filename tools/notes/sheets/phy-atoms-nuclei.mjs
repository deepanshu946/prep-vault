// JEE Main Physics, Atoms and Nuclei: long concept sheet. Build with: node tools/notes/build_sheet.mjs phy/atoms-nuclei --dpi 55
// Sources: Opus brief content/learn/research/jee_main/phy/atoms-nuclei.md + Haiku notes atoms-nuclei-concepts.md; every formula and example re-derived (numbers rechecked in Python).
// Corrected: the concept notes gave the orbital frequency as Z^3/n^3; the right scaling is f proportional to Z^2/n^3 (period n^3/Z^2), as in the brief.
// Radioactivity is not in the listed topics but is still asked, so it is a short section with a syllabus note. Peak of the BE curve is given as "near iron/nickel".
// Figures come from ./figs/phy-atoms-nuclei.mjs (drawn by a Haiku agent, checked in the main session). Pages are packed automatically (autopage.mjs).
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/phy-atoms-nuclei.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'How the atom is built and how it radiates: Rutherford\'s nuclear atom, Bohr\'s model of hydrogen-like ions and the spectral series, then the nucleus itself: its size, mass defect and binding energy, fission and fusion, and a short note on radioactive decay. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XII · Atoms; Nuclei'],
  scope: 'alpha-particle scattering and Rutherford\'s model · Bohr model and energy levels · hydrogen spectrum · composition and size of the nucleus · mass defect and binding energy · binding energy per nucleon curve · fission and fusion · radioactive decay (short note).',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, "Rutherford's nuclear atom")}
${SPLIT(G.alphaScatter, [DEF('Alpha-particle scattering', r`In Rutherford's experiment a beam of $\alpha$ particles hit a thin gold foil. Most passed almost straight through, a few were deflected through large angles, and about one in several thousand bounced almost straight back. So the positive charge and nearly all the mass sit in a tiny, dense <b>nucleus</b> (size about $10^{-15}$ m) while the atom is mostly empty space (size about $10^{-10}$ m).`),
  PTS('What decides the deflection', [
    r`The <b>impact parameter</b> $b$: how far the line of the incoming $\alpha$ misses the nucleus. Small $b$ gives a large angle $\theta$; $b=0$ (head-on) gives $\theta=180^\circ$.`,
    r`Repulsion between the $\alpha$ (charge $2e$) and the nucleus (charge $Ze$).`
  ])].join(''), 96)}
${grid(2,
  F('Closest approach (head-on)', r`$r_0=\dfrac{1}{4\pi\varepsilon_0}\dfrac{2Ze^2}{K}$`, r`all the initial kinetic energy $K$ becomes Coulomb potential energy at the turning point; with $\dfrac{e^2}{4\pi\varepsilon_0}=1.44$ MeV fm, $r_0=\dfrac{2Z\times1.44}{K(\text{MeV})}$ fm`),
  F('Impact parameter', r`$b=\dfrac{1}{4\pi\varepsilon_0}\dfrac{Ze^2}{K}\cot\dfrac\theta2$`, r`for an $\alpha$ particle; $b\to0$ gives $\theta\to180^\circ$`))}
${grid(2,
  box('key', 'Key idea', r`<p>Rutherford's model has a nucleus with the electrons circling it, but it cannot explain why the atom is stable (a circling electron would radiate and spiral in) or why atoms emit only sharp lines. Bohr's postulates fix both.</p>`),
  QC(r`A $5$ MeV $\alpha$ particle is fired head-on at gold ($Z=79$). Closest approach?`, r`$r_0=\dfrac{2\times79\times1.44}{5}\approx45$ fm.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'The Bohr model')}
${DEF("Bohr's postulates", r`For a hydrogen-like atom (nucleus $Ze$, one electron) the electron moves in certain circular orbits without radiating, those with angular momentum $mvr=\dfrac{nh}{2\pi}$ ($n=1,2,3,\dots$). It radiates or absorbs a photon only when it jumps between orbits, with $hf=E_i-E_f$. It works for one-electron species only: H, He$^+$, Li$^{2+}$.`)}
${DERIVE('Radius and energy of the n-th orbit', [
  [r`$\dfrac{mv^2}{r}=\dfrac{1}{4\pi\varepsilon_0}\dfrac{Ze^2}{r^2}$`, 'the Coulomb force supplies the centripetal force'],
  [r`$mvr=\dfrac{nh}{2\pi}$`, 'the quantisation condition'],
  [r`$r_n=\dfrac{n^2}{Z}a_0,\ \ a_0=0.529$ Å`, 'eliminate $v$'],
  [r`$E_n=K+U=\dfrac{U}{2}=-K=-13.6\,\dfrac{Z^2}{n^2}$ eV`, 'kinetic energy $K=-E$, potential energy $U=2E$']], true)}
${grid(3,
  F('Radius', r`$r_n=0.529\,\dfrac{n^2}{Z}$ Å`, r`grows as $n^2$; the ground orbit of H is $0.529$ Å`),
  F('Speed', r`$v_n=2.19\times10^6\,\dfrac Zn$ m/s`, r`$=\dfrac{c}{137}\dfrac Zn$; falls as $\dfrac1n$`),
  F('Energy', r`$E_n=-13.6\,\dfrac{Z^2}{n^2}$ eV`, r`negative (bound), rises towards $0$ as $n$ grows; $K=-E$, $U=2E$`))}
${grid(3,
  F('Scalings', r`$r\propto\dfrac{n^2}Z,\ v\propto\dfrac Zn,\ E\propto\dfrac{Z^2}{n^2}$`, r`take ratios to remove all constants`),
  F('Period and frequency', r`$T\propto\dfrac{n^3}{Z^2},\ \ f\propto\dfrac{Z^2}{n^3}$`, r`from $T=\dfrac{2\pi r}{v}$`),
  F('Ionisation energy', r`$13.6\,\dfrac{Z^2}{n^2}$ eV`, r`from level $n$ to $\infty$; H ground $13.6$ eV, He$^+$ ground $54.4$ eV, first excitation of H $10.2$ eV`))}
${grid(2,
  WHY(r`<p>Quantisation is a standing wave: de Broglie's $\lambda=h/mv$ with $mvr=nh/2\pi$ gives $2\pi r=n\lambda$, a whole number of wavelengths round the orbit. See <b>Dual Nature</b>.</p>`),
  box('trap', 'Trap', r`<p>Radius goes as $n^2/Z$, speed as $Z/n$ (not $Z/n^2$), energy as $Z^2/n^2$. $n=2$ is the <b>first</b> excited state. Energy levels are negative: "energy needed" questions take the magnitude.</p>`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'The hydrogen spectrum')}
${SPLIT(G.hLevels, [C(r`<ul class="cl">
<li>A jump from a higher level $n_2$ to a lower one $n_1$ emits a photon of energy $\Delta E=13.6Z^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$ eV, with $\lambda(\text{nm})=\dfrac{1240}{\Delta E(\text{eV})}$.</li>
<li>All lines ending on the same lower level $n_1$ form a <b>series</b>: the first line (longest $\lambda$) has $n_2=n_1+1$, and the series limit (shortest $\lambda$) has $n_2=\infty$.</li>
<li>Absorption is the reverse: the atom takes exactly the energy difference.</li>
</ul>`)].join(''), 96)}
${grid(3,
  F('Spectral line', r`$\dfrac1\lambda=RZ^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$`, r`$R=1.097\times10^7$ m$^{-1}$, $n_2>n_1$`),
  F('Number of lines', r`$\dfrac{n(n-1)}{2}$`, r`from level $n$ to the ground, counting every path; one atom emits fewer in a single cascade`),
  F('Photons in a cascade', r`$\sum E_{photon}=E_{start}-E_{end}$`, r`the photon energies add up to the total drop`))}
${T('Series of hydrogen (Z = 1)', ['Series', r`$n_1$`, 'Region', 'First line (nm)', 'Series limit (nm)'], [
  ['Lyman', '1', 'ultraviolet', '121.5', '91.2'],
  ['Balmer', '2', 'visible', '656.3', '364.6'],
  ['Paschen', '3', 'infrared', '1875', '820.4'],
  ['Brackett', '4', 'infrared', '4051', '1458'],
  ['Pfund', '5', 'infrared', '7458', '2279']], r`Series limit $=\dfrac{n_1^2}{R}$. For a hydrogen-like ion of charge $Z$, every wavelength is the hydrogen value divided by $Z^2$ (He$^+$ Lyman limit $22.8$ nm).`)}
${grid(2,
  box('key', 'Key idea', r`<p>Ratio of two lines of the same series needs no $R$: $\dfrac{\lambda_{4\to2}}{\lambda_{3\to2}}=\dfrac{1/4-1/9}{1/4-1/16}=\dfrac{20}{27}$, so $656$ nm becomes about $486$ nm. He$^+$ $4\to2$ has the same wavelength as H $2\to1$: both give $\dfrac{3}{4}R$.</p>`),
  box('trap', 'Trap', r`<p>Forgetting $Z^2$ in $1/\lambda$ for He$^+$ and Li$^{2+}$ is the commonest slip. $13.6$ eV is the ionisation energy of <b>hydrogen</b>; of He$^+$ it is $54.4$ eV.</p>`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'The nucleus: size, mass defect and binding energy')}
${DEF('Composition', r`A nucleus of $Z$ protons and $N=A-Z$ neutrons has mass number $A$. <b>Isotopes</b> share $Z$, <b>isobars</b> share $A$, <b>isotones</b> share $N$. The strong nuclear force that holds it together is attractive, very short-ranged (a few fm), and the same between any two nucleons, charged or not.`)}
${grid(3,
  F('Radius', r`$R=R_0A^{1/3}$`, r`$R_0\approx1.2$ fm; the volume is proportional to $A$`),
  F('Density', r`$\rho\approx10^{17}$ kg/m$^3$`, r`the same for every nucleus (about $2.3\times10^{17}$ for $R_0=1.2$ fm), since volume and mass both go as $A$`),
  F('Atomic mass unit', r`$1\ \text{u}=931.5$ MeV$/c^2$`, r`$=1.66\times10^{-27}$ kg; $m_p=1.007276$ u, $m_n=1.008665$ u, $m_H=1.007825$ u`))}
${grid(2,
  F('Mass defect', r`$\Delta m=Zm_p+(A-Z)m_n-M_{nucleus}$`, r`with <b>atomic</b> masses use $m_H$ in place of $m_p$: the electron masses then cancel`),
  F('Binding energy', r`$BE=\Delta m\,c^2$`, r`the energy released when the nucleus forms, or needed to pull it apart; $BE/A$ per nucleon measures stability`))}
${SPLIT(G.bindingCurve, [PTS('Binding energy per nucleon', [
  r`Rises steeply for light nuclei, peaks near $A\approx56$ to $62$ (iron and nickel, about $8.8$ MeV per nucleon), then falls slowly to about $7.6$ MeV for the heaviest nuclei.`,
  r`<b>Fusion</b> of light nuclei and <b>fission</b> of heavy ones both end on nuclei with higher $BE/A$, so both release energy.`,
  r`Higher $BE/A$ means more stable, not larger total binding energy.`
])].join(''), 96)}
${grid(3,
  F('Q value', r`$Q=(\sum m_i-\sum m_f)c^2$`, r`$=\sum BE_f-\sum BE_i$; $Q>0$ releases energy; balance $A$ and $Z$ first`),
  F('Fission or fusion from per-nucleon values', r`$Q=\sum A_iB_i(\text{products})-AB(\text{parent})$`, r`multiply each $BE/A$ by its mass number; no masses needed`),
  F('Two-body split at rest', r`$K_1=Q\,\dfrac{m_2}{m_1+m_2}$`, r`momenta equal and opposite, $\dfrac{K_1}{K_2}=\dfrac{m_2}{m_1}$: the lighter piece takes more energy`))}
${grid(2,
  box('key', 'Key idea', r`<p>Typical energies: fission of $^{235}$U gives about $200$ MeV; D-T fusion, $^2_1\text{H}+{}^3_1\text{H}\to{}^4_2\text{He}+{}^1_0\text{n}$, about $17.6$ MeV, but far more <b>per nucleon</b> than fission.</p>`),
  box('trap', 'Trap', r`<p>Sum the mass defect in u to six decimals and convert once with $931.5$ MeV. With atomic masses use $m_H$, not $m_p$, or the answer is off by an electron mass per proton. Alpha decay of a parent $A$ at rest: $K_\alpha=Q\,\dfrac{A-4}{A}$.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Radioactive decay (short note)')}
${SPLIT(G.decayCurve_s, [C(r`<ul class="cl">
<li>Unstable nuclei decay at random; each nucleus has the same chance per second, $\lambda$ (the decay constant), so the number $N$ left falls exponentially.</li>
<li><b>$\alpha$ decay</b>: $A$ falls by $4$, $Z$ by $2$. <b>$\beta^-$</b>: $Z$ rises by $1$, $A$ unchanged. <b>$\beta^+$</b>: $Z$ falls by $1$. <b>$\gamma$</b>: neither changes. Balance $A$ and $Z$ to name the particle.</li>
</ul>`)].join(''), 62)}
${grid(3,
  F('Decay law', r`$N=N_0e^{-\lambda t}$`, r`after $n=\dfrac{t}{T_{1/2}}$ half-lives, $N=N_02^{-n}$`),
  F('Half-life and mean life', r`$T_{1/2}=\dfrac{\ln2}{\lambda}=0.693\,\tau,\ \ \tau=\dfrac1\lambda$`, r`mean life is longer than half-life by $\dfrac{1}{0.693}$`),
  F('Activity', r`$\mathcal{A}=\lambda N=\mathcal{A}_0e^{-\lambda t}$`, r`becquerel (decays per second); $1$ Ci $=3.7\times10^{10}$ Bq`))}
${NOTE(r`<p>Radioactivity is not in the topics listed for this chapter, but decay questions have appeared in recent papers, so the essentials are kept here.</p>`)}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Worked examples')}
${grid(2,
  ex('Li$^{2+}$ photon', r`<p>Wavelength of the photon emitted in the transition $n=3\to1$ in Li$^{2+}$ ($Z=3$)?</p>`, r`$\Delta E=13.6\times9\left(1-\dfrac19\right)=108.8$ eV; $\lambda=\dfrac{1240}{108.8}\approx11.4$ nm`),
  ex('Ratios for ions', r`<p>Compare He$^+$ in $n=2$ with H in $n=1$: ratio of orbit radii and of electron speeds.</p>`, r`$r\propto\dfrac{n^2}{Z}$: $\dfrac{4/2}{1/1}=2$; $v\propto\dfrac Zn$: $\dfrac{2/2}{1/1}=1$, so equal speeds`))}
${grid(2,
  ex('Counting lines', r`<p>Lines a hydrogen atom can emit in falling from $n=4$ to the ground state (all paths)?</p>`, r`$\dfrac{n(n-1)}{2}=\dfrac{4\times3}{2}=6$`),
  ex('Balmer line', r`<p>The $3\to2$ Balmer line is $656$ nm. Wavelength of the $4\to2$ line?</p>`, r`$656\times\dfrac{20}{27}\approx486$ nm`))}
${grid(2,
  ex('Binding energy of $^4$He', r`<p>Atomic masses: $^4$He $4.002603$ u, $^1$H $1.007825$ u, neutron $1.008665$ u. $BE$ and $BE/A$?</p>`, r`$\Delta m=2(1.007825)+2(1.008665)-4.002603=0.030377$ u; $BE=0.030377\times931.5\approx28.3$ MeV, $7.07$ MeV per nucleon`),
  ex('Fission energy', r`<p>A nucleus with $A=220$ and $5.6$ MeV per nucleon splits into fragments of $A=105$ and $115$, each at $6.4$ MeV per nucleon. Energy released?</p>`, r`$Q=220\times6.4-220\times5.6=176$ MeV`))}
${grid(2,
  ex('Fusion of deuterons', r`<p>Two deuterons ($1.1$ MeV per nucleon) fuse into $^4$He ($7$ MeV per nucleon). Energy released?</p>`, r`$Q=4\times7-2\times2\times1.1=23.6$ MeV`),
  ex('Alpha decay energy', r`<p>$^{238}$U decays at rest with $Q=4.27$ MeV. Kinetic energy of the $\alpha$?</p>`, r`$K_\alpha=Q\,\dfrac{A-4}{A}=4.27\times\dfrac{234}{238}\approx4.20$ MeV`))}
${grid(2,
  ex('Half-lives', r`<p>Half-life $10$ h: fraction left after $30$ h. And the time for $75\%$ of a sample with half-life $2$ h to decay?</p>`, r`$30$ h is $3$ half-lives: $2^{-3}=\dfrac18$; $75\%$ decayed leaves $\dfrac14=2^{-2}$: $4$ h`),
  ex('Mean life', r`<p>A source has mean life $10$ h. Its half-life?</p>`, r`$T_{1/2}=0.693\,\tau\approx6.93$ h`))}

${h3(7, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Which ion ($Z$) and which levels ($n$)? Magnitude or sign of the energy? Atomic or nuclear masses? Is a half-life or a decay constant given?</p>`)}
<ul class="check">
  <li>Rutherford: $r_0=\dfrac{2Ze^2}{4\pi\varepsilon_0K}$ ($=2Z\times1.44/K(\text{MeV})$ fm); $b\to0$ means $\theta\to180^\circ$.</li>
  <li>Bohr: $mvr=nh/2\pi$; $r\propto n^2/Z$, $v\propto Z/n$, $E=-13.6Z^2/n^2$ eV; $K=-E$, $U=2E$.</li>
  <li>$1/\lambda=RZ^2(1/n_1^2-1/n_2^2)$; $\lambda=1240/\Delta E$ nm; lines $n(n-1)/2$; first line $n_2=n_1+1$, limit $n_2=\infty$.</li>
  <li>$R=R_0A^{1/3}$, density the same for all nuclei; $\Delta m$ in u times $931.5$ MeV; use $m_H$ with atomic masses.</li>
  <li>$BE/A$ peaks near iron; $Q=\sum BE_f-\sum BE_i$; fission and fusion both release energy.</li>
  <li>$N=N_0e^{-\lambda t}$; $T_{1/2}=0.693/\lambda$; $\alpha$ lowers $A$ by $4$ and $Z$ by $2$.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}`, { title: 'Atoms & Nuclei', meta })
