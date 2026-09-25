# Handoff: JEE image-only papers -> reviewed text + figures + tags (session 2026-09-25/26)

Read this first, then `ingestion/README.md` (engine overview) and `ingestion/review_state/README.md` (resume steps).

## Goal
Every JEE Main / Advanced question that the site still shows as an image (`![Qn](img/...)`, chapter `jee-unsorted`) must become real text
($LaTeX$ + figure crops) tagged with the right subject > chapter > subtopic, so it appears in **mocks and the practice tab**. The user reviews
every question on a local site; nothing is auto-published unseen.

## Where things live
- Worktree `/Users/HP/Desktop/Question_bank/.claude/worktrees/figmark`, branch `figmark-tool` (base `ingestion-engine` eb6d253), **pushed to origin, NOT merged to main**.
  PR: https://github.com/deepanshu946/prep-vault/pull/new/figmark-tool. The user decides when to merge/deploy (Cloudflare Pages from main).
- Worktree symlinks (git-excluded in `.git/info/exclude`): `data` -> main checkout `data/`, `web/node_modules`, `.venv-vlm`. `.venv` (PyMuPDF, main python) is used by absolute path
  `/Users/HP/Desktop/Question_bank/.venv/bin/python`. `data/` is git-ignored: `ingestion/review_state/` holds a snapshot of the irreplaceable parts (Paddle reads, review marks, queues).
- Finished content is tracked: `tools/jee_text/jee_main/<paper>.json` (text, figure boxes, tags = source of truth), `content/pyq/jee_main/<paper>.json`, `content/img/jee_main/<paper>/qNN-fK.png`.

## Status
| scope | state |
|---|---|
| JEE Main 2024 27 Jan S1 .. 6 Apr S1 (15 papers = 1,350 questions) | **done**: text + figures + tags, practice on |
| JEE Main 2024 6 Apr S2, 8 Apr S1/S2, 9 Apr S1/S2 (450) | read by Paddle, waiting for the user's review on the site |
| JEE Main 2025, 10 papers (750) | read by Paddle, not reviewed |
| JEE Main 2026: 21 Jan S1 (75, whole paper) + ~90 figure questions in 8 partly done papers | read by Paddle, not reviewed (the 8 papers are already tagged; only their image questions remain) |
| JEE Advanced 2024/2025 (4 papers, 198) | **not started**: options are (A)-(D), multi-answer and integer types; `gemini.split_options` only knows `(1)..(4)` |
Total image-only left: 1,563 questions. Answers come from the papers' existing keys (MathonGo for 2024/2025, unverified vs the NTA final key: the user said fine for now).

## The flow (per paper)
1. `nohup .venv/bin/python -m ingestion.conveyor &`  PaddleOCR-VL reads every image-only paper (2 s/question, GPU) -> `data/review/<exam>-<paper>/`. Already done for all 39 papers except Advanced.
2. Review site: `.venv/bin/python tools/figmark.py --root data/review` -> http://127.0.0.1:8765 (dark theme; question image on top, site-rendered preview below).
   User: draws figure boxes (s = stem, 1-4 = option), edits text (`e`, add/remove options), Enter = approve, `r` = reject, **Finalize** button.
   Finalize = `python -m ingestion review finalize jee_main/<paper>`: approved -> tools/jee_text + content (crops cut), rejects -> `data/review/rejects.jsonl`.
3. Rejects: read `data/review/rejects.jsonl`, VIEW each image, write `{ "jee_main/<paper>": {"qNN": {"stem","options","figs":[[x0,y0,x1,y1]]}} }`, run
   `python -m ingestion review resolve FILE` (same checks; text fixes keep tags). Crop figure boxes with `tools/jee_text.py crop` and LOOK at them before storing.
4. Tags: `python -m ingestion review tag jee_main/<paper>` (CPU, ~35 s/paper, no LLM) -> ~45 % automatic, the rest to `data/review/tag_queue.jsonl`.
   `python -m ingestion review queue 50` prints them; decide chapter+subtopic from the JEE Main syllabus in `content/taxonomy.json`; store with
   `python -m ingestion review tags FILE` ({paper: {qNN: {chapter, subtopic}}}; decisions overwrite earlier tags). The paper turns practice-ready once every question is tagged.
5. Commit per batch (`Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>`), `git push origin figmark-tool`. Never push/merge to main.

## Decisions and rules from the user (do not re-litigate)
- Text extraction = PaddleOCR-VL (Qwen too slow); **no local LLM** for tagging; embeddings only. Figures: the user draws boxes; no automatic figure finder.
- Reviewer approves/rejects (and may edit); rejected questions are transcribed by Claude (check the formatting), not left as images.
- Tags: subject fixed by the paper section; every processed question must be tagged (chapter + subtopic) so it shows in mocks AND practice.
- Keep the user updated after each step; tagging is cheap for Claude only because just the uncertain half is decided by hand (~10k tokens per 50 questions).

## Tagging design (measured, leave-one-paper-out on ~1,400 gold questions)
`ingestion/tag_worker.py`: MiniLM embeddings (CPU) kNN + softmax on embeddings + keyword/TF-IDF tagger (`tools/ingest/tag.py`); chapter accuracy 75 %; margin >= 1.15 -> auto
(96 % precise on ~49 % of questions); subtopic = nearest gold question in the chosen chapter (~80 %). Gold = tagged entries not marked `tagged_by: auto`.
**Lesson: figure-only match-the-list / reaction questions have almost no text, so the model guess is often wrong (all five 6 Apr S1 chemistry match lists were wrong).
VIEW the image for those before deciding.**

## Gotchas (each one bit us)
- Only one GPU job at a time (16 GB Mac). Paddle + LLM + embeddings together crashed `MTLCompilerService`; a reboot fixed it. Test: `.venv-vlm/bin/python /Users/HP/.claude/jobs/b7fce6ad/tmp/gpu_test.py` (prints `GPU ok: 45`; recreate if missing).
- **Never test against the live review server or real `data/review`**: the page autosaves its whole state (last writer wins) and a finalize writes into tracked content. Use a scratch `--root` dir and a scratch port.
- Site math: only `$..$` / fenced `$$\n..\n$$` render (a one-line `$$..$$` is inline). `\( \)` is converted by `gemini.fix_math`. `\ce{}` is NOT supported (reject/transcribe by hand). `\mu\mathrm{F}` fails the repo's katex_norm: write `20 $\mu$F`.
  Match lists = GFM tables. `jee_text.check_entry` no longer mistakes "significant figure" for a picture reference.
- `llm_worker` bug (cached answers by question key across papers) is gone with the LLM step; per-paper work dirs remain.
- `tools/validate.py` crashes when printing its summary (pre-existing `TypeError`); ignore, it lists no JEE findings.
- `jee_text.apply` is authoritative for tags (untagged entries stay `jee-unsorted`); `review resolve` keeps an entry's existing tag.

## Suggested next steps
1. Start the site, let the user review 6 Apr S2, 8-9 Apr (5 papers), then JEE Main 2025 (10) and 2026 (21 Jan S1 + figure questions). After each Finalize: rejects -> resolve, `review tag`, queue -> decide, commit, push.
2. Advanced: extend `gemini.split_options` / `review.prep` for (A)-(D) labels, multi-answer and integer types, paragraph questions (numbering restarts per subject), then run through the same flow.
3. Ask the user about merging `figmark-tool` (PR link above) and about checking the 2024/2025 MathonGo keys against the NTA final keys.
4. Optional: audit a sample of the automatic tags (96 % precision estimated); the site's Report button is the user-facing correction path.
