// JEE Main Chemistry, Practical Chemistry: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/practical-chemistry --dpi 70
// Sources: Opus brief chem/practical-chemistry.md + NCERT Chemistry Laboratory Manual; figures by a Haiku agent (checked); equations balanced with chemcheck.py; numbers recomputed in Python.
// Left off (brief marks `verify`): borax-bead colours for Ni and Mn are given as the usual oxidising-flame values (checked), the sodium nitroprusside test for ketones, and whether (NH4)2S is counted as yellow in the key of the 2025 PYQ.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-practical-chemistry.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'What the laboratory part of the syllabus asks: volumetric analysis (KMnO$_4$ against oxalic acid and Mohr’s salt, standards and indicators), the systematic analysis of salts (anion tests, the cation groups and why the reagents are used, confirmatory tests, flame and borax-bead tests), tests for organic functional groups, standard preparations (Mohr’s salt, alum, acetanilide, iodoform) and the small physical experiments. Each idea is explained first, then the tests tabulated with their colours.',
  refs: ['NCERT · Chemistry Laboratory Manual'],
  scope: 'volumetric analysis, primary standards, indicators · systematic analysis: anions and cations (groups 0 to VI), flame and borax-bead tests · functional-group tests · preparation of Mohr’s salt, potash alum, acetanilide, p-nitroacetanilide, aniline yellow, iodoform · enthalpy of solution and neutralisation · colloids · chemical kinetics (iodine clock).',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Volumetric analysis')}
${SPLIT(G.titration_s, [C(r`<ul class="cl">
<li>A <b>titration</b> measures the volume of a solution of known concentration (<b>standard</b>) needed to react completely with a measured volume of the unknown. A <b>primary standard</b> is pure, stable, non-hygroscopic and of known formula: oxalic acid dihydrate, Mohr's salt, potassium hydrogen phthalate (KHP), $\ce{Na2CO3}$, $\ce{K2Cr2O7}$. $\ce{NaOH}$ (hygroscopic, absorbs $\ce{CO2}$) and $\ce{KMnO4}$ (slowly decomposes) are <b>secondary</b> standards and must be standardised.</li>
<li>$\ce{KMnO4}$ is a <b>self-indicator</b> (the first permanent pale pink is the end point). It is acidified with dilute $\ce{H2SO4}$ only: $\ce{HCl}$ is oxidised to $\ce{Cl2}$ and $\ce{HNO3}$ is itself an oxidant. Oxalic acid is titrated warm ($60$ to $70^\circ$C); Mohr's salt at room temperature.</li>
</ul>`)].join(''), 62)}
${grid(2,
  F('Equivalence', r`$N_1V_1=N_2V_2,\quad M_1V_1n_1=M_2V_2n_2$`, r`$n$-factors: $\ce{KMnO4}$ (acid) $5$; oxalic acid, oxalate $2$; $\ce{Fe^{2+}}$ (Mohr's salt) $1$; $\ce{K2Cr2O7}$ (acid) $6$; NaOH $1$; $\ce{H2SO4}$ $2$`),
  PTS('Reactions behind the titrations', [
    r`Oxalate: $\ce{2MnO4- + 5C2O4^{2-} + 16H+ -> 2Mn^{2+} + 10CO2 + 8H2O}$, mole ratio $2:5$; the $\ce{Mn^{2+}}$ formed catalyses it (slow start, then fast).`,
    r`Mohr's salt: $\ce{MnO4- + 5Fe^{2+} + 8H+ -> Mn^{2+} + 5Fe^{3+} + 4H2O}$, mole ratio $1:5$.`]))}
${T('Molar masses and indicators', ['Item', 'Value or choice'], [
  [r`oxalic acid dihydrate $\ce{H2C2O4.2H2O}$`, r`$126$ g mol$^{-1}$ (primary standard)`],
  [r`Mohr's salt $\ce{FeSO4.(NH4)2SO4.6H2O}$`, r`$392$ g mol$^{-1}$`],
  [r`$\ce{KMnO4}$; potash alum $\ce{K2SO4.Al2(SO4)3.24H2O}$`, r`$158$; $948$ g mol$^{-1}$`],
  ['indicators', r`strong acid/strong base: either; weak acid/strong base: phenolphthalein ($8.3$ to $10$, colourless to pink); strong acid/weak base: methyl orange ($3.1$ to $4.4$, red to yellow); weak/weak: no sharp end point; KHP with NaOH: phenolphthalein`]])}
${grid(2,
  box('trap', 'Trap', r`<p>Never acidify permanganate with $\ce{HCl}$ or $\ce{HNO3}$. Oxalic acid and Mohr's salt are primary standards; NaOH and $\ce{KMnO4}$ are not. Mohr's salt is preferred to ferrous sulphate because it is not oxidised in air (the double salt is stable) and is not efflorescent.</p>`),
  QC(r`$20$ mL of $0.05$ M $\ce{KMnO4}$ titrates $25$ mL of oxalic acid solution. Its molarity, and the mass of oxalic acid dihydrate in $250$ mL of this solution?`, r`$M=\dfrac52\times\dfrac{0.05\times20}{25}=0.10$ M; $0.10\times0.25\times126=3.15$ g.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Salt analysis: anions')}
${T('Anion tests', ['Anion', 'Preliminary test (acid)', 'Confirmatory test'], [
  [r`$\ce{CO3^{2-}}$`, r`dil. $\ce{H2SO4}$: brisk effervescence of $\ce{CO2}$, lime water turns milky`, r`$\ce{Ca(OH)2 + CO2 -> CaCO3 + H2O}$`],
  [r`$\ce{S^{2-}}$`, r`dil. $\ce{H2SO4}$: $\ce{H2S}$ (rotten eggs), lead-acetate paper turns black`, 'sodium nitroprusside: violet/purple (alkaline solution)'],
  [r`$\ce{Cl-}$`, r`conc. $\ce{H2SO4}$: $\ce{HCl}$, white fumes with $\ce{NH3}$`, r`$\ce{AgNO3}$: AgCl white, soluble in $\ce{NH4OH}$; chromyl chloride test: orange-red vapour (with $\ce{K2Cr2O7}$ + conc. $\ce{H2SO4}$), yellow $\ce{PbCrO4}$ with lead acetate`],
  [r`$\ce{Br-}$`, r`conc. $\ce{H2SO4}$: red-brown $\ce{Br2}$ vapour`, r`AgBr pale yellow, partly soluble in $\ce{NH4OH}$; layer test: orange-brown in $\ce{CCl4}$ with $\ce{Cl2}$ water`],
  [r`$\ce{I-}$`, r`conc. $\ce{H2SO4}$: violet $\ce{I2}$ vapour`, r`AgI yellow, insoluble in $\ce{NH4OH}$; layer test: violet`],
  [r`$\ce{NO3-}$`, r`conc. $\ce{H2SO4}$ + Cu turnings: brown $\ce{NO2}$`, 'brown ring test'],
  [r`$\ce{SO4^{2-}}$`, 'no gas with dilute or conc. acid', r`$\ce{BaCl2}$: $\ce{BaSO4}$ white, insoluble in conc. HCl; lead acetate: $\ce{PbSO4}$ white`]])}
${SPLIT(G.brownRing_s, [DEF('Brown ring test for nitrate', r`Add freshly prepared $\ce{FeSO4}$ to the solution, then run conc. $\ce{H2SO4}$ down the side of the test tube: a brown ring forms at the junction. $\ce{NO3- + 3Fe^{2+} + 4H+ -> NO + 3Fe^{3+} + 2H2O}$; $\ce{[Fe(H2O)6]^{2+} + NO -> [Fe(H2O)5(NO)]^{2+} + H2O}$ (the brown ring). Bromides and iodides interfere (they give $\ce{Br2}$ and $\ce{I2}$ with conc. $\ce{H2SO4}$) and must be removed first.`),
  PTS('Facts on conc. H₂SO₄ tests', [
    r`Heating a halide, nitrate or $\ce{CaF2}$ with conc. $\ce{H2SO4}$: $\ce{NaBr}$ gives brown $\ce{Br2}$, $\ce{NaNO3}$ gives brown $\ce{NO2}$, $\ce{KI}$ gives violet $\ce{I2}$, $\ce{NaCl}$ gives colourless $\ce{HCl}$, $\ce{CaF2}$ gives colourless $\ce{HF}$ (molar mass of $\ce{CaF2}$ is $78$).`,
    r`Chloride with $\ce{MnO2}$ and conc. $\ce{H2SO4}$ gives greenish-yellow $\ce{Cl2}$.`])].join(''), 62)}
${grid(2,
  box('why', 'Why it works', r`<p>The acid test releases the gas of a volatile or unstable acid ($\ce{CO2}$, $\ce{H2S}$) with dilute acid, and a halogen halide or its oxidation product ($\ce{Br2}$, $\ce{I2}$, $\ce{NO2}$) with concentrated sulphuric acid, an oxidising acid. Sulphate does not volatilise, so it needs a precipitation test.</p>`),
  QC(r`Which anion gives violet vapour with conc. $\ce{H2SO4}$ and a yellow, $\ce{NH4OH}$-insoluble silver salt?`, r`Iodide: violet $\ce{I2}$ vapour; AgI is yellow and insoluble in $\ce{NH4OH}$.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Salt analysis: cations')}
${G.cationFlow_w}
${T('Why the group reagents work', ['Step', 'Reason'], [
  [r`Group II: $\ce{H2S}$ in dilute HCl`, r`group II sulphides ($\ce{PbS}$, $\ce{CuS}$, $\ce{CdS}$, $\ce{Bi2S3}$, $\ce{As2S3}$) have very low $K_{sp}$; $\ce{H+}$ from HCl (common ion) suppresses $\ce{H2S}$ ionisation, so the small $[\ce{S^{2-}}]$ is just enough for group II only`],
  [r`Group IV: $\ce{H2S}$ in $\ce{NH4OH}$`, r`base removes $\ce{H+}$, raising $[\ce{S^{2-}}]$ enough for the higher-$K_{sp}$ sulphides ($\ce{ZnS}$, $\ce{NiS}$, $\ce{CoS}$, $\ce{MnS}$)`],
  [r`Group III: $\ce{NH4Cl}$ then $\ce{NH4OH}$`, r`$\ce{NH4+}$ (common ion) suppresses $\ce{NH4OH}$ ionisation, so $[\ce{OH-}]$ is low and only the very insoluble hydroxides ($\ce{Fe(OH)3}$, $\ce{Al(OH)3}$, $\ce{Cr(OH)3}$) precipitate, not $\ce{Zn}$, $\ce{Ni}$, $\ce{Mn}$, $\ce{Mg}$; conc. $\ce{HNO3}$ is boiled first to oxidise $\ce{Fe^{2+}}$ to $\ce{Fe^{3+}}$`],
  [r`Group V: $\ce{(NH4)2CO3}$`, r`carbonates of $\ce{Ba}$, $\ce{Sr}$, $\ce{Ca}$ are insoluble; $\ce{NH4Cl}$ keeps $\ce{Mg^{2+}}$ in solution`],
  ['rule behind all of it', r`a salt precipitates when the ionic product $Q\gt K_{sp}$`]])}
${T('Confirmatory tests for cations', ['Cation', 'Test and observation'], [
  [r`$\ce{NH4+}$`, r`warm with NaOH: $\ce{NH3}$ (white fumes with HCl); Nessler’s reagent ($\ce{K2[HgI4]}$, alkaline): brown precipitate`],
  [r`$\ce{Pb^{2+}}$`, r`$\ce{PbCl2}$ white, dissolves in hot water; $\ce{KI}$: yellow $\ce{PbI2}$ (golden spangles on cooling); $\ce{K2CrO4}$: yellow $\ce{PbCrO4}$`],
  [r`$\ce{Cu^{2+}}$`, r`excess $\ce{NH4OH}$: deep blue $\ce{[Cu(NH3)4]^{2+}}$; $\ce{K4[Fe(CN)6]}$ in acetic acid: chocolate-brown $\ce{Cu2[Fe(CN)6]}$`],
  [r`$\ce{Fe^{3+}}$`, r`$\ce{K4[Fe(CN)6]}$: Prussian blue $\ce{Fe4[Fe(CN)6]3}$; $\ce{KSCN}$: blood-red $\ce{[Fe(SCN)(H2O)5]^{2+}}$`],
  [r`$\ce{Al^{3+}}$`, r`$\ce{Al(OH)3}$ white, gelatinous, dissolves in NaOH (amphoteric); blue litmus + $\ce{NH4OH}$ gives a blue "lake"`],
  [r`$\ce{Zn^{2+}}$`, r`$\ce{ZnS}$ white; dissolves in NaOH (zincate); $\ce{K4[Fe(CN)6]}$: white/bluish-white precipitate`],
  [r`$\ce{Ni^{2+}}$`, r`dimethylglyoxime + $\ce{NH4OH}$: bright red (rosy) $\ce{Ni(dmg)2}$`],
  [r`$\ce{Ba^{2+}}$`, r`$\ce{K2CrO4}$ in acetic acid: yellow $\ce{BaCrO4}$; flame apple green`],
  [r`$\ce{Ca^{2+}}$`, r`$\ce{(NH4)2C2O4}$: white $\ce{CaC2O4}$; flame brick red`],
  [r`$\ce{Mg^{2+}}$`, r`$\ce{Na2HPO4}$ + $\ce{NH4OH}$: white crystalline $\ce{Mg(NH4)PO4}$`]])}
${T('Flame and borax-bead tests', ['Test', 'Observation'], [
  ['flame colours', r`Na golden yellow; K lilac (violet, through blue glass); Ca brick red; Sr crimson; Ba apple green; Cu blue-green; Zn, Co, Fe: no characteristic flame`],
  ['borax bead (oxidising flame)', r`Cu blue (cold); Fe yellow-brown; Cr green; Co deep blue; Mn violet (amethyst); Ni violet (hot) / reddish-brown (cold). $\ce{Na2B4O7 -> 2NaBO2 + B2O3}$, then $\ce{B2O3 + MO -> M(BO2)2}$ (metaborate)`],
  ['coloured sulphides', r`$\ce{As2S3}$, $\ce{CdS}$, $\ce{SnS2}$ yellow; $\ce{Sb2S3}$ orange; $\ce{MnS}$ buff or pink; $\ce{ZnS}$ white; $\ce{PbS}$, $\ce{CuS}$, $\ce{NiS}$, $\ce{CoS}$, $\ce{HgS}$ black`]])}
${grid(2,
  box('trap', 'Trap', r`<p>$\ce{Pb^{2+}}$ appears in both group I and group II ($\ce{PbCl2}$ is fairly soluble). $\ce{K4[Fe(CN)6]}$ gives characteristic precipitates with $\ce{Cu^{2+}}$ (brown), $\ce{Fe^{3+}}$ (blue) and $\ce{Zn^{2+}}$ (white): three. $\ce{AgBr}$ is only partly soluble in $\ce{NH4OH}$. Nessler’s reagent detects $\ce{NH3}$/$\ce{NH4+}$ only; dmg detects $\ce{Ni^{2+}}$ only.</p>`),
  QC(r`Why is $\ce{NH4Cl}$ added before $\ce{NH4OH}$ in group III, and why is $\ce{HCl}$ present for group II?`, r`Common-ion effect: $\ce{NH4+}$ lowers $[\ce{OH-}]$ so only the least soluble hydroxides precipitate; $\ce{H+}$ lowers $[\ce{S^{2-}}]$ so only the group II sulphides precipitate.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Tests for organic functional groups')}
${T('Functional-group tests', ['Group', 'Test and observation'], [
  ['unsaturation', r`$\ce{Br2}$/$\ce{CCl4}$ decolourised; cold dilute alkaline $\ce{KMnO4}$ (Baeyer) decolourised, brown $\ce{MnO2}$`],
  ['alcohol', r`Na metal gives $\ce{H2}$; ceric ammonium nitrate: red; Lucas reagent ($\ce{ZnCl2}$/HCl): $3^\circ$ turbid at once, $2^\circ$ in about $5$ min, $1^\circ$ none at room temperature`],
  ['phenol', r`neutral $\ce{FeCl3}$: violet/purple; $\ce{Br2}$ water: white precipitate (2,4,6-tribromophenol); Liebermann nitroso test`],
  ['aldehyde', r`2,4-DNP orange/yellow precipitate (also ketones); Tollens’: silver mirror; Fehling’s/Benedict’s: red $\ce{Cu2O}$ (aliphatic aldehydes only; benzaldehyde negative); Schiff’s: pink`],
  ['ketone', r`2,4-DNP positive; Tollens’ and Fehling’s negative; methyl ketones give the iodoform test`],
  ['carboxylic acid', r`$\ce{NaHCO3}$: brisk effervescence of $\ce{CO2}$; with ethanol and conc. $\ce{H2SO4}$ a fruity ester smell`],
  ['primary amine', r`carbylamine ($\ce{CHCl3}$ + KOH): foul isocyanide; aromatic $1^\circ$: diazotise at $273$ to $278$ K, then $\beta$-naphthol: orange-red dye; Hinsberg separates $1^\circ$, $2^\circ$, $3^\circ$`],
  ['nitro compound', r`reduce to the amine with $\ce{Sn/HCl}$, then diazotise and couple`],
  ['elements (N, S, X, P)', r`Lassaigne’s sodium fusion extract (see the Purification sheet)`]])}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Preparations and small experiments')}
${T('Standard preparations', ['Preparation', 'Method and the reason for the key reagent'], [
  ['Mohr’s salt', r`equimolar $\ce{FeSO4.7H2O}$ and $\ce{(NH4)2SO4}$ in water with <b>dilute $\ce{H2SO4}$</b> (prevents hydrolysis and oxidation of $\ce{Fe^{2+}}$); crystallise, do not overheat`],
  ['potash alum', r`$\ce{K2SO4}$ + $\ce{Al2(SO4)3}$ in water with dilute $\ce{H2SO4}$ (prevents hydrolysis of $\ce{Al2(SO4)3}$); crystallise`],
  ['acetanilide', r`$\ce{C6H5NH2 + (CH3CO)2O -> C6H5NHCOCH3 + CH3COOH}$ (glacial acetic acid; zinc dust prevents oxidation of aniline)`],
  ['p-nitroacetanilide', r`acetanilide + conc. $\ce{HNO3}$ + conc. $\ce{H2SO4}$ below $283$ K; $\ce{-NHCOCH3}$ is o/p-directing and moderates the ring; para is major`],
  ['aniline yellow', r`diazotise aniline ($\ce{NaNO2/HCl}$, $273$ to $278$ K) and couple with aniline: $p$-aminoazobenzene`],
  ['iodoform', r`$\ce{CH3COCH3 + 3I2 + 4NaOH -> CHI3 + CH3COONa + 3NaI + 3H2O}$ (or ethanol, or $\ce{KI}$ + $\ce{NaOCl}$); yellow crystals, antiseptic smell`]])}
${T('Physical experiments', ['Experiment', 'Facts'], [
  ['enthalpy of neutralisation', r`$q=(mc+C_{cal})\Delta T$, $\Delta H=-q/n$; strong acid + strong base $\approx-57.1$ kJ mol$^{-1}$ ($\ce{H+ + OH- -> H2O}$), less for weak acid or base (part of the heat ionises it)`],
  [r`enthalpy of solution of $\ce{CuSO4}$`, r`anhydrous $\ce{CuSO4}$ dissolves exothermically, $\ce{CuSO4.5H2O}$ endothermically; the difference is the enthalpy of hydration`],
  ['lyophilic sols', 'starch, gum, gelatin, egg albumin: warm with water; reversible and stable'],
  ['lyophobic sols', r`$\ce{Fe(OH)3}$: $\ce{FeCl3 + 3H2O -> Fe(OH)3 + 3HCl}$ in boiling water (hydrolysis); $\ce{As2S3}$: $\ce{As2O3 + 3H2S -> As2S3 + 3H2O}$ (double decomposition)`],
  ['kinetics (iodine clock)', r`$\ce{H2O2 + 2I- + 2H+ -> I2 + 2H2O}$; a fixed amount of thiosulphate and starch ($\ce{I2 + 2S2O3^{2-} -> 2I- + S4O6^{2-}}$): the time for the blue colour to appear gives the rate`]])}
${grid(2,
  F('Calorimetry', r`$\Delta T=\dfrac{n\,|\Delta H|}{m\,c}$`, r`$50$ mL $1$ M HCl + $50$ mL $1$ M NaOH: $n=0.05$, $q=2855$ J, $\Delta T=\dfrac{2855}{100\times4.18}=6.8$ K`),
  box('key', 'Key idea', r`<p>When a question asks "why is X added", the answer is nearly always one of: common-ion suppression (NH$_4$Cl, HCl), preventing hydrolysis (dilute H$_2$SO$_4$ in Mohr's salt and alum), or preventing oxidation (Zn dust, H$_2$SO$_4$).</p>`))}`

// ------------------------------------------------------------ 6
const s6 = r`${h3(6, 'Worked examples')}
${grid(2,
  ex('Titration', r`<p>$1.26$ g of impure oxalic acid dihydrate in $100$ mL; $10$ mL needs $20$ mL of $0.02$ M $\ce{KMnO4}$. Purity?</p>`, r`$20\times0.02=0.4$ mmol $\ce{MnO4-}\to1.0$ mmol oxalate in $10$ mL, $10$ mmol in $100$ mL $=1.26$ g: $100\%$ pure`),
  ex('Mohr’s salt', r`<p>Mass of Mohr's salt for $250$ mL of $0.05$ M, and the volume of $0.02$ M $\ce{KMnO4}$ needed by $25$ mL of it.</p>`, r`$392\times0.05\times0.25=4.9$ g; $25\times0.05=1.25$ mmol $\ce{Fe^{2+}}$ needs $0.25$ mmol $\ce{MnO4-}$: $\dfrac{0.25}{0.02}=12.5$ mL`))}
${grid(2,
  ex('Identify the salt', r`<p>A salt with dilute acid gives a colourless gas turning lime water milky; its solution gives a white precipitate with $\ce{BaCl2}$ soluble in HCl, and with $\ce{NH4OH}$ a white precipitate that dissolves in excess NaOH. Identify.</p>`, r`anion $\ce{CO3^{2-}}$ ($\ce{BaCO3}$ dissolves in HCl); cation $\ce{Al^{3+}}$ or $\ce{Zn^{2+}}$ (amphoteric hydroxide): e.g. zinc carbonate (aluminium carbonate does not exist in water)`),
  ex('Count ions', r`<p>How many of $\ce{Cu^{2+}}$, $\ce{Fe^{3+}}$, $\ce{Zn^{2+}}$, $\ce{Ba^{2+}}$, $\ce{Ni^{2+}}$ give a characteristic precipitate with $\ce{K4[Fe(CN)6]}$?</p>`, r`$\ce{Cu^{2+}}$ (brown), $\ce{Fe^{3+}}$ (blue), $\ce{Zn^{2+}}$ (white): $3$`))}
${grid(2,
  ex('Gas test', r`<p>A salt heated with NaOH gives a gas that forms white fumes with HCl and a brown precipitate with Nessler's reagent. Cation?</p>`, r`$\ce{NH4+}$ (the gas is $\ce{NH3}$)`),
  ex('Choice of indicator', r`<p>Indicator for $\ce{CH3COOH}$ + NaOH, and for $\ce{HCl}$ + $\ce{NH4OH}$?</p>`, r`phenolphthalein (equivalence point above $7$); methyl orange (below $7$)`))}

${h3(7, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Gas or precipitate? Colour? Dilute or concentrated acid? Which group reagent separated it? For a titration: which n-factor and which acid medium?</p>`)}
<ul class="check">
  <li>Titration: $N_1V_1=N_2V_2$; $\ce{KMnO4}$ (5), oxalate (2), $\ce{Fe^{2+}}$ (1); acidify with dilute $\ce{H2SO4}$ only; self-indicator; primary standards: oxalic acid, Mohr's salt, KHP, $\ce{Na2CO3}$.</li>
  <li>Anions: $\ce{CO3^{2-}}$ ($\ce{CO2}$), $\ce{S^{2-}}$ ($\ce{H2S}$, nitroprusside violet), $\ce{Cl-}$ (HCl, AgCl white, chromyl chloride), $\ce{Br-}$ (brown $\ce{Br2}$, AgBr pale yellow), $\ce{I-}$ (violet, AgI yellow), $\ce{NO3-}$ (brown ring), $\ce{SO4^{2-}}$ ($\ce{BaSO4}$).</li>
  <li>Cations: 0 $\ce{NH4+}$ (NaOH, Nessler), I $\ce{Pb^{2+}}$ (HCl), II $\ce{Cu^{2+}}$/$\ce{Pb^{2+}}$ ($\ce{H2S}$/HCl), III $\ce{Al^{3+}}$/$\ce{Fe^{3+}}$ ($\ce{NH4Cl}$ + $\ce{NH4OH}$), IV $\ce{Zn^{2+}}$/$\ce{Ni^{2+}}$ ($\ce{H2S}$/$\ce{NH4OH}$), V $\ce{Ba^{2+}}$/$\ce{Ca^{2+}}$ (carbonate), VI $\ce{Mg^{2+}}$; dmg for Ni, $\ce{KSCN}$ for Fe.</li>
  <li>Organic: Lucas (3° fast), $\ce{FeCl3}$ violet (phenol), Tollens' and Schiff's (aldehyde), Fehling's (aliphatic aldehyde only), 2,4-DNP (carbonyl), iodoform (methyl ketone), $\ce{NaHCO3}$ (acid), carbylamine ($1^\circ$ amine).</li>
  <li>"Why added": common ion (NH$_4$Cl, HCl), prevent hydrolysis or oxidation (dilute $\ce{H2SO4}$, Zn); neutralisation $\approx-57$ kJ mol$^{-1}$.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}${s6}`, { title: 'Practical Chemistry', meta })
