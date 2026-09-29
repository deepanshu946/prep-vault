"""NEET UG: PaddleOCR reading + PDF text layer + PDF figure geometry -> tools/jee_text/neet_ug/<paper>.json (untagged text entries).

    .venv/bin/python -m ingestion review prep neet_ug/<paper>        (OCR every question image -> data/review/neet_ug-<paper>/read/paddle.json)
    .venv/bin/python tools/neet_read.py <paper>                      (this file)

Two independent readers must agree: the OCR (good at math, drops nothing) and the PDF text layer (exact characters, but loses roots/fractions).
A question is written only when the OCR text has 4 non-empty options and the digits, minus signs and longer words of both readers agree, and the
text mentions a figure exactly when the PDF geometry found one. Everything else is listed in data/pilot/neet_<paper>/report.json to be looked at.
Hand transcriptions live in tools/neet_fixes/<paper>.json ({"q36": {"stem", "options", "figs", "fig_labels"}}), git-tracked, and always win.
Picture options (4 boxes, one per option) are set to {fig1}..{fig4} without a text comparison and listed in audit.json for a look at the boxes.
"""
import json, re, sys
from collections import Counter
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO))
sys.path.insert(0, str(REPO / "tools"))
sys.path.insert(0, str(REPO / "tools" / "papers"))
import neet_lib as N
import neet_ug_aakash as A
import jee_text as J
from ingestion import gemini as G
from ingestion.paddle_clean import cut_loops

G.drop_tables = lambda t: (t, 0)  # keep table rows; match lists are rebuilt as tables below
# phrases that mean "there is a picture": "given below are two statements" / "labelled as Assertion" do not
STRONG = re.compile(r"\b(in the figure|as shown|shown (in|below|above|here)|the (given |following )?(figure|diagram|graph|circuit|arrangement|structure)|"
                    r"(figure|diagram|graph|curve|circuit) (shown|given|below)|fig\.|labelled in|represented in|plotted)\b", re.I)
FOOT = False
MATH = re.compile(r"\\(sqrt|frac)")
FOOTER = re.compile(r"(?m)^\s*-\s*\d+\s*-\s*$")  # "- 13 -" page footer inside a crop
SUPSUB = str.maketrans("⁰¹²³⁴⁵⁶⁷⁸⁹₀₁₂₃₄₅₆₇₈₉⁺⁻₊₋", "0123456789" "0123456789" "+-+-")
ROW = re.compile(r"^\(([a-e])\)\s*(.+?)\s*\|?\s+\(([ivx]+)\)\s*(.+?)\s*\|?$")
ROMAN = ["i", "ii", "iii", "iv", "v"]


def toks(s, n=None):
    """(digit+minus multiset, longer words). Digits, not numbers: the text layer glues 10^-4 into "104"; OCR writes 10^{-4} and m² for m2."""
    if n is not None:  # the question's own printed number leaks into the text layer at the start
        s = re.sub(rf"^.{{0,80}}?\b{n}\s*\.", " ", s, count=1)
    s = re.sub(r"(?m)^\s*\|?\s*:?-{2,}[-|\s:]*$", " ", FOOTER.sub(" ", s)).translate(SUPSUB)  # page footer and markdown table separator rows are not content
    s = re.sub(r"\(\s*[1-4]\s*\)", " ", s)
    s = re.sub(r"\\[a-zA-Z]+", " ", s)  # LaTeX commands (the text layer has none)
    s = re.sub("[–−]", "-", s).replace("->", " ")  # one minus sign; reaction arrows are not minus signs
    if FOOT:  # NTA booklet: the page footer at the end of a crop ("4 M4", a bare page number); elsewhere a trailing number is a real option value
        s = re.sub(r"(?:\s+\d{1,2})?(?:\s+[MNOP]\d)?\s*$", "", s)
    words = {w.lower() for w in re.findall(r"[A-Za-z]{4,}", s) if not re.search(r"(?i)cos|sin|tan|cot|sec|log", w)}  # "V0 omega C cos t" glues into "ccos" in the layer
    return Counter(re.findall(r"\d|-", s)), words  # digits and minus signs


def close(a, b):
    """Words present on one side only, minus spelling variants (converter/convertor)."""
    import difflib
    return {w for w in a if not difflib.get_close_matches(w, b, 1, 0.85)}


def match_table(stem):
    """"Match List-I with List-II" whose rows the OCR gave as lines "(a) X (i) Y" -> markdown table, or None (numerals must run i, ii, iii..)."""
    lines = stem.split("\n")
    rows = [(i, ROW.match(l.strip().lstrip("|").strip())) for i, l in enumerate(lines)]
    rows = [(i, m) for i, m in rows if m]
    if len(rows) < 3 or [m[1] for _, m in rows] != list("abcde")[:len(rows)] or [m[3] for _, m in rows] != ROMAN[:len(rows)]:
        return None
    first, last = rows[0][0], rows[-1][0]
    sub = next((re.match(r"^\(([^()]+)\)\s*\(([^()]+)\)$", l.strip()) for l in lines[:first] if re.match(r"^\(([^()]+)\)\s*\(([^()]+)\)$", l.strip()) and not ROW.match(l.strip())), None)
    head = ["List-I" + (f" ({sub[1]})" if sub else ""), "List-II" + (f" ({sub[2]})" if sub else "")]
    keep = [l for i, l in enumerate(lines[:first]) if re.match(r"^\s*match\b", l, re.I) or not re.search(r"list\s*[–-]?\s*I|^\s*\(.*\)\s*$|^\s*\|", l, re.I)]
    table = ["| " + " | ".join(head) + " |", "|---|---|"] + [f"| ({m[1]}) {m[2]} | ({m[3]}) {m[4]} |" for _, m in rows]
    tail = [l for l in lines[last + 1:] if l.strip()]
    return "\n".join([l for l in keep if l.strip()] + [""] + table + [""] + tail).strip()


LEFT = re.compile(r"^\(?([A-Ea-e])[.)]\s*(.*)$")
RIGHT = re.compile(r"^\(?(IV|V|I{1,3}|iv|v|i{1,3})[.)]\s*(.*)$")
ROWRE = re.compile(r"^\(?([A-Ea-e])[.)]\s*(.*?)\s+\(?(IV|V|I{1,3}|iv|v|i{1,3})[.)]\s*(.*)$")


def layer_match(doc, q):
    """A "Match List I with List II" question rebuilt from the PDF text layer (exact characters): rows are found by position, wrapped cells are
    joined, options are split. -> (stem markdown with a table, [4 options]) or None when the layout is not recognised.
    Only for plain-text lists: the layer flattens sub/superscripts, so a question the OCR read as math is left to the OCR."""
    ps = N.pieces(doc, q)
    els = []
    for i, (pn, r) in enumerate(ps):
        for b in doc[pn].get_text("dict", clip=r)["blocks"]:
            for l in b.get("lines", []):
                t = "".join(sp["text"] for sp in l["spans"]).strip()
                if t and not FOOTER.match(t):
                    els.append((i, l["bbox"][1], l["bbox"][3], l["bbox"][0], t))
    els.sort(key=lambda a: (a[0], a[1], a[3]))
    rows = []
    for a in els:  # visual rows: elements level with each other
        if rows and rows[-1][0][0] == a[0] and abs((a[1] + a[2]) / 2 - (rows[-1][0][1] + rows[-1][0][2]) / 2) < 3.5:
            rows[-1].append(a)
        else:
            rows.append([a])
    rows = [sorted(r_, key=lambda a: a[4 - 1]) for r_ in rows]
    text = [" ".join(e[4] for e in r_) for r_ in rows]
    text[0] = re.sub(r"^\d{1,3}\s*\.\s*", "", text[0])
    first = next((i for i, t in enumerate(text) if ROWRE.match(t)), None)
    if first is None:
        return None
    intro = [t for t in text[:first] if not re.match(r"(?i)^\(?list\b.*", t) or re.search(r"(?i)match", t)]
    head = [t for t in text[:first] if re.match(r"(?i)^\(?list", t) and not re.search(r"(?i)match", t)]
    table, i = [], first
    split_x = min((e[3] for e in rows[first] if RIGHT.match(e[4]) and not LEFT.match(e[4])), default=None)
    if split_x is None:
        split_x = rows[first][-2][3] if len(rows[first]) > 2 else None
    while i < len(rows) and not re.match(r"(?i)^(choose|select|\(1\))", text[i]):
        m = ROWRE.match(text[i])
        if m:
            table.append([f"{m[1]}. {m[2]}".strip() if m[1].isupper() else f"({m[1]}) {m[2]}".strip(), f"{m[3]}. {m[4]}".strip() if m[3].isupper() else f"({m[3]}) {m[4]}".strip()])
        elif table:  # a wrapped cell continues the previous row on the left or the right
            for e in rows[i]:
                side = 1 if split_x is not None and e[3] >= split_x - 3 else 0
                table[-1][side] += " " + e[4]
        i += 1
    if len(table) < 3:
        return None
    tail = " ".join(text[i:])
    m = re.search(r"\(1\)", tail)
    if not m:
        return None
    choose, opt_txt = tail[:m.start()].strip(), tail[m.start():]
    parts = re.split(r"\(([1-4])\)", opt_txt)  # ["", "1", text1, "2", text2, ...]
    opts = [parts[k].strip() for k in range(2, len(parts), 2)] if len(parts) == 9 else None
    if not opts or len(opts) != 4:
        return None
    whole = " ".join(text)
    if re.search(r"(^|[\s(])[-\u2013][A-Za-z]|[\uf000-\uf8ff]", whole):  # a Greek letter/symbol the layer dropped (alpha-Thalassemia -> "-Thalassemia")
        return None
    hdr = ["List-I", "List-II"]
    if head:
        h = re.split(r"(?i)\s*list\s*[-–]?\s*II\b", " ".join(head), maxsplit=1)
        if len(h) == 2:
            hdr = [re.sub(r"(?i)^\(?list\s*[-–]?\s*I\b\s*", "List-I ", h[0]).strip() or "List-I", ("List-II " + h[1]).strip()]
    md = ["| " + " | ".join(hdr) + " |", "|---|---|"] + ["| " + " | ".join(c_.replace("|", "/") for c_ in r_) + " |" for r_ in table]
    stem = "\n".join(intro).strip() + "\n\n" + "\n".join(md) + ("\n\n" + choose if choose else "")
    return stem, opts


def layer_options(doc, q):
    """The 4 options from the exact text layer, rows read left to right (a 2x2 option grid the OCR often reads out of order); None if not 4 clean options."""
    text = " ".join(doc[pn].get_text("text", clip=r, sort=True) for pn, r in N.pieces(doc, q))
    text = re.sub(r"\s+", " ", FOOTER.sub(" ", text))
    st, opts = G.split_options(text, "1234")
    if len(opts) != 4 or any(not o.strip() for o in opts):
        return None
    if re.search(r"(^|[\s(])[-\u2013][A-Za-z]|[\uf000-\uf8ff]", text):
        return None
    return opts


def read(paper):
    global FOOT
    c, pdf, doc, qs = A.load(paper)
    FOOT = c.get("mode") == "nta"
    raw = json.loads((REPO / "data" / "review" / f"neet_ug-{paper}" / "read" / "paddle.json").read_text())
    fx = REPO / "tools" / "neet_fixes" / f"{paper}.json"
    fixes = json.loads(fx.read_text()) if fx.exists() else {}
    tf = REPO / "tools" / "jee_text" / "neet_ug" / f"{paper}.json"
    entries, report, audit = {}, {}, []
    for q in qs:
        k = f"q{q['number']:02d}"
        if k in fixes:
            fx_e = dict(fixes[k])
            if fx_e.get("figs") in ("auto", "union"):  # every non-table figure found in the PDF, in order: stem figures first, then option 1..4
                need = len({int(m) for m in re.findall(r"\{fig(\d+)\}", fx_e["stem"] + " ".join(fx_e["options"]))})
                for gap in (7, 4, 3, 2):  # stacked structure options can merge into one box: tighten the clustering until the count matches the {figN} placeholders
                    fl = [f for f in sorted(N.figures(pdf, doc, q, gap=gap, min_h=8), key=lambda f: (f["part"] != "stem", f["part"], f["box"][1], f["box"][0])) if f["kind"] == "figure" or (f["kind"] == "small" and fx_e.get("small"))]  # small drawings are roots/fractions unless the fix says they are structures
                    if fx_e["figs"] == "union" or "stem_box" in fx_e or len(fl) == need:
                        break
                st = [f["box"] for f in fl if f["part"] == "stem"]
                if "stem_box" in fx_e:  # a hand-picked crop replaces what the geometry found in the stem (reaction schemes with text lines)
                    st = [fx_e.pop("stem_box")]
                elif fx_e["figs"] == "union" and st:  # one crop around all stem drawings
                    st = [[min(b[0] for b in st), min(b[1] for b in st), max(b[2] for b in st), max(b[3] for b in st)]]
                fx_e["figs"] = st + [f["box"] for f in fl if f["part"] != "stem"]
            fx_e.pop("small", None)
            entries[k] = {**fx_e, "manual": True}
            continue
        why = []
        text, looped = cut_loops(raw[k]["raw"])
        text = FOOTER.sub("", re.sub(r"^\s*\d{1,3}\s*\.\s*", "", text))
        text = re.sub(r"\n?\s*Answer\s*\([^)]*\)\s*$", "", text)  # never keep the printed key
        text = re.sub(r"\n\s*\d{1,3}\s*$", "", text)  # a bare page number at the end of the crop
        e = G.paddle_entry(text, "1234")
        stem, opts = e["stem"], e["options"]
        garbage = lambda o: not re.search(r"[A-Za-z0-9]", o) or re.search(r"\\ce|chemfig|begin\{array\}|\?", o)
        figs = N.figures(pdf, doc, q, min_h=8 if any(garbage(o) for o in opts) else 20)  # picture options: keep small molecules/symbols too
        tab = [f for f in figs if f["kind"] == "table"]
        fg = [f for f in figs if f["kind"] != "table"]
        lm, lm_ok = None, False
        if re.search(r"(?i)\bmatch\b", stem) and not MATH.search(stem + " ".join(opts)):
            lm = layer_match(doc, q)
            if lm:  # the OCR is the second reader: it may not contain words/digits the exact text layer lacks
                n1, w1 = toks(lm[0] + " " + " ".join(lm[1]))
                n2, w2 = toks(stem + " " + " ".join(opts))
                if not (set(n2) - set(n1) - {"-"}) and not close(w2, w1):
                    stem, opts, lm_ok = lm[0], lm[1], True
                    tab, fg = [], []
                else:
                    lm = None
        if not lm_ok and len(opts) != 4 and not MATH.search(stem + " ".join(opts)) and not any(f["part"] != "stem" for f in fg):
            lo = layer_options(doc, q)  # the OCR is the second reader: it may not have digits/words the exact layer lacks
            if lo:
                n1, w1 = toks(" ".join(lo))
                n2, w2 = toks(" ".join(opts))
                if not (set(n2) - set(n1) - {"-"}) and not close(w2, w1):
                    opts = lo
        strong = bool(STRONG.search(stem))
        # a short drawing next to math is a root/fraction, not a figure, unless the text says "shown in the figure"
        fg = [f for f in fg if f["kind"] != "small" or strong or not MATH.search(stem + " ".join(opts))]
        fg = [dict(f, kind="figure") if f["kind"] == "small" and strong else f for f in fg]
        stem_f = [f for f in fg if f["part"] == "stem"]
        opt_f = {f["part"]: f for f in fg if f["part"] != "stem"}
        pic = sorted(opt_f) == [f"option {i}" for i in range(1, 5)] and len([f for f in fg if f["part"] != "stem"]) == 4
        if looped:
            why.append("OCR looped")
        if any(f["kind"] == "small" for f in fg) and not pic:
            why.append("small figure (maybe math)")
        if fg and not pic and any(f["part"] != "stem" for f in fg):
            why.append("figure in some options only")
        if len(stem_f) > 2:
            why.append(f"{len(stem_f)} stem figures")
        stem0 = stem  # what the OCR read (the reader comparison must not see the table header we add)
        t = match_table(stem) if not lm_ok and re.search(r"(?i)\bmatch\b", stem) else None
        if t:
            stem, tab = t, []
        elif tab:
            why.append("table")
        if pic:
            opts = ["", "", "", ""]  # the OCR of a picture is invented text: the options are the crops
        elif lm_ok:
            pass  # rebuilt from the exact text layer and confirmed by the OCR
        else:
            if len(opts) != 4:
                why.append(f"{len(opts)} options read")
            elif any(not o.strip() for o in opts):
                why.append("empty option")
            n1, w1 = toks(N.text_of(doc, q), q["number"])
            n2, w2 = toks(stem0 + " " + " ".join(opts))
            if c.get("deg8"):  # this text layer encodes the degree sign as the digit 8 ("60°" -> "608"): every OCR degree sign cancels one layer "8"
                n1["8"] = max(0, n1["8"] - (stem0 + " ".join(opts)).count("circ") - (stem0 + " ".join(opts)).count("°"))
            if t and abs(n1["-"] - n2["-"]) == 2:  # a match list: the layer may carry the "List-I  List-II" column-header line (2 hyphens) the OCR leaves out
                n1["-"] = n2["-"]
            if n1 != n2:
                why.append(f"digits differ: layer-only {dict(n1 - n2)} ocr-only {dict(n2 - n1)}")
            miss = close(w1, w2) | close(w2, w1)
            if len(miss) > max(1, 0.1 * len(w1 | w2)):
                why.append(f"words differ: {sorted(miss)[:8]}")
        if strong and not fg and not tab:
            why.append("the text mentions a figure but none was found")
        if why:
            report[k] = why
            continue
        ent = {"stem": stem, "options": opts, "figs": []}
        for f in stem_f:
            ent["figs"].append(f["box"])
            ent["stem"] += f"\n\n{{fig{len(ent['figs'])}}}"
        if pic:
            for i in range(1, 5):
                ent["figs"].append(opt_f[f"option {i}"]["box"])
                ent["options"][i - 1] = f"{{fig{len(ent['figs'])}}}"
            audit.append(k)
        elif fg:
            audit.append(k)
        errs = J.check_entry({"type": "mcq", "options": ["", "", "", ""], "subject": q["subject"]}, ent)  # the same structural checks tools/jee_text.py apply runs
        if errs:
            report[k] = errs
            continue
        entries[k] = ent
    tf.parent.mkdir(parents=True, exist_ok=True)
    tf.write_text(json.dumps(entries, indent=1, ensure_ascii=False))
    rp = REPO / "data" / "pilot" / f"neet_{paper}"
    rp.mkdir(parents=True, exist_ok=True)
    (rp / "report.json").write_text(json.dumps(report, indent=1, ensure_ascii=False))
    (rp / "audit.json").write_text(json.dumps(audit))
    print(f"neet_ug/{paper}: {len(entries)} written ({len(fixes)} hand-fixed), {len(report)} flagged, {len(audit)} with figures to eyeball -> {rp}")
    return report


if __name__ == "__main__":
    read(sys.argv[1])
