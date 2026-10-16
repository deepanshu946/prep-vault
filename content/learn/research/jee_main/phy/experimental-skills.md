---
chapter: experimental-skills
name: Experimental Skills
nta_topics: ["Familiarity with the basic approach and observations of the experiments and activities (recalled, verify): vernier callipers; screw gauge; simple pendulum (dissipation of energy by plotting amplitude-squared vs time); metre scale, mass of an object by principle of moments; Young's modulus of the material of a wire; surface tension of water by capillary rise and effect of detergents; coefficient of viscosity by terminal velocity of a spherical body; speed of sound in air at room temperature with a resonance tube; specific heat capacity of a solid and a liquid by method of mixtures; resistivity of a wire using a metre bridge; resistance of a given wire using Ohm's law; resistance and figure of merit of a galvanometer by half-deflection method; focal length of a convex mirror, concave mirror and convex lens using parallax method; plot of angle of deviation vs angle of incidence for a triangular prism; refractive index of a glass slab using a travelling microscope; characteristic curves of a p-n junction diode in forward and reverse bias; characteristic curves of a Zener diode and its reverse breakdown voltage; identification of diode, LED, resistor and capacitor from a mixed collection (list from eSaral via `_syllabus.md`, paraphrased; verify)"]
ncert: ["XI and XII Laboratory Manual (Physics): the matching experiments", "XI: Units and Measurements (least count and errors)"]
reference_books: ["NCERT Laboratory Manual Physics Class XI: Vernier Callipers; Screw Gauge; Simple Pendulum", "NCERT Laboratory Manual Physics Class XII: Metre Bridge; Galvanometer (half deflection); Prism; Travelling Microscope"]
tier: low
confidence: medium
---
## Subtopics (revision order)
- measuring-instruments: vernier callipers and screw gauge least count, zero error, readings; least count from data; error propagation in an experiment.
- experiments: the formula, graph and main source of error for each listed experiment (0 tagged PYQs: such questions are tagged into their own physics chapters).

## Must-know formulas
### Instruments
**Vernier least count**: $LC=1\,\text{MSD}-1\,\text{VSD}$; if $N$ VSD $=(N-1)$ MSD then $LC=\frac{\text{MSD}}{N}$
**General vernier**: if $n$ VSD $=m$ MSD, then $LC=\left(1-\frac{m}{n}\right)\text{MSD}$ (for $m<n$)
**Vernier reading**: $\text{MSR}+(\text{coinciding VSD})\times LC-\text{(zero error)}$
**Screw gauge**: pitch $=\frac{\text{linear distance}}{\text{rotations}}$, $LC=\frac{\text{pitch}}{\text{circular divisions}}$
**Screw reading**: $\text{MSR}+(\text{CSR})\times LC-\text{(zero error)}$
### Experiments
**Simple pendulum**: $T=2\pi\sqrt{\frac{L}{g}}$, $L$ = thread length + bob radius; slope of $L$ vs $T^2$ is $\frac{g}{4\pi^2}$
**Error in g**: $\frac{\Delta g}{g}=\frac{\Delta L}{L}+2\frac{\Delta T}{T}$
**Young's modulus (Searle's)**: $Y=\frac{MgL}{\pi r^2\Delta l}$
**Capillary rise**: $h=\frac{2T\cos\theta}{r\rho g}$
**Terminal velocity (Stokes)**: $v_t=\frac{2r^2(\rho-\sigma)g}{9\eta}$
**Resonance tube**: $l_1+e=\frac\lambda4$, $l_2+e=\frac{3\lambda}4$, so $v=2f(l_2-l_1)$, $e=\frac{l_2-3l_1}{2}$ (end correction about $0.3d$)
**Method of mixtures**: $m_1c_1(T_1-T)=(m_2c_2+m_cc_c)(T-T_2)$ (heat lost = heat gained, calorimeter included)
**Metre bridge**: $\frac RX=\frac{l}{100-l}$ (R in the left gap, l from the left end, cm); $\rho=\frac{XA}{L}=\frac{X\pi r^2}{L}$
**Half deflection**: $G=\frac{RS}{R-S}$ ($G\approx S$ when $R\gg S$); figure of merit $k=\frac{E}{(R+G)\theta}$
**Mirror and lens (u-v method)**: $\frac1f=\frac1v+\frac1u$ (mirror), $\frac1f=\frac1v-\frac1u$ (lens)
**Prism**: $n=\frac{\sin\frac{A+\delta_m}{2}}{\sin\frac A2}$ from the minimum of the $i$-$\delta$ curve
**Travelling microscope**: $n=\frac{\text{real depth}}{\text{apparent depth}}=\frac{R_3-R_1}{R_3-R_2}$ ($R_1$ mark without slab, $R_2$ mark through slab, $R_3$ top surface)
**Diode**: dynamic resistance $r=\frac{\Delta V}{\Delta I}$ from the forward curve

## Standard results and shortcuts
- $n$-th MSD coinciding with $(n+1)$-th VSD (vernier longer than usual): $LC=\frac{\text{MSD}}{n+1}$ (jee_main-20240409s1-q20 form).
- 50 VSD = 49 MSD of 0.5 mm: LC = 0.01 mm. 50 VSD = 48 MSD of 0.05 mm: LC = 0.002 mm. 20 VSD = 19 MSD with LC 0.1 mm: MSD = 2 mm.
- Screw gauge: 5 rotations move 2.5 mm, 100 divisions: LC = 0.005 mm. Pitch up 75% and divisions down 50%: LC times 3.5.
- Least count implied by a data set is the place value of the last recorded digit (1.24, 1.25, 1.23 mm: 0.01 mm).
- Pendulum amplitude-squared vs time: an exponential decay (energy loss).
- Identifying components with a multimeter: resistor conducts equally both ways; diode one way only; LED one way and glows; capacitor shows a deflection that dies away.

## Method templates
- **Least count questions**: write 1 VSD in MSD from the coincidence statement, subtract from 1 MSD, multiply by the MSD value.
- **Reading with zero error**: add MSR and the vernier or circular part, then subtract the zero error with its sign.
- **Error in a derived quantity**: relative errors add, each multiplied by its power; use the least count as the absolute error of a single reading.
- **Graph-based experiments**: identify what is plotted against what so that the slope or intercept is the target (L vs $T^2$, $1/v$ vs $1/u$, $i$-$\delta$ minimum).

## Common traps and misconceptions
- Zero error sign: positive when the zero of the vernier (or circular scale) is past the main zero with the jaws closed; the correction is the negative of the error.
- Pendulum length is measured to the centre of the bob.
- Metre bridge: use $100-l$ for the other gap and interchange R and X to remove end errors.
- Resonance tube: the first resonance length is $\lambda/4$ only after adding the end correction.
- Half-deflection formula requires the shunt to be across the galvanometer only, with R unchanged.

## How JEE Main asks it
Almost all tagged items are instrument least-count or reading questions (integer or MCQ), often with a twist (unusual coincidence, changed pitch). Experiment-specific questions (metre bridge, resonance tube, pendulum, prism) appear but are tagged to their parent chapters, and many are diagram-based.

## PYQ evidence
20 tagged (2024 10, 2025 3, 2026 7; none in 2019): all `measuring-instruments`. Small sample; experiments proper are counted in other chapters.
- jee_main-20240130s2-q20: "If 50 Vernier divisions are equal to 49 main scale divisions of a travelling microscope and one smallest reading of main scale is 0.5 mm the Vernier constant of travelling microscope is:"
- jee_main-20240409s1-q20: "One main scale division of a vernier caliper is equal to m units. If $n^{th}$ division of main scale coincides with $(n+1)^{th}$ division of vernier scale, the least count of the vernier caliper is :"
- jee_main-20250124s1-q49: "The least count of a screw gauge is 0.01 mm. If the pitch is increased by 75% and number of divisions on the circular scale is reduced by 50%, the new least count will be $\_\_\_\_\_\_\times10^{-3}$ mm"
- jee_main-20260128s2-q37: "In an experiment, a set of reading are obtained as follows - 1.24 mm, 1.25 mm, 1.23 mm, 1.21 mm. The expected least count of the instrument used in recording these readings is ______mm."
- jee_main-20260404s1-q26: "In a screw gauge when the circular scale is given five complete rotations it moves linearly by $2.5$ mm. If the circular scale has $100$ divisions, the least count of screw gauge is ________ mm."

## Figures worth drawing
- Vernier scale close-up with MSR and the coinciding division; zero error cases (positive and negative).
- Screw gauge with sleeve, thimble and reference line; zero error cases.
- One-line-per-experiment table: what is measured, formula, graph, main error.
- Metre bridge and resonance tube sketches.

## Needs verification
- The 18-experiment list wording is from eSaral (secondary) as paraphrased in `_syllabus.md`, not the NTA PDF.
- Screw gauge zero-error sign convention (circular-scale zero below the reference line = positive error) is the standard lab-manual rule as recalled; recheck with the NCERT Laboratory Manual before printing.
- Microscope relation labels $R_1,R_2,R_3$ follow the NCERT lab manual order as recalled; the formula itself (real/apparent) is safe.
