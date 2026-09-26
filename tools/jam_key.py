"""Strict reader for IIT JAM answer keys (layouts of 2019-2026), used to build papers and to cross-check them.

Answers are the product, so nothing is guessed: a value must fit its question's type (Q1-30 one letter, Q31-40 letters, Q41-60 a number/range) or it is an error.
Two independent extractions of the same PDF (poppler layout text, PyMuPDF words) are parsed and must agree on every question; typed layouts (2020, 2022-2026) also carry
a Type and a Marks column per row, which must equal the JAM structure (a shifted or mis-numbered key fails here). `parse_jam_key` (tools/paperlib.py) is NOT used: it reads the
Marks column as the answer for NAT rows with "or" alternatives (2022).
read_key(pdf) -> (keys {n: value}, alts {n: [value, ...]}); raises KeyError_ listing every problem.  Values: MCQ int (0=A), MSQ [ints], NAT float | {"min","max"}, "MTA".
"""
import re, subprocess
import pymupdf

LET = r"[A-D](?:\s*[;,]\s*[A-D])*"
NUM = r"-?(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d+)?"
RANGE = rf"{NUM}\s*(?:to|TO)\s*{NUM}"
ONE = rf"(?:MTA|Marks to All|{RANGE}|{LET}|{NUM})"
KEY = rf"{ONE}(?:\s+(?:or|OR|and)\s+{ONE})*"
SUBJECTS = {"PH", "CY", "MA", "MS", "GG", "EN", "BT"}
TYPED = re.compile(r"^\s*(\d{1,2})\s+(?:\d{6,}\s+)?(?:\d\s+)?(?:[A-Z]{2}\s+)?(MCQ|MSQ|NAT)\b\s*(.*?)\s+([12])\s*$")
BLK_M = re.compile(r"(?<![\d.])(\d{1,2})\s+(MCQ|MSQ|NAT)\b\s*(.*?)\s+([12])(?=\s+\d{1,2}\s+(?:MCQ|MSQ|NAT)\b|\s*$)")  # 2016: several "n TYPE key marks" blocks per line
BLK_N = re.compile(r"(?<![\d.])(\d{1,2})\s+(MCQ|MSQ|NAT)\b\s*(.*?)(?=\s+\d{1,2}\s+(?:MCQ|MSQ|NAT)\b|\s*$)")  # 2018: no marks column
PAIR = re.compile(rf"(?<![\d.\-])(\d{{1,2}})\s+({KEY})(?![\w.])")


class KeyError_(Exception):
    pass


def jam_type(n):
    return "mcq" if n <= 30 else "msq" if n <= 40 else "nat"


def marks_of(n):
    return 1 if n <= 10 or 41 <= n <= 50 else 2


def value(txt, n):
    """One key alternative -> value; ValueError when it does not fit question n's type."""
    txt = re.sub(r"\s+", " ", txt.strip())
    t = jam_type(n)
    if txt in ("MTA", "Marks to All"):
        return "MTA"
    if t == "mcq" and re.fullmatch(r"[A-D]", txt):
        return "ABCD".index(txt)
    if t == "msq" and re.fullmatch(LET, txt):
        return sorted({"ABCD".index(c) for c in re.findall(r"[A-D]", txt)})
    if t == "nat":
        txt = re.sub(r"(?<=\d),(?=\d{3}\b)", "", txt)
        m = re.fullmatch(rf"({NUM})\s*(?:to|TO)\s*({NUM})", txt)
        if m:
            lo, hi = float(m[1]), float(m[2])
            return lo if lo == hi else {"min": lo, "max": hi}
        if re.fullmatch(NUM, txt):
            return float(txt)
    raise ValueError(f"q{n}: {txt!r} does not fit a {t} key")


def split_alts(txt, n):
    vals = [value(p, n) for p in re.split(r"\s+(?:or|and)\s+", txt.strip(), flags=re.I)]
    return vals[0], vals[1:]


def lines_layout(pdf):
    return subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True).stdout.splitlines()


def lines_words(pdf, tol=2.5):
    out = []
    for page in pymupdf.open(pdf):
        rot = page.rotation_matrix  # 2016 key pages are rotated 90 degrees: read the words in the orientation a person sees
        ws = sorted(((r.y0 + r.y1) / 2, r.x0, w) for x0, y0, x1, y1, w, *_ in page.get_text("words") for r in [pymupdf.Rect(x0, y0, x1, y1) * rot])
        rows, last = [], None
        for yc, x0, w in ws:  # a new row when the centre is > tol pt below the previous word's
            if last is None or yc - last > tol:
                rows.append([])
            rows[-1].append((x0, w))
            last = yc
        out += [" ".join(w for _, w in sorted(r)) for r in rows]
    return out


def parse(lines):
    """({n: (value, alts, type_col, marks_col)}, problems) from the text lines of a key."""
    lines = [re.sub("[‐-―−]", "-", l) for l in lines]
    lines = [re.sub(rf"\(\s*({NUM})\s*[,\s]\s*({NUM})\s*\)", r"\1 to \2", l) for l in lines]  # 2017 MS: "(2.0, 2.0)" / "(0.15 0.17)" ranges
    lines = [re.sub(r"(?<=\d):(?=-?\d)", " to ", l) for l in lines]  # 2016 MA: "0.5:0.5"
    lines = [re.sub(r"(?<=\d)(?:\s+-\s+|-)(?=\d)", " to ", re.sub(r"(?i)marks to all", "Marks to All", l)) for l in lines]  # 2017 GG: "300 - 300"; PH: "Marks to all"
    head = " ".join(lines[:12])
    has_section, has_subject = bool(re.search(r"\bSection\b", head)), bool(re.search(r"\bSubject\b", head))
    got, problems = {}, []

    def put(n, txt, typ, marks):
        if not 1 <= n <= 60:
            return
        try:
            v, a = split_alts(txt, n)
        except ValueError as e:
            problems.append(str(e))
            return
        if n in got and got[n][:2] != (v, a):
            problems.append(f"q{n}: two different keys in the file")
        got.setdefault(n, (v, a, typ, marks))

    typed = [(l, TYPED.match(l)) for l in lines]
    if sum(1 for _, m in typed if m) >= 50:
        frag = lambda l: l.strip() if re.fullmatch(rf"{KEY}(?:\s+(?:or|OR|and))?", l.strip()) else ""
        for i, (l, m) in enumerate(typed):
            if not m:
                continue
            n, typ, rest, marks = int(m[1]), m[2].lower(), m[3].strip(), int(m[4])
            if has_subject and rest.split()[:1] and rest.split()[0] in SUBJECTS:
                rest = rest.split(None, 1)[1] if len(rest.split()) > 1 else ""
            if has_section:
                sec = {"mcq": "A", "msq": "B", "nat": "C"}[typ]
                tok = rest.split(None, 1)
                if len(tok) == 2 and tok[0] == sec:
                    rest = tok[1]
            if not rest.strip() and 0 < i < len(lines) - 1:  # a long "x or y" key wraps around its row: first part above, second below (2022)
                up, down = frag(lines[i - 1]), frag(lines[i + 1])
                rest = " ".join(x for x in ((up if re.search(r"\b(?:or|OR|and)$", up) else ""), down) if x)
            put(n, rest, typ, marks)
    elif sum(1 for l in lines for _ in (BLK_M if re.search(r"Mark", head) else BLK_N).finditer(l)) >= 50:  # typed blocks (2016, 2018)
        has_marks = bool(re.search(r"Mark", head))
        for i, l in enumerate(lines):
            for m in (BLK_M if has_marks else BLK_N).finditer(l):
                n, typ, rest = int(m[1]), m[2].lower(), m[3].strip()
                if has_section:
                    sec = {"mcq": "A", "msq": "B", "nat": "C"}[typ]
                    tok = rest.split(None, 1)
                    if tok and tok[0] == sec:
                        rest = tok[1] if len(tok) == 2 else ""
                if typ == "nat" and re.fullmatch(rf"1\s+{RANGE}", rest):  # 2018 MS Q58: the printed Section cell reads "1" instead of "C"
                    rest = rest[1:].strip()
                if not rest and 0 < i < len(lines) - 1:  # 2018: a long "x to y or z to w" key wraps around its row (first part above, rest below)
                    pieces = [x.strip() for x in (lines[i - 1], lines[i + 1]) if x.strip() and not BLK_N.search(x) and re.fullmatch(rf"(?:{KEY}|to\s+{NUM})(?:\s+(?:or|OR))?", x.strip())]
                    rest = " ".join(pieces)
                put(n, rest, typ, int(m[4]) if has_marks else None)
    else:  # pair layouts (2019, 2021): "Q. No.  Key" blocks side by side
        for l in lines:
            for m in PAIR.finditer(l):
                n = int(m[1])
                if 1 <= n <= 60 and (jam_type(n) == "nat") == bool(re.search(r"\d", m[2])) or m[2].startswith("MTA"):
                    put(n, m[2], None, None)
    return got, problems


def read_key(pdf):
    """Both extractions, cross-checked. Returns (keys, alts, notes); raises KeyError_ if anything is missing, unreadable, or differs."""
    a, pa = parse(lines_layout(pdf))
    b, pb = parse(lines_words(pdf))
    if len(b) < 60 and not any(TYPED.match(l) for l in lines_layout(pdf)):  # pair layouts (2019) print number and key a few points apart: wider row tolerance
        b, pb = parse(lines_words(pdf, 6))
    problems = [f"layout reader: {p}" for p in pa] + [f"words reader: {p}" for p in pb]
    for n in range(1, 61):
        if n not in a or n not in b:
            problems.append(f"q{n}: missing in {'layout' if n not in a else 'words'} reader")
            continue
        if a[n][:2] != b[n][:2]:
            problems.append(f"q{n}: readers disagree: {a[n][:2]} vs {b[n][:2]}")
        _, _, typ, mk = a[n]
        if typ and typ != jam_type(n):
            problems.append(f"q{n}: key row says {typ}, structure says {jam_type(n)}")
        if mk and mk != marks_of(n):
            problems.append(f"q{n}: key row says {mk} marks, structure says {marks_of(n)}")
    if problems:
        raise KeyError_(f"{pdf}: " + "; ".join(problems[:12]) + (f" (+{len(problems) - 12} more)" if len(problems) > 12 else ""))
    return {n: a[n][0] for n in a}, {n: a[n][1] for n in a if a[n][1]}, []


if __name__ == "__main__":
    import sys
    from pathlib import Path
    bad = 0
    for f in sorted(Path(__file__).resolve().parent.parent.glob("sources/jam/*/*_key.pdf")) if sys.argv[1:] == ["--all"] else map(Path, sys.argv[1:]):
        try:
            keys, alts, _ = read_key(f)
            print(f"{f.parent.name}/{f.name}: OK 60/60, {len(alts)} with alternatives, {sum(1 for v in keys.values() if v == 'MTA')} MTA")
        except KeyError_ as e:
            bad += 1
            print(f"{f.parent.name}/{f.name}: FAIL {e}")
    sys.exit(1 if bad else 0)
