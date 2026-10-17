# Dual Nature of Radiation and Matter: JEE Main concept research

Chapter id: dual-nature. Built from the chapter file (syllabus and notes), NCERT-level teaching, and public JEE Main prep pages. Items marked (verify) were not confirmed against an official source.

## 1 Concept map (teaching order)

1. **Light as particles (photons).** Light arrives in packets of energy hf. Why it matters: every later result follows from this one packet picture.
2. **Photon momentum and photon counting.** A photon carries momentum E/c. Dividing a source's power by one photon's energy gives how many photons leave per second. Why: many JEE numericals are just this division.
3. **Photoelectric observations.** Emission is instantaneous, needs a minimum frequency, the current rises with intensity, and the fastest electron's energy depends on frequency. Why: classical wave theory predicts none of this, which is the argument for photons.
4. **Work function and threshold.** The work function is the least energy needed to free an electron from the metal. Below the threshold frequency, no emission happens at any intensity. Why: this is the cutoff that makes the graphs straight lines.
5. **Einstein's photoelectric equation.** One photon gives its whole energy to one electron. Part escapes the surface and the rest is the electron's maximum kinetic energy. Why: this is energy conservation for a single photon-electron pair.
6. **Stopping potential.** A reverse voltage that just stops the fastest electrons. Its value times e equals the maximum kinetic energy. Why: it turns a kinetic energy into a measurable voltage.
7. **Photocurrent versus potential curves.** The saturation current depends on intensity; the stopping potential depends on frequency. Why: graph questions test exactly this split.
8. **de Broglie hypothesis.** Moving particles also have a wavelength, lambda = h/p. Why: it extends wave-particle duality from light to matter.
9. **de Broglie wavelength for specific cases.** Accelerated charges, given kinetic energy, and thermal particles each have a convenient form. Why: most JEE matter-wave questions pick one of these forms.
10. **Outside the list (verify).** Davisson-Germer, Compton scattering and X-ray production are discussed in textbooks. The chapter notes mark X-rays as not in the current NTA list, and Davisson-Germer is also believed to be absent. Keep them off the sheet unless the syllabus says otherwise.

## 2 Formulas and key results

Symbols: f frequency (Hz), lambda wavelength (m), h = 6.626e-34 J s, c = 3e8 m/s, e = 1.6e-19 C, phi_0 work function (J, or eV with phi_0 in eV and V in volts), K_max maximum kinetic energy, V_0 stopping potential, m mass, v speed, q charge, V accelerating voltage, T temperature, k_B = 1.38e-23 J/K.

**Photon**
- E = hf = hc/lambda (J). Validity: any electromagnetic quantum.
- p = h/lambda = E/c (kg m/s).
- Photons per second from power P: n = P/E = P lambda/(hc). Efficiency multiplies this when given.
- Photon flux on area A from intensity I: IA/(hf) photons per second.

**Photoelectric effect (one photon, one electron, metal surface)**
- Einstein: K_max = hf - phi_0 = e V_0. Validity: the photon must be absorbed by one electron; K_max is the largest value, most electrons leave with less.
- Threshold: f_0 = phi_0/h, lambda_0 = hc/phi_0. If f < f_0, no emission at any intensity. At f = f_0, K_max = 0.
- Stopping potential: V_0 = (h/e) f - phi_0/e. The slope of V_0 against f is h/e for every metal; the intercept is -phi_0/e and the zero crossing is f_0.
- Wavelength form: K_max = hc(1/lambda - 1/lambda_0).
- Speed of the fastest electron: v_max = sqrt(2 K_max / m_e), non-relativistic.
- Limiting cases: f = f_0 gives V_0 = 0. Very large f gives a steady slope of h/e on the V_0 graph. Doubling intensity leaves K_max and V_0 unchanged.

**de Broglie (matter waves)**
- General: lambda = h/p = h/(mv) = h/sqrt(2 m K).
- Accelerated through V with charge q: lambda = h/sqrt(2 m q V).
- Electron: lambda = 1.227/sqrt(V) nm (V in volts). Derived from the constants above and checked (verify the last decimal against the exam's constants).
- Thermal particle at temperature T: lambda = h/sqrt(3 m k_B T). Some texts write h/sqrt(2 pi m k_B T) (verify which the exam uses; the given value in the question wins).
- Kinetic energy for a given wavelength: K = h^2/(2 m lambda^2).
- Validity: the non-relativistic forms need K much smaller than m c^2. For electrons at typical JEE energies this holds.
- Photons do not use the mass form. For a photon, E = pc, so lambda = h/p with p = E/c.

**Mass-energy of a photon (for completeness)**
- Equivalent mass m = E/c^2 = h/(c lambda). Rest mass is zero.

## 3 Shortcuts and tricks used in JEE Main

- **Energy in eV from wavelength.** E(eV) = 1240/lambda(nm). Exam papers give 1237, 1240 or 1242 as the hc value in eV nm. Use the value printed in the question. (Computed: hc = 1241.5 eV nm, so the three values differ by about 0.3 percent.)
- **Threshold in nm.** lambda_0(nm) = 1240/phi_0(eV).
- **Stopping potential directly.** V_0(V) = 1240/lambda(nm) - phi_0(eV).
- **Two-wavelength elimination.** With two stopping-potential readings, subtract the two Einstein equations. The work function cancels, leaving hc/e times the difference of 1/lambda values. This gives h, phi_0 or the ratio at once.
- **Electron through V.** lambda(nm) = 1.227/sqrt(V). For example, 100 V gives 0.1227 nm.
- **Proton and alpha particle.** Proton is 0.0286/sqrt(V) nm for the same V. An alpha particle (charge 2e, mass about 4 m_p) has lambda_alpha = lambda_proton/sqrt(8) at the same V (derived, not in the sources, but follows from the formula).
- **Same kinetic energy.** lambda is proportional to 1/sqrt(m). Electron versus proton: ratio about sqrt(1836) = 43.
- **Same momentum.** Same lambda, regardless of mass or charge. Kinetic energy then goes as 1/m.
- **Same speed.** lambda is proportional to 1/m.
- **Electron versus photon of the same wavelength.** K_e/E_photon = v/(2c) (non-relativistic). At v = 0.25 c the ratio is 1/8.
- **Photon count versus wavelength.** At equal power, the photon count is proportional to lambda. 300 nm to 500 nm gives 3:5.
- **Slope trick.** The V_0-against-f slope is h/e. Read it from two points on a line and multiply by e to get h, without knowing the metal.
- **Ratio trick.** When constants are not given, form ratios of the same quantity, so h and e cancel.

## 4 Common mistakes

- Treating K_max as the kinetic energy of every electron. Most leave slower.
- Changing V_0 when only intensity changes. V_0 depends on f and phi_0 only.
- Expecting a larger intensity to raise K_max. Intensity only raises the number of electrons (the current), not their energy.
- Using a frequency below f_0 and expecting a small current. There is no current at all.
- Mixing eV and joules: convert phi_0 consistently before using h = 6.626e-34 or h = 4.136e-15 eV s.
- Using lambda = h/sqrt(2mK) for a photon. Photons use E = pc.
- Applying the 1.227/sqrt(V) nm electron formula to protons or alpha particles without the mass and charge correction.
- Reading the stopping potential as the threshold. The x-intercept of the V_0 graph is f_0; the stopping potential itself is zero at threshold.
- Forgetting the sign of V_0. With a retarding potential the reading is negative in many diagrams; the magnitude is the stopping potential.
- Using a relativistic speed in the non-relativistic kinetic-energy formulas. (Some prep pages mention a Compton-type effect; this is outside the chapter list.)

## 5 How JEE Main frames questions

The problems below are constructed for this sheet, with numbers chosen to be clean. Each has a final answer and a one-line method. Official PYQs in the same style appear in 2019 and 2024 (examples in the chapter file).

1. **Photoelectric numeric.** Threshold 380 nm, incident 260 nm. Answer about 1.5 eV. Method: 1240(1/260 - 1/380) eV.
2. **Threshold from stopping potential.** Work function 2.14 eV, stopping potential 2 V. Answer about 300 nm. Method: photon energy = 4.14 eV, lambda = 1240/4.14.
3. **Work function from two readings.** Stopping potential 8 V at lambda, 2 V at 3 lambda. Answer phi_0 = 1 eV, lambda_0 = 1240 nm. Method: subtract the two Einstein equations; a/lambda = 9 eV.
4. **Threshold frequency.** phi_0 = 6.63 eV. Answer f_0 = 1.6e15 Hz. Method: f_0 = phi_0/h with phi_0 in joules.
5. **Electron de Broglie wavelength.** Electron accelerated through 100 V. Answer about 0.123 nm. Method: 1.227/sqrt(100).
6. **Proton versus alpha velocities.** Proton wavelength lambda, alpha wavelength 2 lambda. Answer v_p/v_alpha = 8. Method: v proportional to 1/(m lambda), so v_p/v_alpha = (m_alpha x 2 lambda)/(m_p x lambda) = 4 x 2.
7. **Electron versus photon energy at equal wavelength.** Electron at 0.25 c. Answer K_e/E_photon = 1/8. Method: v/(2c).
8. **Photon count from two sources.** Equal power 200 W, wavelengths 300 nm (source A) and 500 nm (source B). Answer n_A : n_B = 3 : 5. Method: n = P lambda/(hc), so n is proportional to lambda.
9. **Intensity doubled.** Same frequency, intensity doubled. Answer: saturation current doubles, V_0 and K_max unchanged. Method: current proportional to intensity.
10. **Two metals on one graph.** Parallel V_0 lines with x-intercepts 4e14 and 6e14 Hz. Answer: phi difference = h x 2e14 = 0.83 eV. Method: difference of thresholds times h.
11. **Stopping potential for a given frequency.** f = 1.2e15 Hz gives V_0 = 2.5 V. Answer phi_0 about 2.47 eV. Method: phi_0 = hf - eV_0 with h = 4.136e-15 eV s, so hf = 4.96 eV.
12. **Electron and proton with equal kinetic energy.** Answer: lambda_e/lambda_p about 43. Method: sqrt(m_p/m_e).

**Reading the graphs**

- **Photocurrent against anode potential (I against V).** Two curves at different intensities, same frequency: same stopping voltage, different saturation plateau. Two curves at different frequencies: same plateau possible, different stopping voltage (higher f gives a larger magnitude of V_0). The current flattens at saturation because all emitted electrons are collected.
- **V_0 against f.** Straight line, slope h/e for every metal, intercept -phi_0/e, zero crossing f_0. Two metals give parallel lines.
- **K_max against f.** Straight line, slope h, intercept -phi_0 (on the energy axis), x-intercept f_0.
- **Saturation current against intensity.** Straight line through the origin above threshold.
- **V_0 against intensity.** Horizontal line.
- **Photon count against wavelength at fixed power.** Straight line through the origin with slope P/(hc).

## 6 Constants and values often needed

- h = 6.626e-34 J s = 4.136e-15 eV s (the question may use 6.63e-34).
- c = 3e8 m/s; hc = 1240 eV nm = 1.986e-25 J m (exam variants 1237, 1242).
- e = 1.6e-19 C; 1 eV = 1.6e-19 J.
- m_e = 9.11e-31 kg; m_p = 1.67e-27 kg; m_p/m_e about 1836; alpha particle mass about 4 m_p.
- k_B = 1.38e-23 J/K.
- hbar = h/(2 pi) = 1.055e-34 J s.
- Electron wavelength constant 1.227 nm/sqrt(V) (about 12.27 A/sqrt(V)).

## Sources and notes

- Chapter file (syllabus and notes): content/learn/research/jee_main/phy/dual-nature.md.
- Mixed formula and shortcut sheets, checked against each other: the formulas above agree across the sources listed below. The Vedantu page gives a threshold definition that is inconsistent with its own graph reading; the x-intercept reading is used here.
- Weightage counts from search snippets (about 1 to 3 questions per session) are not verified and are not used.
- The Sathee sample set contains a thermionic emission problem whose stated answer differs slightly from a recomputation (verify); it is not used on the sheet.

## Source URLs

- https://www.aakash.ac.in/jee-main-physics-formulas/dual-nature-of-matter-and-radiation
- https://sathee.iitk.ac.in/crash-course-notes/physics/day-36-dual-nature-of-matter-study_notes
- https://seo-fe.vedantu.com/iit-jee/photoelectric-effect-and-stopping-potential
- https://www.vedantu.com/jee-main/physics-wave-particle-duality
- https://www.vedantu.com/iit-jee/wave-particle-duality
- https://sathee.iitk.ac.in/pyqs/jee/chapterwise/physics/optics-modern-physics/dual-nature-radiation-matter
- https://www.pw.live/iit-jee/exams/physics-dual-nature-of-radiation-and-matter-mcqs-for-jee-main-and-advanced
- https://www.pw.live/iit-jee/exams/physics-dual-nature-of-radiation-and-matter-jee-pyqs-with-solutions
- https://allen.in/jee/physics/class-12-chapter-11-dual-nature-of-radiation-and-matter
- https://sathee.iitk.ac.in/jee-pyq/2024/physics/memory_based_questions/jee_main_2024_31_01_2024_shift_1/jee_main_2024_31_01_2024_shift_1_ques15/
- https://cuet.hitbullseye.com/class-12/physics/class-12-physics-mcqs-chapter-11-dual-nature-of-radiation-and-matter.php?amp=1
- https://collegedunia.com/articles/e-330-photoelectric-effect-de-broglie-wavelength-of-matter-waves-jee-advanced-previous-year-questions-with-solutions-and-weightage
