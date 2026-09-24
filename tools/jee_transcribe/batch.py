"""batch.py figlist|merge <exam>:<paper> ...  (JEE_WORK = folder with <exam>-<paper>.<subject>.{todo,A,figfix}.json)
figlist: write <exam>-<paper>.figlist.json (questions with figure boxes, from the A files) for a FIGFIX pass.
merge:   apply <exam>-<paper>.figfix.json box fixes to the A files, then merge.py every subject block; print only problems."""
import json, os, re, subprocess, sys
from pathlib import Path
W = Path(os.environ.get("JEE_WORK", "/tmp/jee_work"))
HERE = Path(__file__).resolve().parent
cmd, papers = sys.argv[1], [p.split(":") for p in sys.argv[2:]]
for exam, paper in papers:
    blocks = {s: W / f"{exam}-{paper}.{s}.A.json" for s in ("math", "phy", "chem") if (W / f"{exam}-{paper}.{s}.A.json").exists()}
    if cmd == "figlist":
        todo = {x["key"]: x for s in blocks for x in json.loads((W / f"{exam}-{paper}.{s}.todo.json").read_text())}
        out = []
        for s, f in blocks.items():
            for k, e in json.loads(f.read_text()).items():
                if e.get("figs"):
                    uses = {n: [("stem" if i == 0 else f"option {i}") for i, t in enumerate([e.get("stem", "")] + list(e.get("options") or [])) if f"{{fig{n}}}" in t] for n in range(1, len(e["figs"]) + 1)}
                    out.append({"key": k, "scan": todo[k]["image"], "size": todo[k]["size"], "figs": e["figs"], "used_in": uses})
        (W / f"{exam}-{paper}.figlist.json").write_text(json.dumps(out, indent=1))
        print(f"{exam}/{paper}: {len(out)} questions, {sum(len(x['figs']) for x in out)} boxes")
    else:
        fix = W / f"{exam}-{paper}.figfix.json"
        fixes = json.loads(fix.read_text()) if fix.exists() else {}
        for s, f in blocks.items():
            A = json.loads(f.read_text())
            for k, v in fixes.items():
                if k in A and len(v.get("figs", [])) == len(A[k].get("figs") or []):
                    A[k]["figs"] = v["figs"]
                if k in A and v.get("missing"):
                    A[k]["note"] = f"figure without a box: {v['missing']}"
            f.write_text(json.dumps(A, indent=1, ensure_ascii=False))
            r = subprocess.run([sys.executable, str(HERE / "merge.py"), exam, paper, s], capture_output=True, text=True)
            print((r.stdout + r.stderr).strip()[:3000])
