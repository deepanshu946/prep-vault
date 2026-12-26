// GATE XL0 Chemistry Ch 08: Organic Chemistry: Structure & Mechanisms
// Build and lint: node tools/notes/build_sheet.mjs chem/organic-basics --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/chem-organic-basics.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Core organic chemistry for GATE XL0: electronic effects (I, M/R, H), acidity/basicity, reactive intermediates, stereochemistry (R/S, E/Z, conformations, meso), Hückel aromaticity, SN1/SN2/NGP/E1/E2/E1cB, alkene additions, and electrophilic aromatic substitution.',
  refs: ['GATE XL0 · Chemistry (Compulsory)', 'Organic Structure & Mechanisms · 29 PYQs (2016–2026)'],
  scope: 'electronic effects · pKa & basicity · intermediates · R/S, E/Z & conformers · aromaticity · SN1/SN2/NGP & E1/E2/E1cB · addition · EAS.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', '29 PYQs (2016–2026) — highest-yield XL0 organic unit'],
  ['PYQ Split', 'Sub/Elim 12 · Stereo 9 · Elec. 3 · EAS 3 · Arom. 1 · Add. 1'],
  ['Format', '17 MCQ · 7 NAT · 5 MSQ'],
  ['Syllabus', 'GATE XL0 Compulsory Chemistry'],
])}
${MAP('Big-Picture Concept Map', G.conceptMap, 'Electronic effects stabilize intermediates; stereochemistry and aromaticity govern mechanism selectivity.')}

${h3(1, 'Electronic Effects, Acidity (pKa) & Basicity')}
${C(r`<p>Organic reactivity is controlled by permanent electron displacement — <b>inductive (I)</b> through $\sigma$-bonds (falls off rapidly past $C_3$), <b>resonance/mesomeric (M/R)</b> through conjugated $\pi$-systems (distance-independent), and <b>hyperconjugation (H)</b> ($\sigma\to\pi^*$ or $\sigma\to p$ overlap).</p>`)}
${MATRIX('Comparing Electronic Effects',
  ['Effect', 'Mechanism', 'Key Groups / Examples', 'Distance'],
  [
    ['<b>+I / −I</b>', r`$\sigma$-bond electronegativity polarization`, r`+I: $-\text{O}^-,\ -\text{CMe}_3,\ -\text{Me}$; −I: $-\text{NR}_3^+,\ -\text{NO}_2,\ -\text{CN},\ -\text{CF}_3,\ -\text{X}$`, r`Dies by $\sim C_3$`],
    ['<b>+M / −M</b>', r`Delocalization of lone pairs or $\pi$-electrons`, r`+M: $-\text{O}^-,\ -\text{NH}_2,\ -\text{OH},\ -\text{OR},\ -\text{X}$; −M: $-\text{NO}_2,\ -\text{CN},\ -\text{CHO},\ -\text{COR},\ -\text{CO}_2\text{H}$`, r`Conjugated chain`],
    ['<b>Hyperconj. (H)</b>', r`$\sigma(\text{C–H})\to p/\pi^*$ overlap (no-bond resonance)`, r`More $\alpha$-H $\implies$ more stable alkene, radical, or carbocation ($3^\circ \gt 2^\circ \gt 1^\circ$)`, r`$\alpha$-position only`],
    ['<b>Ortho Effect</b>', r`Steric inhibition of resonance (SIR) in benzoic acids`, r`<i>o</i>-substituted benzoic acids are stronger acids than <i>m</i>/<i>p</i> isomers`, r`<i>o</i>-position`],
  ],
)}
${bento(
  span(12, F('Acidity Order & pKa Anchor Values', r`$\mathrm{RSO_3H}\,(-7) \gt \mathrm{RCO_2H}\,(4.8) \gt \mathrm{ArOH}\,(10) \gt \mathrm{H_2O}\,(15.7)$<br>$\gt \mathrm{ROH}\,(16\text{–}18) \gt \mathrm{RC{\equiv}CH}\,(25) \gt \mathrm{NH_3}\,(38) \gt \mathrm{RH}\,(50)$`, r`stronger acid $\iff$ lower $\mathrm{p}K_a$ $\iff$ more stable conjugate base $\mathrm{A^-}$`)),
  span(12, F('Amine Basicity in Aqueous Solution', r`$2^\circ \gt 1^\circ \gt 3^\circ \gt \mathrm{NH_3}$ (Me) &nbsp;|&nbsp; $2^\circ \gt 3^\circ \gt 1^\circ \gt \mathrm{NH_3}$ (Et)`, r`gas phase: $3^\circ \gt 2^\circ \gt 1^\circ \gt \mathrm{NH_3}$; solvation flips order in water`)),
)}
${box('trap', 'Trap — Halogens & Acidity/Basicity', r`<p>Halogens on benzene are <b>−I &gt; +M</b> overall (deactivating in EAS), yet remain <b><i>ortho/para</i>-directing</b> via +M stabilization of the $\sigma$-complex. In phenols, −I/−M groups (especially <i>o/p</i> $-\text{NO}_2$) sharply lower $\mathrm{p}K_a$ (picric acid $\mathrm{p}K_a \approx 0.4$).</p>`)}

${h3(2, 'Reactive Intermediates: Carbocations, Carbanions, Radicals & Carbenes')}
${MATRIX('Structure, Hybridization & Stability of Key Intermediates',
  ['Intermediate', 'Geometry / Hybrid.', 'Electron Count', 'Stability Order'],
  [
    [r`<b>Carbocation ($\mathrm{R^+}$)</b>`, r`Trigonal planar, $sp^2$ (empty $p$)`, r`6 $e^-$ (electrophile)`, r`$\text{allyl/benzyl} \approx 3^\circ \gt 2^\circ \gt 1^\circ \gt \mathrm{CH_3^+} \gt \text{vinyl/aryl}$`],
    [r`<b>Carbanion ($\mathrm{R^-}$)</b>`, r`Pyramidal, $sp^3$ (or $sp^2$ if conj.)`, r`8 $e^-$ (nucleophile/base)`, r`$\text{aryl/vinyl} \gt \mathrm{CH_3^-} \gt 1^\circ \gt 2^\circ \gt 3^\circ$; stabilized by −M/−I`],
    [r`<b>Free Radical ($\mathrm{R^\bullet}$)</b>`, r`Planar / shallow pyramid, $sp^2$`, r`7 $e^-$ (odd $e^-$)`, r`$\text{allyl/benzyl} \gt 3^\circ \gt 2^\circ \gt 1^\circ \gt \mathrm{CH_3^\bullet}$ (follows +H & resonance)`],
    [r`<b>Carbene ($\mathrm{:CR_2}$)</b>`, r`Singlet: bent $sp^2$ (paired); Triplet: $sp/sp^2$ (2 unpaired)`, r`6 $e^-$ (neutral, electrophilic)`, r`Triplet usually lower E; singlet adds <b>syn</b> stereospecifically to alkenes`],
  ],
)}
${box('key', 'Key Idea — Carbocation Rearrangements', r`<p>Any $\mathrm{S_N1}$, $\mathrm{E1}$, or electrophilic addition forming a $2^\circ$ carbocation next to a $3^\circ$ or $4^\circ$ carbon can undergo a fast <b>1,2-hydride ($-\text{H}^-$)</b> or <b>1,2-alkyl ($-\text{CH}_3^-$) shift</b> — or ring expansion (e.g. 4-membered $\to$ 5-membered) — whenever a more stable $\mathrm{R^+}$ results.</p>`)}

${h3(3, 'Stereochemistry — R/S, E/Z, Symmetry & Optical Activity')}
${C(r`<p><b>Chirality</b> requires the absence of an improper rotation axis $S_n$ (equivalently, no plane of symmetry $\sigma$ and no centre of inversion $i$). Assign <b>CIP priority</b> by atomic number $Z$ (at first point of difference; double bonds count as two single bonds to the same atom).</p>`)}
${bento(
  span(12, F('CIP Rules for R/S & E/Z', r`Lowest priority (<b>4</b>) in back: $1\to 2\to 3$ CW = <b>R</b>, CCW = <b>S</b>. If <b>4</b> is in front (wedge): flip!`, r`alkene: high-priority groups same side = <b>Z</b>, opposite = <b>E</b>`)),
  span(12, F('Optical Activity & Enantiomeric Excess', r`$[\alpha] = \dfrac{\alpha_{\text{obs}}}{l\cdot c}$ &nbsp;|&nbsp; $\%\,\text{ee} = \dfrac{[\alpha]_{\text{obs}}}{[\alpha]_{\text{pure}}}\times 100 = |\%R - \%S|$`, r`$l$ in dm, $c$ in g/mL; racemic mixture has $\%\,\text{ee}=0$ ($\alpha=0$)`)),
  span(12, F('Counting Stereoisomers (n chiral centres)', r`Unsymmetrical: $2^n$ active (no meso) &nbsp;|&nbsp; Sym., $n$ even: $2^{n-1}$ active + $2^{n/2-1}$ meso<br>Sym., $n$ odd: $2^{n-1}-2^{(n-1)/2}$ active + $2^{(n-1)/2}$ meso`, r`always check for $\sigma$ plane or $i$ centre to identify achiral <b>meso</b> isomers (e.g. <i>meso</i>-tartaric acid)`)),
)}
${MAP('Conformational Analysis — Butane Newman & Cyclohexane Chair', G.newmanChair, 'Torsional and steric strain determine the lowest-energy conformer; bulky groups lock cyclohexane into the equatorial chair.')}
${grid(2,
  DEF('Stereoisomer Relationships', r`<b>Enantiomers:</b> non-superimposable mirror images (opposite R/S at <i>all</i> centres). <b>Diastereomers:</b> stereoisomers that are <i>not</i> mirror images (different physical properties, separable by chromatography). <b>Epimers:</b> diastereomers differing at exactly one chiral centre.`),
  box('trap', 'Trap — Pseudoasymmetry & Allene Chirality', r`<p>Even-cumulenes ($\mathrm{R_2C=C=CR_2}$) and <i>ortho</i>-substituted biphenyls (atropisomers) are chiral <b>without</b> a stereocentre. In planar cyclobutane derivatives, always check both the molecular plane and perpendicular planes for $\sigma$.</p>`),
)}

<!--pb-->
${h3(4, 'Aromaticity & Hückel’s Rule')}
${MAP('Hückel Classification — Aromatic vs Antiaromatic vs Non-Aromatic', G.aromaticityGrid, 'Count all p-orbital electrons in a continuous cyclic conjugated array: 4n+2 = aromatic, 4n = antiaromatic.')}
${bento(
  span(12, F('Hückel Criteria (All 4 Required)', r`(1) Cyclic &nbsp; (2) Planar ($sp^2/sp$) &nbsp; (3) Fully conjugated &nbsp; (4) $4n+2$ $\pi$ $e^-$ ($n=0,1,2,\dots$)`, r`$2\pi$ ($\mathrm{C_3H_3^+}$), $6\pi$ ($\mathrm{C_6H_6,\,Cp^-,\,C_7H_7^+}$), $10\pi$ (naphthalene), $14\pi$ (anthracene)`)),
  span(12, F('Heterocycles & Lone Pairs', r`<b>Pyridine</b> (N $sp^2$ lone pair out of ring $\implies 6\pi$): basic.<br><b>Pyrrole / Furan / Thiophene</b> (lone pair in $p$ $\implies 6\pi$): weakly basic / neutral.`, r`pyrrole $\mathrm{p}K_{aH}\approx -3.8$ vs pyridine $5.2$`)),
)}

${h3(5, 'Substitution & Elimination — SN1, SN2, NGP, E1, E2 & E1cB')}
${C(r`<p>Nucleophilic substitution and $\beta$-elimination are the highest-weightage XL0 topics (12/29 PYQs). Compare mechanism kinetics, stereochemistry, and energy profiles directly.</p>`)}
${MAP('Energy Profile: SN2 Concerted vs SN1 Two-Step', G.sn1Sn2Energy, 'SN2 has one transition state and Walden inversion; SN1 passes through a planar R⁺ intermediate giving racemization (often with slight inversion bias from ion pairing).')}
${MATRIX('Core Substitution & Elimination Mechanisms',
  ['Mechanism', 'Rate Law', 'Stereochemistry', 'Favoured By'],
  [
    [r`<b>$\mathrm{S_N2}$</b>`, r`$k[\mathrm{RX}][\mathrm{Nu}^-]$`, r`<b>100% inversion</b> (Walden, backside $180^\circ$)`, r`$\mathrm{CH_3} \gt 1^\circ \gt 2^\circ \gg 3^\circ$; strong $\mathrm{Nu}^-$, polar aprotic (DMSO, DMF, acetone)`],
    [r`<b>$\mathrm{S_N1}$</b>`, r`$k[\mathrm{RX}]$`, r`<b>Racemization</b> (planar $\mathrm{R^+}$; slight excess inversion)`, r`$3^\circ \approx \text{benzyl/allyl} \gt 2^\circ \gg 1^\circ$; polar protic ($\mathrm{H_2O}$, EtOH), solvolysis`],
    ['<b>NGP (Anchimeric)</b>', r`$k[\mathrm{RX}]$ (very fast!)`, r`<b>Retention</b> (double inversion via cyclic bridge)`, r`$\beta$-heteroatom ($\mathrm{-SR,\ -NR_2,\ -OR}$) or $\beta$-$\pi$ / $\sigma$ (norbornyl)`],
    ['<b>E2</b>', r`$k[\mathrm{RX}][\mathrm{B}^-]$`, r`<b>Anti-periplanar</b> ($\theta = 180^\circ$) H–C–C–X`, r`Strong base ($\mathrm{EtO^-}$, $t$-$\mathrm{BuO^-}$, DBU); $3^\circ \gt 2^\circ \gt 1^\circ$`],
    ['<b>E1</b>', r`$k[\mathrm{RX}]$`, r`Non-stereospecific; Zaitsev (more subst.) alkene`, r`$3^\circ$ / resonance-stabilized $\mathrm{R^+}$, weak base, polar protic, heat`],
    ['<b>E1cB</b>', r`$k[\mathrm{RX}][\mathrm{B}^-]$ (via carbanion)`, r`Often <i>trans</i> / conjugated alkene`, r`Poor leaving group ($-\text{OH}$, $-\text{F}$) + $\beta$-EWG ($-\text{CO}$, $-\text{NO}_2$, $-\text{CN}$)`],
  ],
)}
${MAP('SN2 / SN1 / E2 / E1 Competition Decision Tree', G.subElimDecision, 'First check substrate steric class; for 2° halides, nucleophile/base strength and solvent tip the balance.')}
${box('trap', 'Trap — E2 in Cyclohexanes (Diaxial Rule)', r`<p>In substituted cyclohexanes, <b>E2 requires both the leaving group X and the $\beta$-H to be <i>trans</i>-diaxial</b>. If the bulky group locks X in the equatorial position, E2 is dramatically slowed (or proceeds only after flipping to a high-energy conformer).</p>`)}

${h3(6, 'Addition to Alkenes & Electrophilic Aromatic Substitution (EAS)')}
${MATRIX('Key Alkene Addition Reactions & Stereochemistry',
  ['Reaction / Reagent', 'Regiochemistry', 'Stereochemistry', 'Key Intermediate / Note'],
  [
    ['<b>HX</b> (no peroxide)', r`<b>Markovnikov</b> (H to less subst. C)`, r`Mix (syn + anti)`, r`Carbocation $\mathrm{R^+}$ (watch rearrangements!)`],
    ['<b>HBr / ROOR</b>', r`<b>Anti-Markovnikov</b>`, r`Non-stereospecific`, r`Radical chain (only HBr works, not HCl/HI)`],
    [r`<b>$\mathrm{Br_2}$ / $\mathrm{CCl_4}$</b>`, r`Symmetrical (or Markov. in $\mathrm{H_2O}$)`, r`<b>Anti</b> addition`, r`Cyclic <b>bromonium ion</b>; faster for e⁻-rich alkenes`],
    [r`<b>$\mathrm{BH_3\cdot THF;\ H_2O_2/OH^-}$</b>`, r`<b>Anti-Markovnikov</b>`, r`<b>Syn</b> addition`, r`Concerted 4-membered TS (no rearrangement)`],
    [r`<b>$\mathrm{Hg(OAc)_2/H_2O;\ NaBH_4}$</b>`, r`<b>Markovnikov</b>`, r`Anti (overall mix)`, r`Mercurinium ion (no rearrangement)`],
    [r`<b>$\mathrm{OsO_4}$ / cold $\mathrm{KMnO_4}$</b>`, r`1,2-diol`, r`<b>Syn</b> dihydroxylation`, r`Cyclic osmate / manganate ester`],
  ],
)}
${MAP('EAS Orientation — EDG (o/p) vs EWG (meta)', G.easDirecting, 'Activating groups donate electron density into the ring and stabilize the o/p σ-complex; deactivating EWGs destabilize o/p and force meta attack.')}
${bento(
  span(12, F('Classic EAS Reagents', r`Nitration: $\mathrm{HNO_3/H_2SO_4}$ ($\mathrm{NO_2^+}$) &nbsp;|&nbsp; Sulfonation: $\mathrm{SO_3/H_2SO_4}$ (rev.)<br>Halogenation: $\mathrm{X_2/FeX_3}$ &nbsp;|&nbsp; Friedel–Crafts: $\mathrm{RCl/AlCl_3}$ or $\mathrm{RCOCl/AlCl_3}$`, r`FC fails on strongly deactivated rings ($-\text{NO}_2$, $-\text{CN}$, $-\text{SO}_3\text{H}$) & anilines`)),
  span(12, F('Ipso Substitution & Rate Order', r`<b>Ipso:</b> attack at a substituted carbon (e.g. desulfonation, $-\text{SiMe}_3$ replacement).<br><b>Rate:</b> $\mathrm{PhO^-} \gt \mathrm{PhNH_2} \gt \mathrm{PhOMe} \gt \mathrm{PhMe} \gt \mathrm{PhH} \gt \mathrm{PhCl} \gt \mathrm{PhNO_2}$`, r`in FC acylation, no carbocation rearrangement occurs`)),
)}

<!--pb-->
${h3(7, 'Worked Examples (GATE XL0 PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Acidity Ranking (GATE XL0 2024 Style)', r`<p>Arrange in <b>increasing</b> order of acidity: phenol (I), <i>p</i>-nitrophenol (II), <i>p</i>-methoxyphenol (III), ethanol (IV).</p><p><b>Solution:</b> Ethanol lacks resonance ($\mathrm{p}K_a\approx 16$). Phenol has phenoxide resonance ($\mathrm{p}K_a\approx 10$). $-\text{OMe}$ (+M) destabilizes phenoxide ($\mathrm{p}K_a\approx 10.2$), while $-\text{NO}_2$ (−M, −I) strongly stabilizes it ($\mathrm{p}K_a\approx 7.2$).</p>`, r`Answer: <b>IV &lt; III &lt; I &lt; II</b>`),
  ex('Example 2 · Stereoisomers & Meso (GATE XL0 2026 Style)', r`<p>How many distinct stereoisomers exist for 2,3-dibromobutane, and how many are optically active?</p><p><b>Solution:</b> $n=2$ symmetrical chiral centres. Formula: $2^{2-1}=2$ active ($2R,3R$ and $2S,3S$ enantiomeric pair) + $2^{2/2-1}=1$ meso ($2R,3S$, has $\sigma$ plane).</p>`, r`Answer: <b>3 distinct</b> (2 active + 1 meso)`),
)}
${grid(2,
  ex('Example 3 · Specific Rotation & % ee (NAT)', r`<p>A pure enantiomer has $[\alpha]_D = +20^\circ$. A sample (0.10 g/mL, $l=1$ dm) shows $\alpha_{\text{obs}}=+1.20^\circ$. Find the % of the (+) enantiomer.</p><p><b>Solution:</b> $[\alpha]_{\text{obs}} = 1.20 / (1 \times 0.10) = +12^\circ$. Thus $\%\,\text{ee} = (12/20)\times 100 = 60\%$. Since $\%(+) - \%(-) = 60\%$ and $\%(+) + \%(-) = 100\%$, $\%(+) = 80\%$.</p>`, r`Answer: <b>80% (+)</b> (60% ee)`),
  ex('Example 4 · SN1 Solvolysis Rate (GATE XL0 2025 Style)', r`<p>Compare $\mathrm{S_N1}$ solvolysis rates in 80% aq. EtOH for: <i>t</i>-butyl bromide (I), allyl bromide (II), benzyl bromide (III), and 1-bromobutane (IV).</p><p><b>Solution:</b> Solvolysis rate tracks carbocation stability. Resonance-stabilized benzyl and $3^\circ$ <i>t</i>-butyl form rapidly (both far faster than $1^\circ$); allyl is slightly slower than benzyl; unactivated $1^\circ$ IV is slowest.</p>`, r`Answer: <b>I $\approx$ III &gt; II &gt; IV</b>`),
)}
${grid(2,
  ex('Example 5 · Hückel Aromaticity (MSQ)', r`<p>Classify: (A) cyclopropenyl cation $\mathrm{C_3H_3^+}$, (B) cyclopentadienyl anion $\mathrm{C_5H_5^-}$, (C) cyclobutadiene $\mathrm{C_4H_4}$, (D) cyclooctatetraene $\mathrm{C_8H_8}$.</p><p><b>Solution:</b> (A) $2\pi$ ($n=0$), planar conjugated $\implies$ <b>aromatic</b>. (B) $6\pi$ ($n=1$) $\implies$ <b>aromatic</b>. (C) $4\pi$ ($n=1$) $\implies$ <b>antiaromatic</b>. (D) $8\pi$, non-planar tub $\implies$ <b>non-aromatic</b>.</p>`, r`Answer: <b>A, B aromatic</b> · C anti · D non`),
  ex('Example 6 · EAS Reactivity & Orientation (GATE XL0 2026 Style)', r`<p>Predict the major mononitration ($\mathrm{HNO_3/H_2SO_4}$) product of (i) anisole and (ii) nitrobenzene, and which reacts faster.</p><p><b>Solution:</b> $-\text{OMe}$ is a strong +M activator directing <i>ortho/para</i> (<i>para</i> major due to sterics). $-\text{NO}_2$ is a strong −M/−I deactivator directing <i>meta</i>.</p>`, r`Answer: <b>Anisole (<i>para</i>, faster)</b> &gt; Nitrobenzene (<i>meta</i>)`),
)}

${h3(8, 'Last-Minute Checklist')}
${PTS('Before You Enter the Exam Hall', [
  r`<b>pKa anchors:</b> $\mathrm{RSO_3H}\,(-7) \lt \mathrm{RCO_2H}\,(5) \lt \mathrm{ArOH}\,(10) \lt \mathrm{ROH}\,(16) \lt \mathrm{RC{\equiv}CH}\,(25)$.`,
  r`<b>Stereochemistry:</b> check $\sigma/i$ for meso; flip R/S if priority 4 is on a wedge; $\%\,\text{ee} = [\alpha]_{\text{obs}}/[\alpha]_{\text{pure}}\times 100$.`,
  r`<b>Aromaticity:</b> Hückel $4n+2$ = aromatic; $4n$ planar conjugated = antiaromatic; non-planar / $sp^3$ break = non-aromatic.`,
  r`<b>$\mathrm{S_N1/S_N2/E2}$:</b> $\mathrm{S_N2}$ = 100% inversion (aprotic); $\mathrm{S_N1}$ = racemization (protic); NGP = retention; E2 = anti-periplanar (diaxial in chair).`,
  r`<b>Alkene additions:</b> $\mathrm{Br_2}$ = anti; $\mathrm{BH_3}$ = syn anti-Markovnikov; $\mathrm{HBr/ROOR}$ = radical anti-Markovnikov.`,
])}
{{CTA}}`
