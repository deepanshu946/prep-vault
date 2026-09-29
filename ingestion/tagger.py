"""Chapter + subtopic tags for JEE questions stored in tools/jee_text (text + figures, tags missing). No LLM, no GPU.

The subject is fixed by the paper section (a Physics question can only get a Physics chapter). ingestion/tag_worker.py (CPU, ~0.1 s/question) scores every
chapter of that subject from three sources: nearest tagged JEE questions (MiniLM embeddings), a softmax classifier trained on those embeddings, and the keyword/
TF-IDF tagger of tools/ingest/tag.py. Leave-one-paper-out on 1,385 tagged questions: 75 % of chapters right; by the margin between the best and second score:
    margin >= 1.15   49 % of questions   96 % right   -> tagged automatically ("auto")
    below            51 % of questions   56 % right   -> data/review/tag_queue.jsonl, decided by Claude in bundles ("claude")
Every decision Claude makes becomes training data for the next paper (auto tags are not: only person/Claude-tagged questions are "gold").
The subtopic is the nearest gold question inside the chosen chapter (~80 % right given the right chapter).
Untagged papers stay mock-only; a paper becomes practice-ready once every question has a chapter (tools/jee_text.py apply).

    python -m ingestion review tag jee_main/20240127s2        tag one paper's untagged entries (seconds)
    python -m ingestion review queue [N]                      print the next N questions waiting for a decision
    python -m ingestion review tags FILE.json                 {"jee_main/PAPER": {"q05": {"chapter": "...", "subtopic": "..."}}}
"""
import json, re, subprocess, sys
from pathlib import Path

from . import review as R

REPO = R.REPO
J = R.J
SUBJ = {"phy": "Physics", "chem": "Chemistry", "math": "Mathematics"}
TAX = J.TAX
CHS = {e: {s["id"]: {c["id"]: (c["name"], c["subtopics"]) for c in s["chapters"] if e in c.get("exams", []) and not c["id"].endswith("-unsorted")} for s in TAX["subjects"]}
       for e in TAX["exams"]}  # JEE Advanced adds states-of-matter and surface-chemistry
MIN_GOLD = 300  # an exam with less tagged data of its own is never auto-tagged (cold start): Claude decides everything, those decisions become its gold
AUTO_MARGIN = 1.15  # calibrated leave-one-paper-out: 96 % precision on the auto-tagged half
AUTO_MARGINS = {"neet_ug": 0.5}  # tools/neet_calibrate.py on held-out gold: 84 % of questions at 97 % chapter precision
QUEUE = R.REVIEW / "tag_queue.jsonl"


def text_of(e):
    return re.sub(r"\{fig\d+\}|!\[[^\]]*\]\([^)]*\)", "[figure]", e["stem"] + "\n" + "\n".join(e.get("options") or []))[:1400]


def gold(exam="jee_main"):
    """Tagged tools/jee_text entries a person or Claude tagged (not the automatic ones): [[text, subject, chapter, subtopic]].
    Each exam learns from its own gold only (JEE Advanced also from JEE Main: same syllabus family)."""
    out = []
    for f in sorted(f for x in (["jee_main", "jee_adv"] if exam == "jee_adv" else [exam]) for f in (J.TEXT / x).glob("*.json")):
        for k, e in json.loads(f.read_text()).items():
            if e.get("chapter") and e.get("tagged_by") != "auto":
                out.append([text_of(e), e["subject"], e["chapter"], e["subtopic"]])
    if exam == "neet_ug":  # web-bank questions whose chapter agrees with their source page's title: high-precision gold for all three subjects
        for f in sorted((REPO / "content/bank").glob("web_*/neet_ug.json")):
            for q in json.loads(f.read_text())["questions"]:
                if q.get("title_agrees"):
                    out.append([q["stem"] + "\n" + "\n".join(q["options"]), q["subject"], q["chapter"], q["subtopic"]])
    if exam == "neet_ug":  # NEET Physics/Chemistry share JEE Main's 20+20 NTA chapters: JEE Main gold teaches them (chapters NEET has, subjects phy/chem only)
        for f in sorted((J.TEXT / "jee_main").glob("*.json")):
            for k, e in json.loads(f.read_text()).items():
                if e.get("chapter") and e.get("tagged_by") != "auto" and e["subject"] in ("phy", "chem") and e["chapter"] in CHS[exam].get(e["subject"], {}):
                    out.append([text_of(e), e["subject"], e["chapter"], e["subtopic"]])
    return out


def predict(items, paper_id, exam="jee_main"):
    """items: [(key, subject, text)] -> {key: {"chapter", "subtopic", "margin", "top"}} (worker runs on the CPU in .venv-vlm)."""
    work = R.REVIEW / "tag" / paper_id.replace("/", "-")
    work.mkdir(parents=True, exist_ok=True)
    (work / "in.json").write_text(json.dumps({"exam": exam, "gold": gold(exam), "items": [{"key": k, "subject": s, "text": t} for k, s, t in items]}))
    subprocess.run([str(REPO / ".venv-vlm" / "bin" / "python"), str(REPO / "ingestion" / "tag_worker.py"), str(work / "in.json"), str(work / "out.json"), str(R.REVIEW / "tag" / "emb_cache.npz")],
                   check=True, capture_output=True)
    return json.loads((work / "out.json").read_text())


def valid(subj, chapter, subtopic, exam="jee_main"):
    CH = CHS[exam]
    return chapter in CH[subj] and subtopic in CH[subj][chapter][1]


def tag(paper_id):
    """Tag the untagged entries of one paper: confident -> tags written, otherwise -> tag_queue.jsonl. Returns counts."""
    exam, paper, _ = R._split(paper_id)
    tf = J.TEXT / exam / f"{paper}.json"
    if not tf.exists():
        return {"auto": 0, "queued": 0}
    byk = {J.key_of(q): q for q in json.loads(J.paper_file(exam, paper).read_text())["questions"]}
    waiting = {(r["paper"], r["key"]) for r in map(json.loads, QUEUE.read_text().splitlines())} if QUEUE.exists() else set()  # already with Claude
    todo = [(k, byk[k]["subject"], text_of(e)) for k, e in json.loads(tf.read_text()).items() if not e.get("chapter") and k in byk and (paper_id, k) not in waiting]
    if not todo:
        return {"auto": 0, "queued": 0}
    CH = CHS[exam]
    golds = gold(exam)
    n_gold = {sj: sum(1 for g in golds if g[1] == sj) for sj in {g[1] for g in golds} | {t[1] for t in todo}}
    pred = predict(todo, paper_id, exam)
    auto, queued = {}, []
    for k, subj, text in todo:
        p = pred[k]
        cold = n_gold.get(subj, 0) < MIN_GOLD  # per subject: NEET biology has no gold of its own until Claude has tagged ~300 of it
        if not cold and p["margin"] >= AUTO_MARGINS.get(exam, AUTO_MARGIN) and valid(subj, p["chapter"], p["subtopic"], exam):
            auto[k] = {"subject": subj, "chapter": p["chapter"], "subtopic": p["subtopic"], "tagged_by": "auto"}
        else:
            queued.append({"paper": paper_id, "key": k, "subject": subj, "guess": [p["chapter"], p["subtopic"]], "margin": round(p["margin"], 2), "top": [c for c, _ in p["top"]],
                           "text": text[:700], "subtopics": {c: list(CH[subj][c][1]) for c, _ in p["top"] if c in CH[subj]}})
    _write(exam, paper, auto)
    if queued:
        with QUEUE.open("a") as f:
            f.writelines(json.dumps(r, ensure_ascii=False) + "\n" for r in queued)
    out = {"auto": len(auto), "queued": len(queued)}
    print(json.dumps({paper_id: out}))
    return out


@R.locked
def _write(exam, paper, tags, overwrite=False):
    """Set tags (only on entries that are still untagged, unless overwrite: Claude's decisions may correct earlier tags), then let jee_text.apply
    put them into content (practice turns on when a paper is complete)."""
    tf = J.TEXT / exam / f"{paper}.json"
    entries = json.loads(tf.read_text())
    for k, t in tags.items():
        if k in entries and (overwrite or not entries[k].get("chapter")):
            entries[k].update(t)
    tf.write_text(json.dumps(entries, indent=1, ensure_ascii=False))
    J.apply(verbose=False)


def queue(n=50):
    rows = [json.loads(l) for l in QUEUE.read_text().splitlines()] if QUEUE.exists() else []
    print(f"{len(rows)} waiting")
    for r in rows[:int(n)]:
        print(json.dumps({"id": f"{r['paper']}:{r['key']}", "subject": r["subject"], "guess": r["guess"], "margin": r["margin"], "top": r["top"], "text": r["text"][:500]}, ensure_ascii=False))


def tags(path):
    """FILE = {"jee_main/PAPER": {"q05": {"chapter": "...", "subtopic": "..."}}}: checked against the syllabus, then stored as tagged_by=claude."""
    data = json.loads(Path(path).read_text())
    bad, done = {}, {}
    for pid, new in data.items():
        exam, paper, _ = R._split(pid)
        CH = CHS[exam]
        byk = {J.key_of(q): q for q in json.loads(J.paper_file(exam, paper).read_text())["questions"]}
        ok = {}
        for k, t in new.items():
            s = byk[k]["subject"]
            if t.get("chapter") in CH[s] and t.get("subtopic") in CH[s][t["chapter"]][1]:
                ok[k] = {"subject": s, "chapter": t["chapter"], "subtopic": t["subtopic"], "tagged_by": "claude"}
            else:
                bad[f"{pid}:{k}"] = f"{s}/{t.get('chapter')}/{t.get('subtopic')} is not in the {exam} syllabus"
        _write(exam, paper, ok, overwrite=True)
        done[pid] = list(ok)
    if QUEUE.exists():
        fin = {(p, k) for p, ks in done.items() for k in ks}
        keep = [l for l in QUEUE.read_text().splitlines() if (json.loads(l)["paper"], json.loads(l)["key"]) not in fin]
        QUEUE.write_text("".join(l + "\n" for l in keep))
    print(json.dumps({"stored": {p: len(v) for p, v in done.items()}, "rejected": bad}))
    return {"stored": done, "rejected": bad}
