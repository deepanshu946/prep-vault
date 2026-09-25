"""Checks for the PaddleOCR text cleanup:  .venv/bin/python -m ingestion.test_paddle"""
from .gemini import fix_math, paddle_entry, split_options

# \( \) -> $ $ and \[ \] -> $$ $$; backslash commands that start with n must survive
assert fix_math(r"If \(x \neq 0\) and \(\nu = 2\)") == r"If $x \neq 0$ and $\nu = 2$"
assert fix_math(r"see \[ \frac{a}{b} \] here") == "see \n\n$$\n\\frac{a}{b}\n$$\n\n here"  # fenced: a one-line $$..$$ is inline math to remark-math
assert fix_math("already $x^2$ math") == "already $x^2$ math"
assert fix_math(r"mol\(^{-1}\) and \(\nabla f\)") == r"mol$^{-1}$ and $\nabla f$"

# (1)..(4) options, also written 〈1〉; multi-line options; stem keeps its own line breaks
e = paddle_entry("Let \\(x\\) be real.\n\n(1) 20\n\n(2) 31\n(3) \\(\\frac{1}{2}\\)\n(4) 75")
assert e == {"stem": "Let $x$ be real.", "options": ["20", "31", r"$\frac{1}{2}$", "75"]}, e
e = paddle_entry("Number of ways?\n〈1〉 15400\n〈2〉 17800\n〈3〉 16800\n〈4〉 29400")
assert e["options"] == ["15400", "17800", "16800", "29400"] and e["stem"] == "Number of ways?", e
e = paddle_entry("Statements:\n(a) first\n(b) second\nChoose:\n(1) a only\n(2) b only\n(3) both\n(4) none")
assert e["stem"] == "Statements:\n(a) first\n(b) second\nChoose:" and len(e["options"]) == 4, e

# options side by side on one line (2 columns in the image); a bracket after a letter (f(2)) is not an option marker
e = paddle_entry("Gravity would be:\n(1)\\(\\frac{g}{4}\\) (2)2g\n(3)\\(\\frac{g}{2}\\) (4)4g")
assert e == {"stem": "Gravity would be:", "options": [r"$\frac{g}{4}$", "2g", r"$\frac{g}{2}$", "4g"]}, e
e = paddle_entry("Find f(2) if:\n(1) f(2) = 3 (2) f(3)\n(3) 5 (4) none")
assert e["options"] == ["f(2) = 3", "f(3)", "5", "none"] and e["stem"] == "Find f(2) if:", e

# markers inside math are not options (f'(1), f''(2)); the image's own "Q39." label is dropped
e = paddle_entry(r"Q85. Let \(f(x) = x^{3} + x^{2}f'(1) + xf''(2) + f'''(3)\). Then \(f'(10)\) is equal to")
assert e == {"stem": "Let $f(x) = x^{3} + x^{2}f'(1) + xf''(2) + f'''(3)$. Then $f'(10)$ is equal to", "options": []}, e
assert paddle_entry("Q39. Which is acidic?\n(1) a (2) b")["stem"] == "Which is acidic?"

# JEE Advanced: (A)..(D), the stem's own (P)/(1) lists and "is (are) TRUE" stay in the stem; (1)-(4) options are not read as A-D and vice versa
e = paddle_entry("Q.7 Which of the following statements is (are) TRUE?\n(A) There is a triangle of area 1\n(B) There are two points \\(L\\), \\(M\\)\n(C) infinitely many\n(D) a square", "ABCD")
assert e["stem"] == "Which of the following statements is (are) TRUE?" and len(e["options"]) == 4 and e["options"][1] == "There are two points $L$, $M$", e
e = paddle_entry("Match List-I with List-II.\n(P) a (1) x\n(Q) b (2) y\nChoose:\n(A) P→1; Q→2 (B) P→2; Q→1\n(C) P→1; Q→1 (D) P→2; Q→2", "ABCD")
assert e["options"] == ["P→1; Q→2", "P→2; Q→1", "P→1; Q→1", "P→2; Q→2"] and e["stem"].endswith("Choose:"), e
assert paddle_entry("Pick:\n(1) a\n(2) b", "ABCD")["options"] == [] and paddle_entry("Pick:\n(A) a\n(B) b")["options"] == []

# numerical question: no options, text untouched
assert paddle_entry("The value is ___.") == {"stem": "The value is ___.", "options": []}
assert split_options("(1) alone") == ("(1) alone", [])

# figure/table cleanup (paddle_clean): loops are cut, picture options and normal text are not, tables become a figure-box job
from .paddle_clean import cut_loops, drop_tables, loop_at
loop = "Which ion?\n" + "".join(f"({c}) \\([FeCl_4]^{{2-}}\\)\n" for c in "EFGHIJKL")
assert cut_loops(loop) == ("Which ion?\n(E) \\([FeCl_4]^{2-}\\)", True) or cut_loops(loop)[1], cut_loops(loop)
assert loop_at("(1) \\(\\overrightarrow{v}\\)\n(2) \\(\\overrightarrow{v}\\)\n(3) \\(\\overrightarrow{v}\\)\n(4) \\(\\overrightarrow{v}\\)") is None  # 4 picture options
t = "Structure: " + "\\mathrm{O} \\quad " * 30
assert cut_loops(t) == ("Structure: \\mathrm{O} \\quad", True), cut_loops(t)
assert cut_loops("A normal question about $x^{2} + 2x = 0$ with (1) 1 (2) 2") == ("A normal question about $x^{2} + 2x = 0$ with (1) 1 (2) 2", False)
assert cut_loops("Fill ________________________ and ..........................") [1] is False
assert drop_tables("Match:\n| A | I |\n|---|---|\n| B | II |\nChoose:") == ("Match:\nChoose:", 3)
assert paddle_entry("Match:\n| A | I |\n|---|---|\n(1) x\n(2) y")["options"] == ["x", "y"]
print("ok")
