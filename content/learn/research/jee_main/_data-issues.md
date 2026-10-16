# PYQ data issues found while writing the research briefs

Found by the research agents on 2026-10-16 (not yet verified by a human). Do NOT hand-edit `content/pyq/*.json` (generated). Fix through `content/corrections.json` / `reviews.json` or the builders, after checking against the official paper and key. Until then, do not use these questions as worked examples on sheets.

## Wrong or doubtful answer keys
| Question id | Issue |
|---|---|
| `20260404s2-q72` (chem, thermodynamics) | agent computes about 2461 J, key says 2474 |
| `20240405s1-q42` (chem) | key does not fully check out |
| `jee_main-20190410s2-q62` (math) | key disagrees with the algebra |
| GeO2 amphoteric, Ni vs Mn borax bead, Tb4+ vs Ce4+ oxidant, mixed-oxide count (chem inorganic) | keys not checked; listed in each brief's "Needs verification" |
| microscope resolution (1.22 factor) and screw-gauge zero-error sign (physics) | check against the PYQ keys |

## Garbled stems (extraction errors)
| Question id | Issue |
|---|---|
| `jee_main-20250129s1-q17` (math) | should read 11^(1/12) |
| `jee_main-20260405s1-q24` (math) | exponent should be 2p-1 |
| `jee_main-20240131s2-q62` (math) | modulus bars missing |

## Wrong chapter tags
| Question id | Issue |
|---|---|
| `jee_main-20190409s2-q20` | tagged wrongly, is mutual inductance |
| 2019 Communication Systems questions (5, a lower bound) | off syllabus now; filed under em-waves (2) and electronic-devices/semiconductors (3) |
| 2019 polymers-everyday tags | 25 of 28 are from 2019, some mis-tagged surface chemistry |
| 2019 mathematical-reasoning questions | out of the syllabus now; tagged under sets |
| `second-law-engines` (physics) | looks under-tagged |

## Unverified claims to resolve before a sheet states them
- **Book chapter titles** in `reference_books:` are recalled from memory, not read from a contents page (the electrostatics brief cites "Coulomb's Law" under HC Verma, which is probably not a real chapter title; heat chapters are also from memory). NCERT titles are reliable. Verify every non-NCERT title against the book's contents page, or leave the chip off the cover.
- **Organic chemistry** (answers are the agent's own reasoning, not checked against official keys): 2-chlorobutane + Cl2 giving 6 optically active products; the solvent-polarity statement in `jee_main-20250124s1-q52`; measured pKa puts butanoic acid slightly above propanoic while JEE keys use the +I order; pKb tables, specific rotations and dehydration conditions are recalled from NCERT.
- **Syllabus scope** (NTA site 403s, every topic list is `verify`): whether radioactivity is still listed (absent from the Careers360 list, yet asked in 2025 and 2026), inverse trig (NTA unit 14, our taxonomy files it under sets-relations-functions), heights and distances (probably dropped), special series and HP (asked, not named in unit 6), planes and triple products (3D and vectors), Rolle/LMVT, binomial distribution, Faraday's laws and corrosion, whether Henry's law belongs to Solutions or Equilibrium, p-block compound list.
- **Spot-checked by the main session** (formulas re-derived and found correct): electrostatics (flux through cube faces, partial-slab capacitance, ring on axis, dipole oscillation), sequences-series (AGP sums, sum identities, telescoping), chemical-kinetics (fractional-life ratios, two-temperature Arrhenius, gas-phase pressure formula). The other chapters are not yet spot-checked.

## Notes on the tag counts
Chapter tags exist for 2019, 2024, 2025 and also 2026 papers (the first agents were told only the first three). Counts in the briefs therefore differ slightly between agents depending on whether they included 2026. Re-run one counting script for all chapters before using any tier on a published sheet.
