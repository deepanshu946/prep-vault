"""GAT-B papers from the official NTA files (text layer, no OCR): question paper PDF + NTA final answer-key table.

Paper layout (2021, 2022): "<n>) stem [Question ID = N] / 1. option [Option ID = M] ... ". The paper's own inline "Correct Answer"
lines (2021) are NOT trusted (they disagree with the final key on most questions, e.g. 2021 Q1); only the key table is used.
Key table: one row per question: ... Question ID, Option ID 1-4, Correct Option (option id). Each question's text is cut out
with its four option ids as anchors, so a reordered text layer cannot shift options between questions.
    python3 tools/papers/gatb_nta.py 2021          (parse + cross-checks; prints the problems)
Sources (git-ignored): sources/gatb/gatb_<year>.pdf and gatb_<year>_key.pdf (nta.ac.in/Download/ExamPaper).
"""
import json, re, subprocess, sys, unicodedata
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
SRC = REPO / "sources/gatb"
OID = re.compile(r"\[Option ID\s*=\s*(\d+)\]")
QID = re.compile(r"\[Question ID\s*=\s*(\d+)\]")
DPI = 160  # crop resolution: small superscripts must stay readable


def text(pdf, layout=False):
    t = subprocess.run(["pdftotext"] + (["-layout"] if layout else []) + [str(pdf), "-"], capture_output=True, text=True).stdout
    return unicodedata.normalize("NFKC", t).replace("‐", "-")


def read_key(year):
    """[(question id, [4 option ids], correct option id, section)] in paper order from the NTA final key table."""
    rows = []
    for line in text(SRC / f"gatb_{year}_key.pdf", layout=True).splitlines():
        m = re.search(r"Section[\s\-]*([AB])\b(.*)$", line, re.I)
        if not m:
            continue
        nums = [int(x) for x in re.findall(r"\b\d{3,5}\b", m[2])]
        if len(nums) >= 6:
            rows.append((nums[0], nums[1:5], nums[5], m[1].upper()))
        elif len(nums) == 5 and re.search(r"drop", m[2], re.I):  # "Question DROPPED": the exam body removed it, no correct option
            rows.append((nums[0], nums[1:5], None, m[1].upper()))
    return rows


def clean(s):
    s = re.sub(r"\[Question\s+Description\s*=\s*[^\]]*\]?", "", s)
    s = re.sub(r"(?m)^\s*Topic:-.*$", "", s)  # section header lines
    return re.sub(r"\s+", " ", s).strip()


def read_paper(year):
    """[{n, section, qid, stem, options[4], oids[4], ans (option id)}] ; n restarts at 1 in section B."""
    t = text(SRC / f"gatb_{year}.pdf")
    t = re.sub(r"Correct Answer\s*:-?.*?\[Option ID\s*=\s*\d+\]", "", t, flags=re.S)  # untrusted inline answers (the answer text may hold '[')
    key = read_key(year)
    qs, pos, counters = [], 0, {"A": 0, "B": 0}
    for qid, oids, ok, sec in key:
        ends, p = [], pos
        for oid in oids:
            m = re.compile(rf"\[Option ID\s*=\s*{oid}\]").search(t, p)
            if not m:
                break
            ends.append((m.start(), m.end()))
            p = m.end()
        if len(ends) != 4:
            qs.append({"qid": qid, "section": sec, "error": "option ids not found in order"})
            continue
        # option k's text runs from the previous option's marker (or the question id marker) to its own marker
        q = QID.search(t, pos, ends[0][0])
        qid_end = q.end() if q else None
        stem_raw = t[pos:q.start()] if q else ""
        parts, prev = [], qid_end
        for s, e in ends:
            parts.append(t[prev:s] if prev is not None else "")
            prev = e
        if q is None:  # no question-id marker before the first option: stem = text up to the "1." that starts option 1
            seg = t[pos:ends[0][0]]
            cut = list(re.finditer(r"(?m)^\s*1\.\s", seg))
            stem_raw, parts[0] = (seg[:cut[-1].start()], seg[cut[-1].end():]) if cut else (seg, "")
        counters[sec] += 1
        stem = re.sub(r"^\s*\d{1,3}\)\s*", "", clean(stem_raw).strip())
        opts = [re.sub(r"^\s*[1-4]\.\s*", "", clean(x)) for x in parts]
        qs.append({"n": counters[sec], "section": sec, "qid": qid, "stem": stem, "options": opts, "oids": oids, "ans": ok})
        pos = ends[-1][1]
    return qs


def checked(year):
    qs, probs = read_paper(year), []
    for q in qs:
        w = (q["section"], q.get("n"), q["qid"])
        if q.get("error"):
            probs.append(w + (q["error"],)); continue
        if q["ans"] is not None and q["ans"] not in q["oids"]:
            probs.append(w + ("key option not among the question's options",))
        if not q["stem"]:
            probs.append(w + ("empty stem",))
        if any(not o for o in q["options"]):
            probs.append(w + ("empty option (image?)", [i + 1 for i, o in enumerate(q["options"]) if not o]))
        if len(q["stem"]) > 700 or any(len(o) > 300 for o in q["options"]):
            probs.append(w + ("very long text (merged?)",))
    return qs, probs


def read_key_ids(year):
    """2023/2024 key table: {question id: correct option 1-4, or None for DROP} (rows 'Question Id  Correct Answer', three column pairs per line)."""
    t = text(SRC / f"gatb_{year}_key.pdf", layout=True)
    return {int(a): (int(b) if b.isdigit() else None) for a, b in re.findall(r"\b(1\d{4})\s+([1-4]|DROP\w*)\b", t, re.I)}


def image_regions(year):
    """2023/2024 'question bank preview' PDFs: every question is ONE (rarely page-split) embedded image under an
    'Objective Question | n | question id' row. Returns (doc, {qid: [(page, bbox)]}) in paper order. PyMuPDF (.venv python)."""
    import pymupdf
    doc = pymupdf.open(SRC / f"gatb_{year}.pdf")
    marks, frags = [], []
    for pno, page in enumerate(doc):
        ws = sorted(page.get_text("words"), key=lambda w: (round(w[1]), w[0]))
        for i, w in enumerate(ws):
            if w[4] == "Objective" and i + 3 < len(ws) and ws[i + 1][4] == "Question" and re.fullmatch(r"\d{1,3}", ws[i + 2][4]) and re.fullmatch(r"1\d{4}", ws[i + 3][4]):
                marks.append((pno, w[1], int(ws[i + 3][4])))
        frags += [(pno, i["bbox"]) for i in page.get_image_info() if i["width"] > 60 and i["height"] > 20]
    # a question whose marker row sits at the bottom of a page continues on the next: first fragment before any marker belongs to the page-crossing question
    out = {m[2]: [] for m in marks}
    for pno, bb in frags:
        owner = [m for m in marks if (m[0], m[1]) <= (pno, bb[1])]
        out[owner[-1][2] if owner else marks[0][2]].append((pno, bb))
    ids = sorted(read_key_ids(year))
    for k, qid in enumerate(ids):  # a marker row the text layer did not give: its image was filed under the previous question
        if qid not in out:
            out[qid] = [out[ids[k - 1]].pop()]
    return doc, {q: out[q] for q in ids}


def regions(year):
    """Per question (paper order): [(page, y0, y1)] segments of the page(s) it occupies, and whether it holds a figure/formula image.
    Needs PyMuPDF (.venv python). A question starts at its '<n>)' label at the left margin and ends where the next one starts."""
    import pymupdf
    doc = pymupdf.open(SRC / f"gatb_{year}.pdf")
    marks, imgs = [], {}
    for pno, page in enumerate(doc):
        for w in sorted(page.get_text("words"), key=lambda w: w[1]):
            if w[0] < 60 and re.fullmatch(r"\d{1,3}\)", w[4]):
                marks.append((pno, w[1] - 3, int(w[4][:-1])))
        imgs[pno] = [i["bbox"] for i in page.get_image_info() if not (i["width"] <= 24 and i["height"] <= 16)]  # 24x16 = bullet glyphs
    sizes = {}
    for page in doc:
        for blk in page.get_text("dict")["blocks"]:
            for ln in blk.get("lines", []):
                for sp in ln["spans"]:
                    if sp["text"].strip():
                        sizes[round(sp["size"], 1)] = sizes.get(round(sp["size"], 1), 0) + len(sp["text"])
    body = max(sizes, key=sizes.get)  # the paper's body font size
    keys = read_key(year)
    nb = sum(1 for k in keys if k[3] == "B")
    want = list(range(1, len(keys) - nb + 1)) + list(range(1, nb + 1))
    assert [m[2] for m in marks] == want, (year, len(marks), len(want))
    out = []
    for i, (pno, y, _) in enumerate(marks):
        nxt = marks[i + 1] if i + 1 < len(marks) else (len(doc) - 1, doc[-1].rect.height, 0)
        segs = []
        for p in range(pno, nxt[0] + 1):
            a = y if p == pno else 20
            b = nxt[1] if p == nxt[0] else doc[p].rect.height - 20
            ws = doc[p].get_text("words")
            cut = [w[1] for j, w in enumerate(ws) if w[4] == "Correct" and a < w[1] < b and j + 1 < len(ws) and ws[j + 1][4] == "Answer"]
            b = min([b] + [c - 2 for c in cut])  # the paper's own (untrusted) answer block is not part of the question
            if b - a > 12:
                segs.append((p, a, b))
        has = any(r[1] < s[2] and r[3] > s[1] for s in segs for r in imgs[s[0]])
        # superscripts/subscripts are flattened by the text layer ("2^9" reads "29"): such a question is shown as an image too
        for p, a, b in segs:
            for blk in doc[p].get_text("dict", clip=pymupdf.Rect(0, a, doc[p].rect.width, b))["blocks"]:
                for ln in blk.get("lines", []):
                    for sp in ln["spans"]:
                        t = sp["text"].strip()
                        if t and (sp["flags"] & 1 or sp["size"] < body - 1.5) and not t.startswith("[") and "ID" not in t:
                            has = True
        out.append((segs, has))
    return doc, out


def crop_images(year, dest, only=None):
    """2023/2024: write each question's image (page fragments stacked) to dest/q<NNN>.png, NNN = paper order 1-160 (grey, 160 dpi)."""
    import pymupdf
    doc, frags = image_regions(year)
    Path(dest).mkdir(parents=True, exist_ok=True)
    for i, (qid, fr) in enumerate(frags.items()):
        if only and (i + 1) not in only:
            continue
        if len(fr) > 1:  # page-split question: drop the browser header/footer strips and the blank rows around each fragment
            tight = []
            for p, b in fr:
                clip = pymupdf.Rect(*b) & pymupdf.Rect(0, 26, doc[p].rect.width, doc[p].rect.height - 30)  # header text sits at y~15, footer at y~769
                px = doc[p].get_pixmap(dpi=DPI, colorspace=pymupdf.csGRAY, clip=clip)
                ink = [y for y in range(px.height) if min(px.samples[y * px.stride:y * px.stride + px.width]) < 200]
                tight.append((p, (clip.x0, clip.y0 + (ink[0] - 2) * 72 / DPI, clip.x1, clip.y0 + (ink[-1] + 3) * 72 / DPI)))
            fr = tight
        W, H = max(b[2] - b[0] for _, b in fr), sum(b[3] - b[1] for _, b in fr)
        out = pymupdf.open()
        page = out.new_page(width=W, height=H)
        top = 0
        for p, b in fr:
            page.show_pdf_page(pymupdf.Rect(0, top, b[2] - b[0], top + b[3] - b[1]), doc, p, clip=pymupdf.Rect(*b))
            top += b[3] - b[1]
        pix = page.get_pixmap(dpi=DPI, colorspace=pymupdf.csGRAY)
        f = Path(dest) / f"q{i + 1:03d}.png"
        pix.save(f)
        for dpi in (130, 110):  # validate.py keeps images under 200 KB: a heavy figure is re-rendered lighter
            if f.stat().st_size <= 190_000:
                break
            page.get_pixmap(dpi=dpi, colorspace=pymupdf.csGRAY).save(f)
        if f.stat().st_size > 190_000:
            print(year, i + 1, "WARNING", f.stat().st_size // 1000, "KB")


def redact_scaffold(doc):
    """Blank NTA's bookkeeping in place: '[Question ID = n]', '[Question Description = ...]', '[Option ID = n]' and the paper's own
    'Correct Answer :- ...' block (not trusted, see module doc) so a crop shows only the question as a candidate saw it.
    Matched on the characters of each text block, so a bracket glued to a stem word ('is:[Question ID = 5]') hides only itself."""
    import pymupdf
    pat = re.compile(r"\[(?:Question|Option)[^\]]*\]|Correct Answer\s*:-?[^\[]*\[Option ID\s*=\s*\d+\]", re.S)
    for page in doc:
        for blk in page.get_text("rawdict")["blocks"]:
            chars = []
            for ln in blk.get("lines", []):
                for sp in ln["spans"]:
                    chars += [(c["c"], c["bbox"]) for c in sp["chars"]]
                chars.append((" ", None))  # line break
            txt = "".join(c for c, _ in chars)
            for m in pat.finditer(txt):
                for c, bb in chars[m.start():m.end()]:
                    if bb and c.strip():
                        page.add_redact_annot(pymupdf.Rect(bb) + (-0.5, -0.5, 0.5, 0.5), fill=(1, 1, 1))
        page.apply_redactions(images=pymupdf.PDF_REDACT_IMAGE_NONE)


def crop(year, idx, dest):
    """Write the whole-question crops of paper-order indexes `idx` to dest/q<NNN>.png (grey, 160 dpi)."""
    import pymupdf
    doc, regs = regions(year)
    redact_scaffold(doc)
    Path(dest).mkdir(parents=True, exist_ok=True)
    for i in idx:
        segs = regs[i][0]
        W, H = 535, sum(b - a for _, a, b in segs)
        out = pymupdf.open()
        page = out.new_page(width=W, height=H)
        top = 0
        for p, a, b in segs:
            page.show_pdf_page(pymupdf.Rect(0, top, W, top + b - a), doc, p, clip=pymupdf.Rect(30, a, 565, b))
            top += b - a
        pix = page.get_pixmap(dpi=DPI, colorspace=pymupdf.csGRAY)
        rows = [y for y in range(pix.height) if min(pix.samples[y * pix.stride:y * pix.stride + pix.width]) < 200]
        if rows and rows[-1] + 12 < pix.height:  # trim the blank tail left by redacted lines
            pix = page.get_pixmap(dpi=DPI, colorspace=pymupdf.csGRAY, clip=pymupdf.Rect(0, 0, W, (rows[-1] + 8) * 72 / DPI))
        f = Path(dest) / f"q{i + 1:03d}.png"
        pix.save(f)
        for dpi in (130, 110):
            if f.stat().st_size <= 190_000:
                break
            page.get_pixmap(dpi=dpi, colorspace=pymupdf.csGRAY).save(f)
        print(year, i + 1, f.stat().st_size // 1000, "KB")


if __name__ == "__main__":
    if sys.argv[1] == "images":  # images <year>: which questions hold figures / formula images
        _, regs = regions(sys.argv[2])
        print([i + 1 for i, r in enumerate(regs) if r[1]])
        sys.exit()
    for y in sys.argv[1:]:
        qs, probs = checked(y)
        print(y, "questions", len(qs), {s: sum(1 for q in qs if q["section"] == s) for s in "AB"}, "problems", len(probs))
        for p in probs[:40]:
            print("  ", p)
