// JEE Main Chemistry, Chemical Thermodynamics: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/chemical-thermodynamics --dpi 70
// Sources: Opus brief chem/chemical-thermodynamics.md + Haiku notes chemical-thermodynamics-concepts.md; every number recomputed in Python; tools/notes/chemcheck.py for equations.
// Left off (brief marks `verify` or the stored key is doubtful): the N2O5 dissociation numerical (stored key 2474 J vs our 2461 J), Trouton's rule appears only as a shortcut line, Kirchhoff's law is flagged as beyond the listed topics.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-chemical-thermodynamics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Energy accounting for chemical change: what a system is, how heat and work are counted, the first law and enthalpy, calorimetry and Hess’s law, then entropy, Gibbs energy and the test for spontaneity and equilibrium. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XI · Thermodynamics'],
  scope: 'system, surroundings and types of process · state and path functions · first law, work, heat, internal energy · enthalpy, heat capacities, calorimetry · Hess’s law and the named enthalpies · bond enthalpy · entropy and the second law · Gibbs energy and spontaneity · ΔG° and the equilibrium constant.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'System, surroundings and state functions')}
${C(r`<ul class="cl">
<li>The <b>system</b> is the part of the world we study; everything else is the <b>surroundings</b>; a boundary separates them. An <b>open</b> system exchanges matter and energy, a <b>closed</b> one only energy, an <b>isolated</b> one neither.</li>
<li>A <b>state function</b> depends only on the present state, not on how it was reached: $p,V,T,U,H,S,G$. A <b>path function</b> depends on the route: heat $q$ and work $w$. Over a cyclic process every state function returns to its start: $\Delta U=\Delta H=\Delta S=\Delta G=0$ and $q=-w$.</li>
<li><b>Extensive</b> properties scale with the amount (mass, $V$, $U$, $H$, $S$, $G$, heat capacity); <b>intensive</b> ones do not ($T$, $p$, density, molar quantities, specific heat, emf). The ratio of two extensive properties is intensive.</li>
</ul>`)}
${T('Names of processes', ['Process', 'What stays fixed', 'Consequence (ideal gas)'], [
  ['isothermal', r`$T$`, r`$\Delta U=0$, $\Delta H=0$, $q=-w$`],
  ['isobaric', r`$p$`, r`$q_p=\Delta H$, $w=-p\Delta V$`],
  ['isochoric', r`$V$`, r`$w=0$, $q_V=\Delta U$`],
  ['adiabatic', r`no heat exchange, $q=0$`, r`$\Delta U=w$; falls in $T$ on expansion`],
  ['reversible', 'system always at equilibrium; infinitely slow', r`maximum work; $\Delta S_{total}=0$`],
  ['free expansion', r`$p_{ext}=0$ (into vacuum)`, r`$w=0$; $\Delta T=0$ for an ideal gas`]])}
${grid(2,
  box('key', 'Key idea', r`<p>Only <b>changes</b> in $U$ and $H$ are measured. Whatever the route, the change in a state function between two states is the same; heat and work separately are not.</p>`),
  QC(r`Which are state functions: $q$, $w$, $q+w$, $H$, $T\Delta S$?`, r`$q+w=\Delta U$ and $H$ are. $q$ and $w$ separately depend on the path; $T\Delta S$ is a heat quantity, not a state function.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Work, heat and the first law')}
${DEF('First law (IUPAC signs)', r`Energy is conserved: $\Delta U=q+w$. $q\gt0$ when heat flows <b>into</b> the system; $w\gt0$ when work is done <b>on</b> the system (compression), so an expanding gas has $w\lt0$. Older books write $\Delta U=q-w$; JEE uses the IUPAC form, so read the sign the question gives.`)}
${C(r`<ul class="cl">
<li><b>Heat</b> is energy that moves because of a temperature difference; <b>work</b> is energy that moves by any other means, in chemistry mainly pressure-volume work of a gas pushing a piston. Both are energy in transit, not stored: a system holds internal energy $U$, never "heat" or "work".</li>
<li>A <b>reversible</b> change is carried out in infinitely small steps with the system always in equilibrium with the surroundings; it can be undone with no net change anywhere. Real changes are <b>irreversible</b>. Because the gas pushes against the largest possible opposing pressure, reversible expansion gives the maximum work, and reversible compression needs the minimum.</li>
<li>For an expansion $w\lt0$ (the system loses energy); for a compression $w\gt0$. For an exothermic reaction $q\lt0$.</li>
</ul>`)}
${grid(2,
  F('Ideal gas, any process', r`$\Delta U=nC_V\Delta T,\quad \Delta H=nC_p\Delta T$`, r`state functions: valid whatever the path, because $U$ and $H$ of an ideal gas depend on $T$ alone`),
  F('Heat capacities', r`$C_p-C_V=R,\quad \gamma=\dfrac{C_p}{C_V}$`, r`monatomic $C_V=\tfrac32R$, $\gamma=\tfrac53$; diatomic $C_V=\tfrac52R$, $\gamma=\tfrac75$; non-linear polyatomic $C_V=3R$, $\gamma=\tfrac43$`))}
${DERIVE('Reversible isothermal work of an ideal gas', [
  [r`$w=-\displaystyle\int_{V_1}^{V_2}p\,dV$`, r`in a reversible change $p_{ext}$ differs from the gas pressure $p$ by an infinitesimal amount`],
  [r`$p=\dfrac{nRT}{V}$`, 'ideal gas, $T$ constant so $nRT$ comes out of the integral'],
  [r`$w=-nRT\displaystyle\int_{V_1}^{V_2}\dfrac{dV}{V}=-nRT\ln\dfrac{V_2}{V_1}$`, r`$\ln x=2.303\log x$; since $p_1V_1=p_2V_2$ the ratio $V_2/V_1=p_1/p_2$`],
  [r`$\Delta U=0\Rightarrow q=-w=+nRT\ln\dfrac{V_2}{V_1}$`, 'internal energy of an ideal gas depends only on $T$']])}
${SPLIT(G.pvProcesses,[grid(1, F('Constant external pressure', r`$w=-p_{ext}\,\Delta V$`, r`any path with a fixed $p_{ext}$; free expansion has $p_{ext}=0$ so $w=0$; convert: $1$ L atm $=101.3$ J, $1$ L bar $=100$ J`)),
  grid(1, F('Reversible isothermal', r`$w=-2.303\,nRT\log\dfrac{V_2}{V_1}$`, r`$=-2.303\,nRT\log\dfrac{p_1}{p_2}$; $\Delta U=0$ so $q=-w$; the maximum work an expansion can give`))].join(''), 96)}
${grid(3,
  F('Isochoric', r`$w=0,\quad q_V=\Delta U=nC_V\Delta T$`, r`a rigid vessel, as in a bomb calorimeter`),
  F('Reversible adiabatic', r`$pV^{\gamma}=\text{const},\ TV^{\gamma-1}=\text{const}$`, r`$w=\Delta U=nC_V\Delta T=\dfrac{p_2V_2-p_1V_1}{\gamma-1}$; $q=0$`),
  F('Irreversible adiabatic', r`$w=\Delta U=-p_{ext}(V_2-V_1)$`, r`$q=0$; here $pV^\gamma=$ const does <b>not</b> hold`))}
${grid(2,
  box('why', 'Why it works', r`<p>On the $p$-$V$ diagram the work of expansion is the area under the curve. The isothermal curve lies above the adiabatic one because the gas also draws heat in to hold $T$; in an adiabatic expansion it spends its own internal energy, cools, and its pressure falls faster.</p>`),
  box('trap', 'Trap', r`<p>Free expansion is not reversible: $w=-nRT\ln(V_2/V_1)$ does not apply and $w=0$. For an ideal gas it has $q=w=\Delta U=\Delta T=0$ but $\Delta S\gt0$. The magnitude of irreversible expansion work is smaller than the reversible value.</p>`))}
${grid(2,
  QC(r`Work for $2$ mol of an ideal gas expanding from $2$ L to $10$ L at $300$ K (a) against $1$ atm, (b) reversibly?`, r`(a) $-1\times8=-8$ L atm $=-810$ J. (b) $-2.303\times2\times8.314\times300\log5=-8030$ J (magnitude $\gt$ (a)).`),
  QC(r`$1$ mol of a monatomic ideal gas is heated at constant pressure from $300$ K to $400$ K. Find $q,\Delta U,w$.`, r`$q=\Delta H=\tfrac52R(100)=2078$ J; $\Delta U=\tfrac32R(100)=1247$ J; $w=-R\Delta T=-831$ J; check $1247=2078-831$.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Enthalpy, heat capacity and calorimetry')}
${SPLIT(G.calorimeter_s, [DEF('Enthalpy', r`$H=U+pV$, a state function. At constant pressure the heat exchanged is exactly the enthalpy change, $q_p=\Delta H$; at constant volume it is the internal-energy change, $q_V=\Delta U$. Chemists use $\Delta H$ because reactions run in open vessels at fixed pressure.`),
  F(r`$\Delta H$ against $\Delta U$`, r`$\Delta H=\Delta U+\Delta n_g\,RT$`, r`$\Delta n_g=$ moles of gaseous products $-$ moles of gaseous reactants (solids and liquids do not count); $R=8.314$ J K$^{-1}$ mol$^{-1}$`)].join(''), 62)}
${grid(3,
  F('Calorimetry', r`$q=C\,\Delta T=m\,c\,\Delta T$`, r`$C$ in J K$^{-1}$, $c$ specific heat (water $4.18$ J g$^{-1}$ K$^{-1}$); heat gained by water $=$ heat lost by the reaction`),
  F('Bomb calorimeter', r`$\Delta_cU=-\dfrac{C_{cal}\,\Delta T}{n}$`, r`constant $V$ gives $\Delta U$; then $\Delta_cH=\Delta_cU+\Delta n_gRT$`),
  F('Per mole of reaction', r`$\Delta_rH=\dfrac{q_p}{\xi}$`, r`divide the heat by the moles of reaction (the extent) the equation describes; scale if the equation is doubled`))}
${SPLIT(G.enthalpyProfiles, [PTS('Reading an enthalpy diagram', [
    r`Exothermic: products lower than reactants, $\Delta H\lt0$, heat released.`,
    r`Endothermic: products higher, $\Delta H\gt0$, heat absorbed.`,
    r`The barrier $E_a$ governs the <b>rate</b>, not $\Delta H$ or $\Delta G$.`,
    r`$\Delta H$ of the reverse reaction is the same number with the opposite sign.`])].join(''), 96)}
${grid(2,
  box('trap', 'Trap', r`<p>$\Delta n_g$ counts <b>gases only</b>, taken from the balanced equation as written. For benzoic acid burning, $\ce{C6H5COOH(s) + 15/2 O2(g) -> 7CO2(g) + 3H2O(l)}$: $\Delta n_g=7-\tfrac{15}{2}=-\tfrac12$, so $\Delta H=\Delta U-\tfrac12RT$ (at $300$ K: $\Delta U-150R$).</p>`),
  QC(r`Is $\Delta H\gt\Delta U$ or $\lt$ for $\ce{N2(g) + 3H2(g) -> 2NH3(g)}$?`, r`$\Delta n_g=2-4=-2$, so $\Delta H=\Delta U-2RT$: $\Delta H\lt\Delta U$.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, "Thermochemistry and Hess's law")}
${SPLIT(G.hessCycle_s, [DEF("Hess's law", r`The enthalpy change of a reaction is the same whether it takes place in one step or several, because $H$ is a state function. So equations and their $\Delta H$ can be added, reversed (flip the sign) and scaled (multiply). It is how $\Delta H$ of reactions that cannot be measured directly (C to CO) is found.`),
  F('From formation enthalpies', r`$\Delta_rH^\circ=\sum\nu\,\Delta_fH^\circ(\text{prod})-\sum\nu\,\Delta_fH^\circ(\text{react})$`, r`$\Delta_fH^\circ=0$ for an element in its standard state (graphite for carbon)`)].join(''), 62)}
${grid(3,
  F('From bond enthalpies', r`$\Delta_rH=\sum BE(\text{broken})-\sum BE(\text{formed})$`, r`gas phase only; BE taken positive; cancel bonds that are unchanged`),
  F('From combustion enthalpies', r`$\Delta_rH=\sum\Delta_cH(\text{react})-\sum\Delta_cH(\text{prod})$`, r`reversed order compared with formation enthalpies`),
  F('Phase changes', r`$\Delta_{sub}H=\Delta_{fus}H+\Delta_{vap}H$`, r`$\Delta_{fus}H(\text{ice})\approx6.0$, $\Delta_{vap}H(\text{water})\approx40.7$ kJ mol$^{-1}$`))}
${T('Named enthalpy changes', ['Name', 'Definition', 'Sign and values'], [
  ['formation', r`$1$ mol of compound from its elements in standard states`, r`$\ce{H2O(l)}$ $-285.8$; $\ce{CO2}$ $-393.5$; $\ce{CO}$ $-110.5$; $\ce{CH4}$ $-74.8$; $\ce{NH3}$ $-46.1$ kJ mol$^{-1}$`],
  ['combustion', r`$1$ mol burnt completely in excess $\ce{O2}$`, r`always negative; $\ce{CH4}$ about $-890$ kJ mol$^{-1}$`],
  ['neutralisation', r`strong acid + strong base giving $1$ mol $\ce{H2O}$`, r`about $-57$ kJ mol$^{-1}$; smaller in size for a weak acid or base (part of the heat ionises it); $\ce{H2SO4}$ gives twice per mole of acid`],
  ['atomisation, sublimation', r`$1$ mol of gaseous atoms from the element (or solid to gas)`, 'always positive (bonds broken)'],
  ['bond dissociation', r`breaking $1$ mol of a gas-phase bond`, r`positive: H$-$H $436$, Cl$-$Cl $242$, O$=$O $498$, N$\equiv$N $945$, C$-$H $414$, C$-$C $347$, C$=$C $614$, O$-$H $463$`],
  ['hydration', r`gaseous ions to aqueous ions`, 'always exothermic'],
  ['solution', r`$1$ mol of solute dissolving in a large amount of solvent`, 'either sign'],
  ['lattice', r`$1$ mol of ionic solid from gaseous ions`, r`negative as defined here; $\ce{NaCl}$ about $-787$ kJ mol$^{-1}$ (as in Bonding)`]])}
${grid(2,
  F('Heat of hydration from solution data', r`$\Delta_{hyd}H=\Delta_{sol}H(\text{anhydrous})-\Delta_{sol}H(\text{hydrate})$`, r`both dissolve to the same final solution, so the difference is the step anhydrous to hydrate`),
  F('Standard state', r`$1$ bar, stated $T$ (usually $298$ K)`, r`$\Delta H^\circ$ refers to every species in its standard state; elements in the most stable form have $\Delta_fH^\circ=0$`))}
${STEPS('Hess in three moves', [
  r`Write the target equation and tick the species that appear in only one given equation.`,
  r`Multiply or reverse the given equations (and their $\Delta H$) so those species are on the correct side.`,
  r`Add the equations, cancel intermediates, add the $\Delta H$ values, and check the final equation balances.`])}
${grid(2,
  box('trap', 'Trap', r`<p>Bond enthalpies apply to <b>gaseous</b> species: for a liquid or solid add the vaporisation or sublimation steps first. A formation enthalpy must make exactly <b>one</b> mole of the compound from elements in standard states: $\tfrac12\ce{O2}$ appears with fractions, and diamond is not a standard state of carbon.</p>`),
  NOTE(r`<p>Kirchhoff's law, $\Delta H_2=\Delta H_1+\Delta C_p(T_2-T_1)$, is not in the chapter list recalled for the syllabus; it is here for completeness and for questions that give $\Delta C_p$. Trouton's rule, $\Delta_{vap}H/T_b\approx88$ J K$^{-1}$ mol$^{-1}$ for non-hydrogen-bonded liquids, is a shortcut only.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Entropy and the second law')}
${SPLIT(G.entropyStair_s, [DEF('Entropy', r`A measure of the dispersal of energy and matter, in J K$^{-1}$. For heat taken in reversibly at temperature $T$: $\Delta S=q_{rev}/T$. It is a state function, so it can be found for any process by choosing a reversible path between the same states.`),
  DEF('Second law', r`A process is spontaneous if the entropy of the <b>universe</b> rises: $\Delta S_{total}=\Delta S_{sys}+\Delta S_{surr}\gt0$. At constant $T,p$ the surroundings receive the heat the system gives out: $\Delta S_{surr}=-\Delta H_{sys}/T$.`)].join(''), 62)}
${grid(3,
  F('Phase change', r`$\Delta S=\dfrac{\Delta H_{trans}}{T_{trans}}$`, r`ice at $273$ K: $6010/273=22.0$; water at $373$ K: $40700/373=109$ J K$^{-1}$ mol$^{-1}$`),
  F('Ideal gas, isothermal', r`$\Delta S=2.303\,nR\log\dfrac{V_2}{V_1}$`, r`also free expansion: $\Delta S\gt0$ even though $q=0$`),
  F('Ideal gas, general', r`$\Delta S=nC_V\ln\dfrac{T_2}{T_1}+nR\ln\dfrac{V_2}{V_1}$`, r`or $nC_p\ln\dfrac{T_2}{T_1}-nR\ln\dfrac{p_2}{p_1}$`))}
${T('When does entropy increase?', ['Change', 'Reason'], [
  [r`solid $\to$ liquid $\to$ gas`, 'more freedom of motion; the biggest jump is vaporisation'],
  ['dissolving a solid; mixing gases', 'more dispersal of particles'],
  [r`increase in the number of gas moles ($\Delta n_g\gt0$)`, r`more gas particles; $\ce{CaCO3 -> CaO + CO2}$`],
  ['heating', r`more thermal states are reached; $S$ rises with $T$`],
  [r`a perfect crystal at $0$ K`, r`$S=0$ (third law); $S^\circ$ of elements at $298$ K is positive`]])}
${grid(2,
  box('key', 'Key idea', r`<p>The system's entropy can fall in a spontaneous process (freezing, a precipitate forming) if the surroundings gain more: freezing of water is spontaneous below $273$ K because the heat given out raises $\Delta S_{surr}$ by more than the fall in $\Delta S_{sys}$.</p>`),
  QC(r`$2$ mol of an ideal gas doubles its volume isothermally. $\Delta S_{sys}$?`, r`$2\times8.314\times\ln2=11.5$ J K$^{-1}$, whether reversible or a free expansion.`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Gibbs energy, spontaneity and equilibrium')}
${C(r`<p>Tracking the surroundings is awkward, so everything is folded into the system: <b>Gibbs energy</b> $G=H-TS$. At constant $T$ and $p$, $\Delta G=\Delta H-T\Delta S=-T\Delta S_{total}$, so the process is spontaneous when $\Delta G\lt0$, at equilibrium when $\Delta G=0$. $\Delta G$ says whether, never how fast.</p>`)}
${SPLIT(G.gibbsVsT, [PTS('Reading the four lines', [
  r`Each line is $\Delta G=\Delta H-T\Delta S$ against $T$: the intercept is $\Delta H$, the slope is $-\Delta S$.`,
  r`Where the line crosses $\Delta G=0$ the temperature is $T=\Delta H/\Delta S$: above it the sign of $\Delta G$ flips.`,
  r`Same signs of $\Delta H$ and $\Delta S$ give a crossover, so the temperature decides; opposite signs never change.`])].join(''), 96)}
${T(r`Sign of $\Delta G$ from $\Delta H$ and $\Delta S$`, ['ΔH', 'ΔS', 'ΔG', 'Spontaneous?', 'Example'], [
  ['$-$', '$+$', r`always $-$`, 'at all temperatures', r`$\ce{2H2O2 -> 2H2O + O2}$`],
  ['$+$', '$-$', r`always $+$`, 'never (the reverse always is)', r`$\ce{3O2 -> 2O3}$`],
  ['$-$', '$-$', r`$-$ at low $T$`, r`below $T=\Delta H/\Delta S$`, r`freezing of water; $\ce{N2 + 3H2 -> 2NH3}$`],
  ['$+$', '$+$', r`$-$ at high $T$`, r`above $T=\Delta H/\Delta S$`, r`$\ce{CaCO3 -> CaO + CO2}$; melting`]])}
${grid(3,
  F('Link to equilibrium', r`$\Delta G^\circ=-RT\ln K=-2.303\,RT\log K$`, r`$K\gt1$ when $\Delta G^\circ\lt0$; for gases $K=K_p$ with pressures in bar; $RT\times2.303=5.71$ kJ mol$^{-1}$ at $298$ K`),
  F('Away from equilibrium', r`$\Delta G=\Delta G^\circ+RT\ln Q$`, r`$Q\lt K$ gives $\Delta G\lt0$: the reaction runs forward; $\Delta G=0$ at $Q=K$`),
  F('Crossover temperature', r`$T=\dfrac{\Delta H}{\Delta S}$`, r`$\Delta H$ in J and $\Delta S$ in J K$^{-1}$; meaningful only when both have the same sign`))}
${grid(2,
  F('Electrochemical link', r`$\Delta G^\circ=-nFE^\circ_{cell}$`, r`$F=96500$ C mol$^{-1}$; Daniell cell: $-2\times96500\times1.10=-212$ kJ mol$^{-1}$`),
  F('Temperature dependence of K', r`$\ln\dfrac{K_2}{K_1}=-\dfrac{\Delta H^\circ}{R}\left(\dfrac1{T_2}-\dfrac1{T_1}\right)$`, r`van 't Hoff: exothermic reactions have smaller $K$ at higher $T$; endothermic ones larger`))}
${grid(2,
  box('trap', 'Trap', r`<p>$\Delta G\lt0$ gives no rate: diamond turning to graphite is spontaneous and does not happen. $\Delta G^\circ=0$ means $K=1$, <b>not</b> equilibrium; equilibrium is $\Delta G=0$. Convert kJ to J before using $T=\Delta H/\Delta S$.</p>`),
  QC(r`$\ce{CaCO3 -> CaO + CO2}$ has $\Delta H=+178$ kJ and $\Delta S=+161$ J K$^{-1}$. Above what temperature is it spontaneous?`, r`$T=\dfrac{178000}{161}=1106$ K ($\approx833^\circ$C).`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Worked examples')}
${grid(2,
  ex('Reversible isothermal work', r`<p>$5$ mol of an ideal gas expands from $10$ L to $100$ L at $300$ K, reversibly and isothermally. Work done?</p>`, r`$w=-2.303\times5\times8.314\times300\times\log10=-28.7$ kJ; the gas does about $28.7\times10^3$ J of work`),
  ex(r`$\Delta H$ from $\Delta U$`, r`<p>The heat of combustion of benzoic acid at constant volume is $-321.30$ kJ mol$^{-1}$ at $27^\circ$C. At constant pressure?</p>`, r`$\Delta n_g=-\tfrac12$; $\Delta H=\Delta U-\tfrac12RT=-321.30-150R$ kJ mol$^{-1}$ (R in kJ); $x=150$`))}
${grid(2,
  ex('Heat of hydration', r`<p>$\Delta_{sol}H$ of anhydrous $\ce{CuSO4}$ is $-70$ and of $\ce{CuSO4.5H2O}$ is $+12$ kJ mol$^{-1}$. Heat of hydration?</p>`, r`$-70-(+12)=-82$ kJ mol$^{-1}$`),
  ex('Bond enthalpies', r`<p>$\ce{C2H4 + H2 -> C2H6}$ using C$=$C $614$, C$-$C $347$, C$-$H $414$, H$-$H $436$.</p>`, r`broken: $614+436=1050$; formed: $347+2\times414=1175$ (two new C$-$H); $\Delta H=1050-1175=-125$ kJ mol$^{-1}$`))}
${grid(2,
  ex('Formation enthalpies', r`<p>$\Delta_cH$ of methane from $\Delta_fH$ of $\ce{CH4},\ce{CO2},\ce{H2O(l)}=-74.8,-393.5,-285.8$.</p>`, r`$\ce{CH4 + 2O2 -> CO2 + 2H2O(l)}$: $-393.5+2(-285.8)-(-74.8)=-890.3$ kJ mol$^{-1}$`),
  ex('Hess', r`<p>$\Delta H$ for $\ce{C(s) + 1/2 O2 -> CO}$ given $\ce{C + O2 -> CO2}$ $(-393.5)$ and $\ce{CO + 1/2 O2 -> CO2}$ $(-283.0)$.</p>`, r`first equation minus the second: $-393.5-(-283.0)=-110.5$ kJ mol$^{-1}$`))}
${grid(2,
  ex(r`$\Delta U$ of methane`, r`<p>$\Delta_cH(\ce{CH4})=-890$ kJ mol$^{-1}$ at $298$ K. $\Delta_cU$?</p>`, r`$\Delta n_g=1-3=-2$; $\Delta U=\Delta H-\Delta n_gRT=-890+2\times8.314\times298/1000=-885.0$ kJ mol$^{-1}$`),
  ex('Calorimeter', r`<p>$100$ mL of $1$ M HCl is mixed with $100$ mL of $1$ M NaOH ($\Delta_{neut}H=-57.1$ kJ mol$^{-1}$). Temperature rise ($c=4.18$ J g$^{-1}$ K$^{-1}$, $200$ g)?</p>`, r`$q=0.1\times57100=5710$ J; $\Delta T=\dfrac{5710}{200\times4.18}=6.8$ K`))}
${grid(2,
  ex('Reversible adiabatic', r`<p>$1$ mol of a monatomic ideal gas at $300$ K is compressed reversibly and adiabatically to half its volume. Final $T$ and work?</p>`, r`$T_2=300\times2^{2/3}=476$ K; $w=\Delta U=\tfrac32R(176.2)=2198$ J on the gas`),
  ex('Entropy of fusion', r`<p>$\Delta_{fus}H$ of ice is $6010$ J mol$^{-1}$ at $273$ K. $\Delta S_{fus}$?</p>`, r`$\dfrac{6010}{273}=22.0$ J K$^{-1}$ mol$^{-1}$`))}
${grid(2,
  ex('Ammonia synthesis', r`<p>$\ce{N2 + 3H2 -> 2NH3}$: $\Delta H^\circ=-92.2$ kJ, $\Delta S^\circ=-198.7$ J K$^{-1}$. $\Delta G^\circ$ and $K$ at $298$ K, and the crossover $T$?</p>`, r`$\Delta G^\circ=-92200+298\times198.7=-33.0$ kJ; $\ln K=32987/(8.314\times298)=13.3$, $K\approx6\times10^5$; $T=92200/198.7=464$ K (spontaneous below it)`),
  ex(r`$K$ from $\Delta G^\circ$`, r`<p>$\Delta G^\circ=-5.7$ kJ mol$^{-1}$ at $298$ K. $K$?</p>`, r`$\log K=\dfrac{5700}{5706}\approx1.0$, so $K\approx10$ (since $2.303RT=5.71$ kJ)`))}
${grid(2,
  ex('Bomb calorimeter', r`<p>Burning $0.5$ mol of a fuel in a bomb calorimeter of heat capacity $20$ kJ K$^{-1}$ raises the temperature by $2.5$ K. $\Delta_cU$ per mole?</p>`, r`$\Delta_cU=-\dfrac{20\times2.5}{0.5}=-100$ kJ mol$^{-1}$ (constant $V$, so this is $\Delta U$, not $\Delta H$)`),
  ex('Crossover temperature', r`<p>A reaction has $\Delta H=-10$ kJ and $\Delta S=-35$ J K$^{-1}$. When is it spontaneous?</p>`, r`both negative: $T=\dfrac{10000}{35}=286$ K; spontaneous below $286$ K ($\Delta G=-10000+35T\lt0$)`))}
${grid(2,
  ex('Surroundings', r`<p>A reaction at $300$ K has $\Delta H=-60$ kJ and $\Delta S_{sys}=-100$ J K$^{-1}$. Is it spontaneous?</p>`, r`$\Delta S_{surr}=+60000/300=+200$; $\Delta S_{total}=-100+200=+100\gt0$; also $\Delta G=-60000+30000=-30$ kJ: spontaneous`),
  ex('Heat in a process', r`<p>An ideal gas expands isothermally against a constant external pressure, doing $300$ J of work. $\Delta U$, $q$, $w$?</p>`, r`isothermal: $\Delta U=0$; $w=-300$ J; $q=+300$ J (heat absorbed equals work done)`))}

${h3(8, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Which sign convention (IUPAC: $w$ on the system $\gt0$)? Constant $V$ or constant $p$? Which units, J or kJ, L atm or J? Gases only in $\Delta n_g$?</p>`)}
<ul class="check">
  <li>$\Delta U=q+w$; $w=-p_{ext}\Delta V$; reversible isothermal $w=-2.303\,nRT\log(V_2/V_1)$; free expansion $w=q=0$; adiabatic $q=0$.</li>
  <li>$\Delta H=\Delta U+\Delta n_gRT$; $q_V=\Delta U$, $q_p=\Delta H$; $C_p-C_V=R$; $\Delta U=nC_V\Delta T$ and $\Delta H=nC_p\Delta T$ for any ideal-gas process.</li>
  <li>$\Delta_rH=\sum\Delta_fH(\text{prod})-\sum\Delta_fH(\text{react})=\sum BE(\text{broken})-\sum BE(\text{formed})$; Hess: add, reverse (sign), scale; hydration $=\Delta_{sol}H(\text{anhydrous})-\Delta_{sol}H(\text{hydrate})$.</li>
  <li>$\Delta S=q_{rev}/T$; $\Delta S_{surr}=-\Delta H/T$; $\Delta S_{total}\gt0$ spontaneous; third law $S=0$ for a perfect crystal at $0$ K.</li>
  <li>$\Delta G=\Delta H-T\Delta S$; $\Delta G\lt0$ spontaneous; $\Delta G^\circ=-2.303RT\log K$; $\Delta G=\Delta G^\circ+RT\ln Q$; $T=\Delta H/\Delta S$ in matching units.</li>
  <li>State functions: $U,H,S,G,p,V,T$; path functions: $q,w$; neutralisation about $-57$ kJ mol$^{-1}$; $1$ L atm $=101.3$ J.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}`, { title: 'Chemical Thermodynamics', meta })
