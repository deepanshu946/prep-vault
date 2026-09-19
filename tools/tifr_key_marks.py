#!/usr/bin/env python3
"""Read the answer key of an old TIFR paper from coloured marks (green ticks, red option text) next to the option labels.

Usage: python3 tools/tifr_key_marks.py <year> [dpi]
Method: pdftotext -bbox finds every option label 'a.' 'b.' 'c.' 'd.' (a new question starts at each 'a.'); each page is rendered to PPM and every
saturated pixel is assigned to the nearest option label above it (<= 34 pt); per question the option with most marked pixels is the key.
Prints the key string (one letter per question, '?' where there is no clear mark) and any weak questions; exit 1 unless every question is clear.
"""
import os, re, subprocess, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
TMP = Path(os.environ.get("CLAUDE_JOB_DIR", "/tmp")) / "tmp"  # scratch renders


LABEL = r"[a-d][.)]"  # lowercase only: stems sometimes contain "(A)" ... "(D)" lists; use --upper for papers with uppercase options


def labels(pdf):
    """[(page, y, x, letter)] for option labels, in reading order; also page sizes in pt."""
    xml = subprocess.run(["pdftotext", "-bbox", str(pdf), "-"], capture_output=True, text=True).stdout
    out, page, size = [], 0, {}
    for line in xml.splitlines():
        m = re.search(r'<page width="([\d.]+)" height="([\d.]+)"', line)
        if m:
            page += 1; size[page] = (float(m[1]), float(m[2]))
        m = re.search(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="[\d.]+" yMax="[\d.]+">([^<]*)</word>', line)
        if m and re.fullmatch(LABEL, m[3]) and float(m[1]) < 260:
            out.append((page, float(m[2]), float(m[1]), re.sub(r'[^a-dA-D]', '', m[3]).lower()))
    return sorted(out), size


def key(year, dpi=100, reach=34):
    pdf = REPO / f"sources/papers/tifr_GS{year}_bio.pdf"
    labs, size = labels(pdf)
    by_page = {}
    for p, y, x, l in labs:
        by_page.setdefault(p, []).append((y, x, l))
    counts = {}  # (page, y, letter) -> marked pixels
    for p, ls in by_page.items():
        subprocess.run(["pdftoppm", "-r", str(dpi), "-f", str(p), "-l", str(p), "-singlefile", str(pdf), str(TMP / f"tifr_{year}")], capture_output=True)
        data = (TMP / f"tifr_{year}.ppm").read_bytes()
        hdr = re.match(rb"P6\s+(\d+)\s+(\d+)\s+255\s", data)
        w, h, off = int(hdr[1]), int(hdr[2]), hdr.end()
        sc = dpi / 72
        ls.sort()
        for py in range(h):
            row = data[off + py * w * 3: off + (py + 1) * w * 3]
            ypt = py / sc
            # nearest label at or above this pixel row (labels may sit a few pt below the tick's centre)
            cand = [(y, x, l) for y, x, l in ls if y - 3 <= ypt <= y + reach]
            if not cand:
                continue
            y0, x0, l0 = max(cand)
            for px in range(0, w):
                r, g, b = row[px * 3], row[px * 3 + 1], row[px * 3 + 2]
                if max(r, g, b) - min(r, g, b) > 90 and px / sc > x0 - 4:
                    k = (p, y0, l0)
                    counts[k] = counts.get(k, 0) + 1
    # group labels into questions: each 'a' opens a new question
    qs, cur = [], None
    for p, y, x, l in labs:
        if l == "a" or cur is None:
            cur = {}
            qs.append(cur)
        cur[l] = counts.get((p, y, l), 0)
    letters, weak = [], []
    for i, q in enumerate(qs, 1):
        ranked = sorted(q.items(), key=lambda kv: -kv[1])
        top = ranked[0]
        ok = top[1] >= 4 and (len(ranked) < 2 or top[1] >= 3 * ranked[1][1])
        letters.append(top[0] if ok else "?")
        if not ok:
            weak.append((i, q))
    return "".join(letters), len(qs), weak


if __name__ == "__main__":
    if "--upper" in sys.argv:
        sys.argv.remove("--upper")
        LABEL = r"\(?[a-dA-D][.)]"
    k, n, weak = key(sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 100)
    print(f"{sys.argv[1]}: {n} questions found")
    print("KEY (reading order)", k.upper())
    if n == 60:  # canonical order (General, Physics, Chemistry, Biology) via the text parser's reading order
        sys.path.insert(0, str(Path(__file__).resolve().parent))
        from tifr_old_text import parse
        qs = parse(sys.argv[1])
        if len(qs) == 60:
            print("KEY (canonical)     ", "".join(k[qs[i]["ro"] - 1] for i in range(1, 61)).upper())
    for i, q in weak:
        print("  unclear Q", i, q)
    sys.exit(0 if n == 60 and "?" not in k else 1)
