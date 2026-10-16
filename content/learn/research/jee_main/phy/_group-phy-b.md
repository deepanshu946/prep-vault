# Group phy-b: JEE Main Physics, chapters emi-ac, em-waves, ray-wave-optics, dual-nature, atoms-nuclei, electronic-devices, experimental-skills, kinematics

Checked: 2026-10-16.

## Sources
- Official NTA site: not fetched (403, see `_syllabus.md`).
- Careers360 https://engineering.careers360.com/articles/jee-main-physics-syllabus (page now titled "JEE Main Physics Syllabus 2027", same units). Our fetcher returns short quoted openings plus yes/no checks, not full text. Confirmed by it: EMI/AC lists AC generator, transformer, wattless current, resonance; Optics lists Huygens' principle, Brewster's law, single slit, astronomical telescope; Dual Nature lists matter waves and de Broglie relation, **no Davisson-Germer**; Atoms and Nuclei lists mass defect, binding energy per nucleon, fission and fusion, **no radioactivity / half-life / decay law**; Electronic Devices lists LED, photodiode, solar cell, Zener diode, gates OR, AND, NOT, NAND, NOR, **no transistor**.
- pw.live physics syllabus page: unit titles only.
- Experimental Skills list: from `_syllabus.md` (eSaral, paraphrased).
- Topic lists below: the quoted openings are from Careers360; the rest is the NTA 2024-onward text as recalled. Every list is marked `verify` until someone reads the NTA PDF itself.

## (1) NTA topics per chapter
- **kinematics** (Unit 2): frame of reference, motion in a straight line, position-time graph, speed and velocity; uniform and non-uniform motion, average speed and instantaneous velocity, uniformly accelerated motion, velocity-time and position-time graphs, relations for uniformly accelerated motion; scalars and vectors, vector addition and subtraction, scalar and vector products, unit vector, resolution of a vector; relative velocity, motion in a plane, projectile motion, uniform circular motion. (`verify` after the first clause)
- **emi-ac** (Unit 14): Faraday's law, induced emf and current, Lenz's law, eddy currents; self and mutual inductance; alternating currents, peak and RMS value of alternating current/voltage, reactance and impedance, LCR series circuit, resonance, power in AC circuits, wattless current; AC generator and transformer. (`verify` wording; items confirmed present)
- **em-waves** (Unit 15): displacement current, electromagnetic waves and their characteristics, transverse nature of electromagnetic waves; electromagnetic spectrum (radio waves, microwaves, infrared, visible, ultraviolet, X-rays, gamma rays); applications of e.m. waves. (`verify` after "transverse nature")
- **ray-wave-optics** (Unit 16): reflection and refraction of light at plane and spherical surfaces, mirror formula, total internal reflection and its applications, deviation and dispersion of light by a prism, lens formula, magnification, power of a lens, combination of thin lenses in contact, microscope and astronomical telescope (reflecting and refracting) and their magnifying powers; wave optics: wavefront and Huygens' principle, laws of reflection and refraction using Huygens' principle, interference, Young's double-slit experiment and expression for fringe width, coherent sources and sustained interference of light, diffraction due to a single slit, width of central maximum, polarisation, plane-polarised light, Brewster's law, uses of plane-polarised light and Polaroids. (`verify` word order)
- **dual-nature** (Unit 17): dual nature of radiation, photoelectric effect, Hertz and Lenard's observations, Einstein's photoelectric equation, particle nature of light; matter waves, wave nature of particles, de Broglie relation. (`verify`; Davisson-Germer absent)
- **atoms-nuclei** (Unit 18): alpha-particle scattering experiment, Rutherford's model of atom, Bohr model, energy levels, hydrogen spectrum; composition and size of nucleus, atomic masses, mass-energy relation, mass defect, binding energy per nucleon and its variation with mass number, nuclear fission and fusion. (`verify`; radioactivity absent)
- **electronic-devices** (Unit 19): semiconductors, semiconductor diode: I-V characteristics in forward and reverse bias, diode as a rectifier; I-V characteristics of LED, photodiode, solar cell and Zener diode; Zener diode as a voltage regulator; logic gates (OR, AND, NOT, NAND and NOR). (`verify`; transistor absent)
- **experimental-skills** (Unit 20): the 18 experiments listed in `_syllabus.md` (vernier, screw gauge, pendulum, ... diode/Zener characteristics, identifying components). (`verify`)

## (2) Tagged-PYQ counts
Method: `content/pyq/jee_main/*.json`, subject `phy`, chapter not `jee-unsorted`. The tagged papers are 2019, 2024, 2025 **and 2026** (physics tags by year: 2019 180, 2024 600, 2025 250, 2026 475 = 1,505, the same total as `_syllabus.md`). Communication Systems questions were found by a keyword scan of stems and options (modulation, antenna, carrier, transmitter, line of sight, bandwidth, sky/space/ground wave, ionosphere, repeater, communication, sideband) and are counted separately. Tier cut is the one in `_syllabus.md` for all 20 physics chapters: high >= 85, medium 55-84, low < 55 (roughly thirds by count).

| Chapter | Tagged (excl. comm.) | Subtopics | Tier |
|---|---|---|---|
| ray-wave-optics | 147 | refraction-lenses 60, interference 36, diffraction-polarisation 17, prism-dispersion 14, optical-instruments 11, reflection-mirrors 9 | high |
| emi-ac | 87 | ac-circuits 34, faraday-lenz 30, inductance 15, transformers-power 5, lr-circuits 3 | high |
| atoms-nuclei | 82 | bohr-model 40, nucleus-binding 30, radioactivity 6, fission-fusion 6 | medium |
| kinematics | 80 | motion-2d-projectile 38, motion-1d 31, relative-motion 9, circular-kinematics 2 | medium |
| dual-nature | 57 | photoelectric 38, de-broglie 19, x-rays 0 | medium |
| em-waves | 52 (+2 comm.) | em-wave-properties 41, displacement-current 7, em-spectrum 4 | low |
| electronic-devices | 52 (+3 comm.) | logic-gates 26, diodes 20, transistors 4 (all 2019, off-syllabus), semiconductors 2 | low |
| experimental-skills | 20 | measuring-instruments 20, experiments 0 | low |

The keyword scan also flagged jee_main-20260404s2-q45 (a diode reverse-bias assertion, a false hit). It stays in electronic-devices/diodes, so diodes is 20, not 19.

### Communication Systems (off-syllabus, all 2019): 5 questions, excluded above
- em-waves: jee_main-20190408s2-q30, jee_main-20190410s1-q22
- electronic-devices (tagged subtopic `semiconductors`): jee_main-20190409s1-q30, jee_main-20190409s2-q30, jee_main-20190410s1-q29
The scan cannot see image-only stems, so 5 is a lower bound.

## (3) Gaps
- No NTA topic in these units lacks a home chapter.
- Our subtopics with no NTA topic: `dual-nature/x-rays` (0 PYQs; drop from the sheet), `electronic-devices/transistors` (4 PYQs, all 2019; drop), `atoms-nuclei/radioactivity` (radioactivity is no longer listed, yet 2024, 2025 and 2026 each have one decay or disintegration question, see that brief; give it a short box marked "not in current NTA list").
- `experimental-skills/experiments` has 0 tags: experiment questions are being tagged into other chapters (metre bridge goes to current-electricity, and so on) or `measuring-instruments`.
- Kinematics also holds the vector algebra topics (scalar/vector products, resolution). There is no separate vectors chapter.
