"""NEET UG tagging helper: Claude decides the chapter+subtopic, a zero-shot syllabus guess is shown as a hint. Subject is fixed by the paper.

    .venv/bin/python tools/neet_tag.py legend phy|chem|bio           chapter -> subtopic slugs of the NEET UG syllabus
    .venv/bin/python tools/neet_tag.py show <paper> [start] [n]      untagged questions:  q05|guess-chapter/sub|text
    .venv/bin/python tools/neet_tag.py apply <paper> FILE.json       FILE = {"q05": "chapter/subtopic", ...}  (validated; stored as tagged_by=claude)
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO))
sys.path.insert(0, str(REPO / "tools"))
sys.path.insert(0, str(REPO / "tools" / "ingest"))
EX = "neet_ug"


def legend(subject):
    from ingestion import tagger as T
    for cid, (name, subs) in T.CHS[EX][subject].items():
        print(f"{cid}: " + ", ".join(subs))


def show(paper, start=0, n=60):
    from ingestion import tagger as T
    import tag as Z
    tg = Z.Tagger(EX)
    doc = json.loads((REPO / "content" / "pyq" / EX / f"{paper}.json").read_text())
    subj = {q["id"].rsplit("-", 1)[1]: q["subject"] for q in doc["questions"]}
    ents = json.loads((REPO / "tools" / "jee_text" / EX / f"{paper}.json").read_text())
    todo = [(k, e) for k, e in ents.items() if not e.get("chapter")]
    print(f"{len(todo)} untagged in {paper}; showing {start}..{start + n}")
    for k, e in todo[start:start + n]:
        text = re.sub(r"\{fig\d+\}|!\[[^\]]*\]\([^)]*\)", "[fig]", e["stem"])
        opts = " / ".join(re.sub(r"\{fig\d+\}", "[fig]", o) for o in e.get("options") or [])
        r = tg.tag(e["stem"], e.get("options") or [], subj[k])
        g = (r.tag or "?").split("/", 1)[-1]
        print(f"{k}|{subj[k]}|{g}|{re.sub(r'\s+', ' ', text)[:210]} || {re.sub(r'\s+', ' ', opts)[:90]}")


def apply(paper, path):
    from ingestion import tagger as T
    raw = json.loads(Path(path).read_text())
    data = {f"{EX}/{paper}": {k: dict(zip(("chapter", "subtopic"), v.split("/", 1))) for k, v in raw.items()}}
    tmp = Path(path).with_suffix(".tags.json")
    tmp.write_text(json.dumps(data))
    return T.tags(tmp)


if __name__ == "__main__":
    cmd, *a = sys.argv[1:]
    {"legend": legend, "show": lambda p, s=0, n=60: show(p, int(s), int(n)), "apply": apply}[cmd](*a)
