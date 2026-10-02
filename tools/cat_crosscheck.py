#!/usr/bin/env python3
"""Independent check of the OFFICIAL keys we took from the response sheets against Hitbullseye's "Actual CAT" papers and answer keys (sources/cat/hb/, tools/cat_fetch_sources.py --hb).

Hitbullseye numbers and orders questions (and options) its own way, so every one of our questions is matched to theirs by text, and the answers are compared by content:
an MCQ by the TEXT of the correct option, a TITA by its number. Read-only: it reports (reports/cat_crosscheck.json + a summary), it never changes content.
Our text = the review read of the paper (data/review/cat-<paper>/read/paddle.json: exact sheet text where the layer had it, PaddleOCR otherwise).
Usage: .venv/bin/python tools/cat_crosscheck.py [paper ...]      (default: every paper in content/pyq/cat)"""
import difflib, json, re, subprocess, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO))
from ingestion import gemini as G  # noqa: E402

HB = REPO / "sources/cat/hb"
STOP = set("the a an of to in and or is are was were be by for on with as at that this it its from which what".split())


def toks(s):
    return [w for w in re.sub(r"[^a-z0-9]+", " ", re.sub(r"\\[a-zA-Z]+|[$^_{}]", " ", s.lower())).split() if w not in STOP]


def norm(s):
    """Canonical form of an option/answer for comparison: LaTeX and Unicode notation (\\sqrt{13} = √13, \\leq = ≤, ₹ = Rs.), no spaces/punctuation."""
    s = s.lower()
    for k, v in {"₹": "rs", "rs.": "rs", "√": "sqrt", "≤": "leq", "≥": "geq", "×": "times", "π": "pi", "−": "-", "–": "-", "\\le ": "leq ", "\\ge ": "geq ", "\\pi": "pi", "\\times": "times"}.items():
        s = s.replace(k, v)
    s = re.sub(r"\\sqrt\s*\{([^{}]*)\}", r"sqrt\1", s)
    s = re.sub(r"\\frac\s*\{([^{}]*)\}\s*\{([^{}]*)\}", r"\1/\2", s)
    s = re.sub(r"\\(?:mathrm|text|left|right|,|;|quad|qquad)|[${}\\^_]", "", s)
    return re.sub(r"[^a-z0-9/.+-]+", "", s)


def same(a, b):
    a, b = norm(a), norm(b)
    if not a or not b:
        return False
    short, long_ = sorted((a, b), key=len)
    if len(short) >= 18 and long_.startswith(short):  # an option cut at a page break in one of the two sources
        return True
    return a == b or difflib.SequenceMatcher(None, a, b).ratio() >= 0.92


def pdf_text(path, layout=False):
    return subprocess.run(["pdftotext", *(["-layout"] if layout else []), str(path), "-"], capture_output=True, text=True, check=True).stdout


def hb_questions(text):
    """{n: {"text": block, "options": {"A": ...}}} from "Question No. : n" blocks (the answer/explanation part after the last question is cut)."""
    text = text.split("QNo:-")[0]
    text = re.sub(r"Actual CAT 20\d\d\s+Slot\s*-?\s*[IV]+", " ", text)
    if not re.search(r"Question No\.\s*:", text):  # 2024 layout: "1." alone on a line, the question below, options "A. .." (their lettering)
        text = re.sub(r"(?m)^\s*(\d{1,2})\.\s*$", lambda m: f"\nQuestion No. : {m.group(1)}\n", text)
        text = re.sub(r"(?<![A-Za-z0-9])([A-D])\.(?=\s)", lambda m: f"{m.group(1)})", text)  # also inline ("A. 40%  B. 36%  C. ..."): the chain logic below keeps only the last run A, B, C, D
    parts = re.split(r"Question No\.\s*:\s*(\d+)", text)
    out = {}
    for i in range(1, len(parts), 2):
        block = re.split(r"DIRECTIONS for", parts[i + 1])[0]  # the directions (and passage) of the NEXT set sit at the end of this block
        marks = [(m.start(), m.end(), m.group(1)) for m in re.finditer(r"(?:(?<=\n)|(?<=\s))([A-D])\)\s", block)]
        run = []
        for k in range(len(marks)):  # the last run A, B, C, D in order
            if marks[k][2] == "A":
                chain, want = [marks[k]], "B"
                for m in marks[k + 1:]:
                    if m[2] == want:
                        chain.append(m)
                        want = chr(ord(want) + 1)
                if len(chain) >= 2:
                    run = chain
        opts = {}
        stem = block
        if run:
            stem = block[:run[0][0]]
            for j, m in enumerate(run):
                opts[m[2]] = re.split(r"\n\s*\n", block[m[1]:(run[j + 1][0] if j + 1 < len(run) else len(block))].strip())[0].strip()  # an option is one paragraph
        out[int(parts[i])] = {"stem": stem.strip(), "options": opts}
    return out


def hb_key(text):
    """{n: "A".."D" | number string} from 'QNo:- 12 ,Correct Answer:- B'."""
    key = {int(n): v.strip() for n, v in re.findall(r"QNo:-\s*(\d+)\s*,\s*Correct Answer:-\s*([^\s]+)", text)}
    if not key:  # 2024 layout: a table "Q. No  Key" (three column pairs) before the explanations
        table = re.split(r"Explanation", text)[0]
        key = {int(n): v for n, v in re.findall(r"(?m)(?:^|\s)(\d{1,2})\.\s+([A-D]|\d+(?:\.\d+)?)(?=\s|$)", table)}
    return key


def qtext(raw):
    """The question itself, from the sheet's own "Q.n" label to the options (a passage, if any, is above the label)."""
    parts = re.split(r"(?m)^[ \t]*Q\.\d+[ \t]*", raw)
    t = parts[-1] if len(parts) > 1 else raw
    t = re.split(r"(?m)^[ \t]*An?s?:?[ \t]*(?=1\.)|^[ \t]*1\.[ \t]", t)[0]
    return re.sub(r"\s+", " ", t).strip()


def ours(slug):
    """{key: {"stem", "options", "type", "answer"}} for one paper, from its review read."""
    doc = json.loads((REPO / f"content/pyq/cat/{slug}.json").read_text())
    rp = REPO / f"data/review/cat-{slug}/read/paddle.json"
    raw = json.loads(rp.read_text()) if rp.exists() else {}
    out = {}
    for q in doc["questions"]:
        k = q["id"].rsplit("-", 1)[1]
        if k not in raw:
            continue
        e = G.paddle_entry(raw[k]["raw"], "1234.", split=q["type"] != "nat", n=len(q.get("options") or []) or None, layer=raw[k].get("layer", False))
        out[k] = {"stem": e["stem"], "options": e["options"], "type": q["type"], "answer": q["answer"], "section": q["section"], "number": q["number"], "qtext": qtext(raw[k]["raw"])}
    return out


def question_part(stem):
    """The question itself: for a set (passage + question) the last paragraph, else the whole stem."""
    paras = [p for p in stem.split("\n") if p.strip()]
    return paras[-1] if len(paras) > 1 else stem


def score(a, b):
    """Containment of the smaller token set in the other (a question-with-options against a Hitbullseye block)."""
    A, B = set(toks(a)), set(toks(b))
    return len(A & B) / min(len(A), len(B)) if A and B else 0.0


def match_questions(o, hq):
    """{our key: (Hitbullseye number, score)} for the clear matches only: a high score AND clearly better than the runner-up (sets repeat near-identical questions),
    and each Hitbullseye question claimed once."""
    best = {}  # our key -> [(score, hb number)] best first
    for k, q in o.items():
        mine = question_part(q["stem"]) + " " + " ".join(q["options"])
        if len(toks(mine)) < 4:
            continue
        best[k] = sorted(((score(mine, h["stem"] + " " + " ".join(h["options"].values())), n) for n, h in hq.items()), reverse=True)[:2]
    claims = {}
    for k, ranked in best.items():
        if not ranked:
            continue
        s, n = ranked[0]
        second = ranked[1][0] if len(ranked) > 1 else 0.0
        if s >= 0.85 and s - second >= 0.08:
            claims.setdefault(n, []).append((k, s))
    return {k: (n, round(s, 2)) for n, ks in claims.items() if len(ks) == 1 for k, s in ks}


def check(slug, hb_id):
    o = ours(slug)
    qf = HB / f"{hb_id}_paper.pdf"
    kf = HB / f"{hb_id}_key.pdf"
    hq = hb_questions(pdf_text(qf))
    hk = hb_key(pdf_text(kf if kf.exists() else qf, layout=True))
    print(f"  {slug}: Hitbullseye {hb_id}: {len(hq)} questions, {len(hk)} keys parsed")
    match = match_questions(o, hq)
    agree, disagree, unmatched, inconclusive = [], [], [], []
    for k, q in o.items():
        if k not in match:
            unmatched.append(k)
            continue
        n, s = match[k]
        h = hq[n]
        key = hk.get(n)
        if key is None:
            unmatched.append(k)
            continue
        if q["type"] == "nat":
            try:
                ok = float(key) == float(q["answer"])
            except ValueError:
                inconclusive.append({"q": k, "why": "non-numeric Hitbullseye key", "hb": key})
                continue
            (agree if ok else disagree).append({"q": k, "ours": q["answer"], "hb": key, "match": s, "hb_n": n})
        else:
            mine = q["options"][q["answer"]] if q["answer"] is not None and q["answer"] < len(q["options"]) else ""
            theirs = h["options"].get(key, "")
            if key not in "ABCD" or len(key) != 1:  # not a valid option letter: their key table is wrong or garbled here
                inconclusive.append({"q": k, "why": f"Hitbullseye's key {key!r} is not an option letter", "hb_n": n})
                continue
            if same(mine, theirs):
                agree.append({"q": k, "match": s, "hb_n": n})
            else:
                where = [L for L, t in h["options"].items() if same(mine, t)]  # our correct option's text is another Hitbullseye option: a real disagreement
                if where and key not in where:
                    disagree.append({"q": k, "ours": mine[:70], "hb_key": key, "hb_letter_with_our_text": where, "match": s, "hb_n": n})
                else:
                    inconclusive.append({"q": k, "why": "option text could not be compared (parse/notation)", "ours": mine[:50], "hb": theirs[:50], "hb_n": n})
    return {"paper": slug, "questions": len(o), "matched": len(match), "agree": len(agree), "disagree": disagree, "inconclusive": len(inconclusive), "unmatched": unmatched}


HB_ID = {"20241124s1": "2024s1", "20241124s2": "2024s2", "20241124s3": "2024s3", "20221127s1": "2022s1", "20211128s1": "2021s1", "20201129s2": "2020s2", "20201129s3": "2020s3", "20191124s1": "2019s1", "20191124s2": "2019s2"}

if __name__ == "__main__":
    args = [x for x in sys.argv[1:] if not x.startswith("--")]
    res = []
    for slug in args or HB_ID:
        ids = [HB_ID[slug]]
        if "--any-slot" in sys.argv:  # a slot label taken from a file name may be wrong: try every Hitbullseye slot of the year
            ids = [i for i in HB_ID.values() if i[:4] == HB_ID[slug][:4]] + [i for i in ("2020s1", "2022s2", "2021s2", "2022s3") if i[:4] == HB_ID[slug][:4] and i not in HB_ID.values()]
        rs = [(check(slug, i), i) for i in ids if (HB / f"{i}_paper.pdf").exists()]
        r, i = max(rs, key=lambda x: x[0]["matched"])
        r["hb_slot"] = i
        res.append(r)
        print(f"{slug} vs Hitbullseye {i}: {r['questions']} questions, {r['matched']} clearly matched: {r['agree']} AGREE, {len(r['disagree'])} DISAGREE, {r['inconclusive']} inconclusive; {len(r['unmatched'])} unmatched")
        for d in r["disagree"]:
            print("   DISAGREE", d)
    out = REPO / "reports/cat_crosscheck.json"
    out.parent.mkdir(exist_ok=True)
    out.write_text(json.dumps(res, indent=1, ensure_ascii=False))
    if not args:  # a full run: the real disagreements become review flags on the questions (tools/cat_solutions.py apply() puts them into the content)
        flags = {}
        for r in res:
            for d in r["disagree"]:
                if "hb_key" not in d:  # a TITA: a different number
                    flags[f"cat-{r['paper']}-{d['q']}"] = (f"Official answer printed in the response sheet: {d['ours']}. Hitbullseye's answer key says {d['hb']}. "
                                                             "The sheet's answer may be the provisional one, or Hitbullseye is wrong: check against the final IIM key.")
                    continue
                flags[f"cat-{r['paper']}-{d['q']}"] = (f"Official key printed in the response sheet: \"{d['ours']}\". Hitbullseye's answer key picks another option (its key {d['hb_key']}; the sheet's option is its "
                                                         f"{'/'.join(d['hb_letter_with_our_text'])}). The sheet's key may be the provisional one, or Hitbullseye is wrong: check against the final IIM key.")
        (REPO / "tools/cat_flags.json").write_text(json.dumps(flags, indent=1, ensure_ascii=False))
        print(f"{len(flags)} disagreements flagged -> tools/cat_flags.json")
