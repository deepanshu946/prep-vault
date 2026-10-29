// JEE Main Chemistry, Metallurgy, Polymers and Chemistry in Everyday Life (with environmental chemistry): long concept sheet. Build: node tools/notes/build_sheet.mjs chem/polymers-everyday --dpi 70
// Sources: Opus brief chem/polymers-everyday.md + NCERT XII (General Principles of Isolation of Elements, Polymers, Chemistry in Everyday Life) and XI Environmental Chemistry; polymer structures drawn with tools/notes/molfig.py (mols/polymers-everyday.json); metallurgy figures by a Haiku agent (checked); equations balanced with chemcheck.py.
// Left off (brief marks `verify`): these topics are outside the reduced 2026 unit list (the brief shows almost no recent questions), so this sheet is a compact reference; blast-furnace temperatures are approximate; the washerwoman anecdote for froth flotation is omitted; surface-chemistry items that older papers filed here belong to a removed unit and are not included.
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-polymers-everyday.mjs'
import * as M from './figs/chem-polymers-everyday-mols.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'The remaining NCERT chapters: how metals are extracted and refined (ores, concentration, roasting, the blast furnace, the Ellingham diagram, aluminium, copper, zinc), polymers and their monomers, the chemistry of drugs, soaps and food additives, and the environment (smog, ozone, greenhouse gases, water quality). Each idea is explained first, then the reactions and tables.',
  refs: ['NCERT XII · General Principles and Processes of Isolation of Elements', 'NCERT XII · Polymers', 'NCERT XII · Chemistry in Everyday Life', 'NCERT XI · Environmental Chemistry'],
  scope: 'ores and their treatment, calcination, roasting, reduction, Ellingham diagram, extraction of Fe, Cu, Zn, Al, refining methods, alloys · classification of polymers, addition and condensation polymers, rubber, molecular mass of polymers, biodegradable polymers · drugs, antacids, analgesics, antibiotics, sweeteners, preservatives, soaps and detergents · atmospheric pollution, ozone, greenhouse effect, water pollution.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Metallurgy: from ore to metal')}
${G.metallurgyFlow_w}
${T('Common ores', ['Metal', 'Ore', 'Formula (type)'], [
  ['iron', 'haematite; magnetite; siderite; iron pyrites', r`$\ce{Fe2O3}$; $\ce{Fe3O4}$ (oxides); $\ce{FeCO3}$ (carbonate); $\ce{FeS2}$ (sulphide)`],
  ['aluminium', 'bauxite; cryolite', r`$\ce{AlO_x(OH)_{3-2x}}$ ($0\lt x\lt1$); $\ce{Na3AlF6}$ (fluoride)`],
  ['copper', 'copper pyrites; malachite; cuprite', r`$\ce{CuFeS2}$; $\ce{CuCO3.Cu(OH)2}$; $\ce{Cu2O}$`],
  ['zinc', 'zinc blende; calamine', r`$\ce{ZnS}$; $\ce{ZnCO3}$`],
  ['lead; calcium', 'galena; fluorspar', r`$\ce{PbS}$; $\ce{CaF2}$`]])}
${T('Steps and reactions', ['Step', 'Method, with equations'], [
  ['concentration', r`hydraulic washing (gravity), magnetic separation, <b>froth flotation</b> for sulphide ores (pine oil frother, xanthate collector; NaCN depresses ZnS when separating PbS from ZnS), <b>leaching</b>: Bayer process for bauxite $\ce{Al2O3 + 2NaOH + 3H2O -> 2Na[Al(OH)4]}$, then $\ce{2Na[Al(OH)4] + 2CO2 -> 2Al(OH)3 + 2NaHCO3}$, ignition to $\ce{Al2O3}$ (about $1470$ K); cyanide leaching of Au and Ag`],
  ['calcination', r`heating without air (carbonates, hydrates): $\ce{ZnCO3 -> ZnO + CO2}$; $\ce{CaCO3 -> CaO + CO2}$`],
  ['roasting', r`heating in excess air (sulphides): $\ce{2ZnS + 3O2 -> 2ZnO + 2SO2}$; $\ce{2PbS + 3O2 -> 2PbO + 2SO2}$; $\ce{2Cu2S + 3O2 -> 2Cu2O + 2SO2}$`],
  ['reduction by carbon', r`$\ce{ZnO + C -> Zn + CO}$ (coke; NCERT writes $673$ K, the Ellingham crossing for $\ce{ZnO}$ is near $1250$ K); $\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$`],
  ['thermite', r`$\ce{Fe2O3 + 2Al -> Al2O3 + 2Fe}$ (aluminium as reducing agent, for welding)`],
  ['self-reduction (Cu)', r`$\ce{2Cu2O + Cu2S -> 6Cu + SO2}$ gives blister copper; iron removed as slag $\ce{FeO + SiO2 -> FeSiO3}$`],
  ['electrolysis (Al)', r`Hall-Héroult: $\ce{Al2O3}$ in molten cryolite with $\ce{CaF2}$ (lowers the melting point and raises conductivity); carbon anodes burn: overall $\ce{2Al2O3 + 3C -> 4Al + 3CO2}$`]])}
${SPLIT(G.blastFurnace, [PTS('Iron: the blast furnace', [
    r`Charge: ore ($\ce{Fe2O3}$), coke and limestone (flux). Reduction by CO rising from below: $\ce{3Fe2O3 + CO -> 2Fe3O4 + CO2}$, $\ce{Fe3O4 + CO -> 3FeO + CO2}$, $\ce{FeO + CO -> Fe + CO2}$ (overall $\ce{Fe2O3 + 3CO -> 2Fe + 3CO2}$).`,
    r`$\ce{CaCO3 -> CaO + CO2}$; the flux removes silica as slag: $\ce{CaO + SiO2 -> CaSiO3}$ (floats on the iron). At the bottom $\ce{C + O2 -> CO2}$ and $\ce{CO2 + C -> 2CO}$ generate the reducing gas.`,
    r`Pig iron about $4\%$ C, cast iron about $3\%$, wrought iron (purest, about $0.2\%$ C); steel is iron with controlled carbon and other metals.`])].join(''), 96)}
${SPLIT(G.ellingham, [DEF('Ellingham diagram', r`A plot of $\Delta G^\circ$ of formation of oxides (per mole of $\ce{O2}$) against $T$ ($\Delta G^\circ=\Delta H^\circ-T\Delta S^\circ$). Most metal-oxide lines slope up (the gas $\ce{O2}$ is consumed, $\Delta S\lt0$). A reducing agent can reduce an oxide when its own line lies <b>below</b> that of the oxide at that temperature: carbon forms CO with a line sloping <b>down</b> ($\Delta S\gt0$), so above a certain temperature carbon reduces many oxides ($\ce{ZnO}$ above about $1250$ K, $\ce{FeO}$ above about $1000$ K). $\ce{Al2O3}$ and $\ce{MgO}$ lines stay below, so they are reduced by electrolysis. $\ce{CO}$ is a better reductant at low $T$, carbon at high $T$.`)].join(''), 96)}
${T('Refining and alloys', ['Method', 'Used for'], [
  ['distillation', 'low-boiling metals: Zn, Hg'],
  ['liquation', 'low-melting metals: Sn, Pb'],
  ['electrolytic refining', 'Cu, Zn, Al (impure metal anode, pure cathode)'],
  ['zone refining', 'ultra-pure semiconductors: Si, Ge, Ga, In'],
  ['vapour-phase', r`Mond: $\ce{Ni + 4CO -> Ni(CO)4}$ ($330$ to $350$ K) then $\ce{Ni(CO)4 -> Ni + 4CO}$ ($450$ to $470$ K); van Arkel: $\ce{Zr + 2I2 -> ZrI4}$, decomposed on a hot W filament $\ce{ZrI4 -> Zr + 2I2}$ (Zr, Ti)`],
  ['chromatography', 'trace elements, small quantities'],
  ['alloys', r`duralumin (Al, Cu, Mg, Mn; aircraft), brass (Cu-Zn), bronze (Cu-Sn), stainless steel (Fe-Cr-Ni), misch metal (lanthanoids about $95\%$ + Fe; lighter flints)`]])}
${grid(2,
  box('trap', 'Trap', r`<p>Calcination is heating without (or limited) air; roasting is heating in excess air. Haematite is an <b>oxide</b> ore, not a carbonate. Cryolite and fluorspar are fluoride ores. Sulphide ores are concentrated by froth flotation, then roasted; carbonates are calcined.</p>`),
  QC(r`Mass of Al from $1$ hour of electrolysis at $1000$ A ($M=27$, $n=3$, $F=96500$)?`, r`$m=\dfrac{ItM}{nF}=\dfrac{1000\times3600\times27}{3\times96500}=336$ g.`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Polymers')}
${C(r`<ul class="cl">
<li>A <b>polymer</b> is a very large molecule made by joining many small <b>monomers</b>. By source: natural (starch, cellulose, proteins, natural rubber), semi-synthetic (cellulose acetate), synthetic. By structure: linear, branched, cross-linked. By mode of formation: <b>addition</b> (monomers with a C=C add without loss of atoms: chain-growth, free radical or ionic, e.g. polythene) or <b>condensation</b> (step-growth, with loss of a small molecule such as $\ce{H2O}$, e.g. nylon). By forces: <b>elastomers</b> (weak forces, rubber), <b>fibres</b> (strong H bonds or dipole forces, nylon, terylene), <b>thermoplastics</b> (soften on heating: PE, PVC, PS), <b>thermosetting</b> (cross-linked, cannot be remoulded: Bakelite, melamine-formaldehyde).</li>
</ul>`)}
${M.addition_w}
${M.condensation_w}
${T('Summary of monomers', ['Polymer', 'Monomer(s)', 'Type'], [
  ['polythene (LDPE / HDPE)', 'ethene', r`addition; LDPE: free radical, high $p$, branched; HDPE: Ziegler-Natta, linear`],
  ['PVC; Teflon; orlon', r`$\ce{CH2=CHCl}$; $\ce{CF2=CF2}$; $\ce{CH2=CHCN}$`, 'addition'],
  ['polystyrene', 'styrene', 'addition'],
  ['natural rubber', 'isoprene (2-methylbuta-1,3-diene), cis-1,4-polyisoprene (gutta-percha is trans)', 'addition, elastomer'],
  ['neoprene; Buna-S; Buna-N', 'chloroprene; butadiene + styrene; butadiene + acrylonitrile', 'addition (copolymers for Buna)'],
  ['nylon-6,6; nylon-6', 'hexamethylenediamine + adipic acid; caprolactam', 'condensation / ring-opening polyamides'],
  ['terylene (dacron); glyptal', 'ethylene glycol + terephthalic acid; ethylene glycol + phthalic acid', 'condensation polyesters'],
  ['Bakelite; melamine-formaldehyde', 'phenol + HCHO; melamine + HCHO', 'condensation, thermosetting'],
  ['PHBV; nylon-2-nylon-6', '3-hydroxybutanoic + 3-hydroxypentanoic acid; glycine + amino-caproic acid', 'biodegradable condensation polymers']])}
${VS({ title: 'Rubber', items: [
      r`<b>Natural rubber</b>: cis-1,4-polyisoprene, soft and sticky, weak forces.`,
      r`<b>Vulcanisation</b>: heating with sulphur ($373$ to $415$ K) creates $\ce{S}$ cross-links: harder, stronger, less sticky, elastic over a wider temperature range.`,
      r`<b>Synthetic</b>: neoprene (oil-resistant), Buna-S, Buna-N.`] },
    { title: 'Molecular mass', items: [
      r`$\bar M_n=\dfrac{\sum N_iM_i}{\sum N_i}$, $\bar M_w=\dfrac{\sum N_iM_i^2}{\sum N_iM_i}$.`,
      r`$PDI=\bar M_w/\bar M_n\ge1$ ($=1$ for monodisperse natural polymers such as proteins); $DP=\bar M_n/M_{\text{repeat}}$.`,
      r`Example: $100$ chains of $10^4$ and $200$ of $3\times10^4$: $\bar M_n=23\,333$, $\bar M_w=27\,143$, $PDI=1.16$.`] })}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Chemistry in everyday life')}
${T('Drugs and their classes', ['Class', 'Examples and use'], [
  ['antacids', r`$\ce{NaHCO3}$, $\ce{Mg(OH)2}$, $\ce{Al(OH)3}$; H$_2$-receptor blockers cimetidine, ranitidine (reduce acid secretion)`],
  ['antihistamines', 'brompheniramine, terfenadine (act on the histamine receptors of allergy, do not affect acid secretion)'],
  ['tranquilisers', 'equanil (meprobamate), chlordiazepoxide, barbiturates (veronal, luminal, seconal); antidepressants iproniazid, phenelzine'],
  ['analgesics', 'non-narcotic: aspirin, paracetamol; narcotic: morphine, codeine, heroin'],
  ['antibiotics', 'bactericidal: penicillin, aminoglycosides, ofloxacin; bacteriostatic: erythromycin, tetracycline, chloramphenicol; narrow spectrum: penicillin G; broad: chloramphenicol, ampicillin, amoxycillin'],
  ['antiseptics and disinfectants', r`antiseptics (on living tissue): Dettol (chloroxylenol + terpineol), bithionol, iodoform, $0.2\%$ phenol; disinfectants (on objects): $1\%$ phenol, chlorine $0.2$ to $0.4$ ppm in water, low-concentration $\ce{SO2}$`],
  ['antifertility', 'norethindrone, ethynylestradiol (novestrol)']])}
${T('Food, soaps and detergents', ['Item', 'Facts'], [
  ['artificial sweeteners (sucrose = 1)', 'saccharin $550$, aspartame $100$ (unstable at cooking temperature, not for cooked food), sucralose $600$, alitame $2000$'],
  ['preservatives and antioxidants', 'sodium benzoate, salts of sorbic and propanoic acids; antioxidants BHT and BHA'],
  ['soaps', 'sodium or potassium salts of long-chain fatty acids (saponification of fats with NaOH); not effective in hard water (Ca and Mg salts precipitate)'],
  ['detergents', 'anionic (sodium dodecylbenzenesulphonate, sodium lauryl sulphate), cationic (cetyltrimethylammonium bromide: germicidal, hair conditioners), non-ionic (polyethylene glycol stearate); <b>branched-chain</b> detergents are non-biodegradable (pollution), linear ones biodegradable']])}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Environmental chemistry')}
${T('Atmosphere and pollution', ['Topic', 'Facts'], [
  ['atmosphere', 'troposphere $0$ to $10$ km (weather, clouds); stratosphere $10$ to $50$ km (ozone layer)'],
  ['classical smog', r`$\ce{SO2}$ + smoke + fog; cool, humid; <b>reducing</b>`],
  ['photochemical smog', r`$\ce{NO2}$, $\ce{O3}$, PAN, hydrocarbons, aldehydes; warm, sunny; <b>oxidising</b>`],
  ['ozone depletion', r`CFCs release $\ce{Cl.}$ in the stratosphere: $\ce{Cl. + O3 -> ClO. + O2}$, $\ce{ClO. + O -> Cl. + O2}$ (a chain); the ozone hole over Antarctica`],
  ['greenhouse gases', r`$\ce{CO2}$, $\ce{CH4}$, $\ce{N2O}$, CFCs, $\ce{O3}$, $\ce{H2O}$ vapour; global warming`],
  ['acid rain', r`pH below $5.6$ (normal rain is about $5.6$ from dissolved $\ce{CO2}$); $\ce{SO2}$ and $\ce{NO_x}$; damages marble ($\ce{CaCO3}$, Taj Mahal)`],
  ['water: BOD', r`clean water $\lt5$ ppm, highly polluted $\gt17$ ppm; eutrophication from phosphates and nitrates`],
  ['drinking water limits (NCERT)', r`$\ce{F-}$ about $1$ ppm (above $2$ ppm mottling of teeth), Pb $50$ ppb, $\ce{SO4^{2-}}$ $500$ ppm, $\ce{NO3-}$ $50$ ppm, Cu $3$ ppm, Fe $0.2$ ppm, Zn $5$ ppm, Cd $0.005$ ppm, Mn $0.05$ ppm, Al $0.2$ ppm`]])}
${grid(2,
  F('Parts per million', r`$\text{ppm}=\dfrac{\text{mass of solute}}{\text{mass of solution}}\times10^6$`, r`$1$ ppm $=1$ mg per litre of a dilute aqueous solution`),
  box('key', 'Key idea', r`<p>The same reasoning links the three topics: metallurgy rests on $\Delta G^\circ=\Delta H^\circ-T\Delta S^\circ$ and electrolysis ($m=ItM/nF$), polymers on the functional groups of the monomers (C=C for addition; $\ce{-COOH}$ with $\ce{-NH2}$ or $\ce{-OH}$ for condensation), and drug and environmental facts on the properties already met in the other sheets.</p>`))}`

// ------------------------------------------------------------ 5
const s5 = r`${h3(5, 'Worked examples')}
${grid(2,
  ex('Identify the monomer', r`<p>Monomers of nylon-6,6, nylon-6, terylene and Bakelite.</p>`, r`hexamethylenediamine + adipic acid; caprolactam; ethylene glycol + terephthalic acid; phenol + formaldehyde`),
  ex('Which step', r`<p>Which treatment for galena ($\ce{PbS}$), calamine ($\ce{ZnCO3}$) and bauxite?</p>`, r`galena: froth flotation, then roasting; calamine: calcination to $\ce{ZnO}$, then reduction with carbon; bauxite: leaching (Bayer), then electrolysis`))}
${grid(2,
  ex('Average masses', r`<p>$N_1=100$ chains of $M_1=10^4$ and $N_2=200$ of $M_2=3\times10^4$. $\bar M_n$, $\bar M_w$, PDI?</p>`, r`$\bar M_n=\dfrac{10^6+6\times10^6}{300}=2.33\times10^4$; $\bar M_w=\dfrac{10^{10}+1.8\times10^{11}}{7\times10^6}=2.71\times10^4$; PDI $=1.16$`),
  ex('Degree of polymerisation', r`<p>A polyethene sample has $\bar M_n=14\,000$. DP?</p>`, r`repeat unit $\ce{-CH2CH2-}=28$: $DP=14000/28=500$`))}
${grid(2,
  ex('Ellingham reasoning', r`<p>Why is carbon unable to reduce $\ce{Al2O3}$ but able to reduce $\ce{ZnO}$?</p>`, r`the $\ce{Al2O3}$ line lies far below the $\ce{C\to CO}$ line at any usable temperature, the $\ce{ZnO}$ line crosses it near $1250$ K, above which carbon reduces it`),
  ex('Soaps and detergents', r`<p>Why is a detergent with a branched chain a pollutant?</p>`, r`bacteria cannot degrade the branched chain, so foam persists in rivers; linear detergents are biodegradable`))}

${h3(6, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Ore type decides the steps: sulphide (flotation, roast), carbonate (calcine), oxide (reduce); leaching for Al and Au. For polymers: addition (C=C) or condensation (loss of small molecule)?</p>`)}
<ul class="check">
  <li>Calcination (no air; carbonates) vs roasting (air; sulphides); flotation for sulphides; Bayer for bauxite; Hall-Héroult (cryolite + $\ce{CaF2}$, $\ce{C}$ anode); blast furnace (CO reduction, $\ce{CaO}$ flux, slag); self-reduction of Cu; thermite.</li>
  <li>Refining: distillation (Zn, Hg), liquation (Sn), electrolytic (Cu, Zn, Al), zone (Si, Ge), Mond (Ni), van Arkel (Zr, Ti); Ellingham: oxide reduced where the reductant's line is below it; $m=ItM/nF$.</li>
  <li>Polymers: addition (PE, PVC, Teflon, orlon, PS, rubber, neoprene, Buna), condensation (nylon-6,6 from diamine + diacid; nylon-6 from caprolactam; terylene; Bakelite thermosetting; glyptal; PHBV, nylon-2-nylon-6 biodegradable); vulcanisation with sulphur.</li>
  <li>Drugs: antacids (ranitidine blocks H$_2$), antihistamines, tranquilisers, analgesics (aspirin non-narcotic), antibiotics (bactericidal vs bacteriostatic), antiseptic vs disinfectant, sweeteners (aspartame not for cooking), detergents (branched are non-biodegradable).</li>
  <li>Environment: classical smog reducing ($\ce{SO2}$), photochemical oxidising ($\ce{NO2}$, $\ce{O3}$, PAN); CFCs and ozone; greenhouse gases; acid rain pH below $5.6$; BOD $\lt5$ clean, $\gt17$ polluted.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}${s5}`, { title: 'Metallurgy, Polymers & Everyday Chemistry', meta })
