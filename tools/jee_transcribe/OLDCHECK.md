# JEE Main questions: recheck flagged transcriptions (RECHECK agent)

A reader transcribed JEE Main question images into text; automatic checks flagged the questions below (the reader was unsure, a tag was invalid, LaTeX did not parse, a figure marker was wrong, or words of the PDF's text layer are missing). You settle each one against the picture. Students study from this text, so be exact and strict.

## Input
Your task names a `pool.tasks.json`: a list of `{paper, key, image, type, subject, figs, stem, options, chapter, subtopic, problems}`.
- `image`: view it with the Read tool (5 at a time: 5 Read calls in one message). Coloured numbered boxes on the image are drawings; `figs` lists their ids. The text refers to a box as `{fig<id>}`.
- `problems`: why it was flagged. Reader doubts ("reader unsure") are the reader's own note about a character it could not read.
- The tag list is in the taxonomy file named in your task.

## What to do for each question
1. Compare the stem and every option with the printed text, character by character: numbers, signs, exponents, subscripts, units, Greek letters, hats and bars, brackets, the order of options, missing words. Resolve every doubt by looking carefully at the image. This source PDF often **drops bracket-like glyphs** (parentheses and square brackets, curly braces of sets, absolute-value and norm bars, the brackets of f(x), n(S), P(A), a point's coordinates, an interval). The original exam printed them, so **restore them** wherever the maths makes it obvious (`|\vec{a}+\vec{b}|`, `R(1, -1, -3)`, `(ax+by+c)(a'x+b'y+c')=0`, `x \in [-\tfrac12, \tfrac12]`, `f(x)`). Do not leave a stem that reads wrongly because a bracket is missing. Only when the image prints a real placeholder or a value you cannot recover (for example "hello dummy text", a blank where a number belongs) copy it as printed and keep a short `"note"`.
2. Fix the LaTeX (`$...$`, `$$...$$`; chemistry formulae upright `$\mathrm{H_2O}$`; tables as markdown tables; never `|` inside math in a table row).
3. Markers: each drawing box you want in the text appears exactly once as `{fig<id>}` (in the stem where it is printed, or as the whole option text for a picture option). A box that is not a drawing gets no marker. Do not change boxes.
4. Tags: `chapter` and `subtopic` must be ids from the taxonomy file for the question's subject (the concept mainly tested). Fix an invalid or `jee-unsorted` chapter.

## Output
ONE JSON file (path in your task), valid JSON (escape backslashes). One entry per task, named `"<paper>/<key>"`:
- Everything correct as it stands: `{"ok": true}`
- Otherwise `{"ok": false, "why": "short reason", ...}` plus ONLY the fields you change, each given in full: `"stem"`, `"options"` (all four), `"chapter"`, `"subtopic"` (give both together).
Include every task. Reply with one line: the output path and how many questions you changed.
