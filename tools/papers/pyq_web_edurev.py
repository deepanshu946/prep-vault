"""Past-year papers from EduRev quiz pages for NDA, CDS and UPSC CSAT (sources/web/edurev/pyq_<pool>/<test id>.json, tools/defence_pyq_edurev.py + scrape_edurev.py).
EduRev's public quiz markup carries only the FIRST 30 QUESTIONS of every paper (a NDA Maths paper has 120, a UPSC paper 100, a CDS English paper 120), so each of these is a 30-question
SAMPLE of the real paper: marks and minutes are scaled down accordingly and the label says "30-question sample". Full-length mocks need the official PDFs (scanned, OCR).
UPSC GS Paper I is NOT taken from here: tools/papers/pyq_web_anantam.py has the complete 100-question papers 2013-2026. EduRev's "Past Year Based Test" sets (CDS, AFCAT) and topic-wise
UPSC PYQ tests are not year papers and are left out. Keys and explanations are the site's (trusted, not re-solved). Chapters: zero-shot Tagger inside the paper's own syllabus section.
    python3 tools/papers/pyq_web_edurev.py
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "tools")), sys.path.insert(0, str(REPO / "tools" / "ingest"))
from tag import Tagger  # noqa: E402

TAX = json.loads((REPO / "content/taxonomy.json").read_text())
SYL = {e: {s["id"]: s["chapters"] for s in TAX["exam_syllabus"][e]["sections"]} for e in ("nda", "cds", "upsc_cse")}
FULL_Q = 30
# (exam, kind) -> (section id of the exam syllabus, paper name, questions in the real paper, marks per question, minutes of the real paper, real paper marks)
KINDS = {
    ("nda", "maths"): ("maths", "Mathematics", 120, 2.5, 150), ("nda", "gat"): (None, "English & General Ability", 150, 4.0, 150),
    ("cds", "english"): ("english", "English", 120, 100 / 120, 120), ("cds", "gk"): ("gk", "General Knowledge", 120, 100 / 120, 120), ("cds", "maths"): ("maths", "Elementary Mathematics", 100, 1.0, 120),
    ("upsc_cse", "csat"): ("csat", "Paper II · CSAT", 80, 2.5, 120),
}
PATTERNS = [
    (re.compile(r"NDA (I{1,2}) - Mathematics Question Paper (\d{4})"), "nda", "maths"), (re.compile(r"NDA (I{1,2}) - English & General Ability (\d{4})"), "nda", "gat"),
    (re.compile(r"CDS (I{1,2}) - (English|General Knowledge|Mathematics) Previous Year Question Paper (\d{4})"), "cds", None),
    (re.compile(r"UPSC Prelims Past Year (?:Paper )?(\d{4}): Paper 2 \(CSAT\)"), "upsc_cse", "csat"),
]
_T = {}


def chapters_for(exam, sec):
    paths = SYL[exam][sec] if sec else [c for s, cs in SYL[exam].items() if s != "maths" for c in cs]
    return tuple(paths)


def tag(exam, sec, q):
    paths = chapters_for(exam, sec)
    t = _T.setdefault((exam, paths), Tagger(exam, chapters=list(paths)))
    r = t.tag(q["stem"], q["options"], subject=None)
    return r.tag or f"{paths[0]}/{next(iter(next(c for s in TAX['subjects'] for c in s['chapters'] if f'{s['id']}/{c['id']}' == paths[0])['subtopics']))}"


def parse(title):
    for rx, exam, kind in PATTERNS:
        m = rx.search(title)
        if not m:
            continue
        if exam == "nda":
            return exam, kind, int(m[2]), "I" if m[1] == "I" else "II"
        if exam == "cds":
            return exam, {"English": "english", "General Knowledge": "gk", "Mathematics": "maths"}[m[2]], int(m[3]), "I" if m[1] == "I" else "II"
        return exam, kind, int(m[1]), ""
    return None


def build():
    n_papers = 0
    for pool in ("nda", "cds", "upsc_cse"):
        for f in sorted((REPO / f"sources/web/edurev/pyq_{pool}").glob("*.json")):
            d = json.loads(f.read_text())
            p = parse(d["title"])
            if not p:
                continue
            exam, kind, year, sess = p
            sec, name, real_q, per_q, real_min = KINDS[(exam, kind)]
            qs = []
            for q in d["questions"]:
                if len(q["options"]) < 3 or not q.get("site_answer") or "⟦" in q["stem"] + "".join(q["options"]) or q.get("images"):
                    continue  # figure questions would need the downloaded images; the 30-question samples are text-first
                t = tag(exam, sec, q)
                s, c, st = t.split("/")
                qs.append((q, s, c, st))
            if len(qs) < 10:
                continue
            code = f"{year}{'s1' if sess == 'I' else 's2' if sess == 'II' else ''}{kind[0] if exam != 'nda' else ('m' if kind == 'maths' else 'g')}"
            nq = len(qs)
            minutes = max(5, round(real_min * nq / real_q))
            marks = round(per_q * nq, 2)
            label = f"{'Session ' + sess + ' · ' if sess else ''}{name} · {nq}-question sample"
            neg = {"nda": 1 / 3, "cds": 1 / 3, "upsc_cse": 1 / 3}[exam]
            questions = [{"id": f"{exam}-{code}-q{i:02d}", "number": i, "section": "s", "subject": s, "chapter": c, "subtopic": st, "type": "mcq", "marks": round(per_q, 3), "negative": round(per_q * neg, 3),
                          "stem": q["stem"], "options": q["options"], "answer": q["site_answer"][0], "solution": q.get("explanation", "").strip(), "images": [], "reviewed": False,
                          "verification": "site_key", "auto_tag": True, "source_url": d["url"]} for i, (q, s, c, st) in enumerate(qs, 1)]
            meta = {"source": f"{TAX['exams'][exam]} {year}{' (' + sess + ')' if sess else ''}: {name} (first {nq} questions)", "exam": exam, "year": year, "paper": code, "label": label,
                    "duration_min": minutes, "total_marks": marks, "option_labels": "ABCD", "practice": True, "draft": False, "partial": True, "real_paper_questions": real_q,
                    "source_url": d["url"], "key_url": d["url"],
                    "license": "Past-year question paper as published (public exam), first questions only, with the site's answer key and explanations; reproduced for education",
                    "sections": [{"id": "s", "name": name, "group": name, "type": "mcq"}], "negative_fraction": {"mcq": neg},
                    "extraction": "scraped from the static quiz markup (30-question limit of the public page), site key trusted, zero-shot tagger"}
            out = REPO / "content/pyq" / exam
            out.mkdir(parents=True, exist_ok=True)
            (out / f"{code}.json").write_text(json.dumps({"meta": meta, "questions": questions}, indent=1, ensure_ascii=False))
            n_papers += 1
    print(n_papers, "sample papers written")


if __name__ == "__main__":
    build()
