"""oldpaper.py: JEE Main shift papers built from MathonGo PDFs (2015-2023) -> text + tags + figures, one Haiku agent per paper.

  oldpaper.py prep  <slug>       layout + PDF figure boxes -> $W/<slug>/{tasks.json, geom.json, qNN.ov.png}; $W/tax.md (tag list)
  oldpaper.py merge <slug>       reader parts $W/<slug>/R.*.json -> $W/<slug>/S.json (checked entries), V.tasks.json (flagged only)
  oldpaper.py pool  <slug> ...   flagged questions of several papers -> $W/pool.tasks.json      (recheck agent writes $W/pool.V.json)
  oldpaper.py split              $W/pool.V.json -> $W/<slug>/V.json
  oldpaper.py apply <slug>       S.json (+ V.json verdicts) -> tools/jee_text/jee_main/<slug>.json and exact figure crops; then `python3 tools/jee_text.py apply`

Figure boxes come from the PDF objects (oldgeom.py), the agent only says where each numbered box belongs ({figN} markers).
Run with /Users/HP/Desktop/Question_bank/.venv/bin/python (PyMuPDF). W = /tmp/claude-501/oldpaper.
"""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE))
sys.path.insert(0, str(HERE.parent))
import figtools  # noqa: E402
import jee_text as T  # noqa: E402
import oldgeom as G  # noqa: E402
from figoverlay import overlay  # noqa: E402

REPO = HERE.parent.parent
W = Path("/tmp/claude-501/oldpaper")
SRC = Path("/Users/HP/Desktop/Question_bank/sources/jee")  # git-ignored PDFs live in the main checkout
FIG = re.compile(r"\{fig(\d+)\}")
STOP = {"mathongo", "question", "paper", "previous", "shift", "jee", "main"}


def pdf_of(slug):
    for e in json.loads((REPO / "tools/jee_main_sources.json").read_text())[slug[:4]]:
        if e["date"].replace("-", "") + f"s{e['shift']}" == slug:
            return SRC / e["file"], e.get("src")
    raise SystemExit(f"{slug}: not in tools/jee_main_sources.json")


def paper(slug):
    return json.loads((REPO / "content/pyq/jee_main" / f"{slug}.json").read_text())


def words_of(text):
    return {w for w in re.findall(r"[a-z]{5,}", text.lower()) if w not in STOP}


def tax():
    out = []
    for s in T.TAX["subjects"]:
        if s["id"] not in ("phy", "chem", "math"):
            continue
        out.append(f"## {s['id']}")
        for c in s["chapters"]:
            if "jee_main" in c.get("exams", []) and not c["id"].endswith("-unsorted"):
                out.append(f"- `{c['id']}` ({c['name']}): " + ", ".join(f"`{k}`" for k in c["subtopics"]))
    return "\n".join(out) + "\n"


def prep(slug):
    pdf, src = pdf_of(slug)
    nta = src == "nta"  # raster PDF (a picture per question): no PDF figure objects, the figure boxes come later from figpass.py (grid + ink snap)
    lay = {} if nta else G.layout(slug, str(pdf))
    figs = {} if nta else G.figures(slug, str(pdf), lay)
    d = W / slug
    d.mkdir(parents=True, exist_ok=True)
    (W / "tax.md").write_text(tax())
    tasks, geom = [], {}
    for q in paper(slug)["questions"]:
        k = T.key_of(q)
        n = q["number"]
        boxes = [f for f in figs.get(n, []) if not (f["kind"] == "vec" and (f["box"][2] - f["box"][0] >= 0.85 * lay[n]["w"] or f["box"][3] - f["box"][1] < 40))]
        boxes = [{"id": i, **f} for i, f in enumerate(boxes, 1)]
        scan = REPO / "content/img/jee_main" / slug / f"{k}.png"
        image = str(scan)
        if boxes:
            image = str(d / f"{k}.ov.png")
            overlay(str(scan), image, [b["box"] for b in boxes])
        geom[k] = {"figs": boxes, "words": [] if nta else sorted(words_of(" ".join(w[5] for w in lay[n]["words"]))), "nta": nta}
        tasks.append({"key": k, "number": n, "subject": q["subject"], "type": q["type"], "options": 4 if q["type"] == "mcq" else 0,
                      "image": image, "figs": [{"id": b["id"], "kind": b["kind"]} for b in boxes]})
    (d / "tasks.json").write_text(json.dumps(tasks, indent=1))
    (d / "geom.json").write_text(json.dumps(geom))
    print(f"{slug}: {len(tasks)} questions, {sum(1 for t in tasks if t['figs'])} with figure boxes ({sum(len(t['figs']) for t in tasks)} boxes) -> {d}")


def build(slug, q, e, geom):
    """Raw reader/verifier entry -> (entry for tools/jee_text, problems). {figN} markers name overlay ids; they are renumbered 1.. in order of appearance."""
    probs = []
    boxes = {b["id"]: b for b in geom["figs"]}
    texts = [e.get("stem", "")] + list(e.get("options") or [])
    order = []
    if geom.get("nta"):  # raster paper: markers {fig1}.. in order of appearance, boxes are placeholders until the figure pass (figpass.py) draws them
        n = len(FIG.findall(" ".join(texts)))
        boxes = {i: {"id": i, "kind": "img", "box": [0, 0, 4, 4]} for i in range(1, n + 1)}
    for t in texts:
        for m in FIG.findall(t):
            i = int(m)
            if i not in boxes:
                probs.append(f"marker {{fig{i}}} but no box {i}")
            elif i in order:
                probs.append(f"marker {{fig{i}}} used twice")
            else:
                order.append(i)
    if any("{missing}" in t for t in texts):
        probs.append("a drawing has no box ({missing})")
    for b in geom["figs"]:
        if b["kind"] == "img" and b["id"] not in order:
            probs.append(f"image box {b['id']} not used in the text")
        if b["kind"] == "vec" and b["id"] in order:
            probs.append(f"box {b['id']} is a vector drawing: check that its labels are inside")
    num = {i: n for n, i in enumerate(order, 1)}
    sub = lambda s: FIG.sub(lambda m: "{fig%d}" % num[int(m.group(1))] if int(m.group(1)) in num else m.group(0), s)
    entry = {"subject": q["subject"], "chapter": e.get("chapter"), "subtopic": e.get("subtopic"), "stem": sub(e.get("stem", "")),
             "figs": [[max(0, v - 2) if j < 2 else v + 2 for j, v in enumerate(boxes[i]["box"])] for i in order if i in boxes]}
    if q["type"] == "mcq":
        entry["options"] = [sub(o) for o in e.get("options") or []]
    probs += T.check_entry(q, entry)
    strs = [entry["stem"]] + list(entry.get("options") or [])
    probs += [f"LaTeX: {r['error']}" for r in T.norm(strs) if r["error"]]
    if e.get("unsure"):
        probs.append("reader unsure: " + "; ".join(e["unsure"])[:150])
    mine = re.sub(r"[^a-z]", "", " ".join(strs).lower())
    miss = [w for w in geom["words"] if w not in mine and not any(w in x for x in [mine])]
    if len(miss) >= 2 and len(miss) >= 0.2 * max(1, len(geom["words"])):
        probs.append("words of the PDF text layer missing from the transcription: " + " ".join(miss[:8]))
    return entry, probs


def merge(slug):
    d = W / slug
    geom = json.loads((d / "geom.json").read_text())
    qs = {T.key_of(q): q for q in paper(slug)["questions"]}
    R = {}
    for f in sorted(d.glob("R.*.json")):
        R.update(json.loads(f.read_text()))
    S, vt = {}, []
    for k, q in qs.items():
        if k not in R:
            S[k] = {"problems": ["not transcribed"]}
        else:
            entry, pr = build(slug, q, R[k], geom[k])
            S[k] = {"entry": entry, "problems": pr, "raw": R[k]}
        if S[k]["problems"]:
            tk = {"paper": slug, "key": k, "image": str(d / f"{k}.ov.png") if geom[k]["figs"] else str(REPO / "content/img/jee_main" / slug / f"{k}.png"),
                  "type": q["type"], "subject": q["subject"], "figs": [{"id": b["id"], "kind": b["kind"]} for b in geom[k]["figs"]],
                  "stem": R.get(k, {}).get("stem"), "options": R.get(k, {}).get("options"), "chapter": R.get(k, {}).get("chapter"),
                  "subtopic": R.get(k, {}).get("subtopic"), "problems": S[k]["problems"]}
            vt.append(tk)
    (d / "S.json").write_text(json.dumps(S, indent=1, ensure_ascii=False))
    (d / "V.tasks.json").write_text(json.dumps(vt, indent=1, ensure_ascii=False))
    print(f"{slug}: {len(R)}/{len(qs)} transcribed, {len(vt)} flagged")


def pool(*slugs):
    """Flagged questions of several papers in chunks of 20 (one recheck agent each): $W/pool.<n>.tasks.json -> agent writes $W/pool.<n>.V.json."""
    tasks = [t for s in slugs for t in json.loads((W / s / "V.tasks.json").read_text())]
    first = 1 + max([int(f.name.split(".")[1]) for f in W.glob("pool.*.tasks.json")] or [0])  # earlier chunks stay: their agents may still be running
    for n, i in enumerate(range(0, len(tasks), 20), first):
        (W / f"pool.{n}.tasks.json").write_text(json.dumps(tasks[i:i + 20], indent=1, ensure_ascii=False))
    print(f"{len(tasks)} flagged questions from {len(slugs)} papers -> chunks {first}..{first + -(-len(tasks) // 20) - 1} ({W}/pool.<n>.tasks.json)")


def split():
    """$W/pool.<n>.V.json ({"<paper>/<key>": verdict}) -> $W/<paper>/V.json (merged with verdicts already there)."""
    out = {}
    for f in sorted(W.glob("pool.*.V.json")):
        for pk, v in json.loads(f.read_text()).items():
            s, k = pk.split("/")
            out.setdefault(s, {})[k] = v
    for s, v in out.items():
        cur = json.loads((W / s / "V.json").read_text()) if (W / s / "V.json").exists() else {}
        cur.update(v)
        (W / s / "V.json").write_text(json.dumps(cur, indent=1, ensure_ascii=False))
        print(f"{s}: {len(v)} verdicts")


def apply(slug):
    d = W / slug
    geom = json.loads((d / "geom.json").read_text())
    S = json.loads((d / "S.json").read_text())
    V = json.loads((d / "V.json").read_text()) if (d / "V.json").exists() else {}
    qs = {T.key_of(q): q for q in paper(slug)["questions"]}
    out_f = REPO / "tools/jee_text/jee_main" / f"{slug}.json"
    ent = json.loads(out_f.read_text()) if out_f.exists() else {}
    done = left = 0
    imgdir = REPO / "content/img/jee_main" / slug
    for k, s in S.items():
        entry, pr = s.get("entry"), s["problems"]
        v = V.get(k)
        if pr:
            if v is None:
                left += 1
                continue
            if v.get("ok") is not True:  # verifier's corrected fields over the reader's raw entry
                raw = {**s.get("raw", {}), **{f: v[f] for f in ("stem", "options", "chapter", "subtopic") if f in v}}
                entry, pr = build(slug, qs[k], raw, geom[k])
                if "unsure" in raw:
                    pr = [p for p in pr if not p.startswith("reader unsure")]
                pr = [p for p in pr if not p.startswith("words of the PDF")]  # the verifier looked at the image
            else:
                pr = [p for p in pr if p.startswith(("LaTeX", "unknown", "empty", "marker", "a drawing"))]
            if pr:
                print(f"{slug} {k}: NOT applied: {pr}")
                left += 1
                continue
        e = {**entry, "boxes_checked": True, "tagged_by": "haiku"}
        ent[k] = e
        for old in imgdir.glob(f"{k}-f*.png"):
            old.unlink()
        for i, b in enumerate(e["figs"], 1):
            figtools.cut(str(imgdir / f"{k}.png"), b, str(imgdir / f"{k}-f{i}.png"))
        done += 1
    out_f.write_text(json.dumps(dict(sorted(ent.items())), indent=1, ensure_ascii=False) + "\n")
    print(f"{slug}: {done} applied, {left} left")


if __name__ == "__main__":
    {"prep": prep, "merge": merge, "pool": pool, "split": lambda: split(), "apply": apply}[sys.argv[1]](*sys.argv[2:])
