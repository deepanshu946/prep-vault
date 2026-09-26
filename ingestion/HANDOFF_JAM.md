# IIT JAM run: what it taught us (2026-09-26, first non-JEE exam on the PYQ pipeline)

Read with `ingestion/HANDOFF_NEW_EXAM.md` (on branch figmark-old2 until it is merged) and `sources/jam/README.md` (source inventory, status, gaps).

## Where things are
- Sources + inventory: `sources/jam/` (PDFs git-ignored, `tools/jam_fetch_sources.py` re-downloads). Builder `tools/jam.py`, wrapper `tools/papers/jam_papers.py` (`PAPERS` dict), keys `tools/jam_key.py`, watermark `tools/flatfield.py`, audit `tools/jam_recheck.py`.
- Review site for JAM: `.venv/bin/python tools/figmark.py --root data/review_jam --port 8766` from THIS worktree (Finalize writes into the checkout the server runs from); link finished reads into `data/review_jam/` (symlinks) and restart the server to list new papers.
- Taxonomy: `jam_ph|cy|ma|ms|gg|en` with chapters from the official 2026 syllabi (`jamph-`, `jamcy-`, `jama-`, `jams-`, `jamgg-`, `jamen-`; new subjects `stat`, `geo`, `econ`). Placeholder chapter `jam-unsorted`.

## Lessons
- **Keys are the product: read each key twice.** `tools/jam_key.py` parses the official key PDF by two independent extractions (poppler layout + PyMuPDF words), checks each row's own Type/Marks columns against the JAM structure and refuses anything that does not fit its type. Then LOOK at the key page once against the stored answers (MCQ letters, MSQ sets, NAT ranges, "Marks to All" = dropped). The repo's `parse_jam_key` reads the Marks column as the answer for wrapped "x or y" NAT keys.
- **A key may be provisional**: check the PDF's creation date against the final-key release (JAM 2019 MA mirror = 25 Feb model key, not used).
- **Unreviewed papers must not go live**: build with `meta.draft: true`; `web/scripts/build-content.mjs` skips drafts; `jee_text.apply` clears the flag when every question is text + tagged.
- **Watermark**: `tools/flatfield.py` (numpy, run with `.venv-vlm`) divides the per-paper watermark out of every page (90th percentile over the pages = the watermark layer). No tokens, no marking. Not for scans / < 6 pages. `python tools/jam.py images [exam year]` refreshes the PNGs of existing papers with identical geometry (safe for saved figure boxes and Paddle reads); then delete a reviewed paper's `qNN-f*.png` and run `python3 tools/jee_text.py apply` to re-cut its figures.
- **Reviewed text is not trustworthy on math.** Seen: dropped minus signs and overbars, i-hat read as t-hat, options read as copies of each other, watermark words inside options, a hallucinated question (rejected). Guards: `gemini.paddle_entry` (watermark, stem repeats, i-hat), `review.prep` flags identical options, `tools/jam_recheck.py` (second Paddle read of the clean image, diff against the stored text: look only at the differences), plus `scan_*`-style checks for figure references without figures.
- Never rebuild a paper while Paddle reads it (crops are deleted first). `jam.build` refuses papers with reviewed text and writes images atomically. One GPU job at a time; chain reads with a shell script.
- Image-only papers (2025, MS 2024): `jam.pdf_words_ocr` (Tesseract full page + a digits-only pass on the left-margin strip) gives the same word boxes as the text-layer path; no flat-field for scans.
- `tools/build_all.py` fails on main (sources.json lists JEE builders that do not exist) and regenerates ~1200 unrelated files: do not run it in this branch.
- The Monitor watcher expires after 30 min: re-arm ONE, not two.

## Status at hand-off (2026-09-26 ~15:40) — 38 papers, PR #31 (branch worktree-jam-pyq)
| stage | papers |
|---|---|
| **LIVE on the site** (reviewed, tagged, key verified visually, practice on) — 5 | PH 2020, 2022, 2023, 2024, 2026 |
| Reviewed by the user, not finished — 1 | CY 2026 (56/60 text, 3 rejects to transcribe, then tag; key check) |
| Paddle-read, waiting for the user's review — 15 | PH 2019, 2021; CY 2019-2024; MA 2021-2024, 2026; MS 2021, 2022 |
| Built (PNG + key + subject), waiting for Paddle — 17 | EN 2021-2026; GG 2021-2026; MA 2025; MS 2023, 2024, 2026; PH 2025 |
| Not buildable yet | CY 2025, MS 2025 (OCR marker checks fail); MA/MS/GG 2019-2020 (no final key); all 2012-2018 (2016-2018 keys are inside the paper PDFs, parser not written) |

## Do next (in order)
1. Background jobs may still be running: `pgrep -fl "conveyor|chain"` (Paddle chain: MA -> MS -> GG -> EN, then a second pass), review site `:8766` (`tools/figmark.py --root data/review_jam`; link new reads with symlinks into data/review_jam and restart). If they died, restart: `.venv/bin/python -m ingestion.conveyor --exam jam_<x>` one exam at a time.
2. Process every Finalize the user does (rejects -> view image -> `ingestion review resolve`; tags -> `ingestion review tags`; then verify the key page visually). Before tagging run the scans in this file's lessons (duplicate options, i-hat, watermark, figure without figure) and, once GPU is free, `tools/jam_recheck.py read|diff jam_ph/<paper>` on EVERY reviewed paper: the reviewed text of PH 2022 still has suspect items (Q36 theta-hat, Q41 stem garbled, Q58 `\underline{\text{degrees}}`) that were not yet audited. PH 2023 Q59 is a defect of the official paper (missing glyphs) kept as printed.
3. Images: `python tools/jam.py images` refreshes PNGs of every paper with the flat-field watermark removal (identical geometry). Done for PH 2019-2026 (not 2025), CY 2019, 2020, 2022-2026, EN, GG, MA, MS. NOT done for CY 2021 (builder now crops it a few px differently: leave it or rebuild it before anyone reviews it). After refreshing a REVIEWED paper: delete its `qNN-f*.png` and run `python3 tools/jee_text.py apply`.
4. Fix the remaining builds: CY 2025 and MS 2025 (marker checks with OCR), then 2016-2018 (keys embedded in the paper PDFs), the missing 2019/2020 MA/MS/GG keys (final keys not found; a provisional 2019 MA mirror exists, not used).
5. The site publishes a paper only when `meta.draft` is false (every question text + tagged). The tagger is cold-start per exam: Claude decides every tag from the exam's own syllabus in `content/taxonomy.json`.
