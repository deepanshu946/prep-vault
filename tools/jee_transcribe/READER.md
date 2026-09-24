# Transcribing JEE question images: instructions for a reader

You turn images of JEE exam questions into exact text. Accuracy is everything. These go into timed mock tests and practice for students, and one wrong sign, exponent or subscript makes a question wrong. Work slowly and carefully, one question at a time.

## Input
You get a list of questions: `key` (the output key, e.g. "q17"; JEE Advanced prints numbers that restart per subject, so always use `key`), the `printed_number`, `type` (mcq = one correct option, msq = one or more correct options, nat = numerical answer, no options), the number of `options`, the image path and its pixel size `[width, height]`. View every image with the Read tool. The image shows the question and, for mcq/msq, its options. JEE Main images label the options (1)–(4); JEE Advanced labels them (A)–(D).

## Output
Write ONE JSON file (path given in your task) with the Write tool. It maps each question's `key` (e.g. `"q07"`) to an entry:

```json
{
  "q07": {
    "subject": "math",
    "chapter": "integral-calculus",
    "subtopic": "definite",
    "stem": "The value of $$\\int_{-\\pi/6}^{\\pi/6} \\frac{\\pi + 4x^{11}}{1 - \\sin(|x| + \\pi/6)}\\,dx$$ is equal to:",
    "options": ["$8\\pi$", "$2\\pi$", "$4\\pi$", "$\\dfrac{\\pi}{2}$"],
    "figs": []
  }
}
```
- `options`: only for mcq/msq. It must have exactly the given number of options, in printed order. Leave out the labels "(1)" / "(A)".
- For nat questions, leave out `options`.
- Remember that JSON strings need escaped backslashes (`\\frac`). After writing the file, read it back and check it is valid JSON, e.g. with `python3 -m json.tool <file>`.

## Transcription rules
1. **Copy exactly what is printed.** Do not solve, simplify, reword, reorder or "fix" anything. Keep every number, sign, unit, subscript, superscript, prime, bar, arrow and hat. Keep the wording, including awkward English.
   - Leave out the question number ("Q30.", "Question 5") and the option labels.
   - Keep blanks as `______`.
   - Keep instructions printed with the question (e.g. "Choose the correct answer from the options given below:").
2. **Math in LaTeX.**
   - Use `$...$` for inline math and `$$...$$` for displayed formulas.
   - Every variable, number-with-exponent and expression goes inside math: write `$x^{3}$`, not x3 or x³. Put plain numbers in running text (e.g. "is 56 m") inside math only when they carry math notation.
   - Standard LaTeX only: `\frac{a}{b}`, `^{...}`, `_{...}`, `\sqrt{...}`, `\sqrt[3]{...}`, `\vec{a}`, `\hat{i}`, `\overline{AB}`, `\int_{a}^{b}`, `\sum_{r=1}^{n}`, `\lim_{x \to 0}`, `\log_{e}`, `\sin^{-1}`, `\left( \right)`, `\begin{bmatrix}...\end{bmatrix}`, `\begin{vmatrix}...\end{vmatrix}`, `\begin{cases}...\end{cases}`, and `\begin{aligned}` inside `$$`.
   - Do not use `\ce`, `\text` with math inside, `align` environments, or macros you invented.
   - Greek letters: `\alpha`, `\mu` and so on.
   - Units: put them in text after the math (`$10^{-4}$ kg/m`), or use `\mathrm{kg\,m^{-1}}` inside math.
3. **Chemistry.**
   - Formulae go in math with upright letters: `$\mathrm{K_2Cr_2O_7}$`, `$\mathrm{SO_4^{2-}}$`, `$\mathrm{[Co(NH_3)_6]^{3+}}$`.
   - Reactions: `$\mathrm{A + B \rightarrow C}$`. Use `\rightleftharpoons` for equilibrium, and put reagents over arrows with `\xrightarrow{\text{...}}`.
   - Condensed formulae can be text, e.g. `$\mathrm{CH_3CH_2OH}$`.
   - Any drawn structure (rings, skeletal formulae, wedge/dash drawings, reaction schemes drawn with structures) is a **figure**.
4. **Tables and matching lists.** Use GitHub markdown tables. For "Match List-I with List-II", make a table with columns List-I | List-II and rows like `(A) ... | (I) ...`, as printed.
5. **Figures.**
   - Anything that cannot be written faithfully as text is a figure: circuits, graphs, diagrams, apparatus, geometric drawings, drawn chemical structures.
   - Give each figure a pixel box `[x0, y0, x1, y1]` in the image's own coordinates (origin top-left, x to the right, y down), in `figs`, in order of appearance.
   - Put `{fig1}`, `{fig2}` ... in the stem where the figure appears. If a whole option is a picture, the option string is just `"{fig2}"`.
   - The box must contain the whole figure with its labels, and **no** question text lines, no option labels like "(1)" or "(A)", and no other option's figure.
   - Measure the box from the image carefully. Leave a margin of about 6 px on every side, but do not reach into neighbouring text. Do **not** crop or re-view figures to check them; a separate pass checks every figure box.
   - Text inside a figure stays in the figure. Don't duplicate it in the stem.
6. **Tag the question.** `subject` is fixed (given in your task). Pick the `chapter` and `subtopic` ids from the list for that subject in your task: the concept the question mainly tests. If it spans several chapters, pick the one a JEE teacher would file it under. Use only ids from the list.
7. **Don't guess.** If a character is genuinely unreadable, write your best reading and add `"note": "q07: unsure whether ... or ..."` to that entry. Never leave something out silently.

Before writing the file, compare each entry with the image you already viewed (do not open it again) and fix any difference in signs, exponents, subscripts, option order or missing words.

## Extra rule (tables)
Inside a markdown table row, never write `|` in math, because it breaks the table. For an absolute value or determinant bars use `\lvert ... \rvert`; for a norm use `\lVert ... \rVert`. Outside tables, `|x|` is fine.
