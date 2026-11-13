#!/usr/bin/env python3
"""Split an old TIFR GS Biology paper (2011-2016) into {n: {section, stem, options, ro}}.
n is canonical (General 1-15, Physics 16-30, Chemistry 31-45, Biology 46-60, as the site's mocks expect); ro is the reading order in the PDF
(needed to match the key). Sections come from the headers ('BIOLOGY:', 'Section C: Chemistry') or, when a paper has none, from numbering restarts.
Usage: python3 tools/tifr_old_text.py <year> [n ...]   prints parse diagnostics and the parsed questions (all if no n).
Sub/superscripts are lost in these PDFs (O2 shows as '𝑂!'): rewrite such stems by hand in the builder. Questions whose options are images have none."""
import re, subprocess, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
HEAD = re.compile(r"^(?:Section\s+([A-D])\b|(?:Section\s+[A-D]\s*[:\-–]\s*)?(General|Physics|Chemistry|Biology|Mathematics)\b)[^.?]{0,25}$", re.I)
SEC_MAP = {"A": "General", "B": "Physics", "C": "Chemistry", "D": "Biology"}
JUNK = re.compile(r"^(\d{1,2}|Page \d+.*|JGEEBILS.*|GS\s?20\d\d|TATA INSTITUTE.*)$")
BASE = {"General": 0, "Physics": 15, "Chemistry": 30, "Biology": 45}
DEFAULT_ORDER = ["General", "Physics", "Chemistry", "Biology"]


def parse(year):
    text = subprocess.run(["pdftotext", "-layout", str(REPO / f"sources/papers/tifr_GS{year}_bio.pdf"), "-"], capture_output=True, text=True).stdout
    pages = [(pg, l.strip()) for pg, chunk in enumerate(text.split("\f"), 1) for l in chunk.splitlines() if l.strip()]
    lines = [l for _, l in pages]
    rows, cur, name, last, opt, started, fresh, sec_i = [], None, None, 0, None, False, False, 0
    for i, l in enumerate(lines):
        qm = re.match(r"^(\d{1,2})[.),]\s*(.*)$", l)
        if not started:  # first '1.' followed by an option list within a few lines (skips the numbered instructions)
            if qm and qm[1] == "1" and any(re.match(r"^\(?a[.)]", x) for x in lines[i + 1:i + 8]):
                started = True
            else:
                continue
        hm = HEAD.match(l)
        if hm and not qm and len(l) < 40:
            if hm.group(1):
                name = SEC_MAP[hm.group(1).upper()]
            else:
                name = hm.group(2).title()
            last, opt, fresh = 0, None, True
            continue
        if JUNK.match(l):
            continue
        complete = cur is not None and len(cur["options"]) >= 3
        if qm and (cur is None or (int(qm[1]) == last + 1 and (complete or fresh)) or (qm[1] == "1" and (fresh or (complete and last >= 10)))):
            if cur is not None and qm[1] == "1" and not fresh:
                sec_i += 1
            last, fresh = int(qm[1]), False
            sec = name or DEFAULT_ORDER[min(sec_i, 3)]
            cur = {"section": sec, "stem": qm[2], "options": [], "no": last, "page": pages[i][0]}
            rows.append(cur)
            opt = None
            continue
        om = re.match(r"^\(?([a-d])[.)]\s*(.*)$", l)
        if cur is not None and om and len(cur["options"]) == "abcd".index(om[1]):
            cur["options"].append(om[2])
            opt = len(cur["options"]) - 1
            continue
        if cur is None:
            continue
        if opt is None:
            cur["stem"] += "\n" + l
        else:
            cur["options"][opt] += (" " if cur["options"][opt] else "") + l
    qs = {}
    for ro, q in enumerate(rows, 1):
        qs[BASE[q["section"]] + q["no"]] = {**q, "ro": ro}
    return qs


if __name__ == "__main__":
    qs = parse(sys.argv[1])
    want = [int(x) for x in sys.argv[2:]] or sorted(qs)
    print(f"# {sys.argv[1]}: {len(qs)} questions", {s: sum(1 for q in qs.values() if q["section"] == s) for s in BASE},
          "| missing n:", [n for n in range(1, 61) if n not in qs], "| not 4 options:", [n for n, q in qs.items() if len(q["options"]) != 4])
    for n in want:
        if n in qs:
            q = qs[n]
            print(f"[{n} {q['section'][:3]} p{q['page']}] {q['stem']}")
            for k, o in zip("abcd", q["options"]):
                print(f"   {k}. {o}")
