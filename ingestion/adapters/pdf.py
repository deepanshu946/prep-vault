"""Native-text PDF adapter (PyMuPDF). Generic: no exam-specific rules; per-exam fixes go in `job["rules"]`.

page -> rows (spans merged along a baseline, super/subscripts kept) -> drop repeated headers/footers and rotated
watermarks -> reading order (column gutter detection) -> figures/tables (embedded images + vector-drawing clusters +
detected tables, cropped from the page) -> question/option grammar constrained by numbering sequence -> records.

Pages without a usable text layer are OCR'd (adapters/ocr.py, Tesseract) and then read like native pages;
they are listed in raw["scanned_pages"] and their questions carry an `ocr` confidence signal.
"""
import hashlib, re, statistics, unicodedata
from collections import Counter
from pathlib import Path

import pymupdf

from .. import record as R
from . import answer_key, ocr

NAME, VERSION = "pdf_native", "pdf_native/0.1.0"
DPI = 150  # crop resolution; the site keeps images <= 200 KB
PAD = 4    # pt of whitespace kept around a crop: cutting a diagram is worse than a little margin

SUP = dict(zip("0123456789+-−=()nia", "⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁻⁼⁽⁾ⁿⁱᵃ"))
SUB = dict(zip("0123456789+-−=()", "₀₁₂₃₄₅₆₇₈₉₊₋₋₌₍₎"))

Q_PREFIXED = re.compile(r"^(?:Q(?:uestion)?\s*\.?\s*(?:No\.?\s*)?)0*(\d{1,3})\s*[.):]?(?:\s+|$)(.*)$", re.I)
Q_BARE = re.compile(r"^0*(\d{1,3})\s*[.)]\s+(.*)$")
SECTION = re.compile(r"^(?:section|part)\b|carr(?:y|ies)\s+\w+\s+marks?|^Q\.?\s*\d+\s*[–—-]\s*Q?\.?\s*\d+", re.I)
HINTS = [("msq", re.compile(r"\bMSQ\b|multiple select|one or more (?:than one )?(?:correct|option)", re.I)),
         ("nat", re.compile(r"\bNAT\b|numerical answer|integer (?:type|answer)", re.I)),
         ("mcq", re.compile(r"\bMCQ\b|multiple choice", re.I))]
OPTION_LABEL_SETS = ["ABCDEFGH", "abcdefgh", "12345678"]
MATH_FONT = re.compile(r"math|symbol|mt ?extra|cmsy|cmmi|cmex|stix", re.I)


def _script(s):
    return "hi" if sum("ऀ" <= ch <= "ॿ" for ch in s) > len(s) * 0.3 else "en"


def _clean(s):
    return re.sub(r"[ \t]+", " ", unicodedata.normalize("NFKC", s).replace(" ", " ")).strip()


def _fmt(text, kind):
    m = SUP if kind == "sup" else SUB
    t = text.strip()
    if t and all(c in m for c in t):
        return "".join(m[c] for c in t)
    return f"^{{{t}}}" if kind == "sup" else f"_{{{t}}}"


# ---------------------------------------------------------------- layout: rows
def page_rows(page, pno):
    """Text rows of a page: lines sharing a baseline merged left->right, with span styles kept for later signals."""
    lines = []
    for b in page.get_text("dict", flags=pymupdf.TEXT_PRESERVE_LIGATURES | pymupdf.TEXT_MEDIABOX_CLIP)["blocks"]:
        for ln in b.get("lines", []):
            spans = [s for s in ln["spans"] if s["text"].strip()]
            if not spans:
                continue
            rotated = abs(ln["dir"][1]) > 0.05
            lines.append({"bbox": list(ln["bbox"]), "spans": spans, "rotated": rotated})
    lines.sort(key=lambda l: (round(l["bbox"][1]), l["bbox"][0]))
    rows = []
    for ln in lines:
        y0, y1 = ln["bbox"][1], ln["bbox"][3]
        for r in reversed(rows[-6:]):
            ov = min(y1, r["bbox"][3]) - max(y0, r["bbox"][1])
            if ov > 0.5 * min(y1 - y0, r["bbox"][3] - r["bbox"][1]) and ln["rotated"] == r["rotated"]:
                r["lines"].append(ln)
                r["bbox"] = [min(r["bbox"][0], ln["bbox"][0]), min(r["bbox"][1], y0), max(r["bbox"][2], ln["bbox"][2]), max(r["bbox"][3], y1)]
                break
        else:
            rows.append({"page": pno, "bbox": list(ln["bbox"]), "lines": [ln], "rotated": ln["rotated"]})
    out = []
    for r in rows:
        # split a row where two lines are far apart horizontally (two columns on one baseline)
        segs, cur = [], []
        for ln in sorted(r["lines"], key=lambda l: l["bbox"][0]):
            if cur and ln["bbox"][0] - max(l["bbox"][2] for l in cur) > 40:
                segs.append(cur)
                cur = []
            cur.append(ln)
        segs.append(cur)
        for seg in segs:
            out.append(_row(seg, pno, r["rotated"]))
    return out


def _row(lines, pno, rotated):
    spans, seen = [], set()
    for s in sorted((s for l in lines for s in l["spans"]), key=lambda s: s["bbox"][0]):
        k = (s["text"], round(s["bbox"][0]), round(s["bbox"][1]))
        if k not in seen:  # fake bold: the same span printed twice at the same spot
            seen.add(k)
            spans.append(s)
    main = statistics.median(s["size"] for s in spans) if spans else 10
    base = statistics.median(s["origin"][1] for s in spans if s["size"] >= main * 0.9) if spans else 0
    text, last_x, math, colors, bold = "", None, False, Counter(), 0
    for s in spans:
        t = unicodedata.normalize("NFKC", s["text"])  # math italics 𝑁 -> N, ligatures, full-width digits
        if s["size"] < main * 0.85 and t.strip():
            kind = "sup" if s["origin"][1] < base - main * 0.15 else "sub" if s["origin"][1] > base + main * 0.1 else None
            if kind:
                t = _fmt(t, kind)
        elif s["flags"] & 1 and t.strip():  # PyMuPDF superscript flag
            t = _fmt(t, "sup")
        if last_x is not None and s["bbox"][0] - last_x > main * 0.2 and not text.endswith(" ") and not t.startswith((" ", "^", "_")) \
                and not (t and t[0] in "".join(SUP.values()) + "".join(SUB.values())):
            text += " "
        text += t
        last_x = s["bbox"][2]
        math |= bool(MATH_FONT.search(s["font"]))
        colors[s["color"]] += len(t.strip())
        bold += len(t.strip()) if s["flags"] & 16 else 0
    x0 = min(l["bbox"][0] for l in lines)
    return {"page": pno, "bbox": [round(x0, 1), round(min(l["bbox"][1] for l in lines), 1),
                                  round(max(l["bbox"][2] for l in lines), 1), round(max(l["bbox"][3] for l in lines), 1)],
            "text": _clean(text), "size": round(main, 1), "math_font": math, "rotated": rotated,
            "color": colors.most_common(1)[0][0] if colors else 0, "bold": bold > 0.6 * sum(colors.values())}


# ---------------------------------------------------------------- layout: boilerplate + order
def drop_boilerplate(pages, heights):
    """Headers/footers: rows in the top/bottom 10% band that either repeat (digits masked, so 'Page 3 of 76' repeats)
    on >= 3 pages, or sit on a header/footer baseline used by >= 40% of pages (section-specific running titles like
    'Botany (XL-R)'). Question/option markers are never dropped. Rotated rows (diagonal watermarks) are dropped."""
    n = len(pages)
    key = lambda r: re.sub(r"\d+", "#", R.norm_text(r["text"]) or r["text"])
    band = lambda r: r["bbox"][1] < heights[r["page"] - 1] * 0.1 or r["bbox"][3] > heights[r["page"] - 1] * 0.9
    marker = lambda r: bool(Q_PREFIXED.match(r["text"]) and re.match(r"^Q", r["text"], re.I)) or bool(OPT.match(r["text"]))
    seen = Counter(k for rows in pages for k in {key(r) for r in rows if band(r)})
    lines = Counter(y for rows in pages for y in {round(r["bbox"][1] / 3) for r in rows if band(r)})
    header_y = {y for y, c in lines.items() if n >= 3 and c >= n * 0.4}
    dropped = []
    for rows in pages:
        keep = []
        for r in rows:
            boiler = band(r) and not marker(r) and (seen[key(r)] >= 3 or round(r["bbox"][1] / 3) in header_y
                                                    or re.fullmatch(r"(page\s*)?\d+(\s*(of|/)\s*\d+)?", r["text"], re.I))
            if r["rotated"] or boiler:
                dropped.append(r["text"])
            else:
                keep.append(r)
        rows[:] = keep
    return dropped


def gutter(rows, width):
    """x of a column gutter (two-column page) or None."""
    body = [r for r in rows if r["bbox"][2] - r["bbox"][0] < width * 0.9]
    if len(body) < 6:
        return None
    best = None
    for x in range(int(width * 0.3), int(width * 0.7), 2):
        cross = sum(r["bbox"][0] < x < r["bbox"][2] for r in rows)
        left = sum(r["bbox"][2] <= x for r in rows)
        right = sum(r["bbox"][0] >= x for r in rows)
        if left >= 3 and right >= 3 and (best is None or cross < best[0]):
            best = (cross, x, right)
    # ponytail: one gutter per page; 3-column layouts would need recursive splitting
    if best and best[0] <= 0.08 * len(rows) and best[2] >= 0.2 * len(rows):
        return best[1]
    return None


def reading_order(items, g):
    """Items (rows/figures) of one page -> reading order. Full-width items split the page into bands; within a band
    the left column is read before the right one."""
    if g is None:
        return sorted(items, key=lambda it: (it["bbox"][1], it["bbox"][0]))
    full = sorted(it["bbox"][1] for it in items if it["bbox"][0] < g < it["bbox"][2])
    def k(it):
        y = it["bbox"][1]
        bnd = sum(f < y for f in full)
        spans = it["bbox"][0] < g < it["bbox"][2]
        col = 0 if spans or (it["bbox"][0] + it["bbox"][2]) / 2 < g else 1
        return (bnd, 0 if spans else 1, col, y, it["bbox"][0])
    return sorted(items, key=k)


# ---------------------------------------------------------------- figures + tables
def _rect(r):
    return pymupdf.Rect(r)


def figure_boxes(page, repeated_xrefs):
    W, H = page.rect.width, page.rect.height
    big = lambda r: r.width > W * 0.6 and r.height > H * 0.6
    boxes, glyphs = [], []
    for info in page.get_image_info(xrefs=True):
        r = _rect(info["bbox"]) & page.rect
        if r.is_empty or big(r) or info.get("xref") in repeated_xrefs:
            continue
        # tiny images are often glyphs of a structure/equation typeset as pictures: cluster them like strokes
        (glyphs if r.width < 12 or r.height < 12 else boxes).append(r)
    boxes = [[r, "image"] for r in boxes]
    # page layout: rectangle-only paths (question cells, frames, answer boxes) spanning half the page
    layout = lambda d: all(i[0] == "re" for i in d["items"]) and (d["rect"].width > W * 0.5 or d["rect"].height > H * 0.5)
    draws = [d["rect"] for d in page.get_drawings() if not big(d["rect"]) and not layout(d)]
    # glyph images of one equation/structure sit up to ~20 pt apart (chemistry typesetting): group them first
    gl = []
    for g in sorted(glyphs, key=lambda r: (r.y0, r.x0)):
        i = next((i for i, c in enumerate(gl) if c.x0 - 20 <= g.x1 and g.x0 - 20 <= c.x1 and c.y0 - 12 <= g.y1 and g.y0 - 12 <= c.y1), None)
        if i is None:
            gl.append(pymupdf.Rect(g))
        else:
            gl[i] = gl[i] | g
    for _ in range(3):  # groups that grew into each other
        merged = []
        for c in gl:
            i = next((i for i, m in enumerate(merged) if m.x0 - 20 <= c.x1 and c.x0 - 20 <= m.x1 and m.y0 - 12 <= c.y1 and c.y0 - 12 <= m.y1), None)
            if i is None:
                merged.append(c)
            else:
                merged[i] = merged[i] | c
        gl = merged
    glyph_groups = gl
    seeds = [r for r in draws if r.width > 3 and r.height > 3] + glyph_groups
    # grow: merge seeds and strokes that touch (6 pt tolerance). Thin strokes (table rules, bonds drawn as lines)
    # join a cluster but never start one, so answer grids and table borders alone are not figures.
    near = lambda a, b: a.x0 - 6 <= b.x1 and b.x0 - 6 <= a.x1 and a.y0 - 6 <= b.y1 and b.y0 - 6 <= a.y1
    clusters = [pymupdf.Rect(s) for s in seeds]
    # thin strokes join clusters, except page-long rules/frames, which would chain the whole page into one "figure"
    pending = [d for d in draws if not (d.width > 3 and d.height > 3) and d.width < W * 0.5 and d.height < H * 0.5]
    changed = True
    while changed:
        changed = False
        out = []
        for c in clusters:  # note: Rect |= returns a new Rect, so write back by index
            i = next((i for i, o in enumerate(out) if near(o, c)), None)
            if i is None:
                out.append(c)
            else:
                out[i] = out[i] | c
                changed = True
        rest = []
        for d in pending:
            i = next((i for i, c in enumerate(out) if near(c, d)), None)
            if i is None:
                rest.append(d)
            else:
                out[i] = out[i] | d  # each stroke is absorbed once, so the loop always terminates
                changed = True
        clusters, pending = out, rest
    # a figure is >= 20x20 pt, or a one-line equation made of glyph images (wide, >= 8 pt tall)
    boxes += [[c, "drawing"] for c in clusters if (c.width >= 20 and c.height >= 20 and c.width * c.height >= 600)
              or any(g in c for g in glyph_groups)]  # glyph pieces of any size: size-checked after line merging
    # merge images with overlapping drawing clusters (labels/arrows drawn over a raster)
    merged = []
    for r, kind in sorted(boxes, key=lambda b: -b[0].get_area()):
        for m in merged:
            if (m[0] + (-4, -4, 4, 4)).intersects(r):
                m[0] = m[0] | r
                break
        else:
            merged.append([pymupdf.Rect(r), kind])
    # pieces of one scheme on the same line (reactant -> arrow -> product) become one crop
    out = [m[0] for m in merged]
    changed = True
    while changed:
        changed = False
        for i, a in enumerate(out):
            j = next((j for j, b in enumerate(out) if j != i and min(a.y1, b.y1) - max(a.y0, b.y0) > 0.3 * min(a.height, b.height)
                      and max(a.x0, b.x0) - min(a.x1, b.x1) < 30), None)
            if j is not None:
                out[i] = a | out[j]
                del out[j]
                changed = True
                break
    return [r for r in out if r.width >= 20 and r.height >= 8]


def table_boxes(page):
    try:
        return [pymupdf.Rect(t.bbox) for t in page.find_tables().tables]
    except Exception:  # table finder is best-effort; a failure must not drop the page
        return []


def crop(page, rect, path):
    clip = (rect + (-PAD, -PAD, PAD, PAD)) & page.rect
    pix = page.get_pixmap(clip=clip, dpi=DPI)
    path.parent.mkdir(parents=True, exist_ok=True)
    pix.save(path)
    return [round(v, 1) for v in clip], hashlib.sha256(path.read_bytes()).hexdigest()


# ---------------------------------------------------------------- grammar
def _label_set(label):
    for s in OPTION_LABEL_SETS:
        if label in s:
            return s
    return None


OPT = re.compile(r"^\(\s*([A-Ha-h1-8])\s*\)\s*(.*)$|^([A-Ha-h])\s*[.)]\s+(.*)$|^([A-Ha-h])\s*[.)]\s*$")


def match_option(text, expect):
    """(label, rest) if text starts with the expected option label, else None. expect: next label or None (any first)."""
    m = OPT.match(text)
    if not m:
        return None
    lab = m[1] or m[3] or m[5]
    rest = (m[2] if m[1] else m[4] if m[3] else "") or ""
    s = _label_set(lab)
    if s is None or (expect is None and lab != s[0]) or (expect is not None and lab != expect):
        return None
    if lab.isdigit() and not m[1]:
        return None  # bare "1." is a question number, only "(1)" is an option
    return lab, rest


def split_inline_options(text, first):
    """'(A) 2 (B) 2.5 (C) 3' -> ['(A) 2', '(B) 2.5', '(C) 3'] when the labels follow in order."""
    s = _label_set(first)
    parts, rest, i = [], text, s.index(first) + 1
    while i < len(s):
        nxt = s[i]
        m = re.search(rf"\s(\(\s*{re.escape(nxt)}\s*\)|{re.escape(nxt)}[.)])\s", rest) if not nxt.isdigit() else \
            re.search(rf"\s(\(\s*{nxt}\s*\))\s", rest)
        if not m:
            break
        parts.append(rest[:m.start()].strip())
        rest = rest[m.start():].strip()
        i += 1
    return parts + [rest]


def segment(stream, prefer_prefixed):
    """stream: rows and figure items in reading order -> list of question dicts (number, parts, options, figs, ...)."""
    qs, cur, hint, expect_n, orphans = [], None, None, None, []
    Q = Q_PREFIXED if prefer_prefixed else Q_BARE

    def new_q(n, rest, it, gap):
        return {"number": n, "stem": [(rest, it)] if rest else [], "options": [], "figs": [], "hint": hint,
                "rows": [it], "gap": gap, "marker_x": it["bbox"][0], "pages": {it["page"]}, "orphans": 0}

    for it in stream:
        if it.get("fig"):
            if cur is None:
                orphans.append(it)
            else:
                cur["figs"].append((it, f"option:{cur['options'][-1]['label']}" if cur["options"] else "stem"))
                cur["pages"].add(it["page"])
            continue
        t = it["text"]
        if SECTION.search(t) and len(t) < 160:
            for typ, rx in HINTS:
                if rx.search(t) and (qs or cur is not None):  # instruction pages list every type: ignore them
                    hint = typ
                    break
            if cur is not None and cur["options"]:
                qs.append(cur)
                cur = None
            continue
        m = Q.match(t)
        if m:
            n = int(m[1])
            ok = expect_n is None or n == expect_n or n == expect_n + 1 or (n == 1 and expect_n and expect_n > 5)
            if ok and not (cur is not None and not cur["options"] and not cur["stem"] and n == cur["number"]):
                if cur is not None:
                    qs.append(cur)
                cur = new_q(n, m[2].strip(), it, expect_n is not None and n == expect_n + 1)
                expect_n = n + 1
                o = match_option(cur["stem"][0][0], None) if cur["stem"] else None
                if o:  # "Q.5 (A) ..." - stem was an image/blank, options start on the marker line
                    cur["stem"] = []
                    _add_options(cur, t[m.start(2):], it)
                continue
        if cur is None:
            orphans.append(it)
            continue
        cur["rows"].append(it)
        cur["pages"].add(it["page"])
        expect = None
        if cur["options"]:
            s = _label_set(cur["options"][-1]["label"])
            i = s.index(cur["options"][-1]["label"]) + 1
            expect = s[i] if i < len(s) else "~"
        if expect and expect != "~" and "ocr_conf" in it and not match_option(t, expect):
            m = re.match(r"^\(\s*[0-9A-Za-z$&§]\s*\)\s+", t)  # OCR misread the label: "(3)" for "(B)", "(2)" for "(D)"
            restart = re.match(r"^\(\s*[Aa1]\s*\)", t)  # "(A)" again = a new question whose marker was lost, not a slip
            if m and not restart and cur["options"] and not cur["options"][-1]["label"].isdigit():
                t = f"({expect}) " + t[m.end():]
                cur["ocr_label_guess"] = True
        if match_option(t, expect):
            _add_options(cur, t, it)
        elif cur["options"]:
            last = cur["options"][-1]
            if it["bbox"][0] > last["x"] + 3 or it["page"] != last["page"] or abs(it["bbox"][1] - last["y1"]) < it["size"] * 1.6:
                last["parts"].append(t)
                last["y1"] = it["bbox"][3]
            else:
                cur["orphans"] += 1
                orphans.append(it)
        else:
            cur["stem"].append((t, it))
    if cur is not None:
        qs.append(cur)
    return qs, orphans


def _add_options(cur, text, it):
    m0 = OPT.match(text)
    for piece in split_inline_options(text, m0[1] or m0[3] or m0[5]):
        m = OPT.match(piece)
        lab = m[1] or m[3] or m[5]
        rest = (m[2] if m[1] else m[4] if m[3] else "") or ""
        cur["options"].append({"label": lab, "parts": [rest] if rest else [], "x": it["bbox"][0], "y1": it["bbox"][3],
                               "page": it["page"], "row": it})


# ---------------------------------------------------------------- adapter entry
def extract(job, out_dir):
    pdf = Path(job["input"])
    doc = pymupdf.open(pdf)
    xref_pages = Counter(x for p in doc for x in {i[0] for i in p.get_images()})
    repeated = {x for x, c in xref_pages.items() if c >= max(3, len(doc) * 0.4)}
    pages, scanned, work, words, langs = [], [], [], {}, {}
    for pno, page in enumerate(doc):
        rows = page_rows(page, pno + 1)
        if job.get("force_ocr") or needs_ocr(page, rows):
            # scanned / garbled page: OCR it into an upright page with a text layer and read that page instead
            odoc, words[pno + 1], langs[pno + 1] = ocr.ocr_page(page, job.get("lang"))
            page = odoc[0]
            rows = page_rows(page, pno + 1)
            ocr.row_confidence(rows, words[pno + 1])
            # rows Tesseract barely believes (< 40) are watermarks, stamps, logos and diagram strokes read as letters:
            # as text they only invent columns and junk; their ink still reaches the crops
            rows = [r for r in rows if r["ocr_conf"] >= 40]
            for r in rows:  # typical OCR slips: "Q.15" read as "0.15" / "O.15"; answer-box border read as "|"
                r["text"] = re.sub(r"^[0OoQ]\s?[.,]\s?(\d{1,3})(?=\s)", r"Q.\1", r["text"])
                r["text"] = re.sub(r"^(\(\s*[A-Da-d1-4]\s*\))\s*[|\]\[]\s*", r"\1 ", r["text"])
            scanned.append(pno + 1)
        work.append(page)
        pages.append(rows)
    heights = [p.rect.height for p in work]
    dropped = drop_boilerplate(pages, heights)
    marker_counts = Counter("prefixed" if Q_PREFIXED.match(r["text"]) and re.match(r"^Q", r["text"], re.I) else "bare" if Q_BARE.match(r["text"]) else None
                            for rows in pages for r in rows)
    prefer_prefixed = marker_counts["prefixed"] >= 5

    stream, raw_pages, figs_by_page = [], [], {}
    for pno, page in enumerate(work):
        rows = pages[pno]
        tabs = table_boxes(page) if pno + 1 not in words else []
        is_marker = lambda r: bool((Q_PREFIXED if prefer_prefixed else Q_BARE).match(r["text"])) or bool(OPT.match(r["text"]))
        # a detected "table" that holds question/option markers is page layout, not content
        tabs = [t for t in tabs if not any(is_marker(r) and _rect(r["bbox"]).intersects(t) for r in rows)]
        qmark = lambda r: bool((Q_PREFIXED if prefer_prefixed else Q_BARE).match(r["text"]))
        # a "figure" holding a question number, or covering half the page, is page layout (frames, answer grids)
        figs = [f for f in (ocr.scan_figures(page, words[pno + 1]) if pno + 1 in words else figure_boxes(page, repeated))
                if f.get_area() < 0.5 * page.rect.get_area() and not any(qmark(r) and _rect(r["bbox"]).intersects(f) for r in rows)]
        figs = [f for f in figs if not any(f in t + (-2, -2, 2, 2) for t in tabs)]
        # stacked pieces of one scheme (a reaction on two lines) -> one crop, unless a question/option label is between them
        changed = True
        while changed:
            changed = False
            for i, a in enumerate(figs):
                for j, b in enumerate(figs):
                    if i == j or not (min(a.x1, b.x1) > max(a.x0, b.x0)) or not (0 <= b.y0 - a.y1 < 20):
                        continue
                    gap = pymupdf.Rect(min(a.x0, b.x0), a.y1, max(a.x1, b.x1), b.y0)
                    if not any(is_marker(r) and _rect(r["bbox"]).intersects(gap + (-200, 0, 200, 0)) for r in rows):
                        figs[i] = a | b
                        del figs[j]
                        changed = True
                        break
                if changed:
                    break
        items = [{"fig": True, "kind": "figure", "page": pno + 1, "bbox": list(f), "rect": f} for f in figs]
        items += [{"fig": True, "kind": "table", "page": pno + 1, "bbox": list(t), "rect": t} for t in tabs]
        inside = lambda r: any(_rect(r["bbox"]) in (f["rect"] + (-2, -2, 2, 2)) for f in items)
        # short rows inside a figure are its labels (kept in the crop); long rows are question text a greedy cluster
        # swallowed - never delete them, keep them as text and mark the figure as overlapping text
        for r in rows:
            r["in_figure"] = inside(r) and not is_marker(r)
        rows = [r for r in rows if not r["in_figure"] or len(r["text"]) > 40]
        g = gutter(rows, page.rect.width)
        stream += reading_order(rows + items, g)
        raw_pages.append({"page": pno + 1, "gutter": g, "ocr": pno + 1 in words,
                          "rows": [{k: r[k] for k in ("bbox", "text", "size", "math_font", "color", "bold", "ocr_conf") if k in r} for r in rows],
                          "figures": [[round(v, 1) for v in f["bbox"]] + [f["kind"]] for f in items]})
        figs_by_page[pno + 1] = page

    qs, orphans = segment(stream, prefer_prefixed)
    key = answer_key.load(job.get("key")) if job.get("key") else {}
    records = build_records(job, qs, key, work, out_dir)
    if scanned:
        eng = ocr.version()
        for r in records:
            pg = set(r["source"]["pages"]) & set(scanned)
            confs = [x[4] for p in pg for x in words[p] if x[4] >= 0]
            r["processing"]["ocr"] = {"engine": eng, "lang": sorted({langs[p] for p in pg}), "pages": sorted(pg),
                                      "confidence": round(sum(confs) / len(confs), 1) if confs else None} if pg else None
    raw = {"adapter": VERSION, "pdf": str(pdf), "pages": raw_pages, "scanned_pages": scanned, "ocr_engine": ocr.version() if scanned else None, "boilerplate": sorted(set(dropped))[:200],
           "orphans": [{"page": o["page"], "text": o.get("text", o.get("kind")), "bbox": [round(v, 1) for v in o["bbox"]]} for o in orphans],
           "key": {str(k): v for k, v in key.items()} if key else None}
    return {"records": records, "raw": raw, "scanned_pages": scanned}


def needs_ocr(page, rows):
    """No real text layer (scan/photo) or a garbled one (unmapped font glyphs) -> OCR the page."""
    text = "".join(r["text"] for r in rows)
    if len(text) < 40:
        return bool(page.get_images()) or bool(page.get_drawings())
    return len(R.GARBLE.findall(text)) > 0.05 * len(text)


def _text_by_lang(parts):
    out = {}
    for t in parts:
        out.setdefault(_script(t), []).append(t)
    return {k: " ".join(v).strip() for k, v in out.items()} or {"en": ""}


def _marked(q):
    """Options printed in a distinct colour (or bold) when the rest are plain = answer marked in the paper."""
    opts = q["options"]
    if len(opts) < 2:
        return None
    base = Counter(r["color"] for _, r in q["stem"]).most_common(1)
    base = base[0][0] if base else 0
    colored = [o["label"] for o in opts if o["row"]["color"] != base and o["row"]["color"] not in (0, 0x231F20)]
    if 0 < len(colored) < len(opts):
        return colored
    bold = [o["label"] for o in opts if o["row"]["bold"]]
    if len(bold) == 1:
        return bold
    return None


def build_records(job, qs, key, doc, out_dir):  # doc: pages (original, or the OCR'd page for scans)
    exam = job.get("exam")
    base = f"{exam}-{job.get('paper') or job.get('year')}" if exam else re.sub(r"[^a-z0-9]+", "-", Path(job["input"]).stem.lower()).strip("-")
    src = {"adapter": NAME, "uri": str(job["input"]), "sha256": job.get("sha256"), "url": job.get("url"), "key_uri": job.get("key"),
           "key_url": job.get("key_url"), "organization": job.get("organization"), "license": job.get("license"),
           "permission": job.get("permission", "unknown"), "notes": None}
    counts = Counter(len(q["options"]) for q in qs if q["options"])
    modal = counts.most_common(1)[0][0] if counts else 0
    xs = statistics.median(q["marker_x"] for q in qs) if qs else 0
    occ, out, ids = Counter(), [], Counter()
    for q in qs:
        occ[q["number"]] += 1
        k = answer_key.lookup(key, q["number"], occ[q["number"]])
        opts = [{"label": o["label"], "text": _text_by_lang(o["parts"]), "assets": []} for o in q["options"]]
        labels = [o["label"] for o in opts]
        typ = q["hint"] or ("mcq" if opts else "nat")
        if not opts and typ in ("mcq", "msq"):
            typ = "nat"
        if opts and typ == "nat":
            typ = "mcq"
        ans, flags, sig = {"value": None, "source": None, "alternatives": [], "dropped": False}, [], {}
        if k is not None and k.get("type"):
            if (k["type"] == "nat") == bool(opts):
                flags.append("KEY_TYPE_MISMATCH")  # key says NAT but paper shows options, or the reverse
            else:
                typ = k["type"]
        if k is not None:
            v, conf = answer_key.to_labels(k, labels, typ)
            if isinstance(v, list) and typ == "mcq" and len(v) > 1:
                typ = "msq"
            if v == "DROPPED":
                ans["dropped"] = True
            elif v is not None:
                ans.update(value=v, source="official_key", alternatives=k.get("alternatives", []))
            sig["answer"] = conf
        marked = _marked(q)
        if marked:
            mv = marked if typ == "msq" else marked[0] if len(marked) == 1 else None
            if mv is not None and ans["value"] is None and not ans["dropped"]:
                ans.update(value=mv, source="marked_in_paper")
                sig["answer"] = 0.9
            elif mv is not None and ans["value"] not in (None, mv):
                flags.append("ANSWER_CONFLICT")
        stem_parts = [t for t, _ in q["stem"]]
        seq = 1.0 if not q["gap"] else 0.7
        sig.update(sequence=seq, marker_x=1.0 if abs(q["marker_x"] - xs) < 15 else 0.85,
                   options=1.0 if (not opts and typ == "nat") or len(opts) == modal else 0.6)
        if any(r.get("math_font") for r in q["rows"]):
            sig["math_text"] = 0.9  # math fonts: text layer may lose layout (fractions, roots); crop kept as check
        if len(q["pages"]) > 1:
            sig["spans_pages"] = 0.97
        if q["orphans"]:
            sig["unassigned_text"] = 0.85
        oc = [r["ocr_conf"] for r in q["rows"] if "ocr_conf" in r]
        if oc:  # OCR'd text: Tesseract word confidence of the weakest row decides
            sig["ocr"] = 1.0 if min(oc) >= 92 else 0.9 if min(oc) >= 80 else 0.7
        if q.get("ocr_label_guess"):
            sig["ocr_label_guess"] = 0.9
        if any(r.get("in_figure") for r in q["rows"]):
            sig["figure_text_overlap"] = 0.85
        starts = {id(o["row"]) for o in q["options"]}
        srows = [r for r in q["rows"] if id(r) not in starts and not Q_PREFIXED.match(r["text"]) and not Q_BARE.match(r["text"])]
        if any(a is not b and a["page"] == b["page"] and a["bbox"][0] < b["bbox"][0] and min(a["bbox"][3], b["bbox"][3]) - max(a["bbox"][1], b["bbox"][1]) > 2
               for a in srows for b in srows):
            sig["tabular_text"] = 0.9  # cells side by side (match-the-columns, data tables): text order is a guess
        qid = f"{base}-q{q['number']:02d}"
        ids[qid] += 1
        if ids[qid] > 1:
            qid += f"-{ids[qid]}"
        assets = []
        for i, (f, part) in enumerate(q["figs"], 1):
            rel = Path("assets") / f"{qid}-{f['kind']}{i}.png"
            bbox, digest = crop(doc[f["page"] - 1], f["rect"], out_dir / rel)
            assets.append({"kind": f["kind"], "part": part, "path": rel.as_posix(), "page": f["page"], "bbox": bbox, "sha256": digest})
        rec = R.record(id=qid, stem=_text_by_lang(stem_parts), options=opts, type=typ, number=q["number"],
                       exam={"id": exam, "year": job.get("year"), "paper": job.get("paper"), "section": None} if exam else None,
                       answer=ans, assets=assets, source={**src, "pages": sorted(q["pages"])}, adapter_version=VERSION, signals=sig,
                       raw={"rows": [[r["page"]] + r["bbox"] + [r["text"]] for r in q["rows"]]})
        rec["review"]["flags"] = flags
        out.append(rec)
    # key alignment: if many questions disagree with their key entry's type, or the key covers too few questions,
    # the key is probably for another paper/session or shifted - trust none of its answers
    keyed = [r for r in out if r["answer"]["source"] == "official_key"]
    bad = sum("KEY_TYPE_MISMATCH" in r["review"]["flags"] for r in out)
    if key and (bad > 0.1 * max(len(keyed), 1) or len(keyed) + sum(r["answer"]["dropped"] for r in out) < 0.9 * len(out)):
        for r in out:
            if r["answer"]["source"] == "official_key":
                r["review"]["flags"].append("KEY_ALIGNMENT_SUSPECT")
    return out
