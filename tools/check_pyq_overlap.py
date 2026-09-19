#!/usr/bin/env python3
"""Bank questions must not repeat a PYQ of any exam we show. Compares each bank question's stem+options (word 5-grams)
against the text of every PYQ source PDF (sources/papers/{jam_BT,gate_XL,tifr_}*) and every content/pyq/**/*.json.

Usage: python3 tools/check_pyq_overlap.py [bank files...]   (default: all of content/bank). Exit 1 if any overlap >= 0.5.
ponytail: scanned PDFs have no text layer; they are covered only once their PYQ JSON is built.
"""
import glob, json, re, subprocess, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent


def words(s):
    return re.findall(r"[a-z0-9]+", re.sub(r"\$|\\[a-z]+", " ", s.lower()))


def grams(ws, n=5):
    return {" ".join(ws[i:i + n]) for i in range(len(ws) - n + 1)}


def corpus():
    g = set()
    for pdf in sorted(glob.glob(str(REPO / "sources/papers/*.pdf"))):
        if re.search(r"/(jam_BT|gate_XL|tifr_)", pdf) and "_key" not in pdf:
            g |= grams(words(subprocess.run(["pdftotext", pdf, "-"], capture_output=True, text=True).stdout))
    for f in glob.glob(str(REPO / "content/pyq/**/*.json"), recursive=True):
        for q in json.loads(Path(f).read_text())["questions"]:
            g |= grams(words(q["stem"] + " " + " ".join(map(str, q.get("options") or []))))
    return g


def overlaps(files, g):
    for f in files:
        for q in json.loads(Path(f).read_text())["questions"]:
            qg = grams(words(q["stem"] + " " + " ".join(map(str, q.get("options") or []))))
            if len(qg) >= 4:
                r = len(qg & g) / len(qg)
                if r >= 0.5:
                    yield q["id"], round(r, 2), q["stem"][:90]


if __name__ == "__main__":
    files = sys.argv[1:] or glob.glob(str(REPO / "content/bank/**/*.json"), recursive=True)
    hits = list(overlaps(files, corpus()))
    for h in hits:
        print(*h, sep="  ")
    print(f"{len(hits)} bank questions overlap a PYQ")
    sys.exit(1 if hits else 0)
