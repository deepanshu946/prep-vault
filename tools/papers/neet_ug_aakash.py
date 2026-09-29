"""NEET UG papers built from Aakash "Questions & Answers" PDFs (text layer: question numbers, sections, Answer (k)).

One image per question (content/img/neet_ug/<paper>/qNN.png) + the key. Text comes later from OCR (ingestion, see tools/neet_read.py).
Answers: "Answer (k)" -> 0-based k-1. Anything else ("NA", "4*") is HELD: dropped=True, no answer, flag text; the user is told.
"""
import json, re, sys
from collections import Counter
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "tools"))
import neet_lib as N
import neet_subjects as S
import neet_keys as NK

SRC = REPO / "sources" / "neet_ug"
CONTENT = REPO / "content"
NAMES = {"phy": "Physics", "chem": "Chemistry", "bot": "Botany", "zoo": "Zoology", "bio": "Biology"}

# paper id -> config. b_limit: Section B attempt limit (2021-2025: 15 Qs in B, attempt 10; 35+15 per subject).
# blocks: subject order of the four 45-question blocks for papers that print no PHYSICS/CHEMISTRY/.. headers (2020, 2025); the order
# was checked from the images at the block boundaries (evidence in reports/neet_ug_subjects.json); cols: 2 = two-column layout.
PAPERS = {
    "2017": dict(pdf="c360/2017_zollege.pdf", colx=312, year=2017, date="2017-05-07", label="7 May", duration=180, cols=2, blocks="auto",
                 key_url="https://static.zollege.in/public/image/aef340e7dc669a95e32eb65c5eaca6e4.pdf", note="Aakash Answers & Solutions (zollege copy)"),
    "2018": dict(pdf="c360/2018_aakash_AA.pdf", year=2018, date="2018-05-06", label="6 May · Code AA", duration=180, cols=2, blocks="auto",
                 key_url="https://www.aakash.ac.in/neet-answer-key-solution/neet-code-aa-solution.pdf", note="Aakash Answers & Solutions, code AA"),
    "2019": dict(nta_key=("c360/2019_key_nta_all_codes.pdf", "P1"), pdf="c360/2019_P1_solution.pdf", year=2019, date="2019-05-05", label="5 May · Code P1", duration=180, cols=2, blocks="auto",
                 key_url="https://medicine.careers360.com/articles/neet-2019-question-paper", note="Aakash Answers & Solutions, code P1 (Careers360 copy)"),
    "2021": dict(pdf="c360/2021_M4N4O4P4_paper.pdf", mode="nta", deg8=True, pages=(0, 28), nta_key=("c360/2021_key_nta.pdf", "M4"), year=2021, date="2021-09-12", label="12 Sep · Code M4",
                 duration=200, b_limit=10, key_url="https://nta.ac.in/Download/Notice/Notice_20211101205130.pdf", note="NTA question paper (Careers360 copy), code M4; official NTA final key"),
    "2020": dict(nta_key=("c360/2020_key_nta.pdf", "E1"), pdf="aakash/2020_E1_ans.pdf", year=2020, date="2020-09-13", label="13 Sep · Code E1", duration=180, cols=2, blocks=("bio", "bio", "chem", "phy"),
                 key_url="https://www.aakash.ac.in/neet-previous-year-question-papers", note="Aakash Answers & Solutions, code E1"),
    "2022": dict(pdf="aakash/2022_Q1_qa.pdf", year=2022, date="2022-07-17", label="17 Jul · Code Q1", duration=200, b_limit=10,
                 key_url="https://www.aakash.ac.in/neet-previous-year-question-papers", note="Aakash Questions & Answers, code Q1"),
    "2023": dict(nta_key=("c360/2023_key_nta.pdf", "E1"), pdf="aakash/2023_E1_qa.pdf", year=2023, date="2023-05-07", label="7 May · Code E1", duration=200, b_limit=10,
                 key_url="https://www.aakash.ac.in/neet-previous-year-question-papers", note="Aakash Questions & Answers, code E1"),
    "2024": dict(nta_key=("c360/2024_final_key_nta.pdf", "T1"), pdf="aakash/2024_T1_ans.pdf", year=2024, date="2024-05-05", label="5 May · Code T1", duration=200, b_limit=10,
                 key_url="https://www.aakash.ac.in/neet-previous-year-question-papers", note="Aakash Answers & Solutions, code T1"),
    "2025": dict(pdf="aakash/2025_45_ans.pdf", year=2025, date="2025-05-04", label="4 May · Code 45", duration=180, blocks=("phy", "chem", "bio", "bio"),
                 key_url="https://www.aakash.ac.in/neet-previous-year-question-papers", note="Aakash Answers & Solutions, code 45"),
}


def load(pid):
    """-> (config, pdf path, doc, questions) of one paper (subjects from the printed headers or the verified `blocks`)."""
    c = PAPERS[pid]
    if c.get("mode") == "nta":  # NTA original booklet + official key table
        doc, qs = N.parse_nta(SRC / c["pdf"], c["pages"])
        assert [q["number"] for q in qs] == list(range(1, len(qs) + 1)), "question numbers are not 1..n in order"
        return c, SRC / c["pdf"], doc, qs
    blocks = c.get("blocks")
    if blocks == "auto":  # no printed headers and an unknown block order: the keyword votes over every question decide (and are checked again below)
        doc, qs = N.parse(SRC / c["pdf"], plan=[(45 * i + 1, 45 * (i + 1), "x", None) for i in range(4)], cols=c.get("cols", 1), colx=c.get("colx", 297))
        blocks = [k for _, _, k, _ in S.block_plan([N.text_of(doc, q) for q in qs])[0]]
        c["blocks"] = tuple(blocks)
    plan = [(45 * i + 1, 45 * (i + 1), sj, None) for i, sj in enumerate(blocks)] if blocks else None
    doc, qs = N.parse(SRC / c["pdf"], plan=plan, cols=c.get("cols", 1), colx=c.get("colx", 297))
    assert [q["number"] for q in qs] == list(range(1, len(qs) + 1)), "question numbers are not 1..n in order"
    return c, SRC / c["pdf"], doc, qs


def build(pid):
    c, _, doc, qs = load(pid)
    # subject = the printed PHYSICS/CHEMISTRY/BOTANY|ZOOLOGY|BIOLOGY header (or, for papers that print none, the block order in `blocks`,
    # verified below by keyword votes over every question). Never inferred per question. A paper whose blocks are not contiguous or not
    # the expected sizes is refused ("held": ask the user), not built.
    order = [s_ for i, s_ in enumerate(q["subject"] for q in qs) if i == 0 or s_ != qs[i - 1]["subject"]]
    sizes = Counter(q["subject"] for q in qs)
    assert len(order) == 3 and set(order) == {"phy", "chem", "bio"}, f"subject blocks not three contiguous distinct blocks: {order}"
    assert sizes["bio"] == 2 * sizes["phy"] == 2 * sizes["chem"], f"unequal subject blocks {dict(sizes)}"
    ev = None
    if len(qs) % 45 == 0:  # 180-question papers = 4 blocks of 45: the keyword evidence must agree with the paper's subject blocks
        got, ev = S.block_plan([N.text_of(doc, q) for q in qs])
        mism = [(a_, b_, k) for a_, b_, k, _ in got if any(q["subject"] != k for q in qs[a_ - 1:b_])]
        assert not mism, f"keyword evidence disagrees with the paper's subject blocks: {mism} {ev}"
    (REPO / "reports").mkdir(exist_ok=True)
    sf = REPO / "reports" / "neet_ug_subjects.json"
    rep = json.loads(sf.read_text()) if sf.exists() else {}
    rep[pid] = {"status": "ok", "source": ("block order " + "/".join(c["blocks"]) + " (verified by keyword votes per block)") if c.get("blocks") else "printed section headers",
                "blocks": {s_: [min(q["number"] for q in qs if q["subject"] == s_), max(q["number"] for q in qs if q["subject"] == s_)] for s_ in sizes}, "votes": ev}
    sf.write_text(json.dumps(rep, indent=1))
    secs = []
    for q in qs:
        sid = f"{q['group']}-{q['sec'].lower()}" if q["sec"] else q["group"]
        if sid not in [s_["id"] for s_ in secs]:
            s_ = {"id": sid, "name": f"{NAMES[q['group']]} · Section {q['sec']}" if q["sec"] else NAMES[q["group"]], "group": NAMES[q["group"]], "type": "mcq"}
            if q["sec"] == "B" and c.get("b_limit"):
                s_["attempt_limit"] = c["b_limit"]
            secs.append(s_)
    official = NK.parse(SRC / c["nta_key"][0]).get(c["nta_key"][1]) if c.get("nta_key") else None
    if official:
        assert len(official) >= len(qs), f"official key has {len(official)} answers for {len(qs)} questions"
    out, held, conflicts = [], [], []
    imgdir = CONTENT / "img" / "neet_ug" / pid
    imgdir.mkdir(parents=True, exist_ok=True)
    for q in qs:
        n = q["number"]
        N.render(doc, q, imgdir / f"q{n:02d}.png")
        e = {"id": f"neet_ug-{pid}-q{n:02d}", "number": n, "section": f"{q['group']}-{q['sec'].lower()}" if q["sec"] else q["group"], "subject": q["subject"],
             "chapter": "neet_ug-unsorted", "subtopic": "all", "type": "mcq", "marks": 4, "negative": 1,
             "stem": f"![Q{n}](img/neet_ug/{pid}/q{n:02d}.png)", "images": [], "reviewed": False, "verification": "aakash_key",
             "options": ["", "", "", ""]}
        aak = [int(x) - 1 for x in re.findall(r"\d", q["key"])] if q["key"] and re.fullmatch(r"[1-4](\s*,\s*[1-4])*\*?", q["key"]) else None  # "3", "1, 2", "3*" (user: trust Aakash); "NA" -> None
        off = official.get(n) if official else None
        if off == "dropped":
            e.update(answer=None, dropped=True, flag="Marks to all (question dropped by the exam body).", verification="official_key")
            out.append(e)
            continue
        ans, src = (off, "official") if off else (aak, "aakash")
        if off and aak and set(aak) != set(off):
            conflicts.append({"q": n, "aakash": [a + 1 for a in aak], "nta": [a + 1 for a in off]})
        if ans:
            e["answer"] = ans[0]
            if len(ans) > 1:
                e["alt_answers"] = ans[1:]  # two options accepted (NTA: "A in key denotes 1,2 ...")
            e["verification"] = "official_key" if src == "official" else "aakash_key"
        else:
            e.update(answer=None, dropped=True, flag=f"Answer held: source key was '{q['key']}' (not a plain option); to be checked against the NTA final key.")
            held.append((n, q["key"]))
        out.append(e)
    meta = {"source": f"NEET UG {c['year']} · {c['label']}", "exam": "neet_ug", "year": c["year"], "paper": pid, "label": c["label"],
            "date": c["date"], "duration_min": c["duration"], "total_marks": 720, "interface": "jee", "option_labels": "1234",
            "practice": False, "source_url": "https://neet.nta.nic.in", "key_url": c["key_url"],
            "license": f"Question paper: National Testing Agency (NEET UG {c['year']}). {c['note']}; answer key as printed there.",
            "sections": secs}
    (CONTENT / "pyq" / "neet_ug").mkdir(parents=True, exist_ok=True)
    p = CONTENT / "pyq" / "neet_ug" / f"{pid}.json"
    # a rebuild resets text/tags; tools/jee_text.py apply (build_all) re-merges them from tools/jee_text/neet_ug/
    p.write_text(json.dumps({"meta": meta, "questions": out}, indent=1, ensure_ascii=False))
    kf = REPO / "reports" / "neet_ug_keys.json"
    rep = json.loads(kf.read_text()) if kf.exists() else {}
    rep[pid] = {"key_source": ("NTA final key booklet %s (official wins), Aakash cross-checked" % c["nta_key"][1]) if official else "Aakash (trusted by the user)",
                "conflicts": conflicts, "held": held}
    kf.write_text(json.dumps(rep, indent=1))
    print(f"neet_ug/{pid}: {len(out)} questions, sections {[s['id'] for s in secs]}, held {held}, key conflicts vs NTA {len(conflicts)}")


if __name__ == "__main__":
    for pid in (sys.argv[1:] or PAPERS):
        build(pid)
