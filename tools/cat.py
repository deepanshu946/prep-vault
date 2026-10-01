"""CAT PYQs from candidate response sheets (sources/cat/raw/<id>.pdf, see tools/cat_fetch_sources.py) -> content/pyq/cat/<paper>.json + one PNG per question.

A response sheet (TCS iON / digialm print) is a list of bordered cells, one per question: "Q.n" + stem (+ the shared passage/data set for RC and DILR
sets) + options with a green tick on the OFFICIAL correct option and red crosses on the others (also when the candidate left it unanswered), or for a
TITA question a "Possible Answer: x" line (official). Under it sits a grey info box with Question Type / Question ID / Status / Chosen Option / Given Answer.

Privacy: the header table holds a candidate's identity and the info box/"Given Answer" hold their responses. None of that is read or published: a crop
stops above the info box, and the tick icons are painted out. Only question id, type, number and the official key are taken from the sheet.
Needs PyMuPDF (/Users/HP/Desktop/Question_bank/.venv/bin/python)."""
import json, re, sys
from pathlib import Path

import pymupdf

sys.path.insert(0, str(Path(__file__).resolve().parent))
import jee_main as J

REPO = Path(__file__).resolve().parent.parent
RAW = REPO / "sources/cat/raw"
DPI = 130
SECTIONS = {"VARC": "Verbal Ability & Reading Comprehension", "DILR": "Data Interpretation & Logical Reasoning", "QA": "Quantitative Ability"}
MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]


class SheetError(SystemExit):
    pass


def _is_green(page, rect):
    """True for the green tick icon, False for the red cross."""
    pm = page.get_pixmap(matrix=pymupdf.Matrix(4, 4), clip=rect)
    s, n = pm.samples, pm.n
    rs = gs = c = 0
    for i in range(0, len(s), n):
        r, g, b = s[i], s[i + 1], s[i + 2]
        if max(r, g, b) - min(r, g, b) > 60:  # coloured pixel (not white/grey)
            rs += r; gs += g; c += 1
    if not c:
        raise SheetError(f"icon at {rect} has no colour")
    return gs > rs


def read_cells(doc):
    """Questions in sheet order. {n, section, type, qid, rect, page, crop_bottom, icons: [(rect, green)], nopts, possible}."""
    out, section, pending = [], None, None
    for page in doc:
        cells = sorted((x["rect"] for x in page.get_drawings() if x["type"] == "f" and x.get("fill") == (1.0, 1.0, 1.0) and 500 < x["rect"].width < 520 and x["rect"].height > 20), key=lambda r: r.y0)
        heads = sorted((b[1], re.search(r"Section\s*:\s*(VARC|DILR|QA)", b[4]).group(1)) for b in page.get_text("blocks") if re.search(r"Section\s*:\s*(VARC|DILR|QA)", b[4]))
        for r in cells:
            if pending:  # a header that closed the previous page applies from this page's first cell on
                section, pending = pending, None
            while heads and heads[0][0] < r.y0:  # a section header above this cell (outside any cell, or at the end of the previous one)
                section = heads.pop(0)[1]
            text = page.get_text("text", clip=r)
            qn = re.search(r"\bQ\.(\d+)\b", text)
            mid = re.search(r"Question ID\s*:\s*(\d+)", text)
            if not mid:
                if qn:
                    raise SheetError(f"p{page.number + 1}: a question cell without an info box (split across pages?): {r}")
                continue
            typ = re.search(r"Question Type\s*:\s*(\w+)", text).group(1)
            if not qn or section is None:
                raise SheetError(f"p{page.number + 1}: question without number or section")
            blocks = [b for b in page.get_text("dict", clip=r)["blocks"] if b["type"] == 0]
            btxt = lambda b: " ".join(s["text"] for l in b["lines"] for s in l["spans"]).strip()
            tq = min(b["bbox"][1] for b in blocks if btxt(b).startswith("Question Type"))
            box = [x["rect"] for x in page.get_drawings() if x["type"] == "fs" and x["rect"].x0 > 300 and x["rect"].y0 < tq < x["rect"].y1 and r.contains(x["rect"])]
            info_top = min(b.y0 for b in box) if box else tq - 6
            q = {"n": int(qn.group(1)), "section": section, "type": typ, "qid": mid.group(1), "page": page.number, "rect": r, "cells": cells, "icons": [], "nopts": 0, "possible": None}
            if typ == "MCQ":
                # the icons are the anchor (one per option, left of its "k." label); passages can contain "1." lines of their own
                imgs = sorted((pymupdf.Rect(i["bbox"]) for i in page.get_image_info() if pymupdf.Rect(i["bbox"]).x1 < 95 and pymupdf.Rect(i["bbox"]).width < 20 and r.contains(pymupdf.Rect(i["bbox"]))), key=lambda i: i.y0)
                for ic in imgs:
                    near = [ln for b in blocks for ln in b["lines"] if re.match(r"^[1-9]\.(\s|$)", "".join(s["text"] for s in ln["spans"]).strip()) and ln["bbox"][0] < 100
                            and abs((ln["bbox"][1] + ln["bbox"][3]) / 2 - (ic.y0 + ic.y1) / 2) < 9]
                    if len(near) != 1:
                        raise SheetError(f"{section} Q.{q['n']}: icon at {ic} has {len(near)} option labels beside it")
                    q["icons"].append((ic, _is_green(page, ic), int("".join(s["text"] for s in near[0]["spans"]).strip()[0])))
                if [k for _, _, k in q["icons"]] != list(range(1, len(imgs) + 1)) or not imgs:
                    raise SheetError(f"{section} Q.{q['n']}: option labels {[k for _, _, k in q['icons']]}")
                q["nopts"] = len(imgs)
                q["crop_bottom"] = info_top - 2
            else:
                pa = re.search(r"Possible Answer\s*:\s*([^\n]+)", text)
                if not pa:
                    raise SheetError(f"{section} Q.{q['n']}: TITA without a possible answer")
                q["possible"] = pa.group(1).strip()
                cs = [b["bbox"][1] for b in blocks if btxt(b).startswith("Case Sensitivity")]
                q["crop_bottom"] = (min(cs) if cs else info_top) - 3
            out.append(q)
        if heads:
            pending = heads[-1][1]
    return out


def render(doc, q, path):
    """Paint out the tick/cross icons, drop the watermark, crop the cell above its info box, write a posterised PNG. Returns bytes written."""
    page = doc[q["page"]]
    for im in page.get_image_info(xrefs=True):  # the host's watermark: a big image that spans several cells (figures lie inside one cell)
        b = pymupdf.Rect(im["bbox"])
        if im["xref"] and b.width > 150 and b.height > 150 and not any(c.contains(b) for c in q["cells"]):
            page.delete_image(im["xref"])
    for ic, _, _ in q["icons"]:
        page.draw_rect(ic + (-1, -1, 1, 1), color=None, fill=(1, 1, 1), overlay=True)
    r = q["rect"]
    clip = pymupdf.Rect(r.x0 + 2, r.y0 + 2, r.x1 - 2, q["crop_bottom"])
    s = DPI / 72
    pm = page.get_pixmap(matrix=pymupdf.Matrix(s, s), clip=clip, colorspace=pymupdf.csRGB, alpha=False)
    rows = [bytearray(pm.samples[y * pm.stride:y * pm.stride + pm.width * 3]) for y in range(pm.height)]
    if q["icons"]:  # the options are printed green (correct) / red (wrong): make them plain dark text so the image does not give the answer away
        for y in range(max(0, int((min(ic.y0 for ic, _, _ in q["icons"]) - clip.y0) * s) - 2), len(rows)):
            row = rows[y]
            for x in range(0, len(row), 3):
                if max(row[x:x + 3]) - min(row[x:x + 3]) > 25:
                    row[x] = row[x + 1] = row[x + 2] = min(row[x:x + 3])
    while len(rows) > 1 and min(rows[-1]) > 200:  # blank rows at the bottom
        rows.pop()
    rows = rows[:len(rows)] + [bytearray(b"\xff" * len(rows[0]))] * 6
    return J.write_png(path, [bytes(x) for x in rows], pm.width)


def key_of(q):
    """0-based option index for an MCQ (the green tick), or the TITA number."""
    if q["type"] == "MCQ":
        green = [k for _, g, k in q["icons"] if g]
        if len(green) != 1:
            raise SheetError(f"{q['section']} Q.{q['n']}: {len(green)} green ticks")
        return green[0] - 1
    v = q["possible"]
    try:
        f = float(v.replace(",", ""))
    except ValueError:
        raise SheetError(f"{q['section']} Q.{q['n']}: possible answer {v!r} is not a number")
    return int(f) if f == int(f) else f


def slug_of(date, slot):
    return f"{date.replace('-', '')}s{slot}"


def build_paper(sid, entry):
    """sid like '2024s1'; entry = a manifest row. Returns (slug, path, meta)."""
    date, slot = entry["date"], entry["slot"]
    year = int(date[:4])
    slug = slug_of(date, slot)
    doc = pymupdf.open(RAW / f"{sid}.pdf")
    qs = read_cells(doc)
    if len(qs) != entry["questions"]:
        raise SheetError(f"{sid}: {len(qs)} questions found, manifest says {entry['questions']}")
    ids = [q["qid"] for q in qs]
    if len(set(ids)) != len(ids):
        raise SheetError(f"{sid}: duplicate question ids")
    order = list(dict.fromkeys(q["section"] for q in qs))
    if order != [s for s in SECTIONS if s in order]:
        raise SheetError(f"{sid}: section order {order}")
    imgdir = J.CONTENT / "img/cat" / slug
    for old in imgdir.glob("q*.png") if imgdir.exists() else []:
        old.unlink()
    out = []
    for i, q in enumerate(qs, 1):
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
        d["verified"] = True
        out.append(d)
    label = f"{int(date[8:])} {MONTHS[int(date[5:7]) - 1]} · Slot {slot}"
    meta = {"source": f"CAT {year} · {label}", "exam": "cat", "year": year, "paper": slug, "label": label, "date": date, "duration_min": 120,
            "total_marks": sum(d["marks"] for d in out), "interface": "cat", "option_labels": "1234", "practice": False,
            "source_url": "https://iimcat.ac.in/", "key_url": "https://iimcat.ac.in/",
            "license": "Question paper and answer key: CAT, conducted by the IIMs. Question images taken from a candidate response sheet (the candidate's details and responses are not used); answers are the official key printed in the sheet.",
            "sections": [{"id": s.lower(), "name": s, "group": s, "type": "mcq", "duration_min": 40} for s in order], "negative_fraction": {}}
    path = J.CONTENT / "pyq/cat" / f"{slug}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({"meta": meta, "questions": out}, indent=1, ensure_ascii=False))
    return slug, path, meta


def manifest():
    return {Path(r["file"]).stem: r for r in map(json.loads, (REPO / "sources/cat/manifest.jsonl").read_text().splitlines())}


if __name__ == "__main__":
    m = manifest()
    for sid in sys.argv[1:]:
        slug, path, meta = build_paper(sid, m[sid])
        print(sid, "->", path.relative_to(REPO), meta["total_marks"], "marks")
