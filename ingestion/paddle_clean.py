"""Cleanup of PaddleOCR-VL output where the image has a figure or table (pure Python: used by paddle_worker.py in .venv-vlm and by gemini.py in .venv).

PaddleOCR-VL reads the whole question image as text. Where it meets a picture (chemical structure, circuit, graph) it invents text and, after a while, repeats
itself until the token limit ("(Y) [FeCl4]2-" x 100, ":O: \\mathrm{O} \\\\" x 300): the reviewer had to delete it by hand.
- loop_at(text): index where a repeat starts (the copy before it is kept), or None. paddle_worker.py stops generating there (saves ~10 s on such questions);
  cut_loops(text) does the same to an already stored read.
- drop_tables(text): markdown table rows ("| A. | N | I. | ..") are not kept as text: the reviewer draws a figure box around the table (it stays an image).
Text before the first repeat is untouched, so questions without a loop read exactly as before."""
import re

_LABEL = re.compile(r"^\(?[A-Za-z0-9]{1,4}[).]\s*")
_UNIT = re.compile(r"(.{6,80}?)(?:\s*\1){3,}", re.S)  # one unit repeated 4+ times in a row (inside a line or across lines)
TABLE_ROW = re.compile(r"^\s*\|.*\|?\s*$")


def loop_at(text):
    """Character index at which a degenerate repeat starts (keep text[:index]), or None."""
    pos, lines = 0, []
    for ln in text.splitlines(keepends=True):
        lines.append((pos, _LABEL.sub("", ln.strip())))
        pos += len(ln)
    run = 1
    for i in range(1, len(lines)):  # same line (ignoring its "(B)" / "(iii)" label) 6 times in a row; 4 identical options are picture options, not a loop
        a, b = lines[i - 1][1], lines[i][1]
        run = run + 1 if len(b) >= 6 and a == b else 1
        if run >= 6:
            return lines[i - 4][0]
    for m in _UNIT.finditer(text):  # a unit repeated inside a line ("\mathrm{O}\\ \mathrm{O}\\ ..."); ignore blanks, dots, rules made of one character
        if len(set(m.group(1))) >= 3 and len(m.group(1).strip()) >= 6:
            return m.start() + len(m.group(1))
    return None


def cut_loops(text):
    """-> (text with the repeat removed, True if something was cut)."""
    i = loop_at(text)
    return (text[:i].rstrip(), True) if i is not None else (text, False)


def drop_tables(text):
    """-> (text without markdown table rows, number of rows dropped)."""
    keep, n = [], 0
    for ln in text.splitlines():
        if TABLE_ROW.match(ln) and ln.count("|") >= 2:
            n += 1
        else:
            keep.append(ln)
    return "\n".join(keep), n
