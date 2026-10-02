"""CAT PYQs from candidate response sheets (sources/cat/raw/<id>.pdf, see tools/cat_fetch_sources.py) -> content/pyq/cat/<paper>.json + one PNG per question.

A response sheet (TCS iON / digialm print) is a list of questions, each: "Q.n" + stem (+ the shared passage/data set for RC and DILR sets) + options with a
green tick on the OFFICIAL correct option and red crosses on the others (also when the candidate left it unanswered), or for a TITA question a
"Possible Answer: x" line (official). Under each question sits a grey info box (Question Type / Question ID / Status / Chosen Option) and, for TITA,
"Given Answer". Printed through a browser, a question may run over a page break, so a question is cut out as pieces (page, y0, y1) between info boxes
and stacked. Sheets of 2018 print neither ticks nor possible answers: their MCQ key stays unknown here (answer None) until another source is checked.

Privacy: the header table holds a candidate's identity and the info box/"Given Answer" hold their responses. None of that is read or published: a crop
stops above the info box / "Case Sensitivity", and the tick icons and option colours are removed. Only question id, type, number and the official key
are taken from the sheet. Needs PyMuPDF (/Users/HP/Desktop/Question_bank/.venv/bin/python)."""
import json, re, sys
from pathlib import Path

import pymupdf

sys.path.insert(0, str(Path(__file__).resolve().parent))
import jee_main as J

REPO = Path(__file__).resolve().parent.parent
RAW = REPO / "sources/cat/raw"
DPI = 130
TOP = 29  # the page header (date + url) ends above this; the footer starts 27 pt above the bottom
SECTIONS = {"VARC": "Verbal Ability & Reading Comprehension", "DILR": "Data Interpretation & Logical Reasoning", "QA": "Quantitative Ability"}
MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
HEAD = re.compile(r"^Section\s*:\s*(VARC|DILR|QA)\s*$")
OPT = re.compile(r"^(?:Options\s*)?([1-9])\.(\s|$)")


class SheetError(SystemExit):
    pass


def _img_page(page):
    """A page that is one big picture with an OCR text layer (2022 slot 3): the layer is not exact and the ticks exist only as pixels."""
    return any(pymupdf.Rect(im["bbox"]).width > page.rect.width * 0.9 and pymupdf.Rect(im["bbox"]).height > page.rect.height * 0.9 for im in page.get_image_info())


def _img_options(page, y0, y1):
    """Options of a question on an OCR'd picture page, from pixels. Every option is printed in colour (green = the key, red = wrong); a line that starts right of the
    left margin (x >= 74: the X/tick icon or the label) starts an option, a line that starts at the margin (71) continues the previous one.
    -> [(icon Rect, green)] top to bottom."""
    ans = [pymupdf.Rect(w[:4]) for w in page.get_text("words") if re.fullmatch(r"A[nsr]{0,2}", w[4]) and w[0] < 73 and y0 - 2 <= w[1] <= y1]
    top = max(a.y0 for a in ans) - 4 if ans else y0  # (the OCR sometimes misses "Ans"; the stem is black, so it adds nothing)
    sc = 2
    pm = page.get_pixmap(matrix=pymupdf.Matrix(sc, sc), clip=pymupdf.Rect(70, top, 420, y1), colorspace=pymupdf.csRGB, alpha=False)
    w, h, sm, n = pm.width, pm.height, pm.samples, pm.n
    left, rs, gs = [None] * h, [0] * h, [0] * h
    for y in range(h):
        for x in range(w):
            i = y * pm.stride + x * n
            r, g, b = sm[i], sm[i + 1], sm[i + 2]
            if r > g + 60 and r > b + 60:
                rs[y] += 1
            elif g > r + 40 and g > b + 30:
                gs[y] += 1
            else:
                continue
            if left[y] is None:
                left[y] = x
    bands, start, gap = [], None, 0
    for y in range(h):
        if left[y] is not None:
            start = y if start is None else start
            gap, last = 0, y
        elif start is not None:
            gap += 1
            if gap >= 2 * sc:
                bands.append((start, last))
                start = None
    if start is not None:
        bands.append((start, last))
    out = []
    for a, b in bands:
        if b - a < 3 * sc or min(left[y] for y in range(a, b + 1) if left[y] is not None) < 4 * sc:
            continue  # speck, or a continuation line
        out.append((pymupdf.Rect(74, top + a / sc - 2, 98, top + b / sc + 2), sum(gs[a:b + 1]) > sum(rs[a:b + 1])))
    return out


def _icon_green(page, rect):
    """True for a green tick, False for a red cross, None when there is no coloured icon in rect."""
    pm = page.get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=rect)
    s, n = pm.samples, pm.n
    rs = gs = c = 0
    for i in range(0, len(s), n):
        r, g, b = s[i], s[i + 1], s[i + 2]
        if max(r, g, b) - min(r, g, b) > 60:  # coloured pixel (not white/grey)
            rs += r; gs += g; c += 1
    if c < 12:
        return None
    return gs > rs


def _lines(page):
    """[(rect, text)] of every text line below the page header and above the footer."""
    H = page.rect.height
    out = []
    for b in page.get_text("dict")["blocks"]:
        if b["type"] == 0:
            for l in b["lines"]:
                r = pymupdf.Rect(l["bbox"])
                if r.y1 >= TOP and r.y0 <= H - 27:
                    out.append((r, "".join(s["text"] for s in l["spans"]).strip()))
    return sorted(out, key=lambda x: (x[0].y0, x[0].x0))


def _boxes(page, lines):
    """Rect of every info box (Question Type / Question ID / Status / Chosen Option): the stroked white rectangle that holds the text."""
    out = []
    for x in page.get_drawings():
        r = x["rect"]
        if x["type"] == "fs" and 150 < r.width < 270 and r.height > 30 and "Question Type" in page.get_text("text", clip=r):
            out.append(r)
    if not out:  # no drawn box: the union of its text lines
        for r in [r for r, t in lines if t.startswith("Question Type")]:
            grp = [rr for rr, t in lines if r.y0 - 1 <= rr.y0 < r.y0 + 60 and rr.x0 > r.x0 - 40 and re.match(r"Question|Status|Chosen|Given", t)]
            out.append(pymupdf.Rect(min(g.x0 for g in grp) - 12, r.y0 - 6, max(g.x1 for g in grp) + 12, max(g.y1 for g in grp) + 6))
    return sorted(out, key=lambda r: r.y0)


def _clean(page):
    """Drop the host's watermark image: big, and its pixels are far from the aspect of its place on the page (it is rotated); figures keep their aspect."""
    for im in page.get_image_info(xrefs=True):
        b = pymupdf.Rect(im["bbox"])
        if im["xref"] and b.width > 150 and b.height > 150 and im["height"] > 0:
            ratio = (im["width"] / im["height"]) / (b.width / b.height)
            if ratio > 2.5 or ratio < 0.4:
                page.delete_image(im["xref"])


def _possible(page, lines, top, bottom):
    """The official TITA answer ("Possible Answer: 25"). In a narrow cell the text is printed vertically, one character per line: join stacked characters back."""
    pa = re.search(r"Possible Answer\s*:\s*([^\n]+)", page.get_text("text", clip=pymupdf.Rect(0, top, page.rect.width, bottom)))
    if pa:
        return pa.group(1).strip()
    words, cur, last = [], "", None
    for r, t in [(r, t) for r, t in lines if top <= r.y0 <= bottom]:
        if len(t) <= 2 and last is not None and abs(r.x0 - last.x0) < 8 and 0 < r.y0 - last.y0 < 16:
            cur += t
        else:
            if cur:
                words.append(cur)
            cur = t if len(t) <= 2 else ""
        last = r if len(t) <= 2 else None
    if cur:
        words.append(cur)
    for i, w in enumerate(words):
        m = re.match(r"Possible\s*Answer\s*:?\s*(\S*)", w)
        if m:
            return (m.group(1) or (words[i + 1] if i + 1 < len(words) else "")).strip() or None
    return None


def open_sheet(path, time=None):
    """The PDF, or (time given) only the sheet whose first page prints that Test Time (a file may hold both slots, one sheet after the other)."""
    doc = pymupdf.open(path)
    if not time:
        return doc
    starts = [p.number for p in doc if re.search(r"Test Time\s*:?\s*\d", p.get_text("text"))]  # a sheet starts on the page that prints its Test Time
    mine = [s for s in starts if re.search(rf"Test Time\s*:?\s*{re.escape(time)}", doc[s].get_text("text"))]
    if len(mine) != 1:
        raise SheetError(f"{path.name}: {len(mine)} sheets printed at {time} (starts {starts})")
    end = min([s for s in starts if s > mine[0]] + [len(doc)]) - 1
    sub = pymupdf.open()
    sub.insert_pdf(doc, from_page=mine[0], to_page=end)
    return sub


def read_questions(doc):
    """Questions in sheet order. {n, section, type, qid, pieces: [(page, y0, y1)], xr: (x0, x1), icons: [(page, rect, green, k)], nopts, possible}."""
    out, section, open_ = [], None, []
    for page in doc:
        _clean(page)
        lines = _lines(page)
        H = page.rect.height
        events = sorted([(b.y0, "end", b) for b in _boxes(page, lines)] + [(r.y0, "sec", (r, HEAD.match(t).group(1))) for r, t in lines if HEAD.match(t)], key=lambda e: e[0])
        top = TOP
        # the previous question's info box can run over the page break: its remaining lines (Question ID / Status / Chosen Option / Given Answer, "Marked For Review") open this page.
        # They are the candidate's response data: they never belong to the next question, so they are skipped, and a missing Question ID is read from them.
        own = _boxes(page, lines)  # this page's own info boxes (their lines are not a continuation)
        cont = [(r, t) for r, t in lines if r.y0 < TOP + 110 and not any(b.intersects(r) for b in own) and re.match(r"^(Question ID|Question Type|Status|Chosen Option|Given Answer|Marked For Review|Not Attempted|Not Answered|Answered)\b", t)]
        if out and out[-1]["qid"] is None:
            mi = [re.search(r"Question ID\s*:\s*(\d+)", t) for r, t in cont]
            mi = [m for m in mi if m]
            if not mi:
                raise SheetError(f"p{page.number + 1}: the info box of the last question of the previous page has no Question ID here")
            out[-1]["qid"] = mi[0].group(1)
        if cont:
            top = max(r.y1 for r, t in cont) + 4
        for _, kind, val in events:
            if kind == "sec":
                section, open_, top = val[1], [], val[0].y1 + 1  # anything above a section header (the candidate table on page 1) is dropped
                continue
            box = val
            if section is None:
                raise SheetError(f"p{page.number + 1}: a question before any section header")
            btxt = page.get_text("text", clip=box)
            mt, mi = re.search(r"Question Type\s*:\s*(\w+)", btxt), re.search(r"Question ID\s*:\s*(\d+)", btxt)
            if not mt:
                raise SheetError(f"{section} p{page.number + 1}: info box {[round(v) for v in box]} without a type: {btxt[:80]!r}")
            typ, qid = mt.group(1), mi.group(1) if mi else None  # no id here = the box runs over the page break (see the top of this loop)
            pieces, possible = open_ + [(page.number, top, box.y0 - 1)], None
            if typ != "MCQ":  # TITA: stop above "Case Sensitivity" (Answer Type / Possible Answer / Given Answer follow); the cell may have started on an earlier page
                for pn, y0, y1 in pieces:
                    possible = possible or _possible(doc[pn], _lines(doc[pn]), y0, y1 if pn != page.number else box.y1)
                for i, (pn, y0, y1) in enumerate(pieces):
                    cs = [r.y0 for r, t in _lines(doc[pn]) if t.startswith("Case Sensitivity") and y0 <= r.y0 <= y1]
                    if cs:
                        pieces = pieces[:i] + [(pn, y0, min(cs) - 2)]
                        break
            text = " ".join(doc[pn].get_text("text", clip=pymupdf.Rect(0, y0, doc[pn].rect.width, y1)) for pn, y0, y1 in pieces)
            qn = re.search(r"SubQuestion No\s*:\s*(\d+)", text) or re.search(r"\bQ\.(\d+)\b", text)  # a long label wraps ("Q.1" + "5"): sets also print their number as SubQuestion No
            want = 1 + max([x["n"] for x in out if x["section"] == section] + [0])  # numbers run 1.. in each section; a long label wraps and then reads as its first digit ("2" for 25)
            num = int(qn.group(1)) if qn else want  # no readable label (printed vertically in a narrow cell): the next number in the section
            if qn and num != want:
                if not str(want).startswith(qn.group(1)):
                    raise SheetError(f"{section} p{page.number + 1}: question number {qn.group(1)} where {want} was expected (a question missing or merged)")
                num = want
            xs0, xs1 = [], []
            for pn, y0, y1 in pieces:
                xs0 += [r.x0 for r, t in _lines(doc[pn]) if t and y0 <= (r.y0 + r.y1) / 2 <= y1]
                xs1 += [r.x1 for r, t in _lines(doc[pn]) if t and y0 <= (r.y0 + r.y1) / 2 <= y1]
                for im in doc[pn].get_image_info():
                    r = pymupdf.Rect(im["bbox"])
                    if y0 <= (r.y0 + r.y1) / 2 <= y1 and r.width < 560 and r.height < 800:
                        xs0.append(r.x0); xs1.append(r.x1)
            q = {"n": num, "section": section, "type": typ, "qid": qid, "pieces": pieces, "xr": (max(0, min(xs0) - 6), min(doc[pieces[-1][0]].rect.width, max(xs1) + 6)),
                 "icons": [], "nopts": 0, "possible": possible}
            if typ == "MCQ":
                labs = []  # (page, rect, k) of every "k." line of the question, in reading order; the options are the last run 1, 2, 3..
                imgp = any(_img_page(doc[pn]) for pn, _, _ in pieces)
                if imgp:  # OCR'd picture page: the options come from pixels
                    k = 0
                    for pn, y0, y1 in pieces:
                        for ic, g in _img_options(doc[pn], y0, y1):
                            k += 1
                            q["icons"].append((pn, ic, g, k))
                            doc[pn].draw_rect(ic + (-1, -1, 1, 1), color=None, fill=(1, 1, 1), overlay=True)
                    if k != 4:
                        raise SheetError(f"{section} Q.{q['n']} (page {pieces[-1][0] + 1}): no options found in the picture")
                    q["nopts"] = k
                else:
                    for pn, y0, y1 in pieces:
                        pg = doc[pn]
                        labs += [(pn, r, int(OPT.match(t).group(1))) for r, t in _lines(pg) if y0 - 4 <= (r.y0 + r.y1) / 2 <= y1 + 4 and OPT.match(t) and r.x0 < pg.rect.width * 0.5]
                    run = []
                    for lab in labs:
                        run = run + [lab] if run and lab[2] == run[-1][2] + 1 else [lab] if lab[2] == 1 else run
                    if len(run) < 2:
                        raise SheetError(f"{section} Q.{q['n']} (page {pieces[-1][0] + 1}): options not found, labels {[k for _, _, k in labs]}")
                    q["nopts"] = len(run)
                    for pn, r, k in run:  # a tick (green) or cross (red, in some sheets plain grey) sits just left of each "k." label, as an image or a drawing
                        ic = pymupdf.Rect(r.x0 - 32, r.y0 - 3, r.x0 - 1, r.y1 + 3)
                        g = _icon_green(doc[pn], ic)
                        q["icons"].append((pn, ic, g, k))
                        if g is not None:
                            doc[pn].draw_rect(ic + (-1, -1, 1, 1), color=None, fill=(1, 1, 1), overlay=True)

            out.append(q)
            open_, top = [], box.y1 + 2
        has = any(r.y0 >= top and t for r, t in lines) or any(pymupdf.Rect(im["bbox"]).y0 >= top and pymupdf.Rect(im["bbox"]).y1 <= H - 27 for im in page.get_image_info())
        if has:  # the start of a question whose info box is on a later page
            open_.append((page.number, top, H - 27))
    return out


def render(doc, q, path):
    """Stack the pieces of a question, recolour the option text (green/red would give the answer away), trim blank rows, write a posterised PNG. Returns bytes written."""
    s = DPI / 72
    rows, width, recolor = [], None, False
    for pn, y0, y1 in q["pieces"]:
        clip = pymupdf.Rect(q["xr"][0], y0, q["xr"][1], y1)
        pm = doc[pn].get_pixmap(matrix=pymupdf.Matrix(s, s), clip=clip, colorspace=pymupdf.csRGB, alpha=False)
        part = [bytearray(pm.samples[y * pm.stride:y * pm.stride + pm.width * 3]) for y in range(pm.height)]
        here = [ic.y0 for p2, ic, g, _ in q["icons"] if p2 == pn and g is not None and y0 - 4 <= ic.y0 <= y1]
        start = 0 if recolor else (max(0, int((min(here) - y0) * s) - 2) if here else None)
        if start is not None:
            recolor = True
            for row in part[start:]:
                for x in range(0, len(row), 3):
                    if max(row[x:x + 3]) - min(row[x:x + 3]) > 25:  # coloured ink: green (correct) and red (wrong) must end up the same grey, so a dark core is black
                        v = min(row[x:x + 3])
                        row[x] = row[x + 1] = row[x + 2] = 0 if v < 128 else v
        rows += part
        width = pm.width
    while len(rows) > 1 and min(rows[-1]) > 200:  # blank rows at the bottom
        rows.pop()
    rows += [bytearray(b"\xff" * (width * 3))] * 6
    return J.write_png(path, [bytes(x) for x in rows], width)


def _has_rules(page, r):
    """True when the image at r has at least three separate long horizontal rules (a table, grid or chart frame); a formula or a line of text has none."""
    pm = page.get_pixmap(matrix=pymupdf.Matrix(2, 2), clip=r, colorspace=pymupdf.csGRAY, alpha=False)
    w, h, sm = pm.width, pm.height, pm.samples
    groups, prev = 0, False
    for y in range(h):
        row = sm[y * pm.stride:y * pm.stride + w]
        dark = sum(1 for v in row if v < 130) > 0.55 * w
        if dark and not prev:
            groups += 1
        prev = dark
    return groups >= 3


def _frame(page, draws):
    """(left, right) x of the question container: the innermost tall rectangle, or - when the frame is drawn as two thin vertical lines - the outer pair."""
    tall = [d["rect"] for d in draws if d["rect"].height > 300 and d["rect"].x0 > 5 and d["rect"].width < page.rect.width - 10]
    wide = [r for r in tall if r.width > 100]
    if wide:
        return max(r.x0 for r in wide), min(r.x1 for r in wide)
    if len(tall) >= 2 and min(r.x0 for r in tall) < max(r.x1 for r in tall) - 100:
        return min(r.x0 for r in tall), max(r.x1 for r in tall)
    return 0, page.rect.width


def figure_rects(doc, q):
    """[(piece index, Rect)] of the charts and tables in a question. A chart/photo = an embedded image at least 150 x 100 pt (a formula stem is smaller);
    a table = a cluster of at least 6 drawn lines/cells inside the question's own frame."""
    out = []
    x0c, x1c = q["xr"]
    for i, (pn, y0, y1) in enumerate(q["pieces"]):
        page = doc[pn]
        region = pymupdf.Rect(x0c, y0, x1c, y1)
        found = []
        for im in page.get_image_info():
            r = pymupdf.Rect(im["bbox"])
            ok = im["width"] > 2 and 0.4 <= (im["width"] / im["height"]) / (r.width / r.height) <= 2.5 and region.intersects(r)
            if ok and ((r.width >= 150 and r.height >= 100) or (r.width >= 90 and r.height >= 40 and _has_rules(page, r))):
                found.append(r & region)
        draws = page.get_drawings()
        fl, fr = _frame(page, draws)
        cells = sorted(((pymupdf.Rect(d["rect"]) + (-0.6, -0.6, 0.6, 0.6)) & region for d in draws if d["rect"].x0 > fl + 4 and d["rect"].x1 < fr - 4 and d["rect"].intersects(region) and (d["rect"].width > 6 or d["rect"].height > 6) and d["rect"].width < (fr - fl) - 80 and d["rect"].height < max(250, 0.8 * region.height)
                        and not (d["type"] == "f" and d.get("fill") in ((1.0, 1.0, 1.0), None))), key=lambda r: r.y0)
        cells = [c for c in cells if not any(f.contains(c) for f in found)]
        lines = [pymupdf.Rect(l["bbox"]) for b in page.get_text("dict", clip=region)["blocks"] if b["type"] == 0 for l in b["lines"]]
        big = [c for c in cells if c.width >= 120 and c.width < (fr - fl) - 24 and 30 <= c.height <= 600 and sum(1 for l in lines if c.contains(l)) >= 4]  # a table drawn as one big rectangle with its text inside
        found += big
        cells = [c for c in cells if not any(b.contains(c) for b in big)]
        cluster = []
        for c in cells:  # a table = drawn cells that touch/overlap (gap < 14 pt); a new cluster after a bigger vertical gap
            if cluster and c.y0 - max(x.y1 for x in cluster) > 14:
                if len(cluster) >= 6:
                    found.append(pymupdf.Rect(min(x.x0 for x in cluster), min(x.y0 for x in cluster), max(x.x1 for x in cluster), max(x.y1 for x in cluster)))
                cluster = []
            cluster.append(c)
        if len(cluster) >= 6:
            found.append(pymupdf.Rect(min(x.x0 for x in cluster), min(x.y0 for x in cluster), max(x.x1 for x in cluster), max(x.y1 for x in cluster)))
        def prose(r):  # a "table" that holds running text (3+ long lines) is no table: the cluster ran over a paragraph between two tables
            ls = [t for t in (page.get_text("text", clip=pymupdf.Rect(r)).split("\n")) if t.strip()]
            return len(ls) >= 3 and sum(len(t) for t in ls) / len(ls) > 55
        found = [r for r in found if not prose(r) or any(abs((r & f).get_area()) > 0.9 * abs(r.get_area()) and f != r and f.get_area() > r.get_area() for f in found)]
        found = [r for k, r in enumerate(found) if not any(k != m and (o + (-3, -3, 3, 3)).contains(r) and (o.get_area() > r.get_area() or (o.get_area() == r.get_area() and m < k)) for m, o in enumerate(found))]  # a table found twice (header row + whole): keep the outer box
        out += [(i, r) for r in sorted(found, key=lambda r: r.y0)]  # figure N = N-th from the top (the {figN} placeholders of layer_text and the suggested boxes agree on it)
    return out


def figure_boxes(doc, q):
    """Boxes [x0, y0, x1, y1] in the question PNG's pixels of the charts and tables (for the review site to start from; the reviewer confirms or corrects them)."""
    s = DPI / 72
    x0c, x1c = q["xr"]
    offs, yoff = [], 0
    for pn, y0, y1 in q["pieces"]:
        offs.append(yoff)
        yoff += doc[pn].get_pixmap(matrix=pymupdf.Matrix(s, s), clip=pymupdf.Rect(x0c, y0, x1c, y1), colorspace=pymupdf.csGRAY, alpha=False).height
    out = []
    for i, r in figure_rects(doc, q):
        y0 = q["pieces"][i][1]
        out.append([max(0, int((r.x0 - x0c) * s) - 2), max(0, int(offs[i] + (r.y0 - y0) * s) - 2), int((r.x1 - x0c) * s) + 2, int(offs[i] + (r.y1 - y0) * s)])
    return out


LIG = str.maketrans({"ﬀ": "ff", "ﬁ": "fi", "ﬂ": "fl", "ﬃ": "ffi", "ﬄ": "ffl", " ": " "})


def layer_text(doc, q):
    """The question's exact text from the PDF text layer (paragraphs one per line, options as "1. text" lines), or None when it holds anything the layer cannot carry:
    an image that is not a chart/table (math), vector graphics that are not a table, sub/superscripts (flattened in the layer) or vertical text. Charts and tables are
    left out (their box is suggested to the reviewer, see figure_boxes); everything else is read by PaddleOCR from the image."""
    if any(_img_page(doc[pn]) for pn, _, _ in q["pieces"]):
        return None  # an OCR layer is not exact text
    paras, sizes = [], []
    figs = figure_rects(doc, q)
    for i, (pn, y0, y1) in enumerate(q["pieces"]):
        page = doc[pn]
        boxes = [r for j, r in figs if j == i]
        first = sum(1 for j, _ in figs if j < i)  # figure numbers continue over the pieces of a question
        todo = list(enumerate(boxes, first + 1))  # (figure number, rect) still to be placed in the text, top first
        inside = lambda r: any(b.intersects(r) and abs((b & r).get_area()) > 0.5 * abs(r.get_area()) for b in boxes)  # mostly inside a chart/table box
        for b in sorted(page.get_text("dict")["blocks"], key=lambda b: (b["bbox"][1], b["bbox"][0])):
            r = pymupdf.Rect(b["bbox"])
            if not (y0 <= (r.y0 + r.y1) / 2 <= y1) or r.y1 < TOP or r.y0 > page.rect.height - 27:
                continue
            if b["type"] == 1:
                if r.width < 30 and r.height < 20:  # a tick/cross icon
                    continue
                if r.width > 150 and r.height > 150 and (b["width"] <= 2 or not 0.4 <= (b["width"] / b["height"]) / (r.width / r.height) <= 2.5):  # the watermark (deleted or rotated)
                    continue
                if inside(r):
                    continue
                return None
            keep = [l for l in b["lines"] if not inside(pymupdf.Rect(l["bbox"]))]
            lines = ["".join(s["text"] for s in l["spans"]).strip() for l in keep]
            if sum(len(t) <= 1 for t in lines) >= 3:
                return None  # vertical text in a narrow cell
            sizes += [(s["size"], len(s["text"].strip())) for l in keep for s in l["spans"] if s["text"].strip()]
            text = ""
            for t in lines:
                text += t if not text or text.endswith("-") else " " + t
            if text and not re.fullmatch(r"\s*careers360\s*", text, re.I):  # the host's watermark is text in some sheets
                top_y = min(pymupdf.Rect(l["bbox"]).y0 for l in keep)
                while todo and todo[0][1].y0 <= top_y:  # the chart/table sits above this paragraph: its place in the text
                    paras.append("{fig%d}" % todo.pop(0)[0])
                paras.append(text.translate(LIG))
        paras += ["{fig%d}" % n for n, _ in todo]  # a figure below the last paragraph of the piece
        draws = page.get_drawings()
        fl, fr = _frame(page, draws)
        if any(d["rect"].x0 > fl + 12 and d["rect"].x1 < fr - 12 and (d["rect"].width > 22 or d["rect"].height > 22) and d["rect"].intersects(pymupdf.Rect(0, y0, page.rect.width, y1))
               and not (d["type"] == "f" and d.get("fill") in ((1.0, 1.0, 1.0), None)) and not inside(d["rect"])
               and not (min(d["rect"].width, d["rect"].height) <= 2.5 and max(d["rect"].width, d["rect"].height) >= 200) for d in draws):  # (a long hairline is a cell border, not a graphic)
            return None  # vector graphics inside the question that are no table
    med = sorted(s for s, n in sizes for _ in range(n))[sum(n for _, n in sizes) // 2] if sizes else 0
    if any(s < 0.8 * med for s, n in sizes) or any(ord(c) >= 0xE000 and ord(c) <= 0xF8FF or c == "\ufffd" for p in paras for c in p):
        return None  # sub/superscripts or private-use glyphs: the layer flattens math
    return "\n".join(paras)


def key_of(q):
    """0-based option index for an MCQ (the green tick; None when the sheet prints no ticks), or the TITA number."""
    if q["type"] == "MCQ":
        green = [k for _, _, g, k in q["icons"] if g]
        if not any(g is not None for _, _, g, _ in q["icons"]):
            return None  # this sheet prints no ticks
        if len(green) != 1:
            raise SheetError(f"{q['section']} Q.{q['n']}: {len(green)} green ticks")
        return green[0] - 1
    v = q["possible"]
    if v is None:
        return None
    try:
        f = float(v.replace(",", ""))
    except ValueError:
        raise SheetError(f"{q['section']} Q.{q['n']}: possible answer {v!r} is not a number")
    return int(f) if f == int(f) else f


def slug_of(date, slot):
    return f"{date.replace('-', '')}s{slot}"


def build_paper(sid, entry):
    """sid like '2024s1'; entry = a manifest row. Returns (slug, path, meta, n_without_key)."""
    date, slot = entry["date"], entry["slot"]
    year = int(date[:4])
    slug = slug_of(date, slot)
    doc = open_sheet(RAW / Path(entry["file"]).name, entry.get("time"))
    qs = read_questions(doc)
    if len(qs) != entry["questions"]:
        raise SheetError(f"{sid}: {len(qs)} questions found, manifest says {entry['questions']}")
    ids = [q["qid"] for q in qs]
    if len(set(ids)) != len(ids):
        raise SheetError(f"{sid}: duplicate question ids")
    order = list(dict.fromkeys(q["section"] for q in qs))
    if order != [s for s in SECTIONS if s in order]:
        raise SheetError(f"{sid}: section order {order}")
    imgdir = J.CONTENT / "img/cat" / slug
    for old in imgdir.glob("q[0-9][0-9].png") if imgdir.exists() else []:  # the question images only (qNN-fK = review figure crops, qNN-sK = explanation images stay)
        old.unlink()
    out, nokey, layer, figs = [], 0, {}, {}
    for i, q in enumerate(qs, 1):
        text = layer_text(doc, q)
        if text:
            layer[f"q{i:02d}"] = text
        fb = figure_boxes(doc, q)
        if fb:
            figs[f"q{i:02d}"] = fb
        size = render(doc, q, imgdir / f"q{i:02d}.png")
        if size > 200_000:
            raise SheetError(f"{sid} q{i}: image {size // 1000} KB (limit 200 KB)")
        mcq = q["type"] == "MCQ"
        d = {"id": f"cat-{slug}-q{i:02d}", "number": q["n"], "section": q["section"].lower(), "subject": q["section"].lower(), "chapter": "cat-unsorted", "subtopic": "all",
             "type": "mcq" if mcq else "nat", "marks": 3, "negative": 1 if mcq else 0, "stem": f"![{q['section']} Q{q['n']}](img/cat/{slug}/q{i:02d}.png)", "images": [],
             "reviewed": False, "verification": "official_key", "official_id": q["qid"]}
        if mcq:
            d["options"] = [""] * q["nopts"]
        d["answer"] = key_of(q)
        if d["answer"] is None:
            nokey += 1
            d["verification"], d["flag"] = "no_key", "No official answer in the response sheet this question was taken from."
        else:
            d["verified"] = True
        out.append(d)
    label = f"{int(date[8:])} {MONTHS[int(date[5:7]) - 1]} · Slot {slot}"
    meta = {"source": f"CAT {year} · {label}", "exam": "cat", "year": year, "paper": slug, "label": label, "date": date, "duration_min": 120,
            "total_marks": sum(d["marks"] for d in out), "interface": "cat", "option_labels": "1234", "practice": False,
            "source_url": "https://iimcat.ac.in/", "key_url": "https://iimcat.ac.in/",
            "license": "Question paper and answer key: CAT, conducted by the IIMs. Question images taken from a candidate response sheet (the candidate's details and responses are not used); answers are the official key printed in the sheet.",
            "sections": [{"id": s.lower(), "name": s, "group": s, "type": "mcq", "duration_min": 40} for s in order], "negative_fraction": {}}
    if nokey:
        meta["draft"] = True  # not published until every answer is checked
    lp = REPO / "tools/cat_layer" / f"{slug}.json"  # exact text of the questions the review does not need PaddleOCR for (ingestion/review.py prep seeds it)
    lp.parent.mkdir(parents=True, exist_ok=True)
    lp.write_text(json.dumps(layer, indent=1, ensure_ascii=False))
    lp.with_suffix(".figs.json").write_text(json.dumps(figs, indent=1))  # suggested figure/table boxes (px of the question image) for the review site
    path = J.CONTENT / "pyq/cat" / f"{slug}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({"meta": meta, "questions": out}, indent=1, ensure_ascii=False))
    return slug, path, meta, nokey


def manifest():
    return {r["id"]: r for r in map(json.loads, (REPO / "sources/cat/manifest.jsonl").read_text().splitlines())}


def register():
    """One content/sources.json entry per year, listing the papers built (idempotent)."""
    reg_path = J.CONTENT / "sources.json"
    reg = json.loads(reg_path.read_text())
    for y in sorted({int(r["date"][:4]) for r in manifest().values()}):
        files = sorted(f"pyq/cat/{p.name}" for p in (J.CONTENT / "pyq/cat").glob(f"{y}*.json"))
        if not files:
            continue
        reg[f"cat_{y}"] = {"kind": "pyq", "exam": "cat", "year": y, "name": f"CAT {y} (slots with a real response sheet)", "paper_url": "https://iimcat.ac.in/", "key_url": "https://iimcat.ac.in/",
                           "license": "Question paper and answer key: CAT, conducted by the IIMs. Question images from candidate response sheets (the candidate's details and responses are not used); answers = the official key printed in the sheet.",
                           "builder": f"tools/papers/cat_{y}.py", "files": files, "status": "live"}
    reg_path.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")
    print("registered", [k for k in reg if k.startswith("cat_")])


def figs_only(sid, entry):
    """Rewrite only tools/cat_layer/<paper>.figs.json (suggested figure boxes), leaving the question images alone."""
    doc = open_sheet(RAW / Path(entry["file"]).name, entry.get("time"))
    qs = read_questions(doc)
    figs, layer = {}, {}
    for i, q in enumerate(qs, 1):
        text = layer_text(doc, q)
        if text:
            layer[f"q{i:02d}"] = text
        fb = figure_boxes(doc, q)
        if fb:
            figs[f"q{i:02d}"] = fb
    lp = REPO / "tools/cat_layer" / f"{slug_of(entry['date'], entry['slot'])}.json"
    lp.write_text(json.dumps(layer, indent=1, ensure_ascii=False))
    lp.with_suffix(".figs.json").write_text(json.dumps(figs, indent=1))
    print(sid, f"{len(layer)}/{len(qs)} questions with exact layer text,", len(figs), "with suggested figure boxes")


if __name__ == "__main__":
    if sys.argv[1:] == ["--register"]:
        sys.exit(register())
    if sys.argv[1:2] == ["--figs"]:
        for sid in sys.argv[2:]:
            figs_only(sid, manifest()[sid])
        sys.exit()
    m = manifest()
    for sid in sys.argv[1:]:
        if m[sid].get("hold"):
            print(sid, "HELD:", m[sid]["hold"])
            continue
        slug, path, meta, nokey = build_paper(sid, m[sid])
        print(sid, "->", path.relative_to(REPO), meta["total_marks"], "marks", f"({nokey} without a key)" if nokey else "")
