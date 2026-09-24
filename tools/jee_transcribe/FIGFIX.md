# Fixing figure boxes of transcribed JEE questions

A reader transcribed these questions and gave each figure (diagram, graph, circuit, drawn structure) a rough pixel box `[x0, y0, x1, y1]` in the question image (origin top-left). The boxes are often estimates. Your job is to make every box exact.

For each question in your list file (key, scan image, image size, current `figs`, and where each `{figN}` is used in the text):
1. Read the scan image once.
2. For each box, crop it: `python3 /home/user/prep-vault/tools/jee_text.py peek <scan> x0 y0 x1 y1 /tmp/claude-0/ff_<paper>_<key>_<n>.png`, then Read the crop. (peek pads by 4 px and trims white margins.)
3. Look at every edge of the crop: is anything that belongs to the figure (a label, caption like "(sulphur containing compound)", arrowhead, axis name) cut or sitting just outside? Extend the box to include it. Then adjust the box until the crop contains the whole figure N, with all its labels, axes and arrows, and nothing else: no question text lines, no option labels like "(1)" or "(A)", and no part of a neighbouring figure. Re-crop to confirm. At most 3 attempts per box.
4. Check that figure N is the right drawing for where `{figN}` is used. For example, an option's figure must be the drawing printed as that option.
5. If the scan contains a drawing that has no box at all, list it under `missing`, with its box and where it belongs in the text.

Write a JSON file to the output path given in your task: `{"<key>": {"figs": [[x0,y0,x1,y1], ...], "missing": [{"box": [...], "where": "..."}]}}`. Include every listed key, with `figs` in the same order and count as given (only the coordinates change). Validate the file with `python3 -m json.tool`. Do not modify the repository. Reply with one line: the output path and the number of boxes changed.
