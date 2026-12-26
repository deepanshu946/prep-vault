// GATE XL Biochemistry Ch 04: Biotechniques
// Build and lint: node tools/notes/build_sheet.mjs bio/techniques --exam gate_xl --dpi 70
import { C, F, T, bento, box, grid, h3, span } from '../../base.mjs'
import { DEF, DIMCHK, GALLERY, MAP, MATRIX, PATTERN, PTS, SPLIT, STEPS } from '../../blocks.mjs'
import * as G from './figs/bio-techniques.mjs'

const r = String.raw
const ex = (head, body, ans) => `<div class="ex"><div class="eh">${head}</div>${body}<p class="ans">${ans}</p></div>`

export const meta = {
  lede: 'Comprehensive exam-ready guide to GATE XL Biotechniques: microscopy, centrifugation, chromatography, electrophoresis, spectroscopy (UV-Vis, CD, fluorescence, IR, MS, NMR), immunotechniques, FACS, X-ray/cryo-EM, and interaction assays (SPR, ITC, FRET, ChIP).',
  refs: ['Wilson & Walker · Principles & Techniques of Biochemistry', 'Lehninger · Ch 3, 4 & 8', 'GATE XL PYQs (2016-2026)'],
  scope: 'microscopy · centrifugation · chromatography · electrophoresis · UV-Vis / CD / fluorescence / IR / MS / NMR · ELISA / RIA / Western · FACS · X-ray / cryo-EM · SPR / ITC / FRET / ChIP.',
}

export const html = `{{HEADER}}
${PATTERN([
  ['Weightage', 'Very High (43 PYQs · 2016–2026)'],
  ['PYQ Split', 'Spectroscopy 37% · Chrom. 30% · Micro. 12% · Electro. 7%'],
  ['Format', '56% MCQ · 28% NAT · 16% MSQ'],
  ['Theme', 'GATE XL · Section XL1 (Biochemistry)'],
])}
${MAP('Big-Picture Biotechniques Workflow', G.conceptMap, 'Every biochemical investigation progresses from visualizing cells/structures and purifying biomolecules to quantifying, detecting, and measuring their binding kinetics.')}

${h3(1, 'Microscopy & Optical Resolution')}
${C(r`<p>Microscopy trades <b>wavelength ($\lambda$)</b> and <b>sample preparation</b> for spatial resolution. Because visible light has $\lambda \approx 400\text{--}700\text{ nm}$, optical microscopes are diffraction-limited near $200\text{ nm}$. Electrons accelerated to $100\text{--}300\text{ kV}$ have picometer de Broglie wavelengths, unlocking atomic-scale structural imaging in vacuum.</p>`)}
${MAP('Optical vs Electron Microscopy Principles', G.microscopyCompare, 'Comparison of transmitted light, epifluorescence, confocal pinhole sectioning, transmission electron (TEM), and scanning electron (SEM) ray paths and resolution limits.')}
${bento(
  span(6, F('Numerical Aperture & Abbe/Rayleigh Limit', r`$\text{NA}=n\sin\alpha$<br>$d_{\text{Rayleigh}}=\dfrac{0.61\,\lambda}{\text{NA}} \quad d_{\text{Abbe}}=\dfrac{\lambda}{2\,\text{NA}}$`, r`$n$: refractive index (air $1.0$, water $1.33$, immersion oil $1.515$)`)),
  span(6, F('Axial Resolution & Electron Wavelength', r`$d_z \approx \dfrac{2 n \lambda}{\text{NA}^2} \qquad \lambda_{e^-}=\dfrac{h}{\sqrt{2m_e e V}}\approx \dfrac{1.226}{\sqrt{V}}\text{ nm}$`, r`at $V=100\text{ kV}$, $\lambda_{e^-}\approx 0.0037\text{ nm}$ (relativistic $\approx 3.7\text{ pm}$)`)),
)}
${MATRIX('Microscopy Modalities Compared',
  ['Technique', 'Source / Contrast', 'Resolution ($d$)', 'Specimen / Key Use'],
  [
    ['<b>Bright-field</b>', 'Visible light · absorption/stain', r`$\approx 200\text{ nm}$`, 'Fixed/stained tissues; poor contrast for live transparent cells'],
    ['<b>Phase-contrast / DIC</b>', r`Visible light · refractive index $\Delta n$`, r`$\approx 200\text{ nm}$`, 'Unstained <b>live cells</b>; converts phase shift to amplitude contrast'],
    ['<b>Dark-field</b>', 'Oblique scattered light', r`$\approx 200\text{ nm}$`, 'Thin bacteria (<i>Treponema</i>), flagella, motile microorganisms'],
    ['<b>Epifluorescence</b>', r`UV/laser $\lambda_{\text{ex}} \to \lambda_{\text{em}}$ (Stokes shift)`, r`$\approx 200\text{ nm}$`, 'Specific proteins/organelles via GFP, DAPI, FITC, rhodamine'],
    ['<b>Confocal (LSCM)</b>', 'Laser + <b>pinhole</b> rejects out-of-focus light', r`$\approx 180\text{ nm}$ (3D)`, 'Optical sectioning & Z-stack 3D reconstruction of thick specimens'],
    ['<b>Super-res (STED/PALM/STORM)</b>', 'Depletion / single-molecule localization', r`$10\text{--}50\text{ nm}$`, 'Breaks diffraction limit; nanoscale complexes in cells'],
    ['<b>TEM</b>', r`Transmitted $e^-$ beam in vacuum`, r`$0.1\text{--}0.2\text{ nm}$`, r`2D internal ultrastructure; ultrathin sections ($<100\text{ nm}$), heavy-metal stain`],
    ['<b>SEM</b>', r`Rastered $e^-$ → <b>secondary $e^-$</b>`, r`$1\text{--}10\text{ nm}$`, '3D surface topography; dried, Au/Pt-coated conductive sample'],
  ],
)}
${grid(2,
  DEF('Immersion Oil & Contrast Rules', r`Immersion oil ($n\approx 1.515$) matches cover-slip glass so light rays do not bend away at the glass-air interface, maximizing $\sin\alpha$ and hence $\text{NA}$. Higher $\text{NA}$ and shorter $\lambda$ always <b>lower</b> $d$ (better resolution).`),
  box('trap', 'Trap — Magnification vs Resolution', r`<p><b>Empty magnification</b> enlarges blur without revealing detail. In GATE NAT questions, check whether the stem asks for <b>Rayleigh</b> ($0.61\lambda/\text{NA}$) or <b>Abbe</b> ($\lambda/2\text{NA}$) — $0.61\lambda/\text{NA}$ is the standard fluorescence limit (e.g. 2024 Q84).</p>`),
)}

${h3(2, 'Centrifugation & Sedimentation')}
${C(r`<p>Centrifugation separates particles suspended in a liquid medium by applying a radial centrifugal field far greater than gravity. Sedimentation rate depends on particle mass/size, shape (frictional coefficient $f$), buoyant density ($\rho_p$), and solvent density/viscosity ($\rho_m, \eta$).</p>`)}
${MAP('Differential vs Density-Gradient Centrifugation', G.centrifugationPlot, 'Differential centrifugation pellets crude organelles in stepwise spins; rate-zonal separates by S-value in a preformed sucrose gradient; isopycnic separates purely by buoyant density in CsCl at equilibrium.')}
${bento(
  span(6, F('Relative Centrifugal Force (RCF)', r`$\text{RCF}\ (\times g)=\dfrac{\omega^2 r}{g}=1.118\times 10^{-5}\cdot r_{\text{cm}}\cdot(\text{rpm})^2$`, r`where $\omega=2\pi N/60$; $r_{\text{cm}}$ is radial distance from rotor axis`)),
  span(6, F('Sedimentation Velocity & Svedberg Unit', r`$s=\dfrac{v}{\omega^2 r}=\dfrac{m(1-\bar{v}\rho)}{f}=\dfrac{M(1-\bar{v}\rho)}{N_A f}$`, r`$1\text{ S} = 10^{-13}\text{ s}$; <b>S values are NOT additive</b> (30S + 50S = 70S)`)),
  span(12, F('Stokes’ Law (Spherical Particle) & Equilibrium', r`$v=\dfrac{2 r_p^2(\rho_p-\rho_m)\omega^2 r}{9\eta} \qquad\text{At isopycnic equilibrium: }\rho_p=\rho_m \implies v=0$`, r`denser particles sediment faster; if $\rho_p<\rho_m$, particle floats upward`)),
)}
${T('Centrifugation Methods & Rotor Selection',
  ['Method / Rotor', 'Separation Basis', 'Gradient Medium & Typical Application', 'Key Pitfall'],
  [
    ['<b>Differential</b>', 'Mass & size (crude)', 'No gradient; nuclei ($1{,}000g$) → mito. ($15{,}000g$) → microsomes ($100{,}000g$)', 'Cross-contamination of smaller organelles in large pellets'],
    ['<b>Rate-Zonal</b>', r`Sedimentation coeff. $S$`, r`Shallow <b>sucrose/glycerol</b> ($\rho_{\max}<\rho_p$); ribosomes (30S/50S/70S)`, 'Must stop spin before bands hit tube bottom'],
    ['<b>Isopycnic</b>', r`Buoyant density $\rho_p$ only`, r`Steep <b>CsCl / Percoll / OptiPrep</b>; Meselson–Stahl ($^{14}\text{N}/^{15}\text{N}$-DNA)`, 'Independent of spin time once equilibrium reached'],
    ['<b>Analytical Ultra.</b>', 'MW, oligomeric state, $S$', 'Real-time UV/interference optics (sedimentation velocity & equilibrium)', 'Determines native MW without shape assumption'],
    ['<b>Fixed-Angle vs Swinging-Bucket</b>', 'Geometry during spin', 'Fixed-angle: fast pelleting (shorter path). Swinging-bucket: rate-zonal bands', 'Wall effects occur in fixed-angle tubes for gradients'],
  ],
)}
${grid(2,
  box('key', 'Key Idea — Why 30S + 50S = 70S', r`<p>Sedimentation coefficient $S \propto M/f$ depends on both mass and hydrodynamic friction (shape). When 30S and 50S subunits associate, surface area buried reduces $f$ sub-linearly, giving 70S (prokaryotic) and 40S+60S = 80S (eukaryotic).</p>`),
  box('trap', 'Trap — Radius Units in RCF', r`<p>Always convert rotor radius to <b>centimeters</b> when using $1.118\times 10^{-5}\cdot r_{\text{cm}}\cdot (\text{rpm})^2$. Using meters underestimates RCF by $100\times$! Also note $r_{\max}$ (bottom), $r_{\text{av}}$ (mid), and $r_{\min}$ (top) give different $g$-forces.</p>`),
)}

${h3(3, 'Chromatography — Separation & Purification')}
${C(r`<p>Chromatography accounts for ~30% of GATE XL Biotechniques PYQs. Every mode partitions analytes between a <b>stationary phase</b> (resin/column) and a <b>mobile phase</b> (buffer/solvent/gas). Matching the molecular property (size, charge, hydrophobicity, polarity, ligand affinity) to the right resin is the most frequent MCQ pattern.</p>`)}
${MAP('Chromatographic Elution Profiles Compared', G.chromElution, 'Gel filtration (SEC) elutes largest biomolecules first near void volume V₀; Cation-exchange retains positively charged proteins until displaced by an increasing NaCl gradient; Affinity retains only tagged/cognate targets until competitive elution.')}
${MATRIX('Complete Chromatography Selector Table',
  ['Mode', 'Separation Property', 'Stationary Phase / Matrix', 'Elution Strategy & Classic Example'],
  [
    ['<b>Gel Filtration (SEC)</b>', '<b>Hydrodynamic volume</b> (Stokes radius / size)', 'Porous cross-linked Sephadex, Sepharose, Superdex', 'Isocratic buffer; <b>largest elutes first</b> ($V_0$). Desalting, native MW'],
    ['<b>Cation-Exchange</b>', r`Positive net charge ($\text{pH} < \text{pI}$)`, 'Negatively charged: <b>CM</b> (weak), <b>SP/S</b> (strong)', 'Increasing <b>[NaCl]</b> or increasing pH. Binds Lys/Arg-rich proteins'],
    ['<b>Anion-Exchange</b>', r`Negative net charge ($\text{pH} > \text{pI}$)`, 'Positively charged: <b>DEAE</b> (weak), <b>Q</b> (strong)', 'Increasing <b>[NaCl]</b> or decreasing pH. Binds Asp/Glu/DNA'],
    ['<b>Affinity</b>', 'Specific non-covalent ligand binding', 'Ni-NTA (His-tag), Glutathione (GST), Protein A/G (IgG), Heparin', 'Free competing ligand (e.g. <b>imidazole</b> for His-tag) or low pH'],
    ['<b>Hydrophobic Interaction (HIC)</b>', 'Surface hydrophobicity (native)', 'Phenyl / Butyl / Octyl agarose', 'Bind in <b>high salt</b> ((NH₄)₂SO₄); elute by <b>decreasing salt</b>'],
    ['<b>Reverse-Phase (RP-HPLC)</b>', 'Polarity / hydrophobicity', 'Non-polar <b>C8 / C18</b> silica beads', 'Polar elutes first; gradient of increasing organic solvent (<b>ACN/MeOH</b>)'],
    ['<b>Normal-Phase</b>', 'Polarity', 'Polar silica / alumina', 'Non-polar elutes first; increasing solvent polarity'],
    ['<b>GC / Gas Chrom.</b>', 'Volatility & polarity', 'Capillary coated liquid/polymer phase', 'Inert carrier gas (He, N₂); temperature ramp; FAMEs, volatiles'],
  ],
)}
${bento(
  span(6, F(r`SEC Partition Coefficient $K_{av}$`, r`$K_{av}=\dfrac{V_e-V_0}{V_t-V_0}$<br>$K_{av}=0\ (\text{excluded}),\quad K_{av}=1\ (\text{small})$`, r`plot $K_{av}$ vs $\log_{10}(\text{MW})$ for calibration; $V_0\approx 30\text{--}35\%$ of $V_t$`)),
  span(6, F(r`Resolution ($R_s$) & van Deemter Plate Height`, r`$R_s=\dfrac{2(t_{R2}-t_{R1})}{w_1+w_2} \qquad H=A+\dfrac{B}{u}+C u$`, r`baseline separation requires $R_s\ge 1.5$; $N=16(t_R/w)^2=L/H$`)),
)}
${grid(2,
  PTS('Quick Charge-to-Exchanger Rule (Exam Favorite)', [
    r`If $\mathbf{pH > pI}$, protein is <b>negatively charged</b> $\to$ bind to <b>Anion exchanger</b> (DEAE, Q).`,
    r`If $\mathbf{pH < pI}$, protein is <b>positively charged</b> $\to$ bind to <b>Cation exchanger</b> (CM, SP).`,
    r`Keep working buffer $\ge 1\text{--}2$ pH units away from pI for strong binding.`,
    r`<b>HIC vs RP-HPLC:</b> HIC uses high-salt aqueous buffers (keeps protein folded); RP-HPLC uses organic solvents (often denatures proteins).`,
  ]),
  box('trap', 'Trap — SEC Order & Shape Effect', r`<p>SEC separates by <b>hydrodynamic volume</b> (not strictly mass!). An elongated/fibrous protein or intrinsically disordered protein (IDP) elutes <b>earlier</b> than a compact globular protein of the exact same MW because its effective Stokes radius is larger.</p>`),
)}

${h3(4, 'Electrophoresis & Blotting')}
${C(r`<p>Charged biomolecules migrate in an electric field toward the electrode of opposite polarity at velocity $v = \mu E = qE/f$. Polyacrylamide gels (PAGE) provide fine sieving for proteins and small nucleic acids; agarose gels resolve large DNA fragments (100 bp-50 kb).</p>`)}
${MAP('SDS-PAGE Calibration & 2D-PAGE Separation', G.sdsPagePlot, 'Left: In SDS-PAGE, mobility scales linearly with log₁₀(MW) because SDS masks intrinsic charge. Right: 2D-PAGE separates proteins orthogonally by isoelectric point (IEF, pH 3–10) first and molecular weight second, resolving phosphorylated isoforms (P3 vs P3*).')}
${bento(
  span(6, F('Electrophoretic Mobility & Retardation', r`$v=\dfrac{qE}{f}=\mu E \qquad R_f=\dfrac{d_{\text{protein}}}{d_{\text{dye front}}}$`, r`in SDS-PAGE: $\log_{10}(\text{MW}) = a - b\,R_f$ (linear range)`)),
  span(6, F('Ferguson Plot (Native PAGE)', r`$\log_{10}\mu=\log_{10}\mu_0 - K_R\,T$`, r`$T$: % acrylamide; slope $K_R$ reflects molecular size/shape`)),
)}
${T('Electrophoretic Techniques Compared',
  ['Technique', 'Key Reagents / Gel', 'Separates By', 'Primary Application'],
  [
    ['<b>SDS-PAGE (Reducing)</b>', r`SDS ($1.4\text{ g/g}$ protein) + $\beta$-ME / DTT`, 'Subunit <b>MW only</b>', 'Purity check, monomer MW, Western blot input'],
    ['<b>SDS-PAGE (Non-reducing)</b>', r`SDS, <b>no</b> $\beta$-ME/DTT`, 'MW with S–S bonds intact', 'Detects inter-chain disulfide oligomers (e.g. IgG 150 kDa)'],
    ['<b>Native PAGE</b>', 'No SDS, no reducing agent', 'Charge + size + shape', 'Retains enzyme activity, detects native complexes'],
    ['<b>Isoelectric Focusing (IEF)</b>', 'Immobilized pH gradient (ampholytes)', '<b>Isoelectric point (pI)</b>', 'Stops where net charge $=0$; resolves PTMs (pI shifts)'],
    ['<b>2D-PAGE</b>', '1st: IEF; 2nd: SDS-PAGE', r`pI $\times$ MW (orthogonal)`, 'Proteomics, differential spot mapping, isoforms'],
    ['<b>Agarose / PFGE</b>', 'Agarose (0.7–2%) / pulsed field', 'DNA length (bp to Mb)', 'PCR/plasmid analysis; PFGE resolves whole chromosomes'],
    ['<b>Capillary (CE)</b>', 'Thin fused-silica capillary, high $V$', 'Charge/size ratio + EOF', 'Ultra-fast automated DNA sequencing, chiral purity'],
  ],
)}
${grid(2,
  STEPS('Role of Each Reagent in Laemmli SDS-PAGE', [
    r`<b>Acrylamide / Bis-acrylamide:</b> forms sieving mesh (higher % $\to$ smaller pores, resolves low-MW proteins).`,
    r`<b>TEMED + APS:</b> free-radical initiator & catalyst for polymerization.`,
    r`<b>SDS:</b> anionic detergent coating protein at constant charge/mass ratio; denatures secondary/tertiary structure.`,
    r`<b>$\beta$-ME / DTT:</b> reduces disulfide (-S-S-) bonds to -SH.`,
    r`<b>Glycine + Cl⁻ (stacking pH 6.8 → resolving pH 8.8):</b> isotachophoresis compresses sample into sharp thin bands.`,
  ]),
  box('key', 'Key Idea — Disulfide Cross-Link Diagnostic', r`<p>If a homodimer of two 30 kDa subunits is linked by a disulfide bond: <b>non-reducing SDS-PAGE</b> shows one band at <b>60 kDa</b>, while <b>reducing SDS-PAGE (+DTT)</b> shows one band at <b>30 kDa</b>. Non-covalent dimers show 30 kDa under both conditions!</p>`),
)}

${h3(5, 'Spectroscopy I — UV-Vis, Circular Dichroism & Fluorescence')}
${C(r`<p>Optical spectroscopy probes electronic and conformational transitions of biomolecules. It is the single highest-yield subtopic in GATE XL Biochemistry (<b>16 of 43 PYQs</b>), heavily testing Beer-Lambert calculations, intrinsic protein fluorescence, CD secondary structure signatures, and FRET.</p>`)}
${MAP('UV Absorption Spectra: Nucleic Acids vs Proteins', G.beerLambertUV, 'Purine/pyrimidine bases absorb strongly near 260 nm (π→π*). Proteins absorb near 280 nm primarily due to Trp (ε ≈ 5500) and Tyr (ε ≈ 1490 M⁻¹cm⁻¹), with minimal Phe contribution (257 nm).')}
${bento(
  span(6, F('Beer-Lambert Law & Transmittance', r`$A=\log_{10}\!\left(\dfrac{I_0}{I}\right)=-\log_{10}T=\varepsilon c l$`, r`$A=1\implies 90\%$ absorbed ($T=10\%$); $A=2\implies 99\%$ absorbed ($T=1\%$)`)),
  span(6, F(r`Nucleic Acid Purity Ratios ($A_{260}/A_{280}$)`, r`$\text{Pure dsDNA}\approx\mathbf{1.8}\quad|\quad\text{Pure RNA}\approx\mathbf{2.0}$`, r`$A_{260}=1 \approx 50\,\mu\text{g/mL}$ dsDNA, $40\,\mu\text{g/mL}$ RNA, $33\,\mu\text{g/mL}$ ssDNA`)),
  span(6, F('Fluorescence Quantum Yield & Lifetime', r`$\Phi=\dfrac{k_f}{k_f+k_{nr}} \quad \tau=\dfrac{1}{k_f+k_{nr}}$<br>$I_0/I=1+K_{SV}[Q]\ \ (\text{Stern-Volmer})$`, r`Stokes shift: $\lambda_{\text{em}}>\lambda_{\text{ex}}$ due to vibrational relaxation (Kasha’s rule)`)),
  span(6, F(r`FRET Efficiency & Förster Radius ($R_0$)`, r`$E=\dfrac{R_0^6}{R_0^6+r^6}=1-\dfrac{\tau_{DA}}{\tau_D}=1-\dfrac{F_{DA}}{F_D}$`, r`sensitive in $1\text{--}10\text{ nm}$ range; depends on $r^{-6}$, overlap $J$, and dipole $\kappa^2$`)),
)}
${MATRIX('Circular Dichroism (CD) & Fluorescence Quick Signatures',
  ['Probe / Mode', 'Spectral Region / Peak', 'Diagnostic Meaning'],
  [
    [r`<b>Far-UV CD: $\alpha$-helix</b>`, r`$190\text{--}250\text{ nm}$: <b>neg. 208 &amp; 222 nm</b>, pos. 193 nm`, r`Measures backbone amide ($n\to\pi^*$, $\pi\to\pi^*$) secondary structure`],
    [r`<b>Far-UV CD: $\beta$-sheet</b>`, '<b>neg. 215–218 nm</b>, pos. 195–198 nm', 'Single broad negative trough near 218 nm'],
    ['<b>Far-UV CD: Random coil</b>', '<b>neg. 195–200 nm</b>, slight pos. 212 nm', 'Indicates unfolded/denatured polypeptide (thermal melt $T_m$)'],
    ['<b>Near-UV CD</b>', r`$250\text{--}320\text{ nm}$`, 'Probes <b>tertiary structure</b> (asymmetric environment of Trp/Tyr/Phe/S–S)'],
    ['<b>Trp Fluorescence</b>', r`Ex $280\text{--}295\text{ nm}$ → Em $330\text{--}355\text{ nm}$`, r`Buried (hydrophobic): $\sim 330\text{ nm}$ (blue); exposed (unfolded): $\sim 350\text{ nm}$ (red)`],
    ['<b>Anisotropy / Polarization</b>', r`Polarized excitation ($I_\parallel, I_\perp$)`, r`Measures rotational tumbling $\to$ ligand binding &amp; complex MW`],
  ],
)}
${grid(2,
  box('key', 'Key Idea — FRET Dependence Checklist', r`<p>FRET requires: (1) <b>spectral overlap</b> between donor emission &amp; acceptor absorption, (2) proximity $r \approx 1\text{--}10\text{ nm}$ ($r^{-6}$), (3) favorable <b>dipole orientation</b> ($\kappa^2$, parallel best, perpendicular $=0$). It is <b>non-radiative</b> dipole-dipole coupling — NOT emission followed by reabsorption!</p>`),
  box('trap', 'Trap — A₂₆₀/A₂₈₀ Contamination', r`<p>A ratio <b>below 1.8</b> indicates <b>protein or phenol</b> contamination (absorbing at 280 nm). A low <b>$A_{260}/A_{230}$</b> (&lt; 2.0) signals salts (guanidine), EDTA, or carbohydrates. Also note: UV-Vis follows Beer-Lambert only in <b>dilute</b> solutions ($A < 1.5$).</p>`),
)}

${h3(6, 'Spectroscopy II — IR, Raman, Mass Spectrometry & NMR')}
${C(r`<p>Vibrational spectroscopy (IR/Raman) detects bond stretching/bending; Mass Spectrometry (MS) measures exact <b>mass-to-charge ratio ($m/z$)</b> to sequence peptides and identify intact proteins; NMR measures nuclear magnetic resonance in strong fields for atomic-resolution 3D structures and dynamics in solution.</p>`)}
${bento(
  span(6, F('ESI-MS Charge-State Deconvolution', r`For adjacent peaks $m_1 < m_2$ ($z_1 = z_2 + 1$):<br>$z_2=\dfrac{m_1-1}{m_2-m_1},\quad M=z_2(m_2-1)=z_1(m_1-1)$`, r`for positive mode ($\text{H}^+=1.008\text{ Da}$); subtract $1$ for $\text{H}^+$ mass`)),
  span(6, F('IR Hooke’s Law & Larmor Frequency (NMR)', r`$\bar{\nu}=\dfrac{1}{2\pi c}\sqrt{\dfrac{k}{\mu}} \qquad \omega_0=\gamma B_0$`, r`IR requires $\Delta\mu\neq 0$; Raman requires $\Delta\alpha\neq 0$; NMR requires spin $I\neq 0$`)),
)}
${T('IR, Raman, MS Ionization & NMR Essentials',
  ['Technique', 'Physical Basis / Selection Rule', 'Key Feature / Diagnostic Output', 'Typical Biomolecular Use'],
  [
    ['<b>FT-IR</b>', r`Dipole moment change ($\Delta\mu\neq 0$)`, r`Amide I ($\text{C=O}$, $1600\text{--}1700\text{ cm}^{-1}$), Amide II ($1540\text{ cm}^{-1}$)`, 'Secondary structure in D₂O, lipid membrane phase'],
    ['<b>Raman</b>', r`Polarizability change ($\Delta\alpha\neq 0$)`, 'Water is weak scatterer (ideal for aqueous samples)', r`Disulfide (S-S, $500\text{--}550\text{ cm}^{-1}$), heme/cofactors`],
    ['<b>MALDI-TOF MS</b>', 'Laser + crystalline matrix (soft)', r`Mostly <b>singly charged</b> $[M+H]^+$ ions; TOF $t\propto\sqrt{m/z}$`, 'Peptide mass fingerprinting, fast intact mass'],
    ['<b>ESI-MS</b>', 'Electrospray from solution (soft)', '<b>Multiply charged envelope</b> $[M+nH]^{n+}$; LC-MS coupled', 'Large intact proteins (100+ kDa), native complexes'],
    ['<b>MS/MS (Tandem)</b>', 'CID / ETD fragmentation', 'Produces <b>$b$-ions</b> (N-term) &amp; <b>$y$-ions</b> (C-term)', '<i>De novo</i> peptide sequencing, PTM site mapping (+80 Da PO₄)'],
    ['<b>1D / 2D NMR</b>', r`Nuclear spin ($^1\text{H}, ^{13}\text{C}, ^{15}\text{N}$, $I=\tfrac{1}{2}$)`, r`Chemical shift $\delta$ (ppm), $J$-coupling, <b>NOE ($\propto r^{-6}$)</b>`, r`Solution 3D structure ($<40\text{ kDa}$), dynamics, ligand screening`],
  ],
)}
${grid(2,
  PTS('Quick NMR & MS Facts (GATE XL Favorites)', [
    r`<b>Active NMR nuclei:</b> $^{1}\text{H}, ^{13}\text{C}, ^{15}\text{N}, ^{31}\text{P}, ^{19}\text{F}$ (all $I=1/2$). <b>Inactive:</b> $^{12}\text{C}, ^{16}\text{O}, ^{32}\text{S}$ ($I=0$).`,
    r`<b>2D NMR experiments:</b> COSY/TOCSY (through-bond $J$-coupling), <b>NOESY</b> (through-space, $<5\text{ Å}$ distance restraints), HSQC ($^1\text{H}$–$^{15}\text{N}$ backbone fingerprint).`,
    r`<b>MS Mass Analyzers:</b> Quadrupole (m/z filter), TOF (fastest, wide mass range), Orbitrap &amp; FT-ICR (highest mass resolution/accuracy).`,
  ]),
  box('trap', 'Trap — ESI vs MALDI & NOE Distance', r`<p><b>ESI</b> produces multiply charged peaks so even a 60 kDa protein falls inside $m/z < 2000$. <b>MALDI</b> produces mostly $z=+1$ ions. Remember: NOE falls off as $\mathbf{r^{-6}}$ (just like FRET), limiting NOESY to protons within $\sim 5\text{ Å}$.</p>`),
)}

${h3(7, 'Immunotechniques — ELISA, RIA & Western Blotting')}
${C(r`<p>Immunotechniques exploit the extraordinary specificity and affinity ($K_D \sim 10^{-9}\text{--}10^{-11}\text{ M}$) of antibody–antigen recognition. Signal amplification through enzymes (HRP/AP) or radioisotopes enables detection down to <b>picogram–femtogram</b> levels in complex serum or cell lysates.</p>`)}
${MAP('Four ELISA Formats Compared', G.elisaTypes, 'Direct ELISA uses a single enzyme-labeled primary Ab. Indirect adds an enzyme-labeled secondary Ab for signal amplification (HIV screening). Sandwich captures Ag between two antibodies recognizing distinct epitopes. Competitive ELISA yields a signal inversely proportional to [Ag] — ideal for small haptens.')}
${T('Immunoassays & Blotting Techniques',
  ['Technique', 'Label / Readout', 'Sensitivity / Target', 'Distinguishing Feature & Use'],
  [
    ['<b>ELISA</b>', 'HRP (TMB) / AP (pNPP) / chemilumin.', r`$\text{pg-ng/mL}$ · Ag or Ab`, 'No radiation, 96-well HTS; Sandwich best for large proteins'],
    ['<b>RIA (Radioimmunoassay)</b>', r`Radioisotope ($^{125}\text{I}, ^3\text{H}$)`, r`<b>$\text{pg-fg/mL}$</b> · tiny haptens`, '<b>Most sensitive</b> classic competitive assay (insulin, steroids)'],
    ['<b>Western Blot (Immuno.)</b>', 'SDS-PAGE → PVDF/NC → Ab + ECL', 'Confirms <b>size + identity</b>', 'Blocking (BSA/milk) prevents non-specific Ab binding'],
    ['<b>Southern / Northern</b>', 'Labeled DNA/RNA probe', 'DNA (Southern) / RNA (Northern)', 'Mnemonic: <b>SNoW DRoP</b> (S→D, N→R, W→P)'],
    ['<b>Co-IP / Pull-down</b>', 'Protein A/G beads + Ab (or GST/His)', 'Protein–protein complexes', 'Identifies endogenous binding partners; blot with anti-prey Ab'],
    ['<b>Immunofluorescence (IF)</b>', 'Fluorophore-conjugated Ab', 'Subcellular localization', 'Uses fixed, permeabilized cells + DAPI nuclear counterstain'],
  ],
)}
${grid(2,
  box('key', 'Key Idea — Why Blocking & Isotype Controls Matter', r`<p><b>Blocking</b> (3-5% non-fat milk or BSA in PBST) saturates empty hydrophobic sites on the plate or membrane so primary/secondary antibodies cannot stick non-specifically. Note: use <b>BSA</b> (not milk/casein) for phospho-specific Western blots because casein is itself phosphorylated!</p>`),
  box('trap', 'Trap — Monoclonal vs Polyclonal & Sandwich', r`<p><b>Sandwich ELISA</b> requires a molecule large enough to display <b>two non-overlapping epitopes</b> simultaneously. Small haptens (steroids, drugs) only fit one Ab, so they must use <b>Competitive ELISA or RIA</b>. In GATE XL 2025 Q34, <b>RIA</b> is recognized as one of the most sensitive immunoassays.</p>`),
)}

${h3(8, 'Flow Cytometry & FACS')}
${C(r`<p>Flow cytometry analyzes thousands of single cells per second as hydrodynamic focusing forces them single-file past one or more laser beams. Scattered light reports morphology without dyes, while fluorescence channels simultaneously quantify surface markers (CD4/CD8), DNA content (cell cycle), or viability/apoptosis.</p>`)}
${MAP('FACS Gating & 4-Quadrant Apoptosis Analysis', G.facsPlot, 'Left: Forward Scatter (FSC) measures relative cell size and Side Scatter (SSC) measures internal granularity, cleanly resolving lymphocytes, monocytes, and granulocytes. Right: Annexin V–FITC binds exposed phosphatidylserine while PI enters only membrane-compromised cells.')}
${T('Flow Cytometry Signals & Common Fluorophores',
  ['Parameter / Dye', 'What It Measures', 'Typical Interpretation'],
  [
    ['<b>FSC (Forward Scatter)</b>', r`Low-angle diffracted light ($0.5\text{--}5^\circ$)`, 'Proportional to <b>cell size / diameter</b>'],
    ['<b>SSC (Side Scatter)</b>', '90° refracted &amp; reflected light', 'Proportional to <b>granularity / internal complexity</b> (nucleus, granules)'],
    ['<b>Annexin V-FITC</b>', 'Phosphatidylserine (PS) flipped to outer leaflet', r`Positive in <b>early &amp; late apoptosis</b> (needs $\text{Ca}^{2+}$)`],
    ['<b>Propidium Iodide (PI)</b>', 'Intercalates DNA (membrane-impermeable)', 'Enters <b>dead / necrotic / late apoptotic</b> cells; also cell cycle (G₁/S/G₂)'],
    ['<b>Cell Cycle Histogram (PI)</b>', 'DNA content in fixed/permeabilized cells', '<b>G₁: 2N</b> peak · <b>S: 2N-4N</b> bridge · <b>G₂/M: 4N</b> peak (2× fluorescence)'],
    ['<b>FACS Sorting</b>', 'Electrostatic deflection of charged droplets', 'Physically isolates live pure cell populations (e.g. CD4⁺ T cells)'],
  ],
)}
${grid(2,
  DEF('Fluorescence Compensation', r`When multiple fluorophores (e.g. FITC, PE, APC) are used together, emission tails spill over into adjacent detectors. <b>Compensation</b> mathematically subtracts spectral bleed-through using single-stain controls.`),
  box('trap', 'Trap — Sub-G₁ Peak & Live Sorting', r`<p>In fixed-cell PI cell-cycle histograms, fragmented DNA from apoptotic cells appears as a <b>sub-G₁ ($<2\text{N}$) peak</b>. Remember: <b>Annexin V/PI viability assays</b> must be run on <b>unfixed live cells</b>; fixing permeabilizes all membranes and makes every cell PI⁺!</p>`),
)}

${h3(9, 'Structural Biology — X-Ray Crystallography & Cryo-EM')}
${C(r`<p>Determining the 3D atomic structure of proteins, enzymes, and macromolecular machines relies on three complementary pillars: <b>X-ray crystallography</b> (any size, needs crystals), <b>solution NMR</b> (small/dynamic proteins, $<40\text{ kDa}$), and <b>single-particle cryo-EM</b> (large complexes &amp; membrane proteins, no crystals needed).</p>`)}
${bento(
  span(6, F('Bragg’s Law (X-Ray Diffraction)', r`$n\lambda=2d\sin\theta$`, r`constructively diffracted waves yield spots; smaller $d$ (larger $\theta$) = higher resolution`)),
  span(6, F('The Phase Problem & Resolution Metrics', r`$\rho(x,y,z)=\dfrac{1}{V}\sum_{h,k,l}|F_{hkl}|e^{i\phi_{hkl}}e^{-2\pi i(hx+ky+lz)}$`, r`detectors measure intensity $I\propto|F|^2$ but lose phase $\phi$; solved via MR, MIR, or MAD`)),
)}
${MATRIX('3D Structure Determination Pillars Compared',
  ['Method', 'Size Limit', 'Sample State', 'Core Principle & Limitation'],
  [
    ['<b>X-Ray Crystallography</b>', 'No upper limit (even viruses)', 'Ordered single crystal', r`X-rays scatter off <b>electron cloud</b>; limited by crystallization &amp; phase problem; $H$ atoms invisible unless $<1.0\text{ Å}$`],
    ['<b>Single-Particle Cryo-EM</b>', r`$>50\text{--}100\text{ kDa}$ (best for large)`, 'Flash-frozen vitreous ice', 'No crystals needed; 2D projections aligned &amp; averaged to 3D map; captures <b>multiple conformations</b>'],
    ['<b>Solution NMR</b>', r`Best $<40\text{ kDa}$`, 'Concentrated isotope-labeled soln.', r`NOE restraints ($r^{-6}$) &amp; $J$-couplings; excels at <b>dynamics &amp; IDPs</b>`],
    ['<b>Small-Angle X-Ray (SAXS)</b>', 'Wide range (10 kDa–MDa)', 'Dilute solution', r`Low-resolution ($10\text{--}20\text{ Å}$) envelope, radius of gyration $R_g$, flexibility`],
  ],
)}
${grid(2,
  PTS('Solving the X-Ray Phase Problem', [
    r`<b>Molecular Replacement (MR):</b> borrows phases from a homologous known structure ($>30\%$ identity).`,
    r`<b>MIR (Multiple Isomorphous Replacement):</b> heavy-atom soaking (Hg, Pt, Au) shifts spot intensities.`,
    r`<b>MAD / SAD (Anomalous Dispersion):</b> tunes synchrotron X-rays to absorption edge of <b>selenomethionine (SeMet)</b>.`,
  ]),
  box('key', 'Key Idea — Ramachandran & B-Factor', r`<p>Structure quality is validated via the <b>Ramachandran plot</b> ($\phi, \psi$ backbone torsion angles), <b>R-factor / $R_{\text{free}}$</b> (agreement with diffraction data; good $<0.25$), and <b>B-factor</b> (atomic thermal mobility / flexibility).</p>`),
)}

${h3(10, 'Molecular Interaction & Chromatin Assays — SPR, ITC & ChIP')}
${C(r`<p>Biophysical interaction assays measure <b>binding stoichiometry ($n$)</b>, <b>equilibrium affinity ($K_D$)</b>, <b>kinetics ($k_{\text{on}}, k_{\text{off}}$)</b>, and <b>thermodynamics ($\Delta H, \Delta S, \Delta G$)</b> directly in real time, while chromatin immunoprecipitation (ChIP) maps protein-DNA binding genome-wide <i>in vivo</i>.</p>`)}
${bento(
  span(6, F('SPR Kinetics & Equilibrium Constant', r`$K_D=\dfrac{k_{\text{off}}}{k_{\text{on}}}=\dfrac{[P][L]}{[PL]} \qquad R_{eq}=\dfrac{R_{\max}[L]}{K_D+[L]}$`, r`label-free real-time evanescent wave; $\text{RU}\propto$ bound mass on gold chip`)),
  span(6, F('ITC Thermodynamics & Affinity', r`$\Delta G^\circ=\Delta H^\circ-T\Delta S^\circ=RT\ln K_D$`, r`<b>direct label-free heat</b> measurement; sigmoidal fit gives $n$, $K_a$ ($1/K_D$), and $\Delta H$`)),
)}
${T('Biophysical Interaction & Protein-DNA Assays',
  ['Assay', 'Label?', 'Direct Outputs', 'Key Requirement / Advantage'],
  [
    ['<b>SPR (Surface Plasmon Res.)</b>', '<b>No</b> (label-free)', r`$k_{\text{on}}, k_{\text{off}}, K_D$`, 'Ligand immobilized on Au sensor chip; detects binding in real time'],
    ['<b>ITC (Isothermal Titration Cal.)</b>', '<b>No</b> (label-free)', r`$n, K_D, \Delta H, \Delta S, \Delta G$`, 'Gold standard for thermodynamics; works purely in solution'],
    ['<b>MST / Microscale Thermoph.</b>', 'Yes (fluor.)', r`$K_D$ (pM-mM)`, r`Low sample volume ($\mu\text{L}$); works in crude lysates/buffers`],
    ['<b>EMSA (Gel Shift Assay)</b>', 'Radio / fluor. DNA', 'Qualitative DNA binding', 'Protein-DNA complex migrates <b>slower</b> than free DNA; supershift w/ Ab'],
    ['<b>DNase I Footprinting</b>', 'End-labeled DNA', 'Exact binding base pairs', 'Bound protein protects region from cleavage → blank gap on gel'],
    ['<b>ChIP-qPCR / ChIP-seq</b>', 'Specific Ab', '<i>In vivo</i> TF/histone sites', 'Formaldehyde cross-link → shear → IP → reverse cross-link → PCR/seq'],
    ['<b>Yeast Two-Hybrid (Y2H)</b>', 'Genetic (GAL4)', 'Binary PPI in nucleus', 'DBD (bait) + AD (prey) reconstitute reporter transcription'],
  ],
)}
${box('trap', 'Trap — Enthalpy vs Entropy in ITC', r`<p>Binding is spontaneous whenever $\Delta G^\circ < 0$. An <b>exothermic</b> peak (downward spike) indicates $\Delta H < 0$ (favorable H-bonds/electrostatics), while an <b>endothermic</b> peak ($\Delta H > 0$) can still bind strongly if driven by favorable entropy ($-T\Delta S < 0$, e.g. hydrophobic desolvation).</p>`)}

${h3(11, 'Worked Examples (GATE XL PYQ Archetypes)')}
${grid(2,
  ex('Example 1 · Microscopy Resolution Limit (GATE XL 2024 Q84)', r`<p>A fluorescence microscope with an oil-immersion objective of $\text{NA}=1.5$ is used with light of $\lambda=600\text{ nm}$. Find the Rayleigh lateral resolution limit.</p><p><b>Solution:</b> Apply the Rayleigh criterion directly:</p><p>$d = \dfrac{0.61\,\lambda}{\text{NA}} = \dfrac{0.61\times 600\text{ nm}}{1.5} = \dfrac{366}{1.5} = 244\text{ nm}$.</p>`, r`Answer: $\mathbf{244\text{ nm}}$`),
  ex('Example 2 · Beer–Lambert from %T (GATE XL 2026 Q46)', r`<p>A solution shows $T=20\%$ in a $l=2.5\text{ cm}$ cuvette with $\varepsilon=12{,}000\text{ dm}^3\text{mol}^{-1}\text{cm}^{-1}$. Find concentration in $\times 10^{-5}\text{ mol/dm}^3$.</p><p><b>Solution:</b> Convert transmittance to absorbance: $A = -\log_{10}(0.20) = \log_{10}(5) = 0.69897$.</p><p>$c = \dfrac{A}{\varepsilon l} = \dfrac{0.69897}{12000\times 2.5} = 2.3299\times 10^{-5}\text{ mol/dm}^3$.</p>`, r`Answer: $\mathbf{2.33\times 10^{-5}\text{ mol/dm}^3}$`),
)}
${grid(2,
  ex('Example 3 · Extinction Coefficient (GATE XL 2024 Q35)', r`<p>A $10\text{ mM}$ biomolecule solution in a $10\text{ mm}$ cuvette absorbs $90\%$ of incident light at $280\text{ nm}$. Find $\varepsilon$.</p><p><b>Solution:</b> Absorbs $90\% \implies T = 10\% = 0.10 \implies A = -\log_{10}(0.10) = 1.0$. Convert units: $c=0.01\text{ M}$, $l=1.0\text{ cm}$.</p><p>$\varepsilon = \dfrac{A}{cl} = \dfrac{1.0}{0.01\times 1.0} = 100\text{ M}^{-1}\text{cm}^{-1}$.</p>`, r`Answer: $\mathbf{100\text{ M}^{-1}\text{cm}^{-1}}$`),
  ex('Example 4 · Centrifugation RCF (rpm → ×g)', r`<p>A fixed-angle rotor has radius $r=10\text{ cm}$ and spins at $12{,}000\text{ rpm}$. Calculate the relative centrifugal force (RCF).</p><p><b>Solution:</b> Use the standard cm-rpm formula:</p><p>$\text{RCF} = 1.118\times 10^{-5}\cdot r_{\text{cm}}\cdot(\text{rpm})^2 = 1.118\times 10^{-5}\times 10\times(12000)^2$.</p><p>$\text{RCF} = 1.118\times 10^{-4}\times 1.44\times 10^8 = 16{,}099.2\times g$.</p>`, r`Answer: $\mathbf{16{,}099\ \times g}$`),
)}
${grid(2,
  ex(r`Example 5 · SDS-PAGE Molecular Weight from $R_f$`, r`<p>Two standards migrate to $R_f=0.20$ ($100\text{ kDa}$) and $R_f=0.70$ ($25\text{ kDa}$). An unknown protein migrates to $R_f=0.45$. Estimate its MW.</p><p><b>Solution:</b> Since $\log_{10}(\text{MW})$ is linear in $R_f$, $R_f=0.45$ is the exact midpoint of $0.20$ and $0.70$.</p><p>Slope $m = \dfrac{\log_{10}(25)-\log_{10}(100)}{0.70-0.20} = -1.2041$; $\log_{10}(\text{MW}) = 2.0 - 1.2041(0.25) = 1.6990 \implies \text{MW} = 10^{1.6990} = \sqrt{100\times 25}$.</p>`, r`Answer: $\mathbf{50.0\text{ kDa}}$`),
  ex(r`Example 6 · $K_D$ & $\Delta G^\circ$ from SPR`, r`<p>An antibody–antigen pair shows $k_{\text{on}}=2.0\times 10^5\text{ M}^{-1}\text{s}^{-1}$ and $k_{\text{off}}=4.0\times 10^{-3}\text{ s}^{-1}$ at $298\text{ K}$. Find $K_D$ and $\Delta G^\circ$.</p><p><b>Solution:</b> $K_D = \dfrac{k_{\text{off}}}{k_{\text{on}}} = \dfrac{4.0\times 10^{-3}}{2.0\times 10^5} = 2.0\times 10^{-8}\text{ M} = 20\text{ nM}$.</p><p>$\Delta G^\circ = RT\ln K_D = 8.314\times 298\times\ln(2.0\times 10^{-8}) = -43{,}924\text{ J/mol}$.</p>`, r`Answer: $K_D=\mathbf{20\text{ nM}},\ \Delta G^\circ=\mathbf{-43.9\text{ kJ/mol}}$`),
)}

${h3(12, 'Quick Reference — ESI-MS Deconvolution & Final Checklist')}
${grid(2,
  ex('Bonus · ESI-MS Mass (GATE XL 2024 Q46)', r`<p>Two adjacent positive-mode ESI-MS peaks appear at $m/z_1 = 2960.6$ and $m/z_2 = 3552.5$. Find the charge $z_2$ and intact protein mass $M$.</p><p><b>Solution:</b> $z_2 = \dfrac{m_1 - 1}{m_2 - m_1} = \dfrac{2959.6}{591.9} = 5.00 \implies z_1 = 6$. Protein mass $M = z_1(m_1 - 1) = 6\times 2959.6 = 17{,}757.6\text{ Da}$.</p>`, r`Answer: $z_1=6,\ M=\mathbf{17{,}757.6\text{ Da}}$`),
  DIMCHK('Unit Sanity Checks Before Boxing NAT Answers', [
    r`<b>RCF:</b> radius in <b>cm</b>, speed in <b>rpm</b>, constant $1.118\times 10^{-5}$.`,
    r`<b>Beer–Lambert:</b> $c$ in $\text{M}$ ($\text{mol/dm}^3$), $l$ in $\text{cm}$, $\varepsilon$ in $\text{M}^{-1}\text{cm}^{-1}$; $90\%$ absorbed $\implies A=1$.`,
    r`<b>Resolution:</b> $d=0.61\lambda/\text{NA}$ in the same unit as $\lambda$ (nm).`,
    r`<b>$K_D$:</b> $k_{\text{off}}/k_{\text{on}}$ gives Molar; smaller $K_D$ = tighter binding.`,
  ]),
)}
${PTS('Last-Minute Exam Hall Checklist', [
  r`<b>Microscopy:</b> Bright-field/Phase/DIC/Fluorescence ($200\text{ nm}$); Confocal adds pinhole (3D); SEM (surface SE, $1\text{--}10\text{ nm}$); TEM (internal transmitted $e^-$, $0.1\text{--}0.2\text{ nm}$).`,
  r`<b>Centrifugation:</b> Differential (mass, crude), Rate-zonal (S, sucrose, stop in time), Isopycnic ($\rho$, CsCl equilibrium). Svedberg units are <b>not</b> additive.`,
  r`<b>Chromatography:</b> SEC (hydrodynamic volume, largest first); Cation-exchanger (CM/SP) binds $\text{pH}<\text{pI}$; Anion-exchanger (DEAE/Q) binds $\text{pH}>\text{pI}$; HIC binds high salt, RP-HPLC elutes w/ organic solvent.`,
  r`<b>Electrophoresis:</b> SDS-PAGE = MW only (DTT breaks S-S); IEF = pI; 2D-PAGE = IEF × SDS; SNoW DRoP for Southern/Northern/Western blots.`,
  r`<b>Spectroscopy:</b> DNA $260\text{ nm}$ ($A_{260}/A_{280}=1.8$); Protein $280\text{ nm}$ (Trp > Tyr); CD $\alpha$-helix ($208, 222\text{ nm}$), $\beta$-sheet ($218\text{ nm}$); FRET &amp; NOE both scale as $r^{-6}$.`,
  r`<b>Immuno / FACS / Structural / Binding:</b> Sandwich (2 epitopes), Competitive (haptens), RIA (highest sensitivity); FSC (size), SSC (granularity); Bragg $n\lambda=2d\sin\theta$; SPR ($k_{\text{on}}/k_{\text{off}}$) &amp; ITC ($\Delta H, \Delta S, n, K_D$) are label-free.`,
])}
{{CTA}}`
