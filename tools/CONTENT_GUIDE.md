# Content guide: extracting PYQs and question-bank sources

Read this before adding content. It records how the pilot was built, the rules the user set, and what's queued.

## What the site needs
Free question bank + timed PYQ mocks for **TIFR JGEEBILS (`tifr`), GATE XL (`gate_xl`), IIT JAM BT (`jam_bt`), GAT-B (`gatb`)**. More exams (NEET, JEE…) may come later: add them to `content/taxonomy.json` (`exams`, chapter `exams` tags, `exam_syllabus` sections).
- **PYQs** → `content/pyq/<exam>/<year>.json` (a full paper = one timed mock).
- **Question bank** → `content/bank/<source>/…json`, tagged Subject → Chapter → Subtopic and `exam_tags`.
  - `kind: sister_exam`: official papers of related exams (JAM BL, old JAM BT, GATE BT/old XL, TIFR Wildlife, CSIR NET LS, DBT BET, CUET PG). **The main bank.**
  - `kind: concept_practice`: NPTEL (CC BY-SA), MedMCQA (Apache 2.0, heavily curated). Shown as a separate section.
  - `kind: original`: exam-style questions we write to fill syllabus gaps. Labelled as original.

## Non-negotiable rules (from the user)
1. **Answers must be correct.** Accuracy is the product. Every answer needs the official key **plus** our own worked check. Keyless or doubtful items get an independent blind re-solve (a subagent that never sees our answer; results saved in `tools/verification/*.json`).
2. **Wrong official key → rule (b):** show the scientifically correct answer, keep the official key in `official_answer`, and explain in the note. Put it in `content/corrections.json` (never hand-edit output JSON).
3. **Not sure?** Add a `flag` with the reason. It lands in the review queue (`content/review_queue.json`, reviewed by the user at `npm run dev` → `/admin/review`, decisions saved to `content/reviews.json`).
4. **Obvious typos in official papers:** correct silently. Otherwise keep the official wording.
5. **Legal sources only.** Official papers from exam bodies, and openly licensed sets. **Never copy coaching-site questions or solutions** (EasyBiologyClass, Toppersexam, Unacademy, Pathfinder's own material, IFAS…). Mirrors of *official* papers or keys are fine as download sources (record the URL). **OpenStax is excluded** (CC BY-NC-SA and forbids LLM ingestion).
6. Solutions are always written by us.
7. Keep UI testing light; the user tests the site. Answer checking stays rigorous.

## Pipeline for one paper
1. Download the paper and key PDFs into `sources/papers/` (or `sources/papers/<group>/`). PDFs are committed; scratch renders/text dumps are git-ignored.
2. Draft text: `draft_text(pdf)` (`tools/draft_text.py`) splits the text layer into `{n: {stem, options}}`. It drops headers/footers and splits inline options. Scanned papers (no text layer, e.g. JAM BT 2013/2014/2017, many TIFR years) need visual reading: `pdftoppm -r 80 -png -f P -l P …`, then Read the image.
3. Figures: crop at 150 dpi with `pdftoppm -x -y -W -H` into `content/img/<source>/<year>/qNN.png`. Option images go in options as `![(A)](qNNa.png)`.
4. Write a builder `tools/papers/<name>.py` (copy `jam_bt_2023.py` or `bank_jam_bl_2019.py`). Rows are `(n, "subject/chapter/subtopic", stem or "", options or "D" or None, solution[, images[, extra]])`. `""` and `"D"` mean "take from the PDF text".
   - Keys: `parse_jam_key()` handles every JAM key format 2016–2026, including "or" alternatives → `alt_answers`, Section columns, and Unicode minus signs. For other exams write a small parser or enter keys by hand, **then assert the count**.
   - `write_paper(..., bank_tags="auto")` writes to `content/bank/` and derives `exam_tags` from the chapter's exams.
   - Solve **every** question yourself while writing solutions. Mismatch with the key → corrections.json (clearly wrong key) or a `flag` (uncertain).
5. Register the source in `content/sources.json` (kind, exam/year, `paper_url`, `key_url`, licence, builder, files, status).
6. Run `python3 tools/build_all.py`: runs all builders, then corrections, reviews and blind checks, then validation, then the review queue. It must exit 0. **The live site reads Supabase + S3/CloudFront, not these files: the user publishes with `tools/publish_supabase.py` (see `/CLAUDE.md`); content agents stop at build + commit + PR.**
7. Run `python3 tools/check_transcription.py` (extend its PDF list) and eye-check every question it lists against the page image.
8. Commit **only your content files** (`content/`, `tools/papers/`, `sources/`, `tools/verification/`) and push to `origin main` (private repo github.com/deepanshu946/prep-vault).

Question ids (`<source>-<year>-qNN`) are permanent: user progress references them. Never renumber; retire instead.

## Gotchas learned
- **Key layouts differ every year.** Always print the parsed keys and spot-check, e.g. 2017 JAM Q44 needed a manual override, and the 2024 key has a Section column.
- **TIFR PDFs on tifr.res.in are the final answer keys**, with answers marked in red, bold, "(ans. x)", yellow highlight or green ticks depending on the year. Read them visually. Some questions say "This question was removed" → `dropped`.
- **NTA exams** (GAT-B, DBT BET, CUET PG, CSIR NET after 2019, NEET, JEE) don't publish papers openly; public keys list question IDs only. The user approved using **candidate response sheets** shared online for GAT-B. Verify each key yourself.
- JAM 2013/2014/2017 BT PDFs are scanned. JAM 2022+ papers use math fonts, so equations need rewriting in LaTeX.
- **MedMCQA:** mostly clinical, text garbled ("transpo" → transport) and keys noisy. Keep only verified, relevant items.
- Watermarks show up in crops; that's acceptable.
- GATE XL papers (2016–2024 from pathfinderacademy.in mirrors, 2025–2026 official) contain **all** optional sections. Tag each question to its XL section's chapters.

## Status (2026-09-19)
Live: JAM BT 2023–2026, TIFR 2025, JAM BL 2019 (bank), NPTEL noc21_bt19 weeks 1–2, 55 MedMCQA, 10 original. 445 questions.
Awaiting the user's decision: JAM BL 2019 **Q22** (key "cooperation" vs +/− data) and **Q29** (biomass key contradicts current estimates), both flagged.

Downloaded but not built (in `sources/`):
- GATE XL 2016–2026 papers; official keys for 2025 and 2026 (older keys still needed from GATE portals or mirrors).
- JAM BT 2012–2022 papers; keys for 2016–2022 (none for 2012–2015).
- JAM BL 2016–2018 papers and keys.
- TIFR bio 2015, 2020, 2023, 2024 (keys are in the PDFs; the rest of 2010–2026 is on tifr.res.in).
- NPTEL noc21_bt19 weeks 3–12 (screenshot PDFs with accepted answers).

Suggested order (pilot → scale; confirm with the user): 1–2 more years per exam so all four exams have PYQs (GATE XL 2026, a GAT-B response sheet, TIFR 2024), then the sister-exam bank (JAM BL 2016–2018, TIFR Wildlife, GATE BT), then the remaining NPTEL weeks, then older PYQ years.

## Coordination
Another chat owns the web app (`web/`) and build tooling (`build_all.py`, `apply_verification.py`, admin review). The content chat edits `content/`, `tools/papers/`, `tools/paperlib.py`, `tools/draft_text.py`, `sources/`. Don't edit the other chat's files mid-task. Commit only your own finished files. Deployment to Cloudflare Pages is deferred until content, Firebase login and the UI are done.

## Web bank pipeline for JEE / NEET PG / CUET UG (2026-10-01)
Sources land in `sources/web/<site>/<exam>/*.json` (schema: `url, title, course, questions[{n, stem, options, site_answer (0-based), images, explanation}]`), then `python3 tools/papers/bank_web_<site>_<exam>.py` (-> `tools/webbank.py`) tags and writes `content/bank/web_<site>/<exam>.json`. Source keys are trusted (no re-solving).
- Scrapers: `tools/scrape_edurev.py` (EduRev; inline images become `⟦i⟧` tokens, sub/superscripts become LaTeX; **backs off on 403** - EduRev IP-blocked us after ~8 parallel workers, run at most 3-4), `tools/scrape_studiestoday.py` (chapter MCQ pages), `tools/medmcqa_to_sources.py` (MedMCQA: only records that still contain "rt"; the rest lost every "rt" - 91% of the data).
- Subjects per test/page: `tools/edurev_subjects.py` (EduRev group pages), `tools/st_subjects.py` / `tools/add_cuet_ug.py` (StudiesToday breadcrumbs). Mixed-subject tests: embedding subject inference (webbank, margin >= 1.2).
- Chapter labels the source itself assigns (beat any classifier): `tools/edurev_labels.py` (EduRev subject courses -> `<exam>.labels.json`), `tools/title_labels.py` (page titles; pages outside the syllabus are excluded, never filed under the nearest chapter).
- New exams' taxonomy: `tools/add_cuet_ug.py` (official NTA 2026 syllabus text in `sources/syllabus/cuet_ug/`), `tools/add_neet_pg.py` (EduRev topic tree). Run order for CUET: `add_cuet_ug.py` then `title_labels.py studiestoday cuet_ug`.
- Tagging (webbank): every kept question gets a tag and keeps its `tag_margin`. With >= 500 real labelled examples (JEE: text PYQs) the embedding classifier trains on those alone: held-out chapter accuracy 81.7% (95.8% at margin >= 0.8); letting it add its own zero-shot guesses as gold dropped that to 68.6%, and self-training did not help (68.0%). Without real labels (CUET, NEET PG) it bootstraps from zero-shot tags and self-trains, and accuracy is much lower (NEET PG ~40% with 597 fine chapters). Always measure on held-out labelled questions.
- **NEET PG (2026-10-15):** `sources/syllabus/neet_pg/merge.json` folds the 597 EduRev topics into 180 coarse chapters (6-13 per subject; `tools/add_neet_pg.py` applies it and remaps every label file). Training labels, best first: `sources/seed/neet_pg.json` (632 hand-checked, final tags), `neet_pg.haiku.json` (1,679 labelled by Haiku 5.5 from the question text, final tags, flagged `tag_llm`; 80-88% right vs hand-checked), `neet_pg.topic.json` (MedMCQA's own topic_name mapped by `tools/medmcqa_topic_labels.py`, ~73% right, training only). The remaining ~7,070 get the bge-base classifier's tag (`tag_margin`): held-out chapter accuracy 67.8% overall, 88% at the top 40% by margin, 83% at the top 60% (margin >= 0.58 is about 5,050 questions). To raise it, have Haiku label the lowest-margin questions (prompt: subject's chapter list + `covers` hints, answer a chapter id or `other:<subject>`) into `neet_pg.haiku.json`, then rebuild with `tools/papers/bank_web_medmcqa_neet_pg.py`.
- Known source risks: StudiesToday contains wrong keys and typos (e.g. biology "Yeastsans" keyed to "Bacteria"); EduRev "NAT" items without options/key are dropped.
