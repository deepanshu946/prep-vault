#!/usr/bin/env python3
"""Hitbullseye's explanations ("Actual CAT" answer-key PDFs, sources/cat/hb/) -> the "show solution" text of our CAT questions.

An explanation is attached to one of our questions only when (1) the question matches a Hitbullseye question clearly (tools/cat_crosscheck.py match_questions: by text, not by
number: they reorder questions) AND (2) the correct option / TITA value of both keys agree (an explanation that argues for another answer than the official key is never shown)
AND (3) for an MCQ every one of our options maps to exactly one of theirs: Hitbullseye reshuffles the options of most questions, so "Option B" in their text is rewritten to
OUR option number ("Option 3"). Explanations that still point at an option by a bare letter afterwards are not attached.
Tables inside an explanation (found by their drawn cell borders) become markdown tables when the cells extract cleanly, else the table is cropped as an image; embedded
pictures are cropped too. Output: tools/cat_solutions/<paper>.json {qNN: {"md", "hb_n", "remapped"}} + content/img/cat/<paper>/qNN-sK.png, applied to content by
`apply()` (no PyMuPDF needed; tools/papers/cat_all.py calls it on every build).
Run: .venv/bin/python tools/cat_solutions.py [paper ...]
"""
import json, re, sys
from pathlib import Path

try:
    import pymupdf  # only needed to read the Hitbullseye PDFs (build), not to apply the stored explanations
except ImportError:  # pragma: no cover
    pymupdf = None

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
sys.path.insert(0, str(REPO))

OUT = REPO / "tools/cat_solutions"
IMG = REPO / "content/img/cat"
LIG = str.maketrans({"ﬀ": "ff", "ﬁ": "fi", "ﬂ": "fl", "ﬃ": "ffi", "ﬄ": "ffl", " ": " "})
HEADER_NOISE = re.compile(r"^(Actual CAT 20\d\d\s*Slot\s*-?\s*[IV]+|\d{1,3})$")


# ---------------------------------------------------------------- reading the Hitbullseye PDF
def _lines(page, x_min=0):
    """[(rect, text)] of text lines, reading order."""
    out = []
    for b in page.get_text("dict")["blocks"]:
        if b["type"] == 0:
            for l in b["lines"]:
                r = pymupdf.Rect(l["bbox"])
                t = "".join(s["text"] for s in l["spans"]).strip()
                if t and r.x0 >= x_min:
                    out.append((r, t))
    return sorted(out, key=lambda x: (x[0].y0, x[0].x0))


def fmt_of(hb_id):
    return "C" if hb_id.startswith("2024") else "A"


def markers(doc, fmt):
    """[(page, y0, y1, n)] question markers of the explanation part, in reading order. A/B: 'QNo:- n ,Correct Answer:- k' lines. C (2024): a lone 'n.' in the left column."""
    out, started = [], fmt != "C"
    for p in doc:
        lines = _lines(p)
        if not started:
            started = any(t.startswith("Explanation") for _, t in lines)
            if not started:
                continue
        for r, t in lines:
            if fmt == "C":
                if re.fullmatch(r"\d{1,2}\.", t) and r.x0 < 80 and r.y0 > 95 and 0 < int(t[:-1]) - (out[-1][3] if out else 0) <= 3:  # question numbers only ever increase (an "1." inside an explanation is no marker)
                    out.append((p.number, r.y0, r.y1, int(t[:-1])))
            else:
                m = re.match(r"QNo:-\s*(\d+)\s*,\s*Correct Answer:-", t)
                if m:
                    out.append((p.number, r.y0, r.y1, int(m.group(1))))
    return out


def pieces(doc, marks, fmt):
    """{n: [(page, y0, y1, x0)]}: where each explanation lives (it may run over page breaks)."""
    head = 100 if fmt == "C" else 72
    res = {}
    for i, (pn, y0, y1, n) in enumerate(marks):
        start = y0 - 3 if fmt == "C" else y1 + 1
        x0 = 80 if fmt == "C" else 0
        end_p, end_y = (marks[i + 1][0], marks[i + 1][1] - 3) if i + 1 < len(marks) else (len(doc) - 1, doc[-1].rect.height - 30)
        ps = []
        for p in range(pn, end_p + 1):
            a = start if p == pn else head
            b = end_y if p == end_p else doc[p].rect.height - 30
            if b - a > 4:
                ps.append((p, a, b, x0))
        res[n] = ps
    return res


def _esc(t):
    return t.translate(LIG).replace("$", "\\$").replace("|", "\\|")


def _tables(page, rect):
    """[(Rect, markdown or None)] of the tables inside rect. markdown None = the cells did not extract cleanly (the caller keeps the table as a picture).
    The outer frame of a layout (the 2024 explanation column) is no table."""
    try:
        found = page.find_tables(clip=rect).tables
    except Exception:
        return []
    out = []
    for t in found:
        bb = pymupdf.Rect(t.bbox)
        if bb.width > rect.width * 0.97 and bb.height > rect.height * 0.9:
            continue
        rows = [[re.sub(r"\s+", " ", (c or "").replace("\n", " ")).strip() for c in r] for r in t.extract()]
        rows = [r for r in rows if any(r)]
        cols = [j for j in range(max((len(r) for r in rows), default=0)) if any(j < len(r) and r[j] for r in rows)]
        rows = [[r[j] if j < len(r) else "" for j in cols] for r in rows]
        if len(rows) < 2 or len(cols) < 2:
            if len(t.extract()) >= 2:  # a real multi-row box that is not a text table: keep as a picture
                out.append((bb, None))
            continue
        filled = sum(bool(c) for r in rows for c in r) / (len(rows) * len(cols))
        if filled < 0.4:
            out.append((bb, None))
            continue
        head, body = rows[0], rows[1:]
        md = "\n".join(["| " + " | ".join(_esc(c) for c in head) + " |", "|" + "---|" * len(head)] + ["| " + " | ".join(_esc(c) for c in r) + " |" for r in body])
        out.append((bb, md))
    return out


def extract(doc, hb_id, slug_dir, qkey_of):
    """{n: markdown} for one Hitbullseye file; images/tables that cannot be text are cropped to slug_dir/<qkey>-sK.png ([qkey_of(n)] decides the name)."""
    fmt = fmt_of(hb_id)
    marks = markers(doc, fmt)
    out = {}
    for n, ps in pieces(doc, marks, fmt).items():
        items = []  # (page, y, markdown)
        k = 0
        for pn, y0, y1, x0 in ps:
            page = doc[pn]
            rect = pymupdf.Rect(x0, y0, page.rect.width, y1)
            occupied = []
            for tr, md in _tables(page, rect):
                if md is None:  # not extractable as a clean text table: keep it exactly, as a picture
                    k += 1
                    name = f"{qkey_of(n)}-s{k}.png"
                    slug_dir.mkdir(parents=True, exist_ok=True)
                    page.get_pixmap(matrix=pymupdf.Matrix(2, 2), clip=tr + (-3, -3, 3, 3)).save(str(slug_dir / name))
                    md = f"![table]({slug_dir.relative_to(REPO / 'content').as_posix()}/{name})"
                items.append((pn, tr.y0, md))
                occupied.append(tr)
            for im in page.get_image_info():
                r = pymupdf.Rect(im["bbox"])
                if r.width >= 40 and r.height >= 25 and rect.contains(r) and not any(o.intersects(r) for o in occupied):
                    k += 1
                    name = f"{qkey_of(n)}-s{k}.png"
                    slug_dir.mkdir(parents=True, exist_ok=True)
                    page.get_pixmap(matrix=pymupdf.Matrix(2, 2), clip=r + (-2, -2, 2, 2)).save(str(slug_dir / name))
                    items.append((pn, r.y0, f"![figure]({slug_dir.relative_to(REPO / 'content').as_posix()}/{name})"))
                    occupied.append(r)
            for b in page.get_text("dict", clip=rect)["blocks"]:
                if b["type"] != 0:
                    continue
                br = pymupdf.Rect(b["bbox"])
                if any(o.intersects(br) and abs((o & br).get_area()) > 0.5 * abs(br.get_area()) for o in occupied):
                    continue
                lines = []
                for l in b["lines"]:
                    lr = pymupdf.Rect(l["bbox"])
                    t = "".join(s["text"] for s in l["spans"]).strip()
                    if not t or HEADER_NOISE.match(t) or lr.x0 < x0 or not (y0 <= (lr.y0 + lr.y1) / 2 <= y1) or any(o.intersects(lr) and abs((o & lr).get_area()) > 0.5 * abs(lr.get_area()) for o in occupied):
                        continue
                    lines.append(t)
                if lines:
                    text = ""
                    for t in lines:
                        text += t if not text or text.endswith("-") else " " + t
                    items.append((pn, br.y0, _esc(text)))
        items.sort(key=lambda it: (it[0], it[1]))
        md = "\n\n".join(it[2] for it in items)
        md = re.sub(r"^\s*Explanation\s*:?-?\s*", "", md)  # the label of the "QNo:- n ,Correct Answer:- k  Explanation:- ..." layout
        out[n] = md.strip()
    return out


# ---------------------------------------------------------------- our options <-> theirs
def option_map(ours_opts, hb_opts):
    """{their letter: our option number (1-based)} when every one of our options matches exactly one of theirs (and vice versa), else None."""
    import cat_crosscheck as X
    m = {}
    for i, o in enumerate(ours_opts):
        hit = [L for L, t in hb_opts.items() if X.same(o, t)]
        if len(hit) != 1 or hit[0] in m:
            return None
        m[hit[0]] = i + 1
    return m if len(m) == len(ours_opts) == len(hb_opts) else None


REF = re.compile(r"\b(?P<kw>options?|choices?)(?P<sp>\s*)(?P<seq>\(?[A-D1-4]\)?(?:\s*(?:,|and|&|or|/)\s*\(?[A-D1-4]\)?)*)(?![A-Za-z0-9])", re.I)
CLAIM = [re.compile(r"(?i)\b(?:answer|ans)\b[^.\n]{0,40}?\boptions?\s*\(?([1-4])\)?"),
         re.compile(r"(?i)\boptions?\s*\(?([1-4])\)?\s*(?:being|is|are|will be|would be|should be)?\s*(?:the\s*)?\b(?:correct|right|answer)\b")]
RESIDUAL = re.compile(r"(?:\b(?:answer|ans|correct|right|option|choice|hence|therefore|thus)\s*(?:is|are|:|-|=)?\s*|\()\(?\b[A-D]\b\)?(?=[\s.,;:)]|$)")


def remap_refs(md, letter_map):
    """Rewrite "Option B" / "Options A and C" / "option 2" (their order) to our option numbers. Returns (new text, changed?)."""
    def tok(t):
        t = t.upper()
        i = "ABCD".index(t) if t in "ABCD" else int(t) - 1
        L = "ABCD"[i]
        return str(letter_map[L])

    def sub(m):
        seq = re.sub(r"[A-D1-4]", lambda x: tok(x.group(0)), m.group("seq"))
        return f"{m.group('kw')}{m.group('sp')}{seq}"
    new = REF.sub(sub, md)
    return new, new != md


# ---------------------------------------------------------------- build / apply
def build(slug, hb_id):
    import cat_crosscheck as X
    o = X.ours(slug)
    hq = X.hb_questions(X.pdf_text(X.HB / f"{hb_id}_paper.pdf"))
    kf = X.HB / f"{hb_id}_key.pdf"
    hk = X.hb_key(X.pdf_text(kf if kf.exists() else X.HB / f"{hb_id}_paper.pdf", layout=True))
    match = X.match_questions(o, hq)
    doc = pymupdf.open(kf if kf.exists() else X.HB / f"{hb_id}_paper.pdf")
    by_hb = {n: k for k, (n, _) in match.items()}
    img_dir = IMG / slug
    for old in img_dir.glob("q*-s[0-9]*.png"):  # explanation images of an earlier run
        old.unlink()
    expl = extract(doc, hb_id, img_dir, lambda n: by_hb.get(n, f"x{n}"))
    result, skipped = {}, {}
    for k, (n, _) in match.items():
        q, h, key, md = o[k], hq[n], hk.get(n), expl.get(n)
        if not md:
            skipped[k] = "no explanation text found"
            continue
        if q["type"] == "nat":
            try:
                ok = float(key) == float(q["answer"])
            except (TypeError, ValueError):
                ok = False
            if not ok:
                skipped[k] = f"Hitbullseye key {key} differs from the official key {q['answer']}"
                continue
            result[k] = {"md": md, "hb_n": n, "remapped": False}
            continue
        mine = q["options"][q["answer"]]
        if not X.same(mine, h["options"].get(key, "")):
            skipped[k] = "Hitbullseye's correct option is not the official one (or could not be compared)"
            continue
        lm = option_map(q["options"], h["options"])
        if lm is None:
            skipped[k] = "options could not be mapped one to one"
            continue
        new, changed = remap_refs(md, lm)
        if RESIDUAL.search(new):
            skipped[k] = "still refers to an option by a bare letter"
            continue
        claimed = {int(c) for rx in CLAIM for c in rx.findall(new)}  # the explanation's own "the answer is option N" must be the official option
        if claimed and claimed != {q["answer"] + 1}:
            skipped[k] = f"the explanation itself names option(s) {sorted(claimed)}, the official answer is option {q['answer'] + 1}"
            continue
        result[k] = {"md": new, "hb_n": n, "remapped": changed}
    used = {m for r in result.values() for m in re.findall(r"/(q\d+-s\d+\.png)\)", r["md"])}
    for f in img_dir.glob("q*-s[0-9]*.png"):  # images of explanations that were not attached are not kept
        if f.name not in used:
            f.unlink()
    OUT.mkdir(exist_ok=True)
    (OUT / f"{slug}.json").write_text(json.dumps(result, indent=1, ensure_ascii=False))
    (OUT / f"{slug}.skipped.json").write_text(json.dumps(skipped, indent=1, ensure_ascii=False))  # matched questions that got no explanation, and why
    return result, skipped, len(o)


def apply():
    """Put the stored explanations into content/pyq/cat/<paper>.json as `solution` (plain JSON work: no PyMuPDF, safe inside build_all)."""
    for f in sorted(x for x in OUT.glob("*.json") if not x.name.endswith(".skipped.json")):
        path = REPO / "content/pyq/cat" / f.name
        if not path.exists():
            continue
        doc = json.loads(path.read_text())
        sol = json.loads(f.read_text())
        n = 0
        for q in doc["questions"]:
            k = q["id"].rsplit("-", 1)[1]
            if k in sol:
                q["solution"] = sol[k]["md"]
                n += 1
            else:
                q.pop("solution", None)
        flags = json.loads((REPO / "tools/cat_flags.json").read_text()) if (REPO / "tools/cat_flags.json").exists() else {}
        for q in doc["questions"]:
            if q["id"] in flags:  # official key vs Hitbullseye's key disagree: goes to the review queue
                q["flag"], q["verification"] = flags[q["id"]], "flagged"
                q.pop("solution", None)
        if not doc["meta"].get("practice"):  # same rule as tools/jee_text.py apply after Finalize: a CAT paper is published only when every question is reviewed text + tagged (the sheet images give the key away by their layout)
            doc["meta"]["draft"] = True
        doc["meta"]["solution_source"] = "Explanations: Hitbullseye 'Actual CAT' answer keys (not official), attached only where their key agrees with the official key."
        path.write_text(json.dumps(doc, indent=1, ensure_ascii=False))
        print(f"cat solutions {f.stem}: {n}/{len(doc['questions'])}")


if __name__ == "__main__":
    import cat_crosscheck as X
    if sys.argv[1:] == ["--apply"]:
        sys.exit(apply())
    for slug in sys.argv[1:] or X.HB_ID:
        res, sk, nq = build(slug, X.HB_ID[slug])
        print(f"{slug}: {len(res)}/{nq} attached; {len(sk)} matched but skipped: {sorted(set(sk.values()))}")
    apply()
