"""UPSC Prelims CSAT (General Studies Paper II) 2011-2026 from SuperKalam (static HTML, robots.txt allows crawling): sources/web/superkalam/pyq_upsc_cse/<year>_csat.json
(tools/scrape_superkalam.py) -> content/pyq/upsc_cse/<year>p2.json, one timed mock per year (80 questions, 120 minutes, 2.5 marks, one-third negative, qualifying paper).
Comprehension questions carry their passage; figures are downloaded to content/img/web_superkalam/. The site does not publish question numbers: questions keep the site's order.

GS Paper I cross-check: every SuperKalam GS question is matched to the Anantam IAS question of the same year (stem + options overlap) and the two answer keys are compared. A disagreement
is written to the paper's question as `flag` (-> review queue) and listed in sources/web/superkalam/crosscheck_gs.json: two independent sites agreeing is the accuracy check this bank has.
    python3 tools/papers/pyq_web_anantam.py && python3 tools/papers/pyq_web_superkalam.py
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "tools")), sys.path.insert(0, str(REPO / "tools" / "ingest"))
from tag import Tagger  # noqa: E402
from check_pyq_overlap import grams, words  # noqa: E402
import defence_labels  # noqa: E402

SRC = REPO / "sources/web/superkalam/pyq_upsc_cse"
TAX = json.loads((REPO / "content/taxonomy.json").read_text())
CSAT = [c for sec in TAX["exam_syllabus"]["upsc_cse"]["sections"] if sec["id"] == "csat" for c in sec["chapters"]]
_T = {}


def tag_of(q):
    cat, topic = q.get("category", ""), q.get("topic", "")
    lab = "csat/comprehension" if cat == "comprehension" else "csat/decision-making" if re.search(r"decision", cat + topic, re.I) else defence_labels.label("upsc_cse", "20713_x", topic, "")
    if lab in (None, "-") or lab == "csat":
        lab = None
    pool = [c for c in CSAT if lab and (c == lab or c.startswith(lab + "/"))] or CSAT
    key = tuple(pool)
    t = _T.setdefault(key, Tagger("upsc_cse", chapters=list(pool)))
    r = t.tag(q["stem"], q["options"], subject="csat")
    return r.tag if r.tag else next(f"{p}/{next(iter(c['subtopics']))}" for p in pool for c in [next(c for s in TAX["subjects"] for c in s["chapters"] if f"{s['id']}/{c['id']}" == p)])


def build_csat():
    out = REPO / "content/pyq/upsc_cse"
    n = 0
    for f in sorted(SRC.glob("*_csat.json")):
        d = json.loads(f.read_text())
        year, qs = d["year"], []
        for i, q in enumerate(d["questions"], 1):
            s, c, st = tag_of(q).split("/")
            qs.append({"id": f"upsc_cse-{year}p2-q{i:02d}", "number": i, "section": "csat", "subject": s, "chapter": c, "subtopic": st, "type": "mcq", "marks": 2.5, "negative": 0.833,
                       "stem": q["stem"], "options": q["options"], "answer": q["site_answer"][0], "solution": re.sub(r"\n{3,}", "\n\n", q.get("explanation", "")).strip(), "images": q.get("images", []),
                       "reviewed": False, "verification": "site_key", "auto_tag": True, "source_url": q["url"]})
        meta = {"source": f"UPSC Civil Services (Preliminary) Examination {year}: General Studies Paper II (CSAT)", "exam": "upsc_cse", "year": year, "paper": f"{year}p2", "label": "Paper II · CSAT (qualifying)",
                "duration_min": 120, "total_marks": 200, "option_labels": "ABCD", "practice": True, "draft": False, "source_url": d["url"], "key_url": "https://upsc.gov.in/examinations/previous-question-papers",
                "license": "UPSC question paper (public document) as published, with answer key and explanations from SuperKalam; reproduced for education",
                "sections": [{"id": "csat", "name": "CSAT (General Studies Paper II)", "group": "CSAT", "type": "mcq"}], "negative_fraction": {"mcq": 1 / 3}, "qualifying": True,
                "extraction": "scraped from static HTML (tools/scrape_superkalam.py), site key trusted, tagged by tools/defence_labels.py + zero-shot Tagger; question order is the site's (numbers not published)"}
        if len(qs) < 80:
            meta["partial"] = True
            meta["real_paper_questions"] = 80
            meta["total_marks"] = round(2.5 * len(qs), 2)
            meta["duration_min"] = round(120 * len(qs) / 80)
            meta["label"] += f" · first {len(qs)} of 80 questions"
        (out / f"{year}p2.json").write_text(json.dumps({"meta": meta, "questions": qs}, indent=1, ensure_ascii=False))
        n += 1
        print(year, "CSAT", len(qs), "questions")
    return n


def build_gs_missing():
    """GS Paper I years Anantam does not have (2011, 2012): built from SuperKalam; question order = the site's (numbers not published)."""
    import pyq_web_anantam as an
    out = REPO / "content/pyq/upsc_cse"
    for f in sorted(SRC.glob("*_gs.json")):
        d = json.loads(f.read_text())
        year = d["year"]
        if (out / f"{year}p1.json").exists():
            continue
        qs = []
        for i, q in enumerate(d["questions"], 1):
            q = dict(q, subject="")
            s, c, st = an.tag_of(q, None).split("/")
            qs.append({"id": f"upsc_cse-{year}p1-q{i:02d}", "number": i, "section": "gs", "subject": s, "chapter": c, "subtopic": st, "type": "mcq", "marks": 2, "negative": round(2 / 3, 4),
                       "stem": q["stem"], "options": q["options"], "answer": q["site_answer"][0], "solution": re.sub(r"\n{3,}", "\n\n", q.get("explanation", "")).strip(), "images": q.get("images", []),
                       "reviewed": False, "verification": "site_key", "auto_tag": True, "source_url": q["url"]})
        meta = {"source": f"UPSC Civil Services (Preliminary) Examination {year}: General Studies Paper I", "exam": "upsc_cse", "year": year, "paper": f"{year}p1", "label": "Paper I · General Studies",
                "duration_min": 120, "total_marks": 200, "option_labels": "ABCD", "practice": True, "draft": False, "source_url": d["url"], "key_url": "https://upsc.gov.in/examinations/previous-question-papers",
                "license": "UPSC question paper (public document) as published, with answer key and explanations from SuperKalam; reproduced for education",
                "sections": [{"id": "gs", "name": "General Studies Paper I", "group": "General Studies", "type": "mcq"}], "negative_fraction": {"mcq": 1 / 3},
                "extraction": "scraped from static HTML (tools/scrape_superkalam.py), site key trusted, zero-shot Tagger; question order is the site's (numbers not published)"}
        (out / f"{year}p1.json").write_text(json.dumps({"meta": meta, "questions": qs}, indent=1, ensure_ascii=False))
        print(year, "GS Paper I (SuperKalam only)", len(qs), "questions")


def crosscheck_gs():
    report = {}
    for f in sorted(SRC.glob("*_gs.json")):
        sk = json.loads(f.read_text())
        year = sk["year"]
        pf = REPO / f"content/pyq/upsc_cse/{year}p1.json"
        if not pf.exists():
            continue
        paper = json.loads(pf.read_text())
        an = [(q, set(grams(words(q["stem"] + " " + " ".join(q["options"]))))) for q in paper["questions"]]
        agree = diff = unmatched = 0
        bad = []
        for q in sk["questions"]:
            g = set(grams(words(q["stem"] + " " + " ".join(q["options"]))))
            best, score = None, 0
            for a, ga in an:
                s = len(g & ga) / max(1, min(len(g), len(ga)))
                if s > score:
                    best, score = a, s
            if not best or score < 0.6:
                unmatched += 1
                continue
            norm = lambda t: re.sub(r"[^a-z0-9]+", "", t.lower().replace("\u2019", "'").replace("\u2018", "'"))  # typography (curly quotes, spacing) is not a disagreement
            mine = norm(best["options"][best["answer"]])
            theirs = norm(q["options"][q["site_answer"][0]])
            if mine == theirs:
                agree += 1
            else:
                diff += 1
                bad.append({"number": best["number"], "anantam": best["options"][best["answer"]], "superkalam": q["options"][q["site_answer"][0]], "sk_url": q["url"]})
                best["verification"] = "flagged"  # -> content/review_queue.json (tools/build_all.py)
                best["flag"] = f"Answer keys of two sources disagree: Anantam IAS says \"{best['options'][best['answer']]}\", SuperKalam says \"{q['options'][q['site_answer'][0]]}\". Check against the official UPSC key."
            if not best.get("solution") and q.get("explanation"):
                best["solution"] = q["explanation"]
        pf.write_text(json.dumps(paper, indent=1, ensure_ascii=False))
        report[year] = {"agree": agree, "disagree": diff, "unmatched": unmatched, "details": bad}
        print(year, "GS keys: agree", agree, "| disagree", diff, "| unmatched", unmatched)
    (SRC.parent / "crosscheck_gs.json").write_text(json.dumps(report, indent=1, ensure_ascii=False))


if __name__ == "__main__":
    build_csat()
    build_gs_missing()
    crosscheck_gs()
