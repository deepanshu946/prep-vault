# sources/pending: built but NOT ready to publish

Files here are generated like `content/bank/**` but are kept out of it on purpose: `tools/publish_supabase.py` reads `content/**` and `tools/validate.py` checks every file under it, so unfinished builds live outside it, in `sources/`.

## web_medmcqa/neet_pg.json (9,382 questions, NEET PG)
- Extraction is sound: MedMCQA (Apache-2.0) records that still contain "rt" (the other 91% lost every "rt" and are corrupted); single answer, four options; answer key as published.
- **Chapter tags are NOT reliable: measured about 40% exact-chapter accuracy** on 138 held-out hand-checked questions (subject given). Subject is right about 76% of the time (MedMCQA's own label). 634 questions carry `tag_checked: true` (of the 694 labelled; the rest were duplicates or filtered) (chapter labelled by a Sonnet pass over the full chapter list, invalid ids rejected); the rest are classifier guesses with `tag_margin`, and margins do not track accuracy.
- Why: the 597 NEET PG chapters come from EduRev topic names (fine-grained, overlapping) and 700 labels is too few to learn them; a stronger embedding model (bge-base) did not help the chapter score.
- To make it publishable: merge the chapters into ~10-15 per subject (or wait for the labelled EduRev tests), re-label a few hundred questions at that level, rebuild with `python3 tools/papers/bank_web_medmcqa_neet_pg.py` (set `TAG_MODEL=BAAI/bge-base-en-v1.5`, delete `reports/embed_tag_work/neet_pg` first), re-measure on a held-out slice, then move the file to `content/bank/web_medmcqa/` and register it in `content/sources.json`.
