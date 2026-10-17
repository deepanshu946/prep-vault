---
name: notes-write-sheet
description: Turn a chapter research brief into a finished formula and concept sheet module (tools/notes/sheets/*.mjs) that builds to an A4 PDF (long concept sheets from sheet 10 on, see tools/notes/HANDOFF.md), with the build and check command. Use when writing or revising the content of a cheat sheet for the Learn tab.
---

# Writing a chapter sheet

Input: the brief `content/learn/research/jee_main/<subject>/<chapter>.md` (format in `content/learn/research/BRIEF_SPEC.md`). Output: `tools/notes/sheets/<subject>-<chapter>.mjs`, e.g. `phy-laws-of-motion.mjs`, `chem-goc.mjs`, `math-integral-calculus.mjs` (subject ids `phy`, `chem`, `math`; chapter id exactly as in `python3 tools/notes/outline.py jee_main --md`). The finished reference is **`tools/notes/sheets/phy-kinematics.mjs`**: match its depth, density and tone. Colours, covers and the page frame belong to `notes-pdf-design`; this skill is about content.

## NEW FORMAT (sheet 10 onwards): read `tools/notes/HANDOFF.md` section "Long concept sheets" first. It replaces the 3-to-4-page shape below: write concept-first, as long as the chapter needs, with `blocks.mjs`/`figlib.mjs`, automatic pagination and the box budget (at most one row of two boxes per section). Everything else in this skill (contract, accuracy, KaTeX gotchas, no PYQ numbers) still applies.

## Contract
```js
import { C, F, T, box, grid, h3 } from '../base.mjs'
export const meta = {
  lede: 'Two sentences: what the chapter is and what the sheet gives. No claims about exam frequency.',
  refs: ['NCERT XI · <chapter TITLE>; <chapter TITLE>'],     // NCERT titles only (class XI/XII). No other books.
  scope: 'topic · topic · topic ...',                         // the "Covers:" line, from the syllabus
}
export const content = [ `{{HEADER}} ${h3(1,'..')} ...`, `page 3 html`, `page 4 html`, `... {{CTA}}` ]   // inner HTML, one string per CONTENT page
```
`{{HEADER}}` (page 1 only) and `{{CTA}}` (end of the last page) are filled by the builder: chapter name, number, theme colour, footer, cover and contents table all come from the shared code. Never hard-code a chapter number or title, a page number, or a PYQ count. **No PYQ numbers anywhere in the PDF** (owner's decision): no "tagged PYQs", no frequency or weightage claims. Mentioning that a pattern is "asked as a numerical" is fine.

Blocks (`tools/notes/base.mjs`): `h3(n, title, sub)` section heading (every section needs one: the cover contents are built from them), `grid(2|3, F(...), ...)` rows of formula cards, `F(title, eq, note)` one formula card, `T(title, ['Col',..], [['cell',..],..], note)` table card (trends, reaction summaries, comparisons), `box('key'|'trap'|'pyq', 'Label', '<p>..</p>')` tip box, `.two` with a `.fig` (inline SVG) beside boxes, `.ex` worked-example cards, `<ul class="check">`. Maths is `$..$` (KaTeX). **Chemistry**: write formulas and equations with mhchem, `$\ce{2H2 + O2 -> 2H2O}$`, `$\ce{Fe^{3+}}$`, `$\ce{CH3CH2OH ->[conc. H2SO4][443 K] CH2=CH2 + H2O}$`.

## Build and check (always)
`node tools/notes/build_sheet.mjs phy/laws-of-motion` -> `tools/notes/out/<subject>-<chapter>.pdf` and `-p-N.png`, plus a report. It prints WARN lines for: page count mismatch (a page overflowed), a page whose text runs below the footer, a page under 80% full, a page with no tip box, tips above 28% of a page, a missing Worked examples or Last-minute checklist section. Fix every WARN, rebuild, then **read every PNG** (Read tool): look for clipped text, awkward wraps, raw `$` or `\ce` that failed to render, figures with unreadable labels, empty gaps. A rebuilt sheet needs a fresh look at every page it touched.

## What a sheet must contain
- **Completeness first**: every formula and concept the chapter needs for JEE Main. Start from the brief's "Must-know formulas", "Facts, trends and reactions" and "Standard results", and from the NTA scope. Everything in those lists goes in unless it fails a check or the brief marked it unresolved under "Needs verification" (then it stays out; say so in your report). If the brief and the syllabus disagree, follow the brief's scope but flag it. Also add what a good teacher would add: the one-line condition for each result, units, limiting cases.
- **Shape**: 3 to 4 content pages (4 to 5 pages with the cover), each page full (80 to 100%). Section by section: (1) `C(...)`, 2 to 4 short lines in plain words that explain the concept (what it is, why it works), (2) the formula cards or tables, (3) a figure where a picture helps, (4) a short notes box, using the labelled boxes: **"How it is used"** (where and when the concept or formula applies, the standard setting, limiting conditions), **"How it is asked"** (how exam questions are framed around it: what is given, what is asked, the usual twist; qualitative, no counts), **Trap** (specific mistakes), **Key idea**. Pick one or two per section, 1 to 3 lines each. Readable beats dense: whitespace between sections, one idea per card. End with `h3` "Worked examples" (3 to 4 `.ex` cards, answers recomputed by you, never taken from the stored PYQ keys listed in `content/learn/research/jee_main/_data-issues.md`) and `h3` "Last-minute checklist" (4 to 6 lines) then `{{CTA}}`.
- **Tips in between, not instead**: formula cards, tables and concept lines dominate (about 75 to 90% of each page). Tip boxes (Key idea, Trap, shortcut, How it is asked) appear between sections, about one or two per page, short (1 to 3 lines each), specific ("equal distances give the harmonic mean"), never generic study advice. A page of mostly tips is wrong; a page with none is also wrong. The builder measures this.
- **Honesty**: only claims you have checked. Re-derive or numerically test every formula and every reaction again from the sheet text (limiting case, units, mass and charge balance) before finishing. Do not put the brief's unverified items on the sheet. Cite NCERT chapter titles only.

## Figures
Inline SVG in a `.fig` (see Kinematics). Labels are plain `<text>` (never `$..$` inside SVG). Theme classes: `ax` axes, `area` fill, `ln` main line, `dash`, `arrow`, `dim`, `tx` label, `big` bold label. One figure where a picture says what a formula cannot (graphs, trajectories, ray diagrams, circuits, energy diagrams). Chemistry: prefer condensed formulas and tables; draw a structure with simple SVG only when it carries the point (a mechanism step, a shape). Keep SVGs inside your own sheet file.

## After the sheet is clean
`node tools/notes/publish_web.mjs` exports it to `web/public/learn/` (PDF, page images, zip, manifest) for the Learn tab; commit the result. Full workflow, layout heuristics and the site checks are in `tools/notes/HANDOFF.md`. Do not launch subagents for this work without the owner's explicit permission.

## Gotchas
- Page heights: a content page holds about 1056 px (3-card row 125, 2-card row 110, `h3` 40, 2-line concept 38, tip box 55-70, table row 17). Move whole sections between pages instead of shrinking type.
- Use `\frac`, not `\dfrac`, in a card that stacks several fraction lines. Math inside card titles and table headers keeps its case.
- Card titles are uppercased by CSS: no variable names or Greek letters in titles ("height h" prints "HEIGHT H", "constant α" prints "CONSTANT Α").
- Cut words before shrinking type. If a section does not fit a page, move the whole section, not half of it.
- KaTeX is strict: escape backslashes in JS template strings (`\\dfrac`), and keep `$` out of plain text (write "Rs 5" not "$5").
- Do not edit `base.mjs`, `covers.mjs`, `themes.mjs`, `sheetlib.mjs` or `build_sheet.mjs` (shared). Report what you needed instead.
