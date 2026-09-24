"""merge.py <exam> <paper> <subject> [overrides.json]: compare A/B readings of one subject block, add overrides for the
disagreements, refuse if any question is still unresolved or invalid, then write into tools/jee_text/<exam>/<paper>.json.
With no B file (single-read mode) the A entries are only checked: LaTeX must render and check_entry must pass; failures are
listed for a fix (overrides), everything else is written."""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import jee_text as J
W = Path(__import__('os').environ.get('JEE_WORK', '/tmp/jee_work'))  # reader/adjudicator files: <exam>-<paper>.<subject>.{todo,A,B,over}.json
args = sys.argv[1:]
hold = set(args[args.index("--hold") + 1].split(",")) if "--hold" in args else set()
if "--hold" in args:
    i = args.index("--hold"); del args[i:i + 2]
exam, paper, subj, *ov = args
a, b = W / f"{exam}-{paper}.{subj}.A.json", W / f"{exam}-{paper}.{subj}.B.json"
todo = {x["key"] for x in json.loads((W / f"{exam}-{paper}.{subj}.todo.json").read_text())} - hold
if b.exists():
    agreed, diffs = J.compare(exam, paper, a, b)
else:  # single read: structural checks + KaTeX render only
    A = json.loads(a.read_text())
    qs0 = {J.key_of(q): q for q in json.loads(J.paper_file(exam, paper).read_text())["questions"]}
    keys = [k for k in qs0 if k in A]
    strs = [(k, s) for k in keys for s in [A[k].get("stem", "")] + list(A[k].get("options") or [])]
    errs = {}
    for (k, _), r in zip(strs, J.norm([s for _, s in strs])):
        if r["error"]:
            errs.setdefault(k, []).append(f"LaTeX error: {r['error']}")
    for k in keys:
        errs.setdefault(k, []).extend(J.check_entry(qs0[k], A[k]))
        if A[k].get("note"):
            errs[k].append(f"note: {A[k]['note']}")
    diffs = {k: v for k, v in errs.items() if v}
    diffs.update({k: ["missing"] for k in qs0 if k not in A})
    agreed = {k: A[k] for k in keys if k not in diffs}
agreed = {k: v for k, v in agreed.items() if k in todo}
diffs = {k: v for k, v in diffs.items() if k in todo}
over = json.loads(Path(ov[0]).read_text()) if ov else {}
qs = {J.key_of(q): q for q in json.loads(J.paper_file(exam, paper).read_text())["questions"]}
final = {**agreed, **{k: v for k, v in over.items() if k in todo}}
bad = {k: J.check_entry(qs[k], v) for k, v in final.items() if J.check_entry(qs[k], v)}
missing = sorted(todo - set(final))
if bad or missing:
    sys.exit(f"not merged. unresolved: {missing}\ninvalid: {json.dumps(bad, indent=1)}\ndiffs: {json.dumps({k: diffs[k] for k in missing if k in diffs}, indent=1, ensure_ascii=False)}")
out = J.TEXT / exam / f"{paper}.json"
cur = json.loads(out.read_text()) if out.exists() else {}
cur.update({k: {f: v[f] for f in ("subject", "chapter", "subtopic", "stem", "options", "figs") if f in v} for k, v in final.items()})
out.parent.mkdir(parents=True, exist_ok=True)
out.write_text(json.dumps(dict(sorted(cur.items())), indent=1, ensure_ascii=False) + "\n")
print(f"{exam}/{paper} {subj}: {len(agreed)} agreed + {len([k for k in over if k in todo])} resolved -> {out} ({len(cur)} entries)")
