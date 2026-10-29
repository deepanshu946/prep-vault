"""GAT-B 2021-2024 -> content/pyq/gatb/<year>.json (official NTA papers + final keys, see gatb_nta.py).

2021/2022 text questions come from the PDF text layer; questions with a figure/formula image (2021/2022) and ALL 2023/2024 questions
(the NTA 'question bank preview' PDFs hold each question as one image) are shown as the original image: stem `![Qn](img/gatb/<y>/qNNN.png)`,
blank options (same convention as the JEE papers). Images are written by gatb_nta.crop / crop_images (content/img/gatb/<year>/).
Tags + solutions: tools/papers/data/gatb/<year>.json {"<n>": {"tag": "subject/chapter/subtopic", "solution": "...", "flag": "?"}}, n = 1..160 in paper order.
Scheme (NTA bulletins 2022/2023): 180 min; Section A 60 compulsory MCQ, +1 / -0.5; Section B 100 MCQ, attempt any 60, +3 / -1; 240 marks.
    python3 tools/papers/gatb_build.py [year ...]      (no args: every year with a data file)
"""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import gatb_nta as g

REPO = Path(__file__).resolve().parent.parent.parent
DATA = Path(__file__).resolve().parent / "data/gatb"
NTA = "https://nta.ac.in/Download/ExamPaper/"
FILES = {2021: ("Paper_20220129175738", "Paper_20240626131611"), 2022: ("Paper_20230312145607", "Paper_20240626131717"),
         2023: ("Paper_20240531115334", "AK_20240531115339"), 2024: ("Paper_20240805111836", "AK_20240805111841")}
DATES = {2021: "2021-08-14", 2022: "2022-04-23", 2023: "2023-05-13", 2024: "2024-04-20"}
LABELS = {2021: "14 Aug", 2022: "23 Apr", 2023: "13 May", 2024: "20 Apr"}
SCHEME_NOTE = {2022: "Scheme as printed in the NTA information bulletin (2022).", 2023: "Scheme as printed in the NTA information bulletin (2023).",
               2021: "Scheme as in the 2022/2023 NTA bulletins and secondary reports (the 2021 bulletin was not available).",
               2024: "Scheme as in the 2022/2023 NTA bulletins and secondary reports (the 2024 bulletin was not available)."}
TAXO = {f"{s['id']}/{c['id']}": {t["id"] if isinstance(t, dict) else t for t in c.get("subtopics", [])}
        for s in json.loads((REPO / "content/taxonomy.json").read_text())["subjects"] for c in s["chapters"] if "gatb" in c.get("exams", [])}


def rows(y):
    """[(stem or None, options or None, answer index or None, image?)] in paper order."""
    if y >= 2023:
        key = g.read_key_ids(str(y))
        return [(None, None, (a - 1) if a else None) for _, a in sorted(key.items())]
    qs, probs = g.checked(str(y))
    assert not [p for p in probs if "empty" not in p[3] and "very long" not in p[3]], probs  # empty option/stem = image question, handled below
    imgs = set(json.loads((DATA / "images.json").read_text())[str(y)])  # frozen by `--freeze` (needs PyMuPDF), so a plain python3 build works
    out = []
    for i, q in enumerate(qs):
        has_img = (i + 1) in imgs
        a = q["oids"].index(q["ans"]) if q["ans"] else None
        bad = has_img or not q["stem"] or any(not o for o in q["options"]) or len(q["stem"]) > 700
        out.append((None, None, a) if bad else (q["stem"], q["options"], a))
    return out


def build(y):
    tags = json.loads((DATA / f"{y}.json").read_text())
    rs = rows(y)
    assert len(rs) == 160 and len(tags) == 160, (y, len(rs), len(tags))
    qs = []
    for n, (stem, opts, ans) in enumerate(rs, 1):
        t = tags[str(n)]
        s, c, sub = t["tag"].split("/")
        assert f"{s}/{c}" in TAXO and sub in TAXO[f"{s}/{c}"], (y, n, t["tag"])
        sec = "A" if n <= 60 else "B"
        q = {"id": f"gatb-{y}-q{n:03d}", "number": n, "section": sec, "subject": s, "chapter": c, "subtopic": sub, "type": "mcq",
             "marks": 1 if sec == "A" else 3, "negative": 0.5 if sec == "A" else 1,
             "stem": stem if stem is not None else f"![Q{n}](img/gatb/{y}/q{n:03d}.png)", "options": opts if opts else ["", "", "", ""]}
        if ans is None:
            q["dropped"], q["answer"], q["flag"] = True, None, "Dropped by the exam body (no correct option)."
        else:
            q["answer"] = ans
            if t.get("flag"):
                q["flag"] = t["flag"]
        q.update({"solution": t["solution"], "images": [], "reviewed": False, "verification": "official_key", "verified": True})
        qs.append(q)
    paper, key = FILES[y]
    meta = {"source": f"GAT-B {y} · {LABELS[y]}", "exam": "gatb", "year": y, "paper": f"{y}{DATES[y][5:7]}{DATES[y][8:]}", "label": LABELS[y], "date": DATES[y],
            "duration_min": 180, "total_marks": 240, "interface": "jee", "option_labels": "1234", "practice": True,
            "source_url": f"{NTA}{paper}.pdf", "key_url": f"{NTA}{key}.pdf",
            "license": "Question paper and final answer key: National Testing Agency (GAT-B). Reproduced for education; solutions original.",
            "sections": [{"id": "A", "name": "Section A · Class 12 level (compulsory)", "group": "Section A", "type": "mcq"},
                         {"id": "B", "name": "Section B · Graduate level (attempt any 60 of 100)", "group": "Section B", "type": "mcq", "attempt_limit": 60}],
            "negative_fraction": {}, "notes": SCHEME_NOTE[y] + " 180 min, 240 marks (A 60 x 1, -0.5; B best 60 of 100 x 3, -1)."}
    out = REPO / "content/pyq/gatb" / f"{y}.json"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps({"meta": meta, "questions": qs}, indent=1, ensure_ascii=False))
    return out, sum(1 for q in qs if q.get("dropped")), sum(1 for q in qs if q["stem"].startswith("!["))


def freeze():
    """Which 2021/2022 text questions hold a figure/formula/super-subscript (shown as their image): venv python with PyMuPDF."""
    out = {str(y): [i + 1 for i, r in enumerate(g.regions(str(y))[1]) if r[1]] for y in (2021, 2022)}
    (DATA / "images.json").write_text(json.dumps(out))
    print({y: len(v) for y, v in out.items()})


if __name__ == "__main__":
    if sys.argv[1:] == ["--freeze"]:
        sys.exit(freeze())
    for y in sys.argv[1:] or sorted(int(f.stem) for f in DATA.glob("20*.json")):
        print(y, *build(int(y)))
