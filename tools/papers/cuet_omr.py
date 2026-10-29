"""CUET UG 2024 (OMR, 15-18 May) English-medium test booklets -> content/pyq/cuet_ug/<date>-<code>.json.

Sources (git-ignored, sources/cuet/): NTA test booklets (Booklet code A) and NTA's "CUET (UG) 2024 Final Answer Keys" for the OMR exam
(official; one table per exam date + subject + language with the keys of booklets A-D).
  bio24_en.pdf   https://nta.ac.in/Download/ExamPaper/111620247641.pdf
  gt24_en.pdf    https://cache.careers360.mobi/media/uploads/froala_editor/files/English3.pdf     (NTA booklet, mirrored)
  pols24_en.pdf  https://cache.careers360.mobi/media/uploads/froala_editor/files/Engliah.pdf       (NTA booklet, mirrored)
  key24_omr.pdf  https://static.collegedekho.com/media/uploads/2024/07/25/cuet-offline-exam-final-answer-key-2024-pdf.pdf  (mirror of NTA's key)
Each booklet is matched to its key table by solving its first questions (the same subject was set on two dates, 15.05 and 29.05, with different papers).
Every question is shown as an exact crop (labels '1.'..'n.' at the left margin; footer 'SPACE FOR ROUGH WORK'); options are blank (labels 1-4 in the crop).
Scheme (printed on the booklet): +5 correct, -1 wrong, answer any 40 of 50 (General Test 50 of 60); a question with two keys accepts either.
    python3 tools/papers/cuet_omr.py crop            (PyMuPDF: .venv python) -> content/img/cuet_ug/<paper>/qNN.png
    python3 tools/papers/cuet_omr.py check           completeness test of the crops (no word or picture left out or split); run after `crop`
    python3 tools/papers/cuet_omr.py                 builds the papers that have a data file (tools/papers/data/cuet/<paper>.json)
"""
import json, re, subprocess, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
SRC = REPO / "sources/cuet"
DATA = Path(__file__).resolve().parent / "data/cuet"
DPI = 160
# paper id -> booklet + key table + scheme
PAPERS = {
    "20240515-304": dict(pdf="bio24_en.pdf", subject="Biology", code="304", date="2024-05-15", key=("15.05.2024", "304", "English"), n=50, attempt=40, minutes=45, marks=200,
                         url="https://nta.ac.in/Download/ExamPaper/111620247641.pdf"),
    "20240515-501": dict(pdf="gt24_en.pdf", subject="General Test", code="501", date="2024-05-15", key=("15.05.2024", "501", "English"), n=60, attempt=50, minutes=60, marks=250,
                         url="https://cache.careers360.mobi/media/uploads/froala_editor/files/English3.pdf"),
    "20240518-323": dict(pdf="pols24_en.pdf", subject="Political Science", code="323", date="2024-05-18", key=("18.05.2024", "323", "English"), n=50, attempt=40, minutes=45, marks=200,
                         url="https://cache.careers360.mobi/media/uploads/froala_editor/files/Engliah.pdf"),
    # bilingual NTA booklets ("English and <language>", booklet code A): the English pages are cut, the key table is the regional language's
    "20240515-306": dict(pdf="chem24_eas.pdf", subject="Chemistry", code="306", date="2024-05-15", key=("15.05.2024", "306", "Assamese"), n=50, attempt=40, minutes=60, marks=200,
                         url="https://nta.ac.in/Download/ExamPaper/111620247694.pdf"),
    "20240516-322": dict(pdf="phys24_eas.pdf", subject="Physics", code="322", date="2024-05-16", key=("16.05.2024", "322", "Assamese"), n=50, attempt=40, minutes=60, marks=200,
                         url="https://nta.ac.in/Download/ExamPaper/111620247903.pdf"),
    "20240517-301": dict(pdf="acct24_eas.pdf", subject="Accountancy", code="301", date="2024-05-17", key=("17.05.2024", "301", "Assamese"), n=50, attempt=40, minutes=60, marks=200,
                         url="https://nta.ac.in/Download/ExamPaper/111620247939.pdf"),
    "20240517-305": dict(pdf="bst24_ebg.pdf", subject="Business Studies", code="305", date="2024-05-17", key=("17.05.2024", "305", "Bengali"), n=50, attempt=40, minutes=45, marks=200,
                         url="https://nta.ac.in/Download/ExamPaper/111620247983.pdf"),
    "20240517-313": dict(pdf="geo24_eas.pdf", subject="Geography", code="313", date="2024-05-17", key=("17.05.2024", "313", "Assamese"), n=50, attempt=40, minutes=45, marks=200,
                         url="https://nta.ac.in/Download/ExamPaper/111620248031.pdf"),
    "20240518-326": dict(pdf="soc24_epb.pdf", subject="Sociology", code="326", date="2024-05-18", key=("18.05.2024", "326", "Punjabi"), n=50, attempt=40, minutes=45, marks=200,
                         url="https://nta.ac.in/Download/ExamPaper/111620248232.pdf"),
    # one booklet, two papers: Section A (Q1-15, compulsory) + B1 Mathematics (Q16-50) or B2 Applied Mathematics (Q51-85), 25 of 35 each
    "20240516-319": dict(pdf="math24_eod.pdf", subject="Mathematics", code="319", date="2024-05-16", key=("16.05.2024", "319", "Odia"), n=85, minutes=60, marks=200,
                         qnos=list(range(1, 51)), sections=[("A", "Section A (compulsory)", 1, 15, 15), ("B1", "Section B1 · Mathematics (attempt 25 of 35)", 16, 50, 25)],
                         url="https://nta.ac.in/Download/ExamPaper/111620247855.pdf"),
    "20240516-319b": dict(pdf="math24_eod.pdf", book="20240516-319", subject="Applied Mathematics", code="319", date="2024-05-16", key=("16.05.2024", "319", "Odia"), n=85, minutes=60, marks=200,
                          qnos=list(range(1, 16)) + list(range(51, 86)), sections=[("A", "Section A (compulsory)", 1, 15, 15), ("B2", "Section B2 · Applied Mathematics (attempt 25 of 35)", 51, 85, 25)],
                          url="https://nta.ac.in/Download/ExamPaper/111620247855.pdf"),
}
KEY_URL = "https://static.collegedekho.com/media/uploads/2024/07/25/cuet-offline-exam-final-answer-key-2024-pdf.pdf"
TAXO = {s["id"]: {c["id"]: {t["id"] if isinstance(t, dict) else t for t in c.get("subtopics", [])} for c in s["chapters"]}
        for s in json.loads((REPO / "content/taxonomy.json").read_text())["subjects"] if s["id"].startswith("cu-")}
SUBJECT_ID = {"304": "cu-bio", "501": "cu-gt", "323": "cu-pols", "306": "cu-chem", "322": "cu-phy", "301": "cu-acc", "305": "cu-bst", "313": "cu-geo", "326": "cu-soc", "319": "cu-math"}


def key_table(key):
    """{question number: 'k' or 'k1,k2'} for booklet A of the key table (date, subject code, language)."""
    txt = subprocess.run(["pdftotext", "-layout", str(SRC / "key24_omr.pdf"), "-"], capture_output=True, text=True).stdout
    for page in txt.split("\f"):
        m = re.search(r"Exam Date\s*:\s*(\S+)\s+Subject\s*:\s*(\d+)\s*-\s*(.*?)\s*\((.*?)\)", page)
        if not m or (m[1], m[2], m[4]) != (key[0], key[1], key[2]):
            continue
        lines = page.splitlines()
        hdr = next(l for l in lines if re.search(r"Book\s*:\s*A", l))
        starts = [mm.start() for mm in re.finditer(r"Book\s*:\s*[A-D]", hdr)]  # A-left, A-right, B-left, ...
        out = {}
        for line in lines:
            if not re.match(r"^\s*\d+\s", line):
                continue
            for ci in (0, 1):  # booklet A: the first two column pairs
                seg = line[max(0, starts[ci] - 3):starts[ci + 1] - 3]
                mm = re.match(r"\s*(\d+)\s+(\d(?:\s*,\s*\d)*|Drop\w*)\s*$", seg)
                if mm:
                    out[int(mm[1])] = mm[2].replace(" ", "")
        return out
    raise SystemExit(f"no key table for {key}")


def english_pages(doc):
    """Question pages in English. Bilingual booklets print each English page followed by its regional-language page with the same question
    labels: of every run of consecutive pages with identical labels, the page with more Latin words is the English one (formula-heavy
    English pages still beat a regional page, which has almost no Latin words)."""
    info = []
    for pno in range(1, len(doc)):
        ws = doc[pno].get_text("words")
        labs = tuple(w[4] for w in sorted(ws, key=lambda w: w[1]) if re.fullmatch(r"\d{1,2}\.", w[4]) and w[0] < 30)
        info.append((pno, labs, sum(1 for w in ws if re.fullmatch(r"[A-Za-z]{3,}", w[4]))))
    out, i = [], 0
    while i < len(info):
        j = i
        while j + 1 < len(info) and info[j + 1][1] == info[i][1]:
            j += 1
        out.append(max(info[i:j + 1], key=lambda r: r[2])[0])
        i = j + 1
    return out


def labels(doc, n):
    """[(page, y_top, y_footer)] of the question labels '1.'..'n.' (left margin x<30) on the English question pages (page 1 holds the instructions)."""
    found = []
    for pno in english_pages(doc):
        ws = doc[pno].get_text("words")
        foot = min((w[1] for w in ws if w[4] == "SPACE"), default=doc[pno].rect.height - 30)
        for w in sorted(ws, key=lambda w: w[1]):
            if re.fullmatch(r"\d{1,2}\.", w[4]) and w[0] < 30 and int(w[4][:-1]) == len(found) + 1 and len(found) < n:
                found.append((pno, w[1], foot))
    assert len(found) == n, (len(found), n)
    return found


def figures(page):
    """Text-free pictures on a page: image blocks and vector drawings at least 15x8 pt with no word inside (picture options of a question,
    as opposed to matrix brackets, fraction bars and tables, which are thin or hold words)."""
    import pymupdf
    ws = page.get_text("words")
    rects = [pymupdf.Rect(i["bbox"]) for i in page.get_image_info()] + [pymupdf.Rect(d["rect"]) for d in page.get_drawings()]
    out = []
    for r in rects:
        if r.width >= 15 and r.height >= 8 and r.width < page.rect.width - 40:
            if not any(r.x0 <= (w[0] + w[2]) / 2 <= r.x1 and r.y0 <= (w[1] + w[3]) / 2 <= r.y1 for w in ws):
                out.append(r)
    return out


def starts(doc, marks):
    """Top of each question. The printed label sits mid-height of the first line, so a matrix, determinant or fraction starts ABOVE it:
    a question begins just below the previous question's last option line ('(4)' and any wrapped lines), not at its own label."""
    out = []
    for i, (pno, y, foot) in enumerate(marks):
        ws = doc[pno].get_text("words")
        prev_y = marks[i - 1][1] if i and marks[i - 1][0] == pno else 30
        c = [w for w in ws if w[4] == "(4)" and w[0] > 30 and prev_y < w[1] < y - 2]  # options start at x~42 (Maths) or ~85; the label column is x<30
        if c:
            last = max(c, key=lambda w: w[1])
            bottom = last[3]
            figs = sorted(figures(doc[pno]), key=lambda r: r.y0)
            for _ in range(2):  # text lines, then pictures, then the captions under the pictures
                for top_, bot_ in sorted({(round(w[1], 1), w[3]) for w in ws if last[1] < w[1] < y - 8}):  # < y-8: never absorb the next question's own first line
                    if top_ - bottom < 6:
                        bottom = max(bottom, bot_)
                for r in figs:  # picture options drawn around or below the '(4)' label still belong to this question
                    if r.y1 > bottom - 2 and r.y0 < bottom + 14 and r.y1 <= y - 2 and r.y0 > prev_y:
                        bottom = max(bottom, r.y1)
            out.append(min(bottom + 3, y - 2))  # tall option rows (fractions, arrows) can reach the next label: never start below it (ink starts ~2pt under the label's box)
        elif i == 0 or marks[i - 1][0] != pno:
            out.append(34)  # below the running header '304 E/A (3)'
        else:
            out.append(y - 4)
    return out


def crop(pid):
    import pymupdf
    p = PAPERS[pid]
    assert "book" not in p, pid  # a paper with "book" shares the images of its booklet
    doc = pymupdf.open(SRC / p["pdf"])
    marks = labels(doc, p["n"])
    tops = starts(doc, marks)
    dest = REPO / "content/img/cuet_ug" / pid
    dest.mkdir(parents=True, exist_ok=True)
    for i, (pno, y, foot) in enumerate(marks):
        nxt = marks[i + 1] if i + 1 < len(marks) else None
        segs = []
        eng = english_pages(doc)
        for q in [x for x in eng if pno <= x <= (nxt[0] if nxt else pno)]:
            ws = doc[q].get_text("words")
            foot = min((w[1] for w in ws if w[4] == "SPACE"), default=doc[q].rect.height - 30)  # 'SPACE FOR ROUGH WORK'
            top_y = tops[i] if q == pno else 34  # 34 = below the running header '304 E/A (3)'
            bot_y = tops[i + 1] if nxt and q == nxt[0] else foot - 2
            if bot_y - top_y > 10:
                segs.append((q, top_y, bot_y))
        W, H = doc[pno].rect.width - 6, sum(b - a for _, a, b in segs)
        out = pymupdf.open()
        page = out.new_page(width=W, height=H)
        top = 0
        for q, a, b in segs:
            page.show_pdf_page(pymupdf.Rect(0, top, W, top + b - a), doc, q, clip=pymupdf.Rect(3, a, W + 3, b))
            top += b - a
        for dpi in (DPI, 130, 110):
            pix = page.get_pixmap(dpi=dpi, colorspace=pymupdf.csGRAY)
            ink = [r for r in range(pix.height) if min(pix.samples[r * pix.stride:r * pix.stride + pix.width]) < 170]
            if ink and ink[-1] + 14 < pix.height:  # trim the blank tail
                pix = page.get_pixmap(dpi=dpi, colorspace=pymupdf.csGRAY, clip=pymupdf.Rect(0, 0, W, (ink[-1] + 8) * 72 / dpi))
            f = dest / f"q{i + 1:02d}.png"
            pix.save(f)
            if f.stat().st_size <= 190_000:
                break
    return len(marks)


def check(pid):
    """Completeness of the crops of one booklet: every word and every text-free picture on the English question pages lies inside some question's
    crop, and no picture is split by a crop boundary. Returns the list of problems (empty = fine)."""
    import pymupdf
    p = PAPERS[pid]
    doc = pymupdf.open(SRC / p["pdf"])
    marks = labels(doc, p["n"])
    tops = starts(doc, marks)
    eng = english_pages(doc)
    spans = {pg: [] for pg in eng}
    for i, (pno, y, foot) in enumerate(marks):
        nxt = marks[i + 1] if i + 1 < len(marks) else None
        for q in [x for x in eng if pno <= x <= (nxt[0] if nxt else pno)]:
            ws = doc[q].get_text("words")
            f = min((w[1] for w in ws if w[4] == "SPACE"), default=doc[q].rect.height - 30)
            a = tops[i] if q == pno else 34
            b = tops[i + 1] if nxt and q == nxt[0] else f - 2
            if b - a > 10:
                spans[q].append((a, b))
    qpages, bad = {m[0] for m in marks}, []
    for pg in eng:
        if pg not in qpages and pg >= max(qpages):  # back-cover instructions
            continue
        ws = doc[pg].get_text("words")
        f = min((w[1] for w in ws if w[4] == "SPACE"), default=doc[pg].rect.height - 30)
        inside = lambda mid: any(a <= mid <= b for a, b in spans[pg])
        bad += [(pg + 1, round(w[1]), w[4]) for w in ws if 34 <= w[1] and w[3] <= f - 1 and w[4].strip() and not inside((w[1] + w[3]) / 2)]
        bounds = {round(v, 1) for a, b in spans[pg] for v in (a, b) if v > 34}
        for r in figures(doc[pg]):
            if 34 <= r.y0 and r.y1 <= f and not inside((r.y0 + r.y1) / 2):
                bad.append((pg + 1, "figure", round(r.y0)))
            bad += [(pg + 1, "figure split at", round(v)) for v in bounds if r.y0 + 2 < v < r.y1 - 2 and r.height < 400]
    return bad


def build(pid):
    p = PAPERS[pid]
    tags = json.loads((DATA / f"{pid}.json").read_text())
    tf = DATA / f"{pid}.text.json"  # text pass (tools/papers/cuet_text.py): LaTeX stem/options, diagrams, explanation, tag; without it the crop is the stem
    texts = json.loads(tf.read_text()) if tf.exists() else {}
    key = key_table(p["key"])
    assert sorted(key) == list(range(1, p["n"] + 1)), (pid, len(key))
    sid = SUBJECT_ID[p["code"]]
    book = p.get("book", pid)
    sections = p.get("sections") or [("A", p["subject"], 1, p["n"], p["attempt"])]
    section_of = lambda n: next(sc[0] for sc in sections if sc[2] <= n <= sc[3])
    qs = []
    for n in p.get("qnos", range(1, p["n"] + 1)):
        t, tx = dict(tags[str(n)]), texts.get(str(n))
        if tx:
            t["tag"], t["solution"] = tx.get("tag") or t["tag"], tx["explanation"]
            t["flag"] = tx.get("flag") or t.get("flag")
        c, sub = t["tag"].split("/")
        assert c in TAXO[sid] and sub in TAXO[sid][c], (pid, n, t["tag"])
        dropped = key[n].startswith("Drop")  # NTA dropped the question: no correct option, left out of scoring
        ks = [] if dropped else [int(x) - 1 for x in key[n].split(",")]
        q = {"id": f"cuet_ug-{pid}-q{n:02d}", "number": n, "section": section_of(n), "subject": sid, "chapter": c, "subtopic": sub, "type": "mcq", "marks": 5, "negative": 1,
             "stem": f"![Q{n}](img/cuet_ug/{book}/q{n:02d}.png)", "options": ["", "", "", ""], "answer": ks[0] if ks else None}
        if tx:
            figs = lambda s: re.sub(r"\[\[FIG(\d+)\]\]", lambda m: f"![](img/cuet_ug/{book}/q{n:02d}-f{m[1]}.png)", s)
            q["stem"], q["options"] = figs(tx["stem"]), [figs(o) for o in tx["options"]]
        if dropped:
            q["dropped"], q["flag"] = True, "Dropped by the exam body (no correct option)."
        if len(ks) > 1:
            q["alt_answers"] = ks[1:]  # NTA: more than one correct option -> marks for any of them
        if t.get("flag"):
            q["flag"] = t["flag"]
        q.update({"solution": t["solution"], "images": [], "reviewed": False, "verification": "official_key", "verified": True})
        qs.append(q)
    d = p["date"]
    label = f"{p['subject']} · {int(d[8:])} {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][int(d[5:7]) - 1]}"
    meta = {"source": f"CUET UG 2024 · {label}", "exam": "cuet_ug", "year": 2024, "paper": pid, "label": label, "date": d, "subject": p["subject"], "subject_code": p["code"],
            "duration_min": p["minutes"], "total_marks": p["marks"], "interface": "jee", "option_labels": "1234", "practice": True,
            "source_url": p["url"], "key_url": KEY_URL,
            "license": "Question paper and final answer key: National Testing Agency (CUET UG 2024, OMR test). Reproduced for education; solutions original.",
            "sections": [{"id": sc[0], "name": sc[1], "group": p["subject"], "type": "mcq", "attempt_limit": sc[4]} for sc in sections], "negative_fraction": {},
            "notes": f"Booklet code A. {'Answer all 15 of Section A and 25 of the 35 in the B section' if 'qnos' in p else 'Answer any ' + str(p['attempt']) + ' of ' + str(p['n'])}: +5 correct, -1 wrong (as printed on the booklet), {p['minutes']} min, {p['marks']} marks. "
                     "Questions with two official keys accept either. Key: NTA final answer key (OMR)."}
    out = REPO / "content/pyq/cuet_ug" / f"{pid}.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"meta": meta, "questions": qs}, indent=1, ensure_ascii=False))
    return out, sum(1 for q in qs if q.get("alt_answers"))


if __name__ == "__main__":
    if sys.argv[1:] == ["check"]:
        for pid in PAPERS:
            if "book" not in PAPERS[pid]:
                print(pid, "problems:", check(pid))
    elif sys.argv[1:] == ["crop"]:
        for pid in PAPERS:
            if "book" not in PAPERS[pid]:
                print(pid, crop(pid), "crops")
    else:
        for pid in sorted(f.stem for f in DATA.glob("*.json") if not f.stem.endswith(".text")):
            print(pid, *build(pid))
