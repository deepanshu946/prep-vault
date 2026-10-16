---
name: notes-write-sheet
description: Turn a chapter research brief into a finished formula and concept sheet module (tools/notes/sheets/*.mjs) that renders to a 2 to 4 page A4 PDF. Use when writing or revising the actual content of a cheat sheet for the Learn tab.
---

# Writing a chapter sheet

Input: `content/learn/research/<exam>/<subject>/<chapter>.md` (see `notes-research`). Output: `tools/notes/sheets/<subject>-<chapter>.mjs`. The finished reference is **`tools/notes/sheets/phy-kinematics.mjs`**: match its depth, density and tone. Layout, colours and covers belong to `notes-pdf-design`; this skill is about content.

## Module contract
```js
export const meta = { exam, paper, subject, subjectId, chapterNo, num: '02', title, lede, refs: [...], tagged, papers, updated: 'Oct 2026' }
export const content = [ `<header class="ch">..</header> ${h3(1,'..')} ..`, `page 3 html`, ... ]   // inner HTML of each CONTENT page, theme-free
```
`base.assemble(meta, content, theme)` wraps and numbers the pages ("page n of N"), and returns `{pages, total, sections, formulas}` for the cover. The cover (style B, final) is built from that: page count, formula-card count and the contents table with page numbers are **computed**, never typed. Contents come from the `data-sec` that `h3()` writes, so give every section an `h3`.

**Size (decided):** cover + **3 to 4 content pages** (4 to 5 pages in the PDF), not 2. Every sheet must have a **Worked examples** section (3 to 4 compact `.ex` cards with checked answers) and a **Last-minute checklist**, because the cover's "How to use" strip promises both. The PDF page count must equal the number of content pages + 1 (`pdfinfo`); pages clip overflow silently, so read every PNG for text cut off above the footer.
Blocks come from `tools/notes/base.mjs`: `h3(n, title, sub)`, `grid(2|3, F(...), ...)`, `F(title, eq, note)` formula card, `box('key'|'trap'|'pyq', label, '<p>..</p>')`, `.two` figure + callouts, `.check` list, `.cta`. Maths is `$..$` (KaTeX). Take the PYQ numbers from the PYQ data like `phy-kinematics.mjs` does, never type them.

## Content rules
- **Length**: 3 to 4 content pages; every page full but not crammed. Page 1 starts with the `.ch` header (number, name, chips for PYQ count and book titles, scope line).
- **Shape per section**: formula cards first, then at most one figure, then Key idea / Trap / How it is asked callouts. End the chapter with a "Last-minute checklist" of 4 to 6 lines and the `.cta` practice bar.
- **Formula cards**: one idea each, conditions in the note line, symbols defined once. Memorise-level only, no derivations. 12 to 30 cards per chapter. Chemistry: use cards for numerical relations and compact tables/lists for trends and reactions; reactions must balance.
- **Traps** are specific ("equal distances -> harmonic mean"), never generic advice. **Key ideas** explain why, in two lines.
- **Honesty**: anything in the brief under "Needs verification" does not go into the sheet until resolved. PYQ strip says "tagged PYQs in N papers (2019, 2024-25)", never "weightage". Cite NCERT/books by title.
- **Accuracy check before finishing**: re-derive or numerically test every formula once more from the sheet itself (not the brief), and check units and conditions. Then build and read the rendered pages.

## Figures
Inline SVG in a `.fig`. Labels are plain text (never `$..$` inside `<text>`, it renders as HTML and breaks the figure). Use the theme classes `ax`, `area`, `ln`, `dash`, `arrow`, `dim`, `tx`, `big`. One figure per section at most; draw only what a formula cannot say (graphs, trajectories, ray diagrams, structures).

## Gotchas
- Card titles are uppercased by CSS: no variable names or Greek letters in titles ("height h" would print "HEIGHT H", "constant α" would print "CONSTANT Α", which looks like a Latin A).
- Brief hand-off: some briefs name vectors, units or other topics NTA lists under a chapter that the sheet does not yet cover (Kinematics needs a short vectors card). Check the brief's "Needs verification" and scope notes before calling a sheet complete.
- If a page overflows, cut words before shrinking type; the footer must stay clear.
- Register the sheet in the builder (`tools/notes/build_sample.mjs` today; a `build.mjs` will take a sheet list) and rebuild with `notes-pdf-design`'s commands.
