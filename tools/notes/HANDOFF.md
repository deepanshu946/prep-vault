# Learn tab and cheat sheets: handoff

Read this first. It is written for an agent (or person) who continues the work with no memory of the session that built it.

## What this is
A **Learn** tab on the site with downloadable cheat sheets: one PDF (plus page images and a zip of them) per chapter, written by us, for JEE Main first. Each sheet is a cover plus 3 to 4 content pages: a few lines of concept text, then formula cards and tables, then notes on how the idea is used and how questions are framed, then worked examples and a last-minute checklist.

**Owner decisions (do not re-ask):**
- The Learn tab is **free for everyone**: no paywall, no sign-in gate. The sheets are plain static files.
- Cover style **B** (the "index" cover) is final. A and C exist in `covers.mjs` but are unused.
- Sheets are **4 to 5 pages** in the PDF (cover + 3 to 4 content pages).
- **No PYQ counts or frequency claims anywhere in the PDFs** (no "tagged PYQs", no weightage). Saying a pattern is "asked as a numerical" is fine.
- Tips (Key idea, Trap, How it is used, How it is asked) go **between** formulas but must not fill a page (about 10 to 25%).
- Write the sheets **yourself**. **Never launch subagents (any model) without the user's explicit permission.** See memory `feedback-agents-ask-before-spawn`.
- Phone tab bar: Learn was added as a 6th tab (Home, Learn, Practice, Mocks, Series, Progress) instead of replacing one. Easy to change in `web/src/App.tsx` (`TabBar`) and `styles.css` (`.tabbar`).

## State (branch `worktree-formula-sheets`)
Done and published to the site (9 of 55 JEE Main chapters, all Physics): units-measurements, kinematics, laws-of-motion, work-energy-power, rotational-motion, gravitation, solids-liquids, thermodynamics, kinetic-theory.

**Next:** `phy/oscillations-waves` (the owner skipped it on purpose in the last session, so ask or just do it next), then the rest of Physics, then Chemistry (21) and Maths (14). The chapter list and ids: `python3 tools/notes/outline.py jee_main --md`. Research briefs for **all 55** are in `content/learn/research/jee_main/{phy,chem,math}/<chapter>.md`; tiers are in each file's front matter and in `_syllabus.md` / `_group-*.md`. Start with `high` tier chapters.

## The research briefs (do not delete, they are the raw material for every sheet)
Written 2026-10-16 by parallel research agents, committed in `626d3af28`, nothing since. `content/learn/research/jee_main/`: 55 chapter briefs (Physics 20, Chemistry 21, Maths 14, about 75,000 words) plus `_syllabus.md` and `_group-*.md` per subject (sources, what was confirmed against Careers360/PW mirrors, what is only "recalled") and `_data-issues.md` (wrong keys, garbled stems, wrong tags in the stored PYQs). `BRIEF_SPEC.md` is the format.
Each brief has: front matter (NTA topics, NCERT chapters, reference books, tier, confidence), subtopics in revision order, must-know formulas (Chemistry: also facts, trends and reactions, standard results, method templates), common traps, how JEE Main asks it, PYQ evidence (tagged count per subtopic plus 4-6 cited question ids), figures worth drawing, and "Needs verification" (leave those off the sheet).
Size: Chemistry briefs average about 1,700 words (rich: whole reaction and trend lists), Maths about 1,200, Physics about 800. The 9 finished Physics briefs are short (about 500 words) because they were cut down to syllabus plus PYQ evidence once their sheets existed; their formulas live in `tools/notes/sheets/`. The briefs of the 46 unfinished chapters are complete. Re-check any formula before it goes on a sheet.
Downloads: the PDF is saved as `Prep-Vault-JEE-Main-<Subject>-<NN>-<Chapter>.pdf` (also its internal title), the zip holds `Prep Vault - JEE Main - <Subject> - <NN> <Chapter> - page N.jpg`. Name logic is `readableName()` in `render.mjs`, and `sheetFileName` in `web/src/lib/learn.ts` must stay the same text.

## Long concept sheets (the format from sheet 10 on; supersedes "4 to 5 pages")
The owner wants sheets a student can learn the chapter from, not only formula cards: **as long as the chapter needs** (about 6 to 11 pages in total; Oscillations & Waves, two NCERT chapters, is 11), every JEE Main concept explained in plain words with a diagram where a picture helps, then formulas, shortcuts, traps and worked examples. Sheets 1 to 9 stay as published.
- **Inputs**: the Opus brief `content/learn/research/jee_main/<subject>/<chapter>.md` (tick off every item: subtopics, must-know formulas, standard results, method templates, traps, how asked, figures worth drawing) **and** the Haiku concept notes `<chapter>-concepts.md` next to it (coverage, shortcuts, mistakes, example problems; written by Haiku researchers, so **re-derive everything**, they flag doubts with "(verify)"). Never print an item still marked (verify) or listed under "Needs verification".
- **Toolkit** (does not touch `base.mjs`, so published sheets are unaffected): `tools/notes/blocks.mjs` has `DEF` (definition strip), `STEPS` (numbered method), `DERIVE` (equations with reasons, `true` = stacked for narrow columns), `VS` (two-column comparison), `FIGROW` / `SPLIT` (figures in a row / beside text), `PTS`, and the extra tip boxes `WHY` (why it works), `MEM` (remember), `CHK` (sanity check), `LINK` (connects to another chapter), `NOTE` (syllabus note), `QC` (quick check with answer), next to the shared `box('key'|'trap'|'pyq', ..)`. `tools/notes/figlib.mjs` draws figures (curves, arrows, springs, ground, labels).
- **Balance rule (owner)**: concepts, formulas, examples and tips in a balanced mix; boxes are seasoning, **at most one row of two boxes per section** (one conceptual: Why / Key idea / Link, one practical: Trap / Quick check / How it is asked), no page over ~35% boxes. No filler: every figure and box must teach something.
- **Pagination is automatic**: write the whole sheet as one HTML string in reading order and `export const content = await paginate(html, { title })` (`tools/notes/autopage.mjs`). It measures each block in Chrome and packs even pages; headings stay with the next block. Put `<!--pb-->` only to force a break. Results are cached in `tools/notes/out/cache`.
- Build: `node tools/notes/build_sheet.mjs phy/<chapter> --dpi 70` (read every `out/*-p-NN.png`; names are zero-padded above 9 pages). Publish **only the finished sheet**: `node tools/notes/publish_web.mjs --only phy/<chapter>`. **Never `import` publish_web.mjs from a script (it runs on import and exports every sheet).**
- See `tools/notes/sheets/phy-oscillations-waves.mjs` as the reference for this format.

## The workflow for one sheet (the original short format; use the section above for new sheets) (about 4 to 8 build iterations)
1. Read the brief `content/learn/research/jee_main/<subject>/<chapter>.md` and `content/learn/research/jee_main/_data-issues.md` (stored PYQ keys that are wrong or garbled: never use those as worked examples).
2. Read a finished sheet for style and depth: `tools/notes/sheets/phy-thermodynamics.mjs` (tables, figure, examples) and `phy-kinematics.mjs`.
3. Write `tools/notes/sheets/<subject>-<chapter>.mjs` (`phy`, `chem`, `math`). Contract and rules: `.claude/skills/notes-write-sheet/SKILL.md` (force-added into git although `.claude/` is ignored).
4. Build and check: `node tools/notes/build_sheet.mjs phy/<chapter> --dpi 70`. It prints per-page fill and WARNs (overflow, under 80% full, no tip box, tips above 28%, page-count mismatch, missing Worked examples or checklist). Fix every WARN, then **read every PNG** in `tools/notes/out/<subject>-<chapter>-p-N.png`: pages clip overflow silently, so the PNGs are the real check.
5. Re-derive every formula and every worked example yourself before finishing (units, limiting case, mass/charge balance, a numeric test). Briefs list unresolved items under "Needs verification": leave those off the sheet.
6. Publish: `node tools/notes/publish_web.mjs` (only re-exports sheets whose source or the shared design code changed; `--force` re-exports all, `--only phy/x,phy/y` limits). Commit `web/public/learn/`.
7. Verify the site: start `cd web && npx vite --port 5199 --host 127.0.0.1`, then `node tools/notes/preview/cdp_check.mjs` (19 behaviour checks, update the expected counts when sheets are added: "9 ready cards" and "11 coming soon") and look at `node tools/notes/preview/cdp_shot.mjs <url> <out.png> [width] [dark|light]`.

## Layout lessons (they cost many iterations)
- A content page holds about **1056 px**. Rough heights: a row of 3 formula cards 125 px, a row of 2 cards 110, `h3` 40, a 2-line concept paragraph 38, a tip box 55 to 70, a table row 17 plus 55 for title and header, a row of 2 worked examples 100, checklist 25 per item, practice bar 45. Aim for 85 to 98% fill.
- **Move whole sections between pages**, do not trim type. Cut words before anything else.
- Use `\frac` (not `\dfrac`) in cards that stack several fraction lines; `F()` adds a gap automatically only when the card uses `\dfrac`.
- Never put `$..$` inside SVG `<text>` (it renders as HTML and breaks the figure). Keep SVG labels inside the viewBox.
- Card titles and table headers are uppercased by CSS; math inside them keeps its case (`.ft .katex` rule), plain-text variable names would be uppercased, so write `$n$` or avoid them.
- Long chapter titles: the cover picks a smaller size by the longest word (`titleSize` in `covers.mjs`).
- Chemistry: `\ce{...}` (mhchem) works inside `$..$`; use `T()` tables for trends and reaction summaries.
- The cover's contents table, page numbers and page count are computed from the pages (`data-sec` on each `h3`), never typed.

## Code map
| Path | Role |
|---|---|
| `tools/notes/sheets/*.mjs` | one file per chapter: `meta` (`lede`, `refs`, `scope`) and `content` (page HTML with `{{HEADER}}` and `{{CTA}}`) |
| `tools/notes/base.mjs` | KaTeX + mhchem, blocks `F T C box grid h3`, page frame, print CSS, `assemble()` |
| `tools/notes/covers.mjs`, `themes.mjs` | cover B, 8 colour themes, `themeFor(subject, no)` (Physics ocean/teal/indigo, Chemistry emerald/saffron/teal, Maths plum/rose/indigo) |
| `tools/notes/sheetlib.mjs`, `render.mjs` | load a sheet, fill names/number/theme, HTML to PDF with headless Chrome |
| `tools/notes/build_sheet.mjs` | build + check one sheet (the command above) |
| `tools/notes/publish_web.mjs` | export to `web/public/learn/` (PDF, `-pages.zip`, `<name>/p-N.jpg`, `thumb.jpg`) and write `index.json` |
| `tools/notes/outline.py` | the syllabus (sections, chapters, subtopic slugs) from `content/taxonomy.json` |
| `tools/notes/preview/` | `learn.html` (design artifact), `cdp*.mjs` (screenshots and behaviour checks), `shot*.sh` |
| `web/src/lib/learn.ts` (+ test) | manifest types and loader, `learnSections`, `chapterMatch`, `neighbours`, file names |
| `web/src/pages/Learn.tsx` | `LearnHub` (`/learn`, `/learn/:exam`) and `LearnView` (`/learn/:exam/:subject/:chapter?p=N`) |
| `web/src/App.tsx`, `styles.css`, `public/_headers` | routes, header link, 6th phone tab, `.learn-*` styles (site tokens only, so every theme works), cache headers |
| `content/learn/research/` | research briefs, `BRIEF_SPEC.md`, `_data-issues.md` |
| `.claude/skills/notes-*` | skills: research, write-sheet, pdf-design |

How the tab decides what to show: the manifest `web/public/learn/index.json` lists sheets per exam id. The hub joins it with the exam's syllabus sections from `taxonomy.exam_syllabus` (via `examSections`), so a chapter without a sheet appears as "Coming soon". Exam tabs are the user's own focus exams plus any exam that has sheets.

## Known gaps and ideas (none are started)
- **Subject books** (one PDF per subject, cover + all chapters, with real page numbers) are designed (`coverB` with `kind: 'subject'`, see `build_sample.mjs`) but there is no builder and the UI has no book button. Build them once a subject is complete.
- **Other exams.** Sheets are branded "JEE Main" (`sheetlib.mjs` hard-codes the exam and uses `outline.py jee_main`). A chapter id is shared by JEE Main, JEE Advanced, NEET, KCET, WBJEE, so the same writing can serve them, but covers, the manifest key and `publish_web.mjs` need an exam parameter first.
- **Repo size.** Each chapter adds about 1.5 MB (PDF 0.4 MB, page JPEGs 0.7 MB, a zip of the same JPEGs 0.6 MB): about 85 MB at 55 chapters. If that matters: drop the zip and zip in the browser, or move the files to S3/CloudFront the way question images are (`tools/publish_supabase.py --images`). `publish_web.mjs` skips unchanged sheets so history only grows when a sheet changes.
- Home page does not mention Learn yet; `scripts/prerender.mjs` does not prerender `/learn` for search engines.
- Research caveats: NTA's site blocks fetching, so syllabus wording is from mirrors and marked `verify`; non-NCERT book titles in briefs are from memory (the sheet cover chips use NCERT titles only); some stored PYQ keys are wrong (`_data-issues.md`).

## Rules from the project (see CLAUDE.md)
Never hand-edit generated content JSON. Do not publish content to Supabase yourself. New sheets do not touch the paywall. Verify accuracy: a missing item is better than a wrong one.
