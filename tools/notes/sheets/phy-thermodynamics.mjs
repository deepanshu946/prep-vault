// JEE Main Physics, Thermodynamics: cover + content pages. Build and check: node tools/notes/build_sheet.mjs phy/thermodynamics
import { C, F, T, box, grid, h3 } from '../base.mjs'

export const meta = {
  lede: 'Heat, work and internal energy: the first law, the standard gas processes, and the second law with engines and refrigerators. Each idea is explained in plain words, then the formulas, then how it is used and asked.',
  refs: ['NCERT XI · Thermodynamics'],
  scope: 'thermal equilibrium, temperature · heat, work, internal energy · first law · isothermal, adiabatic and other processes · second law · Carnot engine, refrigerator.',
}

const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

const figPV = `<div class="fig">
  <svg viewBox="0 8 250 134" role="img" aria-label="P-V diagram: an adiabat is steeper than an isotherm through the same point">
    <g class="ax"><path d="M30 125H235M30 125V12"/><path d="M228 121l7 4-7 4M26 20l4-7 4 7" class="ah"/></g>
    <path d="M60 40C85 78 140 100 225 110" class="ln" fill="none"/><path d="M60 40C75 90 105 118 160 124" class="dash" stroke="currentColor" fill="none" style="stroke-width:2"/>
    <circle cx="60" cy="40" r="3.5" fill="currentColor"/>
    <text x="150" y="88" class="tx">isothermal</text><text x="112" y="108" class="tx">adiabatic</text>
    <text x="236" y="140" class="tx">V</text><text x="36" y="14" class="tx">P</text>
  </svg>
  <div class="cap">From one state, an adiabatic expansion falls faster than an isothermal one.</div>
</div>`

export const content = [
  // ---------- page 2 ----------
  `{{HEADER}}
  ${h3(1, 'Temperature, heat and work')}
  ${C('<p>Bodies in contact reach <b>thermal equilibrium</b>; two bodies each in equilibrium with a third are in equilibrium with each other (the <b>zeroth law</b>), which makes temperature meaningful. <b>Internal energy</b> depends only on the state; <b>heat</b> and <b>work</b> depend on the path.</p>')}
  ${grid(3,
    F('Temperature scales', '$\\dfrac{C}{5}=\\dfrac{F-32}{9}=\\dfrac{K-273}{5}$', 'use kelvin in every gas-law and Carnot formula'),
    F('Work by a gas', '$W=\\displaystyle\\int P\\,dV$', 'the area under the $P$–$V$ curve; positive on expansion'),
    F('Internal energy, ideal gas', '$\\Delta U=nC_V\\Delta T$', 'for every process, since $U$ depends on $T$ only'))}

  ${h3(2, 'First law and gas processes')}
  ${C('<p>Heat given to a gas raises its internal energy and does work. Here $W$ is the work done <b>by</b> the gas: positive on expansion.</p>')}
  ${grid(3,
    F('First law', '$\\Delta Q=\\Delta U+W$', 'some books write $\\Delta U=Q+W_{on}$: fix the sign convention first'),
    F('Molar heat capacities', '$C_P-C_V=R,\\quad\\gamma=\\dfrac{C_P}{C_V}$', '$C_V=\\dfrac f2R$, $\\gamma=1+\\dfrac2f$'),
    T('Ideal gases', ['Gas', '$C_V$', '$C_P$', '$\\gamma$'], [['Monatomic', '$\\tfrac32R$', '$\\tfrac52R$', '$\\tfrac53$'], ['Diatomic', '$\\tfrac52R$', '$\\tfrac72R$', '$\\tfrac75$'], ['Polyatomic', '$3R$', '$4R$', '$\\tfrac43$']]))}
  ${T('The four basic processes (ideal gas, $n$ moles)', ['Process', 'Condition', 'Work $W$', 'Heat $Q$', '$\\Delta U$'], [['Isochoric', '$V$ constant', '$0$', '$nC_V\\Delta T$', '$nC_V\\Delta T$'], ['Isobaric', '$P$ constant', '$P\\Delta V=nR\\Delta T$', '$nC_P\\Delta T$', '$nC_V\\Delta T$'], ['Isothermal', '$T$ constant, $PV$ constant', '$nRT\\ln\\dfrac{V_2}{V_1}$', '$=W$', '$0$'], ['Adiabatic', '$Q=0$, $PV^\\gamma$ constant', '$\\dfrac{P_1V_1-P_2V_2}{\\gamma-1}=\\dfrac{nR(T_1-T_2)}{\\gamma-1}$', '$0$', '$-W$']])}
  <div class="two">
    ${figPV}
    <div class="col">
      ${F('Adiabatic relations', '$PV^\\gamma=\\text{const}$<br>$TV^{\\gamma-1}=\\text{const}$<br>$T^\\gamma P^{1-\\gamma}=\\text{const}$', 'valid for a reversible adiabatic of an ideal gas')}
    </div>
  </div>
  ${box('key', 'How it is used', '<p>Name the process first. Work is the area, $\\Delta U=nC_V\\Delta T$, and the first law gives $Q$.</p>')}`,

  // ---------- page 3 ----------
  `${grid(3,
    F('Isobaric process', '$\\dfrac WQ=\\dfrac{R}{C_P}=1-\\dfrac1\\gamma$<br>$\\dfrac{\\Delta U}{Q}=\\dfrac1\\gamma$', 'monatomic: $W/Q=\\tfrac25$; diatomic: $\\tfrac27$'),
    F('Polytropic process, $PV^x$ constant', '$C=C_V+\\dfrac{R}{1-x}$<br>$W=\\dfrac{nR\\,\\Delta T}{1-x}$', '$x=0$ isobaric, $1$ isothermal, $\\gamma$ adiabatic, $\\infty$ isochoric'),
    F('Bulk modulus of a gas', 'isothermal $B=P$<br>adiabatic $B=\\gamma P$', 'gives the speed of sound $\\sqrt{\\gamma P/\\rho}$'))}
  ${grid(3,
    F('Cyclic process', '$\\Delta U=0$, $\\ W_{net}=Q_{net}$', 'work equals the enclosed area; positive if the cycle runs clockwise'),
    F('Free expansion', '$W=0,\\ Q=0,\\ \\Delta U=0$', 'an ideal gas keeps its temperature'),
    F('Straight-line $P$–$V$ path', '$W=\\tfrac12(P_1+P_2)\\,\\Delta V$', 'the area of a trapezoid'))}
  ${grid(3,
    F('Slopes on the $P$–$V$ graph', 'isothermal $-\\dfrac PV$<br>adiabatic $-\\gamma\\dfrac PV$', 'the adiabat is steeper by the factor $\\gamma$'),
    F('Mixture of gases', '$\\gamma_{mix}=1+\\dfrac{n_1+n_2}{\\dfrac{n_1}{\\gamma_1-1}+\\dfrac{n_2}{\\gamma_2-1}}$', 'adding $n$ and $C_V$ for each gas gives the mixture\'s $C_V$'),
    F('Work in an adiabatic change', '$W=-\\Delta U=nC_V(T_1-T_2)$', 'a compression ($W<0$) warms the gas, an expansion cools it'))}
  ${box('pyq', 'How it is used and asked', '<p>A process is given as a $P$–$V$ relation or a graph: find $W$ as the area, $\\Delta U$ from $nC_V\\Delta T$, then $Q$ from the first law. Asked as $W/Q$ for an isobaric process, the heat to warm a gas at constant volume, the temperature after an adiabatic compression, or the net work in a cycle.</p>')}

  ${h3(3, 'Second law, engines and refrigerators')}
  ${C('<p>Heat flows from hot to cold on its own, never the other way. The <b>second law</b> says no engine can turn all the heat it takes into work (Kelvin–Planck), and no cyclic device can move heat from cold to hot without work (Clausius). A <b>reversible</b> process can be undone exactly; real processes are irreversible.</p>')}
  ${grid(3,
    F('Engine efficiency', '$\\eta=\\dfrac{W}{Q_H}=1-\\dfrac{Q_C}{Q_H}$', 'heat $Q_H$ taken from the hot source, $Q_C$ rejected to the cold sink'),
    F('Carnot engine', '$\\eta=1-\\dfrac{T_C}{T_H}$', 'the maximum for given temperatures (in kelvin); needs $T_C=0$ for $100\\%$'),
    F('Refrigerator', '$\\beta=\\dfrac{Q_C}{W}=\\dfrac{T_C}{T_H-T_C}$', 'coefficient of performance; $\\beta=\\dfrac{1-\\eta}{\\eta}$ for the reversed Carnot engine'))}
  ${grid(2,
    F('Carnot cycle', 'isothermal expansion at $T_H$<br>adiabatic expansion to $T_C$<br>isothermal compression at $T_C$<br>adiabatic compression to $T_H$', '$\\dfrac{Q_C}{Q_H}=\\dfrac{T_C}{T_H}$'),
    box('trap', 'Trap', '<p>Temperatures must be in <b>kelvin</b> in the Carnot formulas. An adiabatic process is not isothermal: $Q=0$ but the temperature changes. Check units: $1\\ \\mathrm{cal}=4.18$ or $4.2\\ \\mathrm{J}$ as the paper gives.</p>'))}`,

  // ---------- page 4 ----------
  `${h3(4, 'Worked examples')}
  ${grid(2,
    ex('Isobaric heating', '<p>$2$ mol of a monatomic gas is heated by $50\\ \\mathrm{K}$ at constant pressure ($R=8.31$). $W$, $Q$, $\\Delta U$?</p>', '$W=nR\\Delta T=831\\ \\mathrm{J}$; $Q=n\\tfrac52R\\Delta T=2077\\ \\mathrm{J}$; $\\Delta U=1246\\ \\mathrm{J}$'),
    ex('Isothermal expansion', '<p>$1$ mol at $300\\ \\mathrm{K}$ expands isothermally to twice its volume. Work done?</p>', '$W=RT\\ln2=8.31\\times300\\times0.693\\approx1728\\ \\mathrm{J}$'),
    ex('Adiabatic compression', '<p>A diatomic gas ($\\gamma=1.4$) at $300\\ \\mathrm{K}$ is compressed adiabatically to half its volume. New temperature?</p>', '$T_2=300\\times2^{0.4}\\approx396\\ \\mathrm{K}$'),
    ex('Cycle work', '<p>A rectangular cycle: $P$ from $1$ to $2\\times10^5\\ \\mathrm{Pa}$, $V$ from $1$ to $3$ litre, run clockwise. Net work?</p>', '$W=\\Delta P\\,\\Delta V=10^5\\times2\\times10^{-3}=200\\ \\mathrm{J}$'),
    ex('Carnot engine', '<p>Source $600\\ \\mathrm{K}$, sink $300\\ \\mathrm{K}$, heat taken $2000\\ \\mathrm{J}$. Efficiency, work and heat rejected?</p>', '$\\eta=1-\\tfrac{300}{600}=50\\%$; $W=1000\\ \\mathrm{J}$; $Q_C=1000\\ \\mathrm{J}$'),
    ex('Refrigerator', '<p>A Carnot refrigerator works between $270\\ \\mathrm{K}$ and $300\\ \\mathrm{K}$. Coefficient of performance, and work to remove $900\\ \\mathrm{J}$?</p>', '$\\beta=\\dfrac{270}{30}=9$; $W=\\dfrac{900}{9}=100\\ \\mathrm{J}$'),
    ex('Polytropic heat capacity', '<p>A monatomic gas follows $PV^2=\\text{const}$. Its molar heat capacity?</p>', '$C=C_V+\\dfrac{R}{1-x}=\\tfrac32R-R=\\tfrac12R$'),
    ex('Gas mixture', '<p>One mole of a monatomic and one mole of a diatomic gas are mixed. $\\gamma$ of the mixture?</p>', '$\\gamma=1+\\dfrac{2}{\\frac{1}{2/3}+\\frac{1}{2/5}}=1+\\dfrac{2}{4}=1.5$'))}
  ${box('key', 'Key idea', '<p>Sort every problem in three steps: (1) which process, so which relation holds; (2) $W$ from the area or the table; (3) $\\Delta U=nC_V\\Delta T$ and $Q=\\Delta U+W$. The first law is never needed for $\\Delta U$ itself.</p>')}

  ${h3(5, 'Last-minute checklist')}
  <ul class="check">
    <li>$\\Delta U=nC_V\\Delta T$ for every process of an ideal gas, not only at constant volume.</li>
    <li>Work is the area under the $P$–$V$ curve; a clockwise loop gives positive net work.</li>
    <li>Adiabatic: $Q=0$; $PV^\\gamma$ constant; the steeper curve on a $P$–$V$ diagram.</li>
    <li>Carnot efficiency and refrigerator coefficient use kelvin.</li>
    <li>State the sign convention for $W$ before you use $\\Delta Q=\\Delta U+W$.</li>
  </ul>
  {{CTA}}`,
]
