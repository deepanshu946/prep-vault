# Electromagnetic Waves: JEE Main concept research

Chapter id: `em-waves`. Built from the chapter notes plus web sources (listed at the end). Items marked **(verify)** are not confirmed against NCERT or a source I could read in full.

## 1. Concept map (teaching order)

1. **Displacement current.** Maxwell's correction to Ampere's law. A changing electric flux between capacitor plates acts like a current, so Ampere's law still works across the gap. It is zero for a steady field.
2. **Ampere-Maxwell law.** The circulation of B equals mu_0 times the sum of conduction and displacement current. It is the reason a time-varying E field produces a B field, which leads to waves.
3. **Nature of EM waves.** Produced by accelerating charges; need no medium; travel at c in vacuum. E, B and the direction of travel are mutually perpendicular, so the wave is transverse.
4. **Speed and refractive index.** c = 1/sqrt(mu_0 eps_0). In a medium, v = 1/sqrt(mu eps) = c/n. Frequency is fixed by the source, so entering a medium shortens the wavelength.
5. **Field relation E = cB.** Amplitudes and instantaneous values of E and B are in phase and related by c. This ratio is the most used relation in the chapter. Reading omega and k from the wave argument gives the speed as omega/k.
6. **Energy and Poynting vector.** Energy is shared equally between E and B. The Poynting vector S = E x B / mu_0 gives the energy flow; its time average is the intensity.
7. **Intensity.** I = average energy density times c. For a point source, I = P / (4 pi r^2).
8. **Momentum and radiation pressure.** EM waves carry momentum U/c. Absorbed waves push with I/c, perfectly reflected waves with 2I/c. Partial reflection gives (1 + r) I/c.
9. **Electromagnetic spectrum.** Ordered by wavelength and frequency. Each band has a typical source, detector and use. Ordering questions are common.
10. **Applications.** Radio and microwave communication, radar, microwave ovens (water molecules absorb microwaves), infrared (remote controls, thermal imaging), UV (sterilisation; ozone absorbs most of it), X-rays (medical imaging), gamma (therapy, nuclear decay).
11. **Polarisation and wave equation (listed in some JEE notes).** Only the basic idea is needed: an EM wave is polarised along its E vector. (verify how deep JEE Main goes here; PYQ evidence in the chapter notes is thin.)

## 2. Formulas and key results

Symbols: E = electric field (V/m), B = magnetic field (T), c = speed of light (m/s), mu_0 = 4 pi x 10^-7 H/m, eps_0 = 8.85 x 10^-12 F/m, I = intensity (W/m^2), u = energy density (J/m^3), U = energy absorbed (J), p = momentum (kg m/s), P_rad = radiation pressure (N/m^2 or Pa).

**Displacement current**
- I_d = eps_0 (d Phi_E / dt). Units: A. Valid for any time-varying field.
- For a parallel-plate capacitor: I_d = eps_0 A (dE/dt) = C (dV/dt). Equals the conduction current in the wire when the loop is outside the plates.
- Ampere-Maxwell: oint B . dl = mu_0 (I_c + eps_0 d Phi_E / dt).
- AC across a capacitor: I_d,max = V_0 omega C, omega = 2 pi f.
- Conduction-to-displacement ratio in a conductor: I_c / I_d = sigma / (omega eps) (derived from the same definitions; a source worked it as 10 / (omega eps_0) at 100 MHz to give about 1800).

**Wave speed**
- c = 1/sqrt(mu_0 eps_0) = 3 x 10^8 m/s.
- c = f lambda = omega / k.
- Medium: v = c/n, n = sqrt(mu_r eps_r) (for non-magnetic media, n = sqrt(eps_r)).

**Field relations**
- E_0 / B_0 = c, valid for amplitudes and for instantaneous values: E = cB.
- In a medium, E/B = v.
- Standard form: E = E_0 sin(kz - omega t), B = B_0 sin(kz - omega t). In phase.
- Direction of travel is along E x B.

**Energy and intensity**
- Instantaneous electric energy density: (1/2) eps_0 E^2. Magnetic: B^2 / (2 mu_0). Equal at every instant for a plane wave.
- Instantaneous total: u = eps_0 E^2 = B^2 / mu_0.
- Time-average total: u_avg = (1/2) eps_0 E_0^2 = B_0^2 / (2 mu_0).
- Poynting vector: S = E x B / mu_0, magnitude E B / mu_0 = eps_0 c E^2.
- Intensity: I = u_avg c = (1/2) eps_0 c E_0^2 = eps_0 c E_rms^2.
- From intensity to amplitude: E_0 = sqrt(2 I / (eps_0 c)). For I = 1 W/m^2, E_0 is about 27 V/m (computed).
- Point source: I = P / (4 pi r^2).

**Momentum and radiation pressure**
- Momentum delivered: p = U / c (total absorption); p = 2U / c (total reflection).
- Pressure: P_rad = I / c (absorbing); 2 I / c (perfect reflector); (1 + r) I / c for reflected fraction r.
- Force = P_rad x area at normal incidence.
- Averaged over time: force = (I A / c)(1 + r).

**Limiting cases**
- r = 0: pressure I/c. r = 1: pressure 2I/c. A surface that is neither should fall between these. Use the reflected fraction directly.
- Intensity at a point scales as 1/r^2 for a point source; E_0 scales as 1/r.

## 3. Shortcuts and tricks used in JEE Main

- **Read omega and k from the argument.** For E = E_0 sin(kz - omega t), speed = omega/k. Example: omega = 6 x 10^15 and k = 2 x 10^7 give 3 x 10^8 m/s.
- **B_0 = E_0 / c.** A 3 V/m wave has B_0 = 10 nT. Mental conversion is the single most used step.
- **Direction from E x B.** Use the right-hand rule, or the cyclic triple i x j = k. For a wave with (kz + omega t), travel is along -z; choose B so that E x B points that way.
- **Vector amplitudes.** If E = E_0 (2 i + j), its magnitude is sqrt(5) E_0. Divide the amplitude by the coefficient magnitude when B is asked (verify this in each question, since the factor may sit in B).
- **Energy split.** Remember eps_0 E^2 is the total instantaneous density; the average total is half that. Intensity is the average total times c.
- **Pressure in one line.** Absorbed: I/c. Reflected: 2I/c. Partial: (1 + r) I/c.
- **Conduction vs displacement.** Compare sigma with omega eps. Large sigma means conduction dominates.
- **Spectrum by mnemonic.** Radio, Microwave, Infrared, Visible, Ultraviolet, X-ray, Gamma (increasing frequency). Reverse it for wavelength.
- **Medium changes.** Frequency stays the same; speed and wavelength drop by n.

## 4. Common mistakes

- Using the average energy density where the instantaneous total is asked (or vice versa). Instantaneous total is eps_0 E^2; average total is (1/2) eps_0 E_0^2.
- Mixing peak and rms: I = eps_0 c E_rms^2 = (1/2) eps_0 c E_0^2. Plugging rms into the peak formula halves or doubles the answer.
- Thinking B is large because it looks small. B_0 = E_0 / c is tiny, but the energy split is still equal.
- Taking pressure on a perfect absorber as 2I/c. Absorber is I/c.
- Forgetting the time in radiation force: F = pressure x area, and impulse over time t is F t. Convert W/cm^2 and cm^2 to SI first.
- Wrong sign in (kz +/- omega t): the sign sets the direction, so the B option with the wrong sign is the trap answer.
- Treating displacement current as a real flow of charge through the gap. It is a changing field.
- Thinking displacement current exists in a steady DC circuit. It does not; it needs a changing field.
- Assuming frequency changes when light enters a medium. Only speed and wavelength change.
- Ordering the spectrum by energy or by intensity instead of wavelength. Wavelength ascending: X-ray < UV < visible < IR < microwave < radio. Note that the 2025 PYQ lists microwave first and asks ascending wavelength, so check the ordering carefully.
- Confusing the spectrum boundaries. Sources disagree (see section 6); use the wavelength order and the rough orders of magnitude, not sharp cutoffs.

## 5. How JEE Main frames questions

Typical questions are one or two steps, and many are statement or list based.

1. **B from E.** Given E = 2 x 10^-3 cos(...) V/m along x travel along z: find B amplitude and direction. Answer: B_0 = E_0/c = 6.67 x 10^-12 T along y (computed). Method: B_0 = E_0 / c, direction from E x B along travel.
2. **Wave speed from argument.** Given B = 1.6 x 10^-6 cos(2 x 10^7 z + 6 x 10^15 t)(2i + j) Wb/m^2, find E. Method: speed = omega/k = 3 x 10^8 m/s; E magnitude = c B_0 times sqrt(5), direction from the sign of the argument (jee_main-20190408s2-q24 family).
3. **Radiation force on a partial reflector.** 50 W/m^2 normal to a panel, 25% reflected: force on 1 m^2. Answer: (1 + 0.25) x 50 / 3 x 10^8 = 2.08 x 10^-7 N (computed; check the paper's option values). Method: F = (1 + r) I A / c.
4. **Maximum displacement current.** V_0 = 40 V, f = 4 kHz, C = 12 microfarad. Answer: about 12 A (computed: omega = 2.51 x 10^4 rad/s, I_d = V_0 omega C = 12.1 A; verify against the key). Method: I_d,max = V_0 omega C.
5. **Energy density ratio.** Average electric-to-magnetic energy density of a plane EM wave. Answer: 1 (the two parts are equal at every instant). Method: eps_0 E^2 = B^2/mu_0 with E = cB.
6. **Intensity from amplitude.** E_0 = 200 V/m gives intensity: I = (1/2) eps_0 c E_0^2 = 53.1 W/m^2 (computed). Method: intensity formula with the 1/2 for peak amplitude.
7. **Radiation pressure in a medium.** Wave of intensity I in a medium of refractive index n with total absorption. Method: the pressure formula uses I/c with c in vacuum; check whether the question changes c to v (verify in the question wording).
8. **Momentum from energy.** 6.48 x 10^5 J absorbed gives momentum 6.48 x 10^5 / (3 x 10^8) = 2.16 x 10^-3 kg m/s. Method: p = U/c.
9. **Spectrum ordering.** Arrange microwave, UV, IR, X-ray in ascending wavelength. Answer: X-ray, UV, IR, microwave. Method: wavelength order from the spectrum.
10. **Matching.** Match source/detector/use with band (for example, X-ray with medical imaging; infrared with remote controls). Method: recall the table.
11. **Speed in a medium.** Wave with relative permittivity 4 and mu_r = 1: v = c/2. Method: v = c/n, n = sqrt(mu_r eps_r).
12. **Assertion-reason.** "EM waves are transverse" and "electric and magnetic fields are perpendicular to the direction of travel." Both true; the second explains the first. Method: check that the reason is the definition of transverse.

## 6. Constants and values

- c = 3 x 10^8 m/s (exact in the standard exam value; 2.998 x 10^8 is the precise value).
- mu_0 = 4 pi x 10^-7 H/m; eps_0 = 8.85 x 10^-12 F/m; 1/(4 pi eps_0) = 9 x 10^9 N m^2/C^2.
- eps_0 c = 2.655 x 10^-3 (useful for I to E conversion).
- Visible light: about 400 to 700 nm (about 4.3 x 10^14 to 7.5 x 10^14 Hz).

Approximate spectrum ranges (wavelength; sources differ at the edges, so treat as approximate (verify against NCERT/JEE tables)):

| Band | Wavelength | Frequency (order) |
|---|---|---|
| Radio | above 0.1 m | below about 3 x 10^9 Hz |
| Microwave | 1 mm to 0.1 m | 3 x 10^9 to 3 x 10^11 Hz |
| Infrared | 700 nm to 1 mm | 3 x 10^11 to 4.3 x 10^14 Hz |
| Visible | 400 to 700 nm | 4.3 x 10^14 to 7.5 x 10^14 Hz |
| Ultraviolet | 1 to 400 nm | 7.5 x 10^14 to 3 x 10^17 Hz |
| X-ray | 0.01 to 1 nm | 3 x 10^17 to 3 x 10^19 Hz |
| Gamma | below 0.01 nm | above 3 x 10^19 Hz |

The frequency column is derived from c = f lambda with the wavelength column; edges are approximate.

Other values often needed: 1 eV = 1.6 x 10^-19 J; hc = 1240 eV nm (for photon energy checks); 1 W/cm^2 = 10^4 W/m^2; 1 cm^2 = 10^-4 m^2.

## 7. Flags

- The notes summary of energy density (1/2 eps E^2 as the total) is a common source mix-up; use the definitions in section 2.
- The spectrum edge values differ across sources (one table gives UV 1 to 400 nm, another 10 to 400 nm). Use wavelength ordering, not sharp cutoffs.
- Field-amplitude factors such as sqrt(5) in vector questions: verify the convention in each paper.
- The PYQ count in the notes (52 tagged questions) is small for spectrum and displacement current. Sample size is limited.

## 8. Sources

- https://vedantu.com/iit-jee/jee-main-electromagnetic-waves-revision-notes
- https://www.esaral.com/media/uploads/2024/4/2/123118-JEE-Main-Electromagnetic-Waves-Revision-Notes-Free-PDF-Download.pdf
- https://pay.allen.in/jee/physics/class-12-chapter-8-electromagnetic-waves
- https://sathee.iitk.ac.in/dl-sathee/class-12/jee-nb-phy-12/phy-12-chapter-8-electromagnetic-waves
- https://cracku.in/jee-electromagnetic-waves-pyq/
- https://sathee.iitk.ac.in/pyqs/jee/chapterwise/physics/electromagnetism/electromagnetic-waves
- https://learn.careers360.com/engineering/question-consider-following-statement-1-an-electromagnetic-wave-incident-upon-a-perfectly-absorbing-surface-exerts-pressure-equal-to-that-when-the-wave-is-incident-upon-a-perfectly-reflecti
- https://www.pas.rochester.edu/~blackman/ast104/spectrum.html
- https://imagine.gsfc.nasa.gov/science/toolbox/spectrum_chart.html
- https://siyavula.com/read/science/grade-10/electromagnetic-radiation/11-electromagnetic-radiation-03
- https://collegedunia.com/articles/e-1731-ncert-exemplar-solutions-class-12-physics-chapter-8-electromagnetic-waves
</content>
