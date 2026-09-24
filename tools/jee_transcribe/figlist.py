"""figlist.py <exam>:<paper> ...: write $JEE_WORK/<exam>-<paper>.figlist.json (every merged question with figure boxes) for FIGFIX.md."""
import json, os, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import jee_text as J
W = Path(os.environ.get("JEE_WORK", "/tmp/jee_work"))
for arg in sys.argv[1:]:
    ex, p = arg.split(":")
    ent = json.loads((J.TEXT / ex / f"{p}.json").read_text())
    qs = {J.key_of(q): q for q in json.loads(J.paper_file(ex, p).read_text())["questions"]}
    out = []
    for k, e in ent.items():
        if not e.get("figs"):
            continue
        scan = J.CONTENT / J.scan_of(qs[k])
        w, h, _ = J.read_png(scan)
        uses = {n: [("stem" if i == 0 else f"option {i}") for i, t in enumerate([e["stem"]] + list(e.get("options") or [])) if f"{{fig{n}}}" in t] for n in range(1, len(e["figs"]) + 1)}
        out.append({"key": k, "scan": str(scan), "size": [w, h], "figs": e["figs"], "used_in": uses, "stem": e["stem"][:400]})
    (W / f"{ex}-{p}.figlist.json").write_text(json.dumps(out, indent=1, ensure_ascii=False))
    print(f"{arg}: {len(out)} questions, {sum(len(x['figs']) for x in out)} boxes")
