// JEE Main Chemistry, Redox Reactions and Electrochemistry: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/redox-electrochemistry --dpi 70
// Sources: Opus brief chem/redox-electrochemistry.md; every number recomputed in Python; tools/notes/chemcheck.py for equations.
// Left off (brief marks `verify`): the "cells used in clocks" PYQ (key not checked), NTA wording on corrosion and Faraday's laws (kept, flagged as beyond the listed topics in a note).
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-redox-electrochemistry.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Electron transfer, from oxidation numbers and balancing redox equations to titrations, then the electrochemical cell: electrode potentials, the Nernst equation, Gibbs energy and equilibrium, conductance, electrolysis with Faraday’s laws, batteries and corrosion. Each idea is explained first, then the formulas, shortcuts and traps.',
  refs: ['NCERT XI · Redox Reactions', 'NCERT XII · Electrochemistry'],
  scope: r`oxidation number, redox and disproportionation · balancing and n-factor, redox titrations · electrochemical series · galvanic cell, $E^\circ$ and Nernst equation · $ΔG$, $K$ · concentration cells · conductance, Kohlrausch’s law · electrolysis and Faraday’s laws · batteries, fuel cells, corrosion.`,
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Oxidation number and types of redox reactions')}
${C(r`<ul class="cl">
<li><b>Oxidation</b> is loss of electrons (rise in oxidation number); <b>reduction</b> is gain (fall). They always occur together. The <b>reducing agent</b> is oxidised, the <b>oxidising agent</b> is reduced.</li>
<li>The <b>oxidation number</b> is the charge an atom would have if every shared pair went entirely to the more electronegative atom. The numbers of a species add up to its charge. It is a bookkeeping device, not a real charge, and it can be fractional (an average).</li>
</ul>`)}
${T('Rules for oxidation numbers', ['Atom or group', 'Number'], [
  [r`element in any form ($\ce{Na}$, $\ce{O2}$, $\ce{P4}$, $\ce{S8}$)`, '$0$'],
  ['monatomic ion', 'its charge'],
  [r`$\ce{H}$`, r`$+1$ (in metal hydrides $\ce{NaH}$: $-1$)`],
  [r`$\ce{O}$`, r`$-2$ (peroxide $\ce{H2O2}$: $-1$; superoxide $\ce{KO2}$: $-\tfrac12$; $\ce{OF2}$: $+2$)`],
  [r`alkali metals; alkaline earth; $\ce{Al}$`, '$+1$; $+2$; $+3$'],
  ['halogens in compounds', r`$-1$ (but positive with more electronegative atoms: $\ce{Cl}$ in $\ce{ClO3-}$ is $+5$); fluorine is always $-1$`]])}
${T('Averages and tricky cases', ['Species', 'Oxidation number', 'Why'], [
  [r`$\ce{Fe3O4}$`, r`Fe $+\tfrac83$`, r`$3x+4(-2)=0$ (mixed $\ce{FeO}\cdot\ce{Fe2O3}$: $+2,+3,+3$)`],
  [r`$\ce{S4O6^{2-}}$`, r`S $+2.5$`, r`$4x-12=-2$; two S are $0$, two are $+5$`],
  [r`$\ce{S2O3^{2-}}$`, r`S $+2$ (average)`, r`$2x-6=-2$; one S is $+6$, one $-2$`],
  [r`$\ce{CrO5}$ (peroxide)`, r`Cr $+6$`, r`four $\ce{O}$ at $-1$ (two peroxide groups) and one at $-2$`],
  [r`$\ce{H2SO5}$ (Caro's acid)`, r`S $+6$`, r`one peroxide $\ce{O-O}$ group, $-1$ each`],
  [r`$\ce{Cr2O7^{2-}}$, $\ce{MnO4-}$, $\ce{CrO2Cl2}$`, r`Cr $+6$, Mn $+7$, Cr $+6$`, 'sum rule']])}
${grid(2,
  MEM(r`<p><b>OIL RIG</b>: Oxidation Is Loss, Reduction Is Gain (of electrons). The oxidising agent gains electrons and is itself reduced; $\ce{KMnO4}$, $\ce{K2Cr2O7}$, $\ce{Cl2}$, $\ce{H2O2}$ (with reductants), $\ce{O3}$ oxidise; $\ce{Zn}$, $\ce{Fe^{2+}}$, $\ce{I-}$, $\ce{H2S}$, $\ce{SO2}$ (with strong oxidants), $\ce{C2O4^{2-}}$ reduce.</p>`),
  CHK(r`<p>The total rise in oxidation number of the oxidised atoms must equal the total fall of the reduced atoms: this is the quickest way to balance, and the electron count per formula unit is the n-factor.</p>`))}
${T('Kinds of redox reaction', ['Type', 'Example'], [
  ['combination', r`$\ce{2Mg + O2 -> 2MgO}$`],
  ['decomposition', r`$\ce{2HgO -> 2Hg + O2}$`],
  ['displacement', r`$\ce{Zn + CuSO4 -> ZnSO4 + Cu}$; $\ce{Cl2 + 2KBr -> 2KCl + Br2}$`],
  [r`<b>disproportionation</b>: one species both oxidised and reduced`, r`$\ce{2Cu+ -> Cu^{2+} + Cu}$; $\ce{3MnO4^{2-} + 4H+ -> 2MnO4- + MnO2 + 2H2O}$; $\ce{Cl2 + 2OH- -> Cl- + OCl- + H2O}$ (cold); $\ce{3Cl2 + 6OH- -> 5Cl- + ClO3- + 3H2O}$ (hot); $\ce{P4 + 3OH- + 3H2O -> PH3 + 3H2PO2-}$`],
  ['comproportionation (reverse)', r`$\ce{2H2S + SO2 -> 3S + 2H2O}$ (two oxidation states meet at one)`]])}
${grid(2,
  box('key', 'Key idea', r`<p>A species can disproportionate only if the element is in an <b>intermediate</b> oxidation state (it has a higher and a lower one available). $\ce{ClO4-}$ and $\ce{MnO4-}$ (highest) and $\ce{Cl-}$ (lowest) cannot. Fluorine never takes a positive state, so $\ce{F2}$ does not disproportionate in that sense.</p>`),
  QC(r`Oxidation numbers of S in $\ce{H2S}$, $\ce{SO2}$, $\ce{SO4^{2-}}$, $\ce{S8}$, $\ce{Na2S2O3}$?`, r`$-2,\ +4,\ +6,\ 0$; thiosulphate average $+2$.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Balancing redox equations and redox titrations')}
${STEPS('Ion-electron (half-reaction) method', [
  r`Split into oxidation and reduction half-reactions (ions only; leave spectator ions out).`,
  r`Balance atoms other than $\ce{O}$ and $\ce{H}$; then $\ce{O}$ with $\ce{H2O}$; then $\ce{H}$ with $\ce{H+}$ (in acid).`,
  r`In basic solution add $\ce{OH-}$ equal to the $\ce{H+}$ on both sides, and cancel the $\ce{H2O}$ formed.`,
  r`Balance the charge with electrons, multiply the halves to equalise the electrons, add, and check atoms and charge.`])}
${T('Key half-reactions (atoms and charge checked)', ['Species', 'Half-reaction', 'n-factor'], [
  [r`$\ce{MnO4-}$ in acid`, r`$\ce{MnO4- + 8H+ + 5e- -> Mn^{2+} + 4H2O}$`, '$5$'],
  [r`$\ce{MnO4-}$ neutral or weakly basic`, r`$\ce{MnO4- + 2H2O + 3e- -> MnO2 + 4OH-}$`, '$3$'],
  [r`$\ce{MnO4-}$ strongly basic`, r`$\ce{MnO4- + e- -> MnO4^{2-}}$`, '$1$'],
  [r`$\ce{Cr2O7^{2-}}$ in acid`, r`$\ce{Cr2O7^{2-} + 14H+ + 6e- -> 2Cr^{3+} + 7H2O}$`, '$6$'],
  [r`$\ce{C2O4^{2-}}$ (oxalate)`, r`$\ce{C2O4^{2-} -> 2CO2 + 2e-}$`, '$2$'],
  [r`$\ce{Fe^{2+}}$`, r`$\ce{Fe^{2+} -> Fe^{3+} + e-}$`, '$1$'],
  [r`$\ce{S2O3^{2-}}$ with iodine`, r`$\ce{2S2O3^{2-} -> S4O6^{2-} + 2e-}$`, r`$1$ (per $\ce{S2O3^{2-}}$)`],
  [r`$\ce{I2}$`, r`$\ce{I2 + 2e- -> 2I-}$`, '$2$']])}
${grid(2,
  F('Overall reactions', r`$\ce{2MnO4- + 5C2O4^{2-} + 16H+ -> 2Mn^{2+} + 10CO2 + 8H2O}$`, r`$8$ mol $\ce{H+}$ per mol $\ce{MnO4-}$; also $\ce{MnO4- + 5Fe^{2+} + 8H+ -> Mn^{2+} + 5Fe^{3+} + 4H2O}$`),
  F('Iodometry', r`$\ce{I2 + 2S2O3^{2-} -> 2I- + S4O6^{2-}}$`, r`thiosulphate titrates the iodine liberated by an oxidant; starch end point (blue to colourless)`))}
${grid(3,
  F('Equivalents', r`$\text{eq}=n\times n_f=N\times V$`, r`$n_f$ = electrons lost or gained per formula unit; $N=M\times n_f$`),
  F('Equivalence point', r`$N_1V_1=N_2V_2$`, r`equivalents of oxidant = equivalents of reductant; or mole ratio from the balanced equation`),
  F('Equivalent mass', r`$E=\dfrac{M}{n_f}$`, r`$\ce{KMnO4}$: $158/5=31.6$ (acid); $\ce{K2Cr2O7}$: $294/6=49$`))}
${grid(2,
  box('trap', 'Trap', r`<p>The n-factor of $\ce{KMnO4}$ depends on the medium ($5,3,1$); of $\ce{K2Cr2O7}$ is $6$ (acid). $\ce{S2O3^{2-}}\to\ce{S4O6^{2-}}$ has $n_f=1$ per thiosulphate, but sulphur oxidised by strong oxidants to $\ce{SO4^{2-}}$ has $n_f=8$. Titrate $\ce{KMnO4}$ in $\ce{H2SO4}$, never in $\ce{HCl}$ (it oxidises chloride).</p>`),
  QC(r`$25$ mL of $\ce{Fe^{2+}}$ needs $20$ mL of $0.02$ M $\ce{KMnO4}$ in acid. Molarity of $\ce{Fe^{2+}}$?`, r`$\ce{MnO4-}$ takes $5$ $\ce{Fe^{2+}}$: $M=\dfrac{5\times0.02\times20}{25}=0.08$ M.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'The electrochemical cell and electrode potential')}
${SPLIT(G.daniell, [DEF('Galvanic cell', r`A device in which a spontaneous redox reaction produces electrical work. The oxidation (at the <b>anode</b>, negative) and reduction (at the <b>cathode</b>, positive) are in separate half cells joined by a wire and a <b>salt bridge</b> (KCl or $\ce{KNO3}$ in agar), which keeps each solution neutral and completes the circuit by letting ions move.`)].join(''), 96)}
${grid(2,
  PTS('Reading a cell', [
    r`Notation: anode $\vert$ anode ion $\Vert$ cathode ion $\vert$ cathode; $\Vert$ is the salt bridge.`,
    r`Electrons flow in the wire from anode to cathode; anions move towards the anode, cations towards the cathode.`,
    r`Daniell cell: $\ce{Zn -> Zn^{2+} + 2e-}$ (anode), $\ce{Cu^{2+} + 2e- -> Cu}$ (cathode); $E^\circ=1.10$ V.`]),
  F('Cell potential', r`$E^\circ_{cell}=E^\circ_{cathode}-E^\circ_{anode}$`, r`both as <b>reduction</b> potentials; positive $E^\circ_{cell}$ means spontaneous; $E^\circ$ is intensive: do not multiply it by stoichiometric factors`))}
${SPLIT(G.eSeries, [PTS('Using the series', [
    r`A larger (more positive) $E^\circ$ means a stronger <b>oxidising</b> agent ($\ce{F2}$ strongest); a lower one, a stronger <b>reducing</b> agent ($\ce{Li}$ in water).`,
    r`A metal displaces from solution the ions of any metal with a higher $E^\circ$ (higher up the scale drawn here): $\ce{Zn}$ ($-0.76$) displaces $\ce{Cu}$ ($+0.34$).`,
    r`Metals below $\ce{H2}$ (negative $E^\circ$) dissolve in dilute acids with $\ce{H2}$; $\ce{Cu}$, $\ce{Ag}$, $\ce{Au}$ do not.`,
    r`Also (V, NCERT values, approximate): $\ce{Ni^{2+}/Ni}$ $-0.25$, $\ce{Pb^{2+}/Pb}$ $-0.13$, $\ce{I2/I-}$ $+0.54$, $\ce{Fe^{3+}/Fe^{2+}}$ $+0.77$, $\ce{O2,H+/H2O}$ $+1.23$, $\ce{Cr2O7^{2-}/Cr^{3+}}$ $+1.33$; Mg is $-2.36$ in NCERT ($-2.37$ elsewhere).`])].join(''), 96)}
${grid(2,
  box('why', 'Why it works', r`<p>The standard hydrogen electrode ($\ce{Pt}$, $\ce{H2}$ at $1$ bar, $1$ M $\ce{H+}$) is the zero of the scale. A half cell with a more negative potential pushes electrons out harder, so it becomes the anode against any half cell with a higher potential.</p>`),
  QC(r`$E^\circ$ for $\ce{Mg | Mg^{2+} || Ag+ | Ag}$ and the cell reaction?`, r`$0.80-(-2.36)=3.16$ V; $\ce{Mg + 2Ag+ -> Mg^{2+} + 2Ag}$.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Nernst equation, Gibbs energy and equilibrium')}
${C(r`<p>A cell does not stay at $E^\circ$: concentrations change as it runs. The Nernst equation gives the potential at any composition, and links it to the Gibbs energy and to the equilibrium constant. At equilibrium ($Q=K$) the cell is flat: $E=0$ and $\Delta G=0$.</p>`)}
${grid(3,
  F('Nernst (cell)', r`$E=E^\circ-\dfrac{0.0591}{n}\log Q$`, r`$298$ K; general: $E=E^\circ-\dfrac{RT}{nF}\ln Q$, with $2.303RT/F=0.0591$ V; $n$ from the balanced equation, solids and water $=1$ in $Q$`),
  F('Half cell', r`$E=E^\circ-\dfrac{0.0591}{n}\log\dfrac{1}{[\ce{M^{n+}}]}$`, r`for $\ce{M^{n+} + ne- -> M}$; the hydrogen electrode: $E=-0.0591\,pH$ at $1$ bar`),
  F('Concentration cell', r`$E=\dfrac{0.0591}{n}\log\dfrac{C_{cathode}}{C_{anode}}$`, r`same electrode, two concentrations; $E^\circ=0$; the more dilute half is the anode`))}
${grid(3,
  F('Gibbs energy', r`$\Delta G=-nFE,\quad \Delta G^\circ=-nFE^\circ$`, r`$F=96500$ C mol$^{-1}$; $\Delta G$ in J per mole of reaction as written`),
  F('Equilibrium constant', r`$\log K=\dfrac{nE^\circ}{0.0591}$`, r`$E^\circ=0.0591$ V with $n=1$ gives $K=10$; $\Delta G^\circ=-RT\ln K=-nFE^\circ$`),
  F(r`Non-additive $E^\circ$`, r`$E^\circ_3=\dfrac{n_1E^\circ_1+n_2E^\circ_2}{n_3}$`, r`add the $\Delta G^\circ$ values, not the potentials; $\ce{Fe^{3+}/Fe}$ from $0.77$ and $-0.44$: $-0.04$ V`))}
${grid(2,
  box('trap', 'Trap', r`<p>Take $n$ from the <b>balanced overall reaction</b> and write $Q$ with the products on top. The potentials of the two half cells are subtracted, never added, and never doubled when the equation is doubled. For $\ce{Mg | Mg^{2+} || Ag+ | Ag}$: $E=E^\circ-\dfrac{0.0591}{2}\log\dfrac{[\ce{Mg^{2+}}]}{[\ce{Ag+}]^2}$.</p>`),
  QC(r`$E^\circ_{cell}=1.10$ V for $\ce{Zn + Cu^{2+} -> Zn^{2+} + Cu}$. Find $\Delta G^\circ$ and $K$; and $E$ for $[\ce{Zn^{2+}}]=0.1$, $[\ce{Cu^{2+}}]=0.01$ M.`, r`$\Delta G^\circ=-2\times96500\times1.10=-212$ kJ; $\log K=\dfrac{2.20}{0.0591}=37.2$, $K\approx10^{37}$; $E=1.10-0.02955\log10=1.07$ V.`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Conductance of electrolytic solutions')}
${C(r`<ul class="cl">
<li><b>Metallic</b> conduction is by electrons and falls as temperature rises; <b>electrolytic</b> conduction is by ions and <b>rises</b> with temperature (ions move faster, viscosity falls).</li>
<li>On <b>dilution</b>, conductivity $\kappa$ falls (fewer ions per unit volume) but molar conductivity $\Lambda_m$ rises (more dissociation for a weak electrolyte, less ionic drag for a strong one).</li>
</ul>`)}
${grid(3,
  F('Conductance, conductivity', r`$G=\dfrac1R,\quad \kappa=G\,\dfrac lA=G\,G^*$`, r`$G$ in S, cell constant $G^*=l/A$ in cm$^{-1}$; $\kappa$ in S cm$^{-1}$`),
  F('Molar conductivity', r`$\Lambda_m=\dfrac{\kappa\times1000}{M}$`, r`$\kappa$ in S cm$^{-1}$, $M$ in mol L$^{-1}$, $\Lambda_m$ in S cm$^2$ mol$^{-1}$; SI: $\kappa/c$ with $c$ in mol m$^{-3}$`),
  F('Kohlrausch’s law', r`$\Lambda_m^\circ=\nu_+\lambda_+^\circ+\nu_-\lambda_-^\circ$`, r`at infinite dilution each ion contributes independently; e.g. $\ce{MX}$ with $57$ and $73$: $130$`))}
${SPLIT(G.lambdaRoot, [PTS('Two kinds of curve', [
    r`<b>Strong electrolyte</b> (KCl): a nearly straight line, $\Lambda_m=\Lambda_m^\circ-A\sqrt c$ (Debye-Hückel-Onsager); extrapolate to $\sqrt c=0$ to read $\Lambda_m^\circ$.`,
    r`<b>Weak electrolyte</b> (acetic acid): very steep rise at low concentration; it cannot be extrapolated, so find $\Lambda_m^\circ$ from Kohlrausch's law.`,
    r`The unusual mobility of $\ce{H+}$ and $\ce{OH-}$ in water (proton hopping, Grotthuss mechanism) makes acids and bases the best conductors.`])].join(''), 96)}
${grid(2,
  F('Weak electrolyte', r`$\alpha=\dfrac{\Lambda_m}{\Lambda_m^\circ},\quad K_a=\dfrac{c\alpha^2}{1-\alpha}$`, r`conductance gives the degree of ionisation and then the acid constant`),
  F(r`$\Lambda_m^\circ$ of a weak acid`, r`$\Lambda^\circ(\ce{CH3COOH})=\Lambda^\circ(\ce{CH3COONa})+\Lambda^\circ(\ce{HCl})-\Lambda^\circ(\ce{NaCl})$`, r`$91.0+426.2-126.5=390.7$ S cm$^2$ mol$^{-1}$ (NCERT values)`))}
${T('What changes on dilution', ['Quantity', 'Strong electrolyte', 'Weak electrolyte'], [
  [r`conductivity $\kappa$`, 'falls (fewer ions per volume)', 'falls'],
  [r`molar conductivity $\Lambda_m$`, r`rises slowly (less ionic attraction), towards $\Lambda_m^\circ$`, r`rises steeply ($\alpha$ increases)`],
  [r`degree of ionisation $\alpha$`, 'already $1$', r`rises; $\alpha=\Lambda_m/\Lambda_m^\circ$`],
  [r`$K_a$`, 'not applicable', 'constant (depends on $T$ only)']])}
${grid(2,
  box('trap', 'Trap', r`<p>$\Lambda_m=\kappa\times1000/M$ needs $\kappa$ in S cm$^{-1}$; mixing metres and centimetres costs a factor of $100$ per length. The cell constant is found with a solution of known $\kappa$ ($0.1$ M $\ce{KCl}$), $G^*=\kappa R$.</p>`),
  QC(r`A cell of constant $1.29$ cm$^{-1}$ reads $100$ $\Omega$ for $0.1$ M $\ce{KCl}$. $\kappa$ and $\Lambda_m$?`, r`$\kappa=\dfrac{1.29}{100}=0.0129$ S cm$^{-1}$; $\Lambda_m=\dfrac{0.0129\times1000}{0.1}=129$ S cm$^2$ mol$^{-1}$.`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Electrolysis, batteries and corrosion')}
${SPLIT(G.electrolysis, [DEF('Electrolytic cell', r`A cell in which an external source drives a non-spontaneous reaction. The polarity is the reverse of a galvanic cell: the <b>cathode is negative</b> (reduction) and the <b>anode is positive</b> (oxidation); electrons are pushed from the battery to the cathode. The applied voltage must exceed the cell's own $E$.`),
  F('Faraday’s first law', r`$m=\dfrac{M\,I\,t}{n\,F}=Z\,I\,t$`, r`$Q=It$; $Z$ = electrochemical equivalent; $F=96500$ C mol$^{-1}$ (one mole of electrons)`),
  F('Faraday’s second law', r`$\dfrac{m_1}{E_1}=\dfrac{m_2}{E_2}$`, r`same charge through cells in series; $E=M/n$ is the equivalent mass`)].join(''), 96)}
${T('Products of electrolysis', ['Electrolyte (electrodes)', 'Cathode', 'Anode'], [
  [r`molten $\ce{NaCl}$`, r`$\ce{Na}$`, r`$\ce{Cl2}$`],
  [r`concentrated aqueous $\ce{NaCl}$ (brine)`, r`$\ce{H2}$ (and $\ce{NaOH}$ left)`, r`$\ce{Cl2}$ (water would give $\ce{O2}$; chlorine wins by overpotential)`],
  [r`dilute $\ce{H2SO4}$ (Pt)`, r`$\ce{H2}$`, r`$\ce{O2}$`],
  [r`concentrated $\ce{H2SO4}$`, r`$\ce{H2}$`, r`$\ce{S2O8^{2-}}$ (peroxodisulphate)`],
  [r`$\ce{CuSO4}$ (inert electrodes)`, r`$\ce{Cu}$`, r`$\ce{O2}$ (solution turns acidic)`],
  [r`$\ce{CuSO4}$ (copper electrodes)`, r`$\ce{Cu}$ deposits`, r`$\ce{Cu}$ dissolves (refining)`],
  [r`water, dilute $\ce{Na2SO4}$`, r`$\ce{H2}$`, r`$\ce{O2}$`]])}
${grid(2,
  PTS('Charge to product, in steps', [
    r`Charge $Q=It$ (coulombs); moles of electrons $=Q/F$.`,
    r`Moles of product $=$ moles of electrons $/\,n$ (electrons per formula); mass $=$ moles $\times M$.`,
    r`$1$ F liberates $11.2$ L $\ce{H2}$, $5.6$ L $\ce{O2}$, $11.2$ L $\ce{Cl2}$ at STP; $1$ A for $1$ h is $3600$ C $=0.0373$ F.`]),
  box('why', 'Why it works', r`<p>The ion that is easiest to discharge at each electrode wins. In water, $\ce{H2O}$ can also be reduced or oxidised; ions of metals above $\ce{H2}$ on the series (Na, K, Ca, Al) stay in solution and $\ce{H2}$ forms instead. Overpotential explains why $\ce{Cl-}$ beats water at the anode in brine.</p>`))}
${T('Batteries and fuel cells', ['Cell', 'Anode (oxidation)', 'Cathode (reduction)'], [
  ['Daniell', r`$\ce{Zn -> Zn^{2+} + 2e-}$`, r`$\ce{Cu^{2+} + 2e- -> Cu}$`],
  ['dry (Leclanché)', r`$\ce{Zn -> Zn^{2+} + 2e-}$`, r`$\ce{MnO2}$ with $\ce{NH4+}$ reduced to $\ce{MnO(OH)}$ and $\ce{NH3}$`],
  ['mercury', r`$\ce{Zn(Hg) + 2OH- -> ZnO + H2O + 2e-}$`, r`$\ce{HgO + H2O + 2e- -> Hg + 2OH-}$`],
  ['lead storage', r`$\ce{Pb + SO4^{2-} -> PbSO4 + 2e-}$`, r`$\ce{PbO2 + SO4^{2-} + 4H+ + 2e- -> PbSO4 + 2H2O}$`],
  [r`$\ce{H2}$-$\ce{O2}$ fuel cell`, r`$\ce{2H2 + 4OH- -> 4H2O + 4e-}$`, r`$\ce{O2 + 2H2O + 4e- -> 4OH-}$`]])}
${PTS('Notes on each cell', [
  r`<b>Primary</b> cells (dry, mercury) cannot be recharged; <b>secondary</b> cells (lead storage, Ni-Cd) can, by reversing the reaction with an external current.`,
  r`Dry cell: about $1.5$ V, falls with use. Mercury cell: $1.35$ V and constant, because no ion in the electrolyte changes in the overall reaction ($\ce{Zn + HgO -> ZnO + Hg}$); watches and hearing aids.`,
  r`Lead storage: overall $\ce{Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O}$; the $\ce{H2SO4}$ (about $38\%$) is used up on discharge, so its density falls and shows the state of charge.`,
  r`Fuel cell: overall $\ce{2H2 + O2 -> 2H2O}$, $E^\circ=1.23$ V; reactants are fed in continuously, no storage, efficiency about $70\%$; used on the Apollo missions.`])}
${SPLIT(G.fuelCell_s, [PTS('Corrosion of iron', [
    r`An electrochemical process: anode $\ce{Fe -> Fe^{2+} + 2e-}$; cathode $\ce{O2 + 4H+ + 4e- -> 2H2O}$; then $\ce{Fe^{2+}}$ oxidises to rust, $\ce{Fe2O3.xH2O}$.`,
    r`It needs both water and oxygen, and is quicker in acidic or salty water.`,
    r`Prevention: paint, galvanising (zinc coat, which protects even when scratched), sacrificial anodes of $\ce{Mg}$ or $\ce{Zn}$, tin plating (only while intact).`])].join(''), 62)}
${grid(2,
  NOTE(r`<p>Corrosion and Faraday's laws may fall outside the recalled syllabus list for the current session; they are included because past papers test electrolysis. Secondary cells are rechargeable (lead storage, Ni-Cd); primary cells are not.</p>`),
  QC(r`Mass of copper deposited by $2$ A for $30$ min ($M=63.5$)?`, r`$Q=3600$ C; $m=\dfrac{63.5\times3600}{2\times96500}=1.18$ g.`))}`

// ------------------------------------------------------------ 7
const s7 = r`${h3(7, 'Worked examples')}
${grid(2,
  ex(r`Moles of $\ce{H+}$`, r`<p>Moles of $\ce{H+}$ needed by $1$ mol $\ce{MnO4-}$ to oxidise oxalate to $\ce{CO2}$?</p>`, r`$\ce{2MnO4- + 5C2O4^{2-} + 16H+ -> 2Mn^{2+} + 10CO2 + 8H2O}$: $16/2=8$`),
  ex('Disproportionation', r`<p>Which are disproportionations: (1) $\ce{2Cu+ -> Cu^{2+} + Cu}$ (2) $\ce{3MnO4^{2-} + 4H+ -> 2MnO4- + MnO2 + 2H2O}$ (3) $\ce{2KMnO4 -> K2MnO4 + MnO2 + O2}$?</p>`, r`(1) Cu: $+1\to+2,0$ yes. (2) Mn: $+6\to+7,+4$ yes. (3) Mn $+7\to+6,+4$ and O is oxidised: Mn is only reduced; not a disproportionation of one element`))}
${grid(2,
  ex('Nernst', r`<p>$E$ of $\ce{Zn | Zn^{2+}(0.01) || Cu^{2+}(1.0) | Cu}$?</p>`, r`$E=1.10-\dfrac{0.0591}{2}\log\dfrac{0.01}{1.0}=1.10+0.0591=1.159$ V`),
  ex('Hydrogen electrode', r`<p>Potential of a hydrogen electrode at pH $4$, $p_{\ce{H2}}=1$ bar?</p>`, r`$E=-0.0591\times4=-0.236$ V`))}
${grid(2,
  ex('Concentration cell', r`<p>$\ce{Cu}$ electrodes in $0.1$ M and $0.001$ M $\ce{Cu^{2+}}$. EMF?</p>`, r`$E=\dfrac{0.0591}{2}\log\dfrac{0.1}{0.001}=0.0591$ V (the dilute side is the anode)`),
  ex('Weak acid', r`<p>$0.001$ M acetic acid has $\Lambda_m=41$ S cm$^2$ mol$^{-1}$ ($\Lambda_m^\circ=390.7$). $\alpha$ and $K_a$?</p>`, r`$\alpha=\dfrac{41}{390.7}=0.105$; $K_a=\dfrac{c\alpha^2}{1-\alpha}=\dfrac{0.001\times0.0110}{0.895}=1.2\times10^{-5}$`))}
${grid(2,
  ex('Faraday', r`<p>Silver deposited by $9650$ C through $\ce{AgNO3}$ ($M=108$)?</p>`, r`$\dfrac{9650}{96500}=0.1$ mol $\ce{e-}$, $0.1$ mol $\ce{Ag}$ $=10.8$ g`),
  ex('Series cells', r`<p>The same current deposits $1.08$ g of $\ce{Ag}$ and some $\ce{Cu}$ ($63.5$, $\ce{Cu^{2+}}$). Mass of $\ce{Cu}$?</p>`, r`$\dfrac{m_{Cu}}{31.75}=\dfrac{1.08}{108}$, $m_{Cu}=0.3175$ g`))}
${grid(2,
  ex(r`Non-additive $E^\circ$`, r`<p>$E^\circ(\ce{Fe^{3+}/Fe^{2+}})=0.77$ and $E^\circ(\ce{Fe^{2+}/Fe})=-0.44$ V. $E^\circ(\ce{Fe^{3+}/Fe})$?</p>`, r`$\dfrac{1(0.77)+2(-0.44)}{3}=-0.037$ V`),
  ex('Oxidation number', r`<p>Average oxidation number of Fe in $\ce{Fe3O4}$ and of S in $\ce{S4O6^{2-}}$?</p>`, r`$\ce{Fe}$: $\dfrac83$; $\ce{S}$: $\dfrac{-2+12}{4}=+2.5$`))}

${h3(8, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Both potentials as reduction potentials? $n$ from the balanced equation? Is it a galvanic cell (cathode $+$) or electrolytic (cathode $-$)? Units of $\kappa$ and $M$?</p>`)}
<ul class="check">
  <li>Oxidation is loss, reduction gain; $\sum$ oxidation numbers = charge; disproportionation needs an intermediate state; $n_f$ of $\ce{KMnO4}$ is $5,3,1$, of $\ce{K2Cr2O7}$ $6$; $N_1V_1=N_2V_2$.</li>
  <li>$E^\circ_{cell}=E^\circ_{cathode}-E^\circ_{anode}$; positive is spontaneous; $E=E^\circ-\dfrac{0.0591}{n}\log Q$; $\Delta G=-nFE$; $\log K=nE^\circ/0.0591$.</li>
  <li>Concentration cell $E=\dfrac{0.0591}{n}\log(C_c/C_a)$; hydrogen electrode $-0.0591\,pH$; $E_3^\circ=(n_1E_1+n_2E_2)/n_3$.</li>
  <li>$\kappa=G\,G^*$; $\Lambda_m=1000\kappa/M$; $\Lambda_m^\circ=\nu_+\lambda_+^\circ+\nu_-\lambda_-^\circ$; $\alpha=\Lambda_m/\Lambda_m^\circ$; $\kappa$ falls and $\Lambda_m$ rises on dilution.</li>
  <li>$m=MIt/nF$; $1$ F $=96500$ C; same charge: $m\propto$ equivalent mass; brine gives $\ce{H2}$ and $\ce{Cl2}$; dilute $\ce{H2SO4}$ gives $\ce{H2}$ and $\ce{O2}$.</li>
  <li>Lead storage: $\ce{Pb}$ anode, $\ce{PbO2}$ cathode, $\ce{PbSO4}$ both; fuel cell $\ce{2H2 + O2 -> 2H2O}$; rust needs $\ce{O2}$ and water.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}${s7}`, { title: 'Redox Reactions & Electrochemistry', meta })
