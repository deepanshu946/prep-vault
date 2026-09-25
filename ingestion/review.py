"""Human review of PaddleOCR text + figures for image-only JEE papers (questions shown as `![Qn](img/..)` on the site).

    python -m ingestion review prep jee_main/20240127s1       PaddleOCR reads every image-only question -> data/review/<exam>-<paper>/
    python tools/figmark.py --root data/review                 review site: skim the text, draw figure boxes, Approve / Reject
    python -m ingestion review finalize jee_main/20240127s1    approved -> tools/jee_text/<exam>/<paper>.json + content (crops cut, text shown);
                                                               rejected -> data/review/rejects.jsonl (bundled later for a stronger reader)

Text is stored untagged (chapter stays jee-unsorted, paper stays mock-only) until a tagging step runs.
"""
import html, json, re, subprocess, sys
from pathlib import Path

from . import gemini as G

REPO = Path(__file__).resolve().parent.parent
CONTENT = REPO / "content"
REVIEW = REPO / "data" / "review"
sys.path.insert(0, str(REPO / "tools"))
import jee_text as J  # noqa: E402  (check_entry, apply, key_of, scan_of, paper_file)

IMG_ONLY = re.compile(r"^!\[[^\]]*\]\(img/[^)]*\)\s*$")
FIGWORDS = re.compile(r"\b(figure|fig\.|diagram|graph|circuit|shown|arrangement|set ?up|as under)\b", re.I)


def _split(paper_id):
    exam, paper = paper_id.split("/")
    return exam, paper, REVIEW / f"{exam}-{paper}"


def todo(doc):
    return [q for q in doc["questions"] if not q.get("retired") and IMG_ONLY.match((q.get("stem") or "").strip())]


def render(entries):
    r = subprocess.run(["node", str(REPO / "tools" / "render_md.mjs")], input=json.dumps(entries), capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def card(r):
    o = "".join(f'<div class="opt"><b>({i + 1})</b><div>{h}</div></div>' for i, h in enumerate(r["options"]))
    return f'<div class="qcard">{r["stem"]}<div class="opts">{o}</div></div>'


def prep(paper_id):
    exam, paper, d = _split(paper_id)
    doc = json.loads(J.paper_file(exam, paper).read_text())
    qs = todo(doc)
    if not qs:
        return print(f"{paper_id}: no image-only questions")
    (d / "images").mkdir(parents=True, exist_ok=True)
    items = []
    for q in qs:
        k = J.key_of(q)
        link = d / "images" / f"{k}.png"
        if not link.exists():
            link.symlink_to(CONTENT / J.scan_of(q))
        items.append((k, link))
    reads = G.read_local(items, d / "read", "paddle")  # resumable; {k: {stem, options}}
    raw = json.loads((d / "read" / "paddle.json").read_text())
    strings = [s for k, _ in items for s in [reads[k]["stem"]] + reads[k]["options"]]
    norm = iter(G.norm(strings))  # None = KaTeX cannot render it
    rendered = render({k: reads[k] for k, _ in items})
    results = {}
    for q in qs:
        k = J.key_of(q)
        e, n = reads[k], len(q.get("options") or [])
        fails = sum(next(norm) is None for _ in range(1 + len(e["options"])))
        flags = []
        if q["type"] in ("mcq", "msq") and len(e["options"]) != n:
            flags.append(f"read {len(e['options'])} options, the paper has {n}")
        if q["type"] == "nat" and e["options"]:
            flags.append("numerical question but options were read")
        if not e["stem"].strip():
            flags.append("empty stem")
        if fails:
            flags.append("LaTeX does not render")
        empty = [i + 1 for i, o in enumerate(e["options"]) if not o.strip()]
        if empty:
            flags.append(f"empty option(s) {empty}: picture options?")
        ans = q.get("answer")
        key = "no key" if ans is None else ("option " + ", ".join(f"({a + 1})" for a in (ans if isinstance(ans, list) else [ans]))) if q["type"] != "nat" else f"answer {ans}"
        results[k] = {"panels": [
            {"title": "How it will look on the website (final text, after the \\( \\) → $ $ fix)", "kind": "html", "body": card(rendered[k])},
            {"title": f"Answer on the site (MathonGo key): {key}", "kind": "text", "body": f"{q['type']} · {q.get('section')} · marks {q.get('marks')}"},
            {"title": f"PaddleOCR-VL raw output ({raw[k]['sec']} s)", "kind": "text", "body": raw[k]["raw"], "open": False}],
            "flags": flags, "meta": {"type": q["type"], "options": n, "figwords": bool(FIGWORDS.search(e["stem"]))}}
    (d / "results.json").write_text(json.dumps(results, ensure_ascii=False))
    (d / "paper.json").write_text(json.dumps({"id": paper_id, "label": doc["meta"].get("source", paper_id), "count": len(qs), "options": max([len(q.get('options') or []) for q in qs] + [4])}))
    print(f"{paper_id}: {len(qs)} questions read -> {d}; {sum(bool(r['flags']) for r in results.values())} flagged")


def build_entry(read, boxes, q):
    """Paddle text + hand-drawn boxes -> a tools/jee_text entry ({figK} placeholders: end of stem, or the whole option)."""
    stem, opts, figs = read["stem"], list(read["options"]), []
    if q["type"] in ("mcq", "msq"):
        opts += [""] * (len(q["options"]) - len(opts))
    for b in boxes:
        figs.append(b["box"])
        if b["part"] == "stem":
            stem += f"\n\n{{fig{len(figs)}}}"
        else:
            i = int(b["part"].split(":")[1]) - 1
            if i < len(opts):
                opts[i] = f"{{fig{len(figs)}}}"
    e = {"stem": stem, "options": opts if q["type"] in ("mcq", "msq") else [], "figs": figs}
    return e


def finalize(paper_id):
    exam, paper, d = _split(paper_id)
    st = json.loads((d / "marks.json").read_text()) if (d / "marks.json").exists() else {}
    status, marks = st.get("status", {}), st.get("marks", {})
    reads = {k: G.paddle_entry(v["raw"]) for k, v in json.loads((d / "read" / "paddle.json").read_text()).items()}
    doc = json.loads(J.paper_file(exam, paper).read_text())
    byk = {J.key_of(q): q for q in doc["questions"]}
    tf = J.TEXT / exam / f"{paper}.json"
    entries = json.loads(tf.read_text()) if tf.exists() else {}
    written, problems, rejected = [], {}, []
    for k, s in status.items():
        if s == "rejected":
            rejected.append(k)
        elif s == "approved":
            e = build_entry(reads[k], marks.get(k, []), byk[k])
            errs = J.check_entry(byk[k], e) + [f"option {i + 1} is empty" for i, o in enumerate(e["options"]) if not o.strip()]
            if errs:
                problems[k] = errs
            else:
                entries[k] = e
                written.append(k)
    if written:
        tf.parent.mkdir(parents=True, exist_ok=True)
        tf.write_text(json.dumps(entries, indent=1, ensure_ascii=False))
        J.apply(verbose=True)
        after = {J.key_of(q): q for q in json.loads(J.paper_file(exam, paper).read_text())["questions"]}
        for k in [k for k in written if IMG_ONLY.match((after[k].get("stem") or "").strip())]:  # apply leaves a question as its image when a crop fails
            problems[k] = ["a figure box has no ink in it (or is outside the image), so the question was left as its image: redraw the box"]
            written.remove(k)
            del entries[k]
            tf.write_text(json.dumps(entries, indent=1, ensure_ascii=False))
    rj = REVIEW / "rejects.jsonl"
    seen = {(r["paper"], r["key"]) for r in map(json.loads, rj.read_text().splitlines())} if rj.exists() else set()
    with rj.open("a") as f:
        for k in rejected:
            if (paper_id, k) not in seen:
                f.write(json.dumps({"paper": paper_id, "key": k, "image": str(CONTENT / J.scan_of(byk[k])), "paddle": json.loads((d / "read" / "paddle.json").read_text())[k]["raw"]}, ensure_ascii=False) + "\n")
    out = {"written": len(written), "rejected": len(rejected), "problems": problems, "pending": len([k for k in reads if k not in status])}
    print(json.dumps(out, ensure_ascii=False))
    return out
