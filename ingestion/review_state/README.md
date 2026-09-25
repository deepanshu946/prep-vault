# Review state snapshot (JEE image-only papers -> text)

Snapshot of everything under `data/review/` (git-ignored) that is expensive or impossible to regenerate, plus how to resume.
Taken when the Mac's GPU shader compiler broke (`MTLCompilerService` unavailable) and work was paused before a restart.

## What is here
- `<exam>-<paper>/paddle.json` - PaddleOCR-VL raw text for every question of the paper (~3 min of GPU per paper). 21 papers.
- `<exam>-<paper>/marks.json` - the reviewer's input: figure boxes, approve/reject, edited text. 12 papers.
- `rejects.jsonl` / `rejects.done.jsonl` - questions rejected in review (waiting / already transcribed by hand). `tag_queue.jsonl` - tag decisions waiting.

## Where the finished work lives (tracked, not here)
`tools/jee_text/jee_main/<paper>.json` (text + figure boxes + tags) and `content/pyq/jee_main/<paper>.json` + `content/img/jee_main/<paper>/*-fN.png`.

## Status (JEE Main 2024, 20 papers of 90 questions)
| papers | text | tagged |
|---|---|---|
| 27 Jan S1 | 90/90 | 90/90 (practice on) |
| 27 Jan S2 .. 4 Apr S1 (10 papers) | 90/90 each | 0 (mock-only until tagged) |
| 4 Apr S2 | review in progress (40/90 approved, not finalized) | - |
| 5 Apr S1 .. 9 Apr S2 (8 papers) | not started | - |
JEE Main 2025 (10 papers) and 2026 (21 Jan S1 + 7 partly done papers with figure questions): not read yet / not started.
JEE Advanced 2024/2025 (4 papers): needs (A)-(D) option labels in `gemini.split_options` first.

## Resume (after a restart)
1. GPU check: `.venv-vlm/bin/python -c "import mlx.core as mx; print(mx.sum(mx.arange(10)).item())"` must print `45`.
2. Restore inputs if `data/review/` is gone: copy each `<paper>/marks.json` to `data/review/<paper>/marks.json` and `<paper>/paddle.json` to
   `data/review/<paper>/read/paddle.json`, then `python -m ingestion review prep jee_main/<paper>` (no GPU needed when the read is complete).
3. Review site: `.venv/bin/python tools/figmark.py --root data/review` -> http://127.0.0.1:8765
4. Read more papers: `nohup .venv/bin/python -m ingestion.conveyor &` (skips papers already read; 4 min/paper).
5. Finalize a paper on the site (button) or `python -m ingestion review finalize jee_main/<paper>`.

## Do not run at the same time (16 GB RAM)
PaddleOCR conveyor + LLM tagging + embedding experiments together exhausted memory and killed the GPU compiler service. Run one GPU job at a time.

## Tagging (PAUSED by the user - do not run `conveyor --tag` / `review tag`; a different method will be chosen)
Subject is fixed by the paper section. Measured leave-one-paper-out on 1,350 tagged JEE questions: TF-IDF tagger 62 % chapters, local LLM + 6 nearest tagged
questions 78 % (6-12 s/question), MiniLM embedding kNN 71 % (75 ms/question, subtopic 80 % given the right chapter). Agreement of LLM and tagger: 63 % of
questions at 88 % right. Next: measure embedding + tagger agreement (no LLM) - if it is as good, tagging becomes seconds per paper.
