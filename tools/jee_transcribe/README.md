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

**(2026-10-20: all 2026 papers are now done, see "Figure pass" below; `figs_pending.json` is empty.)** Earlier note: text done, figures not yet verified (listed in `figs_pending.json`; their figure questions show the original image, practice off): JEE Main 2026 04 Apr S1, 28 Jan S2, 28 Jan S1, 24 Jan S2, 24 Jan S1, 23 Jan S2, 23 Jan S1, 22 Jan S2, 22 Jan S1, 21 Jan S2.
To finish one: `JEE_WORK=... python3 tools/jee_transcribe/figlist.py jee_main:<paper>` -> Sonnet with FIGFIX.md -> `figapply.py jee_main:<paper>` -> remove it from figs_pending.json -> `python3 tools/jee_text.py apply`.

**Not started:** the other 32 JEE Main papers (21 Jan 2026 S1 back to 27 Jan 2024) and JEE Advanced 2024/2025 (and the 2024 Paper 2 paragraph check).

**Current pipeline (cheapest that held up):** one Haiku read per subject block (READER.md) -> `process.py stage1` (checks) -> Sonnet FIGREPAIR.md for the few failures -> `process.py stage2` -> Sonnet FIGFIX.md on every figure box -> `figapply.py` -> `jee_text.py apply`. Haiku's figure boxes are rough and must never go live unchecked; its text is good but can drop a sign, which the site's Report button covers.

**Paragraph questions.** 2026 papers mark passages "Question Stem for Question Nos. ..."; `tools/jee_adv.py` now puts the passage on top of every question of the group. 2024p2 still needs checking (web.archive.org kept resetting).

**Rebuild note.** A different poppler version changes anti-aliasing of every image (not sizes); keep committed images for unaffected questions so checked figure boxes still match their scans.

## Figure pass with Haiku + exact boxes (2026-10-20, replaces FIGFIX/Sonnet)
Haiku is poor at pixel coordinates, so it only gives *rough* boxes read off a coordinate grid; code makes them exact. One Haiku agent per paper, a recheck agent only for what the checks flag.
1. `figpass.py prep <paper>`: gridded scans + `tasks.json` of the figure questions (`/tmp/claude-501/figpass/<paper>/`).
2. **Reader agent** (one per paper, `FIGREAD.md`): re-reads the text, numbers `{figN}` (stem first, then options), draws generous rough boxes -> `R.json`.
3. `figpass.py snap <paper>`: `figtools.snap` clusters the ink (8 px sideways, 2 px vertically), keeps clusters >= 85 % inside the rough box that are not grazed prose lines, grows to small hugging captions, leaves a margin that never touches other ink. Checks: `{figN}` markers match the boxes, box not tiny, Tesseract finds no running text inside, snapped box vs rough box IoU >= 0.6, reader notes. `V.tasks.json` holds only flagged questions.
4. **Recheck agent** (one for all flagged questions of several papers, `figpass.py pool ...`, `FIGVERIFY.md` -> `pool.V.json`, `figpass.py split`): looks at the overlay (snapped boxes drawn on the scan), fixes text, markers, rough boxes.
5. `figpass.py apply <paper>`: writes text/markers/boxes into `tools/jee_text`, cuts the **exact** crops itself (`figtools.cut`; `jee_text.crop()` pads 4 px into neighbouring text and `apply` only cuts missing crops), then `python3 tools/jee_text.py apply`.
Result for the 8 pending 2026 papers: 88 figure questions, 19 flagged (7 changed by the recheck agent). Tools: `figtools.py` (grid/snap/cut/prose), `figoverlay.py`.
For the MathonGo PDFs (2015-2023) figures should come from the PDF's own image/vector objects instead (pilot on 2025: 24/28 of the hand-drawn boxes matched); NTA raster PDFs (2026, a few 2021-22 shifts) need this ink route.

## Whole-paper Haiku pipeline for the MathonGo PDFs (2022-2023, 2026-10-20)
One Haiku agent per paper reads all 90 question images (text + tags + `{figN}` markers), figure boxes come from the PDF's own objects, automatic gates flag the doubtful questions, pooled recheck agents (20 questions each) settle them. Files: `oldgeom.py` (page layout identical to `tools/jee_main.py`, PDF figure objects mapped into the question images), `oldpaper.py` (`prep`, `merge`, `pool`, `split`, `apply`), prompts `OLDREAD.md`, `OLDCHECK.md`, `NTAREAD.md` (raster NTA papers: markers only, boxes from `figpass.py`), `held/`, `OPEN_ISSUES.md`.
1. `oldpaper.py prep <slug>` -> `/tmp/claude-501/oldpaper/<slug>/` (tasks, overlays with numbered figure boxes).
2. Agent per paper with `OLDREAD.md` -> `R.1..R.6.json`.  3. `oldpaper.py merge <slug>` (KaTeX, tags, option count, markers, text-layer words, reader doubts) -> flagged questions.
4. `oldpaper.py pool <slugs>` -> chunks, agent per chunk with `OLDCHECK.md` -> `pool.<n>.V.json`; `oldpaper.py split`.  5. `oldpaper.py apply <slug>` writes `tools/jee_text` + exact crops; then `python3 tools/jee_text.py apply`.
**Before using a MathonGo shift check that its printed question order equals the key order** (see `held/README.md`): a question prints "(1)".."(4)" iff it is an MCQ, so compare with the position rule `(n-1) % 30 < 20`; any mismatch means a shuffled shift.
Result: all 24 shifts of 2022 (2,159 of 2,160 questions) and 10 of 24 shifts of 2023 (899 of 900) are text + tags + figures, practice on except two questions (see `OPEN_ISSUES.md`). Cost: about 165k Haiku tokens per paper and about 100k per 20 flagged questions.

## Display rule since 2026-10-28: figure questions are shown as images
The figure boxes of the Haiku/ink passes were wrong too often (about 90 % by the owner's count), so for JEE Main / Advanced (`tools/jee_text.py` `IMAGE_FIGURES`) **every question with a drawing in its stem or options is shown as its original full-question image** (stem `![Qn](img/.../qNN.png)`, options as bare buttons, chapter/subtopic/answer kept); **text-only questions stay rendered text**. No JEE row references a figure crop (`qNN-fK.png`) any more and the crops were deleted. The figure boxes in `tools/jee_text/jee_main/*.json` are kept (not used). To go back to crops, remove the exam from `IMAGE_FIGURES` and regenerate crops with `figpass.py`/`oldpaper.py apply`.
