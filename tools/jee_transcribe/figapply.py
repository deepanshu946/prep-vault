"""figapply.py <exam>:<paper> ...: apply a figure pass ($JEE_WORK/<exam>-<paper>.figfix2.json) to tools/jee_text.
Changed boxes replace the old ones (same count only) and their crops are deleted so `jee_text.py apply` re-cuts them.
Figures reported missing are printed; they need a text edit ({figN} + a new box) before the question is final."""
import json, os, sys
from pathlib import Path
REPO = Path(__file__).resolve().parent.parent.parent
W = Path(os.environ.get("JEE_WORK", "/tmp/jee_work"))
for arg in sys.argv[1:]:
    exam, paper = arg.split(":")
    fix = W / f"{exam}-{paper}.figfix2.json"
    if not fix.exists():
        print(f"{arg}: no figure pass yet"); continue
    path = REPO / "tools/jee_text" / exam / f"{paper}.json"
    ent, fixes, changed = json.loads(path.read_text()), json.loads(fix.read_text()), 0
    for k, v in fixes.items():
        e = ent.get(k)
        if not e:
            continue
        new = v.get("figs") or []
        if len(new) != len(e.get("figs") or []):
            print(f"{arg} {k}: figure pass returned {len(new)} boxes for {len(e.get('figs') or [])}; not applied")
        elif new != e["figs"]:
            e["figs"], changed = new, changed + 1
            for f in (REPO / "content/img" / exam / paper).glob(f"{k}-f*.png"):
                f.unlink()
        if v.get("missing"):
            print(f"{arg} {k}: MISSING figure(s): {v['missing']}")
    path.write_text(json.dumps(ent, indent=1, ensure_ascii=False) + "\n")
    print(f"{arg}: {changed} questions with corrected boxes")
