"""NEET UG question bank from web sources (EduRev NEET tests, BYJU'S NEET MCQ pages) -> content/bank/web_<site>/neet_ug.json.

No LLM tokens anywhere. Per question:
  subject  page-level: the site's own section where it has one (EduRev breadcrumb "Physics Class 12"), otherwise the majority of the keyword votes
           (tools/neet_subjects.py) over the page's questions (a page without a clear majority is skipped). Never per question.
  filters  text only, 4 options, one key (the site's; the explanation must agree where EduRev gives one), no figure references, not a PYQ page,
           not a duplicate, not overlapping a PYQ of ours (tools/check_pyq_overlap.py).
  chapter  three signals: the page TITLE run through the zero-shot syllabus tagger (pages are chapter tests: "Biological Classification MCQ"),
           the zero-shot tagger on the question, and the MiniLM embedding tagger (ingestion/tag_worker.py) trained on JEE Main physics/chemistry
           gold (same NTA chapters) plus this run's own high-precision gold (question and title agree). Every tag is inside the question's
           subject and the NEET syllabus. auto_tag=true on all: best effort, chapters are far better than subtopics.
    python3 tools/papers/bank_web_neet_ug.py            (report: reports/neet_bank_report.json)
"""
import collections, json, re, subprocess, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
sys.path.insert(0, str(REPO / "tools"))
sys.path.insert(0, str(REPO / "tools" / "ingest"))
sys.path.insert(0, str(REPO))
import neet_subjects as S  # noqa: E402
from check_pyq_overlap import corpus, grams, words  # noqa: E402
from tag import Tagger  # noqa: E402
import webbank as W  # noqa: E402  (FIG, expl_ok, clean, SUBS, gset)
from embed_tag import VLM_PY  # noqa: E402
from weblib import PYQ_PAGE  # noqa: E402

EX = "neet_ug"
BY = REPO / "sources/web/byjus/all"
SITES = {"edurev": ("EduRev", [REPO / "sources/web/edurev/neet_ug"]),
         "byjus": ("BYJU'S", [BY / "neet__neet", BY / "physics__physics", BY / "chemistry__chemistry", BY / "biology__biology"])}  # section dirs: the section name is the subject hint
SUBJ_RX = re.compile(r"\b(physics|chemistry|biology|botany|zoology)\b", re.I)
TITLE_NOISE = re.compile(r"(?i)\b(ncert based|test|mcqs?|neet|questions?|practice|level|set|part|class\s*1[12]|topic[- ]wise|important|based|for|on)\b|[-:|]|\d+")
GROUP = {"physics": "phy", "chemistry": "chem", "biology": "bio", "botany": "bio", "zoology": "bio", "phy": "phy", "chem": "chem", "bot": "bio", "zoo": "bio"}
EMBED_MARGIN = 0.1  # volume over strictness (the user's direction for the bank)


def pages():
    for site, (label, dirs) in SITES.items():
        for d in dirs:
            for f in sorted(d.glob("*.json")):
                p = json.loads(f.read_text())
                p.update(site=site, file=f.stem if d.name in ("neet__neet", "neet_ug") else f"{d.name.split('__')[0]}-{f.stem}")
                yield p


def page_subject(p):
    """-> (subject or None, reason)."""
    hint = None
    m = SUBJ_RX.search(p.get("course") or "")
    if m:
        hint = GROUP[m.group(1).lower()]
    votes = collections.Counter(GROUP.get(S.vote(q["stem"] + " " + " ".join(q["options"])) or "", None) for q in p["questions"])
    votes.pop(None, None)
    tot = sum(votes.values())
    top = votes.most_common(1)[0][0] if votes else None
    if hint:  # the site's own section is the deterministic source (Biology-section chapters such as Biomolecules read as chemistry to the keyword votes)
        return hint, "site section"
    if top and tot >= 3 and votes[top] >= 0.55 * tot:
        return top, "votes"
    return None, "no clear subject"


def contradicts(subject, text, gap=2):
    """True when the keyword evidence clearly points to ANOTHER subject than the page's (mixed mock-test pages, biochemistry in a chemistry set)."""
    sc = S.score(text)
    mine = max(sc["bot"], sc["zoo"]) if subject == "bio" else sc[subject]
    other = max((v for k, v in sc.items() if GROUP[k] != subject), default=0)
    return other - mine >= gap


def norm(s):
    return re.sub(r"\W+", "", s.lower())


def main():
    tg = Tagger(EX)
    pyq = corpus()
    rep = {"skipped_pages": collections.Counter(), "skipped_questions": collections.Counter(), "kept": collections.Counter()}
    pool, seen, seen_g = [], set(), []
    for p in pages():
        if PYQ_PAGE.search((p.get("title") or "") + " " + (p.get("course") or "")):
            rep["skipped_pages"]["labelled past paper"] += 1
            continue
        subj, why = page_subject(p)
        if not subj:
            rep["skipped_pages"][why] += 1
            continue
        bad = sum(contradicts(subj, q["stem"] + " " + " ".join(q["options"])) for q in p["questions"])
        if bad > 0.3 * len(p["questions"]):
            rep["skipped_pages"]["mixed subjects (>30% contradict the page subject)"] += 1
            continue
        for q in p["questions"]:
            if contradicts(subj, q["stem"] + " " + " ".join(q["options"])):
                rep["skipped_questions"]["contradicts the page subject"] += 1
                continue
            stem, opts, sa = q["stem"], q["options"], q.get("site_answer")
            ok = len(opts) == 4 and all(o.strip() for o in opts) and isinstance(sa, list) and len(sa) == 1 and len(stem) >= 20
            if not ok:
                rep["skipped_questions"]["shape/key"] += 1
                continue
            if q.get("images") or W.FIG.search(stem):
                rep["skipped_questions"]["figure"] += 1
                continue
            if p["site"] == "edurev" and not W.expl_ok(dict(q, key=sa[0])):
                rep["skipped_questions"]["key vs explanation"] += 1
                continue
            g = grams(words(stem + " " + " ".join(opts)))
            if len(g) >= 4 and len(g & pyq) / len(g) >= 0.5:
                rep["skipped_questions"]["repeats a PYQ"] += 1
                continue
            n = norm(stem)
            if n in seen or any(len(g & h) / max(1, min(len(g), len(h))) >= 0.6 for h in seen_g[-4000:]):
                rep["skipped_questions"]["duplicate"] += 1
                continue
            seen.add(n)
            seen_g.append(g)
            pool.append({"site": p["site"], "file": p["file"], "n": q["n"], "url": p["url"], "title": p["title"], "subject": subj, "stem": stem,
                         "options": opts, "key": sa[0], "solution": W.clean(q.get("explanation", "")) if p["site"] == "edurev" else ""})
    print(len(pool), "questions after filters; pages skipped", dict(rep["skipped_pages"]), "questions skipped", dict(rep["skipped_questions"]), file=sys.stderr)

    # ---- tagging signals
    for it in pool:
        r = tg.tag(it["stem"], it["options"], subject=it["subject"])
        it["zs"] = r.tag
        it["zs_conf"] = r.confident
    prior = {}
    for it in pool:
        k = (it["site"], it["file"])
        if k not in prior:
            t = TITLE_NOISE.sub(" ", it["title"]).strip()
            r = tg.tag(t, (), subject=it["subject"]) if len(t) >= 4 else None
            prior[k] = r.tag.rsplit("/", 1)[0] if r and r.tag and r.confident else None
        it["prior"] = prior[k]
    from ingestion import tagger as T  # JEE Main phy/chem gold for the shared NTA chapters (+ NEET's own gold once tagged)
    gold = T.gold(EX)
    for it in pool:
        z = it["zs"]
        if z and it["prior"] and z.rsplit("/", 1)[0] == it["prior"]:  # question and page title agree: high-precision gold
            s, c, sub = z.split("/")
            gold.append([it["stem"] + "\n" + "\n".join(it["options"]), s, c, sub])
    work = REPO / "reports" / "embed_tag_work" / EX
    work.mkdir(parents=True, exist_ok=True)
    (work / "in.json").write_text(json.dumps({"exam": EX, "gold": gold, "items": [{"key": f"{i}", "subject": it["subject"], "text": it["stem"] + "\n" + "\n".join(it["options"])} for i, it in enumerate(pool)]}))
    r = subprocess.run([str(VLM_PY), str(REPO / "ingestion" / "tag_worker.py"), str(work / "in.json"), str(work / "out.json"), str(work / "cache.npz")], capture_output=True, text=True)
    emb = json.loads((work / "out.json").read_text()) if r.returncode == 0 else {}
    if r.returncode:
        print("embedding worker failed:", r.stderr[-400:], file=sys.stderr)

    # ---- final tag per question
    out = collections.defaultdict(list)
    ids = set()
    agree = collections.Counter()
    for i, it in enumerate(pool):
        s = it["subject"]
        e = emb.get(str(i))
        tag = None
        if e and e.get("chapter") and e.get("subtopic") and e["margin"] >= EMBED_MARGIN and f"{s}/{e['chapter']}/{e['subtopic']}" in W.SUBS:
            tag = f"{s}/{e['chapter']}/{e['subtopic']}"
            how = "embedding"
        if tag is None and it["zs"] and it["zs"] in W.SUBS:
            tag, how = it["zs"], "zero-shot"
        if it["prior"] and tag and tag.rsplit("/", 1)[0] != it["prior"] and how != "embedding":
            # the page is a chapter test: trust its title over a weak zero-shot guess
            subs = [t for t in W.SUBS if t.startswith(it["prior"] + "/") and not t.endswith("/all")]
            best = max(subs, key=lambda t: tg.scores(it["stem"], it["options"], s).get(t, 0), default=None)
            if best:
                tag, how = best, "title"
        if tag is None and it["prior"]:
            subs = [t for t in W.SUBS if t.startswith(it["prior"] + "/") and not t.endswith("/all")]
            tag = max(subs, key=lambda t: tg.scores(it["stem"], it["options"], s).get(t, 0), default=None)
            how = "title"
        if not tag or not tag.startswith(s + "/") or tag.split("/")[1] + "" == f"{EX}-unsorted":
            rep["skipped_questions"]["no tag"] += 1
            continue
        agree[(how, bool(it["prior"] and tag.rsplit("/", 1)[0] == it["prior"]))] += 1
        sub, ch, tt = tag.split("/")
        site = it["site"]
        qid = f"{site}-{EX}-{it['file']}-q{int(it['n']):02d}"
        while qid in ids:  # same page file name under two sitemap groups
            qid += "b"
        ids.add(qid)
        out[site].append({"id": qid, "subject": sub, "chapter": ch, "subtopic": tt, "exam_tags": [EX], "type": "mcq",
                          "stem": it["stem"], "options": it["options"], "answer": it["key"], "solution": it["solution"], "images": [], "reviewed": False,
                          "source_url": it["url"], "source_label": f"{SITES[site][0]} · {it['title']}", "auto_tag": True,
                          "tag_signal": how, "title_agrees": bool(it["prior"] and tag.rsplit("/", 1)[0] == it["prior"])})
        rep["kept"][f"{site}/{sub}"] += 1
    for site, qs in out.items():
        label = SITES[site][0]
        p = REPO / "content" / "bank" / f"web_{site}" / f"{EX}.json"
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps({"meta": {"kind": "web_bank", "source": f"{label} NEET practice questions", "source_url": qs[0]["source_url"],
                                          "license": f"Questions from {label} pages listed for NEET (per-question source_url); answer key as published there; excludes PYQs",
                                          "notes": "auto_tag: subject from the page, chapter/subtopic by the zero-shot + embedding taggers (tools/papers/bank_web_neet_ug.py)."}, "questions": qs}, indent=1, ensure_ascii=False))
        print(p, len(qs))
    (REPO / "reports").mkdir(exist_ok=True)
    (REPO / "reports" / "neet_bank_report.json").write_text(json.dumps({k: dict(v) for k, v in rep.items()} | {"tag_source_vs_title_prior": {f"{a}|agrees_with_title={b}": n for (a, b), n in agree.items()},
                                                                 "by_chapter": collections.Counter(f"{q['subject']}/{q['chapter']}" for qs in out.values() for q in qs)}, indent=1))


if __name__ == "__main__":
    main()
