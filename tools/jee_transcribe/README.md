# JEE image → text transcription: how it's done and where it stands

JEE Main/Advanced papers were built as one image per question, so they were mock-only (`practice: false`, chapter `jee-unsorted`). This kit turns them into text/LaTeX with figure crops and NTA-syllabus tags. `tools/jee_text.py` merges the results into the papers (build_all runs it), and a paper goes practice-ready once every question has text.

## Process per paper (whole papers, most recent first)
1. `python3 tools/jee_text.py todo <exam> <paper>`, then split the list by subject into `$JEE_WORK/<exam>-<paper>.<subject>.todo.json`.
2. **Two independent readers** per subject block (A and B), each following `READER.md`, write `...<subject>.A.json` / `.B.json`. Chapter lists per subject: the `jee_main`/`jee_adv` chapters of `content/taxonomy.json` (id, name, subtopics).
3. `python3 tools/jee_transcribe/merge.py <exam> <paper> <subject> [overrides.json] [--hold q15,q16]`. It compares A and B after KaTeX normalisation (`tools/katex_norm.mjs`) plus structural checks: option count, tags in the syllabus, figure references, no `|` in table math, no raw HTML, and any reader `note`. It writes the agreed entries into `tools/jee_text/<exam>/<paper>.json`, or lists the disagreements.
4. An **adjudicator** (`ADJUDICATOR.md`) settles each disagreement against the image and writes the overrides file; then re-run merge.py with it.
5. `python3 tools/jee_text.py apply`, then a **figure check** of every crop against the original image (`FIGCHECK.md`); fix any failing box in the tools/jee_text file and delete its crop so apply re-cuts it.
6. `python3 tools/validate.py`, then commit.

Cost: about 4k tokens per question per reader. Readers, adjudicators and checkers may run on a smaller model (Sonnet); the double reading, comparison and adjudication catch misreadings.

## Status (2026-09-24)
| Paper | Text |
|---|---|
| jee_adv 2026p1 | 48/48, practice on, figures checked |
| jee_adv 2026p2 | 42/54, figures checked. **Held: maths q15–q18, physics q33–q36, chemistry q51–q54** (paragraph questions, see below) |
| jee_main 20260408s2 | 75/75, practice on. **Figure check still to do** |
| jee_main 20260406s2 | 75/75, practice on. **Figure check still to do** |
| jee_main 20260406s1, 20260405s2, 20260405s1 | not started (rest of the first 477-question batch) |
| every other JEE paper | not started |

**Paragraph questions.** The 2026 papers mark passages "Question Stem for Question Nos. 15 and 16" rather than "PARAGRAPH", so `tools/jee_adv.py` used to drop the passage. Now fixed: every question of a passage gets the passage on top of its own image. The 12 held 2026p2 images were regenerated with their passages and need transcribing (A/B + merge). Other papers checked: 2024p1, 2025p1, 2025p2 and 2026p1 have no passages. 2024p2 could not be downloaded (web.archive.org resets the connection); its shortest images (q46, q25) should be checked for a missing passage.

**Rebuild note.** Rebuilding with a different poppler version changes anti-aliasing in every image, though not the sizes. When rebuilding for one fix, keep the committed images for unaffected questions, so the checked figure boxes still match their scans pixel for pixel.
