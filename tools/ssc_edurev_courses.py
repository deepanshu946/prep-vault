#!/usr/bin/env python3
"""EduRev SSC-related courses beyond the six CGL subject courses (tools/edurev_labels.py): MTS/GD subject courses, CHSL crash course and GK courses,
CGL "4 months preparation", Lucent GK, current-affairs courses. Their topic URLs sit under different exam paths (/ssc-mts-ssc-gd-exam/..., /bank-exam/...,
/upsc-exam/...), so edurev_labels.py's per-exam regex cannot be reused.

Usage: python3 tools/ssc_edurev_courses.py            (fetches every course in COURSES; resumable, topic pages cached in sources/syllabus/ssc_cgl/topics_extra.json)
Writes sources/syllabus/ssc_cgl/topics_extra.json = {course: {topic slug: {name, url, tests: {id: title}}}} and prints the test ids to scrape
(python3 tools/scrape_edurev.py ssc_cgl --trust <ids>). Labels come from tools/ssc_labels.py (topic slug -> chapter rules, no LLM).
"""
import json, re, sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from edurev_labels import SKIP, get, topic_page  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "sources/syllabus/ssc_cgl/topics_extra.json"
# course slug -> how its topics are labelled (see ssc_labels.py): a taxonomy subject (topic slug rules of that subject), "any" (try every subject's rules,
# else unlabelled), "gs" (subject only: General Awareness, the classifier picks the chapter), "ca" (current affairs)
COURSES = {
    "68901_Quantitative-Aptitude-for-Competitive-Exams": "ssc-qa", "68928_English-Language-Comprehension-for-Competitive-Exams": "ssc-eng",
    "68991_General-Intelligence-and-Reasoning-for-Competitive-Exams": "ssc-rea",
    "67419_Crash-Course-for-SSC-CHSL": "any", "88850_SSC-CGL-4-Months-Preparation": "any",
    "41208_Current-Affairs-General-Knowledge": "gs", "11464_General-Knowledge": "gs", "40031_General-Awareness": "gs", "33744_Lucent-For-GK": "gs",
    "25825_Daily-GK-Current-Affairs-Tests": "ca", "63940_Current-Affairs-Daily-Weekly-Monthly": "ca",
}
# SSC JE (exam dir ssc_je): course slug -> taxonomy subject of its tests (mixed "full mock" topics stay unlabelled, tools/ssc_labels.py)
JE_COURSES = {
    "63115_Mock-Test-Series-for-SSC-JE-Civil-Engineering": "ssc-ce", "15198_Mock-Test-Series-for-SSC-JE-Civil-Engineering": "ssc-ce",
    "62963_Mock-Test-Series-for-SSC-JE-Electrical-Engineering": "ssc-ee",  # the Hindi-language series (15115, 15157) are left out: Hindi text
    "15141_Mock-Test-Series-for-SSC-JE-Mechanical-Engineering": "ssc-me",
    "7324_Mechanical-Engineering-SSC-JE--Technical-": "ssc-me",
}
SETS = {"ssc_cgl": (COURSES, "topics_extra.json", "extra_ids.txt"), "ssc_je": (JE_COURSES, "topics_extra_je.json", "extra_ids_je.txt")}


def course(slug, keep_mocks=False):
    h = get(f"https://edurev.in/courses/{slug}")
    paths = sorted(set(re.findall(r"(/[a-z0-9-]+-exam/[a-z0-9-]+/topic/[a-z0-9-]+)", h)))
    with ThreadPoolExecutor(4) as ex:
        res = list(ex.map(topic_page, paths))
    tree = {}
    for path, name, tests in res:
        tslug = path.rsplit("/", 1)[1]
        if (SKIP.search(re.sub(r"-\d+$", "", tslug)) and not keep_mocks) or not tests:  # JE: the full 200-question mocks are wanted
            continue
        tree[tslug] = {"name": name, "url": "https://edurev.in" + path, "tests": tests}
    return tree


if __name__ == "__main__":
    for exam, (courses, fname, idfile) in SETS.items():
        out = OUT.parent / fname
        have = json.loads(out.read_text()) if out.exists() else {}
        for slug in courses:
            if slug not in have:
                have[slug] = course(slug, keep_mocks=exam == "ssc_je")
                out.write_text(json.dumps(have, indent=1, ensure_ascii=False))
            print(exam, slug, len(have[slug]), "topics", sum(len(t["tests"]) for t in have[slug].values()), "tests", flush=True)
        ids = sorted({int(i) for tree in have.values() for t in tree.values() for i in t["tests"]})
        (OUT.parent / idfile).write_text(" ".join(map(str, ids)))
        print(exam, len(ids), "test ids", file=sys.stderr)
