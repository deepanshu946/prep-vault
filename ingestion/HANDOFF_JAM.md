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
