// JEE Main Chemistry, Purification and Characterisation of Organic Compounds: long concept sheet. Build: node tools/notes/build_sheet.mjs chem/purification-characterisation --dpi 70
// Sources: Opus brief chem/purification-characterisation.md + NCERT XI Organic Chemistry (purification, qualitative and quantitative analysis); apparatus figures by a Haiku agent (checked); numbers recomputed in Python.
// Left off (brief marks `verify`): boiling points quoted as examples (chloroform 334 K, aniline 457 K, acetone 329 K, methanol 338 K) are recalled; ammonium phosphomolybdate molar mass taken as 1877 (NCERT).
import { C, F, T, box, grid, h3 } from '../base.mjs'
import { paginate } from '../autopage.mjs'
import { DEF, STEPS, DERIVE, VS, FIGROW, SPLIT, PTS, WHY, MEM, CHK, LINK, NOTE, QC } from '../blocks.mjs'
import * as G from './figs/chem-purification-characterisation.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'How an organic compound is purified (sublimation, crystallisation, distillation in its three forms, extraction, chromatography) and how it is identified and its formula found: Lassaigne’s test for N, S, halogens and P, and the quantitative methods of Liebig, Dumas, Kjeldahl and Carius with the percentage formulas. Each idea is explained first, then the formulas and the worked numericals.',
  refs: ['NCERT XI · Organic Chemistry: Some Basic Principles and Techniques'],
  scope: 'sublimation, crystallisation, distillation (simple, fractional, reduced pressure, steam), differential extraction, chromatography (column, TLC, paper) · detection of C, H, N, S, halogens, P (Lassaigne’s test) · estimation of C, H (Liebig), N (Dumas, Kjeldahl), halogens, S, P (Carius), O by difference · empirical and molecular formula.',
}

// ------------------------------------------------------------ 1
const s1 = r`${h3(1, 'Methods of purification')}
${C(r`<p>A compound is judged pure by a <b>sharp melting point</b> (solid), a sharp <b>boiling point</b> (liquid) or a <b>single spot</b> on a TLC plate. The method is chosen from the property that differs between the compound and its impurities: volatility, solubility, adsorption.</p>`)}
${T('Techniques: principle and examples', ['Technique', 'Principle and when it is used', 'Example'], [
  ['sublimation', 'a solid passes to vapour without melting; separates a sublimable solid from a non-sublimable one', 'camphor, naphthalene, anthracene, benzoic acid'],
  ['crystallisation', r`different solubility at high and low temperature; charcoal removes coloured impurities; fractional crystallisation separates two compounds of different solubility`, 'sugar, impure solids'],
  ['simple distillation', 'volatile liquid from a non-volatile impurity, or liquids whose boiling points differ by a lot', r`chloroform (334 K) and aniline (457 K)`],
  ['fractional distillation', 'liquids with close boiling points: a fractionating column gives many vaporisation-condensation steps', r`acetone (329 K) and methanol (338 K); crude oil fractions`],
  ['distillation under reduced pressure', 'a liquid that decomposes at or below its normal boiling point; lower pressure lowers the boiling point', 'glycerol from spent lye (soap industry)'],
  ['steam distillation', r`a steam-volatile, <b>water-immiscible</b> liquid (or solid); boils below $373$ K because $p_{org}+p_{\ce{H2O}}=P_{atm}$`, r`aniline, essential oils, turpentine; $o$-nitrophenol from $p$-nitrophenol`],
  ['differential extraction', 'different solubility in two immiscible solvents (water and ether); repeated extraction is more efficient', 'organic compound from an aqueous solution with ether'],
  ['chromatography', 'different adsorption on a stationary phase (column, TLC: silica, alumina) or partition (paper)', 'mixtures of dyes, amino acids, purity checks']])}
${SPLIT(G.tlc_s, [DEF('Retardation factor', r`$R_f=\dfrac{\text{distance moved by the substance from the base line}}{\text{distance moved by the solvent front}}$, always $0\lt R_f\lt1$, with no unit; it is constant for a given compound, solvent and adsorbent. On silica (a polar stationary phase) the <b>less polar</b> compound moves further (higher $R_f$): alkenes $\gt$ alcohols. Colourless spots are seen under UV (fluorescent plate), with iodine vapour (brown) or a reagent (ninhydrin for amino acids).`),
  box('key', 'Key idea', r`<p>Steam distillation works when the liquid is immiscible with water and steam-volatile: the total vapour pressure is the sum of the two, so the mixture boils below $373$ K without decomposition. In fractional distillation the vapour that reaches the top of the column is richer in the lower-boiling liquid.</p>`)].join(''), 62)}
${FIGROW(G.steam, G.fractional_s)}
${grid(2,
  F('Steam distillation ratio', r`$\dfrac{m_{org}}{m_{\ce{H2O}}}=\dfrac{p_{org}\,M_{org}}{p_{\ce{H2O}}\,M_{\ce{H2O}}}$`, r`from Dalton's law: the moles in the distillate are proportional to the vapour pressures`),
  QC(r`Which method for: glycerol, aniline from water, a mixture of acetone ($329$ K) and methanol ($338$ K), $o$- and $p$-nitrophenol?`, r`Reduced-pressure distillation; steam distillation; fractional distillation; steam distillation (only the ortho isomer, with the intramolecular H bond, is volatile).`))}`

// ------------------------------------------------------------ 2
const s2 = r`${h3(2, 'Qualitative analysis: detecting the elements')}
${C(r`<ul class="cl">
<li><b>Carbon and hydrogen</b>: heat the compound with dry $\ce{CuO}$; carbon is oxidised to $\ce{CO2}$ ($\ce{C + 2CuO -> 2Cu + CO2}$, turning lime water milky: $\ce{Ca(OH)2 + CO2 -> CaCO3 + H2O}$) and hydrogen to water ($\ce{2H + CuO -> Cu + H2O}$, turning anhydrous $\ce{CuSO4}$ blue: $\ce{CuSO4 + 5H2O -> CuSO4.5H2O}$).</li>
<li><b>Lassaigne's test</b> (sodium fusion extract, SFE): fusing with sodium converts the covalent elements into ionic sodium salts, $\ce{Na + C + N -> NaCN}$, $\ce{2Na + S -> Na2S}$, $\ce{Na + X -> NaX}$ (with N and S together $\ce{Na + C + N + S -> NaSCN}$); the fused mass is boiled with water and filtered.</li>
</ul>`)}
${G.lassaigne_w}
${T('Lassaigne tests in detail', ['Element', 'Test on the SFE', 'Observation and chemistry'], [
  ['nitrogen', r`boil with $\ce{FeSO4}$ + NaOH, then acidify with conc. $\ce{H2SO4}$`, r`Prussian blue: $\ce{6CN- + Fe^{2+} -> [Fe(CN)6]^{4-}}$; $\ce{3[Fe(CN)6]^{4-} + 4Fe^{3+} -> Fe4[Fe(CN)6]3}$ (some $\ce{Fe^{2+}}$ is oxidised by air)`],
  ['sulphur', 'acetic acid + lead acetate', r`black $\ce{PbS}$: $\ce{S^{2-} + Pb^{2+} -> PbS}$`],
  ['sulphur', 'sodium nitroprusside', r`violet: $\ce{S^{2-} + [Fe(CN)5NO]^{2-} -> [Fe(CN)5NOS]^{4-}}$`],
  ['nitrogen and sulphur together', r`$\ce{FeCl3}$`, r`blood red $[\ce{Fe(SCN)}]^{2+}$ (from $\ce{NaSCN}$; no Prussian blue; excess sodium decomposes $\ce{NaSCN}$ to $\ce{NaCN}$ and $\ce{Na2S}$)`],
  ['halogens', r`boil with conc. $\ce{HNO3}$ (destroys $\ce{CN-}$ and $\ce{S^{2-}}$, which would also precipitate with $\ce{Ag+}$), then $\ce{AgNO3}$`, r`AgCl white (soluble in $\ce{NH3}$ solution); AgBr pale yellow (sparingly soluble); AgI yellow (insoluble)`],
  ['phosphorus', r`oxidise to phosphate by fusion with $\ce{Na2O2}$, boil with conc. $\ce{HNO3}$ + ammonium molybdate`, r`yellow precipitate of ammonium phosphomolybdate $(\ce{NH4})_3\ce{PO4}\cdot12\ce{MoO3}$`]])}
${grid(2,
  box('trap', 'Trap', r`<p>Compounds that lose their nitrogen as $\ce{N2}$ on fusion (hydrazine, some diazonium salts) or have no carbon ($\ce{NH2NH2}$) do not give the N test. Heating the SFE with $\ce{HNO3}$ before $\ce{AgNO3}$ removes $\ce{CN-}$/$\ce{S^{2-}}$, it does not oxidise halides. The Beilstein green-flame test for halogens also gives false positives (urea, thiourea). With too little sodium and both N and S present you get blood red, not Prussian blue.</p>`),
  QC(r`A compound gives a blood-red colour with $\ce{FeCl3}$ in Lassaigne's test. Which elements are present?`, r`Both N and S (as $\ce{NaSCN}$ in the extract); also carbon.`))}`

// ------------------------------------------------------------ 3
const s3 = r`${h3(3, 'Quantitative analysis and the formula')}
${G.liebig_w}
${grid(3,
  F('% carbon (Liebig)', r`$\%\text{C}=\dfrac{12}{44}\times\dfrac{m_{\ce{CO2}}}{m}\times100$`, r`$\ce{CO2}$ absorbed in KOH; compound burnt in $\ce{O2}$ over $\ce{CuO}$`),
  F('% hydrogen (Liebig)', r`$\%\text{H}=\dfrac{2}{18}\times\dfrac{m_{\ce{H2O}}}{m}\times100$`, r`water absorbed in anhydrous $\ce{CaCl2}$`),
  F('% oxygen', r`$\%\text{O}=100-\sum(\text{other }\%)$`, r`oxygen is found by difference (or by a direct method)`))}
${grid(2,
  F('% nitrogen, Dumas', r`$\%\text{N}=\dfrac{28}{22400}\times\dfrac{V_0}{m}\times100$`, r`$V_0$ mL of $\ce{N2}$ at STP; over aqueous KOH: $V_0=\dfrac{(P-p_{aq})VT_0}{P_0T}$ (subtract the aqueous tension); $m$ in g`),
  F('% nitrogen, Kjeldahl', r`$\%\text{N}=\dfrac{1.4\times N_{acid}\times V_{acid}}{m}$`, r`$V$ in mL of acid neutralised by $\ce{NH3}$ (acid taken minus the back-titrated excess); $N=2M$ for $\ce{H2SO4}$`))}
${SPLIT(G.kjeldahl, [PTS('Kjeldahl in three steps', [
  r`<b>Digestion</b>: heat with conc. $\ce{H2SO4}$ ($+\ce{K2SO4}$, $\ce{CuSO4}$): nitrogen becomes $(\ce{NH4})_2\ce{SO4}$.`,
  r`<b>Release</b>: boil with excess NaOH: $\ce{(NH4)2SO4 + 2NaOH -> Na2SO4 + 2NH3 + 2H2O}$.`,
  r`<b>Absorb and titrate</b>: $\ce{NH3}$ into a known excess of standard acid; titrate the unused acid with NaOH; milli-equivalents of acid used $=$ milli-equivalents of $\ce{NH3}$.`])].join(''), 96)}
${T('Other percentage formulas', ['Element', 'Formula', 'Precipitate (molar mass)'], [
  ['halogen (Carius)', r`$\%\text{X}=\dfrac{A_X}{M_{AgX}}\times\dfrac{m_{AgX}}{m}\times100$`, r`AgCl $143.5$, AgBr $188$, AgI $235$`],
  ['sulphur (Carius)', r`$\%\text{S}=\dfrac{32}{233}\times\dfrac{m_{BaSO_4}}{m}\times100$`, r`$\ce{BaSO4}$ $233$ (S oxidised to $\ce{H2SO4}$ by fuming $\ce{HNO3}$, then $\ce{BaCl2}$)`],
  ['phosphorus', r`$\%\text{P}=\dfrac{62}{222}\times\dfrac{m_{Mg_2P_2O_7}}{m}\times100$` + ' or ' + r`$\dfrac{31}{1877}\times\dfrac{m_{(NH_4)_3PO_4.12MoO_3}}{m}\times100$`, r`$\ce{Mg2P2O7}$ $222$; ammonium phosphomolybdate $1877$`],
  ['empirical formula', r`mole ratio $=\dfrac{\%}{A}$, divide by the smallest, multiply to clear fractions`, r`molecular formula $=n\times$ empirical, $n=\dfrac{M}{M_{EF}}$, $M=2\times$ vapour density`]])}
${grid(2,
  box('why', 'Why it works', r`<p>Kjeldahl digestion (conc. $\ce{H2SO4}$ with $\ce{K2SO4}$ to raise the boiling point and $\ce{CuSO4}$ catalyst) turns N into $(\ce{NH4})_2\ce{SO4}$; NaOH liberates $\ce{NH3}$, which is absorbed in a known excess of acid. It fails for <b>nitro, azo</b> and ring-nitrogen compounds (pyridine), whose N does not become $\ce{(NH4)2SO4}$; Dumas works for all nitrogen compounds.</p>`),
  QC(r`In Kjeldahl's method $0.5$ g of compound liberates $\ce{NH3}$ neutralising $30$ mL of $0.1$ M $\ce{H2SO4}$. %N?`, r`$N=0.2$ N: $\dfrac{1.4\times0.2\times30}{0.5}=16.8\%$.`))}`

// ------------------------------------------------------------ 4
const s4 = r`${h3(4, 'Worked examples')}
${grid(2,
  ex('Liebig to formula', r`<p>$0.3$ g of an organic compound gives $0.44$ g $\ce{CO2}$ and $0.18$ g $\ce{H2O}$. Empirical formula?</p>`, r`%C $=\dfrac{12}{44}\times\dfrac{0.44}{0.3}\times100=40$; %H $=\dfrac{2}{18}\times\dfrac{0.18}{0.3}\times100=6.67$; %O $=53.3$; ratio $3.33:6.67:3.33=1:2:1$: $\ce{CH2O}$`),
  ex('Dumas', r`<p>$0.30$ g gives $50$ mL of $\ce{N2}$ at $300$ K and $715$ mm Hg (aqueous tension $15$ mm). %N?</p>`, r`$V_0=\dfrac{(715-15)\times50\times273}{760\times300}=41.9$ mL; $\%\text{N}=\dfrac{28\times41.9}{22400\times0.30}\times100=17.5$`))}
${grid(2,
  ex('Carius sulphur', r`<p>$160$ mg of a compound gives $466$ mg $\ce{BaSO4}$. %S?</p>`, r`$\dfrac{32}{233}\times\dfrac{466}{160}\times100=40\%$ ($2$ mmol S)`),
  ex('Carius bromine', r`<p>$0.15$ g of a bromo compound gives $0.20$ g AgBr. %Br?</p>`, r`$\dfrac{80}{188}\times\dfrac{0.20}{0.15}\times100=56.7\%$`))}
${grid(2,
  ex('Rf value', r`<p>A spot moves $3.2$ cm while the solvent front moves $8.0$ cm. $R_f$?</p>`, r`$\dfrac{3.2}{8.0}=0.40$ (no unit)`),
  ex('Choose the method', r`<p>Separate: sugar and common salt (crude); a mixture of chloroform and aniline; camphor from sand; acetone and methanol.</p>`, r`crystallisation from a solvent; simple distillation (large b.p. gap); sublimation; fractional distillation`))}

${h3(5, 'Last-minute checklist')}
${box('key', 'Before you answer', r`<p>Which property differs: volatility (distillation), solubility (crystallisation, extraction), adsorption (chromatography), ability to sublime? In a percentage problem: which precipitate, which molar mass?</p>`)}
<ul class="check">
  <li>Sublimation (camphor, naphthalene), crystallisation, simple, fractional, reduced-pressure (glycerol) and steam distillation (aniline, $o$-nitrophenol); chromatography: adsorption (column, TLC) or partition (paper); $R_f=a/b\lt1$.</li>
  <li>Lassaigne: Prussian blue (N), black PbS or violet nitroprusside (S), blood red (N + S), AgCl white, AgBr pale yellow, AgI yellow (halogens, after $\ce{HNO3}$), yellow phosphomolybdate (P).</li>
  <li>%C $=\frac{12}{44}\frac{m_{CO_2}}m100$; %H $=\frac2{18}\frac{m_{H_2O}}m100$; Dumas %N $=\frac{28V_0}{22400m}100$; Kjeldahl %N $=\frac{1.4NV}m$ (not for nitro, azo, ring N); Carius: AgX (143.5, 188, 235), $\ce{BaSO4}$ (233), $\ce{Mg2P2O7}$ (222).</li>
  <li>Empirical formula from % by moles; $M=2\times$ vapour density; oxygen by difference.</li>
</ul>
{{CTA}}`

export const content = await paginate(`{{HEADER}}${s1}${s2}${s3}${s4}`, { title: 'Purification & Characterisation of Organic Compounds', meta })
