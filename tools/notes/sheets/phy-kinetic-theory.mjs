// JEE Main Physics, Kinetic Theory of Gases: cover + 3 content pages. Build and check: node tools/notes/build_sheet.mjs phy/kinetic-theory
import { C, F, T, box, grid, h3 } from '../base.mjs'

export const meta = {
  lede: 'Gases as swarms of molecules: the ideal gas equation, how pressure and temperature arise from molecular motion, degrees of freedom and mean free path. Each idea is explained in plain words, then the formulas, then how it is used and asked.',
  refs: ['NCERT XI · Kinetic Theory'],
  scope: 'ideal gas equation, gas laws · kinetic theory, pressure and temperature · molecular speeds · degrees of freedom, equipartition · specific heats · mean free path.',
}

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

const figMax = `<div class="fig">
  <svg viewBox="0 0 250 150" role="img" aria-label="Distribution of molecular speeds with the most probable, average and rms speeds marked">
    <g class="ax"><path d="M30 125H235M30 125V12"/><path d="M228 121l7 4-7 4M26 20l4-7 4 7" class="ah"/></g>
    <path d="M30 125C60 118 70 40 100 36C135 32 150 100 225 120" class="ln" fill="none"/>
    <path d="M100 125V36" class="dash"/><path d="M114 125V48" class="dash"/><path d="M126 125V58" class="dash"/>
    <text x="64" y="139" class="tx">v mp</text><text x="104" y="139" class="tx">v avg</text><text x="136" y="148" class="tx">v rms</text>
    <text x="236" y="140" class="tx">v</text><text x="36" y="14" class="tx">number of molecules</text>
  </svg>
  <div class="cap">Peak $v_{mp}$, then $v_{avg}$, then $v_{rms}$: $\\sqrt2:\\sqrt{8/\\pi}:\\sqrt3\\approx1.41:1.60:1.73$.</div>
</div>`

export const content = [
  // ---------- page 2 ----------
  `{{HEADER}}
  ${h3(1, 'Ideal gas and the gas laws')}
  ${C('<p>An <b>ideal gas</b> is a gas of point-like molecules that do not attract each other and collide elastically; real gases behave this way at low pressure and high temperature. Its pressure, volume and temperature are tied together by one equation of state.</p>')}
  ${grid(3,
    F('Equation of state', '$PV=nRT=Nk_BT$', '$R=8.314\\ \\mathrm{J\\,mol^{-1}K^{-1}}$, $k_B=1.38\\times10^{-23}\\ \\mathrm{J\\,K^{-1}}$, $R=N_Ak_B$'),
    F('Density form', '$P=\\dfrac{\\rho RT}{M}=nk_BT$', '$M$ molar mass in kg/mol; $n=N/V$ is the number density'),
    F('Standard values', '$N_A=6.02\\times10^{23}\\ \\mathrm{mol^{-1}}$<br>$22.4\\ \\mathrm{L}$ per mole at STP', 'at $0^\\circ\\mathrm{C}$ and $1\\ \\mathrm{atm}$; temperature always in kelvin'))}
  ${grid(2,
    T('Gas laws', ['Law', 'Held fixed', 'Relation'], [['Boyle', '$T$, $n$', '$PV=$ constant'], ['Charles', '$P$, $n$', '$V/T=$ constant'], ['Gay-Lussac', '$V$, $n$', '$P/T=$ constant'], ['Avogadro', '$P$, $T$', '$V\\propto n$'], ['Dalton (mixture)', '$T$, $V$', '$P=P_1+P_2+\\cdots$'], ['Graham (diffusion)', '$T$, $P$', 'rate $\\propto1/\\sqrt M$']]),
    `<div class="col">${F('Mixture of gases', '$n=n_1+n_2$<br>$M_{mix}=\\dfrac{n_1M_1+n_2M_2}{n_1+n_2}$', 'each gas fills the whole volume; partial pressure $P_i=n_iRT/V$')}${box('pyq', 'How it is asked', '<p>A change of state ($P_1V_1/T_1=P_2V_2/T_2$), a leaking or heated cylinder, mixing of gases, or the number of molecules in a given volume.</p>')}</div>`)}

  ${h3(2, 'Kinetic theory: pressure and temperature')}
  ${C('<p>Gas pressure is the average force per area from molecules bouncing off the walls. Assumptions: many molecules in random motion, negligible molecular volume, no forces between collisions, elastic collisions with the walls. Temperature measures the <b>average translational kinetic energy</b> of a molecule, whatever its mass.</p>')}
  ${grid(3,
    F('Pressure', '$P=\\tfrac13\\dfrac{N}{V}m\\,v_{rms}^2=\\tfrac13\\rho\\,v_{rms}^2$', 'also $P=\\tfrac23\\times$ (translational energy per unit volume)'),
    F('Mean kinetic energy', '$\\tfrac12mv_{rms}^2=\\tfrac32k_BT$', 'per molecule; $\\tfrac32RT$ per mole, the same for every gas'),
    F('Root-mean-square speed', '$v_{rms}=\\sqrt{\\dfrac{3RT}{M}}=\\sqrt{\\dfrac{3k_BT}{m}}$', '$M$ in kg/mol; independent of $P$ at fixed $T$'))}`,

  // ---------- page 3 ----------
  `<div class="two">
    ${figMax}
    <div class="col">
      ${F('Three characteristic speeds', '$v_{mp}=\\sqrt{\\dfrac{2RT}{M}}$<br>$v_{avg}=\\sqrt{\\dfrac{8RT}{\\pi M}}$<br>$v_{rms}=\\sqrt{\\dfrac{3RT}{M}}$', 'all scale as $\\sqrt{T/M}$')}
      ${F('Link to the speed of sound', '$v_{sound}=\\sqrt{\\dfrac{\\gamma RT}{M}}$', '$\\dfrac{v_{rms}}{v_{sound}}=\\sqrt{\\dfrac3\\gamma}$')}
    </div>
  </div>
  ${box('trap', 'Trap', '<p>Convert Celsius to kelvin before using $\\sqrt T$, and use molar mass in kg/mol. At fixed temperature the rms speed does not depend on pressure or volume; a given pressure change in a question is often a distractor.</p>')}

  ${h3(3, 'Degrees of freedom and specific heats')}
  ${C('<p>A <b>degree of freedom</b> is an independent way a molecule can store energy (move along an axis, rotate about an axis, vibrate). The <b>law of equipartition</b> gives every quadratic energy term $\\tfrac12k_BT$ per molecule, so the internal energy of an ideal gas depends only on $T$.</p>')}
  ${grid(3,
    F('Equipartition', '$U=\\dfrac f2\\,nRT$<br>$\\dfrac12k_BT$ per degree of freedom', 'total energy, not only translational'),
    F('Heat capacities', '$C_V=\\dfrac f2R,\\quad C_P=\\left(\\dfrac f2+1\\right)R$<br>$\\gamma=1+\\dfrac2f$', '$C_P-C_V=R$'),
    F('From measured values', '$f=\\dfrac{2C_V}{R}$', 'given $C_P$ and $C_V$ in J mol$^{-1}$K$^{-1}$, use $R=C_P-C_V$ if asked'))}
  ${T('Gases at a glance', ['Gas', 'Degrees of freedom $f$', '$C_V$', '$C_P$', '$\\gamma$'], [['Monatomic (He, Ar)', '3 translational', '$\\tfrac32R$', '$\\tfrac52R$', '$\\tfrac53$'], ['Diatomic, rigid (H$_2$, N$_2$)', '3 trans. + 2 rot. $=5$', '$\\tfrac52R$', '$\\tfrac72R$', '$\\tfrac75$'], ['Diatomic with vibration (high $T$)', '5 + 2 $=7$', '$\\tfrac72R$', '$\\tfrac92R$', '$\\tfrac97$'], ['Non-linear polyatomic, rigid (CH$_4$)', '3 trans. + 3 rot. $=6$', '$3R$', '$4R$', '$\\tfrac43$']], 'a linear polyatomic such as CO$_2$ has 5 rigid degrees of freedom, like a diatomic gas')}
  ${grid(2,
    F('Mixture of gases', '$C_{V,mix}=\\dfrac{n_1C_{V1}+n_2C_{V2}}{n_1+n_2}$<br>$\\gamma_{mix}=\\dfrac{C_{V,mix}+R}{C_{V,mix}}$', 'add moles, add $nC_V$, then $C_P=C_V+R$'),
    F('Mean free path', '$\\lambda=\\dfrac{1}{\\sqrt2\\,\\pi d^2n}=\\dfrac{k_BT}{\\sqrt2\\,\\pi d^2P}$', '$d$ molecular diameter, $n$ number density; $\\lambda\\propto T/P$, independent of the molecular speed'))}
  ${box('pyq', 'How it is asked', '<p>Speed or temperature ratios from $v\\propto\\sqrt{T/M}$, the temperature at which $v_{rms}$ equals the escape speed, $f$ and $\\gamma$ of a gas or a mixture, and mean free path at a changed pressure or temperature.</p>')}`,

  // ---------- page 4 ----------
  `${h3(4, 'Worked examples')}
  ${grid(2,
    ex('Speed at a new temperature', '<p>The rms speed of a gas is $200\\ \\mathrm{m\\,s^{-1}}$ at $127^\\circ\\mathrm{C}$. At $227^\\circ\\mathrm{C}$ and double the pressure?</p>', '$v\\propto\\sqrt T$: $200\\sqrt{\\dfrac{500}{400}}\\approx224\\ \\mathrm{m\\,s^{-1}}$; pressure does not matter'),
    ex('Energy per molecule', '<p>Average translational kinetic energy of a molecule at $300\\ \\mathrm{K}$, and per mole?</p>', '$\\tfrac32k_BT=6.2\\times10^{-21}\\ \\mathrm{J}$; per mole $\\tfrac32RT\\approx3740\\ \\mathrm{J}$'),
    ex('Escape speed', '<p>Temperature at which $v_{rms}$ of hydrogen ($M=2\\times10^{-3}\\ \\mathrm{kg\\,mol^{-1}}$) equals $11.2\\ \\mathrm{km\\,s^{-1}}$?</p>', '$T=\\dfrac{Mv^2}{3R}=\\dfrac{2\\times10^{-3}\\times(11200)^2}{3\\times8.31}\\approx1.0\\times10^4\\ \\mathrm{K}$'),
    ex('Degrees of freedom', '<p>A gas has $C_V=20.8\\ \\mathrm{J\\,mol^{-1}K^{-1}}$. Degrees of freedom and $\\gamma$?</p>', '$f=\\dfrac{2C_V}{R}=\\dfrac{2\\times20.8}{8.31}=5$; $\\gamma=1+\\dfrac25=\\dfrac75$'),
    ex('Gas mixture', '<p>Two moles of helium and one mole of hydrogen are mixed. $\\gamma$ of the mixture?</p>', '$C_V=\\dfrac{2\\cdot\\frac32R+\\frac52R}{3}=\\dfrac{11}{6}R$; $C_P=\\dfrac{17}{6}R$; $\\gamma=\\dfrac{17}{11}\\approx1.55$'),
    ex('Mean free path', '<p>Air at $300\\ \\mathrm{K}$, $1\\ \\mathrm{atm}$, molecular diameter $3\\times10^{-10}\\ \\mathrm{m}$. Mean free path?</p>', '$n=\\dfrac{P}{k_BT}=2.4\\times10^{25}\\ \\mathrm{m^{-3}}$; $\\lambda=\\dfrac{1}{\\sqrt2\\pi d^2n}\\approx1.0\\times10^{-7}\\ \\mathrm{m}$'),
    ex('Graham\'s law', '<p>Rates of diffusion of hydrogen and oxygen under the same conditions?</p>', '$\\dfrac{r_{H_2}}{r_{O_2}}=\\sqrt{\\dfrac{32}{2}}=4$'),
    ex('Gas law', '<p>A gas at $300\\ \\mathrm{K}$ and $1\\ \\mathrm{atm}$ is heated to $450\\ \\mathrm{K}$ in a rigid container. Final pressure?</p>', '$P_2=P_1\\dfrac{T_2}{T_1}=1\\times\\dfrac{450}{300}=1.5\\ \\mathrm{atm}$'))}
  ${box('key', 'Key idea', '<p>Everything in this chapter comes from two facts: $PV=nRT$, and temperature is the average translational energy ($\\tfrac32k_BT$). Speeds follow, and equipartition then extends the energy to rotation and vibration.</p>')}

  ${h3(5, 'Last-minute checklist')}
  <ul class="check">
    <li>Temperature in kelvin, molar mass in kg/mol, whenever a square root of $T/M$ appears.</li>
    <li>$v_{rms}>v_{avg}>v_{mp}$, in the ratio $1.73:1.60:1.41$; none depends on pressure at fixed $T$.</li>
    <li>$U=\\tfrac f2nRT$ counts every degree of freedom; $\\gamma=1+2/f$.</li>
    <li>Mixture: add the moles and the $nC_V$ values, then find $\\gamma$.</li>
    <li>Mean free path grows with temperature and falls with pressure.</li>
  </ul>
  {{CTA}}`,
]
