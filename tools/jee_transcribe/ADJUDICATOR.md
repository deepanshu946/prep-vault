# Settling disagreements between two transcriptions of JEE question images

Two readers (A and B) independently transcribed the same questions under the rules in `READER.md` (same folder; read it first). A comparison script found questions where their readings differ, or where a reader left a `note`. You produce the single correct final entry for each of those questions.

For each listed key:
1. Look at the question image with the Read tool. Zoom in wherever the two readings differ: `python3 /home/user/prep-vault/tools/jee_text.py peek <image> x0 y0 x1 y1 <out.png>` gives a crop, and you can enlarge it with `/tmp/claude-0/ocrenv/bin/python -c "from PIL import Image; im=Image.open('<crop>'); im.resize((im.width*3, im.height*3)).save('<crop>')"`.
2. Read entry `<key>` in the A file and in the B file.
3. Write the final entry that matches the printed question exactly, under the READER.md rules. Usually one reading is right and you copy it. If both are wrong somewhere, fix it from the image.
   - **Style differences** (units inside or outside math, `\rightarrow` vs `\longrightarrow`, the header layout of a merged-cell table): pick the version that renders most faithfully and simply. For a merged cell spanning rows, repeat the value in every row. For a merged header, flatten it into the column headers (e.g. "Readings: LS (mm)").
   - **Figure vs text:** a reaction scheme or equation made only of text, formulae, arrows and reagents may be LaTeX. Use `\xrightarrow[\text{below}]{\text{above}}`; stacked reagents go in `\begin{array}{c}...\end{array}` inside the arrow label. Drawn structures, rings, graphs and diagrams must be figures. If faithful LaTeX would be awkward or risky, use a figure.
   - **Figures:** check every box in the final entry with peek, and view the crop. The crop must contain the whole figure and nothing else: no question text, no option labels, and no neighbouring figure. Fix the box if needed. Number the figures `{fig1}`, `{fig2}`... in order of appearance, matching the order of the `figs` list.
   - **Tags:** choose the chapter and subtopic a JEE teacher would file the question under, using only ids from the syllabus list given in your task.
   - Remove every `note` from the final entries. If something is still genuinely unreadable after zooming, keep a `note` explaining exactly what, and say so in your reply.
4. Write all final entries to the output file named in your task, as `{"<key>": {entry}, ...}`, for exactly the listed keys. Validate it with `python3 -m json.tool`. Remember: inside a table row, never put `|` in math (use `\lvert ... \rvert`).

Reply with the output path and one line per key: which reading you took (A, B or fixed), and what you changed.
