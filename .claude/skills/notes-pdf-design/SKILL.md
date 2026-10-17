---
name: notes-pdf-design
description: Design system and build pipeline for the downloadable notes PDFs (A4, themes, front-page variants, formula cards) plus how to render, preview and check them. Use when changing how the sheets look, adding a theme or cover, or building and verifying PDFs and PNG previews.
---

# Notes PDF design system

Same layout and fonts in every PDF; only the **theme colour** and the **front page** change per PDF. Files in `tools/notes/`:

| File | Role |
|---|---|
| `themes.mjs` | 8 themes (ocean, teal, indigo, emerald, saffron, plum, rose, slate: `acc, dark, soft, tint`). `themeFor(subject, chapterNo)` picks one: a subject keeps to its family (phy: ocean/teal/indigo, chem: emerald/saffron/teal, math: plum/rose/indigo, bio: rose/emerald/saffron), chapter n cycles through it, the subject book uses the first. `themeVars(id)` -> CSS variables set on each section. |
| `base.mjs` | KaTeX (`math`), blocks (`F, box, grid, h3`), `page(theme, html, foot)`, `doc(title, body)`, print CSS. |
| `covers.mjs` | **Cover B (index) is the final front page** for every chapter sheet and subject book (decided with the owner). `coverA` poster and `coverC` card remain in the file but are unused. B shows: spine, edition and date, chapter number, exam/paper/subject, title, lede, stats (pages, formulas, tagged PYQs), contents table with page numbers, "read alongside" book chips, "how to use" strip (chapter sheets), legend, practice line. Data: `{exam, paper, subject, title, kind:'chapter'|'subject', num, lede, sections:[[title,page]], stats:[[value,label]], refs:[]}`. |
| `sheets/*.mjs` | One chapter's content (see `notes-write-sheet`). |
| `build_sample.mjs` | Renders `out/covers.html` (3 variants x 4 themes), `out/subjects.html` (subject-book covers from the real outline), `out/kin-<theme>.html`. |
| `build_pdf.sh` | `DPI=110 sh tools/notes/build_pdf.sh <html>` -> PDF via headless Chrome + `pdftoppm` PNG pages. |
| `outline.py` | Exam syllabus from the taxonomy. |
| `build_sheet.mjs`, `render.mjs`, `sheetlib.mjs` | `node tools/notes/build_sheet.mjs <subject>/<chapter>`: build one real sheet and run the page checks (see `notes-write-sheet`). |
| `publish_web.mjs` | Export finished sheets to `web/public/learn/` + `index.json` for the Learn tab (skips unchanged sheets). |
| `preview/cdp*.mjs` | Headless-Chrome DevTools helpers: `cdp_shot.mjs` (full-page screenshot, phone or desktop, dark or light), `cdp_check.mjs` (Learn tab behaviour checks), `cdp_themes.mjs` (named site themes). |
| `preview/learn.html` | The Learn-tab design mock (published as an artifact); `preview/shot.sh` screenshots it. |

## Design rules
- A4, 13 mm side margins, 3 mm theme bar on top, footer "Prep Vault · Exam Subject" left and "Chapter · page n of N" right. Body 9.4 pt Helvetica Neue stack; headings Georgia. Palette = the site's warm paper (`#FFFEFB`) and ink (`#1D1C1A`).
- Semantic colours do **not** follow the theme: Trap red, "How it is asked" amber. Key idea and formula accent use the theme.
- Chapter number ghost/outline on covers; chapter sheets carry a cover (page 1) with contents-at-a-glance, so the page count in the footer includes it.
- Everything is vector: the PDF text must stay selectable. No raster images for formulas.
- Adding a theme: add it to `THEMES`, keep contrast of `acc` on white >= 4.5:1 and `dark` readable as cover ground, then check the cover in all three variants.
- Adding a cover variant: new function in `covers.mjs`, CSS under `COVER_CSS`, register in `COVERS`; it must work for both `kind`s and 5 to 21 section rows.

## Build and check (always do all four)
1. `node tools/notes/build_sample.mjs` then `DPI=110 sh tools/notes/build_pdf.sh tools/notes/out/<name>.html`. Chrome is at `/Applications/Google Chrome.app`; KaTeX comes from `web/node_modules` (falls back to the main checkout's).
2. Page count equals the footer's "of N" (`pdfinfo` or count the PNGs).
3. Read every PNG: no clipped text, nothing under the footer, formula glyphs rendered (no raw `$`), figures labelled, cover rows not wrapped awkwardly, blank bottom third means the page is under-filled.
4. `pdftotext out/<name>.pdf -` contains the formulas as text (proves vector output).
`out/` is git-ignored: it is regenerable.

## Known limits
Printing relies on Chrome's headless `--print-to-pdf`; page numbers are written by the builder, not CSS counters. Subject books will need a table of contents with true page numbers once chapters are concatenated (compute from rendered page counts, then re-render).
