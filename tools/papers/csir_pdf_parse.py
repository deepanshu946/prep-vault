#!/usr/bin/env python3
"""Parse one full CSIR NET Physical Sciences paper PDF (S. N. Bose copies, sources/papers/msc_physics/csir_net/<paper>.pdf, LaTeX-typeset, text layer, no OCR)
into its 75 questions: {n, part, stem, options, risky, figs}. Question numbers are the bold (CMBX) numbers on a column's left margin; options are the
"1." .. "4." lines under them. The diagonal watermark (rotated spans), running header/footer and the answer-key page are dropped.
`risky` = the question holds typeset maths (sub/superscripts, math fonts, stacked fractions) or a figure, so its plain text may be wrong: those get a human check.
Usage: python3 tools/papers/csir_pdf_parse.py <paper>   (prints a report; imported by csir_net_full.py)"""
import re, sys
from pathlib import Path
import pymupdf

REPO = Path(__file__).resolve().parent.parent.parent
PDFS = REPO / "sources/papers/msc_physics/csir_net"
SKIP = re.compile(r"Bose Physics Learning|snboseplc|Email:|Mobile No|^\s*ANSWER KEY\s*$|^\s*CSIR[\s-]*NET\b|^\s*(19|20)\d\d\s*$|^\s*(PART|Section)[\s\-:]*[‘'\"]?[ABC][’'\"]?\b.{0,25}$", re.I)
PART = re.compile(r"Section\s+([ABC])\s*:", re.I)
PLAIN = ("CMR10", "CMR12", "CMBX10", "CMBX12", "CMTI10", "CMR9", "CMBX9")


def page_lines(pg, pi=0):
    """-> [(col, y0, x0, text, fonts_sizes)] of upright text lines of one page; a line's spans are joined, math spans marked by their font."""
    out = []
    for b in pg.get_text("dict")["blocks"]:
        if b["type"] != 0:
            continue
        for l in b["lines"]:
            if abs(l["dir"][0] - 1) > 1e-3:  # the 45-degree watermark
                continue
            sp = [s for s in l["spans"] if s["text"].strip()]
            if not sp:
                continue
            txt = "".join(s["text"] for s in l["spans"]).strip()
            if SKIP.search(txt) and len(txt) < 90:
                continue
            x0, y0 = l["bbox"][0], l["bbox"][1]
            out.append({"pi": pi, "col": 0 if x0 < pg.rect.width / 2 - 5 else 1, "y": y0, "x": x0, "x1": l["bbox"][2], "y1": l["bbox"][3], "text": txt,
                        "bold": sp[0]["font"].startswith("CMBX") and sp[0]["text"].strip().rstrip(".").isdigit(),
                        "math": any(not s["font"].startswith(PLAIN) and s["text"].strip() not in (".", ",", "-", "−", "%") for s in sp) or any(s["size"] < 8.6 for s in sp),
                        "sizes": [round(s["size"]) for s in sp]})
    # a bold number "8." and the rest of its line can come as two lines (different fonts): glue lines on the same baseline, left to right
    out.sort(key=lambda r: (r["col"], round(r["y"] / 3), r["x"]))  # same baseline = same bucket (y differs by <1 pt between a bold number and its text)
    merged = []
    for r in out:
        p = merged[-1] if merged else None
        if p and p["col"] == r["col"] and abs(p["y"] - r["y"]) <= 2.5 and r["x"] >= p["x1"] - 1 and r["x"] - p["x1"] < 30:
            p.update(text=p["text"] + " " + r["text"], x1=r["x1"], math=p["math"] or r["math"])
        else:
            merged.append(r)
    return merged


def margins(pages):
    """leftmost x shared by >= 3 single-digit 'N.' lines with N = 5..9 per column (two-digit numbers are right-aligned, further left) (options only run 1-4, so these are question numbers); 'N.' lines with N <= 4 count as a question
    start only at or left of it (options are indented further). Falls back to the other column (~254 pt apart)."""
    from collections import Counter
    m = {}
    for c in (0, 1):
        xs = Counter(round(r["x"]) for ls in pages for r in ls if r["col"] == c and (k := re.match(r"(\d)\.(\s|$)", r["text"])) and int(k[1]) >= 5)
        m[c] = min((x for x, n in xs.items() if n >= 3), default=None)
    if m[0] is None and m[1] is not None:
        m[0] = m[1] - 254
    if m[1] is None and m[0] is not None:
        m[1] = m[0] + 254
    return m


SIZE = {"A": 20, "B": 25, "C": 30}


def parse(paper):
    """Global numbering 1..75 (most papers); if that stalls, retry with numbering that restarts in each part (A 1-20, B 1-25, C 1-30: 2023 Dec / 2023 Jun / 2024 Jun)."""
    qs = _parse(paper, False)
    return qs if len(qs) >= 75 else _parse(paper, True)


def _parse(paper, relative):
    d = pymupdf.open(PDFS / f"{paper}.pdf")
    qs, expect, part, glob = [], 1, "A", 0
    pages = []
    for k, pg in enumerate(d):
        if re.search(r"answer\s*key", pg.get_text(), re.I) and not re.search(r"^\s*\d{1,2}\.\s", pg.get_text(), re.M):
            break
        pages.append(page_lines(pg, k))
    mg = margins(pages)
    for pi, pg in enumerate(d):
        txt = pg.get_text()
        if re.search(r"answer\s*key", txt, re.I) and not re.search(r"^\s*\d{1,2}\.\s", txt, re.M):
            break
        if pi >= len(pages):
            break
        ls = pages[pi]
        minx = {}  # leftmost long "N." line per page column = where this page's question numbers sit (options are indented)
        for l in ls:
            if re.match(r"\d{1,2}\.\s+\S", l["text"]) and len(l["text"]) > 14:
                minx[(pi, l["col"])] = min(minx.get((pi, l["col"]), 999), l["x"])
        minx = {**{(pi, c): 999 for c in (0, 1)}, **minx}
        order = sorted(ls, key=lambda r: (r["col"], round(r["y"] / 3), r["x"]))
        figs = []
        for im in pg.get_image_info(xrefs=True):
            r = pymupdf.Rect(im["bbox"])
            if r.width > 25 and r.height > 25 and r.y0 > 50 and r.y1 < 760:
                figs.append(("img", im["xref"], r))
        for dr in pg.get_drawings():
            r = dr["rect"]
            if r.y0 > 50 and r.y1 < 765 and (r.width > 3 or r.height > 3) and not (r.height < 1.5 and r.width > 400) and not (min(r.width, r.height) < 1.5 and max(r.width, r.height) < 80):  # fraction bars are not diagrams
                figs.append(("vec", None, r))
        for r in order:
            m = re.match(r"(\d{1,2})\.(\s|$)", r["text"])
            if m and int(m[1]) == expect and mg[r["col"]] is not None and (expect >= 5 or r["x"] <= minx[(pi, r["col"])] + 3 or r["x"] <= mg[r["col"]] + 3 or (r["x"] <= minx[(pi, r["col"])] + 8 and not (qs and expect > 1 and sum(bool(re.match(r"[1-4]\.(\s|$)", l["text"])) for l in qs[-1]["lines"][1:]) == expect - 1))) and expect <= 80 and not (relative and expect == 1 and qs and sum(bool(re.match(r"[1-4]\.(\s|$)", l["text"])) for l in qs[-1]["lines"][1:]) < 4):
                glob += 1
                qs.append({"n": glob if relative else expect, "page": pi, "col": r["col"], "y0": r["y"], "lines": [r], "figs": []})
                expect += 1
                if relative and expect > SIZE[part] and part != "C":
                    part, expect = chr(ord(part) + 1), 1
            elif qs:
                qs[-1]["lines"].append(r)
        for kind, xref, rect in figs:
            col = 0 if rect.x0 < pg.rect.width / 2 - 5 else 1
            cand = [q for q in qs if q["page"] == pi and q["col"] == col and q["y0"] <= rect.y0 + 2]
            if cand:
                cand[-1]["figs"].append((kind, xref, rect, pi))
            else:  # a figure at the top of a column belongs to the question that began in the previous column / page
                prev = [q for q in qs if q["page"] == pi and q["col"] < col] or [q for q in qs if q["page"] < pi]
                if prev:
                    prev[-1]["figs"].append((kind, xref, rect, pi))
    out = []
    for q in qs:
        stem, opts, cur = [], [], None
        for r in q["lines"]:
            t = r["text"]
            if q["lines"].index(r) == 0:
                t = re.sub(r"^\d{1,2}\.\s*", "", t)
                stem.append(t)
                continue
            m = re.match(r"([1-4])\.\s+(.*)$", t)
            if m and int(m[1]) == len(opts) + 1:
                opts.append(m[2]); cur = opts
            elif cur is not None and opts:
                opts[-1] += " " + t
            else:
                stem.append(t)
        inline = None  # 2022 Sep prints "Answer :4" under each question
        for i, t in enumerate(opts + [" ".join(stem)]):
            m = re.search(r"\s*An[s\d]wer\s*:\s*(\d)", t)  # (the glyphs of one 'Answer' overlap a maths line in Q68)
            if m:
                inline = int(m[1])
                if i < len(opts):
                    opts[i] = t[:m.start()] + t[m.end():]
                else:
                    stem = [" ".join(stem)[:m.start()] + " ".join(stem)[m.end():]]
        out.append({"inline_key": inline, "n": q["n"], "part": "A" if q["n"] <= 20 else "B" if q["n"] <= 45 else "C", "stem": " ".join(stem).strip(), "options": opts,
                    "risky": any(l["math"] for l in q["lines"]) or bool(q["figs"]) or len(opts) != 4,
                    "figs": [(k, x, [round(v, 1) for v in r], pi) for k, x, r, pi in q["figs"]], "regions": regions(q), "clusters": clusters(q["figs"]), "lines": [(l["pi"], l["col"], round(l["y"], 1), round(l["y1"], 1), l["text"]) for l in q["lines"]],
                    "opt_y": [(l["pi"], l["col"], l["y"]) for l in q["lines"][1:] if re.match(r"[1-4]\.(\s|$)", l["text"])]})
    return out


def regions(q):
    """[(page, col, y0, y1)] vertical extents of a question in each page column it occupies (text lines plus its figures)."""
    ext = {}
    for l in q["lines"]:
        k = (l["pi"], l["col"]); a = ext.get(k, [999, 0]); ext[k] = [min(a[0], l["y"]), max(a[1], l["y1"])]
    for kind, xref, r, pi in q["figs"]:
        k = (pi, 0 if r.x0 < 300 else 1); a = ext.get(k, [999, 0]); ext[k] = [min(a[0], r.y0), max(a[1], r.y1)]
    return [(pi, c, round(a[0] - 3, 1), round(a[1] + 3, 1)) for (pi, c), a in sorted(ext.items())]


def clusters(figs):
    """Merge a question's image / vector pieces that touch (<= 6 pt apart) into diagrams -> [(page, [x0, y0, x1, y1], xref or None)] in reading order."""
    cl = []
    for kind, xref, r, pi in figs:
        r = pymupdf.Rect(r)
        hit = [c for c in cl if c["pi"] == pi and pymupdf.Rect(c["r"]).intersects(pymupdf.Rect(r.x0 - 6, r.y0 - 6, r.x1 + 6, r.y1 + 6))]
        for c in hit:
            cl.remove(c); r |= pymupdf.Rect(c["r"]); xref = xref if len(hit) == 1 and not c.get("vec") and kind == "img" else None
        cl.append({"pi": pi, "r": r, "x": xref if kind == "img" else None, "vec": kind == "vec" or any(c.get("vec") for c in hit)})
    cl.sort(key=lambda c: (c["pi"], 0 if c["r"].x0 < 300 else 1, c["r"].y0, c["r"].x0))
    return [(c["pi"], [round(v, 1) for v in c["r"]], c["x"] if not c["vec"] else None) for c in cl if c["r"].width >= 14 and c["r"].height >= 14]  # smaller = rules / dots, not diagrams


if __name__ == "__main__":
    qs = parse(sys.argv[1])
    ns = [q["n"] for q in qs]
    print(len(qs), "questions; numbers ok:", ns == list(range(1, len(qs) + 1)), "; parts", {p: sum(q["part"] == p for q in qs) for p in "ABC"},
          "; risky", sum(q["risky"] for q in qs), "; not 4 options", [q["n"] for q in qs if len(q["options"]) != 4])
    for q in qs[:int(sys.argv[2]) if len(sys.argv) > 2 else 0]:
        print(q["n"], q["part"], q["risky"], q["stem"][:90], "|", [o[:25] for o in q["options"]], len(q["figs"]))
