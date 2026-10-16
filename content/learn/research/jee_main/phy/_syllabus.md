# JEE Main Paper 1 Physics: syllabus and chapter map

Checked: 2026-10-16.

## Sources
- Official: https://jeemain.nta.nic.in/ returned **HTTP 403** to our fetcher; the official PDF was NOT read.
- Mirrors used for the unit titles: https://www.pw.live/iit-jee/exams/jee-main-physics-syllabus (20 unit titles), https://engineering.careers360.com/articles/jee-main-syllabus-2026 (actually now a 2027 article; same 20 units).
- Our own taxonomy note: `exam_syllabus.jee_main.source` = "NTA JEE (Main) 2026 syllabus, Paper 1: Physics 20 units".
- Second attempt (same day): nta.ac.in/Downloads lists only JEE Main 2026 advisories and application notices (no syllabus PDF found in the part read); collegedunia.com physics-syllabus page returned 403; Collegedunia's "JEE_Main_2026_Syllabus" PDF (image-static.collegedunia.com) is a pdfTeX summary they wrote themselves, not the NTA PDF, and it has errors (old "Physics and Measurement" title, no EMI unit, an "80/20 weightage" claim). Not used for wording.
- eSaral (https://www.esaral.com/jee/jee-main-physics-syllabus/, updated 27 Aug 2026, says "NTA-official" breakdown) gives the 20 units and 18 Unit 20 experiments, which match the list below as recalled. Secondary source; the fetcher would only paraphrase it.
- Unit 20 (Experimental Skills) experiments as listed by eSaral (paraphrased): vernier callipers; screw gauge; simple pendulum (amplitude-squared vs time); metre scale mass by moments; Young's modulus of a wire; surface tension by capillary rise and the effect of detergents; viscosity by terminal velocity; speed of sound with resonance tube; specific heat of solid/liquid by mixtures; resistivity with metre bridge; resistance by Ohm's law; galvanometer resistance and figure of merit by half deflection; focal length of concave mirror, convex mirror and convex lens; prism i–δ curve; refractive index of glass slab with a travelling microscope; p-n diode I–V characteristics; Zener characteristics and reverse breakdown voltage; identifying diode, LED, resistor and capacitor from a mixed collection.
- **Topic wording below is NOT verbatim-verified**: unit titles agree across both mirrors; the per-unit topic lists are written from the NTA 2024-onward reduced syllabus as recalled, and must be checked against the NTA PDF before the sheets print "NTA says". Confidence: titles high, topic lists medium.

## Disagreements between sources
- Unit 14: PW "Electromagnetic Induction and Alternating Currents"; Careers360 "...Alternating Current".
- Unit 19: PW "Electronic Devices"; Careers360 "Semiconductor Electronic Materials and Devices" (older wording). NTA PDF wording to confirm.
- Careers360 page title changed to 2027 syllabus; NTA had not (as of fetch) changed units.

## Units (titles) and our chapter ids
| # | NTA unit | Our chapter id | Notes |
|---|---|---|---|
| 1 | Units and Measurements | units-measurements | |
| 2 | Kinematics | kinematics | |
| 3 | Laws of Motion | laws-of-motion | |
| 4 | Work, Energy and Power | work-energy-power | collisions sit here in NTA text |
| 5 | Rotational Motion | rotational-motion | centre of mass is in this NTA unit |
| 6 | Gravitation | gravitation | |
| 7 | Properties of Solids and Liquids | solids-liquids | also holds thermal expansion, calorimetry, heat transfer |
| 8 | Thermodynamics | thermodynamics | |
| 9 | Kinetic Theory of Gases | kinetic-theory | |
| 10 | Oscillations and Waves | oscillations-waves | |
| 11 | Electrostatics | electrostatics | |
| 12 | Current Electricity | current-electricity | |
| 13 | Magnetic Effects of Current and Magnetism | magnetic-effects | |
| 14 | Electromagnetic Induction and Alternating Currents | emi-ac | |
| 15 | Electromagnetic Waves | em-waves | |
| 16 | Optics | ray-wave-optics | |
| 17 | Dual Nature of Matter and Radiation | dual-nature | |
| 18 | Atoms and Nuclei | atoms-nuclei | |
| 19 | Electronic Devices | electronic-devices | |
| 20 | Experimental Skills | experimental-skills | |

Flags:
- No NTA topic without a home chapter. Every chapter has an NTA unit.
- Mismatches inside chapters: our subtopic `dual-nature/x-rays` has no matching NTA topic in the current syllabus (recalled; verify). Our `kinetic-theory/mean-free-path` matches NTA's "mean free path" (yes, listed). Communication systems (removed from the syllabus from 2024) still shows up in 2019 tagged PYQs under em-waves and electronic-devices (e.g. jee_main-20190409s1-q30, jee_main-20190408s2-q30): exclude from sheets.
- Thermal expansion, calorimetry, heat transfer: NTA places them in Unit 7 (solids-liquids), our taxonomy agrees.

## Tagged PYQ counts (content/pyq/jee_main, chapter != jee-unsorted; 2019, 2024, 2025 papers only)
Total tagged physics: 1,505. Tier cut: high >= 85, medium 55-84, low < 55 (natural gaps at 82->87 and 54->55 are small; treat borderline as such).

| Chapter | Tagged | Tier |
|---|---|---|
| ray-wave-optics | 147 | high |
| solids-liquids | 122 | high |
| electrostatics | 117 | high |
| current-electricity | 116 | high |
| magnetic-effects | 90 | high |
| emi-ac | 87 | high |
| rotational-motion | 82 | medium |
| atoms-nuclei | 82 | medium |
| kinematics | 80 | medium |
| oscillations-waves | 78 | medium |
| work-energy-power | 58 | medium |
| thermodynamics | 58 | medium |
| laws-of-motion | 57 | medium |
| dual-nature | 57 | medium |
| units-measurements | 54 | low |
| electronic-devices | 55 (52 excl. comm.) | low |
| em-waves | 54 (52 excl. comm.) | low |
| gravitation | 48 | low |
| kinetic-theory | 43 | low |
| experimental-skills | 20 | low |

### Communication Systems (off-syllabus) questions
Communication Systems was removed from the syllabus from 2024 onward, but the 2019 papers still have these questions. A keyword scan of stems and options (modulation, antenna, carrier, transmitter, line of sight, bandwidth, sky/space/ground wave, ionosphere, repeater, communication, sideband) finds 5, all from 2019:
- em-waves (2): jee_main-20190408s2-q30, jee_main-20190410s1-q22
- electronic-devices (3): jee_main-20190409s1-q30, jee_main-20190409s2-q30, jee_main-20190410s1-q29

Adjusted counts: em-waves 52 (low), electronic-devices 52 (moves from medium to low). No other tier changes. The keyword scan may miss image-only or oddly worded stems, so 5 is a lower bound. Chapter briefs use the adjusted counts and exclude these items from the representative stems.

Caveat: tags come from a classifier/hand pass, not audited here; raw counts favour chapters that are broad (optics merges ray + wave; solids-liquids merges four NCERT chapters). Per-chapter subtopic spreads are in each chapter file.
