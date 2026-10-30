"""CUET UG papers 2022-2025 from Prepp (text + answer key + explanation per question).

Data: sources/cuet_work/prepp/<slug>.json, written by cuet_recv.py from the `__NEXT_DATA__` of each https://prepp.in/paper/<slug> page (git-ignored).
    python3 cuet_prepp.py inventory          one line per paper
    python3 cuet_prepp.py check2024          Prepp's key vs our 11 NTA-key papers (content/pyq/cuet_ug/2024*.json)
    python3 cuet_prepp.py check2025          Prepp's key vs the NTA final key PDFs that exist (sources/cuet_work/dl25/*.pdf)
    python3 cuet_prepp.py plan               papers kept/skipped (unknown subject, duplicate of an existing paper or of each other, wrong question count)
    python3 cuet_prepp.py tagin              unique questions -> sources/cuet_work/tags_in/<subject>-<n>.json for the tagging agents
    python3 cuet_prepp.py images             download every picture the kept papers use (cdn.prepp.in) -> content/img/cuet_ug/<paper>/
    python3 cuet_prepp.py build              content/pyq/cuet_ug/<paper>.json (needs the tag files tools/papers/data/cuet_prepp/tags/*.json)
Marking: each question's marks/negative marks come from the data (5 / -1); the number to attempt is totalMarks / 5 (2022-24: 40 of 50, General Test
50 of 60; 2025: everything compulsory); a paper with sections keeps section A (compulsory) whole and puts the choice in section B.
"""
import hashlib
import html
import json
import re
import subprocess
import sys
from html.parser import HTMLParser
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
SRC = REPO / "sources/cuet_work/prepp"
DATA = Path(__file__).resolve().parent / "data/cuet_prepp"
MONTHS = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"]
# Prepp subject name (lower) -> (taxonomy subject id, display name, expected number of questions)
SUBJECTS = {
    "physics": ("cu-phy", "Physics", 50), "chemistry": ("cu-chem", "Chemistry", 50), "mathematics": ("cu-math", "Mathematics", 50), "maths": ("cu-math", "Mathematics", 50),
    "applied mathematics": ("cu-math", "Applied Mathematics", 50), "biology": ("cu-bio", "Biology", 50), "accountancy": ("cu-acc", "Accountancy", 50),
    "business studies": ("cu-bst", "Business Studies", 50), "business": ("cu-bst", "Business Studies", 50), "economics": ("cu-econ", "Economics", 50),
    "history": ("cu-hist", "History", 50), "geography": ("cu-geo", "Geography", 50), "political science": ("cu-pols", "Political Science", 50),
    "psychology": ("cu-psy", "Psychology", 50), "sociology": ("cu-soc", "Sociology", 50), "computer science": ("cu-cs", "Computer Science", 50),
    "english": ("cu-eng", "English", 50), "general test": ("cu-gt", "General Test", 60), "general aptitude": ("cu-gt", "General Test", 50),
    "agriculture": ("cu-agri", "Agriculture", 50), "home science": ("cu-home", "Home Science", 50),
    "accountancy book keeping": ("cu-acc", "Accountancy", 50), "accountancy/book keeping": ("cu-acc", "Accountancy", 50),
}


def papers():
    off = json.loads((DATA / "official2025.json").read_text()) if (DATA / "official2025.json").exists() else {}
    for f in sorted(SRC.glob("*.json")):
        d = json.loads(f.read_text())
        if isinstance(d, dict) and d.get("sections") and "id" in d["sections"][0]["questions"][0]:  # second pass (keeps the passage of a question)
            d["file"] = f.stem
            if f.stem in off:  # NTA final key by position (None = the question was dropped); the option order of these two 2025 files is the booklet's
                keys = iter(off[f.stem])
                for s in d["sections"]:
                    for q in sorted(s["questions"], key=lambda q: q["qIndex"]):
                        q["official"] = next(keys)
            yield f.stem, d


def official2025():
    """NTA 2025 final key pages (public for Accountancy, Mathematics and the General Test) -> tools/papers/data/cuet_prepp/official2025.json {prepp slug: [key by question position]}.
    Question Ids run in question order and a dropped question's id is missing from the page. Needs PyMuPDF (the .venv python)."""
    import pymupdf
    out = {}
    for pdf, sub, date in (("Mathematics", "maths", "2025-05-14"), ("Accountancy", "accountancy", "2025-05-15")):
        toks = pymupdf.open(REPO / "sources/cuet_work/dl25" / f"{pdf}.pdf")[0].get_text().split()
        keys, i = {}, toks.index("Key") + 1
        while i + 1 < len(toks):
            if len(toks[i]) == 12 and toks[i].isdigit() and toks[i + 1] in "1234":
                keys[int(toks[i])] = int(toks[i + 1])
                i += 2
            else:
                i += 1
        first, last = min(keys), max(keys)
        for slug, d in papers():
            info = parse_name(d["name"], slug)
            if info and info["date"] == date and info["subject"] == sub:
                n = sum(len(s["questions"]) for s in d["sections"])
                ordered = [keys[k] for k in sorted(keys)]
                assert len(ordered) == n, (slug, len(ordered), n)  # Prepp left the dropped questions out: its questions are the keyed ids, in order
                out[slug] = ordered
                ag = sum(1 for (s0, d0) in [(slug, d)] for p, q in enumerate(sorted((x for s in d0["sections"] for x in s["questions"]), key=lambda x: x["qIndex"]))
                         if [i + 1 for i, o in enumerate(q["options"]) if o["ok"]] == [ordered[p]])
                print(slug[:40], n, "questions; ids", first, "-", last, f"(gaps: {last - first + 1 - n}); Prepp's key agrees on {ag}/{n}")
    (DATA / "official2025.json").write_text(json.dumps(out))


def parse_name(name, slug):
    """'CUET UG 2023 Physics Question Paper (22-May-2023) (Shift 3)' / '... (May 13, 2025) Shift 1' -> dict(year, subject, date 'YYYY-MM-DD', shift)."""
    name = re.sub(r"\s+", " ", name)
    m = re.match(r"CUET UG (?:(\d{4}) )?(.*?)\s+(?:Question )?Paper", name, re.I)
    sub = re.sub(r"\s+", " ", m[2]).strip().lower()
    rest = name[m.end():]
    dm = re.search(r"(\d{1,2})-([A-Za-z]{3})[a-z]*-(\d{4})", rest) or None
    if dm:
        day, mon, yr = int(dm[1]), MONTHS.index(dm[2].lower()) + 1, int(dm[3])
    else:
        dm = re.search(r"([A-Za-z]{3})[a-z]* (\d{1,2}), ?(\d{4})", rest)
        if not dm:
            return None
        day, mon, yr = int(dm[2]), MONTHS.index(dm[1].lower()) + 1, int(dm[3])
    sh = re.search(r"Shift[- ]?(\d)", rest, re.I)
    st = re.search(r"Set ([A-D])", rest, re.I)
    return dict(year=int(m[1] or yr), subject=sub, date=f"{yr}-{mon:02d}-{day:02d}", shift=int(sh[1]) if sh else None, set=st[1].upper() if st else None)


COMMANDS = ("inventory", "check2024", "check2025", "plan", "tagin", "images", "build", "structure", "tagcheck", "skew", "audit", "solvein", "solvecheck", "official2025", "register", "explainin")


def structure():
    """Sections, marks and time of every paper that is not a plain 50-question one (85-question combined papers, 2022, General Test)."""
    for slug, d in papers():
        qs = [q for s in d["sections"] for q in s["questions"]]
        if len(qs) != 50 or d["totalMarks"] != 200 or "2022" in d["name"]:
            print(d["name"][:75], d["totalMarks"], d["totalTime"] // 60, [(x["name"], len(x["questions"])) for x in d["sections"]], {(q["pm"], q["nm"]) for q in qs})


def inventory():
    for slug, d in papers():
        qs = [q for s in d["sections"] for q in s["questions"]]
        nokey = sum(1 for q in qs if not any(o["ok"] for o in q["options"]))
        imgs = sum(1 for q in qs if "<img" in q["text"] or any("<img" in o["c"] for o in q["options"]))
        passages = sum(1 for q in qs if q["parent"])
        info = parse_name(d["name"], slug)
        print(f"{d['name'][:72]:72} {d['totalMarks']:>4}m {d['totalTime'] // 60:>3}min q={len(qs)} sec={[s['name'][:14] for s in d['sections']]} img={imgs} psg={passages} nokey={nokey} {info and info['date']}")


def norm(s):
    return re.sub(r"<[^>]+>|\\\w+|[^A-Za-z0-9]", "", s or "").lower()


def check2024():
    """Prepp's 2024 papers vs our 11 official-key papers: match each of OUR questions by its text in the Prepp paper of the same subject/date, compare the correct option."""
    import difflib
    ours = {}
    for f in (REPO / "content/pyq/cuet_ug").glob("2024*.json"):
        d = json.loads(f.read_text())
        ours[f.stem] = (d["meta"], d["questions"])
    for slug, d in papers():
        m = re.search(r"2024 (.*?) Question Paper \((\d+)-May-2024\)", d["name"])
        if not m:
            continue
        sub, day = m[1], int(m[2])
        cand = [(k, v) for k, v in ours.items() if v[0]["subject"].lower().startswith(sub.lower()[:8]) and int(v[0]["date"][8:]) == day]
        if not cand:
            continue
        pid, (meta, oq) = cand[0]
        pq = [q for s in d["sections"] for q in s["questions"]]
        agree = disagree = nomatch = 0
        bad, posonly = [], []
        for q in oq:
            key = norm(q["stem"])[:70]
            best = max(pq, key=lambda p: difflib.SequenceMatcher(None, key, norm(p["text"])[:70]).ratio())
            if difflib.SequenceMatcher(None, key, norm(best["text"])[:70]).ratio() < 0.8:
                nomatch += 1
                continue
            good = [norm(o["c"]) for o in best["options"] if o["ok"]]
            mine = [norm(q["options"][a]) for a in [q["answer"]] + q.get("alt_answers", []) if a is not None and q["options"][a]]
            if not mine or not good:
                nomatch += 1
            elif set(mine) & set(good):
                agree += 1
            elif [i for i, o in enumerate(best["options"]) if o["ok"]] == [q["answer"]] + q.get("alt_answers", []):
                posonly.append(q["number"])  # same option position, text written differently (maths): counted separately
            else:
                disagree += 1
                bad.append(q["number"])
        print(f"{pid} <- {d['name'][:48]}: agree by text {agree}, by position only {len(posonly)}, disagree {disagree} {bad}, unmatched {nomatch}")


def check2025():
    """The NTA final key pages (Question Id -> key, ids run in question order, dropped ids are missing) vs Prepp's key for the same subject and date."""
    import pymupdf
    for pdf, sub, date in (("Mathematics", "maths", "2025-05-14"), ("Accountancy", "accountancy", "2025-05-15"), ("General%20Aptitude%20Test", "general aptitude", "2025-05-13")):
        f = REPO / "sources/cuet_work/dl25" / f"{pdf}.pdf"
        toks = pymupdf.open(f)[0].get_text().split()
        keys = {}
        i = toks.index("Key") + 1
        while i + 1 < len(toks):
            if re.fullmatch(r"\d{12}", toks[i]) and toks[i + 1] in "1234":
                keys[int(toks[i])] = int(toks[i + 1])
                i += 2
            else:
                i += 1
        first = min(keys)
        cand = [d for _, d in papers() if (parse_name(d["name"], "") or {}).get("date") == date and (parse_name(d["name"], "") or {}).get("subject") == sub]
        for d in cand:
            qs = [q for s in d["sections"] for q in s["questions"]]
            agree = dis = 0
            diff = []
            for pos, q in enumerate(qs):
                k = keys.get(first + pos)
                mine = [i + 1 for i, o in enumerate(q["options"]) if o["ok"]]
                if k is None:
                    continue
                agree, dis = (agree + 1, dis) if mine == [k] else (agree, dis + 1)
                if mine != [k]:
                    diff.append((pos + 1, mine, k))
            print(f"{d['name'][:60]}: official keys {len(keys)}, Prepp agrees {agree}, differs {dis}: {diff}")


# ---------------------------------------------------------------- HTML -> Markdown


class MD(HTMLParser):
    """Prepp HTML (div/p/br/lists/tables/sub/sup/img, \\(..\\) and $..$ maths) -> Markdown with $LaTeX$. Pictures are collected in .imgs (urls) and written as {{IMG<k>}}."""

    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.out, self.imgs, self.stack = [], [], []
        self.table = None
        self.skip = 0

    def w(self, s):
        if self.table is not None and self.table.get("cell") is not None:
            self.table["cell"].append(s)
        else:
            self.out.append(s)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if self.skip or tag in ("script", "style", "annotation"):
            self.skip += tag in ("script", "style", "annotation")
            return
        if tag in ("p", "div", "figure", "ul", "ol", "pre", "caption") and self.table is None:
            self.w("\n\n")
        elif tag == "br":
            self.w("  \n" if self.table is None else " ")
        elif tag == "li":
            self.stack.append(tag)
            self.w("\n" + ("  " * max(0, self.stack.count("li") - 1)) + ("1. " if "ol" in self.stack and self.stack.index("ol") > -1 and self.stack[-2:-1] != ["ul"] else "- "))
        elif tag in ("ul", "ol"):
            self.stack.append(tag)
        elif tag in ("strong", "b"):
            self.w("**")
        elif tag in ("em", "i"):
            self.w("*")
        elif tag in ("h2", "h3", "h4"):
            self.w("\n\n**")
        elif tag == "sup":
            self.w("$^{")
        elif tag == "sub":
            self.w("$_{")
        elif tag == "code":
            self.w("`")
        elif tag == "img" and a.get("src"):
            self.imgs.append(a["src"])
            self.w(f"{{{{IMG{len(self.imgs)}}}}}")
        elif tag == "table":
            self.table = {"rows": [], "cell": None, "row": None, "head": False}
        elif tag == "tr" and self.table is not None:
            self.table["row"] = []
        elif tag in ("td", "th") and self.table is not None:
            self.table["cell"] = []
            self.table["span"] = int(a.get("colspan") or 1) if str(a.get("colspan") or "1").isdigit() else 1
            self.table["head"] = self.table["head"] or (tag == "th" and not self.table["rows"])

    def handle_endtag(self, tag):
        if tag in ("script", "style", "annotation"):
            self.skip = max(0, self.skip - 1)
            return
        if self.skip:
            return
        if tag in ("ul", "ol"):
            if tag in self.stack:
                while self.stack and self.stack.pop() != tag:
                    pass
            self.w("\n")
        elif tag == "li":
            if "li" in self.stack:
                self.stack.reverse()
                self.stack.remove("li")
                self.stack.reverse()
        elif tag in ("strong", "b"):
            self.w("**")
        elif tag in ("em", "i"):
            self.w("*")
        elif tag in ("h2", "h3", "h4"):
            self.w("**\n\n")
        elif tag in ("sup", "sub"):
            self.w("}$")
        elif tag == "code":
            self.w("`")
        elif tag in ("p", "div", "figure", "caption", "pre") and self.table is None:
            self.w("\n\n")
        elif tag in ("td", "th") and self.table is not None and self.table["cell"] is not None:
            c = re.sub(r"\s+", " ", "".join(self.table["cell"])).strip().replace("|", "\\|")
            self.table["row"].append(c)
            self.table["row"] += [""] * (self.table.get("span", 1) - 1)  # colspan: the cell is followed by empty ones so the columns line up
            self.table["cell"] = None
        elif tag == "tr" and self.table is not None and self.table["row"] is not None:
            self.table["rows"].append(self.table["row"])
            self.table["row"] = None
        elif tag == "table" and self.table is not None:
            rows = [r for r in self.table["rows"] if r]
            self.table = None
            if rows:
                n = max(len(r) for r in rows)
                rows = [r + [""] * (n - len(r)) for r in rows]
                self.w("\n\n| " + " | ".join(rows[0]) + " |\n|" + " --- |" * n + "\n" + "".join("| " + " | ".join(r) + " |\n" for r in rows[1:]) + "\n")

    def handle_data(self, data):
        if not self.skip:
            self.w(data)


def md(src, flat=False):
    """-> (markdown, [image urls]); flat=True puts it on one line (an option)."""
    if not src:
        return "", []
    s = src.replace("\\(", "$").replace("\\)", "$").replace("\\[", "$$").replace("\\]", "$$")
    s = re.sub(r"<math\b.*?</math>", lambda m: re.sub(r"<[^>]+>", "", m[0]), s, flags=re.S)  # MathML: keep its text
    p = MD()
    p.feed(s)
    t = html.unescape("".join(p.out)).replace("\xa0", " ").replace("​", "")
    tag = r"</?(p|div|br|table|tr|td|th|span|b|i|strong|em|sub|sup|ul|ol|li|h\d|small|latex|figure|caption|thead|tbody|code|pre)\b[^>]*>"
    if re.search(tag, t):  # markup that was escaped inside the text (&lt;sup&gt;): run it through once more, keeping '<' inside $..$ out of the parser
        t2 = t.replace("<latex>", "$").replace("</latex>", "$")
        t2 = re.sub(r"<img(?![^>]*src=)[^>]*>|figure class=\"[a-z]+\">", "", t2)
        t2 = re.sub(r"\$[^$\n]+\$", lambda m: re.sub(r"</?(?:sup|sub|strong|b|i|em|span|br)\b[^>]*>", "", m[0]).replace("<", "\u0001"), t2)
        q = MD()
        q.feed(t2)
        t = html.unescape("".join(q.out)).replace("\u0001", "<").replace("\xa0", " ")
    t = re.sub(r"\$\s*\$", "", t)  # empty maths left by stripped tags
    if len(re.findall(r"(?<!\\)\$", t)) % 2:  # an odd number of $: money in the text ("$10,000"), escape the amounts, else every $
        t = re.sub(r"(?<!\\)\$(?=\d)", r"\\$", t)
        if len(re.findall(r"(?<!\\)\$", t)) % 2:
            t = re.sub(r"(?<!\\)\$", r"\\$", t)
    t = re.sub(r"[ \t]+\n", "\n", t)
    t = re.sub(r"\n{3,}", "\n\n", t).strip()
    if flat:
        t = re.sub(r"\s*\n\s*", " ", t)
    return t, p.imgs


def sha(q):
    return hashlib.sha1((norm(q["text"]) + "|" + "|".join(norm(o["c"]) for o in q["options"])).encode()).hexdigest()[:12]


# ---------------------------------------------------------------- plan / images / tags / build

TAXO = None


def taxo():
    global TAXO
    if TAXO is None:
        TAXO = {s["id"]: {f"{c['id']}/{t}": f"{c['name']} > {nm}" for c in s["chapters"] for t, nm in c["subtopics"].items()}
                for s in json.loads((REPO / "content/taxonomy.json").read_text())["subjects"] if s["id"].startswith("cu-")}
    return TAXO


def existing():
    """(date, display subject) of the papers we already have with the NTA key (content/pyq/cuet_ug/2024*.json, not rebuilt from Prepp)."""
    out = set()
    for f in (REPO / "content/pyq/cuet_ug").glob("2024*.json"):
        m = json.loads(f.read_text())["meta"]
        if "prepp.in" not in m.get("source_url", ""):
            out.add((m["date"], m["subject"]))
    return out


# Questions whose option data is broken in Prepp (an option swallowed the question and the other options): (paper, number) -> (the options that survive, index of the key).
# The 4th option of these exam questions is not in the source and could not be recovered, so they are shown with 3 (the key is one of them).
OPTION_FIXES = {
    ("20230602-accountancy-s2", 28): (["Bank Account", "Realisation Account", "Capital Account"], 0),
    ("20230606-english-s2", 43): (["The captain along with his team", "are practicing very hard", "for the forthcoming matches"], 1),
    ("20230607-economics-s3", 8): (["(A), (B), (C), and (D) only", "(A), (B), (C), and (E) only", "(A), (B), (D), and (E) only"], 0),
    ("20230607-economics-s3", 19): (["Unexpected destruction of capital good", "Wear and tear of capital good", "Disuse of capital"], 1),
    ("20230611-accountancy-s3", 21): (["Added in main or concerned head", "Subtracted from main head", "Shown in Balance-Sheet as Liability"], 0),
    # Assertive -> Exclamatory: only two fragments survive and the likely real answer ('How well you played!') is not among them: no trustworthy key, left out of scoring
    ("20230601-english-s2", 16): (["You played well!", "Bravo! You played very well!"], None),
}


def expand():
    """(slug, paper) pairs; an 85-question file (Section A + B1 + B2 = two papers of one booklet) becomes one paper per B section:
    Mathematics = A + B1 and Applied Mathematics = A + B2 (Computer Science = A + B1; B2 is Informatics Practices, not in the taxonomy)."""
    for slug, d in papers():
        if len(d["sections"]) == 3 and sum(len(s["questions"]) for s in d["sections"]) == 85:
            a, b1, b2 = d["sections"]
            sub = (parse_name(d["name"], slug) or {})["subject"]
            for tag, b, sname in (("b1", b1, "computer science" if "comput" in sub else "mathematics"), ("b2", b2, "informatics practices" if "comput" in sub else "applied mathematics")):
                e = dict(d, sections=[a, b], totalMarks=250 if d["totalMarks"] == 425 else d["totalMarks"], name=re.sub(r"(CUET UG (?:\d{4} )?)(.*?)(\s+Question)", rf"\g<1>{sname.title()}\g<3>", d["name"], count=1))
                yield f"{slug}-{tag}", e
        else:
            yield slug, d


def plan(verbose=True):
    """-> list of (pid, info, paper) kept; prints why the others are left out."""
    have, kept, seen, skipped = existing(), [], {}, []
    for slug, d in sorted(expand(), key=lambda x: (parse_name(x[1]["name"], x[0]) or {}).get("date", "")):
        info = parse_name(d["name"], slug)
        qs = [q for s in d["sections"] for q in s["questions"]]
        if not info:
            skipped.append((d["name"], "name"))
            continue
        sid, disp, expect = SUBJECTS.get(info["subject"], (None, None, None))
        if not sid:
            skipped.append((d["name"], "subject not in the CUET taxonomy"))
            continue
        if (info["date"], disp) in have:
            skipped.append((d["name"], "already built from the NTA booklet"))
            continue
        bad = [q["qIndex"] + 1 for q in qs if len(q["options"]) != 4 or sum(o["ok"] for o in q["options"]) < 1]
        if len(qs) != expect:
            skipped.append((d["name"], f"{len(qs)} questions, expected {expect}"))
            continue
        if len(bad) > 0.1 * len(qs):
            skipped.append((d["name"], f"{len(bad)} questions without 4 options / a key"))
            continue
        hs = {sha(q) for q in qs}
        dup = next((k for k, (s0, h0) in seen.items() if s0 == sid and len(hs & h0) >= 0.9 * len(hs)), None)
        if dup:
            skipped.append((d["name"], f"same questions as {dup}"))
            continue
        pid = f"{info['date'].replace('-', '')}-{info['subject'].replace(' ', '')}" + (f"-s{info['shift']}" if info["shift"] else "") + (f"-set{info['set']}" if info["set"] else "")
        while pid in seen:
            pid += "b"
        seen[pid] = (sid, hs)
        kept.append((pid, info, d))
    if verbose:
        for n, why in skipped:
            print("skip", n[:70], "|", why)
        from collections import Counter
        c = Counter((i["year"], SUBJECTS[i["subject"]][1]) for _, i, _ in kept)
        print(len(kept), "papers kept;", sum(len([q for s in d["sections"] for q in s["questions"]]) for _, _, d in kept), "questions")
        for (y, s), n in sorted(c.items()):
            print(f"  {y} {s:20} {n}")
    return kept


def imgname(url, part, n, k):
    ext = re.search(r"\.(png|jpe?g|gif|webp|svg)(?:\?|$)", url, re.I)
    return f"q{n:02d}-{part}{k}.{(ext[1].lower() if ext else 'png')}"


def render(html_src, pid, n, part, flat=False):
    """HTML -> (markdown, [(url, local file)]) with {{IMGk}} replaced by the local image link."""
    t, urls = md(html_src, flat)
    files = [(u, imgname(u, part, n, k)) for k, u in enumerate(urls, 1)]
    for k, (u, f) in enumerate(files, 1):
        t = t.replace(f"{{{{IMG{k}}}}}", f"![](img/cuet_ug/{pid}/{f})")
    return t, files


def images():
    todo = []
    for pid, info, d in plan(False):
        for s in d["sections"]:
            for q in s["questions"]:
                n = q["qIndex"] + 1
                for part, src in [("p", q["parent"]), ("s", q["text"]), ("x", q["sol"])] + [(f"o{i}-", o["c"]) for i, o in enumerate(q["options"], 1)]:
                    for u, f in render(src, pid, n, part)[1]:
                        todo.append((u, REPO / "content/img/cuet_ug" / pid / f))
    done = 0
    for u, dest in todo:
        if dest.exists() and dest.stat().st_size > 200:
            continue
        dest.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(["curl", "-sL", "-m", "60", "-A", "Mozilla/5.0", u, "-o", str(dest)])
        done += 1
    print(len(todo), "images,", done, "downloaded")


def tagin():
    out = REPO / "sources/cuet_work/tags_in"
    out.mkdir(parents=True, exist_ok=True)
    by = {}
    for pid, info, d in plan(False):
        sid = SUBJECTS[info["subject"]][0]
        for s in d["sections"]:
            for q in s["questions"]:
                h = sha(q)
                if h not in by.setdefault(sid, {}):
                    n = q["qIndex"] + 1
                    stem, _ = render(q["text"], pid, n, "s")
                    psg = render(q["parent"], pid, n, "p")[0] if q["parent"] else ""
                    opts = [render(o["c"], pid, n, f"o{i}-", True)[0] for i, o in enumerate(q["options"], 1)]
                    by[sid][h] = {"h": h, "passage": psg[:300], "question": stem[:700], "options": opts,
                                  "answer": [i + 1 for i, o in enumerate(q["options"]) if o["ok"]]}
    for sid, qs in by.items():
        items = list(qs.values())
        for k in range(0, len(items), 90):
            (out / f"{sid}-{k // 90 + 1:02d}.json").write_text(json.dumps({"subject": sid, "allowed_tags": taxo()[sid], "questions": items[k:k + 90]}, ensure_ascii=False, indent=1))
        print(sid, len(items), "unique questions ->", (len(items) + 89) // 90, "files")


def audit():
    """Every built CUET paper (content/pyq/cuet_ug/*.json): counts, options, key, tags, images, leftover HTML, LaTeX, marking arithmetic."""
    from collections import Counter
    bad, total, seen_ids = Counter(), 0, set()
    for f in sorted((REPO / "content/pyq/cuet_ug").glob("*.json")):
        d = json.loads(f.read_text())
        m, qs = d["meta"], d["questions"]
        sid = qs[0]["subject"]

        def err(k, n=None):
            bad[k] += 1
            if bad[k] <= 4:
                print("  ", f.stem, n or "", k)

        secs = {s["id"]: s for s in m["sections"]}
        attempt = sum(s.get("attempt_limit", sum(1 for q in qs if q["section"] == s["id"])) for s in m["sections"])
        if attempt * 5 != m["total_marks"]:
            err(f"marks {m['total_marks']} != 5 x attempt {attempt}")
        if [q["number"] for q in qs] != list(range(1, len(qs) + 1)) and not f.stem.endswith("319b"):  # 319b = questions 1-15 and 51-85 of its booklet
            err("numbering")
        for q in qs:
            total += 1
            n = q["number"]
            if q["id"] in seen_ids:
                err("duplicate id", n)
            seen_ids.add(q["id"])
            if q["section"] not in secs:
                err("section", n)
            if (len(q["options"]) != 4 or not all(o.strip() for o in q["options"])) and not q.get("dropped") and "kept only" not in q.get("flag", ""):
                err("options", n)
            if not (isinstance(q["answer"], int) and 0 <= q["answer"] < 4) and not q.get("dropped"):
                err("answer", n)
            if not q["stem"].strip():
                err("empty stem", n)
            if len(q.get("solution", "")) < 40 and "No worked explanation" not in q.get("flag", "") and not q.get("dropped"):
                err("short solution", n)
            if f"{q['chapter']}/{q['subtopic']}" not in taxo().get(sid, {}):
                err("tag not in taxonomy", n)
            if (q["marks"], q["negative"]) != (5, 1):
                err("marks/negative", n)
            for fld in [q["stem"], q["solution"]] + q["options"]:
                if re.search(r"</?(p|div|br|table|tr|td|span|img|b|i|strong|em|sub|sup|ul|li|h\d|small|latex|figure)\b[^>]*>", fld) or "{{IMG" in fld or "&nbsp;" in fld or "&amp;" in fld:
                    err("leftover html", n)
                    break
                if len(re.findall(r"(?<!\\)\$", fld)) % 2:
                    err("unbalanced $", n)
                    break
                for link in re.findall(r"!\[[^\]]*\]\((img/[^)]+)\)", fld):
                    if not (REPO / "content" / link).exists():
                        err("missing image " + link, n)
    print(total, "questions;", dict(bad) or "no problems")


def explainin():
    """Questions whose explanation must be written (the source has none, or it argued for a key that NTA's final key overrides) -> sources/cuet_work/explain_in.json."""
    items = []
    for f in sorted((REPO / "content/pyq/cuet_ug").glob("2*.json")):
        for q in json.loads(f.read_text())["questions"]:
            fl = q.get("flag", "")
            if q["answer"] is not None and ("No worked explanation" in fl or "Key taken from NTA" in fl):
                items.append({"id": q["id"], "question": q["stem"], "options": q["options"], "correct_option": q["answer"] + 1})
    (REPO / "sources/cuet_work/explain_in.json").write_text(json.dumps(items, ensure_ascii=False, indent=1))
    print(len(items), "questions")


def register():
    """content/sources.json gets (or refreshes) the 'cuet_ug_prepp' entry at the END of the object; content/reshuffle.json gets the General Aptitude 2025 paper (its key sits on option 1)."""
    f = REPO / "content/sources.json"
    t = f.read_text()
    d = json.loads(t)
    assert json.dumps(d, indent=1, ensure_ascii=False) + "\n" == t or json.dumps(d, indent=1, ensure_ascii=False) == t, "sources.json formatting changed: edit by hand"
    kept = plan(False)
    d.pop("cuet_ug_prepp", None)
    d["cuet_ug_prepp"] = {
        "kind": "pyq", "exam": "cuet_ug",
        "name": f"CUET UG 2022-2025 computer-based papers by subject and shift ({len(kept)} papers: Physics, Chemistry, Mathematics, Biology, Accountancy, Business Studies, Economics, History, Geography, Political Science, Psychology, Sociology, Computer Science, English, General Test, Agriculture, Home Science)",
        "paper_url": "https://prepp.in/cuet-ug-exam/question%20paper", "key_url": "https://prepp.in/cuet-ug-exam/question%20paper",
        "license": "Question papers: National Testing Agency (CUET UG). Text, answer keys and explanations as published by Prepp (prepp.in); reproduced for education. 2025 Accountancy and Mathematics use NTA's final key.",
        "builder": "tools/papers/cuet_prepp.py", "files": sorted(f"pyq/cuet_ug/{pid}.json" for pid, _, _ in kept), "status": "live"}
    f.write_text(json.dumps(d, indent=1, ensure_ascii=False) + ("\n" if t.endswith("\n") else ""))
    r = REPO / "content/reshuffle.json"
    rt = r.read_text()
    rd = json.loads(rt)
    if "pyq/cuet_ug/20250513-generalaptitude-s1.json" not in rd["files"]:
        rd["files"].append("pyq/cuet_ug/20250513-generalaptitude-s1.json")
        r.write_text(json.dumps(rd, indent=1, ensure_ascii=False) + ("\n" if rt.endswith("\n") else ""))
    print("registered", len(kept), "papers")


def skew():
    """Position of the key in each kept paper (a paper that piles the key on one option needs content/reshuffle.json)."""
    for pid, info, d in plan(False):
        qs = [q for s in d["sections"] for q in s["questions"]]
        c = [0, 0, 0, 0]
        for q in qs:
            ok = [i for i, o in enumerate(q["options"]) if o["ok"]]
            c[ok[0]] += 1
        print(f"{pid:34} {c} {'SKEWED' if max(c) > 0.4 * len(qs) else ''}")


def solvein(per="45"):
    """Blind-solve batches (no key shown): every question of the 2025 papers, and `per` random unique questions of each other (year, subject).
    -> sources/cuet_work/solve_in/<year>-<subject id>-<n>.json; the solvers write tools/papers/data/cuet_prepp/solve/<batch>.json {h: option number or null}."""
    import random
    out = REPO / "sources/cuet_work/solve_in"
    out.mkdir(parents=True, exist_ok=True)
    pool = {}
    for pid, info, d in plan(False):
        sid = SUBJECTS[info["subject"]][0]
        for s in d["sections"]:
            for q in s["questions"]:
                h, n = sha(q), q["qIndex"] + 1
                if len(q["options"]) != 4 or h in pool.get((info["year"], sid), {}):
                    continue
                psg = render(q["parent"], pid, n, "p")[0] if q["parent"] else ""
                pool.setdefault((info["year"], sid), {})[h] = {"h": h, "passage": psg[:2500], "question": render(q["text"], pid, n, "s")[0][:1800],
                                                                  "options": [render(o["c"], pid, n, f"o{i}-", True)[0] for i, o in enumerate(q["options"], 1)]}
    random.seed(7)
    k = 0
    for (year, sid), qs in sorted(pool.items()):
        items = list(qs.values())
        if year != 2025 and len(items) > int(per):
            items = random.sample(items, int(per))
        for j in range(0, len(items), 90):
            (out / f"{year}-{sid}-{j // 90 + 1:02d}.json").write_text(json.dumps({"subject": sid, "year": year, "questions": items[j:j + 90]}, ensure_ascii=False, indent=1))
            k += 1
    print(k, "batches,", sum(len(json.loads(f.read_text())["questions"]) for f in out.glob("*.json")), "questions")


def solvecheck():
    """Prepp's key vs the blind solvers' answers: per year and per paper; writes tools/papers/data/cuet_prepp/disputed.json {h: solver's option}."""
    from collections import Counter, defaultdict
    sol = {}
    for f in (DATA / "solve").glob("*.json"):
        sol.update(json.loads(f.read_text()))
    st, per_paper, disputed = defaultdict(Counter), defaultdict(Counter), {}
    for pid, info, d in plan(False):
        for s in d["sections"]:
            for q in s["questions"]:
                h = sha(q)
                if h not in sol:
                    continue
                key = [i + 1 for i, o in enumerate(q["options"]) if o["ok"]]
                r = "unsolved" if sol[h] is None else "agree" if sol[h] in key else "differ"
                st[info["year"]][r] += 1
                per_paper[pid][r] += 1
                if r == "differ":
                    disputed[h] = sol[h]
    for y, c in sorted(st.items()):
        n = c["agree"] + c["differ"]
        print(y, dict(c), f"differ {100 * c['differ'] / max(1, n):.0f}%")
    (DATA / "disputed.json").write_text(json.dumps(disputed))
    print(len(disputed), "disputed questions")


def tagcheck(only=None):
    """Every batch of sources/cuet_work/tags_in has a tag file with a valid 'chapter/subtopic' (or 'off') for each question. `tagcheck <batch>` checks one."""
    bad = 0
    for f in sorted((REPO / "sources/cuet_work/tags_in").glob("*.json")):
        if only and f.stem != only:
            continue
        b = json.loads(f.read_text())
        t = DATA / "tags" / f.name
        got = json.loads(t.read_text()) if t.exists() else {}
        miss = [q["h"] for q in b["questions"] if q["h"] not in got]
        inv = [(h, v) for h, v in got.items() if v != "off" and v not in b["allowed_tags"]]
        extra = [h for h in got if h not in {q["h"] for q in b["questions"]}]
        if miss or inv or extra:
            bad += 1
            print(f.stem, "missing", len(miss), "invalid", inv[:3], "extra", len(extra))
    print("batches with problems:", bad)


def load_tags():
    tags = {}
    for f in (DATA / "tags").glob("*.json"):
        tags.update(json.loads(f.read_text()))
    return tags


def build():
    tags, kept = load_tags(), plan(False)
    explain = json.loads((DATA / "explain.json").read_text()) if (DATA / "explain.json").exists() else {}  # {question id: explanation} written for questions without a usable source explanation
    disputed = json.loads((DATA / "disputed.json").read_text()) if (DATA / "disputed.json").exists() else {}
    anomalies = []
    from collections import Counter
    common = {pid: Counter(tags[sha(q)] for s in d["sections"] for q in s["questions"] if tags.get(sha(q), "off") != "off").most_common(1)[0][0] for pid, _, d in kept}
    for pid, info, d in kept:
        sid, disp, _ = SUBJECTS[info["subject"]]
        secs, qs = [], []
        for si, s in enumerate(d["sections"]):
            m = re.search(r"Section ([A-Z]\d?)", s["name"] or "")
            secs.append((m[1] if m else chr(65 + si), s["name"] if m else disp, s["questions"]))
        if len(secs) == 1:
            secs[0] = ("A", disp, secs[0][2])
        else:  # A = compulsory part, the other one the subject's own part (Mathematics / Applied Mathematics / Computer Science)
            secs = [(a, "Section A (compulsory)" if a == "A" else f"Section {a} · {disp}", q) for a, _, q in secs]
        total = round(d["totalMarks"] / 5)
        counts = [len(x[2]) for x in secs]
        attempts = [min(total, counts[0])] if len(secs) == 1 else [counts[0], min(counts[1], total - counts[0])] if len(secs) == 2 else None
        assert attempts and sum(attempts) == min(total, sum(counts)), (pid, total, counts)
        rows = []
        for sec, sname, sq in secs:
            for q in sorted(sq, key=lambda q: q["qIndex"]):
                n = len(rows) + 1
                stem, im1 = render(q["text"], pid, q["qIndex"] + 1, "s")
                psg, im2 = render(q["parent"], pid, q["qIndex"] + 1, "p") if q["parent"] else ("", [])
                if psg:
                    stem = "> " + psg.replace("\n", "\n> ") + "\n\n" + stem
                opts = [render(o["c"], pid, q["qIndex"] + 1, f"o{i}-", True)[0] for i, o in enumerate(q["options"], 1)]
                sol = render(q["sol"], pid, q["qIndex"] + 1, "x")[0]
                tag = tags.get(sha(q))
                assert tag and (tag == "off" or tag in taxo()[sid]), (pid, n, tag)
                off = tag == "off"  # the tagger found no place for it in this subject's syllabus: it stays in the paper (the count is the exam's) under the paper's commonest tag, flagged
                if off:
                    tag = common[pid]
                ch, sub = tag.split("/")
                ok = [i for i, o in enumerate(q["options"]) if o["ok"]]
                rid = f"cuet_ug-{pid}-q{n:02d}"
                flags = []
                fix = OPTION_FIXES.get((pid, q["qIndex"] + 1))
                if fix:
                    opts, ok = list(fix[0]), [fix[1] if fix[1] is not None else 0]
                    flags.append(f"The source kept only {len(opts)} of this question's 4 options (the others could not be recovered); the key is as published by the source.")
                overridden = q.get("official") is not None and [q["official"] - 1] != ok
                if overridden:  # the source's key differs from NTA's final key (2025 Accountancy / Mathematics): NTA wins, and the source's explanation (written for its own key) is replaced
                    ok = [q["official"] - 1]
                    flags.append("Key taken from NTA's final answer key (the source's own key differed).")
                row = {"id": rid, "number": n, "section": sec, "subject": sid, "chapter": ch, "subtopic": sub, "type": "mcq", "marks": q["pm"], "negative": 1,  # every CUET MCQ is -1 (a few rows of the 2025 Maths file say 0)
                       "stem": stem, "options": opts, "answer": ok[0], "solution": sol, "images": [], "reviewed": False, "verification": "official_key" if q.get("official") is not None else "source_key"}
                if len(ok) > 1:
                    row["alt_answers"] = ok[1:]
                if len(opts) < 3:  # the source lost the options of this question: shown, but left out of scoring (like a question NTA dropped)
                    row["answer"], row["dropped"] = None, True
                    row.pop("alt_answers", None)
                    flags.append("Left out of scoring: the source data for this question is incomplete (options missing).")
                if re.search(r"will be uploaded soon|^.{0,40}$", sol, re.S) or overridden:
                    ex = explain.get(rid)
                    row["solution"] = ex or (f"**Answer: ({row['answer'] + 1})** {opts[row['answer']]}" if row["answer"] is not None else "No answer: this question was left out of scoring.")
                    if not ex and row["answer"] is not None:
                        flags.append("No worked explanation available for this question.")
                    if ex and ex.startswith("CHECK"):
                        flags.append("Key needs review: the explanation could not confirm it.")
                if q["official"] is None if "official" in q else False:
                    row["dropped"], row["answer"] = True, None
                    flags.append("Dropped by NTA (no key in the final answer key).")
                if disputed.get(sha(q)) is not None and not overridden and row["answer"] is not None and disputed[sha(q)] - 1 != row["answer"]:
                    flags.append(f"Key not confirmed: an independent check chose option {disputed[sha(q)]}, the source's key is option {row['answer'] + 1}. Needs review.")
                if off:
                    flags.append("Tag is approximate: this question does not fit this subject's syllabus list.")
                if flags:
                    row["flag"] = " ".join(flags)
                if (q["pm"], q["nm"]) != (5, 1):
                    anomalies.append((pid, n, q["pm"], q["nm"]))
                rows.append(row)
        dd = info["date"]
        label = f"{disp} · {int(dd[8:])} {MONTHS[int(dd[5:7]) - 1].title()}" + (f" · Shift {info['shift']}" if info["shift"] else "") + (f" · Set {info['set']}" if info["set"] else "")
        free = sum(attempts) == sum(counts)
        meta = {"source": f"CUET UG {info['year']} · {label}", "exam": "cuet_ug", "year": info["year"], "paper": pid, "label": label, "date": dd, "subject": disp, "duration_min": d["totalTime"] // 60,
                "total_marks": d["totalMarks"], "interface": "jee", "option_labels": "1234", "practice": True, "source_url": f"https://prepp.in/paper/{d['file']}",
                "license": "Question paper: National Testing Agency (CUET UG). Text, answer key and explanations as published by Prepp (prepp.in); reproduced for education.",
                "sections": [{"id": a, "name": b, "group": disp, "type": "mcq", **({} if free else {"attempt_limit": at})} for (a, b, _), at in zip(secs, attempts)], "negative_fraction": {},
                "notes": (f"Answer all {sum(counts)}" if free else f"Answer any {total} of {sum(counts)}" + (" (all of Section A, the rest from the choice section)" if len(secs) == 2 else "")) +
                         f": +5 correct, -1 wrong, {d['totalTime'] // 60} min, {d['totalMarks']} marks. Key as published by Prepp (it matched NTA's final key wherever we could compare)."}
        out = REPO / "content/pyq/cuet_ug" / f"{pid}.json"
        out.write_text(json.dumps({"meta": meta, "questions": rows}, indent=1, ensure_ascii=False))
    print(len(kept), "papers built; marks anomalies:", anomalies[:10])


if __name__ == "__main__":
    cmd = sys.argv[1] if len(sys.argv) > 1 else "build"  # tools/build_all.py runs every builder without arguments
    assert cmd in COMMANDS
    if cmd == "build" and not SRC.exists():
        sys.exit(0)  # the scrape (git-ignored) is not on this machine: keep the committed content/pyq/cuet_ug files
    globals()[cmd](*sys.argv[2:])
