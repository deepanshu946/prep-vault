#!/usr/bin/env python3
"""GATE PH / JEST / TIFR GS physics: complete every paper from its full PDF (git-ignored sources/papers/msc_physics/<exam>/<paper>.pdf) and impose the real marking scheme.
Existing rows (content/pyq/<exam>/<paper>.json, built from the snbose topic pages) are kept as they are and paired to their PDF numbers (csir_pdf_align.py); the questions the
topic pages lack are read from the PDF (crops -> one Haiku pass, keys from the printed key page) and every row gets its section / marks / negative from the paper's own structure
(scheme()). Result: tools/papers/data/<exam>/<paper>.json, turned into content/pyq by tools/papers/phys_net_full.py.
  python3 tools/papers/phys_pdf_assemble.py plan  <old_dir> <work_dir> [exam]   # list the missing questions, write their crops + key pages + Haiku batches
  python3 tools/papers/phys_pdf_assemble.py build <old_dir> <work_dir> [exam]   # merge the Haiku readings (work_dir/out/*.json) into the data files
old_dir = a copy of content/pyq before the first run (the topic-page rows)."""
import json, re, subprocess, sys
from pathlib import Path

import pymupdf

sys.path.insert(0, str(Path(__file__).resolve().parent))
import csir_pdf_align as A
import csir_pdf_assemble as C
import csir_pdf_render as R
import phys_pdf_parse as P

REPO = Path(__file__).resolve().parent.parent.parent
DATA = REPO / "tools/papers/data"
EXAMS = ("gate_ph", "jest", "tifr_ph")
R.COLW = 262
FX = json.load(open(DATA / "phys_fixes.json")) if (DATA / "phys_fixes.json").exists() else {}


def ga_first(h):
    """GATE: the printed 'Q. 1 - Q. 5 carry one mark' (the GA block) comes first -> GA is Q1-10; otherwise physics is Q1-55 and GA Q56-65."""
    return (1, 5, 1) in h["ranges"]


def scheme(exam, year, it, h, typ):
    """-> (section id, name, marks, negative) for one question it = {pn, pidx, part?}."""
    pn, pidx = it["pn"], it["pidx"]
    if exam == "gate_ph":
        if h["restart"]:  # GA 1-10 then physics 1-55 (2014-2020 PDFs)
            ga, pos = pidx == 0, pn
        elif ga_first(h):
            ga, pos = pn <= 10, pn if pn <= 10 else pn - 10
        else:
            ga, pos = pn > 55, pn - 55 if pn > 55 else pn
        if ga:
            mk = 1.0 if pos <= 5 else 2.0
            return ("GA", "General Aptitude (GA)", mk, round(mk / 3, 4))  # GA is all MCQ
        mk = 1.0 if pos <= 25 else 2.0
        return ("PH", "Physics (PH)", mk, round(mk / 3, 4) if typ == "mcq" else 0)
    if exam == "jest":
        part = it["part"]
        if year <= 2016:  # (2012 prints no marks: it takes the 2013 scheme)
            return {"A": ("A", "Part A · three-mark questions", 3.0, 1.0), "B": ("B", "Part B · one-mark questions", 1.0, round(1 / 3, 4))}[part]
        return {"A": ("A", "Part A · 1-mark MCQ", 1.0, round(1 / 3, 4)), "B": ("B", "Part B · 3-mark MCQ", 3.0, 1.0), "C": ("C", "Part C · 3-mark numerical", 3.0, 0)}[part]
    if exam == "tifr_ph":
        if year in (2011, 2012):  # Part A 20 x 3, Part B 8 x 5 (2011) / 10 x 4 (2012), numbered continuously
            return ("A", "Part A", 3.0, 0) if it["k"] <= 20 else ("B", "Part B", 5.0 if year == 2011 else 4.0, 0)
        # 2019+ scheme; 2013-2018 print no marks and take it too (parts from the printed PART A / B / C headings, else Q1-25 / 26-40 / 41-55)
        i = pidx if h["tifr_restart"] else (it["tpart"] if year < 2019 else (0 if it["k"] <= 25 else 1 if it["k"] <= 40 else 2))
        return [("A", "Section A (common)", 3.0, 1.0), ("B", "Section B (Integrated PhD)", 5.0, 0), ("C", "Section C (PhD)", 5.0, 0)][i]
    raise KeyError(exam)


def jest_part(it, h, year):
    """Part letter of a JEST question: from the printed 'PART x' headings when every part is printed, else from the question number."""
    letters = {p[3] for p in h["parts"]}
    if year >= 2025 and len(letters) >= 3:
        pos = (it["page"], it["col"], it["y0"])
        ls = [p[3] for p in sorted(h["parts"], key=lambda p: (p[0], p[1], p[2])) if (p[0], p[1], p[2]) <= pos]
        return ls[-1] if ls else "A"
    if year <= 2016:
        return "A" if it["pn"] <= 25 else "B"
    return "A" if it["pn"] <= 25 else "B" if it["pn"] <= 40 else "C"


def tifr_part(it, h):
    """0/1/2 for TIFR 2013-2018 from the printed 'PART A / B / C' headings when all three are printed (2014-2016: 25 / 15 / 15), else from the question number."""
    letters = {p[3] for p in h["parts"]}
    if len(letters) >= 3:
        pos = (it["page"], it["col"], it["y0"])
        ls = [p[3] for p in sorted(h["parts"], key=lambda p: (p[0], p[1], p[2])) if (p[0], p[1], p[2]) <= pos]
        return "ABC".index(ls[-1]) if ls else 0
    return 0 if it["k"] <= 25 else 1 if it["k"] <= 40 else 2


def load(exam, paper, old_dir):
    year = int(paper)
    pdf = P.parse(exam, paper)
    h = P.headers(exam, paper)
    h["restart"] = exam == "gate_ph" and bool(pdf) and max(q["pidx"] for q in pdf) >= 1
    h["tifr_restart"] = exam == "tifr_ph" and bool(pdf) and max(q["pidx"] for q in pdf) >= 1
    f = Path(old_dir) / exam / f"{paper}.json"
    rows = json.load(open(f))["questions"] if f.exists() else []
    pairs, un, left = A.final_pairs(rows, pdf, {})
    byj = {j: rows[i] for i, j in pairs}
    items = []
    for j, q in enumerate(pdf):
        base = {"k": q["n"], "pn": q["pn"], "pidx": q["pidx"], "page": q["regions"][0][0], "col": q["regions"][0][1], "y0": q["regions"][0][2], "q": q}
        if exam == "jest":
            base["part"] = jest_part(base, h, year)
        if exam == "tifr_ph":
            base["tpart"] = tifr_part(base, h)
        items.append({**base, "row": byj.get(j)})
    return pdf, h, items, [rows[i] for i in un]


def label(exam, h, it):
    """How the printed key table names this question."""
    if exam != "gate_ph":
        return f"question {it['pn']}" + (f" of section {'ABC'[it['pidx']]}" if exam == "tifr_ph" and it["pidx"] else "")
    pn = it["pn"]
    if h["restart"]:
        return f"{'GA' if it['pidx'] == 0 else 'PH'} row {pn}"
    if ga_first(h):
        return f"GA row {pn} (or overall row {pn})" if pn <= 10 else f"PH row {pn - 10} (or overall row {pn})"
    return f"PH row {pn} (or overall row {pn})" if pn <= 55 else f"GA row {pn - 55} (or overall row {pn}: in this paper the GA block is numbered 56-65)"


def key_pages(exam, paper, last_q_page):
    """Pages to show the key reader: the strict key pages plus any of the last 3 pages that carries a table-sized picture (the key often sits under the last question)."""
    d = pymupdf.open(P.PDFS / exam / f"{paper}.pdf")
    pages = set(P.key_page_indices(exam, paper))
    for i in range(max(0, len(d) - 3), len(d)):
        pg = d[i]
        if any(im["bbox"][2] - im["bbox"][0] >= 230 and im["bbox"][3] - im["bbox"][1] >= 330 for im in pg.get_image_info()) or re.search(r"(?i)answer\s*key|\bkey\b", pg.get_text()):
            pages.add(i)
    return sorted(pages)


def plan(old_dir, work, exams):
    work = Path(work)
    (work / "crops").mkdir(parents=True, exist_ok=True)
    (work / "keys").mkdir(exist_ok=True)
    (work / "batches").mkdir(exist_ok=True)
    tr, kr = [], []
    for exam in exams:
        for f in sorted((P.PDFS / exam).glob("*.pdf")):
            paper = f.stem
            pdf, h, items, extra = load(exam, paper, old_dir)
            if not pdf or not any(it["row"] for it in items):  # no existing paper to complete (GATE / TIFR 2011 are not in the content yet)
                print(exam, paper, "skipped: no questions parsed or no existing rows", file=sys.stderr)
                continue
            d = pymupdf.open(f)
            missing = [it for it in items if not it["row"]]
            last = max(it["q"]["regions"][-1][0] for it in items)
            for it in missing:
                fp = work / "crops" / f"{exam}-{paper}-k{it['k']:02d}.png"
                fp.write_bytes(R.crop(None, it["q"], dpi=140, d=d))
                tr.append({"id": f"{exam}-{paper}-k{it['k']:02d}", "img": str(fp)})
            kp = key_pages(exam, paper, last)
            if missing and kp:
                imgs = []
                for pg in kp:
                    fp = work / "keys" / f"{exam}-{paper}-p{pg}.png"
                    d[pg].get_pixmap(dpi=110).save(fp)
                    imgs.append(str(fp))
                kr.append({"id": f"{exam}-{paper}", "imgs": imgs, "want": {f"k{it['k']:02d}": label(exam, h, it) for it in missing}})
            print(f"{exam} {paper}: pdf {len(pdf)} rows {sum(bool(it['row']) for it in items)} missing {len(missing)} extra rows {len(extra)}", file=sys.stderr)
    for i in range(0, len(tr), 50):
        json.dump(tr[i:i + 50], open(work / "batches" / f"t_{i // 50:02d}.json", "w"))
    for i in range(0, len(kr), 6):
        json.dump(kr[i:i + 6], open(work / "batches" / f"k_{i // 6:02d}.json", "w"))
    print(len(tr), "crops in", (len(tr) + 49) // 50, "transcription batches;", len(kr), "key readings in", (len(kr) + 5) // 6, "batches")


CHAPTER_KW = {
    "msc-quantum-mechanics": r"wave ?function|hamiltonian|eigen|spin|operator|commut|quantum|perturb|expectation|\\psi|schr|angular momentum|hydrogen|tunnel",
    "msc-thermo-stat": r"entropy|temperature|partition|ideal gas|boltzmann|heat|bose|fermi gas|ising|thermodynamic|canonical|free energy|specific heat|carnot|blackbody|black body",
    "msc-em-theory": r"electric|magnetic|charge|dipole|maxwell|poynting|capacitor|waveguide|potential|inductor|conduct|dielectric|solenoid|current density|plane wave|radiation",
    "msc-optics": r"refractive|lens|interference|diffraction|polariz|fringe|grating|fibre|fiber|slit|mirror|optical|laser|interferometer",
    "msc-classical-mechanics": r"lagrangian|pendul|force|orbit|rigid|momentum|torque|rotat|canonical|poisson|inertia|spring|friction|velocity|collision|relativ|oscillat",
    "msc-electronics": r"circuit|diode|transistor|op-?amp|amplifier|logic|flip|resistor|voltage|truth table|boolean|nand|nor gate|gain",
    "msc-condensed-matter": r"lattice|crystal|phonon|band|semiconductor|brillouin|fermi surface|metal|superconduct|bcc|fcc|debye|magnet(ic|ization) .* (solid|crystal)",
    "msc-nuclear-particle": r"nucle|decay|meson|baryon|quark|isospin|cross.?section|neutrino|beta|alpha|fission|fusion|lepton|particle physics|radioactive",
    "msc-atomic-molecular": r"atom|molecul|spectrum|spectral|zeeman|transition|rotational|vibrational|stark|fine structure|hyperfine|term symbol|selection rule",
    "msc-math-physics": r"integral|series|matrix|differential equation|fourier|laplace|residue|complex|tensor|group|bessel|legendre|delta|probability|random|distribution|taylor|contour|eigenvalue",
    "msc-measurements-error": r"error|uncertainty|least count|measurement|vernier|accuracy|gauge factor",
}


def guess_chapter(text):
    t = text.lower()
    sc = {c: len(re.findall(p, t)) for c, p in CHAPTER_KW.items()}
    return max(sc, key=sc.get) if max(sc.values()) else "msc-math-physics"


def ga_tag(text):
    """GATE General Aptitude: (chapter, subtopic) of the shared aptitude taxonomy (verbal / quantitative / reasoning), by keyword."""
    t = text.lower()
    if re.search(r"grammatic|synonym|antonym|passage|paragraph|\bblank|idiom|meaning of|sentence|word|phrase|opposite|analogous|tone|infer", t) and not re.search(r"\d{2,}|probabilit|area|ratio|percent", t):
        return "verbal", "comprehension" if len(text) > 500 else "grammar-vocab"
    c, s = C.apt_tag(text)
    return c, s


def key_to_answer(raw, typ, nopt):
    """Printed key -> (type, answer, flag, dropped, alt). MCQ letter/digit -> index; 'A;C' -> msq list; NAT number / 'a to b' -> number / {min, max}; several accepted values -> alt."""
    raw = (raw or "?").strip()
    if raw in ("-", "–", "—") or (typ == "nat" and not re.search(r"\d", raw) and raw.lower() not in ("na", "grace", "bonus", "*")):
        raw = "?"
    if raw in ("?", "") or raw.lower() in ("na", "grace", "bonus", "*"):
        return typ, None, ("The source copy of the paper prints no answer key for this question, so it is left out of scoring." if raw in ("?", "") else f"Key printed as '{raw}' (no single correct option); left out of scoring."), True, []
    letters = re.findall(r"[A-Da-d1-4]", raw) if typ != "nat" else []
    if typ == "nat" or (not letters and re.search(r"\d", raw)):
        groups = re.findall(r"(-?\d+(?:\.\d+)?)\s*(?:to|-|–)\s*(-?\d+(?:\.\d+)?)", raw)
        vals = []
        if groups:
            for a, b in groups:
                lo, hi = sorted((float(a), float(b)))
                vals.append(lo if lo == hi else {"min": lo, "max": hi})
        else:
            v = float(re.sub(r"[^\d.\-]", "", raw.split(";")[0].split(":")[0]) or "nan")
            vals = [v]
        vals = [int(v) if isinstance(v, float) and v == int(v) else v for v in vals]
        return "nat", vals[0], "", False, vals[1:]
    idx = sorted({("ABCD".index(x.upper()) if x.isalpha() else int(x) - 1) for x in letters})
    if len(idx) > 1:
        return "msq", idx, "", False, []
    return ("msq" if typ == "msq" else "mcq"), idx[0], "", False, []


def build(old_dir, work, exams):
    work = Path(work)
    out = work / "out"
    T, K = {}, {}
    for f in sorted(out.glob("t_*.json")):
        T.update(json.load(open(f)))
    for f in sorted(out.glob("k_*.json")) + sorted(out.glob("r_*.json")):  # r_* = re-reads that override the first pass
        for pid, d in json.load(open(f)).items():
            K.setdefault(pid, {}).update({a: b for a, b in d.items() if b != "?" or a not in K.get(pid, {})})
    extra_keys = json.load(open(DATA / "phys_keys_extra.json"))  # key tables that are plain text in the PDF (read by code, not by an agent)
    for pid, d_ in extra_keys.items():
        K.setdefault(pid, {}).update(d_)
    for exam in exams:
        for f in sorted((P.PDFS / exam).glob("*.pdf")):
            paper = f.stem
            year = int(paper)
            pdf, h, items, extra = load(exam, paper, old_dir)
            if not pdf or not any(it["row"] for it in items):
                continue
            d = pymupdf.open(f)
            old_meta = json.load(open(Path(old_dir) / exam / f"{paper}.json"))["meta"]
            qs, problems = [], []
            for it in items:
                k = it["k"]
                r = it["row"]
                if r:
                    q = dict(r)
                    typ = q["type"]
                else:
                    tid = f"{exam}-{paper}-k{k:02d}"
                    t = T.get(tid)
                    if not t:
                        problems.append((k, "no transcription"))
                        continue
                    t = {**t, **FX.get(f"{exam}-{paper}", {}).get(f"k{k:02d}", {})}  # hand fixes (text the agent could not read)
                    stem, opts = C.clean(t["stem"]), t.get("options") or []
                    figs, optimgs, cl = [], [], it["q"]["clusters"]
                    if not opts and len(cl) >= 4 and t["type"] != "nat":
                        optimgs = [save_fig(exam, paper, k, i, R.figure(None, c, d=d)) for i, c in enumerate(cl[-4:], 1)]
                        cl = cl[:-4]
                    figs = [save_fig(exam, paper, k, 10 + i, R.figure(None, c, d=d)) for i, c in enumerate(cl, 1)]
                    stem, _ = C.place_figs(stem, it["q"], cl, figs)
                    if optimgs:
                        opts = [f"![({'ABCD'[i]})]({fp})" for i, fp in enumerate(optimgs)]
                    raw = (K.get(f"{exam}-{paper}") or {}).get(f"k{k:02d}")
                    if raw in (None, "?"):
                        raw = inline_key(exam, year, it, t, opts) or raw
                    if exam == "tifr_ph" and year >= 2020 and raw in (None, "?"):  # printed: "Option A is correct for all questions" (options are shuffled per candidate)
                        raw = "A"
                    typ, ans, flag, dropped, alt = key_to_answer(raw, t["type"], len(opts))
                    if typ == "msq" and isinstance(ans, int):
                        ans = [ans]
                    if typ != "nat" and not opts:  # the choices are drawn in the stem's picture, labelled A-D
                        opts = ["A", "B", "C", "D"]
                    ga = exam == "gate_ph" and scheme(exam, year, it, h, typ)[0] == "GA"
                    if ga:
                        sub, ch, st = "apt", *ga_tag(stem)
                    else:
                        ch = guess_chapter(stem + " " + " ".join(opts))
                        sub, st = "phy", pt_tag(ch, stem)
                    q = {"subject": sub, "chapter": ch, "subtopic": st, "type": typ, "stem": stem, "options": opts if typ != "nat" else [], "answer": ans, "solution": t.get("solution", ""), "images": [],
                         "reviewed": False, "verification": "source_key", "source_url": old_meta["source_url"]}
                    if alt:
                        q["alt_answers"] = alt
                    if t.get("flag"):
                        flag = t["flag"]
                    if t.get("solution"):
                        q["solution"] = t["solution"]
                    if flag:
                        q["flag"] = flag
                    if dropped:
                        q["dropped"] = True
                    if "??" in stem + "".join(opts):
                        problems.append((k, "?? in text"))
                    if ans is None and not dropped:
                        problems.append((k, "no key"))
                sec = scheme(exam, year, it, h, typ)
                q.update(id=f"{exam}-{paper}-q{k:02d}", number=k, paper_number=it["pn"], section=sec[0], marks=sec[2], negative=sec[3])
                q["_sec"] = [sec[0], sec[1]]
                qs.append(q)
            kept = [A.toks(q["stem"]) | set().union(*[A.toks(o) for o in q.get("options", [])]) for q in qs]
            extra = [r for r in extra if max([len(A.toks(r["stem"]) & k) / max(1, len(A.toks(r["stem"]))) for k in kept] or [0]) < 0.8]  # a topic-page row that repeats a question already in the paper is a duplicate
            cap = {"gate_ph": 65, "jest": 50 if year != 2026 else 40, "tifr_ph": 55 if year >= 2019 else None}.get(exam)
            if cap is not None:
                extra = extra[:max(0, cap - len(qs))]
            for r in extra:  # topic-page rows the PDF text does not contain: kept after the paper (TIFR 2019+: the PhD section the parser could not read)
                q = dict(r)
                q.update(id=f"{exam}-{paper}-q{len(qs) + 1:02d}", number=len(qs) + 1)
                if exam == "tifr_ph":  # rows the PDF text did not hold: the last section of the paper (the PhD part where the parser could not read it)
                    last = qs[-1] if qs else None
                    sec = "C" if year >= 2019 and max(x["pidx"] for x in pdf) < 2 else (last["section"] if last else "B")
                    q.update(section=sec, marks=3.0 if sec == "A" else 5.0, negative=1.0 if sec == "A" else 0)
                q["_sec"] = [q["section"], {"A": "Section A (common)", "B": "Section B (Integrated PhD)", "C": "Section C (PhD)"}[q["section"]] if exam == "tifr_ph" else next((s["name"] for s in old_meta["sections"] if s["id"] == q["section"]), q["section"])]
                qs.append(q)
            secs, seen = [], set()
            for q in qs:
                sid, name = q.pop("_sec")
                if sid not in seen:
                    seen.add(sid)
                    secs.append({"id": sid, "name": name, "type": "nat" if name.endswith("numerical") else "mcq"})
            secs.sort(key=lambda s: [x["section"] for x in qs].index(s["id"]))
            meta = {**old_meta, "sections": secs, "total_marks": sum(q["marks"] for q in qs if not q.get("dropped")),
                    "notes": (f"All {len(qs)} questions the paper's PDF holds, in the original order and parts (the topic pages alone had {sum(bool(it['row']) for it in items) + len(extra)}). "
                              "Questions keep the paper's section and marks; MCQ wrong answers cost 1/3 of the marks where the exam says so, MSQ and numerical answers carry no negative marking.")}
            dst = DATA / exam
            dst.mkdir(parents=True, exist_ok=True)
            json.dump({"meta": meta, "questions": qs}, open(dst / f"{paper}.json", "w"), indent=1, ensure_ascii=False)
            print(f"{exam} {paper}: {len(qs)} questions, {sum(not it['row'] for it in items)} new, marks {meta['total_marks']:g}, sections {Counter(q['section'] for q in qs)}", "PROBLEMS " + str(problems) if problems else "", file=sys.stderr)


def inline_key(exam, year, it, t, opts):
    """Keys printed in the paper itself: 'Answer: 36' under a numerical question, a tick after the right option (TIFR 2013-2018), JEST 2024's 'Option (A) is the Correct Answer for
    All Questions'."""
    for ln in it["q"]["lines"]:
        m = re.search(r"Answer\s*:?\s*(-?\d+(?:\.\d+)?)", ln[4])
        if m and (t["type"] == "nat" or not opts):
            return m[1]
    cur = None  # a tick printed after the right option: the option label is the last '(a).' / 'A.' line before it
    for ln in it["q"]["lines"]:
        m = re.match(r"\(?([A-Da-d])\)?\.?(\s|$)", ln[4])
        if m:
            cur = m[1].upper()
        if "✓" in ln[4] or "✔" in ln[4]:
            if cur:
                return cur
    if exam == "jest" and year == 2024 and t["type"] != "nat":
        return "A"
    return None


def save_fig(exam, paper, k, i, png):
    out = REPO / "content/img" / exam / paper
    out.mkdir(parents=True, exist_ok=True)
    f = out / f"q{k:02d}-f{i}.png"
    f.write_bytes(png)
    for px in (1100, 900, 750, 600, 480, 380, 300):
        if f.stat().st_size <= 190_000:
            break
        subprocess.run(["sips", "-Z", str(px), str(f)], capture_output=True)
    return f"img/{exam}/{paper}/{f.name}"


def pt_tag(chapter, text):
    sys.path.insert(0, str(REPO / "tools"))
    import physics_tags as pt
    return pt.tag(chapter, re.sub(r"\s+", " ", text)).split("/")[-1]


from collections import Counter  # noqa: E402

if __name__ == "__main__":
    mode, old, work, *ex = sys.argv[1:]
    {"plan": plan, "build": build}[mode](old, work, ex or EXAMS)
