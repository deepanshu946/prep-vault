"""BYJU'S question bank for KCET, WBJEE, GATE CS, GATE EC -> content/bank/web_byjus/<exam>.json (NEET UG has its own builder, bank_web_neet_ug.py).

Source: sources/web/byjus/all/<group>/*.json (tools/scrape_byjus_all.py). No LLM tokens anywhere. Per question:
  subject  page-level, never per question: KCET/WBJEE papers are one page per subject (the slug says which); GATE topic pages map to one subject+chapter (PAGES).
  filters  text only (no [img] / figure references), 4 options, one key (BYJU'S), not a held PYQ (tools/check_pyq_overlap.py), not a duplicate.
           KCET/WBJEE pages ARE past papers, kept because we serve no KCET/WBJEE PYQs (nothing to repeat); GATE pages are topic practice sets.
  tags     zero-shot syllabus tagger + MiniLM embedding tagger (tools/embed_tag.py, bootstraps its own gold); GATE pages are pinned to the chapter of
           their topic, and only the subtopic is tagged. auto_tag=true everywhere: chapters are far better than subtopics.
    python3 tools/papers/bank_web_byjus.py            (report: reports/byjus_bank_report.json)
"""
import collections, json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "tools"))
sys.path.insert(0, str(REPO / "tools" / "ingest"))
from check_pyq_overlap import corpus, grams, words  # noqa: E402
from tag import Tagger  # noqa: E402
import webbank as W  # noqa: E402  (FIG, SUBS)
from embed_tag import classify  # noqa: E402
sys.path.insert(0, str(REPO))
from ingestion import tagger as T  # noqa: E402  (human-tagged JEE Main / NEET UG questions = gold)

BY = REPO / "sources/web/byjus/all"
EMBED_MARGIN = 0.1  # volume over strictness, same as the other bank builders
SUBJ = {"physics": "phy", "chemistry": "chem", "maths": "math", "biology": "bio"}
# GATE topic page (url slug) -> (subject, chapter). Pages not listed (web dev, Java, cloud, ...) are not in the GATE syllabus and are skipped.
PAGES = {
    "gate_cs": {"compiler-design-mcqs": "compiler-design", "computer-architecture-mcqs": "computer-organization", "data-structure-mcqs": "programming-data-structures",
                "c-programming-mcqs": "programming-data-structures", "dbms-mcqs": "databases", "sql-server-mcqs": "databases", "discrete-mathematics-mcqs": "engineering-mathematics",
                "probability-mcqs": "engineering-mathematics", "operating-system-mcqs": "operating-systems",
                "theory-of-computation-mcqs": "theory-of-computation"},
    "gate_ec": {"control-systems-mcqs": "control-systems", "digital-communication-mcqs": "communications", "digital-electronics-mcqs": "digital-circuits",
                "digital-signal-processing-mcqs": "signals-systems", "statistics-mcqs": "engineering-mathematics"},  # each page belongs to one exam (no duplicate records across exams)
}
EXAMS = {"kcet": ("KCET", [BY / "kcet__kcet", BY / "direct__kcet-2016-physics-question-paper"]), "wbjee": ("WBJEE", [BY / "wbjee__wbjee"]),
         "gate_cs": ("GATE CS", [BY / "gate__gate"]), "gate_ec": ("GATE EC", [BY / "gate__gate"])}


def tex(s):
    """BYJU'S MathJax wrappers -> the site's $..$ (only $..$ renders)."""
    s = re.sub(r"\\\(\s*\\begin\{array\}\{l\}(.*?)\\end\{array\}\s*\\\)", lambda m: "$" + m[1].strip() + "$", s, flags=re.S)
    return re.sub(r"\\\((.*?)\\\)", lambda m: "$" + m[1].strip() + "$", s, flags=re.S)


def pages(exam):
    label, dirs = EXAMS[exam]
    for d in dirs:
        for f in sorted(d.glob("*.json")):
            p = json.loads(f.read_text())
            slug = p["url"].rstrip("/").rsplit("/", 1)[-1]
            if exam.startswith("gate"):
                ch = PAGES[exam].get(slug)
                if not ch:
                    continue
                p.update(subject=exam.split("_")[1], chapter=ch, label=f"{label} · {slug.replace('-mcqs', '').replace('-', ' ')} MCQs")
            else:
                m = re.search(r"(\d{4})-(physics|chemistry|maths|biology)", slug)
                if not m:
                    continue
                p.update(subject=SUBJ[m[2]], chapter=None, label=f"{label} {m[1]} {m[2].capitalize()} question paper")
            p["file"] = slug
            yield p


GOLD_FROM = {"kcet": [("jee_main", ("phy", "chem", "math")), ("neet_ug", ("bio",))], "wbjee": [("jee_main", ("phy", "chem", "math"))]}  # sibling exams teaching the shared chapters


def extra_gold(exam):
    tax = json.loads((REPO / "content/taxonomy.json").read_text())["exam_syllabus"].get(exam)
    ok = {c for sec in tax["sections"] for c in sec["chapters"]} if tax else set()
    return [g for src, subs in GOLD_FROM.get(exam, []) for g in T.gold(src) if g[1] in subs and f"{g[1]}/{g[2]}" in ok]


def build(exam, pyq, rep):
    tg = Tagger(exam)
    pool, seen, seen_g = [], set(), []
    for p in pages(exam):
        for q in p["questions"]:
            stem, opts, sa = tex(q["stem"]), [tex(o) for o in q["options"]], q.get("site_answer")
            if not (len(opts) == 4 and all(o.strip() for o in opts) and isinstance(sa, list) and len(sa) == 1 and len(stem) >= 12):
                rep["skipped"]["shape/key"] += 1
                continue
            if "[img]" in stem + "".join(opts) or W.FIG.search(stem):
                rep["skipped"]["figure"] += 1
                continue
            g = grams(words(stem + " " + " ".join(opts)))
            if len(g) >= 4 and len(g & pyq) / len(g) >= 0.5:
                rep["skipped"]["repeats a held PYQ"] += 1
                continue
            n = re.sub(r"\W+", "", stem.lower())
            if n in seen or any(len(g & h) / max(1, min(len(g), len(h))) >= 0.6 for h in seen_g[-4000:]):
                rep["skipped"]["duplicate"] += 1
                continue
            seen.add(n)
            seen_g.append(g)
            pool.append({"p": p, "n": q["n"], "stem": stem, "options": opts, "key": sa[0]})
    emb = classify(exam, [(str(i), it["p"]["subject"], it["stem"] + "\n" + "\n".join(it["options"])) for i, it in enumerate(pool)], extra_gold=(gold := extra_gold(exam)))
    print(exam, "extra gold", len(gold), file=sys.stderr)
    out, ids = [], set()
    for i, it in enumerate(pool):
        p, s = it["p"], it["p"]["subject"]
        e, pin = emb.get(str(i)), p["chapter"]
        zs = tg.tag(it["stem"], it["options"], subject=s).tag
        tag, how, margin = None, None, None
        if e and e.get("chapter") and e.get("subtopic") and e["margin"] >= EMBED_MARGIN and f"{s}/{e['chapter']}/{e['subtopic']}" in W.SUBS:
            tag, how, margin = f"{s}/{e['chapter']}/{e['subtopic']}", "embedding", round(e["margin"], 2)
        if not tag and zs in W.SUBS:
            tag, how = zs, "zero-shot"
        if pin and (not tag or tag.split("/")[1] != pin):  # topic page: chapter is known, pick the best subtopic inside it
            subs = [t for t in W.SUBS if t.startswith(f"{s}/{pin}/") and not t.endswith("/all")]
            tag = max(subs, key=lambda t: tg.scores(it["stem"], it["options"], s).get(t, 0), default=None)
            how = "page-chapter"
        if not tag or not tag.startswith(s + "/") or tag.split("/")[1].endswith("-unsorted"):
            rep["skipped"]["no tag"] += 1
            continue
        sub, ch, tt = tag.split("/")
        qid = f"byjus-{exam}-{p['file']}-q{int(it['n']):02d}"
        while qid in ids:
            qid += "b"
        ids.add(qid)
        out.append({"id": qid, "subject": sub, "chapter": ch, "subtopic": tt, "exam_tags": [exam], "type": "mcq", "stem": it["stem"], "options": it["options"],
                    "answer": it["key"], "solution": "", "images": [], "reviewed": False, "source_url": p["url"], "source_label": f"BYJU'S · {p['label']}",
                    "auto_tag": True, "tag_signal": how, "tag_margin": margin})  # tag_margin < ~1.0: weak tag (measured: >=1.0 mostly right, <0.4 mostly wrong in chemistry)
        rep["tag_signal"][how] += 1
    path = REPO / "content/bank/web_byjus" / f"{exam}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    label = EXAMS[exam][0]
    path.write_text(json.dumps({"meta": {"kind": "web_bank", "source": f"BYJU'S {label} practice questions", "source_url": out[0]["source_url"] if out else "",
                                         "license": f"Questions from BYJU'S pages listed for {label} (per-question source_url); answer key as published there; past-paper pages kept only where we serve no PYQs of this exam",
                                         "notes": "auto_tag: subject from the page, chapter/subtopic by the zero-shot + embedding taggers (tools/papers/bank_web_byjus.py)."},
                                "questions": out}, indent=1, ensure_ascii=False))
    print(path.relative_to(REPO), len(out), file=sys.stderr)
    rep["kept"][exam] = len(out)
    rep["by_chapter"][exam] = dict(collections.Counter(f"{q['subject']}/{q['chapter']}" for q in out))


def main():
    pyq = corpus()
    rep = {"skipped": collections.Counter(), "kept": {}, "tag_signal": collections.Counter(), "by_chapter": {}}
    for exam in EXAMS:
        build(exam, pyq, rep)
    (REPO / "reports").mkdir(exist_ok=True)
    (REPO / "reports" / "byjus_bank_report.json").write_text(json.dumps({k: dict(v) if isinstance(v, collections.Counter) else v for k, v in rep.items()}, indent=1))


if __name__ == "__main__":
    main()
