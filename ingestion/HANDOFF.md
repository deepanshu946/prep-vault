# Handoff: JEE image-only papers -> reviewed text + figures + tags (session 2026-09-25/26)

Read this first, then `ingestion/README.md` (engine overview) and `ingestion/review_state/README.md` (resume steps).

## Goal
Every JEE Main / Advanced question that the site still shows as an image (`![Qn](img/...)`, chapter `jee-unsorted`) must become real text
($LaTeX$ + figure crops) tagged with the right subject > chapter > subtopic, so it appears in **mocks and the practice tab**. The user reviews
every question on a local site; nothing is auto-published unseen.

## Where things live
- Worktree `/Users/HP/Desktop/Question_bank/.claude/worktrees/figmark`. `figmark-tool` was **merged to main by the user on 2026-09-26 (PR #25)**; later batches go on `figmark-batch2` (off origin/main), pushed, PR opened as draft.
  The user decides when to merge/deploy (Cloudflare Pages from main). Never push/merge to main. The worktree has no `.venv`: use `/Users/HP/Desktop/Question_bank/.venv/bin/python`.
- Worktree symlinks (git-excluded in `.git/info/exclude`): `data` -> main checkout `data/`, `web/node_modules`, `.venv-vlm`. `.venv` (PyMuPDF, main python) is used by absolute path
  `/Users/HP/Desktop/Question_bank/.venv/bin/python`. `data/` is git-ignored: `ingestion/review_state/` holds a snapshot of the irreplaceable parts (Paddle reads, review marks, queues).
- Finished content is tracked: `tools/jee_text/jee_main/<paper>.json` (text, figure boxes, tags = source of truth), `content/pyq/jee_main/<paper>.json`, `content/img/jee_main/<paper>/qNN-fK.png`.

## Status
| scope | state |
|---|---|
| JEE Main 2024 27 Jan S1 .. 6 Apr S1 (15 papers = 1,350 questions) | **done**: text + figures + tags, practice on |
| JEE Main 2024 6 Apr S2, 8 Apr S1/S2, 9 Apr S1/S2 (450) | **done** (text + figures + tags, practice on; branch figmark-batch2, PR #27) |
| JEE Main 2025, 10 papers (750) + 2026 21 Jan S1/S2 | **done** (reviewed, 14 rejects transcribed, tagged, practice on; branch figmark-old) |
| JEE Main 2026: 21 Jan S1 (75, whole paper) + ~90 figure questions in 8 partly done papers | read by Paddle, not reviewed (the 8 papers are already tagged; only their image questions remain) |
| JEE Advanced 2024/2025 (4 papers, 198) | reader support done (branch figmark-adv: `(A)-(D)` labels via `review.labels_of`, msq/nat/range answers shown, tagger knows Advanced chapters + gold); **read by Paddle, waiting for the user's review** (`jee_adv-2024p1/p2`, `2025p1/p2` on the site). 20 of 198 are flagged (picture options, match lists, Paddle loops): expect rejects -> transcribe. Paragraph questions repeat the passage in every question's image, so the text stem repeats it too. Answers = official IIT final keys |
Total image-only left: 1,113 questions (was 1,563): Main 2025 750 + Main 2026 165 + Advanced 198. Answers come from the papers' existing keys (MathonGo for 2024/2025, unverified vs the NTA final key: the user said fine for now).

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
5. Commit per batch (`Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>`), `git push origin figmark-batch2`. Never push/merge to main.
6. Tag queue = the embedding pipeline's own guess (`guess` field of `tag_queue.jsonl`); override it only where the image/text clearly shows it is wrong (about half of the low-margin guesses were wrong in 6 Apr S2/8 Apr). `jee_text.check_entry` only flags "graph shown/given/below/above" now, not the bare word "graph".

## Figure captions (added 2026-09-27)
Every figure box on the review site has a "caption below this figure on PrepVault (optional)" field. It is stored in `marks.json` (`label` on the box), written by Finalize into
`tools/jee_text/<exam>/<paper>.json` as `"fig_labels": ["...", ""]` (parallel to `figs`; `""` = no caption) and by `jee_text.apply` into the question as the markdown image title
`![Figure 1](img/... "caption")`; `web/src/components/Md.tsx` renders the title as a caption right below the image (stems, options, practice and mock alike; `Md.test.tsx`).
Captions for figures that are already stored: add `"fig_labels"` to the entry in `tools/jee_text/<exam>/<paper>.json` (or in a `review resolve` file), then `python3 tools/jee_text.py apply`.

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
- **Start the review site with `/Users/HP/Desktop/Question_bank/.venv/bin/python tools/figmark.py --root data/review`, never plain `python3`**: Finalize runs `sys.executable -m ingestion ...`, which needs PyMuPDF (only in `.venv`); otherwise the page shows "Finalize failed ... No module named 'pymupdf'". Restart after changing `tools/figmark.py`/`ingestion/*` (the page just needs a refresh; marks are files).
- Only one GPU job at a time (16 GB Mac). Paddle + LLM + embeddings together crashed `MTLCompilerService`; a reboot fixed it. Test: `.venv-vlm/bin/python /Users/HP/.claude/jobs/b7fce6ad/tmp/gpu_test.py` (prints `GPU ok: 45`; recreate if missing).
- **Never test against the live review server or real `data/review`**: the page autosaves its whole state (last writer wins) and a finalize writes into tracked content. Use a scratch `--root` dir and a scratch port.
- Site math: only `$..$` / fenced `$$\n..\n$$` render (a one-line `$$..$$` is inline). `\( \)` is converted by `gemini.fix_math`. `\ce{}` is NOT supported (reject/transcribe by hand). `\mu\mathrm{F}` fails the repo's katex_norm: write `20 $\mu$F`.
  Match lists = GFM tables. `jee_text.check_entry` no longer mistakes "significant figure" for a picture reference.
- `llm_worker` bug (cached answers by question key across papers) is gone with the LLM step; per-paper work dirs remain.
- `tools/validate.py` crashes when printing its summary (pre-existing `TypeError`); ignore, it lists no JEE findings.
- `jee_text.apply` is authoritative for tags (untagged entries stay `jee-unsorted`); `review resolve` keeps an entry's existing tag.

## Suggested next steps
1. Start the site (running on :8765), let the user review JEE Main 2025 (10) and 2026 (21 Jan S1 + figure questions). After each Finalize: rejects -> resolve, `review tag`, queue -> decide, commit, push.
2. Advanced: support is built; after the user finalizes `jee_adv/<paper>` run `review tag jee_adv/<paper>` (tagger picks from Main + Advanced chapters, incl. states-of-matter / surface-chemistry) and decide the queue as for Main; rejects go through `review resolve` (options may be `[]` for nat).
3. Ask the user about checking the 2024/2025 MathonGo keys against the NTA final keys.
4. Optional: audit a sample of the automatic tags (96 % precision estimated); the site's Report button is the user-facing correction path.

## Session end 2026-09-27
- JEE Main 2015-2023 (122 papers) are image papers in main; Paddle read ~24 of them (data/review, git-ignored); conveyor STOPPED: restart with `nohup .venv/bin/python -m ingestion.conveyor >> data/review/conveyor_old.log &` (tuned worker: loops cut, tables dropped).
- 2026 figure questions in the 8 papers of `tools/jee_transcribe/figs_pending.json`: their old boxes are placeholders (14 empty, 20 badly clipped: `tools/jee_readcheck.py`-style check in the session notes); the user is re-reviewing them on the site (boxes_checked entries are shown as text). Not in this commit: 20260122s2, 20260123s1/s2, 20260124s2, 20260128s1/s2, 20260404s1. Tag them with `review tag` after Finalize.
- Advanced 2024/25: read, waiting for review (PR #28 code is included here).
