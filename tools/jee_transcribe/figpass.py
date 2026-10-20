"""figpass.py: figure pass for papers whose figure boxes are unverified (figs_pending.json), with exact boxes from the ink.

  figpass.py prep  <paper>   tasks + gridded scans for the READER agent        -> $W/<paper>/{tasks.json, <key>.grid.png}
  figpass.py snap  <paper>   READER output ($W/<paper>/R.json) -> snapped boxes, checks, overlays for the VERIFIER agent
                             -> $W/<paper>/{S.json, V.tasks.json, <key>.ov.png}
  figpass.py apply <paper>   final ($W/<paper>/V.json corrections over S.json) -> tools/jee_text/jee_main/<paper>.json
                             (text, {figN} placeholders, exact figs; tags kept), stale crops deleted. Then: python3 tools/jee_text.py apply

W = /tmp/claude-501/figpass (agents can read and write there). Run with /Users/HP/Desktop/Question_bank/.venv/bin/python (PyMuPDF).
Agents give ROUGH boxes (generous, read off the grid); figtools.snap() makes them exact.
"""
import json, re, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import figtools
from figoverlay import overlay

REPO = Path(__file__).resolve().parent.parent.parent
W = Path("/tmp/claude-501/figpass")
FIG = re.compile(r"\{fig(\d+)\}")


def paper_ent(p):
    f = REPO / "tools/jee_text/jee_main" / f"{p}.json"
    return f, json.loads(f.read_text())


def problems(e, figs, scan=None):
    """Checks on one entry: placeholders 1..n each used once, a box for each, boxes of sane size."""
    txt = [e.get("stem", "")] + list(e.get("options") or [])
    used = [int(n) for t in txt for n in FIG.findall(t)]
    p = []
    if sorted(used) != list(range(1, len(figs) + 1)):
        p.append(f"placeholders {sorted(used)} do not match {len(figs)} boxes")
    for i, b in enumerate(figs, 1):
        if b is None:
            p.append(f"box {i}: no ink found inside the rough box")
        elif (b[2] - b[0]) * (b[3] - b[1]) < 900:
            p.append(f"box {i}: tiny ({b})")
        elif scan and len(figtools.prose(scan, b)) >= 4:
            p.append(f"box {i}: running text inside the box ({' '.join(figtools.prose(scan, b))[:60]})")
    return p


def _iou(a, b):
    ix, iy = max(0, min(a[2], b[2]) - max(a[0], b[0])), max(0, min(a[3], b[3]) - max(a[1], b[1]))
    u = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - ix * iy
    return ix * iy / u if u else 0


def prep(p):
    f, ent = paper_ent(p)
    d = W / p
    d.mkdir(parents=True, exist_ok=True)
    tasks = []
    for k, e in ent.items():
        if not e.get("figs"):
            continue
        scan = REPO / "content/img/jee_main" / p / f"{k}.png"
        figtools.grid(str(scan), str(d / f"{k}.grid.png"))
        tasks.append({"key": k, "image": str(d / f"{k}.grid.png"), "subject": e["subject"], "current_stem": e["stem"],
                      "current_options": e.get("options") or [], "options": len(e.get("options") or [])})
    (d / "tasks.json").write_text(json.dumps(tasks, indent=1, ensure_ascii=False))
    print(f"{p}: {len(tasks)} figure questions -> {d}/tasks.json")


def snap(p):
    d = W / p
    R = json.loads((d / "R.json").read_text())
    S, vt, bad = {}, [], 0
    for k, e in R.items():
        scan = str(REPO / "content/img/jee_main" / p / f"{k}.png")
        figs = [figtools.snap(scan, [float(v) for v in b]) for b in e.get("figs", [])]
        pr = problems(e, figs, scan)
        for i, (b, r) in enumerate(zip(figs, e.get("figs", [])), 1):  # the snap moved the reader's box a lot: reader and ink disagree
            if b and _iou(b, r) < 0.6:
                pr.append(f"box {i}: snapped box differs from the reader's box (IoU {_iou(b, r):.2f})")
        if e.get("note"):
            pr.append(f"reader note: {e['note']}")
        S[k] = {**e, "figs": figs, "problems": pr}
        bad += bool(pr)
        shown = [b or e["figs"][i] for i, b in enumerate(figs)]
        gp = str(d / f"{k}.grid.png")
        overlay(gp, str(d / f"{k}.ov.png"), shown)
        if pr:
            vt.append({"paper": p, "key": k, "overlay": str(d / f"{k}.ov.png"), "grid": gp, "stem": e.get("stem"), "options": e.get("options"),
                       "boxes": shown, "problems": pr, "reader_note": e.get("note")})
    (d / "S.json").write_text(json.dumps(S, indent=1, ensure_ascii=False))
    (d / "V.tasks.json").write_text(json.dumps(vt, indent=1, ensure_ascii=False))
    print(f"{p}: {len(S)} questions snapped, {bad} with problems")


def apply(p):
    d = W / p
    f, ent = paper_ent(p)
    S = json.loads((d / "S.json").read_text())
    V = json.loads((d / "V.json").read_text()) if (d / "V.json").exists() else {}
    changed = left = 0
    for k, e in S.items():
        v = V.get(k, {})
        if e["problems"] and k not in V:  # flagged by the checks: waits for the recheck agent
            left += 1
            continue
        if v.get("ok") is False and "figs" not in v and "stem" not in v:
            left += 1
            continue
        stem, opts, figs = v.get("stem", e["stem"]), v.get("options", e.get("options") or []), e["figs"]
        if "figs" in v:  # verifier redrew: snap its rough boxes
            scan = str(REPO / "content/img/jee_main" / p / f"{k}.png")
            figs = [figtools.snap(scan, [float(x) for x in b]) for b in v["figs"]]
        pr = problems({"stem": stem, "options": opts}, figs, str(REPO / "content/img/jee_main" / p / f"{k}.png"))
        if pr:
            print(f"{p} {k}: NOT applied: {pr}")
            left += 1
            continue
        cur = ent[k]
        cur["stem"], cur["figs"] = stem, [[int(x) for x in b] for b in figs]
        if cur.get("options") is not None or opts:
            cur["options"] = opts
        cur["boxes_checked"] = True
        imgdir = REPO / "content/img/jee_main" / p
        for old in imgdir.glob(f"{k}-f*.png"):
            old.unlink()
        for i, b in enumerate(cur["figs"], 1):  # exact crops: jee_text.py apply only cuts crops that do not exist, and its own crop() pads 4 px into neighbouring text
            figtools.cut(str(imgdir / f"{k}.png"), b, str(imgdir / f"{k}-f{i}.png"))
        changed += 1
    f.write_text(json.dumps(dict(sorted(ent.items())), indent=1, ensure_ascii=False) + "\n")
    print(f"{p}: {changed} applied, {left} left")


def pool(*papers):
    """One recheck task file for the flagged questions of several papers: $W/pool.tasks.json (verdicts -> $W/pool.V.json, then `split`)."""
    tasks = [t for p in papers for t in json.loads((W / p / "V.tasks.json").read_text())]
    (W / "pool.tasks.json").write_text(json.dumps(tasks, indent=1, ensure_ascii=False))
    print(f"{len(tasks)} flagged questions from {len(papers)} papers -> {W}/pool.tasks.json")


def split():
    """$W/pool.V.json ({"<paper>/<key>": verdict}) -> $W/<paper>/V.json"""
    out = {}
    for pk, v in json.loads((W / "pool.V.json").read_text()).items():
        p, k = pk.split("/")
        out.setdefault(p, {})[k] = v
    for p, v in out.items():
        (W / p / "V.json").write_text(json.dumps(v, indent=1, ensure_ascii=False))
        print(f"{p}: {len(v)} verdicts")


if __name__ == "__main__":
    {"prep": prep, "snap": snap, "apply": apply, "pool": lambda *a: pool(*a), "split": lambda *a: split()}[sys.argv[1]](*sys.argv[2:])
