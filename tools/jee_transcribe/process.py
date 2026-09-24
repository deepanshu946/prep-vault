"""process.py stage1|stage2 <exam>:<paper> ...   (single-read pipeline; JEE_WORK holds <exam>-<paper>.<subject>.{todo,A}.json)
stage1: check every A entry (KaTeX + check_entry + notes); write the passing ones into tools/jee_text/<exam>/<paper>.json and the
        failing ones to <exam>-<paper>.repair.json (scan, size, entry, problems) for FIGREPAIR.md.
stage2: check and merge <exam>-<paper>.repaired.json, then write <exam>-<paper>.figlist.json for FIGFIX.md."""
import json, os, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import jee_text as J
W = Path(os.environ.get("JEE_WORK", "/tmp/jee_work"))
FIELDS = ("subject", "chapter", "subtopic", "stem", "options", "figs")


def problems(qs, entries):
    keys = [k for k in entries if k in qs]
    strs = [(k, s) for k in keys for s in [entries[k].get("stem", "")] + list(entries[k].get("options") or [])]
    errs = {k: [] for k in keys}
    for (k, _), r in zip(strs, J.norm([s for _, s in strs])):
        if r["error"]:
            errs[k].append(f"LaTeX error: {r['error']}")
    for k in keys:
        errs[k] += J.check_entry(qs[k], entries[k])
        if entries[k].get("note"):
            errs[k].append(f"reader note: {entries[k]['note']}")
    return {k: v for k, v in errs.items() if v}


def write(ex, p, entries):
    out = J.TEXT / ex / f"{p}.json"
    cur = json.loads(out.read_text()) if out.exists() else {}
    cur.update({k: {f: v[f] for f in FIELDS if f in v} for k, v in entries.items()})
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(dict(sorted(cur.items())), indent=1, ensure_ascii=False) + "\n")
    return len(cur)


stage, papers = sys.argv[1], [a.split(":") for a in sys.argv[2:]]
for ex, p in papers:
    qs = {J.key_of(q): q for q in json.loads(J.paper_file(ex, p).read_text())["questions"]}
    if stage == "stage1":
        A = {}
        for s in ("math", "phy", "chem"):
            f = W / f"{ex}-{p}.{s}.A.json"
            if f.exists():
                A.update(json.loads(f.read_text()))
        todo = {x["key"]: x for s in ("math", "phy", "chem") for x in json.loads((W / f"{ex}-{p}.{s}.todo.json").read_text())}
        missing = sorted(set(todo) - set(A))
        bad = problems(qs, A)
        n = write(ex, p, {k: v for k, v in A.items() if k in todo and k not in bad})
        rep = {k: {"scan": todo[k]["image"], "size": todo[k]["size"], "type": todo[k]["type"], "options": todo[k]["options"], "entry": A[k], "problems": v} for k, v in bad.items()}
        (W / f"{ex}-{p}.repair.json").write_text(json.dumps(rep, indent=1, ensure_ascii=False))
        print(f"{ex}/{p}: {n} merged, {len(rep)} to repair, missing {missing}")
    else:
        f = W / f"{ex}-{p}.repaired.json"
        R = json.loads(f.read_text()) if f.exists() else {}
        bad = problems(qs, R)
        n = write(ex, p, {k: v for k, v in R.items() if k not in bad})
        for k, v in bad.items():
            print(f"{ex}/{p} {k}: still failing: {v}")
        ent = json.loads((J.TEXT / ex / f"{p}.json").read_text())
        figs = []
        for k, e in ent.items():
            if e.get("figs"):
                scan = J.CONTENT / J.scan_of(qs[k]); w, h, _ = J.read_png(scan)
                uses = {i: [("stem" if j == 0 else f"option {j}") for j, t in enumerate([e["stem"]] + list(e.get("options") or [])) if f"{{fig{i}}}" in t] for i in range(1, len(e["figs"]) + 1)}
                figs.append({"key": k, "scan": str(scan), "size": [w, h], "figs": e["figs"], "used_in": uses, "stem": e["stem"][:400]})
        (W / f"{ex}-{p}.figlist.json").write_text(json.dumps(figs, indent=1, ensure_ascii=False))
        print(f"{ex}/{p}: {n}/{len(qs)} merged; figure list {len(figs)} questions, {sum(len(x['figs']) for x in figs)} boxes")
