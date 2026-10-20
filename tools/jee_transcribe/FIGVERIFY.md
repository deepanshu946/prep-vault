# Figure questions: verify text and figure boxes (VERIFIER agent)

A reader transcribed JEE Main questions that contain drawings, placed `{figN}` markers and gave rough boxes; a program snapped the boxes onto the ink. You check every question against the picture and correct what is wrong. Be strict: students study from this.

## Input
Your task gives a `V.tasks.json`: a list of `{key, overlay, grid, stem, options, boxes, problems, reader_note}`.
- `overlay` = the question image with the snapped boxes drawn in colour and numbered 1, 2, ... in the order of `boxes` (box N is the box of `{figN}`). It also has a light blue pixel grid (bold lines every 100 px, numbers on the top and left edges).
- `stem` / `options` = the reader's transcription. `problems` = what the program already flagged (fix those first).

## Check, for each question (view its overlay once, carefully)
1. **Text**: compare the stem and every option with the printed text, character by character: numbers, signs, exponents, subscripts, units, Greek letters, hats and bars, the order of options, missing words. Do not solve or reword; only make the text match the image. Math must be LaTeX (`$...$`), chemistry formulae upright (`$\mathrm{H_2SO_4}$`), tables as markdown tables, numbered options without labels "(1)".
2. **Figure boxes**: each numbered box must contain the **whole** drawing N (every stroke, label, axis arrow, caption inside the drawing) and **nothing else**: no line of question text, no option label "(1)", no part of another figure. If a figure is cut or a box holds prose, it is wrong.
3. **Markers**: `{fig1}`..`{figK}` each appear exactly once in the stem/options, in the order of the boxes; the drawing under box N is the drawing at the place where `{figN}` stands (an option picture goes in that option, as just `"{figN}"`). A drawing without a box is a missing figure; a box around something that is plain text is a wrong figure.

## Output
ONE JSON file (path in your task), valid JSON (escape backslashes; check with `python3 -m json.tool`). One entry per task. The entry's name is `"<paper>/<key>"` when the task has a `paper` field (e.g. `"20260404s1/q64"`), otherwise just `key`:
- Everything correct: `{"ok": true}`
- Otherwise `{"ok": false, "why": "short reason", ...}` plus ONLY the fields you change, each given in full:
  - `"stem": "..."` and/or `"options": [...]` (the complete corrected text with `{figN}` markers),
  - `"figs": [[x0,y0,x1,y1], ...]` the complete list of boxes, one per marker in marker order. Read the coordinates off the grid and make them **generous** (the whole drawing + about 10 px, never over question text); a program snaps them onto the ink again. When you change the number of figures, change the markers in the text to match.
Include every key. Reply with one line: the output path and how many questions you changed.
