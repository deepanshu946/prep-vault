"""Official NTA answer-key tables -> {booklet code: {question number: [accepted 0-based options]}}.

The NTA key PDFs differ in layout (one Q.No/Key column, five columns per row, markdown-ish tables) but all are a run of number/answer tokens
after a header naming the booklet: BOOK CODE / Book : / Test Booklet Code / SET. On every page the longest run of pure-number or single-letter
tokens is the table; consecutive tokens are (question, answer) pairs. Pages without a booklet header continue the previous booklet.
2019 uses letters for two-answer questions (legend on the page: "A in key denotes 1,2 ; C ... 1,4 ; D ... 2,3 ; F ... 3,4").
    python3 tools/neet_keys.py <pdf> [code]        prints a summary
"""
import re, sys
import pymupdf

CODE = re.compile(r"(?:BOOK(?:LET)?\s*(?:CODE)?|Test Booklet Code|SET)\s*[:\-]?\s*([A-Z]{1,2}\d?)", re.I)
TOK = re.compile(r"^(\d{1,3}|[A-F*])$")


def dropped_token(text):
    m = re.search(r"\b(\d)\s+DENOTES\s+QUESTION\s+IS\s+DROPPED", text, re.I)
    return m.group(1) if m else None


def legend(text):
    out = {}
    for m in re.finditer(r"([A-F])\s+in\s+key\s+denotes\s+(\d)\s*,\s*(\d)", text):
        out[m[1]] = [int(m[2]) - 1, int(m[3]) - 1]
    return out


def page_pairs(text):
    toks = re.sub(r"[|]", " ", text).split()
    runs, cur = [], []
    for t in toks:
        if TOK.match(t):
            cur.append(t)
        else:
            if cur:
                runs.append(cur)
            cur = []
    if cur:
        runs.append(cur)
    out = []
    for run in runs:  # the table may be several blocks (Q.No / Key repeated): every long run is part of it
        if len(run) >= 6:
            out += [(run[i], run[i + 1]) for i in range(0, len(run) - 1, 2)]
    return out


def parse(pdf):
    d = pymupdf.open(pdf)
    keys, code, leg, drop = {}, None, {}, None
    for p in d:
        t = p.get_text()
        leg.update(legend(t))
        drop = dropped_token(t) or drop
        m = CODE.search(t)
        if m:
            code = m.group(1).upper()
        if code is None:
            continue
        for n, a in page_pairs(t):
            if not n.isdigit():
                continue
            keys.setdefault(code, {})
            if drop and a == drop:
                keys[code][int(n)] = "dropped"  # NTA: question dropped, marks to all
            elif a.isdigit() and 1 <= int(a) <= 4:
                keys[code][int(n)] = [int(a) - 1]
            elif a in leg:
                keys[code][int(n)] = leg[a]
            else:
                keys[code][int(n)] = None  # dropped / bonus / unknown letter: held by the caller
    return keys


if __name__ == "__main__":
    k = parse(sys.argv[1])
    print({c: len(v) for c, v in k.items()})
    if len(sys.argv) > 2:
        v = k[sys.argv[2]]
        print(sorted(v.items())[:12], "...", [(n, a) for n, a in v.items() if a is None or len(a) > 1])
