#!/usr/bin/env python3
"""Legal Bites "solved paper" pages (plain HTML, no PDF) -> sources/web/legalbites/<exam>/<paper>.json (same layout as tools/law_cd.py output).

The page prints the passages and, per question, "N. stem" / the option lines (no letters) / "Answer: (x)". A question's options are the 4 lines before its
"Answer:" line; the lines between the previous answer and the question number are a new passage (when they are long enough to be one).
    python3 tools/law_lb.py [paper key ...]
"""
import json, re, sys, time
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import law_cd as cd  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "sources/web/legalbites"
PAPERS = {  # key -> (exam dir, year, label, url)
    "clatpg2019": ("clat_pg", 2019, "PG", "https://www.legalbites.in/clat-pg-2019-solved-paper"),
    "clatpg2020": ("clat_pg", 2020, "PG", "https://www.legalbites.in/clat-pg-2020-solved-paper"),
    "clatpg2021": ("clat_pg", 2021, "PG", "https://www.legalbites.in/clat-pg-2021-solved-paper"),
    "clatpg2022": ("clat_pg", 2022, "PG", "https://www.legalbites.in/categories/clat/clat-pg/clat-pg-2022-solved-paper-897132"),
    "clatpg2023": ("clat_pg", 2023, "PG", "https://www.legalbites.in/categories/clat/clat-pg/clat-pg-2023-solved-paper-897040"),
    "clat2019": ("clat", 2019, "UG", "https://www.legalbites.in/clat-ug-2019-solved-paper"),
    "clat2020": ("clat", 2020, "UG", "https://www.legalbites.in/clat-ug-2020-solved-paper"),
    "clat2023": ("clat", 2023, "UG", "https://www.legalbites.in/categories/clat/clat-ug/clat-ug-2023-solved-paper-895792"),
}
LET = "ABCDE"
ANS = re.compile(r"^Answer\s*[:\-]?\s*\(?([a-eA-E])\)?\b")
QNUM = re.compile(r"^(\d{1,3})\s*[.)]\s*(.*)$")
NOISE = re.compile(r"Click Here|Online Mock|Download PDF|Also Read|Advertisement|Subscribe|Join our|WhatsApp|Telegram", re.I)


def parse(h, pg=True):
    L = [x for x in cd.text_of(h) if not NOISE.search(x)]
    ai = [i for i, x in enumerate(L) if ANS.match(x)]
    out, prev, passage, want = [], -1, [], 1
    for i in ai:
        seg = L[prev + 1:i]
        # the question starts at the last line numbered `want` (questions run 1, 2, 3 ...); a few pages lose a number: then it is the line above the 4 options
        qs = next((k for k in range(len(seg) - 1, -1, -1) if (m := QNUM.match(seg[k])) and int(m[1]) == want), None)
        if qs is None:
            qs = len(seg) - 5 if len(seg) >= 5 else None
        if qs is None or qs < 0 or len(seg) - qs < 5:
            prev = i
            want += 1
            continue
        pre, body = seg[:qs], seg[qs:]
        pre = [x for x in pre if len(x) >= 100 and "⟦img⟧" not in x]  # passage paragraphs only (the first chunk also holds the page's menu and headings)
        if pre and sum(len(x) for x in pre) > 250:
            passage = pre
        stem_lines, opts = body[:-4], body[-4:]
        m = QNUM.match(stem_lines[0])
        stem = " ".join([m[2] if m and int(m[1]) == want else stem_lines[0]] + stem_lines[1:]).strip()
        key = LET.index(ANS.match(L[i])[1].upper())
        ref = re.search(r"passage|author|paragraph|\btext\b|above|extract|excerpt|facts|principle|according to|statement", stem, re.I)
        fresh = bool(pre) and sum(len(x) for x in pre) > 250  # first question after a new passage
        ptoks = {w for w in re.findall(r"[a-z]{5,}", " ".join(passage).lower())}
        qtoks = {w for w in re.findall(r"[a-z]{5,}", (stem + " " + " ".join(opts)).lower())}
        ref = ref or fresh or len(ptoks & qtoks) >= 3  # later questions of the group: they reuse the passage's words
        out.append({"n": want, "stem": stem, "options": [re.sub(r"^\(?[A-Da-d][).]\s+", "", o).strip() for o in opts], "site_answer": [key], "images": [], "explanation": "",
                    "passage": " ".join(passage) if (pg or ref) else "", "matched": True})
        want += 1
        prev = i
    return out


def build(key):
    exam, year, label, url = PAPERS[key]
    h = cd.get(url)
    qs = parse(h, pg=exam == "clat_pg")
    d = OUT / exam
    d.mkdir(parents=True, exist_ok=True)
    (d / f"{key}.json").write_text(json.dumps({"url": url, "title": f"{exam.upper()} {year} {label}", "course": "Legal Bites solved paper", "fetched": time.strftime("%Y-%m-%d"), "exam": exam,
                                               "year": year, "label": label, "questions": qs}, indent=1, ensure_ascii=False))
    print(key, len(qs), "questions,", sum(1 for q in qs if q["passage"]), "with passage", flush=True)


if __name__ == "__main__":
    for k in sys.argv[1:] or PAPERS:
        build(k)
        time.sleep(1)
