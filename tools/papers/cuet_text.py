"""CUET UG booklets: image-only questions -> text (LaTeX) + separate diagrams.

    prep [paper ...]   per question: raw text layer + diagram clusters (content/img/cuet_ug/<book>/qNN-fK.png) -> sources/cuet/work/<paper>.json
    merge [paper ...]  reads tools/papers/data/cuet/<paper>.text.json (written by the reading agents) and checks it; build with cuet_omr.py afterwards
The text file is {"1": {"stem": "... $x^2$ [[FIG1]]", "options": ["..", "..", "..", ".."], "explanation": "...", "tag": "chapter/subtopic" (optional),
"seen_key": 1-4 (the option the reader believes is right), "flag": "..." (optional)}}. '[[FIGk]]' is replaced by the k-th diagram of the question;
an option that is only a diagram is written '[[FIGk]]'.
"""
import json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import cuet_omr as C

WORK = C.REPO / "sources/cuet_work"
FIGDPI = 200


def spans(doc, p):
    """[(question no, [(page, y_top, y_bottom)])] using the crop geometry of cuet_omr.crop."""
    marks = C.labels(doc, p["n"])
    tops = C.starts(doc, marks)
    eng = C.english_pages(doc)
    out = []
    for i, (pno, y, foot) in enumerate(marks):
        nxt = marks[i + 1] if i + 1 < len(marks) else None
        segs = []
        for q in [x for x in eng if pno <= x <= (nxt[0] if nxt else pno)]:
            f = min((w[1] for w in doc[q].get_text("words") if w[4] == "SPACE"), default=doc[q].rect.height - 30)
            a = tops[i] if q == pno else 34
            b = tops[i + 1] if nxt and q == nxt[0] else f - 2
            if b - a > 10:
                segs.append((q, a, b))
        out.append((i + 1, segs))
    return out


def clusters(page, a, b):
    """Diagram rectangles inside the vertical band a..b of a page: images and drawings, thin rules (fraction bars, table lines, brackets) dropped,
    overlapping/near ones merged, then widened to the labels that sit on them."""
    import pymupdf
    rs = [pymupdf.Rect(i["bbox"]) for i in page.get_image_info()] + [pymupdf.Rect(d["rect"]) for d in page.get_drawings()]
    rs = [r for r in rs if r.y0 >= a - 1 and r.y1 <= b + 1 and r.width < page.rect.width - 40 and (r.width >= 6 and r.height >= 6 or r.width >= 30 or r.height >= 30)]
    changed = True
    while changed:
        changed, out = False, []
        for r in rs:
            for o in out:
                if (r + (-5, -5, 5, 5)).intersects(o):
                    o |= r
                    changed = True
                    break
            else:
                out.append(pymupdf.Rect(r))
        rs = out
    ws = page.get_text("words")
    res = []
    for r in rs:
        if r.width < 22 or r.height < 14:
            continue
        for w in ws:  # labels on or touching the figure
            if (r + (-6, -6, 6, 6)).intersects(pymupdf.Rect(w[:4])) and not (w[1] < a or w[3] > b):
                r |= pymupdf.Rect(w[:4])
        res.append(r)
    return sorted(res, key=lambda r: (round(r.y0 / 6), r.x0))


def prep(pid):
    import pymupdf
    p = C.PAPERS[pid]
    book = p.get("book", pid)
    doc = pymupdf.open(C.SRC / C.PAPERS[book]["pdf"])
    dest = C.REPO / "content/img/cuet_ug" / book
    WORK.mkdir(parents=True, exist_ok=True)
    nums = p.get("qnos", range(1, p["n"] + 1))
    res = {}
    for n, segs in spans(doc, C.PAPERS[book]):
        if n not in nums:
            continue
        text, figs = [], []
        for pg, a, b in segs:
            page = doc[pg]
            text.append(page.get_text("text", clip=pymupdf.Rect(0, a, page.rect.width, b)).strip())
            for r in clusters(page, a, b):
                figs.append((page, r))
        for k, (page, r) in enumerate(figs, 1):
            f = dest / f"q{n:02d}-f{k}.png"
            page.get_pixmap(dpi=FIGDPI, clip=r + (-2, -2, 2, 2)).save(f)
        res[n] = {"raw": "\n".join(text), "figures": [f"img/cuet_ug/{book}/q{n:02d}-f{k}.png" for k in range(1, len(figs) + 1)]}
    (WORK / f"{pid}.json").write_text(json.dumps(res, indent=1, ensure_ascii=False))
    # the reader's brief: raw text, diagrams, official key (1-based, 'Drop' = dropped), current tag, allowed tags
    key, tags = C.key_table(p["key"]), json.loads((C.DATA / f"{pid}.json").read_text())
    sid = C.SUBJECT_ID[p["code"]]
    allowed = {f"{c['id']}/{s}": f"{c['name']} > {nm}" for s0 in json.loads((C.REPO / "content/taxonomy.json").read_text())["subjects"] if s0["id"] == sid
               for c in s0["chapters"] for s, nm in c["subtopics"].items()}
    brief = {"subject": p["subject"], "allowed_tags": allowed,
             "questions": {str(n): {"crop": f"content/img/cuet_ug/{book}/q{n:02d}.png", "raw_text_layer": v["raw"], "figures": v["figures"], "official_key": key[n],
                                    "current_tag": tags[str(n)]["tag"]} for n, v in res.items()}}
    (WORK / f"{pid}.in.json").write_text(json.dumps(brief, indent=1, ensure_ascii=False))
    return sum(len(v["figures"]) for v in res.values())


def merge(pid):
    p = C.PAPERS[pid]
    f = C.DATA / f"{pid}.text.json"
    d = json.loads(f.read_text())
    work = json.loads((WORK / f"{pid}.json").read_text())
    bad = []
    for n in p.get("qnos", range(1, p["n"] + 1)):
        t = d.get(str(n))
        if not t:
            bad.append((n, "missing"))
            continue
        k = len(work[str(n)]["figures"])
        used = {int(x) for s in [t["stem"]] + t["options"] for x in re.findall(r"\[\[FIG(\d+)\]\]", s)}
        if len(t["options"]) != 4 or not t["stem"].strip() or not t.get("explanation", "").strip():
            bad.append((n, "stem/options/explanation"))
        for s in [t["stem"], t.get("explanation", "")] + t["options"]:
            if len(re.findall(r"(?<!\\)\$", s)) % 2:
                bad.append((n, "unbalanced $"))
                break
        if used - set(range(1, k + 1)) or set(range(1, k + 1)) - used:
            bad.append((n, f"figures {k} vs used {sorted(used)}"))
    return bad


if __name__ == "__main__":
    cmd, ids = sys.argv[1], sys.argv[2:] or [x for x in C.PAPERS]
    for pid in ids:
        print(pid, prep(pid) if cmd == "prep" else merge(pid))
