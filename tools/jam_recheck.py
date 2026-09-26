"""Second, independent read of reviewed IIT JAM questions, to catch what review missed (dropped minus signs, i-hat read as t-hat, options read as copies of each other...).

Each question image is read again by PaddleOCR-VL (from the watermark-free image, which the reviewed read did not have) and compared with the
stored text (tools/jee_text). Questions whose two reads disagree are listed; only those need a look at the image.
    .venv/bin/python tools/jam_recheck.py read jam_ph/2023     (GPU: one job at a time) -> data/recheck/jam_ph-2023/paddle.json
    .venv/bin/python tools/jam_recheck.py diff jam_ph/2023     -> prints the questions to check, with both versions
    .venv/bin/python tools/jam_recheck.py scan jam_ph/2023     -> mechanical defects of the stored text (footers, watermark words, unbalanced math, duplicate options...)
"""
import difflib, json, re, shutil, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import jee_text as J  # noqa: E402

REPO = J.REPO
WORK = REPO / "data" / "recheck"


def norm(t):
    """Canonical form for comparing two reads of the same text: layout commands, spacing and braces do not matter; letters, digits, signs and accents do."""
    t = t or ""
    t = re.sub(r"!\[[^\]]*\]\([^)]*\)|\{fig\d+\}", "[fig]", t)
    t = re.sub(r"\\(left|right|displaystyle|bigl|bigr|Big|big)\b", "", t)
    t = re.sub(r"\\[,;:! ]|~", "", t)
    t = re.sub(r"\\(text|textbf|textit|mathrm|rm|mathbf|boldsymbol|operatorname)\s*\{([^{}]*)\}", r"\2", t)
    t = re.sub(r"\\(dfrac|tfrac)", r"\\frac", t)
    t = re.sub(r"\\(overrightarrow|vec)\b", r"\\vec", t)
    t = re.sub(r"\\(mathring\{A\}|AA)\b", "A", t)
    t = t.replace("$", "").replace("\\(", "").replace("\\)", "").replace("\\[", "").replace("\\]", "")
    t = re.sub(r"[{}\s]", "", t)
    return t.replace("^\\circ", "°").replace("^{\\circ}", "°").replace("\\%", "%")


def entries(exam, paper):
    return json.loads((J.TEXT / exam / f"{paper}.json").read_text())


def read(paper_id):
    from ingestion import gemini as G, review as R
    exam, paper = paper_id.split("/")
    d = WORK / f"{exam}-{paper}"
    (d / "images").mkdir(parents=True, exist_ok=True)
    items = []
    for k in sorted(entries(exam, paper)):
        src = J.CONTENT / "img" / exam / paper / f"{k}.png"
        dst = d / "images" / f"{k}.png"
        if not dst.exists():
            shutil.copy(src, dst)  # the question images are already watermark-free (tools/flatfield.py): a different input from the one that was reviewed
        items.append((k, dst))
    G.read_local(items, d, "paddle", R.labels_of(exam))  # resumable; raw text in d/paddle.json
    print(f"{paper_id}: {len(items)} questions re-read -> {d}")


def diff(paper_id, threshold=0.93):
    from ingestion import gemini as G, review as R
    exam, paper = paper_id.split("/")
    d = WORK / f"{exam}-{paper}"
    raw = json.loads((d / "paddle.json").read_text())
    flagged = []
    for k, e in sorted(entries(exam, paper).items()):
        if k not in raw:
            continue
        b = G.paddle_entry(raw[k]["raw"], R.labels_of(exam))
        a_opts, b_opts = [o for o in (e.get("options") or [])], b["options"]
        probs = []
        r = difflib.SequenceMatcher(None, norm(e["stem"]), norm(b["stem"])).ratio()
        if r < threshold and not (e.get("figs") and r > 0.8):
            probs.append(f"stem {r:.2f}")
        if len([o for o in a_opts if o.strip()]) != len([o for o in b_opts if o.strip()]) and not any("{fig" in o for o in a_opts):
            probs.append(f"{len(a_opts)} options vs {len(b_opts)} in the re-read")
        else:
            for i, (x, y) in enumerate(zip(a_opts, b_opts), 1):
                if "{fig" in x:
                    continue
                rr = difflib.SequenceMatcher(None, norm(x), norm(y)).ratio()
                if rr < threshold:
                    probs.append(f"option {i} {rr:.2f}")
        na = [norm(o) for o in a_opts if o.strip() and "{fig" not in o]
        if len(na) != len(set(na)):
            probs.append("two stored options identical")
        if probs:
            flagged.append((k, probs, e, b))
    print(f"{paper_id}: {len(flagged)} of {len(raw)} questions to check")
    for k, probs, e, b in flagged:
        print(f"\n{k}: {'; '.join(probs)}")
        for name, x, y in [("stem", e["stem"], b["stem"])] + [(f"opt{i}", x, y) for i, (x, y) in enumerate(zip(e.get("options") or [], b["options"]), 1)]:
            nx, ny = norm(x), norm(y)
            if nx != ny and "{fig" not in x:
                sm = difflib.SequenceMatcher(None, nx, ny)
                bits = [f"[{nx[i1:i2]}→{ny[j1:j2]}]" for tag, i1, i2, j1, j2 in sm.get_opcodes() if tag != "equal"][:6]
                print(f"   {name}: {' '.join(bits)}")
    return flagged


JUNK = re.compile(r"Page\s+\d+\s+of|\bIIT\s*BOMBAY|Joint\s+Admission|Organi[sz]ing|Indian\s+Institute|JAM\s*20\d\d|END\s+OF\s+THE|Carry\s+(ONE|TWO)|Section\s+[ABC]\b|\bMSQ\b|\bNAT\b|�|□", re.I)


def scan(paper_id):
    """Defects that need no second read: page-footer/watermark text in the stored strings, math that cannot be complete, wrong option counts."""
    exam, paper = paper_id.split("/")
    qs = {J.key_of(q): q for q in json.loads(J.paper_file(exam, paper).read_text())["questions"]}
    bad = 0
    for k, e in sorted(entries(exam, paper).items()):
        strs = [("stem", e["stem"])] + [(f"opt{i}", o) for i, o in enumerate(e.get("options") or [], 1)]
        probs = []
        for name, t in strs:
            if JUNK.search(t):
                probs.append(f"{name}: page/watermark text {JUNK.search(t).group(0)!r}")
            if t.replace("\\$", "").count("$") % 2 or t.count("{") != t.count("}") or len(re.findall(r"\\left\b", t)) != len(re.findall(r"\\right\b", t)) or len(re.findall(r"\\begin\{", t)) != len(re.findall(r"\\end\{", t)):
                probs.append(f"{name}: unbalanced $ / braces / \\left / \\begin")
            if re.search(r"\\hat\{?t\}?|\\vec\{?t\}?", t):
                probs.append(f"{name}: \\hat{{t}} (i-hat misread?)")
            if re.search(r"[\\^_=+\-(,]\s*$", t.strip()) and name == "stem":
                probs.append("stem ends inside an expression (truncated?)")
        if len(e["stem"].strip()) < 15 and not e.get("figs"):
            probs.append("very short stem")
        st = re.sub(r"\s+", "", e["stem"])
        if len(st) > 60 and st[: len(st) // 2] == st[len(st) // 2:]:
            probs.append("stem is its own repeat")
        opts = e.get("options") or []
        if any(not o.strip() for o in opts):
            probs.append("empty option")
        if k in qs and qs[k]["type"] != "nat" and len(opts) != 4:
            probs.append(f"{len(opts)} options")
        if k in qs and qs[k]["type"] == "nat" and not re.search(r"_{2,}|\\_|\\underline|\\rule|\\qquad|\\ldots", e["stem"]) and not e.get("figs"):
            probs.append("NAT stem has no blank marker (check the end of the stem)")
        na = [norm(o) for o in opts if o.strip() and "{fig" not in o]
        if len(na) != len(set(na)):
            probs.append("two options identical")
        if probs:
            bad += 1
            print(f"{paper_id} {k}: " + "; ".join(probs))
    print(f"{paper_id}: {bad} questions with mechanical defects")


if __name__ == "__main__":
    cmd, pid = sys.argv[1], sys.argv[2]
    {"read": read, "diff": diff, "scan": scan}[cmd](pid)
