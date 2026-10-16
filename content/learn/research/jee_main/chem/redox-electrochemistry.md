---
chapter: redox-electrochemistry
name: Redox Reactions & Electrochemistry
nta_topics: ["Redox Reactions and Electrochemistry: electronic concepts of oxidation and reduction, redox reactions, oxidation number, rules for assigning oxidation number, balancing of redox reactions; electrolytic and metallic conduction, conductance in electrolytic solutions, molar conductivities and their variation with concentration: Kohlrausch's law and its applications; electrochemical cells: electrolytic and galvanic cells, different types of electrodes, electrode potentials including standard electrode potential, half-cell and cell reactions, emf of a galvanic cell and its measurement; Nernst equation and its applications; relationship between cell potential and Gibbs' energy change; dry cell and lead accumulator; fuel cells (Careers360 summary; only 'Nernst equation and its applications, relationship between cell potential and Gibbs' energy change' confirmed verbatim; rest verify)"]
ncert: ["XI: Redox Reactions", "XII: Electrochemistry"]
reference_books: ["P. Bahadur, Numerical Chemistry: Redox Reactions; Electrochemistry", "R.C. Mukherjee, Modern Approach to Chemical Calculations: Equivalent Concept; Electrochemistry"]
tier: high
confidence: high
---
## Subtopics (revision order)
- redox: oxidation number, oxidising/reducing agents, balancing (ion-electron, OS change), disproportionation, n-factor and redox titrations.
- cells-nernst: galvanic cells, SHE, electrode potentials, cell notation, EMF, Nernst equation, ΔG and K from E°, concentration cells, batteries, fuel cells, corrosion.
- conductance: resistance, conductivity, cell constant, molar conductivity and its variation, Kohlrausch's law, α and Ka from conductance.
- electrolysis: Faraday's laws, products of electrolysis (overpotential), charge and current calculations.

## Must-know formulas
### Redox and titration
**Oxidation number sum**: sum over atoms = charge of species.
**Equivalents**: $\text{eq}=n\times n_f$; at equivalence $\text{eq}_{oxidant}=\text{eq}_{reductant}$, i.e. $N_1V_1=N_2V_2$.
**n-factor (redox)**: electrons gained or lost per formula unit (KMnO4: 5 acid, 3 neutral/weak base, 1 strong base; K2Cr2O7: 6 acid; C2O4^2- -> CO2: 2; S2O3^2- -> S4O6^2-: 1).
### Cells
**Cell EMF**: $E^\circ_{cell}=E^\circ_{cathode}-E^\circ_{anode}$ (both standard reduction potentials).
**Nernst (half cell, reduction $M^{n+}+ne^-\to M$)**: $E=E^\circ-\dfrac{0.0591}{n}\log\dfrac{1}{[M^{n+}]}$ at 298 K.
**Nernst (cell)**: $E_{cell}=E^\circ_{cell}-\dfrac{0.0591}{n}\log Q$; general $E=E^\circ-\dfrac{RT}{nF}\ln Q$; $\dfrac{2.303RT}{F}=0.0591$ V at 298 K.
**Hydrogen electrode**: $E_{H^+/H_2}=-0.0591\,pH$ (for $p_{H_2}=1$ bar); general $E=-\dfrac{0.0591}{2}\log\dfrac{p_{H_2}}{[H^+]^2}$.
**Gibbs energy**: $\Delta G=-nFE_{cell}$, $\Delta G^\circ=-nFE^\circ_{cell}$.
**Equilibrium constant**: $E^\circ_{cell}=\dfrac{0.0591}{n}\log K$ (298 K); $\log K=\dfrac{nE^\circ}{0.0591}$.
**Concentration cell**: $E=\dfrac{0.0591}{n}\log\dfrac{C_{cathode}}{C_{anode}}$ ($E^\circ=0$).
**Combining half-cell potentials (not additive)**: $E^\circ_3=\dfrac{n_1E^\circ_1+n_2E^\circ_2}{n_3}$ (via ΔG° additivity).
### Conductance
**Conductance**: $G=\dfrac1R$ (S); **conductivity**: $\kappa=G\cdot\dfrac{l}{A}=\dfrac{G^*}{R}$, cell constant $G^*=\dfrac{l}{A}$ (cm$^{-1}$ or m$^{-1}$).
**Molar conductivity**: $\Lambda_m=\dfrac{\kappa\times1000}{M}$ (κ in S cm$^{-1}$, M in mol L$^{-1}$, Λ in S cm$^2$ mol$^{-1}$); SI: $\Lambda_m=\kappa/c$ with c in mol m$^{-3}$.
**Strong electrolyte (Debye-Hückel-Onsager)**: $\Lambda_m=\Lambda_m^\circ-A\sqrt c$.
**Kohlrausch's law**: $\Lambda_m^\circ=\nu_+\lambda_+^\circ+\nu_-\lambda_-^\circ$.
**Weak electrolyte**: $\alpha=\dfrac{\Lambda_m}{\Lambda_m^\circ}$, $K_a=\dfrac{c\alpha^2}{1-\alpha}$.
**Λ° of a weak acid from strong ones**: $\Lambda^\circ(\text{CH}_3\text{COOH})=\Lambda^\circ(\text{CH}_3\text{COONa})+\Lambda^\circ(\text{HCl})-\Lambda^\circ(\text{NaCl})$.
### Electrolysis
**Charge**: $Q=It$; $1\,F=96485$ C mol$^{-1}$ (charge on 1 mol electrons).
**Faraday's first law**: $m=\dfrac{M\,I\,t}{nF}=Z\,I\,t$ (Z = electrochemical equivalent).
**Faraday's second law**: same charge through cells in series: $\dfrac{m_1}{E_1}=\dfrac{m_2}{E_2}$ (E = equivalent mass M/n).
**Gas at STP**: 1 F liberates 11.2 L H2 (22.4 L convention), 5.6 L O2, 11.2 L Cl2.

## Facts, trends and reactions
**Standard reduction potentials (298 K, V; data as in NCERT)**
| Couple | E° | Couple | E° |
|---|---|---|---|
| Li+/Li | -3.05 | Cu2+/Cu | +0.34 |
| K+/K | -2.93 | I2/I- | +0.54 |
| Mg2+/Mg | -2.36 | Fe3+/Fe2+ | +0.77 |
| Al3+/Al | -1.66 | Ag+/Ag | +0.80 |
| Zn2+/Zn | -0.76 | Br2/Br- | +1.09 |
| Fe2+/Fe | -0.44 | O2,H+/H2O | +1.23 |
| Ni2+/Ni | -0.25 | Cr2O7 2-/Cr3+ | +1.33 |
| Pb2+/Pb | -0.13 | Cl2/Cl- | +1.36 |
| H+/H2 | 0.00 | MnO4-/Mn2+ | +1.51 |
| | | F2/F- | +2.87 |

- Higher E° = stronger oxidant (F2 strongest); lower E° = stronger reductant (Li strongest in water).
- A metal with negative E° displaces H2 from dilute acid; a metal displaces ions of any metal above it in this table.

**Key balanced half and full reactions (charge and atoms checked)**
- $\text{MnO}_4^-+8\text{H}^++5e^-\to\text{Mn}^{2+}+4\text{H}_2\text{O}$ (acid).
- $\text{MnO}_4^-+2\text{H}_2\text{O}+3e^-\to\text{MnO}_2+4\text{OH}^-$ (neutral/weakly basic).
- $\text{Cr}_2\text{O}_7^{2-}+14\text{H}^++6e^-\to2\text{Cr}^{3+}+7\text{H}_2\text{O}$.
- $2\text{MnO}_4^-+5\text{C}_2\text{O}_4^{2-}+16\text{H}^+\to2\text{Mn}^{2+}+10\text{CO}_2+8\text{H}_2\text{O}$ (8 H+ per MnO4-).
- $\text{I}_2+2\text{S}_2\text{O}_3^{2-}\to2\text{I}^-+\text{S}_4\text{O}_6^{2-}$ (iodometry).
- Disproportionation examples: $2\text{Cu}^+\to\text{Cu}^{2+}+\text{Cu}$; $3\text{MnO}_4^{2-}+4\text{H}^+\to2\text{MnO}_4^-+\text{MnO}_2+2\text{H}_2\text{O}$; $\text{Cl}_2+2\text{OH}^-\to\text{Cl}^-+\text{OCl}^-+\text{H}_2\text{O}$ (cold); $3\text{Cl}_2+6\text{OH}^-\to5\text{Cl}^-+\text{ClO}_3^-+3\text{H}_2\text{O}$ (hot); $\text{P}_4+3\text{OH}^-+3\text{H}_2\text{O}\to\text{PH}_3+3\text{H}_2\text{PO}_2^-$; $\text{S}_8$ in alkali -> $\text{S}^{2-}+\text{S}_2\text{O}_3^{2-}$.
- Species in the highest (ClO4-, MnO4-) or lowest oxidation state cannot disproportionate. F2 never disproportionates in the sense of forming a positive F state.

**Cells and batteries**
| Cell | Anode (oxidation) | Cathode (reduction) | Notes |
|---|---|---|---|
| Daniell | Zn -> Zn2+ + 2e- | Cu2+ + 2e- -> Cu | E° = 1.10 V |
| Dry (Leclanché) | Zn -> Zn2+ + 2e- | MnO2 + NH4+ + e- -> MnO(OH) + NH3 | ~1.5 V, primary |
| Mercury | Zn(Hg) + 2OH- -> ZnO + H2O + 2e- | HgO + H2O + 2e- -> Hg + 2OH- | 1.35 V constant (no ion in overall reaction), watches/hearing aids |
| Lead storage | Pb + SO4 2- -> PbSO4 + 2e- | PbO2 + SO4 2- + 4H+ + 2e- -> PbSO4 + 2H2O | secondary; overall Pb + PbO2 + 2H2SO4 -> 2PbSO4 + 2H2O; H2SO4 ~38% |
| H2-O2 fuel cell | 2H2 + 4OH- -> 4H2O + 4e- | O2 + 2H2O + 4e- -> 4OH- | overall 2H2 + O2 -> 2H2O; Apollo |

- Cell notation: anode | anode solution || cathode solution | cathode; salt bridge (KCl/KNO3 in agar) keeps neutrality.
- Corrosion of iron: anode Fe -> Fe2+ + 2e-; cathode O2 + 4H+ + 4e- -> 2H2O; rust Fe2O3·xH2O; prevention by galvanising (Zn), sacrificial anode (Mg/Zn), paint.

**Electrolysis products**
| Electrolyte | Cathode | Anode |
|---|---|---|
| Molten NaCl | Na | Cl2 |
| Aqueous NaCl (conc.) | H2 | Cl2 (O2 favoured thermodynamically, Cl2 forms by overpotential) |
| Dilute H2SO4 | H2 | O2 |
| Concentrated H2SO4 | H2 | S2O8 2- (peroxodisulphate) |
| CuSO4, inert electrodes | Cu | O2 |
| CuSO4, Cu electrodes | Cu | Cu dissolves |

**Conductance facts**
- Metallic conduction: electrons, falls with T; electrolytic: ions, rises with T.
- On dilution κ decreases (fewer ions per volume) but Λm increases (more dissociation / less interionic drag).
- Λm vs √c: strong electrolyte = straight line with small negative slope (extrapolate to get Λ°); weak electrolyte = steep rise at low c, cannot extrapolate (use Kohlrausch).
- Ionic mobility of H+ and OH- is unusually high (Grotthuss hopping).

## Standard results and shortcuts
- Mg | Mg2+ || Ag+ | Ag: $\text{Mg}+2\text{Ag}^+\to\text{Mg}^{2+}+2\text{Ag}$, $E=E^\circ-\dfrac{0.0591}{2}\log\dfrac{[\text{Mg}^{2+}]}{[\text{Ag}^+]^2}$.
- Electrolyte with divalent cation and divalent anion (MX): $\Lambda^\circ=57+73=130$ S cm$^2$ mol$^{-1}$ for the PYQ data.
- $E^\circ=0.0591$ V with n = 1 means K = 10.
- Moles of H+ per mole MnO4- oxidising oxalate: 8.
- 1 A for 1 hour = 3600 C = 0.0373 F.

## Method templates
1. **Balance redox (ion-electron)**: split halves, balance atoms other than O/H, O with H2O, H with H+ (add OH- both sides in base), charge with e-, equalise e-, add.
2. **Titration**: equivalents of oxidant = equivalents of reductant; get n-factors from the balanced half reactions.
3. **EMF with concentrations**: write the cell reaction, n, Q (solids = 1, gases as partial pressure), apply Nernst at 298 K.
4. **K or ΔG° from E°**: $\Delta G^\circ=-nFE^\circ$; $\log K=nE^\circ/0.0591$.
5. **Non-additive E°**: convert each half to ΔG° = -nFE°, add, divide by -n_total F.
6. **Conductance chain**: R -> G -> κ (via cell constant) -> Λm -> α -> Ka.
7. **Faraday**: Q = It -> moles e- = Q/F -> moles product = moles e-/n -> mass or volume.

## Common traps and misconceptions
- E° is intensive: do not multiply E° when multiplying the equation (ΔG° does scale).
- Use reduction potentials for both electrodes in $E_{cathode}-E_{anode}$; do not flip signs twice.
- Units: Λm needs κ in S cm$^{-1}$ with the 1000 factor; mixing m and cm costs a factor of 100 per length.
- In the Nernst Q, pure solids and water are 1; the electrons transferred n come from the BALANCED overall reaction.
- Electrolysis of brine gives Cl2 not O2 at the anode only because of overpotential.
- Oxidation number vs formal charge: oxidation number assumes complete transfer to the more electronegative atom (not electron gain enthalpy; asked as a statement in jee_main-20240409s1-q32).
- Fe3O4 average oxidation number of Fe is +8/3; in CrO5 Cr is +6 (peroxide O); in H2SO5 S is +6; in S4O6 2- average S is +2.5.

## How JEE Main asks it
Most-asked physical chapter. Numerical value: EMF/half-cell potential from Nernst, K from E°, moles of H+ in a balanced reaction, titration volumes, mass or volume from Faraday's laws, Λm or Ka from conductance. MCQ: correct Nernst expression for a given cell, disproportionation identification, Λm vs √c graphs, battery electrode reactions, incorrect statement about a general cell.

## PYQ evidence
101 tagged: cells-nernst 40, redox 32, conductance 15, electrolysis 14.
- jee_main-20250129s1-q68: "For a Mg $\left|Mg^{2+}(aq)\right|\left|Ag^{+}(aq)\right|$ Ag the correct Nernst Equation is:"
- jee_main-20240131s2-q57: "Number of moles of $H^{+}$ ions required by 1 mole of $MnO_{4}^{-}$ to oxidise oxalate ion to $CO_{2}$ is _____." (answer 8)
- jee_main-20250129s1-q59: "The molar conductivity of a weak electrolyte when plotted against the square root of its concentration, which of the following is expected to be observed?"
- jee_main-20240201s1-q36: "Which of the following reactions are disproportionate reactions? 1 $\mathrm{Cu^{+} \rightarrow Cu^{2+} + Cu}$ 2 $3\mathrm{MnO_{4}^{2-}} + 4\mathrm{H^{+}} \rightarrow 2\mathrm{MnO_{4}^{-}} + \mathrm{MnO_{2}} + 2\mathrm{H_{2}O}$ ..."
- jee_main-20240405s1-q43: "Molar ionic conductivities of divalent cation and anion are 57 S cm² mol⁻¹ and 73 S cm² mol⁻¹ respectively. The molar conductivity of solution of an electrolyte with the above cation and anion will be:" (130)

## Figures worth drawing
- Daniell cell with salt bridge, electron flow and ion flow labelled.
- Λm vs √c for a strong (KCl) and weak (CH3COOH) electrolyte.
- Electrochemical series strip (E° table as a vertical scale).
- Lead accumulator and H2-O2 fuel cell schematic.

## Needs verification
- Whether NTA still names Faraday's laws of electrolysis and corrosion (the recalled 2024 list does not quote them; PYQs still test electrolysis).
- jee_main-20240405s1-q42 ("cells commonly used in clocks"): the key (option 1) was not checked against options; mercury cell vs dry cell interpretation unclear. Do not use as a worked example.
- Mg2+/Mg E° quoted as -2.36 (NCERT) vs -2.37 in other tables; Li -3.05 vs -3.04. Sheet should use the NCERT values and say "approx.".
