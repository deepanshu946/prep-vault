#!/usr/bin/env python3
"""Answer-sheet template at the end of an old TIFR PDF ('Section # : 1 ... Q1 a ...') -> 60-letter key in paper order.
Usage: python3 tools/tifr_key_template.py <year>"""
import re, subprocess, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent


def template_key(year):
    t = subprocess.run(["pdftotext", "-layout", str(REPO / f"sources/papers/tifr_GS{year}_bio.pdf"), "-"], capture_output=True, text=True).stdout
    t = t[t.index("Answer sheet template"):]
    secs = re.split(r"Section\s*#\s*:\s*(\d)", t)[1:]
    out = []
    for i in range(0, len(secs), 2):
        answers = re.findall(r"Q\s*(\d+)\s+([a-d])\b", secs[i + 1])
        assert [int(n) for n, _ in answers] == list(range(1, len(answers) + 1)), (secs[i], answers)
        out.append("".join(a.upper() for _, a in answers))
    return out


if __name__ == "__main__":
    k = template_key(sys.argv[1])
    print([len(x) for x in k])
    print(" ".join(f'"{x}"' for x in k))
