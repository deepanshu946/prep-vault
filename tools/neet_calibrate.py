"""Calibrate the embedding tagger's auto-tag margin for NEET UG on held-out gold.

Gold = bank questions whose chapter (embedding/zero-shot) AGREES with the chapter named by their source page's title (tag_signal / title_agrees written by
tools/papers/bank_web_neet_ug.py) + JEE Main physics/chemistry gold. 80 % train, 20 % held out (seeded); the worker predicts the held-out questions.
Prints chapter precision and coverage by margin, per subject, and the smallest margin with >= 95 % precision.
    .venv/bin/python tools/neet_calibrate.py
"""
import collections, json, random, subprocess, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO)); sys.path.insert(0, str(REPO / "tools"))
from embed_tag import VLM_PY  # noqa: E402
from ingestion import tagger as T  # noqa: E402


def bank_gold():
    out = []
    for f in sorted((REPO / "content/bank").glob("web_*/neet_ug.json")):
        for q in json.loads(f.read_text())["questions"]:
            if q.get("title_agrees"):
                out.append([q["stem"] + "\n" + "\n".join(q["options"]), q["subject"], q["chapter"], q["subtopic"]])
    return out


def main():
    g = bank_gold()
    random.Random(11).shuffle(g)
    cut = int(len(g) * 0.8)
    train, test = g[:cut], g[cut:]
    jee = [x for x in T.gold("neet_ug")]  # JEE Main phy/chem gold (+ NEET's own tagged PYQs later)
    work = REPO / "reports" / "embed_tag_work" / "neet_calib"
    work.mkdir(parents=True, exist_ok=True)
    (work / "in.json").write_text(json.dumps({"exam": "neet_ug", "gold": train + jee, "items": [{"key": str(i), "subject": t[1], "text": t[0]} for i, t in enumerate(test)]}))
    subprocess.run([str(VLM_PY), str(REPO / "ingestion" / "tag_worker.py"), str(work / "in.json"), str(work / "out.json"), str(work / "cache.npz")], check=True)
    out = json.loads((work / "out.json").read_text())
    rows = [(out[str(i)]["margin"], out[str(i)]["chapter"] == t[2], t[1]) for i, t in enumerate(test)]
    print(f"train {len(train)} + JEE {len(jee)}, held out {len(test)}; overall chapter accuracy {sum(r[1] for r in rows) / len(rows):.3f}")
    for subj in ("all", "phy", "chem", "bio"):
        rs = [r for r in rows if subj == "all" or r[2] == subj]
        print(subj, len(rs), "items")
        for m in (0.1, 0.3, 0.5, 0.7, 0.9, 1.15):
            k = [r for r in rs if r[0] >= m]
            print(f"   margin >= {m:4}: coverage {len(k) / len(rs):.2f}  precision {sum(r[1] for r in k) / max(1, len(k)):.3f}")


if __name__ == "__main__":
    main()
