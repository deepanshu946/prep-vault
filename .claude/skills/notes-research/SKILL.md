---
name: notes-research
description: Research an exam's syllabus, chapters and subtopics in depth and write the per-chapter research briefs that formula/concept PDF sheets are written from. Use when asked to extract exam syllabus, formulas, traps or PYQ patterns for the Learn tab notes, or to fan the work out to subagents.
---

# Notes research: exam -> chapter briefs

Output of this skill is `content/learn/research/<exam>/<subject>/<chapter-id>.md` (one brief per chapter) plus a `_group-*.md` or `_syllabus.md` per subject. A writer (see `notes-write-sheet`) later turns each brief into a 2 to 4 page sheet. The full file layout, rules and section list live in **`content/learn/research/BRIEF_SPEC.md`**: read it, follow it, do not restate it.

## Steps
1. **Chapter list.** `python3 tools/notes/outline.py <exam> --md` lists sections, chapters and subtopic slugs from `content/taxonomy.json`. These ids are the filenames. A chapter id is shared by every exam that has it (`phy/kinematics` serves JEE Main, JEE Advanced, NEET, KCET, WBJEE), so research it once; only write an exam-specific overlay when the syllabi truly differ.
2. **Syllabus truth.** Find the official syllabus wording (NTA PDF for JEE Main/NEET, the exam body's PDF otherwise). Official sites often return 403 to fetchers: use mirrors that copy the PDF (pw.live, careers360, shiksha, collegedunia, vedantu), name which one, and mark any wording not confirmed word for word with `verify`. Map every official topic to one of our chapter ids; list topics with no home and chapters with no topic.
3. **Reference books.** Find what students of that exam actually read (NCERT plus the standard book per subject). Cite chapter **titles** only, never numbers: editions differ.
4. **PYQ evidence.** `content/pyq/<exam>/*.json` -> `questions[]` with `subject, chapter, subtopic, stem`. Only chapter-tagged papers count (for JEE Main: 2019, 2024, 2025; `jee-unsorted` is untagged). Count per chapter and subtopic, give a tier (high = top third, low = bottom third), quote 3 to 5 text stems with ids, skip image stems, and say plainly that the sample is small. Never present these counts as overall weightage.
5. **Content.** For each chapter fill the brief sections: subtopics in revision order, must-know formulas (12 to 30, with conditions), standard results, method templates, traps, how the exam asks it, figures worth drawing, needs-verification. Chemistry adds a "Facts, trends and reactions" section (balanced, mechanistically sound).
6. **Verify.** Every formula/reaction passes two checks (limiting case, dimensional/mass/charge balance, a second source, a numeric example). Failures go under "Needs verification", never into the main lists. Accuracy is non-negotiable in this project: a missing item beats a wrong one.

## Rules
- Own words. No text copied from books or coaching notes. Short PYQ stems from our own data are fine.
- Write each chapter file as soon as it is done; do not batch to the end.
- Do not publish, do not touch git, do not edit generated content (`content/pyq|bank/*.json`).
- Use web search freely for syllabus and reference-book facts; label secondary sources as secondary.

## Fanning out to subagents: ONLY with the user's explicit permission
The owner's standing rule (2026-10-16): never deploy a subagent of any model without being told to in that conversation. Default to doing the research and writing yourself. If the owner does authorise agents, split by chapter group so no two agents share a file (e.g. Physics A/B, Chemistry physical/inorganic/organic, Maths A/B). Each agent prompt is: "Read `content/learn/research/BRIEF_SPEC.md` and follow it. Subject X, group Y, chapters [ordered list]; write `_group-Y.md` first." Per the project's agent rules, tell the user which agents you are launching and why; only the user can approve spawning when it was not requested. Agents tend to stop early: tell them "do all assigned chapters, do not stop early", and resume with a follow-up message if they report unfinished chapters. When they finish, spot-check formulas in 2 or 3 chapters per agent before any writer relies on them.
