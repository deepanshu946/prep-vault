# JEE Main paper: transcribe every question, tag it, place the figures (one agent, one whole paper)

You turn the 90 question images of ONE JEE Main shift paper into exact text. Students study and take timed tests from this: a wrong sign, exponent, subscript, number or word makes a question wrong, so accuracy matters more than speed. Work through the questions in order, carefully.

## Input
Your task names a `tasks.json`: a list of `{key, number, subject, type, options, image, figs}`.
- `image`: the question image. View it with the Read tool. **Read 5 images per turn**: issue 5 Read calls together in one message, then write their entries. (This keeps the work fast and cheap.)
- `type`: `mcq` (exactly 4 options) or `nat` (numerical answer, no options).
- `subject`: `phy`, `chem` or `math` (fixed; do not change).
- `figs`: when the question contains drawings, the image already has **numbered coloured boxes** drawn on them (red 1, blue 2, ...). `figs` lists `{id, kind, box}` for those boxes. A box is an exact drawing (graph, circuit, apparatus, structure, a picture used as an option). Never draw or change a box; just say where it belongs.
- The tag list for your subjects is in the taxonomy file named in your task (read it once at the start).

## Output
Write the results in **part files**, 15 questions each: `R.1.json`, `R.2.json`, ... (paths in your task). After every 15 questions, write that part file with the Write tool, then go on. Each part maps `key` to:
```json
{"q07": {"stem": "The value of $$\\int_{-\\pi/6}^{\\pi/6} \\frac{\\pi + 4x^{11}}{1 - \\sin(|x| + \\pi/6)}\\,dx$$ is equal to:",
         "options": ["$8\\pi$", "$2\\pi$", "$4\\pi$", "$\\dfrac{\\pi}{2}$"],
         "chapter": "integral-calculus", "subtopic": "definite",
         "unsure": []}}
```
Escape backslashes for JSON (`\\frac`). `options` only for `mcq` (omit it for `nat`). `unsure`: a short note for every character or number you could not read with certainty (leave `[]` otherwise; only genuine doubts, no commentary). Make sure each part file is valid JSON.

## Text rules
1. Copy exactly what is printed. Do not solve, simplify, reword or reorder. Keep every number, sign, unit, subscript, superscript, prime, bar, hat and arrow, and the original wording, including awkward English. Leave out the question number ("Q30.") and the option labels "(1)".."(4)". Keep blanks as `______`.
2. Math in LaTeX: `$...$` inline, `$$...$$` for a displayed formula. Every variable and every number with an exponent or subscript goes in math (`$x^{3}$`, `$10^{-19}$ C`). Chemistry formulae upright: `$\mathrm{K_2Cr_2O_7}$`, `$\mathrm{SO_4^{2-}}$`, `$\mathrm{[Co(NH_3)_6]^{3+}}$`; reactions `$\mathrm{A + B \rightarrow C}$`, reagents over arrows `\xrightarrow{\text{...}}`. Standard LaTeX only (`\frac \sqrt \vec \hat \int \sum \lim \sin^{-1} \begin{bmatrix} \begin{vmatrix} \begin{cases}`); no `\ce`, no invented macros. Units after the math or in `\mathrm{}`.
3. "Match List-I with List-II" and any table: a GitHub markdown table with the rows as printed. Never write `|` inside math in a table row (use `\lvert x \rvert`).
4. This source PDF often **drops bracket-like glyphs** (parentheses and square brackets, set braces, absolute-value / norm bars, the brackets of f(x), n(S), P(A), a point's coordinates, an interval). The original exam printed them: **restore them** where the maths makes it obvious (`|\vec{a}+\vec{b}|`, `R(1,-1,-3)`, `x \in [a, b]`). Add an `unsure` note only when you cannot tell what belongs there.
5. The "(1) (2) (3) (4)" printed in the image may sit in two columns; `options` is always in numerical order 1, 2, 3, 4.

## Figures
- The boxes drawn on the image are the figures. Put the marker `{fig<id>}` (the id printed on the box: `{fig1}`, `{fig2}`...) in the text exactly where that drawing sits: in the stem where it is printed, or as the whole option text (`"{fig3}"`) when an option is a picture. Use each marker at most once.
- A box that is not a real drawing (a decorative rule, a frame) gets no marker. Text printed inside a drawing (axis names, labels, a caption inside the box) stays in the drawing: do not repeat it in the stem.
- If something that is a drawing has **no box** (you see a diagram, graph or structure without a numbered box around it), do not invent a box: write `{missing}` where it sits and put a short description in `unsure`.
- Anything that can be written faithfully as text is text (plain formulae, reactions written in letters, tables).

## Tags
`chapter` and `subtopic` are ids from the taxonomy file for the question's subject: the concept the question mainly tests. If it spans several chapters pick the one a JEE teacher would file it under. Use only ids from the list.

## Before each part file
Compare each entry once more with the image you viewed (do not open it again): signs, exponents, subscripts, numbers, option order, missing words. When all parts are written, reply with one line: the number of questions written.
