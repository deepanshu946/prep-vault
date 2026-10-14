"""Question bank (web) for GATE Physics and CSIR NET Physical Sciences from EduRev's tests listed for those exams (sources/web/edurev/{gate_ph,csir_net}, tools/scrape_edurev.py).
Usage: python3 tools/papers/physics_bank_edurev.py      (-> content/bank/web_edurev/{gate_ph,csir_net}.json)

Extraction: webbank.entries() keeps the usable items (4 text/figure options, key present and consistent with the explanation, figures downloaded, not a duplicate); MSQ items EduRev
ships WITHOUT options (nothing to choose from) and numerical items without a stated number are dropped there. Past-year repeats are dropped here (a bank item must not repeat a PYQ we show).
Tagging, in this order of authority:
  1. SUBJECT (physics vs general aptitude): the test title when it says so, else a classifier trained on official GATE General Aptitude questions vs the physics PYQs; low margin -> dropped.
  2. CHAPTER: the test title when it names one ("Test: Quantum Mechanics - 1"); mixed / combined tests and mocks: the embedding classifier trained on the tagged physics PYQs, kept only above
     MIN_MARGIN (calibrated on held-out PYQs, tools/physics_eval.py). A question never leaves the chapter its test names.
  3. SUBTOPIC: keyword rules inside the chapter (tools/physics_tags.py).
Explanations are the source's, complete (no length cap), with their equation images placed back in the text."""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "tools"))
import webbank as wb  # noqa: E402
import physics_tags as pt  # noqa: E402
from embed_tag import classify  # noqa: E402
from fetch_web_images import target  # noqa: E402

EXAMS = ("gate_ph", "csir_net")
MIN_MARGIN = 0.7  # chapter classifier: held-out physics PYQs (tools/physics_eval.py, 2026-10-14): 95.2% right at >= 0.7, keeping 88%; 91.3% with no threshold
SUBJ_MARGIN = 0.3
# test title -> chapter (None = not about one chapter: mixed / combined test or a mock paper; "apt" = general aptitude)
TITLE = [(r"general aptitude", "apt"), (r"quantum|perturbation", pt.QM), (r"nuclear|particle", pt.NP), (r"atomic|molecular", pt.AM), (r"solid state|crystal", pt.CMP),
         (r"mathematical physics", pt.M), (r"classical mechanics", pt.CM), (r"electromagnetic|emt|magnetostatics|electrostatics", pt.EM), (r"thermo", pt.TS),
         (r"electronics|semiconductor diode|bipolar|op.?amp|digital", pt.EL), (r"optics", pt.OP)]
COMBINED = re.compile(r"combined|mock test|minor test|test report", re.I)


def chapter_of(title):
    if COMBINED.search(title):
        return None
    return next((c for rx, c in TITLE if re.search(rx, title, re.I)), None)


def expl_text(q):
    """The source's explanation with its equation images in place; cleaned of promo lines; never shortened. '' when it is a placeholder or an image is missing."""
    if q.get("expl_imgs") and q.get("explanation_tok"):
        rel = lambda p: p.relative_to(REPO / "content").as_posix()
        paths = [target(q["file"], q["n"], f"x{i}", u, "edurev") for i, u in enumerate(q["expl_imgs"])]
        if not all(p.exists() for p in paths):
            return ""  # a half-readable solution is worse than none
        placed = wb.place(q["explanation_tok"], [rel(p) for p in paths])
        return wb._ssc_sol(placed) if placed else ""
    return wb._ssc_sol(q.get("explanation", ""))


def gold():
    """Tagged physics PYQs (chapter gold) and official GATE General Aptitude questions (apt gold), as (text, subject, chapter, subtopic)."""
    phy, apt = [], []
    for e in ("gate_ph", "csir_net", "jest", "tifr_ph"):
        for f in sorted((REPO / "content/pyq" / e).glob("*.json")):
            for q in json.loads(f.read_text())["questions"]:
                phy.append((q["stem"] + "\n" + "\n".join(map(str, q.get("options") or [])), "phy", q["chapter"], q["subtopic"]))
    for e in ("gate_cs", "gate_ec", "gate_xl"):
        for f in sorted((REPO / "content/pyq" / e).glob("*.json")):
            for q in json.loads(f.read_text())["questions"]:
                if q.get("subject") == "apt" and q.get("chapter") in ("quantitative", "reasoning", "verbal"):
                    apt.append((q["stem"] + "\n" + "\n".join(map(str, q.get("options") or [])), "apt", q["chapter"], q["subtopic"]))
    return phy, apt


def select(exam):
    ents = wb.entries("edurev", exam)
    pyq = wb.corpus()
    phy, apt = gold()
    rows = []
    for site, k, q in ents:
        g = wb.gset(q)
        if len(g) >= 4 and len(g & pyq) / len(g) >= 0.5:
            continue  # repeats a PYQ
        rows.append((k, q, chapter_of(q["title"])))
    text = lambda q: q["stem"] + "\n" + "\n".join(q["options"] or [])
    # subject for the unlabelled items
    unk = [(k, q) for k, q, c in rows if c is None]
    subj = {}
    if unk:
        r = classify(exam, [(k, "all", text(q)) for k, q in unk], extra_gold=[(t, "all", s, "x") for t, s, _, _ in phy + apt], bootstrap=False)
        subj = {k: (r.get(k, {}).get("chapter"), r.get(k, {}).get("margin", 0)) for k, _ in unk}
    chap = {}
    for sub, g in (("phy", phy), ("apt", apt)):
        items = [(k, sub, text(q)) for k, q, c in rows if (c is None and subj.get(k, (None, 0))[0] == sub and subj[k][1] >= SUBJ_MARGIN) or c == "apt" and sub == "apt"]
        if items:
            r = classify(exam, items, extra_gold=g, bootstrap=False)
            chap.update({k: (r[k]["chapter"], r[k].get("margin", 0)) for k, _, _ in items if r.get(k, {}).get("chapter")})
    out, drop = [], {"subject unsure": 0, "chapter unsure": 0}
    for k, q, c in rows:
        if c is not None and c != "apt":
            subject, chapter, margin = "phy", c, None
        elif c == "apt" or (subj.get(k, (None, 0))[0] == "apt" and subj[k][1] >= SUBJ_MARGIN):
            if k not in chap or chap[k][1] < MIN_MARGIN:
                drop["chapter unsure"] += 1
                continue
            subject, chapter, margin = "apt", chap[k][0], chap[k][1]
        elif k in subj and subj[k][0] == "phy" and subj[k][1] >= SUBJ_MARGIN:
            if k not in chap or chap[k][1] < MIN_MARGIN:
                drop["chapter unsure"] += 1
                continue
            subject, chapter, margin = "phy", chap[k][0], chap[k][1]
        else:
            drop["subject unsure"] += 1
            continue
        if subject == "phy":
            tag = pt.tag(chapter, q["stem"] + " " + " ".join(q["options"]), None, None)
        else:
            first = next(t for t in wb.SUBS_LIST if t.startswith(f"apt/{chapter}/"))
            tag = first
        out.append((k, q, tag, margin))
    print(f"{exam}: {len(ents)} usable items, {len(out)} tagged, dropped {drop}", file=sys.stderr)
    return out


def write(exam):
    seen, qs = set(), []
    for k, q, tag, margin in select(exam):
        norm = re.sub(r"\W+", "", q["stem"].lower()) + "|" + "|".join(sorted(re.sub(r"\W+", "", o.lower()) for o in q["options"]))
        if norm in seen:
            continue
        seen.add(norm)
        sub, c, t = tag.split("/")
        f, n = k.split("#")
        typ = "nat" if not q["options"] else ("msq" if isinstance(q["key"], list) else "mcq")
        d = {"id": f"edurev-{exam}-{f}-q{int(n):02d}", "subject": sub, "chapter": c, "subtopic": t, "exam_tags": [exam], "type": typ, "stem": q["stem"], "options": q["options"], "answer": q["key"],
             "solution": expl_text(q), "images": q["images"], "reviewed": False, "source_url": q["url"], "source_label": f"EduRev · {q['title']}", "auto_tag": True}
        if margin is not None:
            d["tag_margin"] = round(margin, 3)
        qs.append(d)
    out = REPO / "content/bank/web_edurev" / f"{exam}.json"
    out.write_text(json.dumps({"meta": {"kind": "web_bank", "source": "EduRev practice sets", "source_url": qs[0]["source_url"] if qs else "",
                                        "license": "Questions from EduRev pages listed for this exam (per-question source_url); answer key and explanation as published there, checked for consistency; excludes PYQs",
                                        "notes": "Chapter: the test title, else the embedding classifier above a calibrated margin. Subtopic: keyword rules inside the chapter."}, "questions": qs}, indent=1, ensure_ascii=False))
    print(out.relative_to(REPO), len(qs))


if __name__ == "__main__":
    for e in EXAMS:
        write(e)
