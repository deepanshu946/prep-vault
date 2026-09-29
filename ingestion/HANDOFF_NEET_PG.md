# NEET PG handoff (written after NEET UG, branch worktree-neet-ug-pg)

## State
NEET UG is built (PR from `worktree-neet-ug-pg`): 9 PYQ papers 2017-2025 (text, tagged, official-key cross-checked), 10,440 bank Qs (EduRev 7,154 + BYJU'S 3,286), tagged. NOT published: user merges the PR, then runs `tools/publish_supabase.py --db --images --verify` (needs `.env.publish`). Not paywall-safe.
UG not done: 2016 (2 phases), 2019 Odisha, 2023 Manipur, 2024 re-exam, 2026 Re-NEET (key at sources/neet_ug/c360/2026_retest_key_nta.pdf, paper image-only). Held keys to confirm: 2017 Q13/Q65, 2018 Q65/Q97, 2022 Q17/Q93/Q128/Q180, 2025 Q63. BYJU'S biology pages (0 parsed), EasyBiologyClass, other BYJU'S exams: see memory `project-byjus-scrape-plan`.
Frontend for neet_ug: labels added (web/src/components/ui.tsx, lib/content.ts); exam catalog `on_site: true`. Syllabus topic arrays in content/exams/neet_ug.json are empty; check exam/mock/practice pages visually after merge.

## NEET PG still to do (nothing started)
1. Structure: 180Q, 720 marks, 5 timed sections x 36Q, 19 subjects, +4/-1 (verify in content/exams/neet_pg.json).
2. PYQs: no official papers/keys exist. Use recalled papers + coaching key (user decision). Find PDFs (Aakash/Marrow/PrepLadder/DAMS/Careers360 recalled papers), reuse `tools/neet_lib.py`, `neet_read.py` (OCR + text-layer cross-check), `neet_fixes/<year>.json`, `tools/papers/neet_ug_aakash.py` as the config-driven template. Trust the coaching key, log conflicts between two keys.
3. Taxonomy: draft 19 subjects -> topics (subject->topic, not chapter/subtopic); SHOW USER before tagging. See `tools/neet_taxonomy.py` (idempotent edit pattern, `neet_pg-unsorted` placeholders needed in sections or validate fails).
4. Subject determinism: fix subject from the printed section headers / block order + keyword votes (`tools/neet_subjects.py`); bank subject from the source page; never let the tagger cross subjects (tagger restricts to the question's subject).
5. Bank 7-8k: EduRev PG courses, BYJU'S `neet-pg` pages (census in memory/`sources/web/byjus`), `sources/medmcqa` (55 validation-split Qs already in bank), other public sites with answer keys. Pattern: `tools/papers/bank_web_neet_ug.py` (subject guard `contradicts()`, PYQ-overlap check, title prior + zero-shot + kNN tagging, fields tag_signal/title_agrees/auto_tag). Vedantu/PW/TrackPrep render client-side: not scrapable.
6. Tagging: `ingestion/tagger.py` (AUTO_MARGINS per exam; calibrate with `tools/neet_calibrate.py`, UG: margin 0.5 = 84% coverage @97% chapter precision); queue the rest and hand-tag via `tools/neet_tag.py legend|show|apply`. Add gold from title-agreeing bank Qs first.
7. Register in content/sources.json, `meta.exam` on every paper (`exam_tags` on bank), mocks (PYQs appear in mocks), labels already exist for `neet_pg`, flip `on_site` in content/exams/index.json.
8. Rules: never hand-edit generated JSON; `python3 tools/build_all.py` exit 0; don't publish; ask before spawning subagents (use sonnet); commit trailer Co-Authored-By: Claude Sonnet 5.5; worktree bash rejects compound/inline python: use script files.

## Paste block
Continue NEET PG per ingestion/HANDOFF_NEET_PG.md (branch off main after the NEET UG PR merges). Start with the 19-subject taxonomy draft and PYQ source inventory; show me before tagging.
