# CAT question bank (web scraping): handoff for a new chat

Goal: add **non-PYQ practice questions for CAT** to `content/bank/` by scraping exam-labelled web sources, tagged to the CAT taxonomy, so the bank grows to 1000+ questions (more is fine),
spread across VARC / DILR / QA. CAT **PYQs are a separate, finished stream** (draft PR #95): do not touch them.

## 0. Start here
- **Branch off `worktree-cat-pyq`** (PR #95: https://github.com/deepanshu946/prep-vault/pull/95), not off `main`, unless #95 has been merged by then. The CAT exam, its subjects and chapters
  (`content/taxonomy.json`, written by `tools/cat_taxonomy.py`) and the 9 tagged CAT PYQs exist only there. Check: `grep -c '"cat"' content/taxonomy.json` must be > 0.
- Work in a **new worktree** (EnterWorktree), scratch files in `$CLAUDE_JOB_DIR/tmp` (never `/tmp`, never name a script `dis.py`).
- Read first: `CLAUDE.md`, `tools/CONTENT_GUIDE.md`, `supabase/README.md` (publishing, only to know the rules), `ingestion/HANDOFF_CAT.md` (what the PYQ work found, esp. taxonomy), and these tool headers:
  `tools/webbank.py`, `tools/weblib.py`, `tools/webtag.py`, `tools/embed_tag.py`, `tools/scrape_edurev.py`, `tools/edurev_discover.py`, `tools/scrape_studiestoday.py`, `tools/bank_coverage.py`, `tools/check_pyq_overlap.py`.
- Auto-memory notes worth reading (in `~/.claude/projects/-Users-HP-Desktop-Question-bank/memory/`): `project-bank-1000-push`, `project-bank-jee-neetpg-cuet`, `project-web-bank-pipeline`, `feedback-bank-trust-source`, `feedback-bank-sources`, `project-byjus-scrape-plan`, `feedback-edurev-tos-risk-accepted`, `project-cat-pyq`.

## 1. Rules from the user (do not re-litigate)
- **Trust every source's stated answer key; do not re-solve or re-verify answers.** Wrong answers get caught by the site's report feature later. (Transcription accuracy still matters: stem/options/numbers must match the source.)
- Bank = **non-PYQ** questions only. Drop anything the source labels as a past/previous-year/"actual CAT"/"memory based" paper (the user wants only real papers as PYQs, and those are handled elsewhere). Run `tools/check_pyq_overlap.py` (the CAT PYQs in `content/pyq/cat` are in its corpus).
- Coaching-site questions are fine **if the page labels them for CAT**. Store `source_url` and `source_label` per question.
- Discard only for poor extraction (broken text, missing key, leftover image tokens). Tag everything (no half-tagged questions); wrong/half-scraped questions are worse than none.
- **Agents do NOT publish**: never run `tools/publish_supabase.py`, never read/print `.env.publish`. Build, commit, open a **draft PR**, tell the user to publish. Never push/merge to main, never force-push.
- Ask the user before spawning any subagent; subagents use model sonnet with short prompts. Commit trailer: `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>`; PR body ends with `🤖 Generated with [Claude Code](https://claude.com/claude-code)`.
- Never hand-edit generated JSON (`content/bank/*.json` come from builders). New content is **locked by default** (paywall); do not add `--allow-open`.
- Report numbers and status often; the user asked for this repeatedly in the PYQ work.
- EduRev: the user accepted the ToS/robots risk (do not re-raise), but EduRev **IP-blocks (403) after ~8 parallel scrapers**: use at most 6, back off on 403.

## 2. What the pipeline already does (reuse, do not rewrite)
`scrape_<site>.py` -> `sources/web/<site>/<exam>/*.json` (raw, keep) -> `tools/fetch_web_images.py` (images, shards `k/n`) -> `tools/webbank.py` (`select(exam)`: text-only, key present, key consistent with the site's explanation,
not a PYQ, deduped, tagged) -> builder `tools/papers/bank_web_<site>_<exam>.py` calls `webbank.write(site, exam)` -> `content/bank/web_<site>/<exam>.json` -> register in `content/sources.json` with `tools/register_bank.py`.
Tagging is local and free: `tools/ingest/tag.py` zero-shot + `tools/embed_tag.py` embedding classifier (needs `.venv-vlm`, resolved from the main checkout), `EMBED_MARGIN = 0.1`, `tag_margin` stored per question.
EduRev specifics already handled: NAT answers parsed from the explanation, inline images as `⟦i⟧` tokens, `--trust` for courses whose tests lack the exam name, discovery via `tools/edurev_discover.py <course-url>` (pure HTTP).
Bank item shape (see any `content/bank/web_edurev/*.json`): `id, subject, chapter, subtopic, exam_tags:["cat"], type (mcq|nat), stem, options, answer (0-based index for mcq), solution, images, reviewed:false, source_url, source_label, auto_tag:true, verification, verified`.

## 3. CAT specifics (the new work)
- Exam id `cat`; subjects `varc`, `dilr`, `qa`; chapters (each section also has a `cat-unsorted`):
  VARC: reading-comprehension, para-jumbles, para-summary, odd-sentence-out, sentence-placement.
  DILR: data-interpretation, arrangements, games-tournaments, puzzles-logic, networks-routes, sets-venn.
  QA: arithmetic, algebra, geometry, mensuration, number-system, modern-math.
  (69 subtopics in `tools/cat_taxonomy.py`.)
- **Code changes needed for a new exam**: add `"cat": 10**6` (or 5000) to `TARGET` in `tools/webbank.py` (it KeyErrors otherwise); decide `SELF_TRAIN` membership; add keyword rules for the CAT chapters to `tools/webtag.py`'s `R` string if `Tagger("cat")` looks thin.
  `_pyq_gold("cat")` automatically uses `content/pyq/cat/*.json`: **688 PYQs tagged by hand-checked rules** are real gold for the embedding tagger (train on real labels only; measured: no zero-shot bootstrap, no self-training when real labels exist).
- **Question types**: CAT has MCQ (4 options) and TITA (type-in answer = `nat`; VARC para-jumble / odd-one-out answers are numbers like 4312). Make sure the scraper keeps TITA (the EduRev NAT fix is in `scrape_edurev.py`/`weblib.py`).
- **Sets are the hard part.** The pipeline stores one self-contained question per record and skips items that refer to a figure/table (`FIG` regex). RC passages and DILR sets share one passage/table across 3-6 questions:
  start with standalone items (QA is 1/3 of the paper and almost all standalone; VARC para-jumbles, para-summary, odd-sentence-out, sentence placement). For RC, repeat the passage inside each question's stem only if the source gives it as text (long, but self-contained).
  DILR sets with charts/tables: skip in round 1, or keep only when the table converts to a markdown table. Tell the user what was skipped and why; do not invent a set model without asking.
- **Subject for mixed mock tests**: many CAT mocks mix sections. Prefer the source's own section label (test title / section name -> `sources/web/<site>/cat.subjects.json` and `cat.labels.json`, as done for JEE); fall back to `SUBJECT_MARGIN = 1.2` embedding inference.
- **Math text**: check `\(`..`\)` and `⟦i⟧` leaks (a known leak bug existed in the BYJU'S NEET bank); a leftover token = skip the question.
- Never use the Hitbullseye "Actual CAT" PDFs under `sources/cat/hb/` for the bank: they are PYQ copies (used only to cross-check PYQ keys and for explanations).

## 4. Where to look for sources (all unverified, discover with WebSearch)
EduRev CAT courses (topic-wise tests, mock series; `edurev_discover.py`), BYJU'S CAT pages (the earlier BYJU'S scrape skipped the CAT group as "not MCQs": re-check), StudiesToday-style plain HTML pages, Cracku, 2IIM, CATKing, Hitbullseye free practice, Testbook, Embibe, Oliveboard, IMS/TIME blogs.
Known dead ends from other exams (do not retry): Toppersexam, Unacademy, Vedprep, Pathfinder, Scibits, AglaSem, Examrace (403), getoncourse.ai (blocks ClaudeBot). Respect robots.txt/paywalls on any new site; skip login-gated content.
After each new source: **eyeball the keys of 5 questions** (off-by-one answer keys happened twice: EduRev positions are 0-based) and 5 stems against the page.

## 5. Gotchas that cost time before
- **`python3 tools/build_all.py` fails on this tree** (`content/sources.json` references `tools/papers/jee_main_2015.py`, which main does not have, it is `jee_main_2015_2023.py`) and **rewrites ~1,300 committed files before failing**.
  Do not run it wholesale. Use `python3 tools/validate.py` (read-only) and run only your own builder. If you ever run it, restore with `git checkout -- content ':(exclude)<your files>'` and `git checkout -- reports/jee_2015_2023_subjects.json`. Fixing that path is a main-branch task, not yours.
- Never `git add content/img` wholesale: add only referenced images.
- Shell hygiene in this harness: no heredocs / compound `git` commands in Bash (they are refused in a worktree); write scripts with the Write tool and run them.
- zsh/macOS `sed -i` needs `-i ''`; prefer the Edit tool.
- `webbank.select` caps/balances per chapter: after adding rules always re-run the dry-run count and confirm numbers are plausible (an earlier shared-rule bug silently dropped ~2,000 of 3,174 candidates).
- Test series: `tools/build_tests.py` (inside build_all, append-only) builds the `/tests` content from bank questions; check its header handles `cat` (3 sections, TITA) before relying on it, and commit any new `content/tests/cat.json` it produces together with the bank. The generator reads `pool/<exam>.json` from `web/scripts/build-content.mjs`.
- Publishing order (user's job): bank questions to Supabase first, then deploy the site.

## 6. Plan
1. Branch + worktree off `worktree-cat-pyq`; add `cat` to `TARGET`; confirm `Tagger("cat")` and `_pyq_gold("cat")` work on a toy input.
2. Discover 3+ CAT-labelled sources (WebSearch), report to the user which are scrapable and how many questions each, before scraping at scale. Dry-run counts per section/chapter via `bank_coverage.py`.
3. Scrape (raw kept under `sources/web/<site>/cat/`), fetch images, build `content/bank/web_<site>/cat.json` per site, register in `content/sources.json`.
4. Tag (embedding + keyword rules), inspect a sample of 30 per section, check chapter balance and the `cat-unsorted` share, fix rules, rebuild.
5. `python3 tools/validate.py`; run `tools/build_tests.py` only if it is safe (see gotchas); commit; push; open a **draft PR** targeting the right base (#95's branch, or main once #95 merged).
6. Final report: counts per section / chapter / site / type (MCQ vs TITA), skipped-set numbers, known gaps, the PR link, and "run `tools/publish_supabase.py` (dry-run first)".

Definition of done: >= 1000 tagged, deduped, non-PYQ CAT questions in `content/bank/`, every one with exam tag `cat`, source URL and key; validator clean; draft PR open; nothing published.
