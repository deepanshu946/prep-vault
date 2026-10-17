#!/usr/bin/env python3
"""Parse one full snbose paper PDF of GATE PH / JEST / TIFR GS physics (same LaTeX layout as the CSIR papers, tools/papers/csir_pdf_parse.py) into its questions:
{n (running 1..N), pn (printed number), part_idx, stem, options, risky, clusters, regions, lines}. Options are '(A)'/'(a)' or '1.' style; a printed '1.' after a
complete question starts a new part (JEST / TIFR number each part from 1). Usage: python3 tools/papers/phys_pdf_parse.py <exam> <paper>"""
import re, sys
from pathlib import Path
import pymupdf

REPO = Path(__file__).resolve().parent.parent.parent
PDFS = REPO / "sources/papers/msc_physics"
SKIP = re.compile(r"Bose Physics Learning|snboseplc|Email:|Mobile No|^\s*ANSWER KEY\s*$|^\s*CSIR[\s-]*NET\b|^\s*(19|20)\d\d\s*$|^\s*(PART|Section)[\s\-:]*[‘'\"]?[ABC][’'\"]?\b.{0,25}$", re.I)
PART = re.compile(r"Section\s+([ABC])\s*:", re.I)
PLAIN = ("CMR10", "CMR12", "CMBX10", "CMBX12", "CMTI10", "CMR9", "CMBX9")


def page_lines(pg, pi=0):  # (csir_pdf_parse.page_lines; part headings are read in headers() below)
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
        xs = Counter(round(r["x"]) for ls in pages for r in ls if r["col"] == c and (k := re.match(r"(\d)\.(?=\s|$|[A-Za-z(])", r["text"])) and int(k[1]) >= 5)
        m[c] = min((x for x, n in xs.items() if n >= 3), default=None)
    for c in (0, 1):  # no single-digit 5..9 questions in this column: the leftmost "N." line of any size
        if m[c] is None:
            xs = [round(r["x"]) for ls in pages for r in ls if r["col"] == c and re.match(r"\d{1,3}\.\s+\S{2,}", r["text"]) and len(r["text"]) > 14]
            m[c] = min(xs) if xs else None
    if m[0] is None and m[1] is not None:
        m[0] = m[1] - 254
    if m[1] is None and m[0] is not None:
        m[1] = m[0] + 254
    return m


OPT = re.compile(r"^(?:\(([A-Da-d])\)|([1-4])\.)(?:\s+(.*)|$)")
NUMOPT = True  # numeric 1.-4. labels exist (TIFR); harmless elsewhere because the guard only fires when the option count says so


def opt_idx(t):
    """'(B) text' / '2. text' -> (index 0-3, text) or None."""
    m = OPT.match(t)
    if not m:
        return None
    return ("ABCD".index(m[1].upper()) if m[1] else int(m[2]) - 1), (m[3] or "")


def key_page_indices(exam, paper):
    """Indices of the trailing answer-key pages: the page that says 'Answer Key', and the (nearly) text-free full-page pictures at the end of the PDF."""
    d = pymupdf.open(PDFS / exam / f"{paper}.pdf")
    n = len(d)
    idx = []
    for i in range(n - 1, -1, -1):
        pg = d[i]
        t = pg.get_text()
        body = "".join(l for l in t.split("\n") if not SKIP.search(l) and not re.search(r"Bose|snbose|Website|Email|Mobile", l))
        big = any(im["bbox"][2] - im["bbox"][0] > 150 and im["bbox"][3] - im["bbox"][1] > 150 for im in pg.get_image_info())
        keyword = re.search(r"answer\s*key", t, re.I) and not re.search(r"^\s*\d{1,3}\.[\s(A-Za-z]", t, re.M)
        table = len(re.findall(r"\b(?:MCQ|MSQ|NAT)\b", t)) >= 8  # a text answer-key table (GATE: Q.No / Type / Section / Key / Marks)
        if keyword or table or (len(body) < 120 and big):
            idx.append(i)
        elif idx or i < n - 4:
            break
    return sorted(idx)


def parse(exam, paper):
    """Global numbering 1..75 (most papers); if that stalls, retry with numbering that restarts in each part (A 1-20, B 1-25, C 1-30: 2023 Dec / 2023 Jun / 2024 Jun)."""
    return _parse(exam, paper, True)


def _parse(exam, paper, relative):
    d = pymupdf.open(PDFS / exam / f"{paper}.pdf")
    qs, expect, part, glob = [], 1, "A", 0
    pages = []
    kp = key_page_indices(exam, paper)
    for k, pg in enumerate(d):
        if k in kp:
            break
        pages.append(page_lines(pg, k))
    mg = margins(pages)
    hpos = [(h[0], h[1], h[2]) for h in headers(exam, paper)["parts"]] + [(h[0], h[1], h[2]) for h in headers(exam, paper)["marks"]]
    for pi, pg in enumerate(d):
        if pi >= len(pages):
            break
        ls = pages[pi]
        minx = {}  # leftmost long "N." line per page column = where this page's question numbers sit (options are indented)
        for l in ls:
            if re.match(r"\d{1,2}\.\s*\S", l["text"]) and len(l["text"]) > 14:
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
            m = re.match(r"(\d{1,3})\.(?=\s|$|[A-Za-z(])", r["text"])
            start = False
            restart_pending = False
            if m and mg[r["col"]] is not None:
                pn = int(m[1])
                last_opts = sum(bool(OPT.match(l["text"])) for l in qs[-1]["lines"][1:]) if qs else 0
                restart = pn == 1 and qs and expect > 1 and any((qs[-1]["page"], qs[-1]["col"], qs[-1]["y0"]) < h < (pi, r["col"], r["y"]) for h in hpos)
                leftish = pn >= 5 or r["x"] <= minx[(pi, r["col"])] + 3 or r["x"] <= mg[r["col"]] + 3 or (r["x"] <= minx[(pi, r["col"])] + 8 and not (qs and 1 < pn <= 4 and last_opts == pn - 1))
                start = (pn == expect or (expect < pn <= expect + 3 and pn >= 5 and not restart_pending) or restart) and leftish and not (pn <= 4 and qs and NUMOPT and last_opts == pn - 1 and r["x"] > minx[(pi, r["col"])] + 3 and not restart)
            if start:
                glob += 1
                qs.append({"n": glob, "pn": pn, "pidx": (qs[-1]["pidx"] + (1 if restart else 0)) if qs else 0, "page": pi, "col": r["col"], "y0": r["y"], "lines": [r], "figs": []})
                expect = pn + 1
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
            oi = opt_idx(t)
            if oi and oi[0] == len(opts):
                opts.append(oi[1]); cur = opts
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
        out.append({"n": q["n"], "pn": q["pn"], "pidx": q["pidx"], "stem": " ".join(stem).strip(), "options": opts,
                    "risky": any(l["math"] for l in q["lines"]) or bool(q["figs"]) or len(opts) != 4,
                    "figs": [(k, x, [round(v, 1) for v in r], pi) for k, x, r, pi in q["figs"]], "regions": regions(q), "clusters": clusters(q["figs"]), "lines": [(l["pi"], l["col"], round(l["y"], 1), round(l["y1"], 1), l["text"]) for l in q["lines"]],
                    "opt_y": [(l["pi"], l["col"], l["y"]) for l in q["lines"][1:] if OPT.match(l["text"])]})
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


NUMW = {"one": 1, "two": 2, "three": 3, "four": 4, "five": 5}


def headers(exam, paper):
    """-> {"parts": [(page, col, y, 'A'|'B'|'C', text)], "ranges": [(lo, hi, marks)]}: the part headings ('PART A', 'Section B (For IPh.D)') and the printed
    'Q. a - Q. b carry one/two mark(s)' lines, with their reading position."""
    d = pymupdf.open(PDFS / exam / f"{paper}.pdf")
    parts, ranges, marks = [], [], []
    for pi, pg in enumerate(d):
        if re.search(r"answer\s*key", pg.get_text(), re.I) and not re.search(r"^\s*\d{1,2}\.\s", pg.get_text(), re.M):
            break
        for b in pg.get_text("dict")["blocks"]:
            if b["type"] != 0:
                continue
            for l in b["lines"]:
                t = "".join(s["text"] for s in l["spans"]).strip()
                col = 0 if l["bbox"][0] < pg.rect.width / 2 - 5 else 1
                m = re.match(r"(?:Section:?\s*)?(?:PART|Part|Section)[\s\-:]*[‘'\"]?([ABC])[’'\"]?\b(.*)$", t)
                if m and len(t) < 70 and abs(l["dir"][0] - 1) < 1e-3:
                    parts.append((pi, col, round(l["bbox"][1], 1), m[1], t))
                m = re.match(r"Q\.?\s*(\d+)\s*(?:[-–—]|to)\s*Q?\.?\s*(\d+)\s+carr(?:y|ies)\s+(one|two|three)\b", t, re.I)
                if m:
                    ranges.append((int(m[1]), int(m[2]), NUMW[m[3].lower()]))
                    marks.append((pi, col, round(l["bbox"][1], 1)))
    return {"parts": parts, "ranges": ranges, "marks": marks}
