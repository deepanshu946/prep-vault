# Repairing figures of transcribed JEE questions

These transcribed questions failed the automatic checks. Each comes with its `problems` (figures: a `{figN}` reference without a box, a missing box, a drawing imitated with LaTeX; or LaTeX errors, wrong option count, unknown chapter/subtopic ids, reader notes), the scan image path and size, the question type and option count, and the current entry. Fix every listed problem; chapter/subtopic ids must come from the syllabus list in your task.

1. Read the scan image.
2. Decide which parts must be figures: circuits, graphs, diagrams, apparatus, and every drawn chemical structure (rings, skeletal formulae, wedge/dash drawings). If an option is a drawing, the option string is just `"{figN}"`.
3. Rewrite the entry's `stem`/`options` so that every drawing appears exactly once as `{fig1}`, `{fig2}` ... in order of appearance. Keep all other text exactly as printed; fix it only if it is clearly wrong against the image.
4. For each figure, give the box `[x0, y0, x1, y1]` in image pixels in `figs`, in the same order. Verify every box with `python3 /home/user/prep-vault/tools/jee_text.py peek <scan> x0 y0 x1 y1 /tmp/claude-0/fr_<key>_<n>.png` and Read the crop. It must contain the whole drawing, with all labels, charges, arrows and captions (check every edge), and nothing else: no question text lines and no option labels "(1)"/"(A)".
5. Keep `subject`, `chapter`, `subtopic` unless they are clearly wrong.

Write `{"<key>": {full corrected entry}}` for every listed key to the output path given in your task, and validate it with `python3 -m json.tool`. Do not modify the repository. Reply with one line.
