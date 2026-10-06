#!/usr/bin/env python3
"""ICAI CA Foundation MTP / RTP PDFs (tools/ca_bank_sources.py) -> bank questions (sources/web/icai/ca_foundation/<id>_p<n>.json, the schema tools/webbank.py reads).

The PDFs have a text layer, but fractions and exponents are scattered over several lines in it, so a question is read from its picture like every scan in this project:
  crop  : PyMuPDF finds the question numbers ("12." at the left margin, in order 1..N) and cuts one PNG per question (a question may run over a page break)
  read  : PaddleOCR-VL (ingestion/paddle_worker.py, GPU, one job at a time)
  build : option split (gemini.paddle_entry), the key from the answer PDF's typed table (RTP: last page of the same PDF), gates (4 options, key present, KaTeX renders), json
    .venv/bin/python tools/ca_bank_pdf.py crop|read|build [id ...]      (no id = all)
"""
import json, re, subprocess, sys
from pathlib import Path

import pymupdf

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
sys.path.insert(0, str(REPO / "ingestion"))
from jee_main import crop_rows, write_png  # noqa: E402
from ca_bank_sources import MTP, RTP, OUT as PDFS, S, ICAI  # noqa: E402

WORK = REPO / "data" / "ca_bank_v2"
SRCJ = REPO / "sources" / "web" / "icai" / "ca_foundation"
DPI = 200
MON = {"01": "January", "05": "May", "06": "June", "09": "September"}
K = DPI / 72
NUMTOK = re.compile(r"^(\d{1,3})\.$")


def units():
    """[(unit id, paper, question pdf, answer pdf or None, expected n)]"""
    for sid, papers in MTP.items():
        for p in papers:
            yield f"{sid}_p{p}", p, PDFS / f"{sid}_p{p}_q.pdf", PDFS / f"{sid}_p{p}_a.pdf"
    for sid, papers in RTP.items():
        for p in papers:
            yield f"{sid}_p{p}", p, PDFS / f"{sid}_p{p}.pdf", None


def starts(doc):
    """[(n, page, y_top pt)]: the question numbers, in order 1, 2, 3 ... at the left margin (stops at the answer section)."""
    import collections
    cand = []  # every "12." token with its position
    for pno, page in enumerate(doc):
        words = page.get_text("words")
        stop = next((w[1] for w in words if re.match(r"(?i)^(suggested|answers?)$", w[4]) and w[0] < 200 and pno > 0), None) if re.search(r"(?i)suggested answers|^ANSWER", page.get_text()) else None
        for w in sorted(words, key=lambda w: (round(w[1]), w[0])):
            if NUMTOK.match(w[4]) and w[0] < page.rect.width * 0.25 and (stop is None or w[1] < stop):
                cand.append((pno, w[1], w[0], int(w[4][:-1])))
        if stop is not None:
            break
    if not cand:
        return []
    modal = collections.Counter(round(c[2] / 4) for c in cand).most_common(1)[0][0]  # the margin column every question number sits in (a "2." inside a stem is elsewhere)
    col = [c for c in cand if abs(round(c[2] / 4) - modal) <= 1]
    out, prev = [], 0
    for c in col:  # printed numbers repaired: a repeated number (ICAI's own typo "6." twice) is the next one; a number ahead of the count means a token was lost before it
        n = c[3] if c[3] > prev + 1 and c[3] <= prev + 4 else prev + 1
        out.append((n, c[0], c[1]))
        prev = n
    return out


MATH = re.compile(r"[√∑∫×÷≤≥≠∈∪∩πθ²³⁰¹⁴⁵⁶⁷⁸⁹ⁿ∞±→⇒^_]|\\")


def clean_text(t):
    """The question as text when its text layer is plain prose (-> [stem, [4 options]]), else None (the picture goes to the reader). A fraction or exponent in the PDF
    leaves 1-3 character lines of its own, a table leaves short numeric lines: those questions are read from the picture."""
    lines = [l.strip() for l in t.splitlines() if l.strip()]
    if len(lines) > 1 and re.fullmatch(r"\d{1,3}", lines[0]) and re.match(r"\d{1,3}\s*[.)]", lines[1]):
        lines = lines[1:]  # the previous page's number caught by the clip
    body = [l for l in lines if not re.fullmatch(r"\(?[a-dA-D]\)?", l)]
    if any(len(l) <= 3 and not re.fullmatch(r"\d{1,3}\.|[A-Za-z]{2,3}", l) for l in body) or MATH.search(t):
        return None
    flat = re.sub(r"\s+", " ", " ".join(lines)).replace("`", "₹")  # the PDFs' font prints the rupee sign as a backtick in the text layer
    flat = re.sub(r"^\d{1,3}\s*[.)]\s*", "", flat)
    parts = re.split(r"\(([a-dA-D])\)\s*", flat)
    if len(parts) != 9 or [p.lower() for p in parts[1::2]] != list("abcd") or not parts[0].strip():
        return None
    return [parts[0].strip(), [p.strip() for p in parts[2::2]]]


def crop(unit, qpdf):
    doc = pymupdf.open(qpdf)
    st = starts(doc)
    if len(st) < 20:
        print(f"{unit}: only {len(st)} question numbers found")
        return 0
    pages = {}
    def page_px(p):
        if p not in pages:
            pix = doc[p].get_pixmap(matrix=pymupdf.Matrix(K, K), colorspace=pymupdf.csRGB, alpha=False)
            pages[p] = (pix.width, pix.height, pix.samples)
        return pages[p]
    def foot(p):  # a lone page number at the bottom
        ws = [w for w in doc[p].get_text("words") if w[1] > doc[p].rect.height * 0.9 and re.fullmatch(r"\d{1,3}", w[4])]
        return min((w[1] for w in ws), default=doc[p].rect.height - 28) - 2
    out = WORK / unit
    out.mkdir(parents=True, exist_ok=True)
    layer = {}
    for i, (n, p, y) in enumerate(st):
        segs = []
        nxt = st[i + 1] if i + 1 < len(st) else None
        if nxt and nxt[1] == p:
            segs.append((p, y - 3, nxt[2] - 3))
        else:
            segs.append((p, y - 3, foot(p)))
            last = nxt[1] if nxt else min(len(doc) - 1, p + 1)
            for q in range(p + 1, last + 1):  # the question runs on to following pages (up to the next number)
                if nxt is None and q > p:
                    # last question: the next page only if it starts with option text, not with the answer section
                    t = doc[q].get_text()[:300]
                    if re.search(r"(?i)answer|suggested", t):
                        break
                segs.append((q, 28, (nxt[2] - 3) if nxt and q == nxt[1] else foot(q)))
        rows = []
        for p2, a, b in segs:
            w, h, rgb = page_px(p2)
            rows += crop_rows((w, h, rgb), int(max(0, a) * K), int(min(h / K, b) * K), int(22 * K), int(min(w / K, doc[p2].rect.width - 22) * K))
        write_png(out / f"q{n:02d}.png", rows, int((doc[0].rect.width - 44) * K))
        layer[n] = "\n".join(doc[p2].get_text("text", clip=pymupdf.Rect(0, max(0, a), doc[p2].rect.width, b)) for p2, a, b in segs)
    (out / "text.json").write_text(json.dumps(layer, ensure_ascii=False))
    print(f"{unit}: {len(st)} question images, {sum(clean_text(t) is not None for t in layer.values())} with a clean text layer")
    return len(st)


def key_from_pdf(path):
    """{n: 0-based option} from a typed answer table ("1. (b)  2. (b) ..." or "1 b", RTP "1. (A)")."""
    txt = subprocess.run(["pdftotext", "-layout", str(path), "-"], capture_output=True, text=True).stdout
    i = max(txt.upper().rfind("SUGGESTED ANSWERS"), 0)
    pairs = re.findall(r"(?<![\w.])(\d{1,3})\s*[.:)-]?\s*\(?([a-dA-D])\)?(?![\w])", txt[i:])
    key = {}
    for n, a in pairs:
        n = int(n)
        if 1 <= n <= 100 and n not in key:
            key[n] = "abcd".index(a.lower())
    return key


def read(units_):
    """One Paddle job (the model loads once) over every question whose text layer is not clean; results in WORK/read_all.json (resumable, plus any older per-unit read.json)."""
    items = []
    for unit in units_:
        d = WORK / unit
        layer = json.loads((d / "text.json").read_text()) if (d / "text.json").exists() else {}
        old = json.loads((d / "read.json").read_text()) if (d / "read.json").exists() else {}
        for f in sorted(d.glob("q*.png")):
            n = int(f.stem[1:])
            if clean_text(layer.get(str(n), "")) is None and f.stem not in old:
                items.append({"key": f"{unit}/{f.stem}", "path": str(f)})
    print(len(items), "pictures to read")
    if items:
        (WORK / "in_all.json").write_text(json.dumps(items))
        subprocess.run([str(REPO / ".venv-vlm/bin/python"), str(REPO / "ingestion/paddle_worker.py"), str(WORK / "in_all.json"), str(WORK / "read_all.json")], check=True)


def entries(unit, key):
    """[question rows] of one unit (WORK/<unit>: text.json + reads) with the key applied, and how many came from the text layer / the picture."""
    sys.path.insert(0, str(REPO))
    from ingestion import gemini
    d = WORK / unit
    layer = json.loads((d / "text.json").read_text()) if (d / "text.json").exists() else {}
    rd = json.loads((d / "read.json").read_text()) if (d / "read.json").exists() else {}
    ra = json.loads((WORK / "read_all.json").read_text()) if (WORK / "read_all.json").exists() else {}
    qs, n_text, n_ocr = [], 0, 0
    for n in sorted(int(x) for x in layer):
        ct = clean_text(layer[str(n)])
        if ct:
            stem, opts, looped = ct[0], ct[1], False
            n_text += 1
        else:
            v = rd.get(f"q{n:02d}") or ra.get(f"{unit}/q{n:02d}")
            if not v:
                continue
            raw = re.sub(r"(?m)(^|\s)\(?([a-d])\)(?=\s|$)", lambda m: f"{m[1]}({m[2].upper()})", v["raw"])  # ICAI prints lower-case option labels "(a)" or "a)"; "f(a)" inside math is left alone
            e = gemini.paddle_entry(raw, "ABCD", n=4)
            stem, opts, looped = re.sub(r"^\s*\d{1,3}\s*[.)]\s*", "", e["stem"]), e["options"], bool(v.get("looped"))
            n_ocr += 1
        if looped:  # a read the model kept repeating is not trustworthy
            continue
        qs.append({"n": n, "stem": stem, "options": opts, "site_answer": [key[n]] if n in key else None, "images": [], "looped": looped, "_ocr": not ct})
    ocr = [q for q in qs if q["_ocr"]]
    if ocr:  # math the reader wrote must render in KaTeX (same gate as the PYQs); a question that fails is left out of the bank
        strings = [x for q in ocr for x in [q["stem"]] + q["options"]]
        normed, i, bad = gemini.norm(strings), 0, set()
        for q in ocr:
            k = 1 + len(q["options"])
            if any(x is None for x in normed[i:i + k]) or any(re.sub(r"\$\$", "", t).count("$") % 2 for t in strings[i:i + k]):
                bad.add(q["n"])
            i += k
        qs = [q for q in qs if q["n"] not in bad]
    for q in qs:
        q.pop("_ocr")
    return qs, n_text, n_ocr


def build(unit, paper, qpdf, apdf):
    key = key_from_pdf(apdf if apdf else qpdf)
    qs, n_text, n_ocr = entries(unit, key)
    kind, att = unit.split("_")[0], unit
    SRCJ.mkdir(parents=True, exist_ok=True)
    label = {"mtp": "ICAI Mock Test Paper", "rtp": "ICAI Revision Test Paper"}[kind[:3]]
    ym = kind[3:9] if kind.startswith("mtp") else kind[3:9]
    names = {"3": "Paper 3 Quantitative Aptitude", "4": "Paper 4 Business Economics"}
    (SRCJ / f"{unit}.json").write_text(json.dumps({"url": (S + MTP[unit.split("_")[0]][paper][0]) if kind.startswith("mtp") else RTP[unit.split("_")[0]][paper],
                                                   "title": f"CA Foundation {names[str(paper)]} {label} ({MON[ym[4:]]} {ym[:4]}{(' series ' + unit.split('_')[0][-1]) if kind.startswith('mtp') else ''})", "course": "CA Foundation ICAI MTP and RTP",
                                                   "fetched": "2026-10-06", "questions": qs}, indent=1, ensure_ascii=False))
    ok = sum(1 for q in qs if len(q["options"]) == 4 and q["site_answer"])
    print(f"{unit}: {len(qs)} questions ({n_text} from the text layer, {n_ocr} read from the picture), {ok} with 4 options and a key, key rows {len(key)}")
    return ok


if __name__ == "__main__":
    cmd, ids = sys.argv[1], set(sys.argv[2:])
    us = [u for u in units() if not ids or u[0] in ids]
    if cmd == "crop":
        for unit, p, q, a in us:
            if q.exists():
                crop(unit, q)
    elif cmd == "read":
        read([u[0] for u in us])
    elif cmd == "build":
        for unit, p, q, a in us:
            build(unit, p, q, a)
        subj = {u[0]: "ca-econ" for u in units() if u[1] == 4 and (SRCJ / f"{u[0]}.json").exists()}  # Paper 4 is all Business Economics; Paper 3's subject is inferred by the builder
        (SRCJ.parent / "ca_foundation.subjects.json").write_text(json.dumps(subj, indent=1) + "\n")
