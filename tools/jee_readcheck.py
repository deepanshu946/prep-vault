"""Independent checks on PaddleOCR-read papers, before the human review (catches silent mistakes of the image builders):

    .venv/bin/python tools/jee_readcheck.py [--from 2015 --to 2023] [jee_main/20150404s1 ...]     (default: every read paper in data/review)

1. LABEL: the "Q12." printed in the image must be the stored question number (a shifted key would put a right answer under the wrong question).
2. SUBJECT: a keyword/TF-IDF tagger (tools/ingest/tag.py, no gold, no GPU) predicts each question's subject from its text; a block that the paper
   builder assigned to the wrong subject collapses its own-subject share (<0.45) or the overall mismatch rate (>0.4). Weak on single-question boundary slips
   (on verified 2024 papers the tagger alone disagrees on ~18 % of questions, runs up to 7); the boundary check is the builder's header evidence.
Writes data/review/readcheck.json {paper: {...}} and prints one line per paper; papers with problems are listed last."""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO))
sys.path.insert(0, str(REPO / "tools" / "ingest"))
from ingestion import gemini as G  # noqa: E402
from tag import Tagger  # noqa: E402

REVIEW = REPO / "data" / "review"
LABEL = re.compile(r"^\s*Q\s*\.?\s*(\d+)")
TG = Tagger("jee_main")


def check(pid):
    exam, paper = pid.split("/")
    d = REVIEW / f"{exam}-{paper}"
    raw = json.loads((d / "read" / "paddle.json").read_text())
    doc = json.loads((REPO / "content" / "pyq" / exam / f"{paper}.json").read_text())
    byk = {f"q{q['number']:02d}": q for q in doc["questions"]}
    label_bad, subj_bad, seq = [], [], []
    for k, q in sorted(byk.items()):
        if k not in raw:
            continue
        r = raw[k]["raw"]
        m = LABEL.match(r)
        if m and int(m[1]) != q["number"]:
            label_bad.append((q["number"], int(m[1])))
        e = G.paddle_entry(r)
        sc = TG.scores(e["stem"], e["options"], None) if e["stem"].strip() else {}
        top = max(sc, key=sc.get).split("/")[0] if sc and max(sc.values()) > 0 else None
        seq.append((q["number"], q["subject"], top))
        if top and top != q["subject"]:
            subj_bad.append(q["number"])
    run = best = 0
    for n, s, t in seq:  # longest run of consecutive questions whose text disagrees with their assigned subject
        run = run + 1 if t and t != s else 0
        best = max(best, run)
    share = {}  # per assigned subject: fraction of its questions whose text also predicts that subject (a misassigned block collapses to ~0)
    for s in {s for _, s, _ in seq}:
        pred = [t for _, x, t in seq if x == s and t]
        share[s] = round(sum(t == s for t in pred) / max(len(pred), 1), 2)
    rate = len(subj_bad) / max(len(seq), 1)
    return {"n": len(seq), "label_bad": label_bad, "subject_mismatch": len(subj_bad), "subject_rate": round(rate, 2), "block_share": share, "longest_run": best,
            "subject_bad_q": subj_bad, "problem": bool(label_bad or best >= 8 or rate > 0.4 or min(share.values(), default=1) < 0.45)}


def main():
    a = sys.argv[1:]
    lo, hi = 0, 9999
    if "--from" in a:
        lo = int(a[a.index("--from") + 1]); del a[a.index("--from"):a.index("--from") + 2]
    if "--to" in a:
        hi = int(a[a.index("--to") + 1]); del a[a.index("--to"):a.index("--to") + 2]
    papers = a or [f"{p.name.split('-')[0]}/{p.name.split('-', 1)[1]}" for p in sorted(REVIEW.glob("*-*")) if (p / "read" / "paddle.json").exists()]
    papers = [p for p in papers if lo <= int(p.split("/")[1][:4]) <= hi]
    out = json.loads((REVIEW / "readcheck.json").read_text()) if (REVIEW / "readcheck.json").exists() else {}
    for pid in papers:
        try:
            out[pid] = check(pid)
        except Exception as e:  # noqa: BLE001
            out[pid] = {"error": str(e), "problem": True}
        r = out[pid]
        print(f"{pid}: n={r.get('n')} label_bad={r.get('label_bad')} subject_mismatch={r.get('subject_mismatch')} ({r.get('subject_rate')}) share={r.get('block_share')} run={r.get('longest_run')} {'PROBLEM' if r['problem'] else 'ok'}")
    (REVIEW / "readcheck.json").write_text(json.dumps(out, indent=1))
    bad = [p for p in papers if out[p]["problem"]]
    print(f"\n{len(papers)} papers checked, {len(bad)} with problems: {bad}")


if __name__ == "__main__":
    main()
