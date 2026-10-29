# Rules for figure agents (Learn-tab cheat sheets)

You draw diagrams for a JEE Main Chemistry cheat sheet (printed A4). Write ONE module `tools/notes/sheets/figs/chem-<id>.mjs` exporting ready-to-embed figures: `export const <name> = fig(svg(W, H, ...), caption)`.

Read first: `tools/notes/figlib.mjs` (helpers: arrow, dim, line, path, pts, fx, circle, dot, rect, text, ground, svg, fig); `tools/notes/sheets/figs/chem-chemical-thermodynamics.mjs` and `chem-solutions.mjs` (house style); `tools/notes/sheets/figs/chem-bonding-extra.mjs` (atom circles, wedge and dashed bonds, lone pairs; copy helpers, they are not exported); the CSS classes at the end of `tools/notes/blocks.mjs` (stroke classes ln, ln2, fline, thin, dash, wall, arr (red), arr2, fl, pt, pt2, ahd, ahd2; text classes lb, lbb, lbr, lbs, tx).

Rules
- viewBox width 250 for names without a suffix (drawn 90 mm), 120 for names ending `_s` (drawn 58 mm), 520 for names ending `_w` (drawn the full 180 mm page width). Height 80 to 170 (up to 150 for `_w`). Everything inside the viewBox.
- Labels are plain SVG `<text>` (no `$` maths). Unicode is fine: subscripts ₂ ₃ ₄, superscripts ⁺ ⁻ ²⁺, arrows → ⇌ ↑ ↓, Δ δ λ ‡ °. In SVG text write `&gt;` for `>` and `&lt;` for `<`.
- No text over lines, atoms or other text; leave space; check each label.
- Captions: one short line, `String.raw` template literal, KaTeX allowed (`$...$`). EVERY string with a backslash is a `String.raw` template literal (never `r'...'`, never a plain quoted string).
- Only the listed classes for colour. Curves from real functions; chemistry and numbers exactly as specified.

Check
- `node tools/notes/preview/fig_preview.mjs chem-<id>` (needs Chrome: run it with the sandbox disabled, `dangerouslyDisableSandbox: true`). It writes PNGs `tools/notes/out/figs-chem-<id>-N.png` (names ending `_w` are drawn at 180 mm, `_s` at 58 mm, others at 90 mm). READ the PNGs and fix overlaps, clipping and wrong shapes.

Do NOT write sheet text, edit other files, run git or publish scripts, or launch subagents. Reply `done` with the exported names and anything doubtful (briefly).
