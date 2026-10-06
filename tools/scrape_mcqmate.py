#!/usr/bin/env python3
"""Fetch MCQMate topic pages (static HTML: <table class="mcq_table">, "Answer» A. text", optional "Explanation:" row; 50 questions per ?page=N).

Usage: python3 tools/scrape_mcqmate.py <exam>            fetches the SSC-relevant topics listed in TOPICS (MCQMate is mostly a university-syllabus bank; the
rest of its ~600 topics - law, accounting, programming... - are not SSC subjects and are not fetched)
Writes sources/web/mcqmate/<exam>/topic__<slug>.json (schema of tools/scrape_edurev.py; n = the site's discussion id). Questions with images/tables are skipped.
robots.txt allows /topic/. One request per 0.4 s.
"""
import json, re, sys, time, urllib.request
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from scrape_edurev import text  # noqa: E402

OUT = Path(__file__).resolve().parent.parent / "sources/web/mcqmate"
TOPICS = """analogy analogy-basic-vocabulary applications-of-logical-reasoning aptitude-and-logical-reasoning basic-numerical-skills percentage computer-awareness computer-fundamentals
english-grammar english-language synonyms general-science general-knowledge-gk biology-gk biology-physics-chemistry-gk economics-gk geography-gk indian-geography indian-geography-gk
world-geography world-geography-gk physical-geography geography-of-india ancient-indian-history indian-history medieval-indian-history modern-indian-history indian-polity
indian-polity-and-constitution-gk important-science-and-technology-current-affairs banking-awareness
financial-accounting fundamentals-of-accounting corporate-accounting auditing cost-and-management-accounting costing financial-management economics basics-of-economics general-economics-1 general-economics-2
business-statistics fundamentals-of-business-statistics correlation-and-regression analysis-of-variance
statistics statistics-for-research research-methods-and-statistics quantitative-techniques quantitative-techniques-for-business
fundamentals-of-computers introduction-to-computers important-computer-mcqs-for-competitive-exams important-computer-mcqs-for-competitive-exams-part-2 microsoft-excel microsoft-word microsoft-office
operating-system basics-of-operating-system computer-networks computer-networking information-cyber-security internet-security network-security computer-security office-automation-tools
basics-of-database-management-system-dbms database-management-system computer-architecture basics-of-computer-architecture""".split()


def get(u):
    for wait in (5, 20, 60, None):
        try:
            return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read().decode("utf-8", "ignore")
        except Exception as e:
            if wait is None or "404" in str(e):
                return ""
            time.sleep(wait)


def parse(h):
    out = []
    for tab, foot in re.findall(r'(<table class="w-full mcq_table".*?</table>)(.*?ans_footer.*?</div>)', h, re.S):
        if "<img" in tab or "<table" in tab[10:]:
            continue
        qid = re.search(r"/discussion/(\d+)/", foot)
        qt = re.search(r"<h2[^>]*>(.*?)</h2>", tab, re.S)
        opts = re.findall(r'<td class="py-2 pl-4">\s*([A-E])\.\s*</td>\s*<td class="py-2">(.*?)</td>', tab, re.S)
        ans = re.search(r"Answer»\s*([A-E])\.", tab)
        ex = re.search(r"Explanation:(.*?)</td>", tab, re.S)
        if not (qid and qt and ans and 2 <= len(opts) <= 5) or [o[0] for o in opts] != list("ABCDE"[:len(opts)]):
            continue
        out.append({"n": int(qid[1]), "stem": text(qt[1]), "options": [text(o[1]) for o in opts], "site_answer": ["ABCDE".index(ans[1])], "images": [], "stem_imgs": [],
                    "opt_imgs": [[] for _ in opts], "explanation": text(ex[1], tokens=False) if ex else ""})
    return out


if __name__ == "__main__":
    exam = sys.argv[1]
    for t in TOPICS:
        f = OUT / exam / f"topic__{t}.json"
        if f.exists():
            continue
        seen, qs = set(), []
        for page in range(1, 60):
            new = [q for q in parse(get(f"https://mcqmate.com/topic/{t}?page={page}")) if q["n"] not in seen]
            if not new:
                break
            for q in new:
                seen.add(q["n"]); qs.append(q)
            time.sleep(0.4)
        if qs:
            f.parent.mkdir(parents=True, exist_ok=True)
            f.write_text(json.dumps({"url": f"https://mcqmate.com/topic/{t}", "title": t.replace("-", " ").title(), "course": f"MCQMate › {t}", "fetched": time.strftime("%Y-%m-%d"), "questions": qs}, indent=1, ensure_ascii=False))
        print(t, len(qs), flush=True)
