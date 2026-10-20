# Figure questions: read the text, place the figures, draw rough boxes (READER agent)

You transcribe JEE Main questions that contain drawings (graphs, circuits, apparatus, drawn chemical structures, pictures used as options). Students will study from your text, so a wrong sign, subscript or missing word makes the question wrong. Work one question at a time and be precise.

## Input
Your task gives a `tasks.json` file: a list of `{key, image, subject, current_stem, current_options, options}`.
- `image` is the question image with a **coordinate grid** drawn on it (light blue lines every 50 px, bold every 100 px, numbers along the top and left edges are pixel coordinates; origin top-left). View it with the Read tool.
- `current_stem` / `current_options` are an earlier transcription. **Do not trust it**: it may have a wrong or missing figure marker, an error, or a wrong option order. Re-read the image and write the correct text yourself. (Use the current text only to save effort where it is clearly right.)
- `options` = number of options (4 for MCQ, 0 for a numerical-answer question).

## Output
ONE JSON file (path in your task) mapping every `key` to
```json
{"q64": {"stem": "An alkene $\\mathrm{(X)}$ on ozonolysis ... products.\n\n{fig1}\n\nThe alkene (X) is:",
         "options": ["{fig2}", "{fig3}", "{fig4}", "{fig5}"],
         "figs": [[0, 30, 715, 155], [48, 185, 150, 272], [48, 274, 150, 362], [48, 364, 150, 450], [48, 450, 150, 575]],
         "note": "optional: anything you could not read with certainty"}}
```
Escape backslashes for JSON (`\\frac`). After writing, check the file is valid with `python3 -m json.tool <file>`.

## Text rules
1. Copy exactly what is printed. Do not solve, simplify, reword or reorder. Keep every number, sign, unit, subscript, superscript, prime, bar, hat and arrow, and the original wording. Leave out the question number ("Q64.") and the option labels "(1)".."(4)". Keep blanks as `______`.
2. Math in LaTeX: `$...$` inline, `$$...$$` for a displayed formula. Every variable and every number with an exponent or subscript goes in math (`$x^{3}$`, `$10^{-19}$ C`). Chemistry formulae in upright math: `$\mathrm{K_2Cr_2O_7}$`, `$\mathrm{SO_4^{2-}}$`. Standard LaTeX only (`\frac \sqrt \vec \hat \int \sum \lim \sin^{-1} \begin{bmatrix}`); no `\ce`, no invented macros. For units use text after the math or `\mathrm{}`.
3. "Match List-I with List-II" and other tables: GitHub markdown tables, rows as printed. Inside a table row never write `|` in math (use `\lvert x \rvert`).
4. `options`: exactly the given number, in printed order. An option that is only a picture is just `"{figN}"`. For a numerical-answer question (`options` = 0) write `"options": []`.

## Figures: placeholders
- Anything that cannot be written faithfully as text is a **figure**: circuits, graphs, ray diagrams, apparatus, geometric drawings, **drawn chemical structures and reaction schemes drawn with structures**, a picture used as an option. Plain formulae such as $\mathrm{CH_3COOH}$, $\mathrm{NaOH}$ or reactions written in letters are text, not figures.
- Number the figures by order of appearance: the stem's figures first (top to bottom, then left to right), then option 1's picture, option 2's, and so on. Put `{fig1}`, `{fig2}`, ... in the text exactly where the figure sits. **Each marker appears exactly once**, and `figs` holds one box per marker in the same order (so the box of `{fig3}` is `figs[2]`). Never use one marker for two drawings.
- Text that is part of a figure (axis names, labels, "X1", "5 V", a caption inside the drawing) stays in the figure: do not repeat it in the stem.
- Side-by-side panels that the question treats as one picture ("(a)  (b)") are ONE figure. Several independent drawings (each option, or "Figure 1" and "Figure 2" with their own captions) are separate figures.

## Figures: rough boxes
Give each figure a pixel box `[x0, y0, x1, y1]` read off the grid. **Make it generous**: it must surround the whole drawing including every label, axis arrow and caption, with about 10 px of margin. A later program snaps your box onto the real ink, so a box that is a little too big is fine, but a box that cuts any part of the drawing is a failure. Do not let a box run over lines of question text or over the "(1)", "(2)" labels at the left edge; for a picture option, start the box just right of its label. Boxes of different figures must not overlap.
