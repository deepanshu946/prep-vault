#!/usr/bin/env python3
"""Source labels for the law pools: {test id | n<note id>: "subject" or "subject/chapter"} -> sources/web/edurev/<exam>.labels.json (read by tools/webbank.py).
A test's course and topic names (tools/law_edurev.py catalogue) say which exam area it is for; the chapter is picked by plain word overlap between the topic
name and the taxonomy's chapter name / subtopics (tools/add_law.py) and only when that is unambiguous, otherwise the label is just the subject and the
embedding classifier chooses the chapter. Label "-" = leave the test out (not this exam's syllabus). Tests with no clear subject (full mocks) get no label.
    python3 tools/law_labels.py
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CAT = REPO / "sources/syllabus/law/edurev_catalog.json"
TAX = json.loads((REPO / "content/taxonomy.json").read_text())
SUBJ = {s["id"]: s for s in TAX["subjects"]}

# course slug (id prefix) -> subject; None = decide per topic/test name
UG_COURSE = {"7877": "lw-log", "7878": "lw-leg", "7879": "lw-eng", "7880": "lw-qt", "17990": "lw-gk", "63940": "lw-gk", "33744": "lw-gk", "75890": "lw-log", "75918": "lw-eng",
             "75939": "lw-qt", "75876": "lw-gk", "68928": "lw-eng", "38576": "lw-eng", "141760": "lw-leg", "142043": "lw-leg"}
PG_COURSE = {"82976": "lp-const", "82994": "lp-tort", "83013": "lp-labour", "83025": "lp-juris", "83039": "lp-env", "83050": "lp-crim", "83061": "lp-pil", "83072": "lp-contract",
             "83087": "lp-prop", "83092": "lp-admin", "88476": "lp-family", "88577": "lp-comp", "88638": "lp-tax", "164397": "lp-crim", "164398": "lp-crim", "164399": "lp-crim",
             "144315": "lp-crim", "80752": "lp-crim"}
SECTION = [(r"english|grammar|vocabulary|comprehension|reading", "lw-eng"), (r"legal|law", "lw-leg"), (r"logical|reasoning", "lw-log"),
           (r"quantitative|maths|mathematics|numerical", "lw-qt"), (r"current affairs|general knowledge|\bgk\b|general awareness|static", "lw-gk")]
STOP = set("the of and in to for a on law act laws test tests mock practice questions question part paper based current affairs affair passage passages day week month monthly daily weekly "
           "clat general knowledge important notes solved previous year years january february march april may june july august september october november december with solutions".split())


def words(s):
    return {w[:6] for w in re.findall(r"[a-z]{3,}", s.lower()) if w not in STOP}


def chapter_for(subject, name):
    """Best taxonomy chapter of `subject` for a topic/test name by word overlap, only if it clearly wins."""
    nw = words(name)
    if not nw:
        return None
    scores = []
    for c in SUBJ[subject]["chapters"]:
        s = 3 * len(nw & words(c["name"])) + len(nw & words(" ".join(c["subtopics"].values())))
        scores.append((s, c["id"]))
    scores.sort(reverse=True)
    if scores[0][0] >= 3 and (len(scores) == 1 or scores[0][0] >= scores[1][0] + 2):
        return scores[0][1]
    return None


def section_of(text):
    for rx, sid in SECTION:
        if re.search(rx, text, re.I):
            return sid
    return None


def main():
    cat = json.loads(CAT.read_text())
    out = {"clat": {}, "clat_pg": {}}
    for pool, courses in cat.items():
        for slug, topics in courses.items():
            cid = slug.split("_")[0]
            fixed = (UG_COURSE if pool == "clat_ug" else PG_COURSE).get(cid)
            exam = "clat" if pool == "clat_ug" else "clat_pg"
            if cid == "142043":
                exam, fixed = "clat", "lw-leg"  # IPR -> UG Legal Reasoning
            for t in topics.values():
                for kind, items in (("tests", t["tests"]), ("notes", t["notes"])):
                    for i, title in items.items():
                        key = i if kind == "tests" else f"n{i}"
                        text = f"{t['name']} {title}"
                        subject = fixed or (section_of(text) if exam == "clat" else None)
                        if not subject:
                            continue
                        if cid == "142043":
                            label = "lw-leg/intellectual-property-it-and-data-law"
                        else:
                            ch = chapter_for(subject, t["name"]) or chapter_for(subject, title)
                            label = f"{subject}/{ch}" if ch else subject
                        out[exam].setdefault(key, label)
    for exam, d in out.items():
        (REPO / f"sources/web/edurev/{exam}.labels.json").write_text(json.dumps(d))
        n_ch = sum("/" in v for v in d.values())
        print(exam, len(d), "labels,", n_ch, "with a chapter")


if __name__ == "__main__":
    main()
