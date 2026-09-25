# Ingestion engine

Source-agnostic pipeline: any source → **one canonical question record** → classify → validate → confidence → route.
Goal: millions of questions with (almost) no Claude tokens. Branch `ingestion-engine`. The website is untouched; the
pipeline writes to `data/ingest/` (gitignored) and nothing reaches `content/` yet (an exporter is still to be built).

## Run it
```bash
.venv/bin/python -m ingestion ingest paper.pdf --exam jam_bt --year 2023 --key paper_key.pdf   # native / scanned PDF
.venv/bin/python -m ingestion ingest ./pdfs/                                                    # folder: x_key.pdf pairs with x.pdf
.venv/bin/python -m ingestion ingest DIR --adapter vlm --exam jee_main --paper 20250122s1 \
        --option-labels 1234 --key key.json [--readers qwen,gemini]                             # question images
.venv/bin/python -m ingestion ingest content/                                                   # legacy: existing 7.2k questions
.venv/bin/python -m ingestion status | review | validate F | classify F
.venv/bin/python -m ingestion bench [--only jam_bt-2023] [--ocr]                                # PDF adapter vs verified content
```
Per job: `data/ingest/<job>/raw.json` (every row/span with coordinates), `questions.json` (canonical records), `assets/`
(crops); `data/ingest/state.json` makes batches resumable (unchanged sha256 + version = skipped).

## Environments (all local, gitignored)
| env | python | what | used by |
|---|---|---|---|
| `.venv` | 3.14 | PyMuPDF | everything |
| `.venv-vlm` | 3.12 | mlx-vlm + Qwen3-VL-8B-Instruct-4bit (~5.5 GB in ~/.cache/huggingface) | `vlm_worker.py` |
| system | – | Tesseract 5.5 + Indian language packs (brew), node (KaTeX in web/node_modules) | OCR, figfind, LaTeX checks |
Gemini free-tier key: `web/.env` `GEMINI_API_KEY` (gitignored). Flash-Lite works; full Flash is often overloaded/hangs; Pro = no quota.

## Files
| file | role |
|---|---|
| `record.py` | canonical schema (docstring), `validate()` issue codes, `score()` confidence caps, routes auto (≥0.95) / llm_check / llm_rebuild |
| `adapters/pdf.py` | native PDF: rows with super/subscripts, header/footer + watermark removal, columns, figure/table crops (images, vector clusters, glyph-image equations), question/option grammar, colour-marked answers; scanned/garbled pages → OCR |
| `adapters/ocr.py` | Tesseract per page (script detection → language), upright text-layer page + word confidences; ink-blob figures on scans |
| `adapters/answer_key.py` | key tables (Q.No/Key/Type columns), text fallback; key type vs paper structure = alignment guard |
| `adapters/legacy.py` | existing `content/` JSON → canonical (migration + gold) |
| `adapters/vlm.py` | question images → readers (Qwen local / Gemini) → repaired text, figfind crops, reader agreement |
| `gemini.py` | Gemini caller, shared reader RULES, `repair()` of model output, KaTeX-normalised comparison, `pilot` |
| `vlm_worker.py` | Qwen3-VL runner (in `.venv-vlm`), resumable |
| `figfind.py` | model-free figure finder for question images + benchmark (`test_set()`: 40 verified 2026 JEE figure questions) |
| `figpilot.py` | Qwen figure-box pilot (result: unusable) |
| `pipeline.py` | jobs, state, classification (tools/ingest/tag.py), review queue, duplicates |
| `bench.py` | PDF adapter vs verified JAM/GATE/TIFR papers → `reports/ingest_bench.md` |

## Decisions (from the user)
- Auto-publish only when every check agrees; otherwise an automated LLM verifier; **no human queue** (humans only via the
  site's Report button); unverifiable after LLM → **held**, not published.
- Don't spend Claude tokens per question. Free/local readers (Qwen local, Gemini free tier) do the reading; Claude only for
  orchestration and rare leftovers.
- Test **one paper at a time**, fix, then the next; never flood thousands at once. Per-exam-family profiles are fine.

## Measured so far (2026-09-25)
- **PDF adapter** (bench, one paper at a time): JAM BT auto precision 99–100 %; GATE XL 2022 0.96, 2026 1.00 after fixes
  (headers per section, page-frame "figures", glyph-image equations). TIFR: answers are green ticks → not read (0 auto, safe).
- **OCR path** (bench --ocr, JAM 2023 forced OCR): weak (37/60 found, options poor), 0 auto → needs work.
- **Qwen3-VL 8B text** (68 no-figure Qs, JEE Main 2026-04-02 S1, checked against the page images): content right 65/68;
  56 clean, 9 display problems (math without $…$, tables as lists), 3 real errors (∛ read as 3√, spurious bar, NO₂⁻ charge
  dropped). ~14 s/question on the M4.
- **Gemini Flash-Lite text**: 31/68 exact vs gold (style-insensitive), many small misses; fast (~1 s/q), free.
  Lite + Qwen **agree on 23/68; 22 of those match the page** (1 typo "fixed") → agreement is trustworthy, coverage low.
- **Figures**: Qwen boxes unusable. `figfind`: 40 questions → all figure ink kept in 34, no prose inside crops in 23, both 17
  (crops sometimes include the stem sentence or labels); counts disagreeing with the reader → whole question image kept.
- **The verified 2026 JEE text has errors** found by the readers: 2026-04-02 S1 Q12, Q17, Q18, Q25 (4th root vs √), Q38,
  Q44 (ħ vs h), Q56 opt 1, Q57 (⇌ vs =). Not yet corrected on the site (user's call).

## Known gaps / next
exporter canonical → `content/` format; LLM verifier stage (disagreements, `llm_queue.jsonl`); stricter reader format
(tables markdown, all math in $…$) + re-ask on RAW_LATEX_OUTSIDE_MATH; figfind prose-in-crop fix; OCR accuracy; embedding
classifier from exam syllabi; near-duplicate detection; PaddleOCR-VL as alternative reader (user: after Qwen testing).
JEE status: see memory / `tools/jee_transcribe/README.md` (8 Jan-2026 papers still need figure checks; 2,936 questions are
whole-question images; 2025 MathonGo PDFs cached in `sources/papers/jee_main/`).
