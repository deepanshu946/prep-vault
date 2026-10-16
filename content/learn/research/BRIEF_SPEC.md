# Research brief spec (JEE Main notes)

A writer will later turn each brief into a concise designed PDF sheet (2 to 4 A4 pages: formula cards, key ideas, traps, one or two figures). Your brief is the raw material. Accuracy beats coverage: a wrong formula, reaction or syllabus claim is worse than a missing one.

## Ground rules
- Work only in the worktree `/Users/HP/Desktop/Question_bank/.claude/worktrees/formula-sheets` (absolute paths). Write ONLY new files under `content/learn/research/jee_main/<subject>/`. Do not edit any existing file, do not touch git, do not run build or publish scripts.
- Write each chapter file as soon as it is finished so partial output survives. Do ALL your assigned chapters; do not stop early. Budget roughly 12 to 15 minutes in total.
- No copyrighted text from books or coaching notes: write in your own words. Cite NCERT and reference books by chapter TITLE only (never numbers; editions differ).
- LaTeX must be KaTeX-compatible. SI units. Use `g` as the paper states.
- Verify every formula/reaction/result two ways (limiting case, dimensional check, a second source, mass/charge balance). Anything that fails goes to "Needs verification", never into the main lists.
- Official NTA site (jeemain.nta.nic.in) returns 403 to fetchers. Use mirrors that copy the NTA PDF (pw.live, careers360, shiksha, collegedunia, vedantu) and say which. Mark topic wording you could not confirm word for word with `verify`.

## Inputs you can read
- `python3 tools/notes/outline.py jee_main --md`: our chapter ids, names, subtopic slugs (also in `content/taxonomy.json`: `exam_syllabus.jee_main`, `subjects`).
- `content/pyq/jee_main/*.json`: `{meta, questions[]}`; a question has `id, subject (phy|chem|math), chapter, subtopic, stem, options, answer, section`. Only papers from 2019, 2024 and 2025 carry chapter tags; ignore `chapter == "jee-unsorted"`. Many stems are images (`![Q1](img/...)`): skip those.
- Finished examples to copy the depth and layout from: `content/learn/research/jee_main/phy/laws-of-motion.md` (brief) and `tools/notes/sheets/phy-kinematics.mjs` (a finished sheet).
- Heavy counting: write a small throwaway python script in `/tmp` or your scratch dir and run it; do not paste big outputs.

## Brief file layout (one file per chapter: `content/learn/research/jee_main/<subject>/<chapter-id>.md`)
```
---
chapter: <id>
name: <chapter name>
nta_topics: [wording as on the NTA syllabus, `verify` if unconfirmed]
ncert: [chapter TITLES, class XI/XII]
reference_books: [book + chapter TITLES]
tier: high|medium|low        # from tagged-PYQ counts, see your group file
confidence: high|medium|low
---
## Subtopics (revision order)
- <subtopic>: one line on what it covers.
## Must-know formulas            (Maths: formulas, identities, standard results.  Chemistry: formulas and constants, plus numerical relations)
**Name**: $LaTeX$: conditions, units, when it applies. 12 to 30 per chapter, grouped by subtopic. Only what JEE Main uses, no derivations.
## Facts, trends and reactions   (Chemistry only; Physics/Maths may omit)
Tables and lists the student must memorise: periodic trends with exceptions, named reactions as reagent -> product with conditions, colours/tests/reagents, anomalies. Balanced and checked.
## Standard results and shortcuts
Results students quote directly, each with its one-line condition.
## Method templates                (mainly Maths and numerical-heavy Physics/Chemistry)
How to attack the 4 to 8 recurring problem types, in 2 to 4 lines each.
## Common traps and misconceptions
Specific mistakes that cost marks (signs, units, limiting cases, "valid only if ...", exceptions).
## How JEE Main asks it
Typical patterns: MCQ vs numerical value, what is given indirectly, what is usually asked.
## PYQ evidence
Tagged-question count for this chapter, spread over its subtopics, and 3 to 5 representative text stems copied verbatim with ids. Say plainly when the sample is small.
## Figures worth drawing
Diagrams/tables/structures the sheet should include and what each shows.
## Needs verification
Claim plus why you are unsure. Never leave an uncertain item unmarked.
```

## Group file (write this FIRST, before the chapters, short)
`content/learn/research/jee_main/<subject>/_group-<yourgroup>.md` containing: (1) for each of YOUR chapters, the NTA topics that map to it (with source URL used and `verify` marks); (2) the tagged-PYQ count per chapter and subtopic from the 2019/2024/2025 papers, with tier cut (high = top third, low = bottom third by count within your subject, say how you cut); (3) any NTA topic with no home chapter or any chapter with no NTA topic.

## Final report (under 150 words)
Files written, chapters unfinished (if any), sources relied on, top three uncertainties.
