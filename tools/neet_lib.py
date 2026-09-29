"""NEET UG: split an Aakash "Questions & Answers" PDF (text layer) into questions.

Per question: number, section/subject (from the PHYSICS/CHEMISTRY/BOTANY/ZOOLOGY + SECTION-A/B headers), Answer (k),
the page pieces it occupies, the flattened text-layer text (used only to CROSS-CHECK the OCR reading; the text layer
drops roots/fraction bars) and figure regions from the PDF's own vector/image geometry.
"""
import re
from collections import Counter
import pymupdf

# printed section header -> (subject, group). NTA has THREE subjects; Botany/Zoology are only section groups (older papers mix them inside Biology).
SUBJ = {"PHYSICS": ("phy", "phy"), "CHEMISTRY": ("chem", "chem"), "BOTANY": ("bio", "bot"), "ZOOLOGY": ("bio", "zoo"), "BIOLOGY": ("bio", "bio")}
HEAD_Y = 50   # page header ("NEET (UG)-yyyy (Code-..)") ends above this
DPI = 170
OPT = re.compile(r"\(([1-4])\)")


def _lines(doc):
    for pn, p in enumerate(doc):
        for b in p.get_text("dict")["blocks"]:
            for l in b.get("lines", []):
                t = "".join(s["text"] for s in l["spans"]).strip()
                if t:
                    yield pn, l["bbox"], t


def parse(pdf, first_page=1, plan=None, cols=1, colx=297):
    """-> (doc, questions). Subject/section from the printed headers; `plan` = [(first, last, subject, section|None)] where a paper prints none
    (official block structure: verify it with verify_blocks before trusting it). Question numbers must come in sequence 1..n."""
    doc = pymupdf.open(pdf)
    qs, cur, subj, grp, sec, want = [], None, None, None, None, 1
    col = lambda bb: int(cols == 2 and bb[0] > colx)  # two-column papers: left column first, then right
    lim = 90 if cols == 1 else 60  # left margin of the question number, in the column
    for pn, bb, t in sorted(_lines(doc), key=lambda r: (r[0], col(r[1]), round(r[1][1]), r[1][0])):  # reading order
        if pn < first_page:
            continue
        if t.upper() in SUBJ and len(t) < 12:
            subj, grp = SUBJ[t.upper()]
        elif re.fullmatch(r"SECTION\s*[-–]\s*([AB])", t.upper()):
            sec = t[-1].upper()
        elif cur is None and (bb[0] - colx * col(bb)) < lim and re.match(rf"{want}\s*\.(?!\d)|{want}\s+[A-Z]", t):
            n = want
            if plan:
                subj, sec = next((s_, c_) for a_, b_, s_, c_ in plan if a_ <= n <= b_)
                grp = subj
            cur = {"number": n, "subject": subj, "group": grp, "sec": sec, "start": (pn, bb[1], col(bb)), "end": None, "key": None, "cols": cols, "colx": colx}
        elif cur and t.startswith("Answer (") and (bb[0] - colx * col(bb)) < 110:
            cur.update(key=re.match(r"Answer \(([^)]*)\)", t).group(1), end=(pn, bb[1], col(bb)))  # top of the Answer line: the crop stops above it (the key must not be in the image)
            qs.append(cur)
            cur, want = None, want + 1
    return doc, qs


HDR = re.compile(r"^Section\s*[-–]\s*([AB])\s*\((Physics|Chemistry|Biology\s*:\s*Botany|Biology\s*:\s*Zoology)\)", re.I)


def parse_nta(pdf, pages, cols=2):
    """NTA original booklet (no answers inline): "Section - A (Physics)" headers, numbers at the left margin of a column, a question ends at the
    next question or the next section header. pages = (first, last+1) of the booklet inside the file. Same question dicts as parse() with key None."""
    doc = pymupdf.open(pdf)
    col = lambda bb: int(cols == 2 and bb[0] > 297)
    qs, cur, subj, grp, sec, want = [], None, None, None, None, 1
    lines = [(pn, bb, t) for pn, bb, t in _lines(doc) if pages[0] <= pn < pages[1]]
    for pn, bb, t in sorted(lines, key=lambda r: (r[0], col(r[1]), round(r[1][1]), r[1][0])):
        m = HDR.match(t)
        if m:
            if cur:  # the previous question stops above the header
                cur["end"] = (pn, bb[1] - 2, col(bb))
                qs.append(cur)
                cur = None
            sec = m[1].upper()
            w = re.sub(r"\s+", "", m[2]).lower()
            subj, grp = ("phy", "phy") if w == "physics" else ("chem", "chem") if w == "chemistry" else ("bio", "bot" if "botany" in w else "zoo")
        elif subj and (bb[0] - 297 * col(bb)) < 60 and re.match(rf"{want}\s*\.(?!\d)", t):
            if cur:
                cur["end"] = (pn, bb[1] - 2, col(bb))
                qs.append(cur)
            cur = {"number": want, "subject": subj, "group": grp, "sec": sec, "start": (pn, bb[1], col(bb)), "end": None, "key": None, "cols": cols}
            want += 1
    if cur:  # the last question ends at its last text line, before "Space For Rough Work" / the page footer
        last = None
        for pn, bb, t in sorted(lines, key=lambda r: (r[0], col(r[1]), round(r[1][1]), r[1][0])):
            if (pn, col(bb), bb[1]) <= (cur["start"][0], cur["start"][2], cur["start"][1]):
                continue
            if re.search(r"(?i)rough\s*work|^M\d$|^\d{1,2}$", t):
                if re.search(r"(?i)rough", t):
                    break
                continue
            last = (pn, bb[3] + 3, col(bb))
        cur["end"] = last or (pages[1] - 1, doc[pages[1] - 1].rect.height - 20, cols - 1)
        qs.append(cur)
    return doc, qs


def pieces(doc, q):
    """[(page, Rect)] the question occupies (start line .. its Answer line); two-column papers: one piece per column."""
    (p0, y0, c0), (p1, y1, c1) = q["start"], q["end"]
    seq = [(pn, c) for pn in range(p0, p1 + 1) for c in range(q["cols"]) if (pn, c) >= (p0, c0) and (pn, c) <= (p1, c1)]
    out = []
    for i, (pn, c) in enumerate(seq):
        W, H = doc[pn].rect.width, doc[pn].rect.height
        cx = q.get("colx", 297)
        x0, x1 = (25, cx) if q["cols"] == 2 and c == 0 else (cx, W - 25) if q["cols"] == 2 else (30, W - 30)
        r = pymupdf.Rect(x0, y0 - 4 if i == 0 else HEAD_Y, x1, y1 - 1 if i == len(seq) - 1 else H - 20)
        if r.height >= 6:  # a start line at the very bottom of a column leaves no room
            out.append((pn, r))
    return out


def render(doc, q, dest):
    """One PNG for the whole question (pieces of a question that crosses a page are stacked)."""
    ps = pieces(doc, q)
    if len(ps) == 1:
        pn, r = ps[0]
        doc[pn].get_pixmap(dpi=DPI, clip=r).save(dest)  # RGB: tools/jee_text.py reads only RGB/RGBA PNGs
        return
    out = pymupdf.open()
    page = out.new_page(width=ps[0][1].width, height=sum(r.height for _, r in ps))
    y = 0
    for pn, r in ps:
        page.show_pdf_page(pymupdf.Rect(0, y, r.width, y + r.height), doc, pn, clip=r)
        y += r.height
    page.get_pixmap(dpi=DPI).save(dest)


def text_of(doc, q):
    """Flattened text-layer text of the question (number and Answer line removed)."""
    t = " ".join(doc[pn].get_text("text", clip=r) for pn, r in pieces(doc, q))
    t = re.sub(r"Answer \([^)]*\)", " ", t)
    return re.sub(r"\s+", " ", re.sub(r"^\s*\d{1,3}\.", "", t.strip())).strip()


# ---------------------------------------------------------------- figures from PDF geometry
def _cluster(rects, gx, gy=None):
    """Merge rectangles closer than gx (horizontally) and gy (vertically) points."""
    gy = gx if gy is None else gy
    rs = [pymupdf.Rect(r) for r in rects]
    merged = True
    while merged:
        merged = False
        for i in range(len(rs)):
            for j in range(i + 1, len(rs)):
                a, b = rs[i], rs[j]
                if a.x0 - gx <= b.x1 and b.x0 - gx <= a.x1 and a.y0 - gy <= b.y1 and b.y0 - gy <= a.y1:
                    rs[i] = a | b
                    del rs[j]
                    merged = True
                    break
            if merged:
                break
    return rs


_GFX = {}


def graphics_only(pdf):
    """A copy of the PDF with every text run removed (redaction, images/vector art kept): what is left is figures, rules, watermark."""
    if pdf not in _GFX:
        g = pymupdf.open(pdf)
        for p in g:
            for w in p.get_text("words"):
                p.add_redact_annot(pymupdf.Rect(w[:4]))
            p.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE, graphics=pymupdf.PDF_REDACT_LINE_ART_NONE)
        _GFX[pdf] = g
    return _GFX[pdf]


def _blobs(pm, ink=170, cell=3):
    """Connected dark blobs of a gray pixmap on a coarse grid -> Rects in pixels."""
    W, H, sp = pm.width, pm.height, pm.samples
    GW, GH = W // cell + 1, H // cell + 1
    mask = [[False] * GW for _ in range(GH)]
    for y in range(H):
        row = sp[y * W:(y + 1) * W]
        m = mask[y // cell]
        for x in range(W):
            if row[x] < ink:
                m[x // cell] = True
    seen, out = set(), []
    for gy in range(GH):
        for gx in range(GW):
            if mask[gy][gx] and (gy, gx) not in seen:
                st, cs = [(gy, gx)], []
                seen.add((gy, gx))
                while st:
                    y, x = st.pop()
                    cs.append((y, x))
                    for dy in (-1, 0, 1):
                        for dx in (-1, 0, 1):
                            n = (y + dy, x + dx)
                            if 0 <= n[0] < GH and 0 <= n[1] < GW and mask[n[0]][n[1]] and n not in seen:
                                seen.add(n)
                                st.append(n)
                ys, xs = [c[0] for c in cs], [c[1] for c in cs]
                out.append(pymupdf.Rect(min(xs) * cell, min(ys) * cell, (max(xs) + 1) * cell, (max(ys) + 1) * cell))
    return out


def figures(pdf, doc, q, gap=7, small=40, min_h=20):
    """Figure boxes of a question. -> [{"part": "stem"|"option k", "box": [x0,y0,x1,y1] px in the question image, "kind": "figure"|"table"|"small"}].
    Blobs of dark ink in the text-free rendering (so prose can never be inside a box), merged when closer than `gap` pt, per stem/option
    part so panels never merge across options. Thin things (rules, fraction bars: < 12 pt tall) are dropped; a cluster with much text
    (from the text layer) inside is a ruled table (kind table: read as text); < `small` pt tall = maybe a fraction/root expression (kind small: look).
    Short label words next to a drawing (A, B, axis names, 30, Isothermal) join it. The pale page watermark is below the ink threshold."""
    g, ps = graphics_only(pdf), pieces(doc, q)
    s, off, out = DPI / 72, 0.0, []
    Z = 2  # render scale (px per pt) for blob finding
    for pn, r in ps:
        pm = g[pn].get_pixmap(matrix=pymupdf.Matrix(Z, Z), clip=r, colorspace=pymupdf.csGRAY)
        rects = [pymupdf.Rect(b.x0 / Z + r.x0, b.y0 / Z + r.y0, b.x1 / Z + r.x0, b.y1 / Z + r.y0) for b in _blobs(pm)]
        labels = []  # option labels "(1)".."(4)"
        for b in doc[pn].get_text("dict", clip=r)["blocks"]:
            for l in b.get("lines", []):
                m = OPT.match("".join(sp["text"] for sp in l["spans"]).strip())
                if m:
                    labels.append((pymupdf.Rect(l["bbox"]), m.group(1)))
        first = min([l[0].y0 for l in labels] or [1e9])

        def part_of(c):
            if not labels or c.y1 <= first + 4:
                return "stem"
            mid = lambda r: (r.y0 + r.y1) / 2
            on = [l for l in labels if c.y0 - 4 <= mid(l[0]) <= c.y1 + 4 and l[0].x0 <= c.x0 + 6]  # option labels on the figure's rows, to its left
            if on:  # the label nearest to the left (same column), then the one level with the figure's centre
                cy = (c.y0 + c.y1) / 2
                return "option " + min(on, key=lambda l: (round((c.x0 - l[0].x0) / 60), abs(mid(l[0]) - cy)))[1]
            near = [l for l in labels if l[0].y0 <= c.y1]
            return "option " + min(near or labels, key=lambda l: (l[0].x0 - c.x0) ** 2 + (l[0].y0 - c.y0) ** 2)[1]

        groups = {}
        for x in rects:
            if x.width * x.height > 4:  # specks
                groups.setdefault(part_of(x), []).append(x)
        words = doc[pn].get_text("words", clip=r)
        gxy = lambda part: (40, 16) if part == "stem" else (gap, gap)  # stem drawings side by side / stacked (panels a b c, reaction schemes) are one figure
        cls = {part: [c for c in _cluster(rs, *gxy(part)) if min(c.width, c.height) >= 5 and c.height >= min_h] for part, rs in groups.items()}  # size test on the DRAWING (before label words are attached)
        gdist = lambda a_, b_: max(a_.x0 - b_.x1, b_.x0 - a_.x1, 0) ** 2 + max(a_.y0 - b_.y1, b_.y0 - a_.y1, 0) ** 2
        cls = {pt: cl for pt, cl in cls.items() if cl}
        for _ in range(3):  # label words next to a drawing (not part of a prose line) join the NEAREST drawing over all parts; that can bridge two clusters
            allc = [(pt, i) for pt, cl in cls.items() for i in range(len(cl))]
            for w in words:
                wr = pymupdf.Rect(w[:4])
                line = [v for v in words if abs((v[1] + v[3]) / 2 - (w[1] + w[3]) / 2) < 3 and abs(v[0] - w[0]) < 160]
                if len(line) > 3 or not allc:
                    continue
                pt, i = min(allc, key=lambda pi: gdist(wr, cls[pi[0]][pi[1]]))
                if gdist(wr, cls[pt][i]) <= gap * gap:
                    cls[pt][i] |= wr
            cls = {pt: _cluster(cl, *gxy(pt)) for pt, cl in cls.items()}
        for part, cl in cls.items():
            for c in cl:
                inside = [w for w in words if pymupdf.Rect(w[:4]).intersects(c) and len(w[4]) > 3]
                kind = "table" if len(inside) >= 6 else "figure" if c.height >= small else "small"
                box = [(c.x0 - r.x0) * s - 3, (c.y0 - r.y0 + off) * s - 3, (c.x1 - r.x0) * s + 3, (c.y1 - r.y0 + off) * s + 3]
                out.append({"part": part, "kind": kind, "box": [round(v) for v in box]})
        off += r.height
    # a bond stub / label drawing (e.g. the OH above a ring) that the part rule put in another part than the structure it touches belongs to that structure
    big = [f for f in out if f["kind"] == "figure"]
    res = []
    for f in out:
        if f["kind"] == "small":
            b = f["box"]
            g = next((g for g in big if g["part"] != f["part"] and b[0] - 12 <= g["box"][2] and g["box"][0] - 12 <= b[2] and b[1] - 12 <= g["box"][3] and g["box"][1] - 12 <= b[3]), None)
            if g:
                g["box"] = [min(g["box"][0], b[0]), min(g["box"][1], b[1]), max(g["box"][2], b[2]), max(g["box"][3], b[3])]
                continue
        res.append(f)
    # everything drawn inside one option is one picture (three symbols of a pedigree option, two rings joined by N=N)
    merged = []
    for f in res:
        m = next((g for g in merged if g["part"] == f["part"] and f["part"] != "stem" and g["kind"] != "table" and f["kind"] != "table"), None)
        if m:
            m["box"] = [min(m["box"][0], f["box"][0]), min(m["box"][1], f["box"][1]), max(m["box"][2], f["box"][2]), max(m["box"][3], f["box"][3])]
            if f["kind"] == "figure":
                m["kind"] = "figure"
        else:
            merged.append(dict(f))
    return merged
