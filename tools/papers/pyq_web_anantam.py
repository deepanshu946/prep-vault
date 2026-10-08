"""UPSC Civil Services Prelims past-year papers (General Studies Paper I, 2013-2026) from Anantam IAS (static pages, AI use allowed by its robots.txt):
sources/web/anantam/pyq_upsc_cse/<year>.json (tools/scrape_anantam.py --pyq) -> content/pyq/upsc_cse/<year>p1.json, one timed mock per year.
Format of the paper: 100 questions, 120 minutes, 2 marks each, 1/3 negative marking (UPSC notice). Keys and explanations are the site's (the site publishes UPSC's official key); not re-solved.
Chapters: the site's own subject / topic chips mapped by tools/defence_labels.py (GK rules), then the zero-shot Tagger inside the matched subject; subtopic by the Tagger.
    python3 tools/papers/pyq_web_anantam.py
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "tools")), sys.path.insert(0, str(REPO / "tools" / "ingest"))
from tag import Tagger  # noqa: E402
import defence_labels  # noqa: E402

TAX = json.loads((REPO / "content/taxonomy.json").read_text())
CHAPTERS = {s["id"]: [f"{s['id']}/{c['id']}" for c in s["chapters"]] for s in TAX["subjects"]}
SYL = [c for sec in TAX["exam_syllabus"]["upsc_cse"]["sections"] if sec["id"] == "gs" for c in sec["chapters"]]
SUBJECT_OF_CHIP = {"history": "gs-his", "indian polity": "gs-pol", "polity": "gs-pol", "geography": "gs-geo", "indian economy": "gs-eco", "economy": "gs-eco", "environment": "gs-env",
                   "environment & ecology": "gs-env", "science & technology": "gs-sci", "science and technology": "gs-sci", "art & culture": "gs-his/art-culture", "current affairs": "gs-cur",
                   "international relations": "gs-cur/international-affairs", "modern indian history": "gs-his/modern-history"}
_TAG = {}


def tag_of(q, tagger):
    lab = None
    for name in (q.get("topic", ""), q.get("subject", "")):
        lab = defence_labels.label("upsc_cse", "9886_x", name, "")  # GK rules over the site's topic chip, then its subject chip
        if lab and lab != "-":
            break
    if not lab or lab == "-":
        lab = SUBJECT_OF_CHIP.get(q.get("subject", "").lower())
    if lab and re.search(r"defen[cs]e", q.get("topic", ""), re.I):
        lab = "gs-sci/science-technology"  # defence technology items belong to Science and Technology in the CSE syllabus (defence-security is a defence-exam chapter)
    pool = [c for c in SYL if lab and (c == lab or c.startswith(lab + "/"))]
    if not pool and lab:  # the label's chapter is not in this exam's syllabus: stay inside its subject
        pool = [c for c in SYL if c.startswith(lab.split("/")[0] + "/")]
    pool = pool or SYL
    key = tuple(pool)
    t = _TAG.setdefault(key, Tagger("upsc_cse", chapters=list(pool)))
    r = t.tag(q["stem"], q["options"], subject=pool[0].split("/")[0])
    return r.tag if r.tag else f"{pool[0]}/{next(iter(TAX_SUBS[pool[0]]))}"


TAX_SUBS = {f"{s['id']}/{c['id']}": c["subtopics"] for s in TAX["subjects"] for c in s["chapters"]}


def build():
    out_dir = REPO / "content/pyq/upsc_cse"
    out_dir.mkdir(parents=True, exist_ok=True)
    for f in sorted((REPO / "sources/web/anantam/pyq_upsc_cse").glob("*.json")):
        d = json.loads(f.read_text())
        year, qs = d["year"], []
        for q in sorted(d["questions"], key=lambda x: x["n"]):
            if len(q["options"]) != 4 or not q["site_answer"]:
                continue
            t = tag_of(q, None)
            s, c, st = t.split("/")
            qs.append({"id": f"upsc_cse-{year}p1-q{q['n']:02d}", "number": q["n"], "section": "gs", "subject": s, "chapter": c, "subtopic": st, "type": "mcq", "marks": 2, "negative": round(2 / 3, 4),
                       "stem": q["stem"], "options": q["options"], "answer": q["site_answer"][0], "solution": re.sub(r"\n{3,}", "\n\n", q.get("explanation", "")).strip(), "images": [], "reviewed": False,
                       "verification": "site_key", "auto_tag": True, "source_url": q["url"]})
        meta = {"source": f"UPSC Civil Services (Preliminary) Examination {year}: General Studies Paper I", "exam": "upsc_cse", "year": year, "paper": f"{year}p1", "label": "Paper I · General Studies",
                "duration_min": 120, "total_marks": 200, "option_labels": "ABCD", "practice": False, "draft": False, "source_url": d["url"], "key_url": "https://upsc.gov.in/examinations/previous-question-papers",
                "license": "UPSC question paper (public document) as published, with answer key and explanations from Anantam IAS (AI use permitted by its robots.txt); reproduced for education",
                "sections": [{"id": "gs", "name": "General Studies Paper I", "group": "General Studies", "type": "mcq"}], "negative_fraction": {"mcq": 1 / 3},
                "extraction": "scraped from static HTML (tools/scrape_anantam.py --pyq), site key trusted, tagged by tools/defence_labels.py + zero-shot Tagger"}
        if len(qs) < 100:  # fewer than the real 100 questions: a partial paper, marks and time scaled (never presented as the full mock)
            meta.update(partial=True, real_paper_questions=100, total_marks=2 * len(qs), duration_min=round(120 * len(qs) / 100))
            meta["label"] += f" · {len(qs)} of 100 questions"
        (out_dir / f"{year}p1.json").write_text(json.dumps({"meta": meta, "questions": qs}, indent=1, ensure_ascii=False))
        print(year, len(qs), "questions")


if __name__ == "__main__":
    build()
