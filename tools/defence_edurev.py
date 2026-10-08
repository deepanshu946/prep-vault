#!/usr/bin/env python3
"""EduRev courses for the civil-services / defence bank: discover test ids per pool (pure HTTP + regex, no LLM).

Pools = the exam a source was written for (sources/web/edurev/<pool>/): upsc_cse (UPSC-level GS + CSAT, also feeds UPPSC / CAPF / CDS / NDA / AFCAT through chapter.exams),
uppsc_pcs, nda, cds, afcat, capf_ac, upsc_ese. A question's exam_tags come from its tagged chapter (tools/add_defence.py), not from the pool name.
Past-year / PYQ topics, notification and tips topics and Hindi-medium tests are excluded (non-PYQ English bank).

    python3 tools/defence_edurev.py            # resumable; writes sources/syllabus/defence/edurev_tests.json = {pool: {course: {topic slug: {name, url, tests}}}}
    python3 tools/scrape_edurev.py <pool> --trust <ids>     (ids printed per pool in sources/syllabus/defence/edurev_ids_<pool>.txt)
"""
import json, re, sys, time
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from edurev_labels import get, topic_page  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "sources/syllabus/defence/edurev_tests.json"
POOLS = {
    "upsc_cse": [  # mock series + subject / book tests
        "10048_Mock-Test-for-UPSC-Prelims", "60024_Mock-Test-Series-for-UPSC-CSE-Prelims-2026", "145981_60-Day-Revision-Course-for-UPSC-Prelims", "113035_Weekly-Tests-for-UPSC-Preparation",
        "20713_CSAT-Preparation", "94273_CSAT-", "6332_UPSC-Prelims-Paper-2-CSAT-Quant-Verbal-Decision-Making", "26275_UPSC-CSAT-Crash-Course-English",
        "9886_Indian-Polity-for-UPSC-CSE", "9980_Geography-for-UPSC-CSE", "8552_History-for-UPSC-CSE", "6186_Environment-for-UPSC-CSE", "10392_Science-Technology-for-UPSC-CSE",
        "11322_Indian-Economy-for-UPSC-CSE", "46537_Indian-Society-for-UPSC-CSE", "20423_NCERT-Based-Tests-for-UPSC-State-PSC-Exams",
        "19939_Nitin-Singhania-Indian-Art-Culture-Summary-Tests", "19966_Spectrum-for-Modern-History-Summary-Tests", "20144_Famous-Books-for-UPSC-Exam-Summary-Tests",
        "26475_Laxmikanth-for-Indian-Polity-Summaries-MCQs-videos", "34562_GC-Leong-for-Geography-Summaries-MCQs", "34610_Shankar-IAS-for-Environment-Summaries-MCQs",
        "7540_Polity-and-Constitution-Prelims-by-IAS-Masters", "7776_History-Prelims-by-UPSC-Toppers", "7777_Geography-Prelims-by-Valor-Academy", "7778_Art-Architecture-and-Literature-by-Shahid-Ali",
        "22874_Oxford-Student-ATLAS-Maps-Tests", "24116_Geography-for-UPSC-2027-Pre-Mains", "24122_Economy-for-UPSC-2027-Pre-Mains", "24145_Polity-for-UPSC-2027-Pre-Mains",
        "24155_History-for-UPSC-2027-Pre-Mains", "24156_Environment-for-UPSC-2027-Pre-Mains", "24196_Social-Issues-for-UPSC-2027-Pre-Mains", "24227_International-Relations-for-UPSC-2027-Pre-Mains",
        "24228_Science-Technology-for-UPSC-2027-Pre-Mains", "126249_Complete-Indian-Polity-for-UPSC-in-15-Weeks", "126521_Complete-History-for-UPSC-in-90-Days", "127035_Complete-Indian-Economy-for-UPSC-in-15-Weeks",
        "164596_UPSC-Polity-Crash-Course", "18656_Crash-Course-for-UPSC-Aspirants", "90631_1-Year-Preparation-for-UPSC-CSE", "25142_Economic-Survey-Government-Reports",
    ],
    "uppsc_pcs": ["23343_UPPSC-Mock-Test-Series-2027", "35901_History-for-State-PSC-Exams", "38143_Indian-Polity-for-State-PSC-Exams", "38249_Geography-for-State-PSC-Exams",
                  "38329_Indian-Economy-for-State-PSC-Exams", "38426_Science-Technology-for-State-PSC-Exams", "38463_Environment-Additional-Topics-for-State-PSC-Exams",
                  "39022_Course-for-UPPSC-Preparation", "66432_Crash-Course-for-Uttar-Pradesh-Public-Service-Commission", "135618_6-Months-Preparation-Course-for-UPPSC", "146741_How-to-Prepare-for-UPPSC-UP"],
    "nda": ["8741_NDA--National-Defence-Academy--Mock-Test-Series", "39354_Mathematics-for-NDA", "39390_General-English-For-NDA", "39408_General-Knowledge-for-NDA"],
    "cds": ["17082_CDS-Combined-Defence-Services-Mock-Test-Series-2026", "39439_English-Language-for-CDS", "39480_Elementary-Mathematics-for-CDS", "39512_General-Awareness-for-CDS"],
    "afcat": ["17048_IAF-AFCAT-Mock-Test-Series-and-EKT-for-ME-EEE-CSE-2027", "70282_Mock-Test-Series-for-AFCAT-EKT-CSE", "70291_AFCAT-EKT-EE-Mock-Test-Series-2027", "171433_General-Awareness-for-AFCAT",
              "39565_Numerical-Ability-for-AFCAT", "39613_Reasoning-and-Military-Aptitude-Test-for-AFCAT", "39732_English-Language-for-AFCAT"],
    "capf_ac": ["76185_UPSC-CAPF-Mock-Test-Series-2026", "68991_General-Intelligence-and-Reasoning-for-Competitive-Exams", "68901_Quantitative-Aptitude-for-Competitive-Exams", "40117_General-Science-for-Competitive-Exams"],
    "upsc_ese": ["64220_Engineering-Services-Examination--ESE--Mock-Test-Series", "88628_Mock-Test-Series-for-IESESE--ME-", "87683_ies-ese-civil-mock-test-series-solutions"],
}
EXCLUDE = re.compile(r"pyq|previous[- ]year|past[- ]year|prev-year|notification|tips|syllabus-and|hindi|\bpdf\b|study[- ]plan|strategy|exam-pattern|cut-?off", re.I)


def course(slug):
    h = get(f"https://edurev.in/courses/{slug}")
    paths = sorted(set(re.findall(r"(/[a-z0-9-]+-exam/[a-z0-9-]+/topic/[a-z0-9-]+)", h)))
    tree = {}
    for p in paths:
        tslug = re.sub(r"-\d+$", "", p.rsplit("/", 1)[1])
        if EXCLUDE.search(tslug):
            continue
        _, name, tests = topic_page(p)
        tests = {i: t for i, t in tests.items() if not EXCLUDE.search(t) and not re.search(r"[ऀ-ॿ]", t)}
        if tests:
            tree[tslug] = {"name": name, "url": "https://edurev.in" + p, "tests": tests}
        time.sleep(0.4)
    return tree


if __name__ == "__main__":
    only = set(sys.argv[1:])
    have = json.loads(OUT.read_text()) if OUT.exists() else {}
    for pool, courses in POOLS.items():
        if only and pool not in only:
            continue
        have.setdefault(pool, {})
        for slug in courses:
            if slug not in have[pool]:
                have[pool][slug] = course(slug)
                cur = json.loads(OUT.read_text()) if OUT.exists() else {}  # merge, so two streams (different pools) can run side by side
                cur.setdefault(pool, {})[slug] = have[pool][slug]
                OUT.write_text(json.dumps(cur, indent=1, ensure_ascii=False))
            print(pool, slug, len(have[pool][slug]), "topics", sum(len(t["tests"]) for t in have[pool][slug].values()), "tests", flush=True)
        ids = sorted({int(i) for tree in have[pool].values() for t in tree.values() for i in t["tests"]})
        (OUT.parent / f"edurev_ids_{pool}.txt").write_text(" ".join(map(str, ids)))
        print(pool, len(ids), "unique test ids", flush=True)
