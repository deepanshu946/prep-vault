# CA Foundation (ICAI) Papers 3 + 4: pipeline and status

Objective papers only (Paper 1 Accounting and Paper 2 Business Laws are written answers; the site has no descriptive type). Source: the official ICAI MCQ booklets
(`tools/ca_foundation_fetch_sources.py`, 6 attempts Sep 2024 .. May 2026 = 12 papers x 100 questions). **No PaddleOCR and no review site**: one reader (WeVisDoc-2B) plus
automatic gates. Claude is used only for exceptions (never per question). Work in batches of two papers, each finished end to end and committed before the next.

## Stages (per paper; `.venv/bin/python`)
1. `tools/ca_foundation_fetch_sources.py`: PDFs into `sources/ca_foundation/` (git-ignored) + `manifest.jsonl`. All PDFs are scans (3 scanner types, English copy first, then the Hindi copy: only English is used).
2. `tools/ca_foundation.py images <yyyy-mm> <3|4>`: Tesseract (cached in `data/ocr/`) finds the "(A)" column of every page, the question number is an ink blob ~58 pt left of it; the 100 markers must be exactly 1..100 in order. Writes `content/img/ca_foundation/<yyyymm>p<n>/qNN.png`.
   Works for the NEW-scanner layout (Jan 2026, May 2026?). Older scanners (Sep 2024, Jan 2025, May 2025: number against the (A) label, noisy yellow pages) and Sep 2025 (1 marker per page found) are NOT handled yet.
3. `tools/ca_foundation_key.py <yyyy-mm> <n>`: the key table (last page) read twice by WeVisDoc on differently cropped strips; both must agree on all 100 rows; Tesseract finds "B&D" cells (two accepted answers). Writes `sources/ca_foundation/keys/`.
4. `tools/ca_foundation.py read <yyyy-mm> <n>`: WeVisDoc-2B 8-bit (`ingestion/wevisdoc_worker.py`; weights made by `ingestion/wevisdoc_prep.py` into `data/models/`), ~3-4 s per question. GPU: one job at a time.
5. `tools/ca_foundation_build.py process <yyyy-mm> <n>`: cleaning (number, footer junk, display-math unwrap, HTML tables to GFM, options in any order), gates (options, math renders in KaTeX, figure words, loops, number), subject. Paper 3 is shuffled across Business Mathematics / Logical Reasoning / Statistics:
   zero-shot syllabus score per subject, then greedy assignment under the official quota 40/20/40 (it only moved 5/100 questions in the pilot). Paper 4 is all Business Economics.
6. `tools/ca_foundation_build.py tag`: embedding tagger (`tools/embed_tag.py`) over every processed paper, chapter + subtopic inside the subject (keyword rules in `tools/ingest/keywords.json`, written by `tools/add_ca_foundation.py`).
7. `python3 tools/papers/ca_foundation.py` (= `ca_foundation_build.py assemble`): `tools/ca_foundation_data/<paper>.json` -> `content/pyq/ca_foundation/<paper>.json` + `content/sources.json`. Deterministic, no model: `build_all.py` reruns it.
   A question that fails a gate is kept as its original image (`flag` explains), never dropped.

## Not done / decisions for the owner
- The site does not display the `scan` field, so a silent reader error (e.g. a nested radical) has no in-site fallback except the Report button. Option: a "view original" toggle.
- `content/exams/index.json` still has `ca_foundation` `on_site: false`: flip it when all papers are in. Paywall: new content is locked by default; run `publish_supabase.py --dry-run` (an exam with only 12 papers may trip the >50%-open rule: `min(2, papers-1)` free papers).
- The PR is merged only after all papers; publishing is the owner's job (`CLAUDE.md`).
- Bank (non-PYQ) questions: not started. ICAI RTP/MTP/study-material MCQs are official candidates (e.g. resource.cdn.icai.org/92932bos-aps5693-fnd-mtp-sep2026.pdf).
