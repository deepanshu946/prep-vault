#!/usr/bin/env python3
"""One-off assembly of the complete CSIR NET Physical Sciences papers (needs the git-ignored PDFs in sources/papers/msc_physics/csir_net/): every paper's
75 questions = the questions already built from the snbose topic pages (old rows, LaTeX, tags) paired to their PDF numbers by csir_pdf_align.py + the rest
(all of Part A, the Part B/C items the topic pages lack) read from the PDF text layer (csir_pdf_parse.py) with their diagrams exported (csir_pdf_render.py).
Keys come from the official key tables (tools/papers/data/csir_net_keys.json). Result: tools/papers/data/csir_net/<paper>.json, which csir_net_full.py
turns into content/pyq/csir_net/*.json (so the build needs no PDF). Hand fixes live in tools/papers/data/csir_net_fixes.json and survive a re-run.
Usage: python3 tools/papers/csir_pdf_assemble.py <old_dir_with_the_previous_content/pyq/csir_net> [paper ...]"""
import json, re, subprocess, sys, unicodedata
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import csir_pdf_align as A
import csir_pdf_parse as P
import csir_pdf_render as R

REPO = Path(__file__).resolve().parent.parent.parent
DATA = REPO / "tools/papers/data"
IMG = REPO / "content/img/csir_net"
KEYS = json.load(open(DATA / "csir_net_keys.json"))
FIX = json.load(open(DATA / "csir_net_fixes.json")) if (DATA / "csir_net_fixes.json").exists() else {}
IMGRE = re.compile(r"\n\n!\[Figure \d+\]\([^)]*\)")
KEYFIX = json.load(open(DATA / "csir_net_keyfix.json"))
MOVE = {"2017jun": {19: 24}}  # a topic-page question the word overlap paired with the wrong number: {paper: {paired n: right n}}
LABEL = {"jun": "June", "dec": "December", "feb": "February", "sep": "September"}


def clean(t):
    t = unicodedata.normalize("NFKC", t)
    t = re.sub(r"(?<=[a-z])- (?=[a-z])", "", t)  # LaTeX line-end hyphenation: "ampli- fier"
    return re.sub(r"\s+", " ", t).strip()


def apt_tag(text):
    """Part A -> (chapter, subtopic) of the shared aptitude taxonomy, by keyword (a rough tag; Part A has no syllabus chapters)."""
    t = text.lower()
    if re.search(r"graph|chart|table|histogram|pie|plot|bar", t):
        return "reasoning", "data-interpretation"
    if re.search(r"cube|dice|die |mirror|fold|figure|diagram|rotat|shape|pattern|net |pyramid", t):
        return "reasoning", "spatial"
    if re.search(r"arrange|seated|seat|row|each of|exactly|liar|truth|who |brother|sister|father|mother|daughter|son |wife|husband|statement|conclusion|true|false|always|never", t):
        return "reasoning", "logic"
    if re.search(r"sequence|series|next|missing|pattern|term", t):
        return "quantitative", "series"
    if re.search(r"approximately|closest|nearest|estimate|about|order of", t):
        return "quantitative", "estimation"
    return "quantitative", "arithmetic"


def answer_fields(k, html=None):
    """official key cell (int | [a, b] | '*') -> (answer idx, alt idx list, flag, dropped)."""
    if k == "*":
        return None, [], "The official key gives marks to everyone who attempted this question (no single correct option).", True
    if isinstance(k, list):
        return k[0] - 1, [k[1] - 1], "More than one option is accepted by the official key.", False
    flag = ""
    if html is not None and html["answer"] != k - 1 and k - 1 not in html.get("alt_answers", []):
        flag = f"The coaching-site solution lists option {html['answer'] + 1}; the official key lists option {k}."
    return k - 1, [], flag, False


def save_fig(paper, n, i, png):
    out = IMG / paper
    out.mkdir(parents=True, exist_ok=True)
    f = out / f"q{n:02d}-f{i}.png"
    f.write_bytes(png)
    for px in (1100, 900, 750, 600, 480, 380, 300):
        if f.stat().st_size <= 190_000:
            break
        subprocess.run(["sips", "-Z", str(px), str(f)], capture_output=True)
    return f"img/csir_net/{paper}/{f.name}"


def pdf_item(paper, q, d, n_text=None):
    """A question read from the PDF only -> (stem, options, figures markdown, option images). Diagrams located after the first option label become option images,
    the rest stem images (appended after the stem text)."""
    stem, opts = clean(q["stem"]), [clean(o) for o in q["options"]]
    cl = q["clusters"]
    optimgs = []
    n_text = len(opts) if n_text is None else n_text  # options known from the checked text, else from the PDF lines
    if n_text < 4 and len(cl) >= 4:  # picture options: the last four diagrams are the options (their numbers sit above or below them), earlier ones belong to the stem
        optimgs = [save_fig(paper, q["n"], k, R.figure(paper, c, d=d)) for k, c in enumerate(cl[-4:], 1)]
        cl = cl[:-4]
    elif n_text < 4 and len(cl) == 1 and len(q["opt_y"]) == 4:  # one picture holds all four option diagrams, each ending at its number: cut it at the numbers
        import pymupdf
        pi, r, _ = cl[0]
        cuts = [r[1]] + [y + 9 for _, _, y in q["opt_y"][:3]] + [r[3]]
        if any(b - a < 15 for a, b in zip(cuts, cuts[1:])):
            print("  cannot cut the option picture:", paper, q["n"], file=sys.stderr)
            cuts = None
        for k in range(4 if cuts else 0):
            png = d[pi].get_pixmap(clip=pymupdf.Rect(r[0] - 4, cuts[k], r[2] + 4, cuts[k + 1]), dpi=200).tobytes("png")
            optimgs.append(save_fig(paper, q["n"], k + 1, png))
        cl = [] if optimgs else cl
    elif n_text < 4 and cl:
        print("  options missing and only", len(cl), "diagram(s):", paper, q["n"], file=sys.stderr)
    figs = [save_fig(paper, q["n"], 10 + k, R.figure(paper, c, d=d)) for k, c in enumerate(cl, 1)]
    return stem, opts, figs, [f"![({'ABCD'[k]})]({f})" for k, f in enumerate(optimgs)], cl


def place_figs(stem, q, stem_clusters, files):
    """Stem text + its diagrams: each diagram goes before the first stem line printed after it (found in the transcribed text by its first three words);
    a diagram with no text after it, or whose following line cannot be found, goes to the end. -> (stem with ![Figure k](..) markers, [figure numbers placed inline])."""
    if "[[FIG" in stem:  # hand-placed diagrams: [[FIG1]] ... in the fixed text
        for i, f in enumerate(files, 1):
            stem = stem.replace(f"[[FIG{i}]]", f"\n\n![Figure {i}]({f})\n\n") if f"[[FIG{i}]]" in stem else stem + f"\n\n![Figure {i}]({f})"
        return re.sub(r"\n{3,}", "\n\n", stem).strip(), []
    ls = q["lines"]
    k = next((i for i, l in enumerate(ls[1:], 1) if re.match(r"[1-4]\.(\s|$)", l[4])), len(ls))
    stem_lines = sorted(ls[:k], key=lambda l: (l[0], l[1], l[2]))
    ins, inline = [], []
    for i, (pi, r, _) in enumerate(stem_clusters):
        col = 0 if r[0] < 300 else 1
        nxt = [l for l in stem_lines if (l[0], l[1], l[2]) > (pi, col, r[3] - 1)]
        if i + 1 < len(stem_clusters):  # the next diagram comes before any text: nothing to split on
            pj, rj, _ = stem_clusters[i + 1]
            nxt = [l for l in nxt if (l[0], l[1], l[2]) < (pj, 0 if rj[0] < 300 else 1, rj[1])]
        m = None
        for ln in nxt[:3]:  # the first line after the diagram, else the next ones
            words = re.findall(r"[A-Za-z]+", ln[4])
            for nw in (4, 3, 2):
                if len(words) >= nw and sum(len(w) for w in words[:nw]) >= 6:
                    m = re.search(r"\W*".join(map(re.escape, words[:nw])), stem, re.I)
                    if m:
                        break
            if m:
                break
        if m:
            ins.append((m.start(), i)); inline.append(i)
    for pos, i in sorted(ins, reverse=True):
        stem = stem[:pos].rstrip() + f"\n\n![Figure {i + 1}]({files[i]})\n\n" + stem[pos:]
    for i in range(len(files)):
        if i not in inline:
            stem += f"\n\n![Figure {i + 1}]({files[i]})"
    return stem.strip(), [i + 1 for i in inline]


def assemble(paper, old_dir):
    pdf = P.parse(paper)
    key = KEYS[paper]
    rows = json.load(open(Path(old_dir) / f"{paper}.json"))["questions"]
    pairs, un, left = A.final_pairs(rows, pdf, key)
    byn = {pdf[j]["n"]: rows[i] for i, j in pairs}
    for a, b in MOVE.get(paper, {}).items():
        byn[b] = byn.pop(a)
    d = R.doc(paper)
    year, mon = int(paper[:4]), paper[4:7]
    out = {"paper": paper, "year": year, "label": LABEL[mon], "unplaced_rows": [rows[i]["stem"][:80] for i in un], "questions": []}
    for q in pdf:
        n, part = q["n"], q["part"]
        h = byn.get(n)
        ans, alt, flag, dropped = answer_fields(key[str(n)], h)
        kf = KEYFIX.get(paper, {}).get(str(n))
        if kf and kf.get("dropped"):
            ans, alt, dropped, flag = None, [], True, "Left out of scoring: " + kf["why"] + "."
        elif kf:
            ans, alt, dropped = kf["answer"] - 1, [], False
            flag = f"The key printed with the paper lists option {kf['printed']}; working the question gives option {kf['answer']} ({kf['why']}), which is also what the coaching-site solution says."
        item = {"n": n, "part": part, "type": "mcq", "answer": ans}
        if alt:
            item["alt_answers"] = alt
        if flag:
            item["flag"] = flag
        if dropped:
            item["dropped"] = True
        if h:
            item.update(src="html", stem=h["stem"], options=h["options"], subject=h["subject"], chapter=h["chapter"], subtopic=h["subtopic"], check="ok")
        else:
            fx = FIX.get(paper, {}).get(str(n))
            ntext = len([o for o in fx["options"] if not o.startswith("![")]) if fx else None
            stem, opts, figfiles, optimgs, stemcl = pdf_item(paper, q, d, ntext)
            if fx:  # hand / agent-checked text; figures are always attached from the PDF
                stem, opts = IMGRE.sub("", fx["stem"]), ([] if any(o.startswith("![") for o in fx["options"]) else fx["options"])
            stem, _ = place_figs(stem, q, stemcl, figfiles)
            opts = optimgs or opts
            hasfig = bool(figfiles or optimgs)
            sub, ch, st = ("apt", *apt_tag(stem)) if part == "A" else ("phy", None, None)
            item.update(src="pdf", stem=stem, options=opts, subject=sub, chapter=ch, subtopic=st, check="manual" if (q["risky"] or hasfig or len(opts) != 4) else "auto")
        if FIX.get(paper, {}).get(str(n)):
            item.update({k: v for k, v in FIX[paper][str(n)].items() if k not in ("stem", "options")})  # tags etc.; text was used above for pdf items
            if h:
                item.update(FIX[paper][str(n)])
            item["check"] = "ok"
        out["questions"].append(item)
    (DATA / "csir_net").mkdir(exist_ok=True)
    json.dump(out, open(DATA / "csir_net" / f"{paper}.json", "w"), indent=1, ensure_ascii=False)
    c = {s: sum(x["src"] == s for x in out["questions"]) for s in ("html", "pdf")}
    m = sum(x["check"] == "manual" for x in out["questions"])
    print(f"{paper}: {len(out['questions'])} questions {c}, manual {m}, auto-pdf {c['pdf'] - m}, unplaced old rows {len(un)}", file=sys.stderr)


if __name__ == "__main__":
    old, *papers = sys.argv[1:]
    for p in papers or sorted(KEYS):
        assemble(p, old)
