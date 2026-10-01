#!/usr/bin/env python3
"""Extract a syllabus label tree from EduRev subject courses (pure HTTP + regex, no LLM) for exams with no official chapter list.

Usage: python3 tools/edurev_labels.py <exam> [--prefix=pg-] <subject>=<course-slug> ...      e.g. anatomy=112426_Anatomy
(--prefix = taxonomy subject-id prefix of the labels file; topics.json keeps bare subject keys)
For each subject course it follows every /<exam>-exam/<course>/topic/<slug>-<id> link; each topic page lists its tests.
Writes sources/syllabus/<exam>/topics.json = {subject: {topic_slug: {"name", "url", "tests": {test_id: title}}}} and
sources/web/edurev/<exam>.labels.json = {test_id: "subject/topic_slug"} (a test's topic is the source's own human label).
Topics named like practice/mock/full-syllabus collections are skipped (they are not chapters).
"""
import json, re, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
SKIP = re.compile(r"full[- ]syllabus|practice test|mock|previous year|pyq|^tests?$|-tests?$", re.I)


def get(u):
    for _ in range(3):
        try:
            return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read().decode("utf-8", "ignore")
        except Exception:
            time.sleep(2)
    return ""


def topic_page(path):
    h = get("https://edurev.in" + path)
    tests = {}
    for m in re.finditer(r'<a[^>]+href="?/test/(\d+)[^ >"]*"?[^>]*>(.*?)</a>', h, re.S):
        t = re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", m[2])).strip()
        tests.setdefault(m[1], t)
    crumbs = re.findall(r'"name":"([^"]+)"', h)
    name = next((c for c in crumbs if c not in ("EduRev", "Home") and not c.endswith("Exam")), "")
    return path, name, tests


def main(exam, specs, prefix=""):
    tree, labels = {}, {}
    for spec in specs:
        subj, slug = spec.split("=", 1)
        h = get(f"https://edurev.in/courses/{slug}")
        paths = sorted(set(re.findall(rf"(/{exam.replace('_', '-')}-exam/[a-z0-9-]+/topic/[a-z0-9-]+)", h)))
        with ThreadPoolExecutor(4) as ex:
            res = list(ex.map(topic_page, paths))
        tree[subj] = {}
        for path, name, tests in res:
            tslug = re.sub(r"-\d+$", "", path.rsplit("/", 1)[1])
            if SKIP.search(tslug) or SKIP.search(name):  # topics without tests of their own stay: they are still the source's chapter labels
                continue
            tree[subj][tslug] = {"name": name, "url": "https://edurev.in" + path, "tests": tests}
            for i in tests:
                labels.setdefault(i, f"{prefix}{subj}/{tslug[:48].strip('-')}")  # same ids tools/add_neet_pg.py gives the chapters
        print(subj, len(tree[subj]), "topics", sum(len(t["tests"]) for t in tree[subj].values()), "tests", flush=True)
    d = REPO / "sources/syllabus" / exam
    d.mkdir(parents=True, exist_ok=True)
    (d / "topics.json").write_text(json.dumps(tree, indent=1, ensure_ascii=False))
    (REPO / f"sources/web/edurev/{exam}.labels.json").write_text(json.dumps(labels))


if __name__ == "__main__":
    pre = [a for a in sys.argv[2:] if a.startswith("--prefix=")]
    main(sys.argv[1], [a for a in sys.argv[2:] if not a.startswith("--prefix=")], pre[0].split("=", 1)[1] if pre else "")
