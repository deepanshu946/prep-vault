// GATE XL0 Chemistry Ch 01: Atomic Structure & Periodicity
// Build and lint: node tools/notes/build_sheet.mjs chem/atomic-structure --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/chem-atomic-structure.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Comprehensive revision sheet for GATE XL0 Chemistry (compulsory): wave–particle duality, Bohr model & hydrogen spectrum, Schrödinger equation, quantum numbers & radial/angular nodes, multi-electron configuration exceptions, Slater’s shielding rules, and periodic trends with diagonal relationships.',
  refs: ['GATE XL0 · Atomic Structure & Periodicity', 'Atkins / Huheey / J.D. Lee Concise Inorganic'],
  scope: 'de Broglie · Heisenberg · Bohr spectrum · Schrödinger & quantum numbers · nodes · Aufbau/Pauli/Hund · Cr/Cu · Slater Z_eff · IE/EA/EN/radius · diagonal relationships.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', '13 PYQs (2016–2026)'],
  ['PYQ Split', 'Quantum 54% · Periodicity 38% · Config 8%'],
  ['Format', '6 NAT · 4 MCQ · 3 MSQ'],
  ['Section', 'GATE XL0 Chemistry (Compulsory)'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Quantum mechanics dictates orbital energies and shapes; shielding (Slater Z_eff) links electronic configuration to every periodic trend.')}

${h3(1, 'Wave–Particle Duality & Early Quantum Theory')}
${C(r`<p>Light and matter exhibit both wave and particle properties. Electromagnetic radiation carries quantized energy packets (<b>photons</b>), while moving particles exhibit an associated wavelength inversely proportional to their momentum.</p>`)}
${bento(
  span(6, F('Photon Energy & Photoelectric Effect', r`$E = h\nu = \dfrac{hc}{\lambda} = \Phi + K_{\max}$`, r`$h=6.626\times 10^{-34}\,\text{J}\cdot\text{s},\ \Phi=h\nu_0,\ K_{\max}=eV_0$`)),
  span(6, F('de Broglie Matter Wavelength', r`$\lambda = \dfrac{h}{p} = \dfrac{h}{mv} = \dfrac{h}{\sqrt{2mK}}$`, r`for $e^-$ accelerated through $V$ volts: $\lambda \approx \dfrac{12.27}{\sqrt{V}}\,\text{Å}$`)),
  span(6, F('Heisenberg Uncertainty Principle', r`$\Delta x \cdot \Delta p_x \ge \dfrac{h}{4\pi} = \dfrac{\hbar}{2}$`, r`equivalently $\Delta E \cdot \Delta t \ge \dfrac{\hbar}{2}$; rules out exact Bohr orbits`)),
  span(6, F('Quick Energy–Wavelength Conversion', r`$E\,(\text{eV}) \approx \dfrac{12400}{\lambda\,(\text{Å})} = \dfrac{1240}{\lambda\,(\text{nm})}$`, r`$1\,\text{eV} = 1.602\times 10^{-19}\,\text{J}$; $hc \approx 1240\,\text{eV}\cdot\text{nm}$`)),
)}
${grid(2,
  DEF('Threshold Frequency & Work Function', r`No photoelectrons are emitted if $\nu < \nu_0$ (i.e. $\lambda > \lambda_0$), regardless of intensity. Intensity controls the <b>number</b> of photons/sec (current); frequency controls $K_{\max}$.`),
  box('trap', 'Trap — Units in de Broglie / Photoelectric NAT', r`<p>Always convert work function $\Phi$ from $\text{eV}$ to $\text{J}$ ($\times 1.6\times 10^{-19}$) before computing $v$ or $\lambda = h/\sqrt{2mK}$ in SI units, then convert $\text{m}\to\text{Å}$ ($\times 10^{10}$).</p>`),
)}

${h3(2, 'Bohr Model & Hydrogen Emission Spectrum')}
${C(r`<p>Bohr postulated stationary circular orbits with quantized angular momentum $L = mvr = n\hbar$. Radiation is emitted or absorbed only during transitions between allowed levels $n_i$ and $n_f$. The model is <b>exact only for one-electron species</b> ($\text{H}, \text{He}^+, \text{Li}^{2+}$).</p>`)}
${bento(
  span(4, F('Orbit Radius ($n$-th shell)', r`$r_n = 0.529\,\dfrac{n^2}{Z}\,\text{Å}$`, r`$a_0 = 0.529\,\text{Å}$ (Bohr radius)`)),
  span(4, F('Electron Velocity', r`$v_n = 2.188\times 10^6\,\dfrac{Z}{n}\,\text{m/s}$`, r`$v_1/c \approx \alpha \approx 1/137$`)),
  span(4, F('Total Energy ($E = K + U$)', r`$E_n = -13.60\,\dfrac{Z^2}{n^2}\,\text{eV}$`, r`$K_n = -E_n,\quad U_n = 2E_n$`)),
  span(12, F('Rydberg Formula for Spectral Wavenumber', r`$\bar{\nu} = \dfrac{1}{\lambda} = R_H Z^2 \left(\dfrac{1}{n_1^2} - \dfrac{1}{n_2^2}\right)\quad (n_2 > n_1)$`, r`$R_H = 1.097\times 10^7\,\text{m}^{-1} = 1.097\times 10^5\,\text{cm}^{-1}$; max spectral lines from level $n$ to ground $= \dfrac{n(n-1)}{2}$`)),
)}
${MAP('Hydrogen Energy Levels & Spectral Series', G.bohrSpectrum, 'Ground state n = 1 has E₁ = −13.60 eV. Transitions ending at n = 1, 2, 3, 4 form the Lyman (UV), Balmer (Visible), Paschen (IR), and Brackett (IR) series.')}
${T('Hydrogen Spectral Series Summary',
  ['Series', 'Lower Level $n_1$', 'Upper Levels $n_2$', 'Region', 'First Line ($n_2=n_1+1$)'],
  [
    ['<b>Lyman</b>', '$1$', '$2, 3, 4, \\dots, \\infty$', 'Ultraviolet (UV)', '$121.6\\,\\text{nm}$ ($L_\\alpha$)'],
    ['<b>Balmer</b>', '$2$', '$3, 4, 5, \\dots, \\infty$', 'Visible', '$656.3\\,\\text{nm}$ ($H_\\alpha$)'],
    ['<b>Paschen</b>', '$3$', '$4, 5, 6, \\dots, \\infty$', 'Infrared (IR)', '$1875\\,\\text{nm}$'],
    ['<b>Brackett</b>', '$4$', '$5, 6, 7, \\dots, \\infty$', 'Infrared (IR)', '$4051\\,\\text{nm}$'],
    ['<b>Pfund</b>', '$5$', '$6, 7, 8, \\dots, \\infty$', 'Infrared (IR)', '$7460\\,\\text{nm}$'],
  ],
)}
${box('trap', 'Trap — Excited State Numbering (GATE XL 2021)', r`<p><b>Ground state</b> is $n=1$. The <b>1st excited state</b> is $n=2$, the <b>2nd excited state</b> is $n=3$, and the <b>3rd excited state</b> is $n=4$ (NOT $n=3$!). Thus $E_{3\text{rd excited}} = -13.60/4^2 = -0.85\,\text{eV}$.</p>`)}

${h3(3, 'Schrödinger Equation, Quantum Numbers & Nodes')}
${C(r`<p>The time-independent Schrödinger equation $\hat{H}\psi = E\psi$ describes the electron as a 3D standing matter wave $\psi(r,\theta,\phi) = R_{nl}(r)\,Y_{lm}(\theta,\phi)$. By Born’s interpretation, $|\psi|^2\,dV$ is the probability of finding the electron in volume $dV$, and $4\pi r^2 R_{nl}^2(r)\,dr$ is the <b>radial probability density</b> in a thin spherical shell of radius $r$.</p>`)}
${MATRIX('The Four Quantum Numbers',
  ['Symbol', 'Name', 'Allowed Values', 'Physical Meaning / Rule'],
  [
    ['$n$', 'Principal', '$1, 2, 3, \\dots$', 'Shell size & energy (for H); max $e^-$ in shell $= 2n^2$'],
    ['$l$', 'Azimuthal', '$0, 1, \\dots, n-1$', 'Subshell shape ($s=0,p=1,d=2,f=3$); $L = \\sqrt{l(l+1)}\\,\\hbar$'],
    ['$m_l$', 'Magnetic', '$-l, \\dots, 0, \\dots, +l$', 'Orbital orientation; $(2l+1)$ orbitals per subshell; $L_z = m_l\\hbar$'],
    ['$m_s$', 'Spin', '$+\\tfrac{1}{2}, -\\tfrac{1}{2}$', 'Intrinsic spin; $S = \\sqrt{s(s+1)}\\,\\hbar = \\tfrac{\\sqrt{3}}{2}\\hbar$'],
  ],
)}
${bento(
  span(4, F('Radial (Spherical) Nodes', r`$\text{Radial nodes} = n - l - 1$`, r`roots of $R_{nl}(r) = 0$ at finite $r > 0$`)),
  span(4, F('Angular Nodes (Nodal Planes)', r`$\text{Angular nodes} = l$`, r`for $d_{z^2}$: 2 nodal cones (no planes)`)),
  span(4, F('Total Nodes', r`$\text{Total nodes} = n - 1$`, r`sum of radial + angular nodes`)),
)}
${MAP('Radial Probability Distribution 4πr²R²(r)', G.radialNodesPlot, 'Each radial node is a radius r > 0 where the probability density drops exactly to zero. Notice how 2s penetrates closer to the nucleus than 2p, causing lower shielding of 2s.')}
${MAP('Orbital Shapes & Nodal Planes', G.orbitalShapes, 's orbitals are spherically symmetric (0 nodal planes); p orbitals are dumbbells (1 nodal plane each); d_xy/d_xz/d_yz/d_x²-y² are cloverleafs (2 nodal planes), while d_z² has 2 nodal cones.')}
${T('Node Count Quick-Reference Table',
  ['Orbital', '$n$', '$l$', 'Radial ($n-l-1$)', 'Angular ($l$)', 'Total ($n-1$)'],
  [
    ['$1s$', '$1$', '$0$', '$0$', '$0$', '$0$'],
    ['$2s$', '$2$', '$0$', '$1$', '$0$', '$1$'],
    ['$2p$', '$2$', '$1$', '$0$', '$1$', '$1$'],
    ['$3s$', '$3$', '$0$', '$2$', '$0$', '$2$'],
    ['$3p$', '$3$', '$1$', '$1$', '$1$', '$2$'],
    ['$3d$', '$3$', '$2$', '$0$', '$2$', '$2$'],
    ['$4f$', '$4$', '$3$', '$0$', '$3$', '$3$'],
    ['$5f$ (U(III) valence)', '$5$', '$3$', '$1$', '$3$', '$4$'],
  ],
)}

${h3(4, 'Multi-Electron Atoms, Filling Rules & Exceptions')}
${C(r`<p>In multi-electron atoms, electron–electron repulsion lifts the $l$-degeneracy of hydrogen: for a given $n$, energy increases as $s < p < d < f$ because $s$ orbitals penetrate closest to the nucleus and experience the highest effective nuclear charge.</p>`)}
${grid(3,
  DEF('Aufbau / (n + l) Rule', r`Fill orbitals in increasing order of $(n+l)$. If two subshells share the same $(n+l)$, fill the one with <b>lower $n$</b> first: $1s < 2s < 2p < 3s < 3p < 4s < 3d < 4p < 5s < 4d < 5p < 6s < 4f < 5d$.`),
  DEF('Pauli Exclusion Principle', r`No two electrons in an atom can have the same set of all four quantum numbers $(n, l, m_l, m_s)$. Therefore, each orbital holds at most <b>2 electrons</b> with opposite spins.`),
  DEF('Hund’s Rule of Max Multiplicity', r`Within degenerate orbitals (e.g. $2p, 3d$), electrons occupy separate orbitals with <b>parallel spins</b> first to maximize total spin multiplicity $(2S+1)$ and exchange energy.`),
)}
${bento(
  span(6, F('Chromium & Copper Exceptions (Half/Full $d$)', r`$\text{Cr}\,(24): [\text{Ar}]\,3d^5\,4s^1 \quad(\text{not } 3d^4\,4s^2)$<br>$\text{Cu}\,(29): [\text{Ar}]\,3d^{10}\,4s^1 \quad(\text{not } 3d^9\,4s^2)$`, r`stabilized by symmetric charge distribution + high exchange energy`)),
  span(6, F('Spin-Only Magnetic Moment', r`$\mu = \sqrt{n(n+2)}\,\text{BM}$`, r`$n =$ number of unpaired electrons; $\text{BM} = \text{Bohr magneton}$`)),
)}
${T('Common Transition-Metal Ions & Magnetic Moments',
  ['Species', 'Configuration', 'Unpaired $e^-$ ($n$)', r`$\mu = \sqrt{n(n+2)}$ (BM)`, 'Magnetic Behaviour'],
  [
    ['$\\text{Sc}^{3+},\\,\\text{Ti}^{4+}$', '$[\\text{Ar}]\\,3d^0$', '$0$', '$0.00$', 'Diamagnetic'],
    ['$\\text{Ti}^{3+},\\,\\text{Cu}^{2+}$', '$[\\text{Ar}]\\,3d^1\\,/\\,3d^9$', '$1$', '$1.73$', 'Paramagnetic'],
    ['$\\text{Fe}^{2+}$', '$[\\text{Ar}]\\,3d^6$', '$4$', '$4.90$', 'Paramagnetic'],
    ['$\\text{Mn}^{2+},\\,\\text{Fe}^{3+}$', '$[\\text{Ar}]\\,3d^5$', '$5$', '$5.92$', 'Paramagnetic'],
    ['$\\text{Cr}$ (atom)', '$[\\text{Ar}]\\,3d^5\\,4s^1$', '$6$', '$6.93$', 'Paramagnetic'],
    ['$\\text{Zn}^{2+},\\,\\text{Cu}^+$', '$[\\text{Ar}]\\,3d^{10}$', '$0$', '$0.00$', 'Diamagnetic'],
  ],
)}
${box('trap', 'Trap — Removing Electrons from Transition Metals', r`<p>Although $4s$ fills before $3d$, electrons are always <b>removed from the $4s$ orbital first</b> when forming cations! For example, $\text{Fe}\,(26) = [\text{Ar}]\,3d^6\,4s^2$, so $\text{Fe}^{2+} = [\text{Ar}]\,3d^6$ (NOT $3d^4\,4s^2$).</p>`)}

${h3(5, 'Slater’s Rules & Effective Nuclear Charge (Zₑff)')}
${C(r`<p>Inner electrons screen the valence electron from the full nuclear charge $Z$. Slater’s empirical rules quantify the shielding constant $\sigma$ so that $Z_{\text{eff}} = Z - \sigma$, explaining atomic size, ionisation energy, and penetration trends across the periodic table.</p>`)}
${STEPS('Computing $Z_{\\text{eff}}$ Using Slater’s Rules (for an $ns$ or $np$ electron)', [
  r`Write the electron configuration in Slater groups: $(1s)(2s,2p)(3s,3p)(3d)(4s,4p)(4d)(4f)(5s,5p)\dots$`,
  r`Electrons in groups to the <b>right</b> of the target electron contribute $\mathbf{0.00}$ to $\sigma$.`,
  r`Other electrons in the <b>same</b> $(ns,np)$ group contribute $\mathbf{0.35}$ each (except in $(1s)$, which contributes $\mathbf{0.30}$).`,
  r`Electrons in the $(n-1)$ shell contribute $\mathbf{0.85}$ each.`,
  r`Electrons in the $(n-2)$ or deeper shells contribute $\mathbf{1.00}$ each. (For a $nd$ or $nf$ target electron: same group $=0.35$, <b>all</b> groups to the left $=1.00$.)`,
])}
${SPLIT(G.slaterZeffPlot, [
  F('Effective Nuclear Charge', r`$Z_{\text{eff}} = Z - \sigma$`, r`increases by $+0.65$ per element across Period 2 (Li $\to$ F)`),
  F('Sample Calculation: O ($Z=8$)', r`$(1s)^2(2s,2p)^6$: $\sigma = 5(0.35) + 2(0.85) = 3.45$`, r`$Z_{\text{eff}} = 8 - 3.45 = \mathbf{4.55}$`),
  F('Sample Calculation: 3d of Fe ($Z=26$)', r`$(1s)^2(2s2p)^8(3s3p)^8(3d)^6(4s)^2$: $\sigma = 5(0.35) + 18(1.00) = 19.75$`, r`$Z_{\text{eff}} = 26 - 19.75 = \mathbf{6.25}$`),
].join(''), 58)}

${h3(6, 'Periodic Trends, Anomalies & Diagonal Relationships')}
${C(r`<p>Periodic properties follow $Z_{\text{eff}}$ across a period (left $\to$ right) and shell number $n$ down a group (top $\to$ bottom). GATE XL heavily tests the <b>anomalies</b> caused by half-filled/full subshells, small atomic size inter-electronic repulsion, and $d$-/$f$-contraction.</p>`)}
${MAP('First Ionisation Energy (IE₁) Across Periods 2 & 3', G.periodicTrends, 'IE₁ generally increases across a period, but drops at Be → B (2s² → 2p¹) and N → O (half-filled 2p³ → paired 2p⁴). Identical dips occur at Mg → Al and P → S in Period 3.')}
${T('Master Periodic Trends Table',
  ['Property', 'Across a Period ($\\to$)', 'Down a Group ($\\downarrow$)', 'Key GATE XL Exceptions / Notes'],
  [
    ['<b>Atomic Radius</b>', 'Decreases ($Z_{\\text{eff}}\\uparrow$)', 'Increases ($n\\uparrow$)', 'Noble gases largest (van der Waals). $\\text{Ga} \\approx \\text{Al}$ ($d$-block contraction).'],
    ['<b>Ionic Radius</b>', 'Decreases (isoelectronic)', 'Increases ($n\\uparrow$)', 'Isoelectronic series: $\\text{N}^{3-} > \\text{O}^{2-} > \\text{F}^- > \\text{Na}^+ > \\text{Mg}^{2+} > \\text{Al}^{3+}$.'],
    ['<b>Ionisation Energy (IE₁)</b>', 'Increases', 'Decreases', '<b>Be &gt; B, N &gt; O, Mg &gt; Al, P &gt; S</b>; $\\text{IE}_2$: $\\text{Li} > \\text{O} > \\text{F} > \\text{N}$.'],
    ['<b>Electron Affinity (EA)</b>', 'More negative', 'Less negative', '<b>Cl &gt; F</b> (and S &gt; O) due to compact $2p$ repulsion in F/O; noble gases $\\approx 0$.'],
    ['<b>Electronegativity (EN)</b>', 'Increases', 'Decreases', 'Pauling: $\\text{F}(4.0) > \\text{O}(3.5) > \\text{N}(3.0) \\approx \\text{Cl}(3.0) > \\text{Br}(2.8)$.'],
  ],
)}
${grid(2,
  DEF('Diagonal Relationships (Period 2 vs Period 3)', r`Moving right increases $Z_{\text{eff}}$ (smaller radius, higher charge density) while moving down increases $n$ (larger radius). The opposing effects nearly cancel diagonally, giving similar polarizing power ($\phi = q/r$):<br>• <b>Li $\sim$ Mg</b> (form nitrides, carbonates decompose on heating)<br>• <b>Be $\sim$ Al</b> (amphoteric oxides/hydroxides, covalent halides)<br>• <b>B $\sim$ Si</b> (metalloids, acidic oxides, form volatile hydrides)`),
  DEF('Lanthanoid Contraction & Inert-Pair Effect', r`Poor shielding by $4f$ electrons causes radii of $5d$ metals to match $4d$ metals ($\text{Zr} \approx \text{Hf}$). The <b>inert-pair effect</b> stabilizes the $(n-2)$ oxidation state down Groups 13–15 (e.g. $\text{Tl}^+ > \text{Tl}^{3+}$, $\text{Pb}^{2+} > \text{Pb}^{4+}$, $\text{Bi}^{3+} > \text{Bi}^{5+}$).`),
)}
${box('key', 'Key Idea — Halogen Boiling Point Trend (GATE XL 2019)', r`<p>Down Group 17 ($\text{F}_2 < \text{Cl}_2 < \text{Br}_2 < \text{I}_2$), boiling point rises steadily because larger, more polarizable electron clouds produce stronger <b>London dispersion (induced dipole–induced dipole) forces</b>.</p>`)}

${h3(7, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Balmer Transition Wavenumber (GATE XL 2025)', r`<p>The energy of the transition $n_h = 4 \to n_l = 2$ for hydrogen is $E \times 10^3\,\text{cm}^{-1}$. Given $R_H = 1.097\times 10^7\,\text{m}^{-1}$, find $E$.</p><p><b>Thought process:</b> Convert $R_H = 1.097\times 10^5\,\text{cm}^{-1}$. Apply Rydberg:<br>$\bar{\nu} = 1.097\times 10^5 \left(\tfrac{1}{2^2} - \tfrac{1}{4^2}\right) = 1.097\times 10^5 \times \tfrac{3}{16} = 20{,}568.75\,\text{cm}^{-1} = 20.57\times 10^3\,\text{cm}^{-1}$.</p>`, r`Answer: $E = \mathbf{20.57}$`),
  ex('Example 2 · Photoelectron de Broglie λ (GATE XL 2022)', r`<p>A $16\,\text{mW}$ light source emits $4\times 10^{16}$ photons/s onto a metal ($\Phi = 2.0\,\text{eV}$). Find the de Broglie wavelength $\lambda$ (in Å) of the emitted photoelectrons.</p><p><b>Thought process:</b> Energy per photon $= \frac{16\times 10^{-3}}{4\times 10^{16}} = 4.0\times 10^{-19}\,\text{J} = 2.50\,\text{eV}$. Thus $K_{\max} = 2.50 - 2.00 = 0.50\,\text{eV} = 8.0\times 10^{-20}\,\text{J}$.<br>$\lambda = \frac{h}{\sqrt{2mK}} = \frac{6.626\times 10^{-34}}{\sqrt{2(9.1\times 10^{-31})(8.0\times 10^{-20})}} = 1.737\times 10^{-9}\,\text{m} = 17.4\,\text{Å}$.</p>`, r`Answer: $\lambda = \mathbf{17.4\,\text{Å}}$`),
)}
${grid(2,
  ex('Example 3 · Bohr Excited State Energy (GATE XL 2021)', r`<p>The ground state energy of H is $-13.60\,\text{eV}$. Find the energy of the electron in the third excited state.</p><p><b>Thought process:</b> Third excited state corresponds to $n = 4$ (since $n=1$ is ground, $n=2$ first, $n=3$ second, $n=4$ third).<br>$E_4 = \frac{-13.60}{4^2} = \frac{-13.60}{16} = -0.85\,\text{eV}$.</p>`, r`Answer: $\mathbf{-0.85\,\text{eV}}$`),
  ex('Example 4 · Radial Nodes of U(III) (GATE XL 2023)', r`<p>Find the number of radial node(s) for the valence orbital of U(III) ion ($Z = 92$).</p><p><b>Thought process:</b> Neutral U is $[\text{Rn}]\,5f^3\,6d^1\,7s^2$. Removing 3 electrons gives $\text{U}^{3+} = [\text{Rn}]\,5f^3$. Its valence orbital is $5f$ ($n=5,\ l=3$).<br>Radial nodes $= n - l - 1 = 5 - 3 - 1 = 1$.</p>`, r`Answer: $\mathbf{1}$`),
)}
${grid(2,
  ex('Example 5 · Slater Z_eff for Nitrogen (Z = 7)', r`<p>Calculate the effective nuclear charge $Z_{\text{eff}}$ felt by a $2p$ electron in a neutral nitrogen atom.</p><p><b>Thought process:</b> Group configuration as $(1s)^2(2s,2p)^5$. There are $4$ other electrons in the same $(2s,2p)$ group ($0.35$ each) and $2$ electrons in the $(n-1)=1s$ shell ($0.85$ each).<br>$\sigma = 4(0.35) + 2(0.85) = 1.40 + 1.70 = 3.10$. Thus $Z_{\text{eff}} = 7 - 3.10 = 3.90$.</p>`, r`Answer: $Z_{\text{eff}} = \mathbf{3.90}$`),
  ex('Example 6 · Spin-Only Magnetic Moment of Fe²⁺', r`<p>Calculate the spin-only magnetic moment $\mu$ (in BM) of $\text{Fe}^{2+}$ ($Z = 26$).</p><p><b>Thought process:</b> $\text{Fe} = [\text{Ar}]\,3d^6\,4s^2$. Remove $4s^2$ first $\implies \text{Fe}^{2+} = [\text{Ar}]\,3d^6$. Filling 5 $d$-orbitals by Hund’s rule gives 4 unpaired electrons ($n=4$).<br>$\mu = \sqrt{4(4+2)} = \sqrt{24} = 4.899\,\text{BM}$.</p>`, r`Answer: $\mu = \mathbf{4.90\,\text{BM}}$`),
)}

${h3(8, 'Last-Minute Exam Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`<b>de Broglie & Photoelectric:</b> $K_{\max} = h\nu - \Phi$; $\lambda = h/\sqrt{2mK}$; convert eV $\leftrightarrow$ J ($\times 1.6\times 10^{-19}$) and m $\leftrightarrow$ Å ($\times 10^{10}$).`,
  r`<b>Bohr & Rydberg:</b> $E_n = -13.60\,Z^2/n^2\,\text{eV}$; third excited state is $n=4$; $\bar{\nu} = R_H Z^2(1/n_1^2 - 1/n_2^2)$.`,
  r`<b>Quantum Numbers & Nodes:</b> max $e^-$ in shell $=2n^2$; radial nodes $=n-l-1$; angular nodes $=l$; total $=n-1$.`,
  r`<b>Config & Magnetism:</b> Cr ($3d^5 4s^1$), Cu ($3d^{10} 4s^1$); strip $4s$ before $3d$ for cations; $\mu = \sqrt{n(n+2)}\,\text{BM}$.`,
  r`<b>Slater & Trends:</b> $Z_{\text{eff}} = Z - \sigma$ ($+0.65$/step across P2); IE₁ dips Be&gt;B, N&gt;O, Mg&gt;Al, P&gt;S; EA Cl&gt;F; Li$\sim$Mg, Be$\sim$Al, B$\sim$Si.`,
])}
{{CTA}}`
