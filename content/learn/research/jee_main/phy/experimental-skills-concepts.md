# Experimental Skills: JEE Main concept research

Chapter id: `experimental-skills`. Base notes: `experimental-skills.md` in this folder. Items marked **(verify)** are doubtful or could not be checked against a primary source. Examples marked **(own)** were composed for this sheet and are not from a source.

## 1. Concept map (teaching order)

- **Vernier callipers**: measures lengths and diameters to a fraction of the main-scale division. Principle: a sliding scale whose divisions are slightly shorter than the main-scale divisions. Measured: the coinciding vernier division gives the fractional part. Formula: LC = 1 MSD − 1 VSD.
- **Screw gauge (micrometer screw gauge)**: measures thickness or wire diameter. Principle: one turn of the thimble advances the screw by the pitch. Measured: main-scale reading plus circular-scale fraction. Formula: LC = pitch / number of circular divisions.
- **Simple pendulum**: measures g (or studies damping). Principle: T = 2π√(L/g) for small amplitude. Measured: time for many oscillations. Formula: g = 4π²L/T². Length is thread length plus bob radius. Damped form: amplitude decays exponentially with time, so a plot of amplitude against time falls off as an exponential.
- **Metre scale and principle of moments**: finds the mass of a body by balancing it on a metre scale. Principle: clockwise moment equals anticlockwise moment. Formula: m = M(x/y) with x and y the distances from the pivot (verify the exact arrangement against the lab manual).
- **Searle's method (Young's modulus of a wire)**: measures the extension of a long wire under load. Principle: Hooke's law within the elastic limit. Measured: the load, the original length, the radius (from a screw gauge) and the extension (a sensitive lever arrangement with a micrometer). Formula: Y = MgL/(πr²l).
- **Surface tension by capillary rise**: height of water in a narrow tube. Principle: upward pull of surface tension balances the weight of the column. Formula: h = 2T cosθ/(rρg), so h is inversely proportional to r (Jurin's law).
- **Viscosity by terminal velocity (Stokes' method)**: a small sphere falls through a liquid. Principle: at terminal velocity the drag, buoyancy and weight balance. Formula: v_t = 2r²(ρ − σ)g/(9η). A plot of v against r² is a straight line through the origin.
- **Speed of sound by resonance tube**: air column resonance. Principle: resonance at lengths spaced by λ/2. Formula: v = 2f(l₂ − l₁), with end correction e from l₂ − 3l₁ = 2e.
- **Specific heat by method of mixtures**: heat lost equals heat gained. Calorimeter (and stirrer) water equivalent must be included.
- **Metre bridge (resistivity, resistance of a wire)**: a Wheatstone bridge with a uniform wire. Formula: X = R(100 − l)/l, and ρ = Xπr²/L.
- **Ohm's law**: V = IR. The slope of a V–I graph gives R. Resistance of a given wire is found this way.
- **Galvanometer (half-deflection)**: finds G and the figure of merit. A shunt S is put across the galvanometer. Formula: G = RS/(R − S).
- **Focal length by parallax**: concave mirror (object at centre of curvature, u = v = 2f), convex lens (1/f = 1/v − 1/u with sign convention), convex mirror (via a lens-based method, verify the exact formula).
- **Prism (i–δ curve)**: plot of deviation against incidence angle. The minimum deviation gives μ = sin((A + δm)/2)/sin(A/2).
- **Travelling microscope and refractive index of a glass slab**: μ = real depth / apparent depth.
- **Diode, Zener diode and component identification**: characteristic curves, knee (cut-in) voltage, reverse breakdown. A multimeter identifies the component type.

## 2. Formulas and key results

### Least count (LC)

Vernier callipers:
$$LC = 1\,\text{MSD} - 1\,\text{VSD}$$

If $n$ vernier divisions equal $(n-1)$ main-scale divisions, then
$$LC = \frac{\text{MSD}}{n}$$

If the $n$-th main-scale division coincides with the $(n+1)$-th vernier division, then $n$ MSD equals $(n+1)$ VSD and
$$LC = \frac{\text{MSD}}{n+1}$$

Screw gauge:
$$\text{pitch} = \frac{\text{linear advance}}{\text{number of rotations}}, \qquad LC = \frac{\text{pitch}}{\text{circular divisions}}$$

### Reading and zero error

Vernier reading:
$$\text{Observed reading} = \text{MSR} + (\text{coinciding VSD}) \times LC$$

Screw gauge reading:
$$\text{Observed reading} = \text{PSR} + (\text{CSR}) \times LC$$

Zero error (e) is found with the jaws (or the screw) closed. Corrected reading:
$$\text{True value} = \text{observed reading} - e$$

Sign rules (vernier, standard textbook rule):
- Positive zero error: the vernier zero lies to the right of the main zero. Subtract it.
- Negative zero error: the vernier zero lies to the left. Add its magnitude.

Screw gauge (verify against the NCERT lab manual): the standard textbook rule is that a circular-scale zero lying below the reference line gives a positive zero error, and above it gives a negative one. Confirm the wording before printing.

### Worked readings

Vernier (own example): MSD = 1 mm, 10 VSD = 9 MSD, so LC = 0.1 mm. Main-scale reading 52 mm, coinciding VSD 6, zero error +0.02 mm.
- Observed: 52 + 6 × 0.1 = 52.6 mm.
- Corrected: 52.6 − 0.02 = 52.58 mm.

Screw gauge (verify the source numbers before printing): pitch 0.5 mm, 50 circular divisions, so LC = 0.01 mm. PSR 3 mm, CSR 35, zero error −0.03 mm.
- Observed: 3 + 35 × 0.01 = 3.35 mm.
- Corrected: 3.35 − (−0.03) = 3.38 mm. This matches a published JEE-style key.

### Error propagation

For a derived quantity $Q = \dfrac{x^a y^b}{z^c}$, the relative errors combine as
$$\frac{\Delta Q}{Q} = |a|\frac{\Delta x}{x} + |b|\frac{\Delta y}{y} + |c|\frac{\Delta z}{z}$$

Powers multiply the relative error. Pendulum example: $\dfrac{\Delta g}{g} = \dfrac{\Delta L}{L} + 2\dfrac{\Delta T}{T}$.

For a single reading, the absolute error is usually taken as the least count (or half of it, if the instruction says so).

Least count implied by data: the place value of the last recorded digit. For readings 1.24, 1.25, 1.23, 1.21 mm, the implied LC is 0.01 mm.

### Experiment formulas

- Simple pendulum: $T = 2\pi\sqrt{L/g}$. $g = \dfrac{4\pi^2 L}{T^2}$. Slope of L against T² is $g/4\pi^2$.
- Searle's: $Y = \dfrac{MgL}{\pi r^2 l}$ (r = wire radius, l = extension). Some texts use the diameter d: $Y = \dfrac{4MgL}{\pi d^2 l}$.
- Capillary rise: $h = \dfrac{2T\cos\theta}{r\rho g}$.
- Stokes' method: $v_t = \dfrac{2r^2(\rho-\sigma)g}{9\eta}$.
- Resonance tube: $l_1 + e = \dfrac{\lambda}{4}$, $l_2 + e = \dfrac{3\lambda}{4}$, so $v = 2f(l_2 - l_1)$ and $e = \dfrac{l_2 - 3l_1}{2}$. A common approximation is $e \approx 0.3d$ (d = tube diameter), or $e \approx 0.6r$.
- Method of mixtures: $m_1 c_1 (T_1 - T) = (m_2 c_2 + m_c c_c)(T - T_2)$.
- Metre bridge: $\dfrac{X}{R} = \dfrac{100 - l}{l}$. Resistivity: $\rho = \dfrac{X\pi r^2}{L}$.
- Half-deflection: $G = \dfrac{RS}{R - S}$, which is about S when R ≫ S.
- Lens: $\dfrac{1}{f} = \dfrac{1}{v} - \dfrac{1}{u}$ (Cartesian sign convention). Mirror: $\dfrac{1}{f} = \dfrac{1}{v} + \dfrac{1}{u}$ in the usual real-is-positive convention.
- Prism: $\mu = \dfrac{\sin\frac{A+\delta_m}{2}}{\sin\frac{A}{2}}$.
- Travelling microscope: $\mu = \dfrac{\text{real depth}}{\text{apparent depth}}$.

## 3. Shortcuts and tricks used in JEE Main

- **Coincidence shortcut.** If the k-th vernier division coincides, the observed fraction is k × LC. Only the coinciding division matters.
- **Relation between n MSD and VSD.** Write the coincidence statement as an equation, solve for 1 VSD in MSD units, then subtract from 1 MSD. Example: 50 VSD = 49 MSD gives 1 VSD = 0.98 MSD, so LC = 0.02 MSD. If MSD is 0.5 mm, then LC = 0.01 mm.
- **Screw gauge scale change.** LC ∝ pitch / divisions. If pitch rises by 75% and divisions fall by 50%, LC is multiplied by 1.75 / 0.5 = 3.5. A starting LC of 0.01 mm becomes 0.035 mm.
- **Five-rotation shortcut.** Pitch = total advance / number of rotations. 5 rotations moving 2.5 mm gives pitch 0.5 mm. With 100 divisions, LC = 0.005 mm.
- **Zero error sign on the spot.** Positive: the reading is too high, so subtract. Negative: the reading is too low, so add.
- **Metre bridge: swap and average.** Interchanging R and X and averaging removes the end error (the L-shaped strip resistance). Plug in both readings only if the question asks for it.
- **End-corrected bridge.** Add the end correction to each segment before taking the ratio. Example: if the null point is at l = 52 cm and each end adds 1 cm, then X/R = 53/50.
- **Resonance: subtract to kill end correction.** λ = 2(l₂ − l₁) needs no end correction. v = f × λ.
- **Shortcut for g from a pendulum.** g = 4π²L/T² directly; double the time for 20 oscillations as needed.
- **Graph shortcut.** The slope of L against T² gives g/4π². Plot the axes the question names, not the ones you like.
- **Least count from data.** Look at the last digit that changes between readings.
- **Ohm's law in a V–I graph.** R = 1/slope of I against V, or R = V/I at any point, as long as the line passes through the origin.

## 4. Common mistakes

- Adding the zero error instead of subtracting it when it is positive. The sign rule is the most frequent error.
- Mixing the sign of the zero error between vernier and screw gauge. Screw gauge needs the reference-line check.
- Using MSD for both main and vernier readings, or forgetting to convert units (cm vs mm) before applying the zero error.
- Forgetting the bob radius in the pendulum length.
- In a resonance tube, using l₁ = λ/4 without the end correction, or assuming l₂ − l₁ = λ/4 (it is λ/2).
- Metre bridge: putting the unknown in the wrong gap, or using l instead of (100 − l) for the second gap.
- Half-deflection: treating the shunt as a series element, or changing R during the measurement.
- Searle's: using the diameter in place of the radius (factor 4 error).
- Stokes' method: using the diameter instead of the radius (factor 4 in v_t).
- Specific heat: forgetting the calorimeter (and stirrer) water equivalent.
- Assuming a least count from the data when the instrument is named (the instrument's LC is what the question asks for).

## 5. How JEE Main frames questions

Concrete examples (statement, final answer, one-line method). Items marked "source" are seen in a search result or fetched page. Items marked "own" were composed and checked by hand.

1. **Vernier LC (source, JEE Main 2024).** n-th MSD coincides with (n+1)-th VSD. LC = ? Answer: MSD/(n+1). Method: n MSD = (n+1) VSD, so LC = MSD − VSD = MSD/(n+1).

2. **Travelling microscope (source, JEE Main 2024).** 50 VSD = 49 MSD, smallest reading of main scale 0.5 mm. Vernier constant? Answer: 0.01 mm. Method: LC = 0.5 mm / 50 = 0.01 mm (1 VSD = 0.98 MSD, LC = 0.02 × 0.5 mm = 0.01 mm).

3. **Screw gauge pitch change (source, JEE Main 2025).** LC = 0.01 mm, pitch up 75%, divisions down 50%. New LC in units of 10⁻³ mm? Answer: 35. Method: 3.5 × 0.01 mm = 0.035 mm.

4. **Screw gauge five rotations (source, JEE Main 2026).** 5 rotations give 2.5 mm, 100 divisions. LC = ? Answer: 0.005 mm. Method: pitch 0.5 mm, divided by 100.

5. **Implied least count (source, JEE Main 2026).** Readings 1.24, 1.25, 1.23, 1.21 mm. Expected LC? Answer: 0.01 mm. Method: last recorded digit place value.

6. **Vernier zero error (source, JEE Main 2026 shift).** Observed 15.5 mm, LC 0.1 mm, zero error +0.4 mm. Corrected length? Answer: 15.1 mm. Method: subtract the positive zero error.

7. **Vernier reading (source).** Observed 3.14 cm, zero error +0.07 cm. Corrected? Answer: 3.07 cm. Method: 3.14 − 0.07.

8. **Screw gauge with zero error (source, JEE Main 2008-style).** PSR 3 mm, CSR 35, LC 0.01 mm, zero error −0.03 mm. Diameter? Answer: 3.38 mm. Method: 3.35 − (−0.03).

9. **Metre bridge end correction (source, JEE Advanced 2011-style).** Standard 10 Ω, null at 52 cm, each end correction 1 cm. Unknown X? Answer: 10.6 Ω. Method: X/10 = 53/50.

10. **Metre bridge plain (own).** R = 10 Ω in the left gap, null at l = 52 cm from the left end. X = ? Answer: 9.23 Ω. Method: X = R(100 − l)/l = 10 × 48/52.

11. **Resonance tube speed (source-based, Vedantu).** f = 512 Hz, first and second resonances at 22.5 cm and 69.2 cm. Speed of sound? Answer: about 478 m/s. Method: v = 2f(l₂ − l₁) = 2 × 512 × 0.467 m.

12. **Pendulum g (own).** L = 100 cm, 20 oscillations in 40 s. g = ? Answer: about 9.87 m/s². Method: T = 2 s, g = 4π²L/T² = 4π² × 1/4.

13. **Searle's Young's modulus (own).** M = 10 kg, L = 2 m, radius 0.25 mm, extension 1 mm. Y = ? Answer: about 1.0 × 10¹¹ Pa. Method: Y = MgL/(πr²l) = (10 × 9.8 × 2)/(π × (2.5×10⁻⁴)² × 10⁻³).

14. **Specific heat (own).** 200 g water at 30 °C mixed with 100 g of metal at 100 °C, final temperature 35 °C, calorimeter negligible, water c = 1 cal/g °C. c_metal = ? Answer: 0.154 cal/g °C. Method: 200 × 5 = 100 × c × 65.

15. **Lens focal length (own).** Object at 30 cm, real image at 60 cm on the far side. f = ? Answer: 20 cm. Method: 1/f = 1/60 + 1/30 = 3/60 (with the sign convention).

16. **Prism (own).** A = 60°, minimum deviation 40°. μ = ? Answer: about 1.53. Method: μ = sin 50° / sin 30° = 0.766/0.5.

17. **Half deflection (own).** R = 50 Ω, S = 10 Ω. G = ? Answer: 12.5 Ω. Method: G = RS/(R − S) = 500/40.

18. **Pendulum LT² graph (own).** Slope of L against T² is 0.25 m/s². g = ? Answer: about 9.87 m/s². Method: slope = g/4π², so g = 4π² × 0.25.

## 6. Constants and values often needed

- g = 9.8 m/s² (9.81 in some papers); π² ≈ 9.87.
- Speed of sound in air at 0 °C ≈ 332 m/s (approximately 331 plus 0.6 per °C; verify the exact coefficient the question uses).
- End correction ≈ 0.6r ≈ 0.3d (verify the exact form in the question).
- Water: specific heat 4186 J/kg K (1 cal/g °C); density 1000 kg/m³.
- Ice latent heat of fusion ≈ 3.36 × 10⁵ J/kg (80 cal/g).
- Surface tension of water near room temperature ≈ 0.072 N/m (verify).
- Typical Young's moduli: steel ≈ 2 × 10¹¹ Pa, copper ≈ 1.2 × 10¹¹ Pa, aluminium ≈ 7 × 10¹⁰ Pa (approximate, verify before printing).
- Refractive index of ordinary glass ≈ 1.5.
- Conversion: 1 cal = 4.2 J; 1 MSD in mm is often the given unit.

## Needs verification before printing

- Screw gauge zero-error direction vs reference line (standard rule, check the NCERT Laboratory Manual).
- Convex mirror focal-length method formula and the R1, R2, R3 labels of the travelling microscope (NCERT order as recalled).
- Searle's lever arrangement, and whether the question uses diameter or radius.
- All constant values above are approximate; use the question's given values in any worked answer.
- Some sources show conflicting zero-error sign wording for the same reading. Use the sign rule in section 2 and cross-check the answer key before publishing any example.

## Source URLs

- https://learn.careers360.com/jee-main/physics/experimental-skills-chapter
- https://pay.allen.in/jee/physics/experimental-skills
- https://www.vedantu.com/jee-main/apply-the-correction-due-to-zero-error-physics-question-answer
- https://www.canvasclasses.in/the-crucible/q/afcd57a7-9187-4250-9816-9dc5d8213ad5
- https://www.canvasclasses.in/the-crucible/q/6a93ddaf-f38c-41b6-9239-4888b234f000
- https://www.canvasclasses.in/the-crucible/q/a86ed02d-d3ba-4fdd-be0c-3c72a07ab11f
- https://questions.collegedunia.com/exams/questions/when-both-jaws-of-a-vernier-calipers-touch-each-ot-69832367754a9249e6bec847
- https://learn.careers360.com/engineering/question-help-me-understand-the-least-count-of-the-main-scale-of-a-screw-gauge-is-1-mm-the-minimum-number-of-divisions-on-its-experimental-skills-jee-main
- https://cracku.in/35-two-full-turns-of-the-circular-scale-of-a-screw-ga-x-nta-jee-main-2008
- https://competishun.com/a-meter-bridge-is-set-up-as-shown-to-determine-an-unknown-resistance-x-using-a-standard-10-ohm-resistor-the-galvanometer-shows-null-point-when-tapping-key-is-at-52-cm-mark-the-end-corrections-are-1-cm/
- https://www.vedantu.com/jee-main/on-interchanging-the-resistances-the-balance-physics-question-answer
- https://seo-fe.vedantu.com/jee-main/physics-resonance-column-tube
- https://www.ucc.ie/en/media/academic/physics/physicsmainwebsite/outreach/experimentdocuments/leavingcertwrite-ups/MEASUREMENTOFTHESPEEDOFSOUNDINAIR.pdf
- https://www.esaral.com/media/uploads/2024/4/2/123914-Experimental-Skills-Revision-Notes-for-JEE-Main.pdf
- https://vedantu.com/cbse/class-11-physics-youngs-modulus-of-a-wire-using-searles-apparatus-experiment
- https://collegedunia.com/exams/youngs-modulus-of-elasticity-of-the-material-of-a-given-wire-physics-articleid-3649/1000
- https://www.philipharris.co.uk/required-practicals/a-level/physics/the-young-modulus
- https://www.savemyexams.com/a-level/physics/aqa/17/revision-notes/4-mechanics-and-materials/4-8-the-young-modulus/4-8-2-required-practical-the-young-modulus/
- https://www.esaral.com/error-in-measurement-instruments-jee-main-previous-year-questions-with-solutions/
