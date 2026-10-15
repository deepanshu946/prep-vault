#!/usr/bin/env python3
"""Scrape the EduRev law catalogue (tools/law_edurev.py -> sources/syllabus/law/edurev_catalog.json) into sources/web/edurev/<exam>/.
Pools: `clat_ug` -> exam dir `clat` (UG-style papers incl. AILET), `clat_pg` -> `clat_pg`. Quiz tests via tools/scrape_edurev.py (public markup, first 30
questions of a test), note pages via tools/law_notes.py (passage + questions as plain HTML). Resumable (existing files are skipped); 3 workers.
    python3 tools/law_scrape.py tests|notes [clat_ug|clat_pg]
"""
import json, os, re, sys, threading, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import scrape_edurev as se  # noqa: E402
import law_notes as ln  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
CAT = REPO / "sources/syllabus/law/edurev_catalog.json"
EXAM_DIR = {"clat_ug": "clat", "clat_pg": "clat_pg"}
DEV = re.compile(r"[ऀ-ॿ]")
QUESTIONY = re.compile(r"question|mcq|quiz|passage|practice|pyq|previous|past-year|mock|solved|test|exercise|ques", re.I)  # notes slugs worth fetching (the rest is theory)
MOVED = {"142043_Intellectual-Property-Rights-IPR": "clat_ug"}  # IPR/IT/data law is a UG Legal Reasoning chapter, not a CLAT PG subject


def jobs(kind, pools):
    cat = json.loads(CAT.read_text())
    out = {}
    if kind == "notes":  # the docs index lists every note of a course (topic pages only the first few)
        docs = json.loads(CAT.with_name("edurev_docs.json").read_text()) if CAT.with_name("edurev_docs.json").exists() else {}
        for pool in pools:
            for slug, notes in docs.get(pool, {}).items():
                for i, sl in notes.items():
                    if QUESTIONY.search(sl):
                        out.setdefault((EXAM_DIR[MOVED.get(slug, pool)], i), sl)
    for pool in pools:
        for slug, topics in cat.get(pool, {}).items():
            target = MOVED.get(slug, pool)
            for t in topics.values():
                for i, v in t[kind].items():
                    if (kind == "tests" and DEV.search(v)) or (kind == "notes" and not QUESTIONY.search(v)):
                        continue
                    out.setdefault((EXAM_DIR[target], i), v)
    return out


def run(kind, pools):
    todo = jobs(kind, pools)
    lock, stats = threading.Lock(), {"kept": 0, "empty": 0}
    empty_f = {e: REPO / "sources/web/edurev" / e / "_empty.json" for e in {k[0] for k in todo}}  # ids with no usable questions: not fetched again
    empty = {e: set(json.loads(f.read_text())) if f.exists() else set() for e, f in empty_f.items()}
    tag = lambda i: i if kind == "tests" else f"n{i}"

    def one(item):
        (exam, i), v = item
        d = REPO / "sources/web/edurev" / exam
        d.mkdir(parents=True, exist_ok=True)
        f = d / (f"{i}.json" if kind == "tests" else f"n{i}.json")
        if f.exists():
            return
        try:
            if kind == "tests":
                doc = se.scrape(int(i))
                if doc:
                    doc["questions"] = [q for q in doc["questions"] if not DEV.search(q["stem"] + "".join(q["options"]))]
            else:
                u, h = ln.fetch(i, v)
                qs = ln.parse(h)
                crumb = ln.crumb(h) or "EduRev notes"  # "CLAT Exam > CLAT Notes > Legal Reasoning for CLAT > ..."
                doc = {"url": u, "title": ln.title_of(h), "course": crumb, "fetched": time.strftime("%Y-%m-%d"), "questions": qs} if qs and re.search(r"CLAT|AILET|Judiciary|AIBE|Law|LLB|LLM|SLAT|UGC NET", crumb, re.I) else None
        except Exception as e:
            print(exam, i, "error", str(e)[:80], flush=True)
            return
        with lock:
            if doc and doc["questions"]:
                f.write_text(json.dumps(doc, indent=1, ensure_ascii=False))
                stats["kept"] += 1
            else:
                empty[exam].add(tag(i))
                stats["empty"] += 1
                empty_f[exam].write_text(json.dumps(sorted(empty[exam])))
            if (stats["kept"] + stats["empty"]) % 50 == 0:
                print(kind, stats, flush=True)
        time.sleep(0.3)

    todo = {k: v for k, v in todo.items() if tag(k[1]) not in empty[k[0]]}
    print(kind, len(todo), "to fetch", flush=True)
    with ThreadPoolExecutor(int(os.environ.get("LAW_WORKERS", 3))) as ex:
        list(ex.map(one, todo.items()))
    print(kind, "done", stats)


if __name__ == "__main__":
    run(sys.argv[1], sys.argv[2:] or ["clat_ug", "clat_pg"])
