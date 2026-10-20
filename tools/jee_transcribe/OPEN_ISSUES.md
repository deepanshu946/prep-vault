# Open issues after the JEE Main 2022-2023 text pass (2026-10-20)

## 1. Shuffled 2023 shifts: 13 fixed, 20230408s1 still wrong
See `held/README.md`. Answers recovered for 1,103 of 1,170 questions and text applied for 1,013; 67 questions stay unscored (answer not recovered) and about 157 keep their image (flagged by the text gates: run `oldpaper.py pool` + `OLDCHECK.md` to finish them). 8 Apr 2023 S1 needs a usable NTA response sheet.

## 2. Questions the source itself prints incomplete (need the official text from another source)
| shift | Q | defect |
|---|---|---|
| 20230124s1 | 1 | the PDF prints the placeholder "hello dummy text" and no match list (stays an image, 89/90) |
| 20220629s2 | 64 | options 2 and 4 are cut off on the right (stays an image, 89/90) |
| 20220624s2, 20220625s1 | 90 | stem cut off ("If the", "then the value of") |
| 20220626s1 | 15 | options 2 and 4 cut at the right edge |
| 20220626s2 | 34 | options 3 and 4 partly covered / cut |
| 20230415s1 | 48 | options 3 and 4 overlap, option 4 cut off |
| 20230415s1 | 73 | the statement does not define m |
| 20230406s1 | 43 | "Match List-I with ." (second list name missing) |
| 20230410s2 | 45 | instruction sentence missing |
These have text applied as printed (the reader marked the doubt); the key for them was not checked.

## 3. Keys that look wrong against the printed question (found by the rechecking agents; MathonGo keys were never checked against the NTA key)
20220725s1 Q66 (gives -15/2, not an option), 20220726s2 Q02 (Atwood: a1/a2 = 2/3), 20220728s1 Q61 (least distance about 1.196, not an option), 20220727s1 Q74 (integral about 4.4, not an option), 20220625s2 Q66 (2 sin 12 - sin 72 = -0.535, no option), 20230411s1 Q75 (answer does not match the options), 20230410s2 Q75 (exponent of option 3), 20220630s1/20220730s2: none reported.

## 4. Taxonomy gaps (nearest chapter used)
No chapter for solid state, colloids/surface chemistry, logic, number theory, vectors in the physics section. Tagged to the nearest chapter; add chapters to `content/taxonomy.json` and re-tag if wanted.

## 5. JEE Main 2026: 7 of the 10 NTA-dropped questions have no correct option
Working shown in `content/corrections.json` (they stay unscored, as in the exam); 3 are scored with the derived answer.

## 6. Still image-only (not part of this pass)
2015-2021 (about 5,880 questions) and the 14 held 2023 shifts.
