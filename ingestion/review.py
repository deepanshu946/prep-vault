"""Human review of PaddleOCR text + figures for image-only JEE papers (questions shown as `![Qn](img/..)` on the site).

    python -m ingestion review prep jee_main/20240127s1       PaddleOCR reads every image-only question -> data/review/<exam>-<paper>/
    python tools/figmark.py --root data/review                 review site: skim the text, draw figure boxes, Approve / Reject
    python -m ingestion review finalize jee_main/20240127s1    approved -> tools/jee_text/<exam>/<paper>.json + content (crops cut, text shown);
                                                               rejected -> data/review/rejects.jsonl (bundled later for a stronger reader)

Text is stored untagged (chapter stays jee-unsorted, paper stays mock-only) until a tagging step runs.
"""
import contextlib, fcntl, functools, html, json, re, subprocess, sys
from pathlib import Path

from . import gemini as G
from .paddle_clean import drop_tables, loop_at

REPO = Path(__file__).resolve().parent.parent
CONTENT = REPO / "content"
REVIEW = REPO / "data" / "review"
sys.path.insert(0, str(REPO / "tools"))
import jee_text as J  # noqa: E402  (check_entry, apply, key_of, scan_of, paper_file)

IMG_ONLY = re.compile(r"^!\[[^\]]*\]\(img/[^)]*\)\s*$")
FIGWORDS = re.compile(r"\b(figure|fig\.|diagram|graph|circuit|shown|arrangement|set ?up|as under)\b", re.I)


def labels_of(exam):
    """Option labels printed in the question images: JEE Main (1)-(4), JEE Advanced/IIT JAM/GATE (A)-(D)."""
    return "ABCD" if exam == "jee_adv" or exam.startswith(("jam_", "gate_")) else "1234." if exam == "cat" else "1234"  # "1234.": CAT prints "1. text" (no brackets)


def locked(fn):
    """One writer at a time for tools/jee_text + content (Finalize on the site, resolve, tagging in the conveyor)."""
    @functools.wraps(fn)
    def wrapper(*a, **kw):
        REVIEW.mkdir(parents=True, exist_ok=True)
        with (REVIEW / ".lock").open("w") as f:
            fcntl.flock(f, fcntl.LOCK_EX)
            return fn(*a, **kw)
    return wrapper


def _split(paper_id):
    exam, paper = paper_id.split("/")
    return exam, paper, REVIEW / f"{exam}-{paper}"


def todo(doc):
    return [q for q in doc["questions"] if not q.get("retired") and IMG_ONLY.match((q.get("stem") or "").strip())]


def render(entries):
    r = subprocess.run(["node", str(REPO / "tools" / "render_md.mjs")], input=json.dumps(entries), capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def card(r, labels="1234"):
    o = "".join(f'<div class="opt"><b>({labels[i] if i < len(labels) else i + 1})</b><div>{h}</div></div>' for i, h in enumerate(r["options"]))
    return f'<div class="qcard">{r["stem"]}<div class="opts">{o}</div></div>'


def preset_tags(exam, paper):
    """CAT: tags decided in advance (tools/cat_tags_build.py -> tools/cat_tags/<paper>.json). They are attached when a question's reviewed text is stored, so tags and text arrive together."""
    f = REPO / "tools" / "cat_tags" / f"{paper}.json"
    return json.loads(f.read_text()) if exam == "cat" and f.exists() else {}


def kinds_of(qs, exam):
    """{key: {"split": paddle_entry kwargs}}. CAT only: a numerical question has no options (its numbered facts stay in the stem); an MCQ has exactly as many as the paper says.
    Other exams keep the old behaviour (last run of markers)."""
    if exam != "cat":
        return {J.key_of(q): {"split": {}} for q in qs}
    return {J.key_of(q): {"split": {"split": q["type"] != "nat", "n": len(q.get("options") or []) or None}} for q in qs}


def seed_layer(paper, d, keys):
    """CAT: the response sheet's own text layer is exact for questions without math images/figures/tables (tools/cat.py writes tools/cat_layer/<paper>.json):
    store it as the 'read' so only the other questions go to PaddleOCR."""
    f = REPO / "tools" / "cat_layer" / f"{paper}.json"
    if not f.exists():
        return
    pj = d / "read" / "paddle.json"
    done = json.loads(pj.read_text()) if pj.exists() else {}
    for k, t in json.loads(f.read_text()).items():
        if k in keys and not done.get(k, {}).get("layer"):  # exact sheet text replaces an earlier OCR read (kept as "ocr" for comparison)
            done[k] = {"raw": t, "sec": 0, "layer": True, **({"ocr": done[k]["raw"]} if k in done else {})}
    mf0 = f.with_suffix(".manual.json")  # questions PaddleOCR could not read: transcribed from the image by Claude (the reviewer is told to check them)
    if mf0.exists():
        for k, t in json.loads(mf0.read_text()).items():
            if k in keys and not done.get(k, {}).get("layer"):
                done[k] = {"raw": t, "sec": 0, "manual": True, **({"ocr": done[k]["raw"]} if k in done and not done[k].get("manual") else {})}
    pj.parent.mkdir(parents=True, exist_ok=True)
    pj.write_text(json.dumps(done, ensure_ascii=False, indent=1))
    ff, mf = f.with_suffix(".figs.json"), d / "marks.json"
    if ff.exists() and not mf.exists():  # suggested chart/table boxes: a starting point for the reviewer (never overwrites marks already made)
        mf.write_text(json.dumps({"marks": {k: [{"box": b, "part": "stem"} for b in v] for k, v in json.loads(ff.read_text()).items() if k in keys}, "status": {}, "edits": {}}))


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
    labels = labels_of(exam)
    if exam == "cat":
        seed_layer(paper, d, {k for k, _ in items})
    reads = G.read_local(items, d / "read", "paddle", labels)  # resumable; {k: {stem, options}}
    raw = json.loads((d / "read" / "paddle.json").read_text())
    kinds = kinds_of(qs, exam)
    reads = {k: G.paddle_entry(raw[k]["raw"], labels, layer=raw[k].get("layer", False), **kinds[k]["split"]) for k in reads}
    strings = [s for k, _ in items for s in [reads[k]["stem"]] + reads[k]["options"]]
    norm = iter(G.norm(strings))  # None = KaTeX cannot render it
    rendered = render({k: reads[k] for k, _ in items})
    results = {}
    mfile = d / "marks.json"
    seeded = json.loads(mfile.read_text()).get("marks", {}) if mfile.exists() else {}
    cf = REPO / "tools" / "cat_layer" / f"{paper}.checked.json"  # CAT: questions whose flags were checked by hand against the sheet image (nothing left to review there)
    checked = set(json.loads(cf.read_text())) if exam == "cat" and cf.exists() else set()
    for q in qs:
        k = J.key_of(q)
        e, n = reads[k], len(q.get("options") or [])
        fails = sum(next(norm) is None for _ in range(1 + len(e["options"])))
        flags = []
        if raw[k].get("layer"):
            fails = 0  # exact sheet text: its "$" are currency signs, the LaTeX checker would misread them
        if raw[k].get("manual"):
            flags.append("PaddleOCR could not read this one: transcribed by Claude from the image, check it against the image")
        if q["type"] in ("mcq", "msq") and len(e["options"]) != n:
            flags.append(f"read {len(e['options'])} options, the paper has {n}")
        if q["type"] == "nat" and e["options"]:
            flags.append("numerical question but options were read")
        if not e["stem"].strip():
            flags.append("empty stem")
        if fails:
            flags.append("LaTeX does not render")
        if raw[k].get("looped") or loop_at(raw[k]["raw"]) is not None:
            flags.append("the reader repeated itself over a figure: text cut there, check the rest against the image")
        if drop_tables(raw[k]["raw"])[1]:
            flags.append("table in the image: not kept as text, draw a figure box around it")
        flat = [re.sub(r"\s+", "", o) for o in e["options"] if o.strip()]
        if len(flat) != len(set(flat)):
            flags.append("two options were read identically: an overbar, hat or subscript may be lost, check the image")
        empty = [i + 1 for i, o in enumerate(e["options"]) if not o.strip()]
        if empty:
            flags.append(f"empty option(s) {empty}: picture options?")
        flags = [x for x in flags if not (x.startswith("table in the image") and k in seeded)]  # a table box was pre-filled from the sheet
        if k in checked:
            flags = []
        ans = q.get("answer")
        key = "no key" if ans is None else ("option " + ", ".join(f"({labels[a]})" for a in (ans if isinstance(ans, list) else [ans]))) if q["type"] != "nat" else \
            (f"answer {ans['min']} to {ans['max']}" if isinstance(ans, dict) else f"answer {ans}")
        results[k] = {"panels": [
            {"title": "How it will look on the website (final text, after the \\( \\) → $ $ fix)", "kind": "html", "body": card(rendered[k], labels)},
            {"title": f"Answer on the site ({'official final key' if exam == 'jee_adv' or exam.startswith('jam_') else 'official key printed in the response sheet' if exam == 'cat' else 'MathonGo key'}): {key}", "kind": "text", "body": f"{q['type']} · {q.get('section')} · marks {q.get('marks')}"},
            {"title": "Text layer of the response sheet (exact, no OCR)" if raw[k].get("layer") else "Transcribed by Claude from the image (checked against the image)" if raw[k].get("manual") and k in checked else "Transcribed by Claude from the image (check it)" if raw[k].get("manual") else f"PaddleOCR-VL raw output ({raw[k]['sec']} s)", "kind": "text", "body": raw[k]["raw"], "open": False}],
            "flags": flags, "meta": {"type": q["type"], "options": n, "figwords": bool(FIGWORDS.search(e["stem"]))}}
    (d / "results.json").write_text(json.dumps(results, ensure_ascii=False))
    (d / "paper.json").write_text(json.dumps({"id": paper_id, "label": doc["meta"].get("source", paper_id), "count": len(qs), "options": max([len(q.get('options') or []) for q in qs] + [4]), "labels": labels, "kinds": {k: v["split"] for k, v in kinds.items()}}))
    print(f"{paper_id}: {len(qs)} questions read -> {d}; {sum(bool(r['flags']) for r in results.values())} flagged")


def build_entry(read, boxes, q):
    """Paddle text + hand-drawn boxes -> a tools/jee_text entry ({figK} placeholders: end of stem, or the whole option)."""
    stem, opts, figs = read["stem"], list(read["options"]), []
    if q["type"] in ("mcq", "msq"):
        opts += [""] * (len(q["options"]) - len(opts))
    for b in boxes:
        figs.append(b["box"])
        if b["part"] == "stem":
            if f"{{fig{len(figs)}}}" not in stem:  # CAT layer text already holds the placeholder where the chart/table sits
                stem += f"\n\n{{fig{len(figs)}}}"
        else:
            i = int(b["part"].split(":")[1]) - 1
            if i < len(opts):
                opts[i] = f"{{fig{len(figs)}}}"
    e = {"stem": stem, "options": opts if q["type"] in ("mcq", "msq") else [], "figs": figs, **({"boxes_checked": True} if figs else {})}  # the reviewer drew these boxes
    labels = [str(b.get("label") or "").strip() for b in boxes]  # caption typed under the box on the review site: shown below the cropped image
    if any(labels):
        e["fig_labels"] = labels
    return e


def _store(exam, paper, entries, keys):
    """Write tools/jee_text entries, merge them into content (jee_text.apply cuts the crops) and check they landed.
    apply() leaves a question as its image when a crop fails, so a stem that is still an image = failure. -> {key: [errors]}"""
    if not keys:
        return {}
    tf = J.TEXT / exam / f"{paper}.json"
    tf.parent.mkdir(parents=True, exist_ok=True)
    tf.write_text(json.dumps(entries, indent=1, ensure_ascii=False))
    J.apply(verbose=True)
    after = {J.key_of(q): q for q in json.loads(J.paper_file(exam, paper).read_text())["questions"]}
    failed = {k: ["a figure box has no ink in it (or is outside the image), so the question was left as its image: redraw the box"]
              for k in keys if IMG_ONLY.match((after[k].get("stem") or "").strip())}
    for k in failed:
        del entries[k]
    if failed:
        tf.write_text(json.dumps(entries, indent=1, ensure_ascii=False))
    return failed


@locked
def resolve(path):
    """Questions rejected in review that a stronger reader (Claude) transcribed by hand.
    FILE = {"jee_main/20240127s1": {"q13": {"stem": "...", "options": [...], "figs": [[x0, y0, x1, y1]], "fig_labels": ["caption under the figure"]}}}
    Same checks and storage as approved questions (+ every string must render in KaTeX); resolved keys leave rejects.jsonl for rejects.done.jsonl."""
    data = json.loads(Path(path).read_text())
    rj, done = REVIEW / "rejects.jsonl", REVIEW / "rejects.done.jsonl"
    report = {}
    for pid, new in data.items():
        exam, paper, _ = _split(pid)
        byk = {J.key_of(q): q for q in json.loads(J.paper_file(exam, paper).read_text())["questions"]}
        tf = J.TEXT / exam / f"{paper}.json"
        entries = json.loads(tf.read_text()) if tf.exists() else {}
        problems, ok = {}, []
        preset = preset_tags(exam, paper)
        for k, e in new.items():
            e = {"stem": e["stem"], "options": e.get("options", []), "figs": e.get("figs", []), **({"boxes_checked": True} if e.get("figs") else {}), **({"fig_labels": e["fig_labels"]} if e.get("fig_labels") else {})}
            errs = J.check_entry(byk[k], e) + [f"option {i + 1} is empty" for i, o in enumerate(e["options"]) if not o.strip()]
            errs += ["LaTeX does not render" for x in G.norm([e["stem"]] + e["options"]) if x is None][:1]
            if errs:
                problems[k] = errs
            else:
                keep = {x: entries[k][x] for x in ("subject", "chapter", "subtopic", "tagged_by") if k in entries and entries[k].get(x)}  # a text fix keeps the tag
                entries[k] = {**keep, **e}
                if k in preset and not keep.get("chapter"):
                    entries[k].update({**preset[k], "tagged_by": "claude"})
                ok.append(k)
        problems.update(_store(exam, paper, entries, ok))
        ok = [k for k in ok if k not in problems]
        report[pid] = {"stored": ok, "problems": problems}
        if ok and rj.exists():
            lines = [json.loads(l) for l in rj.read_text().splitlines()]
            keep = [r for r in lines if not (r["paper"] == pid and r["key"] in ok)]
            with done.open("a") as f:
                f.writelines(json.dumps(r, ensure_ascii=False) + "\n" for r in lines if r not in keep)
            rj.write_text("".join(json.dumps(r, ensure_ascii=False) + "\n" for r in keep))
    print(json.dumps(report, ensure_ascii=False))
    return report


@locked
def finalize(paper_id):
    exam, paper, d = _split(paper_id)
    st = json.loads((d / "marks.json").read_text()) if (d / "marks.json").exists() else {}
    status, marks, edits = st.get("status", {}), st.get("marks", {}), st.get("edits", {})
    doc = json.loads(J.paper_file(exam, paper).read_text())
    byk = {J.key_of(q): q for q in doc["questions"]}
    kinds = kinds_of(doc["questions"], exam)
    praw = json.loads((d / "read" / "paddle.json").read_text())
    layer_keys = {k for k, v in praw.items() if v.get("layer")}
    reads = {k: G.paddle_entry(v["raw"], labels_of(exam), layer=v.get("layer", False), **kinds[k]["split"]) for k, v in praw.items()}
    for k, e in edits.items():  # text the reviewer edited on the site replaces what the reader extracted
        reads[k] = {"stem": e["stem"], "options": [o for o in e["options"]]}
    tf = J.TEXT / exam / f"{paper}.json"
    entries = json.loads(tf.read_text()) if tf.exists() else {}
    written, problems, rejected = [], {}, []
    preset = preset_tags(exam, paper)
    for k, s in status.items():
        if s == "rejected":
            rejected.append(k)
        elif s == "approved":
            e = build_entry(reads[k], marks.get(k, []), byk[k])
            if layer_keys and k in layer_keys and not e.get("figs"):
                e["no_figure"] = True  # exact sheet text of a question with no image/figure/table (tools/cat.py layer_text): a word like "figure" in a passage is no figure
            errs = J.check_entry(byk[k], e) + [f"option {i + 1} is empty" for i, o in enumerate(e["options"]) if not o.strip()]
            if k in edits and any(x is None for x in G.norm([e["stem"]] + e["options"])):
                errs.append("the edited text has LaTeX that does not render")
            if errs:
                problems[k] = errs
            else:
                keep = {x: entries[k][x] for x in ("subject", "chapter", "subtopic", "tagged_by") if k in entries and entries[k].get(x)}  # a re-Finalize (e.g. to see another question's error) must not drop an already-tagged question's tag
                entries[k] = {**keep, **e}
                if k in preset and not keep.get("chapter"):
                    entries[k].update({**preset[k], "tagged_by": "claude"})
                written.append(k)
    for k, errs in _store(exam, paper, entries, written).items():
        problems[k] = errs
        written.remove(k)
    rj = REVIEW / "rejects.jsonl"
    dn = REVIEW / "rejects.done.jsonl"
    seen = {(r["paper"], r["key"]) for f_ in (rj, dn) if f_.exists() for r in map(json.loads, f_.read_text().splitlines())}
    with rj.open("a") as f:
        for k in rejected:
            if (paper_id, k) not in seen:
                f.write(json.dumps({"paper": paper_id, "key": k, "image": str(CONTENT / J.scan_of(byk[k])), "paddle": json.loads((d / "read" / "paddle.json").read_text())[k]["raw"]}, ensure_ascii=False) + "\n")
    out = {"written": len(written), "rejected": len(rejected), "problems": problems, "pending": len([k for k in reads if k not in status])}
    print(json.dumps(out, ensure_ascii=False))
    return out
