# Handoff: CAT PYQs (started 2026-10-01, branch `worktree-cat-pyq`, worktree `.claude/worktrees/cat-pyq`)

Read `sources/cat/README.md` first (what exists, what is held and why). This note = how the pipeline works and how to resume.

## What is done
9 papers / 688 questions (2024 s1-3, 2022 s1, 2021 s1, 2020 s2-3, 2019 s1-2) built from candidate response sheets with the OFFICIAL key (tick / Possible Answer), exact text for 79 % (543)
of the questions, chart/table boxes found and checked, all 688 tagged (VARC / DILR / QA taxonomy), 494 Hitbullseye explanations attached, 2 key disagreements flagged.
**All papers are `draft` until the user has reviewed every question** (the sheet images give the key away by their layout; `jee_text.apply` turns `draft` off when every question has text + tag).
Nothing is published (CLAUDE.md: agents do not publish).

## Pipeline (all in this branch)
| stage | tool | output |
|---|---|---|
| A sources | `tools/cat_fetch_sources.py` | `sources/cat/raw/*.pdf`, `manifest.jsonl` (HOLD reasons inside) |
| B build | `.venv/bin/python tools/cat.py <paper>` (needs PyMuPDF) | `content/pyq/cat/<paper>.json`, `content/img/cat/<paper>/qNN.png`, `tools/cat_layer/<paper>{,.figs,.manual}.json` |
| builders for build_all | `tools/papers/cat_<year>.py` -> `cat_all.py` (skips existing papers, `CAT_REBUILD=1` rebuilds; applies solutions + flags) | registered by `tools/cat.py --register` |
| C text | `python -m ingestion.conveyor --exam cat` | `data/review/cat-<paper>/` (exact layer text where possible, PaddleOCR otherwise, 13 manual transcriptions, chart/table boxes pre-filled) |
| D review | `.venv/bin/python tools/figmark.py --root data/review` (from this worktree) | http://127.0.0.1:8765 ; Finalize -> `tools/jee_text/cat/<paper>.json` + content (+ the prepared tags) |
| E tags | `tools/cat_tags_build.py` (+ `cat_tag_rules.py`) | `tools/cat_tags/<paper>.json`, attached by Finalize/resolve |
| F key check + solutions | `tools/cat_crosscheck.py`, `tools/cat_solutions.py` | `reports/cat_crosscheck.json`, `tools/cat_solutions/<paper>.json`, `tools/cat_flags.json` |

Order after changing the builder: `cat.py <paper>` (rewrites images + content) -> `cat_solutions.py <paper>` (explanation images are kept, text re-applied) -> delete `data/review/cat-<paper>` and
re-run the conveyor -> `cat_crosscheck.py` -> `cat_tags_build.py`.

## Review (the user)
The user reviews text only; figure/table boxes, tags and 13 image-only transcriptions (flagged "check it against the image") are prepared. Finalize attaches the tags. When the
user finalizes: process `data/review/rejects.jsonl` as in `HANDOFF_NEW_EXAM.md` section 5 (view the image, write the transcription, `python -m ingestion review resolve FILE`: tags are attached there too).
Remember: a re-Finalize of a finished paper rebuilds entries (tags come back from `tools/cat_tags`).

## Rules from the user (do not re-litigate)
Real papers only (no memory-based sets); candidate response sheets accepted; the candidate's responses are never used; the official key is the one printed in the sheet; Hitbullseye
only as cross-check / explanations (it matched 99.6 %, not 100 %); the user does NOT mark figures/tables (the agent does); explanations (with tables) go into the solution tab.

## Open items
- **Sectional timing** (done): CAT is 3 x 40 min with no going back. Any paper/test whose sections ALL carry `duration_min` runs sectionally (`web/src/lib/sectional.ts`, used by `pages/Mock.tsx` and the Test series intro in `pages/Tests.tsx`); the open section follows from the session start, nothing extra is stored. `tools/build_tests.py` copies the section clocks into new full tests and scales them for mini mocks. Only CAT has them today.
- 2022 s3 (page-image sheet), 2021 s2 (broken copy), 2018 (no key), 2025/2023/2017 and earlier (no public sheet): see the README.
- 194 questions without a Hitbullseye explanation (math-heavy questions the text match cannot place: a position-aware parser for Hitbullseye's 2024 paper layout would add ~15).
- Hitbullseye 2024 files: question/option text is scrambled by `pdftotext` for short numeric options; matching there is weaker (44/59 agree, 14 inconclusive).
- Publishing (user, after merge): `tools/build_all.py` -> `npm run content` -> `publish_supabase.py` (CAT papers are drafts: skipped until reviewed). A new exam needs enough free papers
  for the paywall policy (`enforce_policy`: no exam may be >50 % open to non-payers).
