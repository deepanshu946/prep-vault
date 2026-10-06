#!/usr/bin/env python3
"""ICAI CA Foundation study material: the MCQ exercises at the end of the Paper 3 chapters (answers listed per exercise) and the Paper 4 "Questions for Practice" booklet
(237 MCQs, answers at the end). Same method as tools/ca_bank_pdf.py (clean text layer read as text, the rest by PaddleOCR-VL, KaTeX gate), the chapter gives each file its label.
    .venv/bin/python tools/ca_study_pdf.py download|crop|build [unit ...]      (then `.venv/bin/python tools/ca_bank_pdf.py read` for the pictures that need Paddle)
Units: p3ch02a (Paper 3, chapter 2, exercise A) ... and p4ch01 (Paper 4, chapter 1 of the practice booklet).
"""
import json, re, subprocess, sys
from pathlib import Path

import pymupdf

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
from jee_main import crop_rows, write_png  # noqa: E402
import ca_bank_pdf as bp  # noqa: E402

PDFS = bp.PDFS.parent / "study"
ICAI = "https://resource.cdn.icai.org/"
P3 = {  # chapter key -> (pdf file id, taxonomy chapter, title)
    "ch01": ("93822bos-aps6110-p3-ch1", "ca-bm/ratio-and-proportion-indices-and-logarithms", "Ratio and Proportion, Indices, Logarithms"),
    "ch02": ("93823bos-aps6110-p3-ch2", "ca-bm/equations", "Equations"), "ch03": ("93824bos-aps6110-p3-ch3", "ca-bm/linear-inequalities", "Linear Inequalities"),
    "ch04": ("93825bos-aps6110-p3-ch4", "ca-bm/mathematics-of-finance", "Mathematics of Finance"), "ch05": ("93826bos-aps6110-p3-ch5", "ca-bm/permutations-and-combinations", "Permutations and Combinations"),
    "ch06": ("93827bos-aps6110-p3-ch6", "ca-bm/sequence-and-series", "Sequence and Series"), "ch07": ("93828bos-aps6110-p3-ch7", "ca-bm/sets-relations-and-functions", "Sets, Relations and Functions"),
    "ch08": ("93829bos-aps6110-p3-ch8", "ca-bm/differential-and-integral-calculus", "Differential and Integral Calculus"),
    "ch09": ("93830bos-aps6110-p3-ch9", "ca-lr/number-series-coding-decoding-and-odd-man-out", "Number Series, Coding and Decoding and Odd Man Out"),
    "ch10": ("93831bos-aps6110-p3-ch10", "ca-lr/direction-tests", "Direction Tests"), "ch11": ("93832bos-aps6110-p3-ch11", "ca-lr/seating-arrangements", "Seating Arrangements"),
    "ch12": ("93833bos-aps6110-p3-ch12", "ca-lr/blood-relations", "Blood Relations"),
    "ch13a": ("93834bos-aps6110-p3-ch13u1", "ca-stat/statistical-representation-of-data", "Statistical Representation of Data"), "ch13b": ("93835bos-aps6110-p3-ch13u2", "ca-stat/sampling", "Sampling"),
    "ch14a": ("93836bos-aps6110-p3-ch14u1", "ca-stat/measures-of-central-tendency-and-dispersion", "Measures of Central Tendency"),
    "ch14b": ("93837bos-aps6110-p3-ch14u2", "ca-stat/measures-of-central-tendency-and-dispersion", "Dispersion"),
    "ch15": ("93838bos-aps6110-p3-ch15", "ca-stat/probability", "Probability"), "ch16": ("93839bos-aps6110-p3-ch16", "ca-stat/theoretical-distributions", "Theoretical Distributions"),
    "ch17": ("93840bos-aps6110-p3-ch17", "ca-stat/correlation-and-regression", "Correlation and Regression"), "ch18": ("93841bos-aps6110-p3-ch18", "ca-stat/index-numbers", "Index Numbers"),
}
P4QP = "93844bos-aps6111-p4-qp"
P4CH = {1: "introduction-to-business-economics", 2: "theory-of-demand-and-supply", 3: "theory-of-production-and-cost", 4: "price-determination-in-different-markets", 5: "determination-of-national-income",
        6: "business-cycles", 7: "public-finance", 8: "money-market", 9: "international-trade", 10: "indian-economy"}
INSTR = re.compile(r"(?i)choose the (most )?(appropriate|correct)|pick (up )?the correct|select the (most )?(appropriate|correct)")
OPT_D = re.compile(r"^\(?d\)")
TOP, SIDE = 48, 22


def download():
    PDFS.mkdir(parents=True, exist_ok=True)
    for fid in [v[0] for v in P3.values()] + [P4QP]:
        f = PDFS / f"{fid}.pdf"
        if not f.exists() or f.stat().st_size < 5000:
            subprocess.run(["curl", "-sL", "-A", "Mozilla/5.0", "--max-time", "120", "-o", str(f), ICAI + fid + ".pdf"])
        print(fid, "ok" if f.exists() and f.read_bytes()[:4] == b"%PDF" else "FAILED")


def limits(doc, p):
    """(top, bottom) pt of the page's content: below the running header, above the copyright line."""
    ws = doc[p].get_text("words")
    foot = min([w[1] for w in ws if w[4] == "©"] + [doc[p].rect.height - 30])
    return TOP, foot - 2


def tokens(doc, lo, hi):
    """Question-number tokens ("12.") between positions lo=(page, y) and hi=(page, y), in reading order, in the left margin column."""
    out = []
    for p in range(lo[0], hi[0] + 1):
        for w in sorted(doc[p].get_text("words"), key=lambda w: (round(w[1]), w[0])):
            if re.fullmatch(r"\d{1,3}\.>?", w[4]) and w[0] < doc[p].rect.width * 0.25 and (p, w[1]) >= lo and (p, w[1]) < hi:
                out.append((p, w[1], w[0], int(w[4].rstrip(">")[:-1])))
    if not out:
        return []
    import collections
    modal = collections.Counter(round(t[2] / 3) for t in out).most_common(1)[0][0]
    return [t for t in out if abs(round(t[2] / 3) - modal) <= 1]


def run_from_one(toks):
    """The tokens that count 1, 2, 3 ... (stops where the numbering breaks: the textbook's worked examples start again at 1)."""
    out, want = [], 1
    for t in toks:
        if t[3] == want:
            out.append(t)
            want += 1
        elif out:
            break
    return out


def emit(unit, doc, qlist, pages_px):
    """qlist = [(n, [(page, y0, y1), ...])] -> WORK/<unit>/qNN.png + text.json."""
    out = bp.WORK / unit
    out.mkdir(parents=True, exist_ok=True)
    layer = {}
    for n, segs in qlist:
        rows = []
        for p, a, b in segs:
            w, h, rgb = pages_px(p)
            rows += crop_rows((w, h, rgb), int(max(0, a) * bp.K), int(min(h / bp.K, b) * bp.K), int(SIDE * bp.K), int((doc[p].rect.width - SIDE) * bp.K))
        write_png(out / f"q{n:02d}.png", rows, int((doc[0].rect.width - 2 * SIDE) * bp.K))
        layer[n] = "\n".join(doc[p].get_text("text", clip=pymupdf.Rect(0, max(0, a), doc[p].rect.width, b)) for p, a, b in segs)
    (out / "text.json").write_text(json.dumps(layer, ensure_ascii=False))


def segments(doc, toks, end):
    """[(n, segs)] for consecutive question tokens; the last question ends at `end` = (page, y) (or below its last option 'd)')."""
    res = []
    for i, (p, y, x, n) in enumerate(toks):
        nxt = toks[i + 1] if i + 1 < len(toks) else None
        segs = []
        if nxt and nxt[0] == p:
            segs.append((p, y - 3, nxt[1] - 3))
        else:
            last_p = nxt[0] if nxt else end[0]
            for q in range(p, last_p + 1):
                top, bot = limits(doc, q)
                a = y - 3 if q == p else top
                b = (nxt[1] - 3) if nxt and q == nxt[0] else (end[1] if not nxt and q == end[0] else bot)
                segs.append((q, a, b))
        if not nxt:  # last of its exercise: cut under its last option line instead of running into the next paragraph
            dpos = [(q, w[3]) for q in range(p, end[0] + 1) for w in doc[q].get_text("words") if OPT_D.match(w[4]) and (q, w[1]) > (p, y) and (q, w[1]) < end]
            if dpos:
                q, yb = dpos[0]
                segs = [s for s in segs if s[0] <= q]
                segs[-1] = (segs[-1][0], segs[-1][1], min(segs[-1][2], yb + 20))
        res.append((n, segs))
    return res


HEAD = re.compile(r"(?i)^(exercise\b[^\n]*|set\s*:?\s*[A-Z])$")


def norm_head(t):
    return re.sub(r"[^a-z0-9]", "", t.lower())


def headings(doc):
    """[(page, y, normalised label)] of the short heading lines "EXERCISE (B)", "Exercise 4(a)", "Set A" (question side and answer side alike)."""
    out = []
    for p in range(len(doc)):
        for b in doc[p].get_text("blocks"):
            t = " ".join(b[4].split())
            if len(t) <= 22 and HEAD.match(t) and b[0] < 150:
                out.append((p, b[1], norm_head(t)))
    return out


def answers_p3(qpdf):
    """{normalised heading: {n: 0-based}} from the answer blocks ("Exercise (A)" / "Set A", then "1. (b) 2. (a) ...")."""
    txt = subprocess.run(["pdftotext", "-layout", str(qpdf), "-"], capture_output=True, text=True).stdout
    keyline = re.compile(r"^\s*(\d{1,3}\.?\s*\(?[a-dA-D]\)\s*[,&]?\s*){2,}")
    lines, out, cur = txt.splitlines(), {}, None
    for i, l in enumerate(lines):
        t = " ".join(l.split())
        if len(t) <= 22 and HEAD.match(t):
            cur = norm_head(t)
        elif cur and keyline.match(l):
            for n, a in re.findall(r"(\d{1,3})\.?\s*\(?([a-dA-D])\)", l):
                out.setdefault(cur, {}).setdefault(int(n), "abcd".index(a.lower()))
        elif cur and t and not keyline.match(l) and not re.match(r"(?i)(©|the institute|business mathematics|statistics|logical|\d+\.\d+)", t) and len(t) > 30:
            cur = None  # prose again: the answer lines are over
    return out


def crop_p3(ch):
    fid, label, title = P3[ch]
    pdf = PDFS / f"{fid}.pdf"
    doc = pymupdf.open(pdf)
    keys = answers_p3(pdf)
    heads = headings(doc)
    if not keys:
        print(f"{ch}: no answer blocks: skipped")
        return 0
    labs = list(keys)
    last = {l: max(h for h in heads if h[2] == l)[:2] for l in labs if any(h[2] == l for h in heads)}  # the answer-side heading of each label (the last one)
    ans_start = min(last.values()) if last else (len(doc) - 1, 0)
    first = {l: min(h for h in heads if h[2] == l)[:2] for l in labs if sum(1 for h in heads if h[2] == l) >= 2}
    if len(first) == len(labs):  # the exercises are headed in the text
        starts = [(l, first[l]) for l in labs]
    else:  # the heading is a picture: the instruction line "Choose the most appropriate option" opens each exercise, in the same order as the answer blocks
        instr = [(p, b[1]) for p in range(len(doc)) for b in doc[p].get_text("blocks") if INSTR.search(b[4]) and (p, b[1]) < ans_start]
        if len(instr) < len(labs):
            print(f"{ch}: {len(labs)} answer blocks but {len(instr)} exercise openings: skipped")
            return 0
        starts = list(zip(labs, instr[-len(labs):]))
    pages = {}
    def px(p):
        if p not in pages:
            pix = doc[p].get_pixmap(matrix=pymupdf.Matrix(bp.K, bp.K), colorspace=pymupdf.csRGB, alpha=False)
            pages[p] = (pix.width, pix.height, pix.samples)
        return pages[p]
    n_all, done = 0, 0
    order = sorted(starts, key=lambda x: x[1])
    for i, (lab, pos) in enumerate(order):
        end = order[i + 1][1] if i + 1 < len(order) else ans_start
        toks = run_from_one(tokens(doc, pos, end))
        key = keys[lab]
        if len(toks) != len(key):
            print(f"{ch} {lab}: {len(toks)} questions but {len(key)} answers: skipped")
            continue
        unit = f"sm_p3_{ch}_{lab}"
        emit(unit, doc, segments(doc, toks, end), px)
        (bp.WORK / unit / "key.json").write_text(json.dumps(key))
        n_all += len(toks)
        done += 1
    print(f"{ch}: {n_all} questions in {done} of {len(labs)} exercises")
    return n_all


def crop_p4():
    pdf = PDFS / f"{P4QP}.pdf"
    doc = pymupdf.open(pdf)
    ans = None
    chap = []  # (page, y, chapter number)
    for p in range(len(doc)):
        ws = doc[p].get_text("words")
        for i, w in enumerate(ws):
            if w[4] == "Answers" and w[0] < 120 and p > 5 and ans is None and re.search(r"\(\w\)", doc[p].get_text()[doc[p].get_text().find("Answers"):][:400] or ""):
                ans = (p, w[1])
            m = re.fullmatch(r"(?i)chapter\W*(\d{1,2})?", w[4])
            if w[4].upper().startswith("CHAPTER") and w[0] > 150:
                nums = re.findall(r"\d+", " ".join(x[4] for x in ws[i:i + 3]))
                if nums:
                    chap.append((p, w[1], int(nums[0])))
    if ans is None:
        print("p4: no answers section")
        return 0
    toks = run_from_one(tokens(doc, (0, 0), ans))
    # the booklet numbers its questions continuously (1..237)
    pages = {}
    def px(p):
        if p not in pages:
            pix = doc[p].get_pixmap(matrix=pymupdf.Matrix(bp.K, bp.K), colorspace=pymupdf.csRGB, alpha=False)
            pages[p] = (pix.width, pix.height, pix.samples)
        return pages[p]
    txt = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, text=True).stdout
    key = {int(n): "abcd".index(a.lower()) for n, a in re.findall(r"(?<![\w.])(\d{1,3})[.,]?\s*\(([a-dA-D])\)", txt[txt.rfind("Answers"):])}
    by_ch = {}
    for t in toks:
        c = [h[2] for h in chap if (h[0], h[1]) <= (t[0], t[1])]
        by_ch.setdefault(c[-1] if c else 1, []).append(t)
    segs_all = dict(segments(doc, toks, ans))
    total = 0
    for c, ts in by_ch.items():
        unit = f"sm_p4ch{c:02d}"
        emit(unit, doc, [(t[3], segs_all[t[3]]) for t in ts], px)
        (bp.WORK / unit / "key.json").write_text(json.dumps({t[3]: key[t[3]] for t in ts if t[3] in key}))
        total += len(ts)
    print(f"p4: {len(toks)} questions in {len(by_ch)} chapters, {len(key)} answers")
    return total


def build(unit):
    d = bp.WORK / unit
    if not (d / "text.json").exists():
        return 0
    key = {int(k): v for k, v in json.loads((d / "key.json").read_text()).items()}
    qs, n_text, n_ocr = bp.entries(unit, key)
    if unit.startswith("sm_p3_"):
        _, _, ch, lab = unit.split("_", 3)
        label, title, paper = P3[ch][1], P3[ch][2], "Paper 3 Quantitative Aptitude"
        url = ICAI + P3[ch][0] + ".pdf"
        name = f"CA Foundation {paper} ICAI study material, {title}: {lab}"
    else:
        c = int(unit[-2:])
        label, paper = "ca-econ/" + P4CH[c], "Paper 4 Business Economics"
        url = ICAI + P4QP + ".pdf"
        name = f"CA Foundation {paper} ICAI practice questions, chapter {c}"
    bp.SRCJ.mkdir(parents=True, exist_ok=True)
    (bp.SRCJ / f"{unit}.json").write_text(json.dumps({"url": url, "title": name, "course": "CA Foundation ICAI study material", "fetched": "2026-10-06", "questions": qs}, indent=1, ensure_ascii=False))
    labels = json.loads(LABELS.read_text()) if LABELS.exists() else {}
    labels[unit] = label
    LABELS.write_text(json.dumps(labels, indent=1, sort_keys=True) + "\n")
    if label.startswith("ca-econ"):
        sj = json.loads(SUBJ.read_text()) if SUBJ.exists() else {}
        sj[unit] = "ca-econ"
        SUBJ.write_text(json.dumps(sj, indent=1, sort_keys=True) + "\n")
    print(f"{unit}: {len(qs)} questions ({n_text} text layer, {n_ocr} picture), key rows {len(key)}")
    return len(qs)


LABELS = bp.SRCJ.parent / "ca_foundation.labels.json"
SUBJ = bp.SRCJ.parent / "ca_foundation.subjects.json"

if __name__ == "__main__":
    cmd = sys.argv[1]
    if cmd == "download":
        download()
    elif cmd == "crop":
        for ch in P3:
            crop_p3(ch)
        crop_p4()
    elif cmd == "build":
        for d in sorted(x for x in bp.WORK.glob("sm_p*") if x.name.startswith(("sm_p3_", "sm_p4ch"))):  # (an earlier test run left sm_p3chNNx folders)
            if not sys.argv[2:] or d.name in sys.argv[2:]:
                build(d.name)
    elif cmd == "read":
        bp.read([d.name for d in sorted(bp.WORK.glob("sm_p*"))])
