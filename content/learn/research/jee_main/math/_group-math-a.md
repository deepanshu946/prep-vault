# JEE Main Mathematics, group math-a: syllabus map and PYQ tiers

Checked: 2026-10-16. Chapters: sets-relations-functions, complex-quadratic, matrices-determinants, permutations-combinations, binomial-theorem, sequences-series, trigonometry.

## Sources
- Official jeemain.nta.nic.in not fetched (403 per spec). Mirrors:
  - https://www.vedantu.com/jee-main/maths-syllabus: 14 unit titles in NTA order (Unit 1 Sets, Relations and Functions ... Unit 14 Trigonometry) and the unit texts quoted below. Same page has an internal contradiction on heights and distances (listed as deleted, but also in a weightage table).
  - https://engineering.careers360.com/articles/jee-main-syllabus-2026: unit texts for units 1 to 6 agree with Vedantu word for word in the parts quoted; its unit table is an older 15-unit grouping (separate "Inverse Trigonometric Functions" heading, no topic text). Not used for unit structure.
  - pw.live maths syllabus URL returned 404; shiksha returned 403.
- Topic wording below = Vedantu/Careers360 text (two mirrors agree for units 1 to 6; unit 14 from Vedantu only, `verify`).

## (1) NTA topics per chapter
| Our chapter | NTA unit | NTA topic text (mirror wording) |
|---|---|---|
| sets-relations-functions | Unit 1 Sets, Relations and Functions | Sets and their representation; union, intersection and complement of sets and their algebraic properties; power set; relation, type of relations, equivalence relations; functions; one-one, into and onto functions; the composition of functions. |
| sets-relations-functions (subtopic inverse-trig) | Unit 14 Trigonometry (part) | "inverse trigonometrical functions, and their properties" (Vedantu, `verify`). Our taxonomy files inverse trig under chapter 1; NTA puts it in Unit 14. |
| complex-quadratic | Unit 2 Complex Numbers and Quadratic Equations | Complex numbers as ordered pairs of reals; representation in the form a + ib and in a plane, Argand diagram; algebra of complex numbers; modulus and argument (or amplitude); quadratic equations in real and complex number system and their solutions; relations between roots and coefficients; nature of roots; formation of quadratic equations with given roots. (middle part summarised by the fetcher, `verify`) |
| matrices-determinants | Unit 3 Matrices and Determinants | Matrices, algebra of matrices, types of matrices, determinants and matrices of order two and three; evaluation of determinants; area of triangles using determinants; adjoint and evaluation of inverse of a square matrix using determinants; test of consistency and solution of simultaneous linear equations in two or three variables using matrices. (second half summarised, `verify`) |
| permutations-combinations | Unit 4 Permutations and Combinations | The fundamental principle of counting; permutation as an arrangement and combination as selection (mirror prints "section"); meaning of P(n,r) and C(n,r); simple applications. |
| binomial-theorem | Unit 5 Binomial Theorem and its Simple Applications | Binomial theorem for a positive integral index, general term and middle term, and simple applications. |
| sequences-series | Unit 6 Sequence and Series | Arithmetic and geometric progressions; insertion of arithmetic, geometric means between two given numbers; relation between A.M. and G.M. |
| trigonometry | Unit 14 Trigonometry | Trigonometrical identities and trigonometrical functions, inverse trigonometrical functions and their properties. (Vedantu, `verify`) |

## (2) Tagged-PYQ counts (content/pyq/jee_main, subject math, chapter != jee-unsorted)
Spec window 2019 + 2024 + 2025: 1,030 tagged maths questions over 14 chapters. 2026 papers are also tagged in the repo (shown for information, not used for tiers).

Tier cut (rank within maths, 14 chapters, thirds = 5/4/5): high = top 5 (>= 75), medium = next 4 (66 to 70), low = bottom 5 (<= 57). Full ranking: coordinate-geometry 150, limits-continuity-differentiability 115, integral-calculus 110, sets-relations-functions 85, complex-quadratic 75 | statistics-probability 70, three-d-geometry 70, sequences-series 67, matrices-determinants 66 | vector-algebra 57, differential-equations 55, permutations-combinations 40, binomial-theorem 39, trigonometry 31. The 2019-2026 ranking gives the same tiers for all seven group chapters.

| Chapter | 2019/24/25 | Subtopics (2019/24/25) | MCQ / numerical | 2026 | Tier |
|---|---|---|---|---|---|
| sets-relations-functions | 85 | functions 32, relations 21, inverse-trig 20, sets 12 | 67 / 18 | 35 | high |
| complex-quadratic | 75 | complex-numbers 40, quadratic-equations 35 | 56 / 19 | 35 | high |
| sequences-series | 67 | ap-gp-hp 43, special-series 24 | 51 / 16 | 35 | medium |
| matrices-determinants | 66 | matrices 27, linear-systems 24, determinants 15 | 51 / 15 | 32 | medium |
| permutations-combinations | 40 | counting 40 | 26 / 14 | 22 | low |
| binomial-theorem | 39 | binomial 39 | 22 / 17 | 16 | low |
| trigonometry | 31 | identities-equations 26, heights-triangles 5 | 27 / 4 | 22 | low |

Per-year (2019 / 2024 / 2025 / 2026): SRF 13/46/26/35; complex-quadratic 13/43/19/35; sequences 15/35/17/35; matrices 11/38/17/32; P&C 5/23/12/22; binomial 6/22/11/16; trigonometry 9/17/5/22. 2024 has the most papers in the set, so raw counts lean on 2024.

## (3) Mismatches
- **Inverse trigonometric functions**: NTA Unit 14 (Trigonometry); our taxonomy puts them in sets-relations-functions/inverse-trig. Some inverse-trig PYQs are tagged trigonometry/identities-equations (e.g. jee_main-20240131s2-q72, jee_main-20260122s1-q13). The SRF brief covers inverse trig fully; the trigonometry brief only cross-refers.
- **Mathematical reasoning (logic)**: removed from the syllabus from 2024 (recalled, `verify`), but 2019 PYQs tagged sets-relations-functions/sets are logic questions (jee_main-20190408s2-q73, jee_main-20190410s2-q74). Exclude from sheets.
- **Heights and distances, properties of triangles**: not in the mirror's Unit 14 text (dropped from 2024, recalled). Our subtopic trigonometry/heights-triangles has 5 tagged PYQs, 4 from 2019, plus one 2024 numerical on the cosine rule (jee_main-20240406s2-q84). Keep a small "triangle toolkit" box only; flag low priority.
- **Special series** (sum of n, n^2, n^3, telescoping, AGP) and **H.P.**: not named in Unit 6 text, yet 24 tagged special-series PYQs in 2019/24/25 and more in 2026. Keep them on the sheet; they are asked.
- No NTA topic in Units 1 to 6 and 14 lacks a home chapter here.
