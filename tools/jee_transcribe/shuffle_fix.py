"""shuffle_fix.py: recover the true answer of every question of a "shuffled" MathonGo JEE Main shift (see held/README.md).

The MathonGo PDF prints a candidate's question order (and option order); its key is in the NTA master order. A candidate's NTA response sheet
(PDF with a picture per question and, for each, Question ID + 4 Option IDs) is the bridge:
  printed question --(text match)--> sheet question --(Question ID)--> NTA final key --> correct Option ID --> sheet option k
  sheet option k --(text match)--> printed option j      => the answer of the printed question is option j (numerical: the key value).

  shuffle_fix.py ocr   <slug>      render + OCR the sheet  ($W/<slug>/sheet/pNN.txt)
  shuffle_fix.py match <slug>      -> $W/<slug>/match.json (per printed question: sheet question, ID, key, option permutation, confidence)
Run with /Users/HP/Desktop/Question_bank/.venv/bin/python -I (PyMuPDF), tesseract on PATH.
"""
import difflib
import itertools
import json
import re
import subprocess
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
REPO = HERE.parent.parent
W = Path("/tmp/claude-501/shuffle")
SHEETS = Path("/tmp/claude-501/dl/agl")
KEYS = Path("/Users/HP/Desktop/Question_bank/sources/jee/main/keys")
HELD = HERE / "held"


def key_file(slug):
    return KEYS / ("2023_s1_jan_key.pdf" if int(slug[4:6]) <= 2 else "2023_s2_apr_key.pdf")


def parse_key(slug):
    """(correct, nat): correct = set of correct Option IDs of the shift's MCQs, nat = {question id: numerical answer text}."""
    txt = subprocess.run(["pdftotext", "-layout", str(key_file(slug)), "-"], capture_output=True, text=True).stdout
    date = rf"{slug[6:8]}[.-]{slug[4:6]}[.-]{slug[:4]}"
    shift = "First" if slug.endswith("s1") else "Second"
    blocks = re.split(r"(?=Exam Date\s*:)", txt)
    blk = next(b for b in blocks if re.match(rf"Exam Date\s*:\s*{date}\s+Shift\s*:\s*{shift}", b))
    longs = set(re.findall(r"\b\d{9,11}\b", blk))
    nat = {q: v for q, v in re.findall(r"\b(\d{9,10})\s+(\d{1,6}(?:\.\d+)?)\b(?!\d)", blk)}
    return longs, nat


def ocr(slug, force=False):
    """Render each sheet page in grey, whiten everything lighter than the text (the diagonal watermark), OCR."""
    import pymupdf
    d = W / slug / "sheet"
    d.mkdir(parents=True, exist_ok=True)
    table = bytes(0 if v < 135 else 255 for v in range(256))
    doc = pymupdf.open(SHEETS / f"{slug}.pdf")
    for i, p in enumerate(doc, 1):
        png, txt = d / f"p{i:02d}.png", d / f"p{i:02d}.txt"
        if txt.exists() and not force:
            continue
        pix = p.get_pixmap(dpi=150, colorspace=pymupdf.csGRAY)
        pymupdf.Pixmap(pymupdf.csGRAY, pix.width, pix.height, pix.samples.translate(table), False).save(png)
        subprocess.run(["tesseract", png.name, txt.stem, "--psm", "6", "txt", "tsv"], capture_output=True, cwd=str(d))  # relative names: absolute paths fail under the sandbox
    print(f"{slug}: {len(doc)} pages OCR'd")


def sheet_questions(slug):
    """[{qid, type, optids[4], text}] in sheet order, from the OCR text stream (one box per "Question Type")."""
    d = W / slug / "sheet"
    n = len(list(d.glob("p*.txt")))
    stream = "\n".join((d / f"p{i:02d}.txt").read_text(errors="replace") for i in range(1, n + 1))
    marks = list(re.finditer(r"(?i)Question\s*Type", stream))
    qs, prev_end = [], 0
    for i, m in enumerate(marks):
        seg_end = marks[i + 1].start() if i + 1 < len(marks) else len(stream)
        box = stream[m.start():seg_end]
        head = box[:40]
        typ = "nat" if re.search(r"\bSA\b|NAT|Numer", head) and not re.search(r"MCQ", head) else "mcq"
        ids = re.findall(r"(?i)\bID\s*[:;]?\s*(\d{8,11})", box)
        labelled = re.findall(r"(?i)Options?\s*([1-4])\s*ID\s*[:;]?\s*(\d{8,11})", box)
        if len(labelled) >= 2 and len(ids) >= 2:  # place each Option ID by its printed number (OCR may drop a line)
            qid0 = ids[0]
            slots = [None] * 4
            for dgt, val in labelled:
                slots[int(dgt) - 1] = val
            rest = [x for x in ids[1:] if x not in slots]
            for x in rest:
                if None in slots:
                    slots[slots.index(None)] = x
            ids = [qid0] + slots
        end_box = re.search(r"(?i)Status[^\n]*\n(?:\s*Chosen\s*Option[^\n]*\n)?", box)
        content = stream[prev_end:m.start()]
        prev_end = m.start() + (end_box.end() if end_box else len(box))
        qs.append({"qid": ids[0] if ids else None, "type": typ, "optids": (ids[1:5] + [None] * 4)[:4] if typ == "mcq" else [None] * 4, "text": content})
    exact = text_layer_ids(slug)
    if exact and len(exact) == len(qs):  # a sheet with a text layer: exact IDs, same order as the boxes
        for q, (t, qid, opts) in zip(qs, exact):
            q["type"], q["qid"] = t, qid
            q["optids"] = (opts + [None] * 4)[:4] if t == "mcq" else [None] * 4
    return qs


def text_layer_ids(slug):
    import pymupdf
    f = SHEETS / f"{slug}.pdf"
    try:
        txt = "".join(p.get_text() for p in pymupdf.open(f))
    except Exception:
        return []
    out = []
    for m in re.finditer(r"Question Type\s*:\s*(\w+)\s*Question ID\s*:\s*(\d+)((?:\s*Option\s*\d\s*ID\s*:\s*\d+)*)", txt):
        out.append(("nat" if m.group(1) in ("SA", "NAT") else "mcq", m.group(2), re.findall(r"ID\s*:\s*(\d+)", m.group(3))))
    return out


def words(s):
    s = re.sub(r"\\[a-zA-Z]+", " ", s)
    return {w for w in re.findall(r"[a-z0-9]{2,}", s.lower())}


def printed_questions(slug):
    out = {}
    for f in sorted((HELD / slug).glob("R.*.json")):
        for k, e in json.loads(f.read_text()).items():
            out[k] = e
    return out


def ham1(a, b):
    return len(a) == len(b) and sum(x != y for x, y in zip(a, b)) <= 1


def resolve_mcq(optids, correct):
    """Index (0-3) of the sheet option whose ID is the key's correct Option ID, or None. Tolerates one wrong OCR digit and missing IDs
    (a question's 4 Option IDs are consecutive integers)."""
    ex = [i for i, v in enumerate(optids) if v and v in correct]
    if len(ex) == 1:
        return ex[0]
    if len(ex) > 1:
        return None
    fz = [i for i, v in enumerate(optids) if v and sum(1 for c in correct if ham1(v, c)) == 1 and not any(v == c for c in correct)]
    if len(fz) == 1:
        return fz[0]
    known = {i: int(v) for i, v in enumerate(optids) if v and v.isdigit()}
    free = [i for i in range(4) if i not in known]
    if known and len(free) == 1:
        lo, hi = min(known.values()), max(known.values())
        cands = set()
        for s0 in range(hi - 3, lo + 1):
            for c in correct:
                if c.isdigit() and s0 <= int(c) <= s0 + 3 and int(c) not in known.values():
                    cands.add(int(c))
        if len(cands) == 1:
            return free[0]
    return None


def norm_text(s):
    s = re.sub(r"\\(frac|dfrac|left|right|mathrm|text|cdot|times)", "", s)
    return re.sub(r"[^a-z0-9]", "", s.lower())


def sheet_options(text):
    """{1..4: option text} from the OCR text of a sheet question."""
    m = re.search(r"(?im)^\s*Options?\s*1\s*[.)]", text)
    body = text[m.start():] if m else text
    parts = re.split(r"(?m)^\s*(?:Options?\s*)?([1-4])\s*[.)]\s*", body)
    out = {}
    for j in range(1, len(parts) - 1, 2):
        out.setdefault(int(parts[j]), parts[j + 1])
    return out


def sim(a, b):
    a, b = norm_text(a), norm_text(b)
    if not a or not b:
        return 0.0
    return difflib.SequenceMatcher(None, a, b).ratio()


def match(slug):
    correct, nat = parse_key(slug)
    sq = sheet_questions(slug)
    printed = printed_questions(slug)
    keys = sorted(printed)
    res, used = {}, set()
    # question matching: containment of words
    def qwords(e):
        return words(" ".join([e.get("stem", "")] + list(e.get("options") or [])))
    pw = {k: qwords(printed[k]) for k in keys}
    sw = [words(q["text"]) for q in sq]
    cand = []
    for i, q in enumerate(sq):
        for k in keys:
            has = bool(printed[k].get("options"))
            if (q["type"] == "mcq") != has:
                continue
            a, b = sw[i], pw[k]
            if not a or not b:
                continue
            sc = len(a & b) / max(1, min(len(a), len(b))) * 0.5 + len(a & b) / max(1, len(a | b)) * 0.5
            cand.append((sc, i, k))
    cand.sort(reverse=True)
    pair = {}
    taken_i = set()
    for sc, i, k in cand:
        if i in taken_i or k in pair:
            continue
        pair[k] = (i, sc)
        taken_i.add(i)
    for k in keys:
        e = printed[k]
        if k not in pair:
            res[k] = {"status": "no sheet match"}
            continue
        i, sc = pair[k]
        q = sq[i]
        r = {"sheet_index": i, "score": round(sc, 2), "type": q["type"], "qid": q["qid"]}
        if q["type"] == "nat":
            v = nat.get(q["qid"])
            if v is None and q["qid"]:
                near = [x for x in nat if ham1(q["qid"], x)]
                v = nat[near[0]] if len(near) == 1 else None
            r.update({"answer": v, "status": "ok" if v is not None else "nat id not in key"})
        else:
            kk = resolve_mcq(q["optids"], correct)
            if kk is None:
                r["status"] = "sheet option unresolved"
            else:
                so = sheet_options(q["text"])
                po = list(e.get("options") or [])
                avail = [j for j in (1, 2, 3, 4) if so.get(j, "").strip() and norm_text(so[j])]
                M = {(j, t): sim(so[j], po[t]) for j in avail for t in range(len(po))}
                best_perm, best_sc, second = None, -1.0, -1.0
                for perm in itertools.permutations(range(len(po)), len(avail)):
                    sc = sum(M[(j, t)] for j, t in zip(avail, perm))
                    if sc > best_sc:
                        best_perm, best_sc, second = perm, sc, best_sc
                    elif sc > second:
                        second = sc
                ok = False
                printed_opt = None
                if best_perm is not None and (kk + 1) in avail and len(avail) >= 3:
                    pos = avail.index(kk + 1)
                    printed_opt = best_perm[pos] + 1
                    ok = M[(kk + 1, best_perm[pos])] >= 0.5 and (best_sc - second) >= 0.15 * len(avail)
                elif len(avail) < 3 and (kk + 1) in avail:  # one option at a time
                    sims = [M[(kk + 1, t)] for t in range(len(po))]
                    order = sorted(range(len(po)), key=lambda t: -sims[t])
                    printed_opt = order[0] + 1
                    ok = sims[order[0]] >= 0.8 and sims[order[0]] - sims[order[1]] >= 0.3
                r.update({"sheet_option": kk + 1, "printed_option": printed_opt, "avail": avail, "status": "ok" if ok else "option match unsure"})
        res[k] = r
    (W / slug / "match.json").write_text(json.dumps(res, indent=1))
    from collections import Counter
    print(slug, Counter(v["status"] for v in res.values()))


def box_geometry(slug):
    """[(page, y_start, y_end)] of every question box's ID block (from the OCR word boxes), in sheet order."""
    d = W / slug / "sheet"
    out = []
    for i in range(1, len(list(d.glob("p*.txt"))) + 1):
        f = d / f"p{i:02d}.tsv"
        if not f.exists():
            continue
        lines = {}
        for row in f.read_text(errors="replace").splitlines()[1:]:
            c = row.split("\t")
            if len(c) < 12 or not c[11].strip():
                continue
            key = (c[2], c[3], c[4])
            lines.setdefault(key, []).append((int(c[6]), int(c[7]), int(c[9]), c[11]))
        evs = []
        for ws in lines.values():
            text = " ".join(w[3] for w in ws)
            top = min(w[1] for w in ws)
            if re.search(r"(?i)Question\s*Type", text):
                evs.append((top, "start"))
            mq = re.search(r"(?i)Question\s*ID\s*[:;]?\s*(\d{8,11})", text)
            if mq:
                evs.append((top, "qid:" + mq.group(1)))
            if re.search(r"(?i)Status\s*:", text):
                evs.append((top + max(w[2] for w in ws), "end"))
            if re.search(r"(?i)Chosen\s*Option", text):
                evs.append((top + max(w[2] for w in ws), "end2"))
        evs.sort()
        st, cur = None, None
        for y, kind in evs:
            if kind == "start":
                st, cur = y, None
            elif kind.startswith("qid:"):
                cur = kind[4:]
            elif st is not None and kind in ("end", "end2"):
                if kind == "end2" or not any(k2 == "end2" for y2, k2 in evs if y2 > y and y2 - y < 60):
                    out.append((i, st, y, cur))
                    st, cur = None, None
    return out


def montage(slug, key, qid, prev_qid, geo, dest, dpi=72):
    """One image: the printed question (top) and the sheet's own question block (bottom)."""
    import pymupdf
    d = W / slug / "sheet"
    g = {x[3]: x for x in geo if x[3]}
    if qid in g:
        pg, y0, y1, _ = g[qid]
        prev = g.get(prev_qid)
    else:  # box not found by the word boxes: show the whole page that carries the Question ID
        pg = next((i for i in range(1, len(list(d.glob("p*.txt"))) + 1) if qid and qid in (d / f"p{i:02d}.txt").read_text(errors="replace")), None)
        if pg is None:
            return False
        y0, y1, prev = 0, None, None
    pieces = []  # (png, clip)
    top = prev[2] if prev and prev[0] == pg else 0
    if prev and prev[0] != pg and prev[2] < 1700:  # the question started below the previous box on the previous page
        pieces.append((d / f"p{prev[0]:02d}.png", (prev[2] + 5, None)))
    pieces.append((d / f"p{pg:02d}.png", (max(0, top - 5), y1 + 20 if y1 else None)))
    printed = REPO / "content/img/jee_main" / slug / f"{key}.png"
    doc = pymupdf.open()
    W0 = 900
    items = [(printed, None)] + pieces
    heights = []
    for png, clip in items:
        pix = pymupdf.Pixmap(str(png))
        if clip is None:
            h = pix.height
            heights.append(h * W0 / pix.width)
        else:
            a, b = clip
            b = b if b is not None else pix.height
            heights.append((b - a) * W0 / pix.width)
    page = doc.new_page(width=W0, height=sum(heights) + 40 * len(items))
    y = 0
    for (png, clip), h in zip(items, heights):
        pix = pymupdf.Pixmap(str(png))
        if clip is None:
            page.insert_text((4, y + 12), "PRINTED QUESTION (options as numbered here):", fontsize=10, color=(0.8, 0, 0))
            page.insert_image(pymupdf.Rect(0, y + 16, W0, y + 16 + h), filename=str(png))
        else:
            a, b = clip
            b = b if b is not None else pix.height
            page.insert_text((4, y + 12), "SHEET (the NTA response sheet, its own option numbering and IDs):", fontsize=10, color=(0, 0, 0.8))
            r = pymupdf.Rect(0, y + 16, W0, y + 16 + h)
            page.insert_image(r, filename=str(png), clip=pymupdf.Rect(0, a, pix.width, b)) if False else None
            sub = pymupdf.Pixmap(pix.colorspace, pymupdf.IRect(0, int(a), pix.width, int(b)), pix.alpha)
            sub.copy(pix, pymupdf.IRect(0, int(a), pix.width, int(b)))
            page.insert_image(r, pixmap=sub)
        y += h + 40
    page.get_pixmap(dpi=dpi).save(dest)
    return True


def vtasks(slug):
    res = json.loads((W / slug / "match.json").read_text())
    geo = box_geometry(slug)
    sq = sheet_questions(slug)
    out_dir = W / slug / "mont"
    out_dir.mkdir(exist_ok=True)
    tasks = []
    for k, v in sorted(res.items()):
        if v.get("type") == "mcq" and v["status"] != "ok" or v.get("score", 1) < 0.5:
            if v.get("type") == "nat":
                continue
            dest = out_dir / f"{k}.png"
            i = v["sheet_index"]
            ok = montage(slug, k, sq[i]["qid"], sq[i - 1]["qid"] if i else None, geo, str(dest))
            tasks.append({"key": k, "image": str(dest) if ok else None, "ocr_sheet_option": v.get("sheet_option"), "sheet_label": f"Q.{i + 1}"})
    (W / slug / "vtasks.json").write_text(json.dumps(tasks, indent=1))
    print(f"{slug}: {len(tasks)} visual tasks, geometry boxes {len(geo)}")


def vtasks2(slugs):
    """Pooled high-resolution montages for the questions finalize left 'unresolved' (sheet question known): $W/hires.<n>.tasks.json."""
    tasks = []
    for slug in slugs:
        res = json.loads((W / slug / "match.json").read_text())
        fx = json.loads((W / slug / "keyfix.json").read_text())
        geo = box_geometry(slug)
        sq = sheet_questions(slug)
        out_dir = W / slug / "mont2"
        out_dir.mkdir(exist_ok=True)
        for k, r in sorted(res.items()):
            if r.get("type") != "mcq" or k in fx or "sheet_index" not in r:
                continue
            i = r["sheet_index"]
            dest = out_dir / f"{k}.png"
            if montage(slug, k, sq[i]["qid"], sq[i - 1]["qid"] if i else None, geo, str(dest), dpi=130):
                tasks.append({"key": f"{slug}/{k}", "image": str(dest), "sheet_label": f"Q.{i + 1}"})
    for f in W.glob("hires.*.tasks.json"):
        f.unlink()
    for n, i in enumerate(range(0, len(tasks), 25), 1):
        (W / f"hires.{n}.tasks.json").write_text(json.dumps(tasks[i:i + 25], indent=1))
    print(len(tasks), "hi-res tasks ->", -(-len(tasks) // 25), "chunks")


def finalize(slug):
    """match.json + V.json (agent) -> keyfix.json {printed key: {type, answer, how}} and a list of questions that need a look."""
    correct, nat = parse_key(slug)
    sq = sheet_questions(slug)
    res = json.loads((W / slug / "match.json").read_text())
    vf = W / slug / "V.json"
    V = json.loads(vf.read_text()) if vf.exists() else {}
    fix, issues, stats = {}, [], {"nat": 0, "auto": 0, "agent": 0, "agree": 0}
    for k, r in sorted(res.items()):
        if r.get("status") == "no sheet match":
            issues.append((k, "no sheet match"))
            continue
        if r["type"] == "nat":
            v = r.get("answer")
            if v is None:
                issues.append((k, "numerical id not in key"))
            else:
                fix[k] = {"type": "nat", "answer": v, "how": "key by id"}
                stats["nat"] += 1
            continue
        q = sq[r["sheet_index"]]
        kk_ocr = resolve_mcq(q["optids"], correct)
        a = V.get(k)
        kk_agent, perm = None, None
        if a and a.get("perm") and sorted(a["perm"]) == [1, 2, 3, 4]:
            perm = a["perm"]
            ids = [str(x) if x else None for x in a.get("ids", [None] * 4)]
            kk_agent = resolve_mcq(ids, correct)
        kk = kk_agent if kk_agent is not None else kk_ocr  # the agent read the box by eye: its IDs win when they match the key
        auto = r.get("printed_option") if r.get("status") == "ok" else None
        ag = perm[kk] if perm is not None and kk is not None else None
        if ag == 0:
            ag = None
        if auto and ag and auto != ag:
            issues.append((k, f"text match says printed option {auto}, agent says {ag}"))
            continue
        ans = ag or auto
        if ans is None:
            issues.append((k, "unresolved" + ("" if kk is not None else " (sheet option unknown)")))
            continue
        how = "agree" if (auto and ag) else ("agent" if ag else "auto")
        stats[how] += 1
        fix[k] = {"type": "mcq", "answer": str(ans), "how": how}
    (W / slug / "keyfix.json").write_text(json.dumps(fix, indent=1))
    print(slug, stats, "issues", len(issues))
    for it in issues:
        print("   ", it)


if __name__ == "__main__":
    if sys.argv[1] == "vtasks2":
        vtasks2(sys.argv[2:])
        sys.exit(0)
    cmd, slug = sys.argv[1:3]
    if cmd == "ocr":
        ocr(slug, force="--force" in sys.argv)
    elif cmd == "match":
        match(slug)
    elif cmd == "vtasks":
        vtasks(slug)
    elif cmd == "finalize":
        finalize(slug)
    elif cmd == "probe":
        correct, nat = parse_key(slug)
        qs = sheet_questions(slug)
        mcq = [q for q in qs if q["type"] == "mcq"]
        hit = [q for q in mcq if resolve_mcq(q["optids"], correct) is not None]
        nhit = [q for q in qs if q["type"] == "nat" and q["qid"] in nat]
        print(f"key: {len(correct)} correct ids, {len(nat)} numerical; sheet: {len(qs)} questions ({len(mcq)} MCQ, {len(qs) - len(mcq)} NAT); MCQ resolved {len(hit)}, NAT resolved {len(nhit)}")
