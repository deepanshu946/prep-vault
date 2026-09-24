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

## Status (end of session 2026-09-24)
**Complete (text + Sonnet-verified figures, practice on):** JEE Advanced 2026 P1, P2; JEE Main 2026 08 Apr S2, 06 Apr S2, 06 Apr S1, 05 Apr S2, 05 Apr S1, 04 Apr S2, 02 Apr S2, 02 Apr S1.

**Text done, figures not yet verified** (listed in `figs_pending.json`; their figure questions show the original image, practice off): JEE Main 2026 04 Apr S1, 28 Jan S2, 28 Jan S1, 24 Jan S2, 24 Jan S1, 23 Jan S2, 23 Jan S1, 22 Jan S2, 22 Jan S1, 21 Jan S2.
To finish one: `JEE_WORK=... python3 tools/jee_transcribe/figlist.py jee_main:<paper>` -> Sonnet with FIGFIX.md -> `figapply.py jee_main:<paper>` -> remove it from figs_pending.json -> `python3 tools/jee_text.py apply`.

**Not started:** the other 32 JEE Main papers (21 Jan 2026 S1 back to 27 Jan 2024) and JEE Advanced 2024/2025 (and the 2024 Paper 2 paragraph check).

**Current pipeline (cheapest that held up):** one Haiku read per subject block (READER.md) -> `process.py stage1` (checks) -> Sonnet FIGREPAIR.md for the few failures -> `process.py stage2` -> Sonnet FIGFIX.md on every figure box -> `figapply.py` -> `jee_text.py apply`. Haiku's figure boxes are rough and must never go live unchecked; its text is good but can drop a sign, which the site's Report button covers.

**Paragraph questions.** 2026 papers mark passages "Question Stem for Question Nos. ..."; `tools/jee_adv.py` now puts the passage on top of every question of the group. 2024p2 still needs checking (web.archive.org kept resetting).

**Rebuild note.** A different poppler version changes anti-aliasing of every image (not sizes); keep committed images for unaffected questions so checked figure boxes still match their scans.
