#!/usr/bin/env python3
"""JEE papers are built as one image per question (tools/jee_main.py, jee_nta.py, jee_adv.py). This turns them into text.

Source of truth: tools/jee_text/<exam>/<paper>.json, one entry per question, keyed by the id suffix ("q17" of
jee_adv-2026p1-q17; JEE Advanced restarts the printed number in each subject):
  {"subject": "phy", "chapter": "kinematics", "subtopic": "relative-motion",
   "stem": "markdown + $LaTeX$, may contain {fig1}", "options": ["...", "{fig2}", ...],   # mcq/msq only
   "figs": [[x0, y0, x1, y1], ...],                                                      # boxes in the question image, px
   "boxes_checked": true,                                                                # boxes drawn/checked by a person (review site): not held back as "figure boxes unverified"
   "fig_labels": ["Fig. 1: P-V diagram", ""]}   # optional, one per box: caption shown right below the cropped image on the site ("" = none)
Each entry comes from two independent readings of the question image that agree after KaTeX normalisation
(`compare`), with every disagreement settled by a third look. `apply` merges the entries into content/pyq/<exam>/<paper>.json
(run by build_all.py after the builders, so rebuilding a paper keeps its text): stem, options, tags, figure crops
img/<exam>/<paper>/qNN-fK.png ({figK} becomes an inline image, unreferenced figures go to `images`), and `scan`: the
original image, kept for review. A paper becomes practice-ready (meta.practice) once every question has text.

  python3 tools/jee_text.py todo <exam> <paper>            questions + image sizes, for the readers
  python3 tools/jee_text.py compare <exam> <paper> A B     A, B: reader outputs -> agreed entries + disagreements
  python3 tools/jee_text.py peek <image> x0 y0 x1 y1 <out.png>   crop a figure box to check it
  python3 tools/jee_text.py apply                          merge every tools/jee_text file into content
Standard library + node (tools/katex_norm.mjs).
"""
import json, re, struct, subprocess, sys, zlib
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CONTENT = REPO / "content"
TEXT = REPO / "tools/jee_text"
TAX = json.loads((CONTENT / "taxonomy.json").read_text())
TREE = {s["id"]: {c["id"]: set(c["subtopics"]) for c in s["chapters"] if not c["id"].endswith("-unsorted")} for s in TAX["subjects"]}


def unsorted(exam):
    """Placeholder chapter of questions that have text but no tag yet."""
    if exam.startswith("jam_"):
        return "jam-unsorted"
    if exam in ("jee_main", "jee_adv"):
        return "jee-unsorted"
    return f"{exam}-unsorted"  # one exam, one placeholder chapter (e.g. gate_cs -> gate_cs-unsorted)
FIG = re.compile(r"\{fig(\d+)\}")
_P = REPO / "tools/jee_transcribe/figs_pending.json"
PENDING = set(json.loads(_P.read_text())["papers"]) if _P.exists() else set()
PAD = 4
IMAGE_FIGURES = {"jee_main", "jee_adv"}  # JEE questions with a drawing are shown as the original image (see apply)


# ---------------------------------------------------------------- png (8-bit RGB/RGBA, non-interlaced: what the builders write)
def read_png(path):
    data = Path(path).read_bytes()
    pos, idat, w = 8, b"", 0
    while pos < len(data):
        n, = struct.unpack(">I", data[pos:pos + 4])
        typ, body = data[pos + 4:pos + 8], data[pos + 8:pos + 8 + n]
        if typ == b"IHDR":
            w, h, depth, ctype, _, _, inter = struct.unpack(">IIBBBBB", body)
            assert depth == 8 and ctype in (2, 6) and not inter, f"{path}: unsupported png"
            bpp = 3 if ctype == 2 else 4
        elif typ == b"IDAT":
            idat += body
        pos += 12 + n
    raw, stride, rows, prev = zlib.decompress(idat), w * bpp, [], bytearray(w * bpp)
    for y in range(h):
        f, line = raw[y * (stride + 1)], bytearray(raw[y * (stride + 1) + 1:(y + 1) * (stride + 1)])
        for i in range(stride):
            a = line[i - bpp] if i >= bpp else 0
            b, c = prev[i], prev[i - bpp] if i >= bpp else 0
            if f == 1: line[i] = (line[i] + a) & 255
            elif f == 2: line[i] = (line[i] + b) & 255
            elif f == 3: line[i] = (line[i] + (a + b) // 2) & 255
            elif f == 4:
                p = a + b - c
                pa, pb, pc = abs(p - a), abs(p - b), abs(p - c)
                line[i] = (line[i] + (a if pa <= pb and pa <= pc else b if pb <= pc else c)) & 255
        rows.append(bytes(line) if bpp == 3 else bytes(v for i, v in enumerate(line) if i % 4 != 3))
        prev = line
    return w, h, rows


def write_png(path, rows, width):
    raw = b"".join(b"\x00" + r for r in rows)
    chunk = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    Path(path).write_bytes(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", width, len(rows), 8, 2, 0, 0, 0))
                           + chunk(b"IDAT", zlib.compress(raw, 9)) + chunk(b"IEND", b""))


NEUTRAL_WM = set()  # ponytail: per-paper grey-watermark whitening (IIT Madras 2024) is superseded by tools/flatfield.py; kept as an option


COLOR_WM = set()  # ponytail: whitening every saturated pixel removes the red/yellow IIT Guwahati 2023 bands but also breaks figure lines that cross them (tested on PH 2023): left empty


def dewatermark(rows, neutral=False, color=False):
    """IIT JAM page watermarks are pale and TINTED (lavender, cyan): whiten pale tinted pixels. Dark ink and neutral greys (light fills in diagrams) stay."""
    out = []
    for r in rows:
        b = bytearray(r)
        for i in range(0, len(b) - 2, 3):
            lo, hi = min(b[i:i + 3]), max(b[i:i + 3])
            if (lo >= 185 and hi - lo >= 10) or (neutral and hi == lo and 205 <= lo <= 235) or (color and hi - lo >= 30):
                b[i] = b[i + 1] = b[i + 2] = 255
        out.append(bytes(b))
    return out


def crop(img, box, dest, clean=False, neutral=False, color=False):
    """Crop box (clamped, padded) and trim white margins. clean: whiten the pale tinted page watermark (IIT JAM)."""
    w, h, rows = img
    x0, y0, x1, y1 = max(0, box[0] - PAD), max(0, box[1] - PAD), min(w, box[2] + PAD), min(h, box[3] + PAD)
    ink = lambda r, a, b: any(v < 200 for v in r[a * 3:b * 3])
    part = rows[y0:y1]
    ys = [i for i, r in enumerate(part) if ink(r, x0, x1)]
    xs = [x for x in range(x0, x1) if any(min(r[x * 3:x * 3 + 3]) < 200 for r in part)]
    if not ys or not xs:
        raise SystemExit(f"{dest}: empty figure box {box}")
    a, b = max(x0, xs[0] - PAD), min(x1, xs[-1] + 1 + PAD)
    out = [r[a * 3:b * 3] for r in part[max(0, ys[0] - PAD):ys[-1] + 1 + PAD]]
    write_png(dest, dewatermark(out, neutral, color) if clean else out, b - a)


# ---------------------------------------------------------------- helpers
def paper_file(exam, paper):
    return CONTENT / "pyq" / exam / f"{paper}.json"


def key_of(q):
    return q["id"].rsplit("-", 1)[1]


def scan_of(q):
    return q.get("scan") or re.search(r"\((img/[^)]+)\)", q["stem"]).group(1)


def norm(strings):
    r = subprocess.run(["node", str(REPO / "tools/katex_norm.mjs")], input=json.dumps(strings), capture_output=True, text=True, check=True)
    return json.loads(r.stdout)


def check_entry(q, e):
    """Structural problems of one entry against its question (type, options, tags, figure refs)."""
    errs = []
    if e.get("chapter") is not None:  # untagged entries (text + figures only, tagged later) skip the tag checks
        if TREE.get(e.get("subject"), {}).get(e.get("chapter")) is None:
            errs.append(f"unknown chapter {e.get('subject')}/{e.get('chapter')}")
        elif e.get("subtopic") not in TREE[e["subject"]][e["chapter"]]:
            errs.append(f"unknown subtopic {e.get('subtopic')}")
        if e.get("subject") != q["subject"]:
            errs.append(f"subject {e.get('subject')} but the paper section says {q['subject']}")
    n = len(e.get("options") or [])
    if q["type"] in ("mcq", "msq") and n != len(q.get("options") or []):
        errs.append(f"{n} options, paper has {len(q.get('options') or [])}")
    if q["type"] == "nat" and n:
        errs.append("nat question with options")
    if not (e.get("stem") or "").strip():
        errs.append("empty stem")
    for s in [e.get("stem", "")] + list(e.get("options") or []):
        for line in s.splitlines():
            if line.lstrip().startswith("|") and any("|" in m for m in re.findall(r"\$\$?(.+?)\$\$?", line)):
                errs.append("'|' inside math in a table row (breaks the table): use \\lvert ... \\rvert")
    no_code = lambda s: re.sub(r"```[\s\S]*?```|`[^`\n]*`", "", s)  # fenced/inline code renders literally: a stray '<' there is not HTML
    if any(re.search(r"</?[a-zA-Z][^>]*>", no_code(s)) for s in [e.get("stem", "")] + list(e.get("options") or [])):
        errs.append("raw HTML tag (the site's markdown renderer does not render HTML)")
    text = " ".join([e.get("stem", "")] + list(e.get("options") or [])).lower()
    if not e.get("figs") and not e.get("no_figure") and "\\xrightarrow" not in text and re.search(r"\b(figure|fig\.|diagram|(graph|plot) (shown|given|below|above)|(shown|given) (graph|plot)|circuit shown|following (circuit|graph|figure|diagram|arrangement|set ?up))\b", re.sub(r"significant figures?|ellingham diagram|interference figures?|triangular diagram", "", text)):
        errs.append("the text refers to a figure but no figure box was given")
    refs = {int(m) for s in [e.get("stem", "")] + list(e.get("options") or []) for m in FIG.findall(s)}
    if len(e.get("fig_labels") or []) > len(e.get("figs") or []):
        errs.append(f"{len(e['fig_labels'])} figure labels but {len(e.get('figs') or [])} boxes")
    if refs - set(range(1, len(e.get("figs") or []) + 1)):
        errs.append(f"{{fig}} refs {sorted(refs)} but {len(e.get('figs') or [])} boxes")
    return errs


# ---------------------------------------------------------------- commands
def todo(exam, paper):
    doc = json.loads(paper_file(exam, paper).read_text())
    out = []
    for q in doc["questions"]:
        w, h, _ = read_png(CONTENT / scan_of(q))
        out.append({"key": key_of(q), "printed_number": q["number"], "subject": q["subject"], "type": q["type"], "section": q["section"],
                    "options": len(q.get("options") or []), "image": str(CONTENT / scan_of(q)), "size": [w, h]})
    print(json.dumps(out, indent=1))


def compare(exam, paper, a_path, b_path):
    """Entries both readers agree on (figure boxes: union), and the questions that need a third look."""
    qs = {key_of(q): q for q in json.loads(paper_file(exam, paper).read_text())["questions"]}
    A, B = json.loads(Path(a_path).read_text()), json.loads(Path(b_path).read_text())
    keys, strings = [], []
    for k in qs:
        for side in (A, B):
            e = side.get(k) or {}
            for s in [e.get("stem", "")] + list(e.get("options") or []):
                keys.append(k)
                strings.append(s)
    normed = iter(norm(strings))
    agreed, diffs = {}, {}
    for k, q in qs.items():
        a, b = A.get(k), B.get(k)
        why = []
        na = [next(normed) for _ in range(1 + len((a or {}).get("options") or []))]
        nb = [next(normed) for _ in range(1 + len((b or {}).get("options") or []))]
        if not a or not b:
            why.append("missing in " + ("A" if not a else "B"))
        else:
            for side, nn in (("A", na), ("B", nb)):
                why += [f"{side}: LaTeX error: {x['error']}" for x in nn if x["error"]]
            for side, e in (("A", a), ("B", b)):
                why += [f"{side}: {x}" for x in check_entry(q, e)]
            flat = lambda x: re.sub(r"[\s⟨⟩]+", "", x["norm"])  # "4" in text == "$4$"
            if flat(na[0]) != flat(nb[0]):
                why.append(f"stem differs:\n    A: {na[0]['norm']}\n    B: {nb[0]['norm']}")
            for i, (x, y) in enumerate(zip(na[1:], nb[1:])):
                if flat(x) != flat(y):
                    why.append(f"option {i + 1} differs:\n    A: {x['norm']}\n    B: {y['norm']}")
            why += [f"{side} note: {e['note']}" for side, e in (("A", a), ("B", b)) if e.get("note")]
            for f in ("chapter", "subtopic"):
                if a.get(f) != b.get(f):
                    why.append(f"{f}: A {a.get(f)} / B {b.get(f)}")
            if len(a.get("figs") or []) != len(b.get("figs") or []):
                why.append(f"figures: A {len(a.get('figs') or [])} / B {len(b.get('figs') or [])}")
        if why:
            diffs[k] = why
        else:
            e = dict(a)
            if a.get("figs"):
                e["figs"] = [[min(p[0], r[0]), min(p[1], r[1]), max(p[2], r[2]), max(p[3], r[3])] for p, r in zip(a["figs"], b["figs"])]
            agreed[k] = e
    return agreed, diffs


def apply(verbose=True):
    for f in sorted(TEXT.glob("*/*.json")):
        exam, paper = f.parent.name, f.stem
        path = paper_file(exam, paper)
        doc, entries = json.loads(path.read_text()), json.loads(f.read_text())
        done = 0
        for q in doc["questions"]:
            k = key_of(q)
            e = entries.get(k)
            if not e:
                continue
            has_fig = bool(e.get("figs")) or "{fig" in e.get("stem", "") + "".join(e.get("options") or [])
            if has_fig and (exam in IMAGE_FIGURES or (not e.get("boxes_checked") and f"{exam}/{paper}" in PENDING)):
                # a question with any drawing (stem or options) is shown as its original full-question image, options as bare buttons
                # (figure boxes were wrong too often); text-only questions stay text. JEE: IMAGE_FIGURES. PENDING: boxes not verified yet.
                scan = scan_of(q)
                q["stem"] = f"![Q{q['number']}]({scan})"
                if q["type"] in ("mcq", "msq"):
                    q["options"] = [""] * len(q.get("options") or [])
                q["images"], q["scan"] = [], scan
                if e.get("chapter") is not None:
                    q["subject"], q["chapter"], q["subtopic"] = e["subject"], e["chapter"], e["subtopic"]
                else:
                    q["chapter"], q["subtopic"] = unsorted(exam), "all"
                if exam in IMAGE_FIGURES:
                    done += 1
                continue
            errs = check_entry(q, e)
            if errs:
                raise SystemExit(f"{f.relative_to(REPO)} {k}: {'; '.join(errs)}")
            scan = scan_of(q)
            img, paths = None, []
            try:
                for i, box in enumerate(e.get("figs") or [], 1):
                    rel = f"img/{exam}/{paper}/{k}-f{i}.png"
                    if not (CONTENT / rel).exists():
                        img = img or read_png(CONTENT / scan)
                        crop(img, box, CONTENT / rel, clean=exam.startswith("jam_"), neutral=(exam, paper) in NEUTRAL_WM, color=(exam, paper) in COLOR_WM)
                    paths.append(rel)
            except SystemExit as err:  # a bad figure box: keep this question as its image until the box is fixed
                print(f"jee_text: {exam}/{paper} {k}: {err}; left as image")
                continue
            used = set()
            def sub(s):
                def r(m):
                    n = int(m[1])
                    used.add(n)
                    labs = e.get("fig_labels") or []
                    cap = " ".join(str(labs[n - 1]).replace('"', "'").split()) if n <= len(labs) else ""
                    title = f' "{cap}"' if cap else ""  # markdown image title = the caption shown below the image (web/src/components/Md.tsx)
                    return f"![Figure {n}]({paths[n - 1]}{title})"
                return FIG.sub(r, s)
            q["stem"] = sub(e["stem"])
            if q["type"] in ("mcq", "msq"):
                q["options"] = [sub(o) for o in e["options"]]
            q["images"] = [p for i, p in enumerate(paths, 1) if i not in used]
            if e.get("chapter") is not None:
                q["subject"], q["chapter"], q["subtopic"] = e["subject"], e["chapter"], e["subtopic"]
            else:  # untagged text: mock-only until tagged
                q["chapter"], q["subtopic"] = unsorted(exam), "all"
            q["scan"] = scan
            done += 1
        live = [q for q in doc["questions"] if not q.get("retired")]
        # practice mode needs every question to have text AND a chapter (untagged text stays mock-only)
        doc["meta"]["practice"] = done == len(live) and all(q.get("chapter") != unsorted(exam) for q in live)
        if exam.startswith("jam_") or exam == "cat":  # a JAM / CAT paper is published only when every question is reviewed text and tagged (CAT's response-sheet images give the key away by their layout)
            doc["meta"]["draft"] = not doc["meta"]["practice"]
        path.write_text(json.dumps(doc, indent=1, ensure_ascii=False))
        if verbose:
            print(f"jee_text: {exam}/{paper}: {done}/{len(live)} questions with text{' (practice on)' if doc['meta']['practice'] else ''}")


if __name__ == "__main__":
    cmd, *args = sys.argv[1:] or ["apply"]
    if cmd == "todo":
        todo(*args)
    elif cmd == "compare":
        exam, paper, a, b = args
        agreed, diffs = compare(exam, paper, a, b)
        out = Path(a).with_name(f"{paper}.agreed.json")
        out.write_text(json.dumps(agreed, indent=1, ensure_ascii=False))
        print(f"{len(agreed)} agreed -> {out}\n{len(diffs)} need a third look:")
        for k, why in diffs.items():
            print(f"  {k}:", *why, sep="\n    ")
    elif cmd == "peek":
        crop(read_png(args[0]), [int(v) for v in args[1:5]], args[5])
        print(args[5])
    elif cmd == "apply":
        apply()
    else:
        sys.exit(__doc__)
