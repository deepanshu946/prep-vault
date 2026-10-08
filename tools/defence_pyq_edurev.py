#!/usr/bin/env python3
"""EduRev past-year-paper courses for the civil-services / defence exams: discover the year-wise test ids (pure HTTP + regex, no LLM).
Writes sources/syllabus/defence/edurev_pyq_tests.json = {pool: {course: {topic slug: {name, url, tests: {id: title}}}}}; scrape with
`python3 tools/scrape_edurev.py pyq_<pool> --trust <ids>` (ids per pool printed here) -> sources/web/edurev/pyq_<pool>/<id>.json, built into mocks by tools/papers/pyq_web_edurev.py.
    python3 tools/defence_pyq_edurev.py
"""
import json, re, sys, time
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from edurev_labels import get, topic_page  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "sources/syllabus/defence/edurev_pyq_tests.json"
COURSES = {
    "nda": ["17159_NDA-National-Defence-Academy-Past-Year-Papers"],
    "cds": ["17007_CDS-Combined-Defence-Services-Previous-Years-Papers"],
    "afcat": ["17173_IAF-AFCAT-Past-Year-Papers"],
    "upsc_cse": ["6369_UPSC-Previous-Year-Question-Papers-and-Video-Analysis", "19104_UPSC-Topic-Wise-Previous-Year-Questions"],
    "uppsc_pcs": ["78736_UPPSC-Previous-Year-Papers"],
}


def course(slug):
    h = get(f"https://edurev.in/courses/{slug}")
    tree = {}
    for p in sorted(set(re.findall(r"(/[a-z0-9-]+-exam/[a-z0-9-]+/topic/[a-z0-9-]+)", h))):
        _, name, tests = topic_page(p)
        tests = {i: t for i, t in tests.items() if not re.search(r"[ऀ-ॿ]|hindi", t, re.I)}
        if tests:
            tree[re.sub(r"-\d+$", "", p.rsplit("/", 1)[1])] = {"name": name, "url": "https://edurev.in" + p, "tests": tests}
        time.sleep(0.4)
    return tree


if __name__ == "__main__":
    have = json.loads(OUT.read_text()) if OUT.exists() else {}
    for pool, slugs in COURSES.items():
        have.setdefault(pool, {})
        for slug in slugs:
            if slug not in have[pool]:
                have[pool][slug] = course(slug)
                OUT.write_text(json.dumps(have, indent=1, ensure_ascii=False))
            print(pool, slug, len(have[pool][slug]), "topics", sum(len(t["tests"]) for t in have[pool][slug].values()), "tests", flush=True)
        (OUT.parent / f"edurev_pyq_ids_{pool}.txt").write_text(" ".join(sorted({i for c in have[pool].values() for t in c.values() for i in t["tests"]}, key=int)))
