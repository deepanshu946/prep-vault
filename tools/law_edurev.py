#!/usr/bin/env python3
"""Catalogue of EduRev's law courses for CLAT UG / CLAT PG / AILET (pure HTTP + regex, no LLM).

For every course it walks each topic page and records the quiz tests (`/test/<id>`) and the note pages (`/t/<id>/<slug>`) that topic lists.
Writes sources/syllabus/law/edurev_catalog.json = {pool: {course slug: {topic slug: {name, url, tests: {id: title}, notes: {id: slug}}}}}.
Pools: `clat_ug` (UG-style: English, GK, legal aptitude, logical, quant; also AILET / SLAT / DU LLB / PU LLB / MH CET Law mocks) and
`clat_pg` (LL.B.-subject law MCQs: CLAT PG, LL.M. entrances, judiciary, AIBE, UGC NET Law). Scrape with tools/law_scrape.py.
    python3 tools/law_edurev.py
"""
import json, re, sys, time
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from edurev_labels import get  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "sources/syllabus/law/edurev_catalog.json"
COURSES = {
    "clat_ug": [
        "7877_Logical-Reasoning-for-CLAT", "7878_Legal-Reasoning-for-CLAT", "7879_English-for-CLAT", "7880_Quantitative-Techniques-for-CLAT", "7881_CLAT-Mock-Test-Series-2027",
        "6241_Crack-CLAT-with-Past-Year-Papers-2015-2026", "17990_Current-Affairs-General-Knowledge", "36525_Passage-Based-Questions-for-CLAT-Preparation",
        "121845_Weekly-Test-for-CLAT-UG", "121922_4-Months-Preparation-Course-for-CLAT-UG", "25323_Additional-Study-Material-for-CLAT", "32166_Crash-Course-for-CLAT",
        "38576_Crash-Course-for-CLAT-English", "68928_English-Language-Comprehension-for-Competitive-Exams", "63940_Current-Affairs-Daily-Weekly-Monthly",
        "17211_AILET-UG-Mock-Test-Series", "35892_SLAT-Mock-Test-Series", "35603_DU-LLB-Mock-Test-Series", "35887_Mock-Test-Series-for-PU-LLB-2026", "107629_MH-CET-Law-Mock-Test-Series",
        "141760_Landmark-Judgements-for-Law-Exams", "33744_Lucent-For-GK",
        "75890_Logical-Reasoning-for-Judiciary-Exam", "75918_English-for-Judiciary-Exam", "75939_Quantitative-Techniques-for-Judiciary-Exam", "75876_General-Science-for-Judiciary-Exam"],
    "clat_pg": [
        "82976_Constitutional-Law", "82994_Law-of-Torts", "83013_Labour-and-Industrial-Law", "83025_Jurisprudence", "83039_Environmental-Law", "83050_Criminal-Law",
        "83061_Public-International-Law", "83072_Law-of-Contracts", "83087_Property-Law", "83092_Administrative-Law", "88476_Family-Law", "88577_Company-Law", "88638_Tax-Law",
        "76184_CLAT-PG-Mock-Test-Series-2027", "93600_Crash-Course-for-CLAT-PG", "122810_4-Months-Preparation-Course-for-CLAT-PG", "164397_Bharatiya-Nyaya-Sanhita-BNS",
        "164398_Bharatiya-Sakshya-Adhiniyam-BSA", "164399_Bharatiya-Nagarik-Suraksha-Sanhita-BNSS", "166988_AILET-PG-LL-M-Mock-Test-Series-2027", "166989_TS-PGLCET-Mock-Test-Series-2027",
        "166990_AP-PGLCET-Mock-Test-Series-2027", "166991_PU-LLM-Mock-Test-Series-2027", "166992_JMI-Law-LL-M-Mock-Test-Series-2027", "166993_AMU-Law-LL-M-Mock-Test-Series-2027",
        "166994_ILI-LLM-Mock-Test-Series-2027", "166998_MH-CET-LLM-Mock-Test-Series-2027", "166999_Symbiosis-AIAT-Mock-Test-Series-2027", "89570_CUET-PG-Law-LL-M-Entrance-Mock-Test-Series",
        "86158_Law-for-UGC-NET", "80584_Civil-Law-for-Judiciary-Exams", "80752_Criminal-Law-for-Judiciary-Exams", "80768_Important-Acts-and-Laws-for-Judiciary-Exams",
        "144315_Indian-Evidence-Act-1872", "142043_Intellectual-Property-Rights-IPR", "150131_AIBE-All-India-Bar-Exam-Mock-Test-Series", "151687_Crash-Course-for-AIBE",
        "142957_Local-Laws-State-Specific-for-Judiciary-Exams", "144572_Judiciary-State-wise-Previous-Year-Papers", "106230_Crash-Course-for-Judiciary-Exams", "121977_5-Months-Preparation-Course-for-Judiciary",
        "73293_Arunachal-Pradesh-Judicial-Services-Mock-Test-Series-2026", "73294_Assam-Judicial-Services-Mock-Test-Series-2027", "73295_Bihar-Judicial-Services-Mock-Test-Series-2026",
        "73296_Chattisgarh-Judicial-Services-Mock-Test-Series-2026", "73297_Delhi-Judicial-Services-Mock-Test-Series-2026", "73298_Goa-Judicial-Services-Mock-Test-Series-2026",
        "73299_Haryana-Judicial-Services-Mock-Test-Series-2026", "73300_Himachal-Pradesh-Judicial-Services-Mock-Test-Series-2026", "73301_Jammu-Kashmir-Judicial-Services-Mock-Test-Series-2026",
        "73302_Jharkhand-Judicial-Services-Mock-Test-Series-2026", "73303_Karnataka-Judicial-Services-Mock-Test-Series-2026", "73304_Kerala-Judicial-Services-Mock-Test-Series-2026",
        "73305_Madhya-Pradesh-Judicial-Services-Mock-Test-Series-2026", "73306_Maharashtra-Judicial-Services-Mock-Test-Series-2026", "73307_Manipur-Judicial-Services-Mock-Test-Series-2026",
        "73308_Mizoram-Judicial-Services-Mock-Test-Series-2026", "73309_Nagaland-Judicial-Services-Mock-Test-Series-2026", "73310_Odisha-Judicial-Services-Mock-Test-Series-2026",
        "73311_Punjab-Judicial-Services-Mock-Test-Series-2027", "73312_Rajasthan-Judicial-Services-Mock-Test-Series-2026", "73313_Sikkim-Judicial-Services-Mock-Test-Series-2026",
        "73314_Uttarakhand-Judicial-Services-Mock-Test-Series-2026", "73315_Uttar-Pradesh-Judicial-Services-Mock-Test-Series-2026", "73316_West-Bengal-Judicial-Services-Mock-Test-Series-2026",
        "146758_Gujarat-Judiciary-Mock-Test-Series", "168677_HAL-Law-Officer-Mock-Test-Series", "168678_ONGC-Law-Officer-Mock-Test-Series", "168679_SAIL-Law-Officer-Mock-Test-Series",
        "168680_NHPC-Law-Officer-Mock-Test-Series", "168681_HPCL-Law-Officer-Mock-Test-Series", "168682_GAIL-Law-Officer-Mock-Test-Series", "168683_UPPCL-Law-Officer-Mock-Test-Series",
        "168725_Railway-Junior-Law-Officer-Mock-Test-Series", "93895_SCI-Junior-Court-Assistant-Mock-Test-Series"],
}


def topic(path):
    """(name, tests, notes) of one topic page from a single fetch."""
    h = get("https://edurev.in" + path)
    tests = {}
    for m in re.finditer(r'<a[^>]+href="?/test/(\d+)[^ >"]*"?[^>]*>(.*?)</a>', h, re.S):
        tests.setdefault(m[1], re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", m[2])).strip())
    crumbs = re.findall(r'"name":"([^"]+)"', h)
    name = next((c for c in crumbs if c not in ("EduRev", "Home") and not c.endswith("Exam")), "")
    return name, tests, {i: s for i, s in re.findall(r"/t/(\d+)/([a-z0-9-]+)", h)}


def course(slug):
    h = get(f"https://edurev.in/courses/{slug}")
    paths = sorted(set(re.findall(r"(/[a-z0-9-]+-exam/[a-z0-9-]+/topic/[a-z0-9-]+)", h)))
    tree = {}
    for p in paths:
        name, tests, notes = topic(p)
        tree[re.sub(r"-\d+$", "", p.rsplit("/", 1)[1])] = {"name": name, "url": "https://edurev.in" + p, "tests": tests, "notes": notes}
        time.sleep(0.15)
    return tree


def docs_index(slug):
    """Every note/doc of a course from its docs index page (topic pages list only the first few): {id: slug}."""
    h = get(f"https://edurev.in/docs/{slug.split('_')[0]}/x")
    return {i: sl for i, sl in re.findall(r"/t/(\d+)/([A-Za-z0-9_-]+)", h)}


if __name__ == "__main__":
    import threading
    from concurrent.futures import ThreadPoolExecutor
    have = json.loads(OUT.read_text()) if OUT.exists() else {}
    OUT.parent.mkdir(parents=True, exist_ok=True)
    lock = threading.Lock()

    def work(job):
        pool, slug = job
        t = course(slug)
        with lock:  # 3 workers: EduRev answered 403 once we ran ~8 in parallel
            have.setdefault(pool, {})[slug] = t
            OUT.write_text(json.dumps(have, indent=1, ensure_ascii=False))
            print(pool, slug[:50], len(t), "topics", sum(len(x["tests"]) for x in t.values()), "tests", sum(len(x["notes"]) for x in t.values()), "notes", flush=True)

    if "docs" in sys.argv:  # phase 2: full doc lists per course -> sources/syllabus/law/edurev_docs.json {pool: {course: {note id: slug}}}
        OUT2 = OUT.with_name("edurev_docs.json")
        docs = json.loads(OUT2.read_text()) if OUT2.exists() else {}

        def docs_work(job):
            pool, slug = job
            if slug in docs.get(pool, {}):
                return
            n = docs_index(slug)
            with lock:
                docs.setdefault(pool, {})[slug] = n
                OUT2.write_text(json.dumps(docs, indent=1, ensure_ascii=False))
                print(pool, slug[:50], len(n), "docs", flush=True)
        with ThreadPoolExecutor(3) as ex:
            list(ex.map(docs_work, [(p, s) for p, sl in COURSES.items() for s in sl]))
        sys.exit()
    jobs = [(p, s) for p, slugs in COURSES.items() for s in slugs if s not in have.get(p, {})]
    with ThreadPoolExecutor(3) as ex:
        list(ex.map(work, jobs))
