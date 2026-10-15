#!/usr/bin/env python3
"""Legal Bites "solved paper" pages (plain HTML, no PDF) -> sources/web/legalbites/<exam>/<paper>.json (same layout as tools/law_cd.py output).

The page prints the passages and, per question, "N. stem" / the option lines (no letters) / "Answer: (x)". A question's options are the 4 lines before its
"Answer:" line; the lines between the previous answer and the question number are a new passage (when they are long enough to be one).
    python3 tools/law_lb.py [paper key ...]
"""
import collections, json, re, sys, time
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import law_cd as cd  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "sources/web/legalbites"
PAPERS = {  # key -> (exam dir, year, label, url); the pages are listed on legalbites.in/clat-study-material-test-series and /clat-pg-study-material-test-series-and-tips
    "clat2011": ("clat", 2011, "UG", "https://www.legalbites.in/clat-ug-2011-solved-paper"),
    "clat2012": ("clat", 2012, "UG", "https://www.legalbites.in/clat-ug-2012-solved-paper"),
    "clat2013": ("clat", 2013, "UG", "https://www.legalbites.in/clat-ug-2013-solved-paper"),
    "clat2014": ("clat", 2014, "UG", "https://www.legalbites.in/clat-ug-2014-solved-paper"),
    "clat2015": ("clat", 2015, "UG", "https://www.legalbites.in/clat-ug-2015-solved-paper"),
    "clat2016": ("clat", 2016, "UG", "https://www.legalbites.in/clat-ug-2016-solved-papers"),
    "clat2017": ("clat", 2017, "UG", "https://www.legalbites.in/clat-ug-2017-solved-paper"),
    "clat2018": ("clat", 2018, "UG", "https://www.legalbites.in/clat-ug-2018-solved-paper"),
    "clat2019": ("clat", 2019, "UG", "https://www.legalbites.in/clat-ug-2019-solved-paper"),
    "clat2020": ("clat", 2020, "UG", "https://www.legalbites.in/clat-ug-2020-solved-paper"),
    "clat2021": ("clat", 2021, "UG", "https://www.legalbites.in/clat-ug-2021-solved-paper"),
    "clat2022": ("clat", 2022, "UG", "https://www.legalbites.in/categories/clat/clat-ug/clat-ug-2022-solved-paper-895790"),
    "clat2023": ("clat", 2023, "UG", "https://www.legalbites.in/categories/clat/clat-ug/clat-ug-2023-solved-paper-895792"),
    "clat2024": ("clat", 2024, "UG", "https://www.legalbites.in/categories/clat/clat-ug/clat-ug-2024-solved-paper-clat-ug-entrance-solved-papers-pdf-1019929"),
    "clat2025": ("clat", 2025, "UG", "https://www.legalbites.in/categories/clat/clat-ug/clat-ug-2025-solved-paper-clat-ug-entrance-solved-papers-pdf-1099527"),
    "clat2026": ("clat", 2026, "UG", "https://www.legalbites.in/categories/clat/clat-ug/clat-ug-2026-solved-paper-answer-key-free-pdf-1224746"),
    "clatpg2016": ("clat_pg", 2016, "PG", "https://www.legalbites.in/clat-pg-2016-solved-paper"),
    "clatpg2017": ("clat_pg", 2017, "PG", "https://www.legalbites.in/clat-pg-2017-solved-paper"),
    "clatpg2018": ("clat_pg", 2018, "PG", "https://www.legalbites.in/clat-pg-2018-solved-paper"),
    "clatpg2019": ("clat_pg", 2019, "PG", "https://www.legalbites.in/clat-pg-2019-solved-paper"),
    "clatpg2020": ("clat_pg", 2020, "PG", "https://www.legalbites.in/clat-pg-2020-solved-paper"),
    "clatpg2021": ("clat_pg", 2021, "PG", "https://www.legalbites.in/clat-pg-2021-solved-paper"),
    "clatpg2022": ("clat_pg", 2022, "PG", "https://www.legalbites.in/categories/clat/clat-pg/clat-pg-2022-solved-paper-897132"),
    "clatpg2023": ("clat_pg", 2023, "PG", "https://www.legalbites.in/categories/clat/clat-pg/clat-pg-2023-solved-paper-897040"),
    "clatpg2024": ("clat_pg", 2024, "PG", "https://www.legalbites.in/categories/clat/clat-pg/clat-pg-2024-solved-paper-clat-pg-entrance-solved-papers-pdf-1029503"),
    "clatpg2025": ("clat_pg", 2025, "PG", "https://www.legalbites.in/categories/clat/clat-pg/clat-pg-2025-solved-paper-clat-pg-entrance-solved-papers-pdf-1099905"),
    "clatpg2026": ("clat_pg", 2026, "PG", "https://www.legalbites.in/categories/clat/clat-pg/clat-pg-2026-solved-paper-clat-pg-entrance-solved-papers-pdf-1224899"),
}
LET = "ABCDE"
ANS = re.compile(r"^Answer\s*[:\-]?\s*\(?([a-eA-E])\)?\b")
QNUM = re.compile(r"^(\d{1,3})\s*[.)]\s*(.*)$")
NOISE = re.compile(r"Click Here|Online Mock|Download PDF|Also Read|Advertisement|Subscribe|Join our|WhatsApp|Telegram", re.I)


DIRS = re.compile(r"^(This section|Follow the|Directions?|Instructions?|Read the|Study the|Answer the|In each of|Each of the|For Questions?)\b", re.I)
RANGE = re.compile(r"questions?\s+(\d+)\s*(?:to|-|–|and)\s*(\d+)", re.I)
SECTION = re.compile(r"^Section\s+[IVX\d]+\b", re.I)


LAST = {}  # per parsed page: how many questions the paper has (declared) and which were withdrawn
KEY_HEAD = re.compile(r"^(Answers?(\s+Key)?|Answer\s+Key)\s*:?$", re.I)
SEC_HEAD = re.compile(r"^(English|Current Affairs|General Knowledge|Legal Reasoning|Legal Aptitude|Logical Reasoning|Quantitative|Reading|Part|Section)\b.{0,70}$", re.I)
OPTL = re.compile(r"^\(?([A-Ea-e])[).]\s+(.*)$|^\(([A-Ea-e])\)\s*(.*)$")
VOID = re.compile(r"^(Withdrawn|Dropped|Deleted|Cancelled|Grace|Bonus|Any)", re.I)


def parse_b(L):
    """Newer pages: the paper first ("N. stem", "(A) option" lines, passages as roman-numbered paragraphs), then an "Answers" table in two columns
    ("1." / "B 61. B"), so the key is read as every "<number>. <letter>" pair after the heading."""
    heads = [i for i, x in enumerate(L) if KEY_HEAD.match(x)]
    ki = next((i for i in heads if any(re.search(r"\bNo\.?$", y) for y in L[i + 1:i + 4])), max(heads, default=None))  # the table's own heading (the page may also say "Answer" elsewhere)
    if ki is None:
        return []
    keys = {}
    tail = " ".join(x for x in L[ki + 1:] if not re.match(r"^(Q\. ?No\.?|Ques\.? No\.?|Correct( Answer( \(Option\))?)?|Answers?|Click Here.*)$", x, re.I))
    for m in re.finditer(r"(?<![\w.])(\d{1,3})\s*[.)]?\s+([A-Da-d]|Withdrawn|Dropped|Deleted|Cancelled|Grace)\b", tail):
        keys.setdefault(int(m[1]), m[2])
    start = next((i for i, x in enumerate(L[:ki]) if re.match(r"^No\. of questions", x, re.I)), -1) + 1
    out, ctx, passage, section, cur, want = [], [], [], "", None, 1

    def close():
        nonlocal cur
        if cur:
            o = cur["opts"]
            if len(o) > 4:  # (a) (b) ... statements inside the stem were taken as options
                cur["stem"] += "\n" + "\n".join("(%s) %s" % (chr(97 + k), t) for k, t in enumerate(o[:-4]))
                cur["opts"] = o[-4:]
            out.append(cur)
        cur = None

    lines = []
    for x in L[start:ki]:
        parts = re.split(r"\s+(?=\([A-Ea-e]\)\s)", x) if re.match(r"^\([A-Ea-e]\)\s", x) else [x]  # "(A) x (B) y" on one line
        lines.extend(parts)
    for x in lines:
        m = re.match(r"^(\d{1,3})\s*[.)]\s*(.+)$", x)
        if m and want - 1 <= int(m[1]) <= want + 3 and (cur is None or len(cur["opts"]) >= 4):  # the page sometimes skips or repeats a printed number
            printed = int(m[1])
            close()
            if ctx:
                passage = [c for c in ctx if not SEC_HEAD.match(c) or len(c) > 90]
                for c in ctx:
                    if SEC_HEAD.match(c) and len(c) <= 90:
                        section = c
                ctx = []
            cur = {"n": want, "printed": printed, "stem": m[2].strip(), "opts": [], "passage": list(passage), "section": section}
            want += 1
            continue
        om = OPTL.match(x)
        if cur is not None and om and (len(cur["opts"]) < 4 or (om[1] or om[3]).upper() == chr(65 + len(cur["opts"]) % 5)):  # (the pages mistype some letters: "(A) (C) (b) (d)")
            cur["opts"].append((om[2] if om[1] else om[4]).strip())
            continue
        if cur is not None and cur["opts"] and len(cur["opts"]) >= 4 or cur is None:
            if cur is not None:
                close()
            ctx.append(re.sub(r"^[IVXLC]{1,6}\.\s+", "", x))  # a new passage / heading: roman-numbered paragraphs
        elif cur is not None and not cur["opts"]:
            cur["stem"] += "\n" + x
        elif cur is not None:
            cur["opts"][-1] += " " + x
    close()
    parse_b.dbg = (keys, out)
    LAST.update(declared=max(keys, default=len(out)), void=sorted(n for n, k in keys.items() if VOID.match(k)))
    res = []
    if keys and len(out) != max(keys):  # a question is missing from the page: only the printed numbers can be trusted, and only when they are unique
        cnt = collections.Counter(q["printed"] for q in out)
        out = [dict(q, n=q["printed"]) for q in out if cnt[q["printed"]] == 1]
    for q in out:
        k = keys.get(q["n"])
        if k is None or VOID.match(k) or len(q["opts"]) != 4:
            continue
        res.append({"n": q["n"], "stem": q["stem"], "options": q["opts"], "site_answer": [LET.index(k.upper())], "images": [], "explanation": "",
                    "passage": "\n\n".join(q["passage"]), "section": q["section"], "matched": True})
    return res


def parse(h, pg=True):
    L = cd.text_of(h)
    # the page opens with the site's menu and an advertisement paragraph for the paper (printed twice); the paper itself starts after "Click Here to Download PDF"
    start = next((i for i, x in enumerate(L) if i > 60 and re.search(r"Click Here to Download", x)), -1) + 1
    if not any(ANS.match(x) for x in L):
        return parse_b([x for x in L[start:] if not (NOISE.search(x) and len(x) < 120) and x not in ("⟦img⟧", "x")])
    L = [x for x in L[start:] if not (NOISE.search(x) and len(x) < 120) and x not in ("⟦img⟧", "x")]
    ai = [i for i, x in enumerate(L) if ANS.match(x) or re.match(r"^Answer\s*[:\-]?\s*(Question\s+)?(Deleted|Dropped|Cancel)", x, re.I)]  # deleted questions keep their slot (no key: skipped)
    out, prev, passage, want, directions, section, grp, pgrp = [], -1, [], 1, "", "", None, None
    for i in ai:
        seg = L[prev + 1:i]
        # the question starts at the last line numbered `want` (questions run 1, 2, 3 ...); a few pages lose a number: then it is the line above the 4 options
        if not ANS.match(L[i]):
            prev = i
            want += 1
            continue
        qs = next((k for k in range(len(seg) - 1, -1, -1) if (m := QNUM.match(seg[k])) and int(m[1]) == want), None)
        if qs is None:  # the page skipped or repeated a number: take the printed one
            qs = next((k for k in range(len(seg) - 1, -1, -1) if (m := QNUM.match(seg[k])) and want - 3 <= int(m[1]) <= want + 3 and len(seg) - k >= 5), None)
            if qs is not None:
                want = int(QNUM.match(seg[qs])[1])
        if qs is None:
            qs = len(seg) - 5 if len(seg) >= 5 else None
        if qs is None or qs < 0 or len(seg) - qs < 5:
            prev = i
            want += 1
            continue
        pre, body = seg[:qs], seg[qs:]
        for x in pre:  # headings and directions between the previous answer and this question
            if SECTION.match(x):
                section, directions, grp = x, "", None
            elif DIRS.match(x) and len(x) < 700:
                directions = x
                rg = RANGE.search(x)
                grp = (int(rg[1]), int(rg[2])) if rg else None  # "Directions for Questions 11 to 15": the passage / task covers exactly those questions
        # passage paragraphs only (puzzle facts are often short lines, so any line counts once the block is long enough to be a passage)
        pre = [x for x in pre if len(x) >= 25 and "⟦img⟧" not in x and not SECTION.match(x) and not (DIRS.match(x) and len(x) < 700)]
        if pre and sum(len(x) for x in pre) > 250:
            passage, pgrp = pre, grp  # the passage belongs to the questions its directions name
        stem_lines, opts = body[:-4], body[-4:]
        m = QNUM.match(stem_lines[0])
        first = m[2] if m and int(m[1]) == want else stem_lines[0]
        rest = stem_lines[1:]
        if not first and rest and not any(x.rstrip().endswith(("?", ":")) for x in rest):  # a set of sentences to be arranged: label them A, B, C ...
            rest = [f"{LET[k]}. {x}" if k < 5 else x for k, x in enumerate(rest)]
        stem = "\n".join(([first] if first else []) + rest).strip()
        inrng = grp is None or grp[0] <= want <= grp[1]
        if directions and inrng and len(directions) <= 300 and (not first or not stem.rstrip().endswith(("?", ":")) and len(stem) < 120):  # a word / idiom / sentence set whose task is only in the directions
            stem = (directions + "\n" + stem).strip()
        key = LET.index(ANS.match(L[i])[1].upper())
        ref = re.search(r"passage|author|paragraph|\btext\b|above|extract|excerpt|facts|principle|according to|statement", stem, re.I)
        fresh = bool(pre) and sum(len(x) for x in pre) > 250  # first question after a new passage
        ptoks = {w for w in re.findall(r"[a-z]{5,}", " ".join(passage).lower())}
        qtoks = {w for w in re.findall(r"[a-z]{5,}", (stem + " " + " ".join(opts)).lower())}
        if pgrp:  # the directions name the questions that share the passage
            ref = pgrp[0] <= want <= pgrp[1]
        else:
            ref = ref or fresh or len(ptoks & qtoks) >= 3  # later questions of the group: they reuse the passage's words
        out.append({"n": want, "stem": stem, "options": [re.sub(r"^\(?[A-Da-d][).]\s+", "", o).strip() for o in opts], "site_answer": [key], "images": [], "explanation": "",
                    "passage": "\n\n".join(passage) if (pg or ref) else "", "section": section, "matched": True})
        want += 1
        prev = i
    LAST.update(declared=want - 1, void=[])
    return out


def build(key):
    exam, year, label, url = PAPERS[key]
    h = cd.get(url)
    qs = parse(h, pg=exam == "clat_pg")
    d = OUT / exam
    d.mkdir(parents=True, exist_ok=True)
    (d / f"{key}.json").write_text(json.dumps({"url": url, "title": f"{exam.upper()} {year} {label}", "course": "Legal Bites solved paper", "fetched": time.strftime("%Y-%m-%d"), "exam": exam,
                                               "year": year, "label": label, "declared": LAST.get("declared", len(qs)), "withdrawn": LAST.get("void", []), "questions": qs}, indent=1, ensure_ascii=False))
    print(key, len(qs), "questions,", sum(1 for q in qs if q["passage"]), "with passage", flush=True)


if __name__ == "__main__":
    for k in sys.argv[1:] or PAPERS:
        build(k)
        time.sleep(1)
