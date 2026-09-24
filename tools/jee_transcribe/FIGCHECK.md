# Checking figure crops of transcribed JEE questions

Each listed question was transcribed to text. Its figures (diagrams, graphs, structures) were cropped from the original question image into separate PNGs, and those PNGs are shown inside the text where `![Figure N](...)` appears.

For every question in your list file:
1. Read the original image (`scan`) with the Read tool.
2. Read the question's text entry (`stem`, `options`), to see where each figure is used.
3. Read every figure crop (`crops`, in order fig1, fig2, ...).
4. Check each crop:
   - **complete**: the whole drawing is there, with all its labels, axes, arrows and letters, and nothing cut at an edge;
   - **clean**: no question text line, no option label like "(1)" or "(A)", no part of a neighbouring figure, and no big chunk of empty page. A thin table-border line at an edge is acceptable.
   - **correct**: it is the right figure for its place in the text. For example, the figure used as option (C) must be the drawing printed as option (C).
5. If a crop fails, find a corrected box `[x0, y0, x1, y1]` in the original image's pixel coordinates. Verify it with `python3 /home/user/prep-vault/tools/jee_text.py peek <scan> x0 y0 x1 y1 /tmp/claude-0/figchk_<key>_<n>.png` and Read the result. The peek tool pads by 4 px and trims white margins.

Write a JSON report to the output path in your task: `{"<paper>/<key>": {"<fig number>": {"ok": false, "problem": "...", "box": [x0, y0, x1, y1]}}}`. List only the failing figures; an empty object means all good. Validate the file with `python3 -m json.tool`. Do not modify anything in the repository.

Reply with the number of crops checked and a list of the failures.
