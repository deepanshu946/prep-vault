# Handoff: add a new exam end to end (web PDFs -> per-question PNG + key -> PaddleOCR -> review site -> tagged text on the site)

Generic version of the pipeline that was built and run for JEE Main / Advanced (2026-09-25..27). Copy the block under "PASTE THIS" into a new chat, fill the
`{...}` fields, and the agent can run the whole thing. Everything below the block is the agent's manual. Status of the JEE work: `ingestion/HANDOFF.md`.

---------------------------------------------------------------------------------------------------------------------------------------------------

## PASTE THIS (fill in the fields, delete the ones you don't know)

```
Add the exam {EXAM_NAME} to the Question_bank project (repo /Users/HP/Desktop/Question_bank, GitHub deepanshu946/prep-vault) using the PYQ pipeline.
Exam id (snake_case, used in paths): {EXAM_ID}          Years/papers wanted: {YEARS, e.g. 2015-2025 all shifts}
Subjects and sections: {e.g. Physics / Chemistry / Biology, each N questions; or "find out from the official bulletin"}
Question types / option labels / marking: {e.g. MCQ (A)-(D), +4/-1; or "find out"}
Official syllabus source (if known): {URL or "find it"}

FIRST read, in this order: ingestion/HANDOFF_NEW_EXAM.md (your manual; follow it stage by stage), ingestion/HANDOFF.md, tools/CONTENT_GUIDE.md,
ingestion/README.md, sources/jee/README.md (an example of a source inventory), and the memory notes in ~/.claude/projects/-Users-HP-Desktop-Question-bank/memory/.
Work in a NEW branch off origin/main in a git worktree (never on main, never push/merge to main). Open a draft PR. Commit per batch.
DO NOT reuse the JEE tagging data or JEE chapter lists for this exam: extract this exam's official syllabus first and build its own tagging (manual section 6).
Every question must carry its own verified subject from the moment the paper is split into images (manual section 3); tagging may only pick chapters of that subject.
Keep me updated after each stage; I review on the review site (http://127.0.0.1:8765) and you process my Finalize results (rejects, tags) as they arrive.
Start with ONE paper as a pilot, show me, then scale to all papers.
```

---------------------------------------------------------------------------------------------------------------------------------------------------

## 0. The non-negotiable rules (from the user; do not re-litigate)
1. **Answers are the product.** Official key only (or the trusted key source the user names). Never guess/own-solve a key. Mismatch or doubt -> flag it and tell the user.
2. **Legal sources only**: official papers/keys and mirrors of them. No coaching-site questions/solutions unless the user allows it for that exam (`tools/CONTENT_GUIDE.md` rule 5).
3. **Nothing is published unseen.** The user reviews every question on the review site; the agent processes the result. No human queue beyond that, no auto-publish.
4. **Text, not images**: every question ends as text ($LaTeX$ + figure crops), tagged, so it appears in mocks AND practice.
5. **No local LLM** for reading or tagging (PaddleOCR-VL reads; embeddings + keyword tagger tag; Claude only decides the uncertain tags and transcribes rejects).
6. **One GPU job at a time** (16 GB Mac). The tag loop is CPU-only and may run next to Paddle.
7. **Never test on the live review server or the real `data/review`** (autosave = last writer wins; Finalize writes tracked content). Use a scratch `--root` and port.
8. Subagents (if used) run on Sonnet with short prompts. Keep the user informed at every stage. Never push to main; the user merges.
9. Commit message trailer: `Co-Authored-By: Claude Sonnet 5 <noreply@anthropic.com>`; PR body ends with the Claude Code attribution line.

## 1. Setup
- Worktree: `git worktree add .claude/worktrees/<name> -b <branch> origin/main`. The worktree needs symlinks (git-excluded): `data` -> main checkout `data/`, `.venv-vlm`, `web/node_modules`.
- Pythons: `/Users/HP/Desktop/Question_bank/.venv/bin/python` (3.14, PyMuPDF; runs everything, the conveyor, Finalize) and `.venv-vlm/bin/python` (3.12, mlx-vlm + PaddleOCR-VL + MiniLM; only workers use it).
- GPU check must print `GPU ok: 45`: `.venv-vlm/bin/python -c "import mlx.core as mx; print('GPU ok:', mx.sum(mx.arange(10)).item())"`. If `MTLCompilerService` is broken, reboot.
- Source PDFs go in `sources/<exam>/` (git-ignored; keep a tracked `README.md` + `manifest.jsonl` + `tools/<exam>_fetch_sources.py`, copy `tools/jee_fetch_sources.py`).

## 2. Stage A - find the PDFs and keys on the web
Goal: for every paper in scope, one question-paper PDF + the answer key, with the URL recorded.
1. Find the official archive first (exam body site, Wayback copies of it); then reputable mirrors of the *official* paper. Record per file in `manifest.jsonl`:
   `{"file": "<rel path>", "url": "...", "official": true|false, "note": "..."}`.
2. Verify each paper is what its name says (date/shift/set/paper code) from the PDF's own header, not the link label (mirrors mislabel: a "22 Jul" link was the 18 Mar paper; a "Shift 1" was really Shift 2).
3. Verify the roster of papers against the official key files (they usually list every date/shift/session) so no paper is missing or duplicated. Near-duplicates (same paper, other name): keep one, note it.
4. Keys: prefer the official *final* key. Note what type each key is (paper-with-answers, table, question-ID -> option-ID table from NTA-style exams, provisional vs final, "dropped/bonus" questions).
   If only an unofficial key exists, say so in the README and ask the user whether to trust it (JEE Main 2015-2020: the user said MathonGo keys are trusted, never cross-check).
5. Multiple sets/codes (4 sets per offline paper): only one set's paper+key pair may be used; the key must match that set.
6. Write `sources/<exam>/README.md` (table year -> papers -> key type, caveats, gaps) like `sources/jee/README.md`. Show the user the inventory before building.

## 3. Stage B - split into ONE PNG PER QUESTION, store the key, and assign the SUBJECT
Write a builder `tools/papers/<exam>_<years>.py` (pattern: `tools/jee_main.py` `build_year`, wrapper `tools/papers/jee_main_2015_2023.py`). It must, per paper:
1. Render pages (poppler `pdftoppm`, ~130 dpi) and find every question start (a "Q1"/"1." marker at the fixed left margin; for scans use Tesseract only for the number markers). Crop each question to `content/img/<exam>/<paper>/qNN.png` (trim margins; < 200 kB).
2. Parse the answer key into `answer` per question (MCQ: 0-based option index; NAT/integer: number; multi-select: list). Assert `len(answers) == number of questions`; print and spot-check the parsed keys; handle formats that put two questions on one line; mark dropped/bonus questions `dropped`.
3. **Assign the subject to every question while splitting** (never leave it to the tagging stage):
   - Best: subject/section headers printed in the paper (use them). Otherwise the exam's official structure (e.g. 30+30+30 questions per subject in fixed blocks) - and *verify* it; never trust the block arithmetic alone.
   - Verify with independent signals: (a) keyword evidence per block (see `KEYWORDS` in `tools/jee_main.py`; write the exam's own), (b) the images at the block boundaries (`tools/jee_boundaries.py`, `tools/jee_montage.py`: first/last question of each block on contact sheets, look at them), (c) `tools/jee_check.py` / `jee_suspects.py` style checks (a question whose text belongs to another subject).
   - Write the evidence to `reports/<exam>_subjects.json` (status ok / problem per paper). A paper whose blocks don't match the official structure (e.g. 31/30/29) is **held**, not built: record it in `tools/<exam>_subject_holds.json` and ask the user.
   - Store `subject` on each question and in the section ids (`phy-a`, `bio-b`, ...). Papers with choice/optional sections (e.g. GATE XL): store which section each question belongs to and tag only from that section's chapters.
4. Write `content/pyq/<exam>/<paper>.json`: `meta` (source, exam, year, paper, label, date, duration_min, total_marks, interface, `option_labels` "1234"/"ABCD", `practice: false`, source_url, key_url, license, sections, negative_fraction) and `questions[]` (id `<exam>-<paper>-qNN`, number, section, subject, `chapter: "<exam>-unsorted"` placeholder, subtopic "all", type mcq|msq|nat, marks, negative, `stem: "![Qn](img/<exam>/<paper>/qNN.png)"`, options `["","","",""]`, answer, verification "official_key"). See `content/pyq/jee_main/20190109s1.json`.
   Question ids are permanent (progress references them): never renumber, retire instead.
5. Register the paper in `content/sources.json` (kind pyq, exam, year, name, paper_url, key_url, license, builder, files, status). Marking scheme per year goes in a function like `scheme()` in `tools/jee_main.py` (it aborts if unknown: read the official bulletin and add it, don't guess).
6. Verify the batch: `tools/jee_verify_batch.py` (structure by year, answer types, degenerate answer distribution (>60 % one option = key misparse), images exist, registered, subject evidence) + contact sheets. Copy it for the exam. **Look at the sheets.** Fix, rebuild, repeat; then show the user the verified list and the held list.
7. `python3 tools/build_all.py` must exit 0 (it re-runs builders, applies corrections/reviews, validates). Never hand-edit `content/pyq/*.json` outside `tools/jee_text.py apply`/builders: hand edits are overwritten.

## 4. Stage C - PaddleOCR reads every question image
- Add the exam to `ingestion/review.labels_of(exam)` (option labels printed in the image: JEE Main (1)-(4), Advanced (A)-(D)) and to `gemini.split_options` if the labels differ (it only knows `(1)..(4)` and `(A)..(D)`); test on one paper.
- Feed the review site: `nohup /Users/HP/Desktop/Question_bank/.venv/bin/python -m ingestion.conveyor --exam <exam_id> > data/review/conveyor_<exam_id>.log 2>&1 &`
  (reads every paper that still has image-only questions, in date order, ~2 s per question, ~3 min per 90 questions, skips papers already read; a paper appears on the site the moment its read finishes; resumable after a crash).
- Pilot rule: run ONE paper first (`python -m ingestion review prep <exam>/<paper>`), open it on a scratch review server (section 0 rule 7), check reading quality (math, tables, option splitting, loops on figure questions), fix the tools, then start the conveyor for all.
- The tag loop (CPU) is a separate process: `nohup .venv/bin/python -m ingestion.conveyor --exam <exam_id> --tag > data/review/tagger.log 2>&1 &` (only after section 6 is set up for this exam).

## 5. Stage D - review site, Finalize, rejects
- Review site (the user runs/uses it): `/Users/HP/Desktop/Question_bank/.venv/bin/python tools/figmark.py --root data/review` -> http://127.0.0.1:8765 (must be the `.venv` python, not `python3`, or Finalize fails on PyMuPDF).
  User keys: `s` stem figure box, `1-4` option figure box, `e` edit text, Enter approve, `r` reject, optional caption per figure, **Finalize** button per paper.
- Finalize = `python -m ingestion review finalize <exam>/<paper>`: approved -> `tools/jee_text/<exam>/<paper>.json` + `content/pyq/...` + crops `content/img/<exam>/<paper>/qNN-fK.png`; rejected -> `data/review/rejects.jsonl`.
- **Watch for the user's Finalize** (a Monitor on `data/review/rejects.jsonl`, `tag_queue.jsonl`, and the conveyor/tagger processes worked well) and process it immediately:
  1. **Rejects**: for each line VIEW the image (Read the png), write `{"<exam>/<paper>": {"q61": {"stem": "...", "options": [...], "figs": [[x0,y0,x1,y1]]}}}`; options that are pictures are `"{fig2}"` and the stem places `{fig1}` where the figure goes; `fig_labels` optional captions.
     Get exact pixel boxes by measuring the ink bands (do not eyeball coordinates); stale crops are NOT re-cut by `apply` (delete `qNN-f*.png` before re-applying); run `python -m ingestion review resolve FILE`; VIEW every crop before moving on.
     Site math rules: only `$..$` and fenced `$$\n..\n$$` render; `\ce{}` is not supported; write `20 $\mu$F`; match lists = GFM tables; no `\( \)`.
  2. **Tags** (section 6).
  3. Commit + push + report (section 7).

## 6. Stage E - the syllabus and the TAGGING pipeline (EXAM-SPECIFIC: do not run the JEE pipeline on another exam)
The JEE tagger learns from tagged JEE questions and knows only JEE chapters. Another exam has other subjects/chapters/vocabulary. For every new exam:
1. **Extract the official syllabus** (exam body PDF/site; save the source in `sources/<exam>/`): subjects -> chapters/units -> subtopics, plus which sections/subjects exist. Do not invent chapters and do not copy JEE's.
2. **Add it to `content/taxonomy.json`** (format in the existing entries; see also `content/exams/SCHEMA.md`, `content/exams/<exam>.json` if the catalog file exists):
   - `exams[<exam_id>] = "<Exam name>"`
   - for each subject: chapters `{"id","name","exams":[...,"<exam_id>"],"subtopics":{"slug":"Name"}}` (reuse an existing chapter and just add the exam id to its `exams` list when the topic is genuinely the same; otherwise a new chapter with the exam's syllabus wording; add a `"<exam>-unsorted"` chapter for untagged questions like `jee-unsorted`),
   - `exam_syllabus[<exam_id>] = {"short","source","sections":[{"id","name","chapters":["subject/chapter",...]}]}` (this is what the site's practice/mock pages use).
   Show the user the extracted syllabus (counts + list) before tagging anything.
3. **Make the tagger know the exam** (today several places are hard-coded to JEE; generalize with small edits and commit them first):
   - `ingestion/tagger.py`: `CHS` (a dict built only for `jee_main`/`jee_adv`), `SUBJ`, `gold()` (reads `tools/jee_text/jee_main|jee_adv` only), `valid()`; `ingestion/tag_worker.py` passes `exam` to `tools/ingest/tag.py:Tagger(exam)` (that class is already syllabus-driven: `exam_syllabus[exam]`).
   - `tools/jee_text.py`: `TEXT = tools/jee_text`, `TREE` skips `jee-unsorted`, `check_entry`; `ingestion/review.py`, `conveyor.py`, `tools/figmark.py`: the `jee_main`/`jee_adv` defaults, the `jee-unsorted` placeholder chapter, `labels_of()`. Parametrize by exam id rather than copying files.
   - Keyword rules for chapters the shared rules don't cover: `tools/ingest/keywords.json` `{"subject/chapter/subtopic": [regex, ...]}` (rules live in `tools/webtag.py RULES`).
4. **Cold start (no tagged data for this exam yet)**: `tools/ingest/tag.py` is a zero-shot syllabus tagger (keyword rules + TF-IDF against the syllabus names, restricted to the exam). Use it for the pilot paper, then have Claude decide **all** of the pilot's tags by hand (viewing images for figure-only questions). Those decisions are the exam's *gold*.
   Only when there is enough exam-own gold (~300+ tagged questions across chapters) switch on the embedding + softmax + keyword ensemble (`tag_worker.py`, measured on JEE: 75 % chapter accuracy; margin >= 1.15 -> 49 % of questions at 96 % precision -> auto; the rest to `tag_queue.jsonl`). **Re-measure** leave-one-paper-out on the new exam's gold and set `AUTO_MARGIN` from that number; do not reuse JEE's 1.15 or JEE gold. Related exams may share gold only if the user says so (JEE Advanced learns from Main).
5. **Subject is fixed** by the paper section stored in Stage B (the tagger only scores chapters of that question's subject; `tag_worker` already restricts by subject). If a question's subject looks wrong at tag time, do not tag it: report it (subject errors come from Stage B).
6. Decisions on the queue: `python -m ingestion review queue 50` prints them; decide chapter + subtopic from the exam's own syllabus in `content/taxonomy.json`; write `{"<exam>/<paper>": {"q05": {"chapter": "...", "subtopic": "..."}}}` and run `python -m ingestion review tags FILE` (validates against the syllabus; stored as `tagged_by: claude`, overwriting earlier tags).
   **Lesson:** figure-only questions (match lists, reactions, circuits, graphs) carry almost no text, so the guess is often wrong (half of the low-margin guesses were wrong). VIEW the image before deciding. Every processed question must get a chapter + subtopic so it appears in mocks and practice.
7. `python3 tools/jee_text.py apply` (rename/generalize for the exam) writes tags into content; a paper turns practice-ready (`meta.practice`) once every question has text AND a tag.

## 7. Stage F - commit, push, PR, deploy
- After each finalized batch: `python3 tools/jee_text.py apply`; check `git status` only contains that batch; commit only what the batch produced (crops actually referenced by content; unreferenced crops of unreviewed papers stay uncommitted); trailer as in section 0.
- Push explicitly: `git push -u origin <branch>:<branch>` (a new branch created from `origin/main` tracks main by default - never plain `git push`). Open/refresh a **draft** PR. The user merges; Cloudflare Pages deploys main.
- Backup: `ingestion/review_state/` holds a snapshot of the irreplaceable, git-ignored `data/review` parts (Paddle reads `paddle.json`, review `marks.json`, rejects/tag queues): refresh it before risky operations (reboots, machine changes).
- Keep `ingestion/HANDOFF.md` (status table + what is next) and memory notes current; end each session with: what was done, where it lives (path/branch/PR), the next command.
- **Publishing to the live store (separate step, after merge, not the agent's job to run):** git (`content/*.json`) is
  the source of truth, but the deployed site can read content from Supabase Postgres (questions/papers) + AWS S3 behind
  CloudFront (images) instead of the static JSON, via `tools/publish_supabase.py` (`--dry-run`/`--db`/`--images`/`--verify`;
  full setup in `supabase/README.md`). Flow once the PR is merged: `tools/build_all.py` -> `npm run content` (in `web/`)
  -> `publish_supabase.py` (db then images) -> `--verify`. Draft papers (`meta.draft`) are skipped, same as the static
  build. **Agents build the exam and open the PR; they do not run the publish step themselves** - tell the user to run
  it after merging. Needs `.env.publish` (git-ignored secrets); never print its values or edit it for the user. Not
  paywall-safe yet: the anon key can read every row including answers, and images are public via CloudFront - flag this
  if a new exam is meant to be paid.

## 8. Gotchas that already cost time
- `python3 tools/jee_text.py` **with no argument runs `apply`** (regenerates content from `tools/jee_text`, no backup). Uncommitted content edits are overwritten; commit or stash first.
- **Finalize on an already-finalized paper rebuilds every approved entry and DROPS its tags** (the user finalizes again after reviewing more questions of a partly done paper). Keep your tag decisions in a file per batch and re-apply them with `review tags` after each re-Finalize; `review tag` re-queues the rest.
- Several chats may share `data/review`, the GPU and `rejects.jsonl`/`tag_queue.jsonl` (e.g. a JAM chat next to the JEE chat): check `pgrep -fl ingestion` before starting a GPU job, and only touch your own exam's papers/rejects.
- `apply` never re-cuts an existing crop: delete stale `qNN-f*.png` after changing boxes. Boxes are pixel coordinates of the original question image.
- Figure questions of papers listed in `tools/jee_transcribe/figs_pending.json` are held as images unless their boxes are `boxes_checked` (drawn on the review site).
- The review page autosaves the whole state; two writers overwrite each other. Restart the server after editing `tools/figmark.py`/`ingestion/*`.
- Only one GPU job; Paddle + LLM + embeddings together crashed the Metal compiler.
- `tools/validate.py` crashes when printing its summary (old `TypeError`); it still lists findings first.
- Mirror sites mislabel papers; some sites (NTA) publish question-ID keys only; some keys put two questions on one line; scanned papers have no text layer (Tesseract only for the number markers).
- JEE-specific hard-coding to remove/parametrize for a new exam: `SUBJECTS`/`KEYWORDS`/`scheme()` in `tools/jee_main.py`, `labels_of`, `CHS`/`SUBJ`/`gold` in `tagger.py`, `jee-unsorted`, `TEXT` path, the `jee_main` default of the conveyor. This manual was written from the JEE runs; it has not yet been run on a non-JEE exam, so expect small fixes in the first pilot.

## 9. Definition of done for an exam
Every in-scope paper: PDFs + keys inventoried; one PNG per question with a verified subject and official answer; Paddle-read; reviewed by the user; rejects transcribed; every question text + tagged (chapter/subtopic of that exam's own syllabus, of its own subject); `python3 tools/build_all.py` exits 0; papers practice-ready; committed and pushed on a branch with a draft PR; held papers listed with the reason; handoff/memory updated.
That's the agent's finish line. Getting the merged content live on Supabase/S3 (section 7) is a separate step the user runs after merging - not part of "done" for the agent.
