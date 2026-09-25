"""Chapter + subtopic tags for JEE questions stored in tools/jee_text (text + figures, tags missing).

The subject is fixed by the paper section (a Physics question can only get a Physics chapter). Two independent opinions on the chapter:
  1. tools/ingest/tag.py  (keyword rules + TF-IDF + nearest tagged JEE questions; instant)
  2. a local text-only LLM (Qwen3-VL-8B) shown the subject's chapter list and the 6 nearest already-tagged questions with their chapters
Measured leave-one-paper-out on 150 gold-tagged questions: tagger 62 %, LLM+neighbours 78 %; where they AGREE (63 % of questions) the
chapter is right 88 % of the time, where they disagree only 61 % (but the right chapter is among the opinions 91 % of the time).
  agree      -> tagged automatically ("auto")
  disagree   -> data/review/tag_queue.jsonl, decided by Claude in bundles ("claude"): python -m ingestion review queue / review tags FILE
The subtopic is the tagger's best subtopic inside the chosen chapter (~82 % right given the right chapter; the LLM was worse at it).
Untagged papers stay mock-only; a paper becomes practice-ready once every question has a chapter (tools/jee_text.py apply).

    python -m ingestion review tag jee_main/20240127s1       tag one paper's untagged entries
    python -m ingestion review queue [N]                      print the next N questions waiting for a decision
    python -m ingestion review tags FILE.json                 {"jee_main/20240127s1": {"q05": {"chapter": "...", "subtopic": "..."}}}
"""
import json, re, subprocess, sys
from collections import defaultdict
from pathlib import Path

from . import review as R

REPO = R.REPO
sys.path.insert(0, str(REPO / "tools" / "ingest"))
from tag import Tagger  # noqa: E402

J = R.J
SUBJ = {"phy": "Physics", "chem": "Chemistry", "math": "Mathematics"}
TAX = J.TAX
CH = {s["id"]: {c["id"]: (c["name"], c["subtopics"]) for c in s["chapters"] if "jee_main" in c.get("exams", []) and c["id"] != "jee-unsorted"} for s in TAX["subjects"]}
K = 6  # neighbours shown to the LLM
QUEUE = R.REVIEW / "tag_queue.jsonl"


def text_of(e):
    t = e["stem"] + "\n" + "\n".join(e.get("options") or [])
    return re.sub(r"\{fig\d+\}|!\[[^\]]*\]\([^)]*\)", "[figure]", t)[:1400]


def gold():
    """Every tagged tools/jee_text entry that a person or a verified reader tagged (not the automatic ones)."""
    out = []
    for f in sorted((J.TEXT / "jee_main").glob("*.json")):
        for k, e in json.loads(f.read_text()).items():
            if e.get("chapter") and not e.get("tagged_by"):
                out.append((text_of(e), f"{e['subject']}/{e['chapter']}/{e['subtopic']}"))
    return out


def prompt(subj, text, shots):
    ch = "\n".join(f"- {i}: {n}" for i, (n, _) in CH[subj].items())
    ex = "\n\n".join(f"Question: {t[:380]}\nChapter: {c}" for t, c in shots)
    return (f"You classify JEE Main {SUBJ[subj]} questions by syllabus chapter.\nChapters:\n{ch}\n\nHere are similar questions that are already classified:\n\n{ex}\n\n"
            f"Now classify this question.\nQuestion: {text[:900]}\n\nAnswer with only the chapter id.")


def predict(items, paper_id):
    """items: [(key, subject, text)] -> {key: {"tagger": (chapter, subtopic), "llm": chapter|None, "top": [chapters]}}"""
    g = gold()
    t = Tagger("jee_main")
    t.add_examples(g)
    ex_text = [x[0] for x in g if x[1] in t.prof]
    prompts, res = [], {}
    for key, subj, text in items:
        r = t.tag(text, (), subject=subj)
        q = t._vec(text)
        sim = defaultdict(float)
        for w, x in q.items():
            for i, y in t.index.get(w, ()):
                sim[i] += x * y
        near = [i for i, _ in sorted(sim.items(), key=lambda kv: -kv[1]) if t.examples[i][1].startswith(subj + "/")][:K]
        prompts.append({"key": key, "prompt": prompt(subj, text, [(ex_text[i], t.examples[i][1].split("/")[1]) for i in near])})
        res[key] = {"tagger": tuple(r.tag.split("/")[1:]) if r.tag else (None, None), "top": [x.split("/")[1] for x, _ in r.top], "scores": t.scores(text, (), subj)}
    work = R.REVIEW / "tag" / paper_id.replace("/", "-")  # per paper: llm_worker caches answers by key (q05...), and every paper has a q05
    work.mkdir(parents=True, exist_ok=True)
    (work / "in.json").write_text(json.dumps(prompts))
    subprocess.run([str(REPO / ".venv-vlm" / "bin" / "python"), str(REPO / "ingestion" / "llm_worker.py"), str(work / "in.json"), str(work / "out.json")], check=True, capture_output=True)
    out = json.loads((work / "out.json").read_text())
    valid = {s: set(CH[s]) for s in CH}
    for key, subj, _ in items:
        c = re.sub(r"[^a-z0-9-]", "", out[key]["text"].lower().split("\n")[0])
        res[key]["llm"] = c if c in valid[subj] else None
    return res


def best_subtopic(scores, subj, chapter, fallback=None):
    cands = {t.split("/")[2]: s for t, s in scores.items() if t.startswith(f"{subj}/{chapter}/")}
    ok = [(s, st) for st, s in cands.items() if st in CH[subj][chapter][1]]
    return max(ok)[1] if ok else (fallback if fallback in CH[subj][chapter][1] else next(iter(CH[subj][chapter][1])))


def tag(paper_id):
    """Tag the untagged entries of one paper: agreement -> tags written, disagreement -> tag_queue.jsonl. Returns counts."""
    exam, paper, _ = R._split(paper_id)
    tf = J.TEXT / exam / f"{paper}.json"
    if not tf.exists():
        return {"auto": 0, "queued": 0}
    byk = {J.key_of(q): q for q in json.loads(J.paper_file(exam, paper).read_text())["questions"]}
    waiting = {(r["paper"], r["key"]) for r in map(json.loads, QUEUE.read_text().splitlines())} if QUEUE.exists() else set()  # already with the reviewer
    todo = [(k, byk[k]["subject"], text_of(e)) for k, e in json.loads(tf.read_text()).items() if not e.get("chapter") and k in byk and (paper_id, k) not in waiting]
    if not todo:
        return {"auto": 0, "queued": 0}
    pred = predict(todo, paper_id)  # slow (LLM): runs without the lock
    auto, queued = {}, []
    for k, subj, text in todo:
        p = pred[k]
        tch, tst = p["tagger"]
        if p["llm"] and p["llm"] == tch:
            auto[k] = {"subject": subj, "chapter": tch, "subtopic": best_subtopic(p["scores"], subj, tch, tst), "tagged_by": "auto"}
        else:
            queued.append({"paper": paper_id, "key": k, "subject": subj, "llm": p["llm"], "tagger": tch, "top": p["top"], "text": text[:700],
                           "subtopics": {c: list(CH[subj][c][1]) for c in dict.fromkeys([x for x in [p["llm"], tch] + p["top"] if x])}})
    _write(exam, paper, auto)
    if queued:
        with QUEUE.open("a") as f:
            f.writelines(json.dumps(r, ensure_ascii=False) + "\n" for r in queued)
    out = {"auto": len(auto), "queued": len(queued)}
    print(json.dumps({paper_id: out}))
    return out


@R.locked
def _write(exam, paper, tags):
    """Set tags on entries that are still untagged, then let jee_text.apply put them into content (practice turns on when a paper is complete)."""
    tf = J.TEXT / exam / f"{paper}.json"
    entries = json.loads(tf.read_text())
    for k, t in tags.items():
        if k in entries and not entries[k].get("chapter"):
            entries[k].update(t)
    tf.write_text(json.dumps(entries, indent=1, ensure_ascii=False))
    J.apply(verbose=False)


def queue(n=50):
    rows = [json.loads(l) for l in QUEUE.read_text().splitlines()] if QUEUE.exists() else []
    print(f"{len(rows)} waiting")
    for r in rows[:int(n)]:
        print(json.dumps({"id": f"{r['paper']}:{r['key']}", "subject": r["subject"], "llm": r["llm"], "tagger": r["tagger"], "text": r["text"][:500], "subtopics": {c: r["subtopics"][c] for c in list(r["subtopics"])[:3]}}, ensure_ascii=False))


def tags(path):
    """FILE = {"jee_main/PAPER": {"q05": {"chapter": "...", "subtopic": "..."}}}: checked against the syllabus, then stored as tagged_by=claude."""
    data = json.loads(Path(path).read_text())
    bad, done = {}, {}
    for pid, new in data.items():
        exam, paper, _ = R._split(pid)
        byk = {J.key_of(q): q for q in json.loads(J.paper_file(exam, paper).read_text())["questions"]}
        ok = {}
        for k, t in new.items():
            s = byk[k]["subject"]
            if t.get("chapter") in CH[s] and t.get("subtopic") in CH[s][t["chapter"]][1]:
                ok[k] = {"subject": s, "chapter": t["chapter"], "subtopic": t["subtopic"], "tagged_by": "claude"}
            else:
                bad[f"{pid}:{k}"] = f"{s}/{t.get('chapter')}/{t.get('subtopic')} is not in the JEE Main syllabus"
        _write(exam, paper, ok)
        done[pid] = list(ok)
    if QUEUE.exists():
        fin = {(p, k) for p, ks in done.items() for k in ks}
        keep = [l for l in QUEUE.read_text().splitlines() if (json.loads(l)["paper"], json.loads(l)["key"]) not in fin]
        QUEUE.write_text("".join(l + "\n" for l in keep))
    print(json.dumps({"stored": {p: len(v) for p, v in done.items()}, "rejected": bad}))
    return {"stored": done, "rejected": bad}
