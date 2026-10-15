#!/usr/bin/env python3
"""Past-year law papers from Collegedunia's HTML pages (no PDF, no OCR) -> sources/web/collegedunia/<exam>/<paper>.json.

A paper article (`collegedunia.com/news/e-<n>-...question-paper...`) lists the whole paper as HTML: `<div class="question">` blocks with the question,
(A)-(D) options and, in most articles, the correct answer. Each block links "View Solution" to a `collegedunia.com/exams/questions/<slug>` page, one per
passage group, which carries the passage, every question of the group, "The Correct Option is X" and the explanation. The two are joined here:
article = order, wording, options; group page = passage, explanation, and the key when the article has none.
Only papers the pages label with the exam's own year/set are used; sets that Collegedunia marks "memory based" are skipped (see ARTICLES).
    python3 tools/law_cd.py [paper key ...]       (default: all)
"""
import html, json, re, subprocess, sys, time
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "sources/web/collegedunia"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36"
BASE = "https://collegedunia.com"
# key -> (exam dir, year, paper label, article path)
ARTICLES = {
    "clat2023": ("clat", 2023, "UG", "/news/e-47-clat-2023-ug-question-paper-with-answer-key-pdfs"),
    "clat2024": ("clat", 2024, "UG Set A", "/news/e-47-clat-2024-ug-question-paper-with-answer-key"),
    "clat2025": ("clat", 2025, "UG Set A", "/news/e-47-clat-2025-ug-question-paper-set-a-with-answer-key-and-solutions-pdf-available"),
    "clat2026": ("clat", 2026, "UG Set A", "/news/e-47-clat-2026-question-paper-set-a-with-answer-key-and-solutions-pdf-available"),
    "clatpg2022": ("clat_pg", 2022, "PG", "/news/e-1553-clat-pg-2022-question-paper-with-answer-key"),
    "clatpg2023": ("clat_pg", 2023, "PG", "/news/e-47-clat-2023-pg-question-paper-with-answer-key-pdfs"),
    "clatpg2024": ("clat_pg", 2024, "PG Set A", "/news/e-1553-clat-pg-2024-question-paper-with-answer-key"),
    "clatpg2025": ("clat_pg", 2025, "PG Set A", "/news/e-1553-clat-pg-2025-question-paper-set-a-available-download-solutions-and-answer-key-pdf"),
    "clatpg2026": ("clat_pg", 2026, "PG Set A", "/news/e-1553-clat-pg-2026-question-paper-set-a-available-with-answer-key-and-solutions-pdf"),
    "ailet2025": ("ailet", 2025, "B.A.LL.B.", "/news/e-267-ailet-ba-llb-2025-question-paper-available-download-solutions-and-answer-key-pdf"),
    "ailet2026": ("ailet", 2026, "B.A.LL.B.", "/news/e-267-ailet-ba-llb-2026-question-paper-available-download-solutions-and-answer-key-pdf"),
    "ailetllm2025": ("ailet", 2025, "LL.M.", "/news/e-267-ailet-llm-2025-question-paper-available-download-solutions-and-answer-key-pdf"),
    "ailet2022": ("ailet", 2022, "B.A.LL.B.", "/news/e-267-ailet-2022-ba-llb-question-paper-with-answer-key-pdfs-june-26"),
    "ailet2023": ("ailet", 2023, "B.A.LL.B.", "/news/e-267-ailet-2023-ba-llb-question-paper-with-answer-key-pdfs"),
    "ailet2024": ("ailet", 2024, "B.A.LL.B.", "/news/e-267-ailet-2024-ba-llb-question-paper-with-answer-key"),
    "ailetllm2022": ("ailet", 2022, "LL.M.", "/news/e-267-ailet-2022-llm-question-paper-with-answer-key-pdfs-june-26"),
    "ailetllm2023": ("ailet", 2023, "LL.M.", "/news/e-267-ailet-2023-llm-question-paper-with-answer-key-pdfs"),
    "ailetllm2024": ("ailet", 2024, "LL.M.", "/news/e-267-ailet-2024-llm-question-paper-with-answer-key"),
    # other printed sets of the same paper (same questions, other order): they fill the keys the Set A article leaves out
    "clat2024b": ("clat", 2024, "UG Set B", "/news/e-47-clat-2024-ug-question-paper-with-answer-key-set-b"),
    "clat2025b": ("clat", 2025, "UG Set B", "/news/e-47-clat-2025-ug-question-paper-set-b-with-answer-key-and-solutions-pdf-available"),
    "clat2026b": ("clat", 2026, "UG Set B", "/news/e-47-clat-2026-question-paper-set-b-with-answer-key-and-solutions-pdf-available"),
    "clatpg2026b": ("clat_pg", 2026, "PG Set B", "/news/e-1553-clat-pg-2026-question-paper-set-b-available-with-answer-key-and-solutions-pdf"),
    "ailetllm2026": ("ailet", 2026, "LL.M.", "/news/e-267-ailet-llm-2026-question-paper-available-download-solutions-and-answer-key-pdf"),
}
LET = "ABCDE"


def get(url, tries=4):
    for k in range(tries):
        r = subprocess.run(["curl", "-sk", "-A", UA, "-L", "-m", "60", url], capture_output=True)
        if r.returncode == 0 and len(r.stdout) > 2000:
            return r.stdout.decode("utf-8", "ignore")
        time.sleep(5 * (k + 1))
    return ""


def text_of(h):
    h = re.sub(r"<script.*?</script>|<style.*?</style>", "", h, flags=re.S)
    h = re.sub(r"<sup[^>]*>(.*?)</sup>", lambda m: "^" + re.sub(r"<[^>]+>", "", m[1]), h, flags=re.S)
    h = re.sub(r"<sub[^>]*>(.*?)</sub>", lambda m: "_" + re.sub(r"<[^>]+>", "", m[1]), h, flags=re.S)
    h = re.sub(r"<img[^>]*>", " ⟦img⟧ ", h)
    h = re.sub(r"<(?:br|/?p|/?h\d|/?li|/?div|/?tr|/?ul|/?ol)\b[^>]*>", "\n", h)
    h = html.unescape(re.sub(r"<[^>]+>", " ", h)).replace("\xa0", " ")
    return [re.sub(r"\s+", " ", x).strip() for x in h.split("\n") if x.strip()]


def parse_article(h):
    out = []
    for b in re.split(r'<div class="question">', h)[1:]:
        b = b.split("<hr")[0]
        head = b.split('<ul class="options"')[0]
        m = re.search(r"Question\s*(\d+)\s*:?", head)
        opts = [re.sub(r"^\(?[A-Ea-e]\)\s*", "", " ".join(text_of(x))).strip() for x in re.findall(r"<li>(.*?)</li>", b.split("answer-section")[0], re.S)]
        stem = " ".join(text_of(head)).strip()
        stem = re.sub(r"^Question\s*\d+\s*:?\s*", "", stem)
        stem = re.sub(r"\s*(Correct Answer:?|View Solution)\s*$", "", stem).strip()  # (option-less blocks end with the solution link's text)
        ans = re.search(r"Correct Answer:?\s*</strong>\s*\(?([A-Ea-e])\)", b)
        link = re.search(r'href="(https://(?:[a-z]+\.)?(?:collegedunia|cdquestions)\.com/exams/questions/[^"]+)"', b)  # (some articles link the mirror host cdquestions.com)
        if m and stem and (len(opts) >= 2 or link):  # (some articles print the later questions without options: they sit on the linked solution page)
            out.append({"n": int(m[1]), "stem": stem, "options": opts, "key": LET.index(ans[1].upper()) if ans else None, "link": link[1] if link else None})
    return out


def parse_table(h):
    """Table layout (CLAT PG 2024/2025 articles): one <tr> per question = [question + options | answer | explanation]; the passage of a group of
    questions is the "Comprehension:" text just before its table (a <details> 'Read More' block holds the rest of it)."""
    out, passage, n = [], [], 0
    for chunk in re.split(r"(<table[^>]*>.*?</table>)", h, flags=re.S):
        if not chunk.startswith("<table"):
            lines = [x for x in text_of(chunk) if x != "Read More"]
            k = max((i for i, x in enumerate(lines) if x.startswith("Comprehension")), default=None)
            if k is not None:
                passage = [re.sub(r"^Comprehension:?\s*", "", x) for x in lines[k:]]
                passage = [x for x in passage if len(x) > 2]
            continue
        for tr in re.findall(r"<tr[^>]*>(.*?)</tr>", chunk, re.S):
            tds = re.findall(r"<td[^>]*>(.*?)</td>", tr, re.S)
            if len(tds) < 2:
                continue
            td0 = tds[0]
            pm = re.search(r'<div[^>]*FFFFF0[^>]*>(.*?)</details>\s*</div>', td0, re.S)  # the first question of a group carries the group's passage in a tinted box
            if pm:
                passage = [re.sub(r"^Comprehension:?\s*", "", x) for x in text_of(pm[1]) if x != "Read More"]
                passage = [x for x in passage if len(x) > 2]
                td0 = td0.replace(pm[0], "")
            lines = text_of(td0)
            opt = [i for i, x in enumerate(lines) if re.match(r"^\(([1-5A-Ea-e])\)\s*\S", x)]
            if len(opt) < 2:
                continue
            n += 1
            options = [re.sub(r"^\([1-5A-Ea-e]\)\s*", "", lines[i]) for i in opt]
            m = re.match(r"^\(([1-5A-Ea-e])\)", " ".join(text_of(tds[1])))
            key = None
            if m:
                c = m[1].upper()
                key = int(c) - 1 if c.isdigit() else LET.index(c)
                key = key if key < len(options) else None
            out.append({"n": n, "stem": " ".join(lines[:opt[0]]).strip(), "options": options, "key": key, "link": None,
                        "expl": " ".join(text_of(tds[2])) if len(tds) > 2 else "", "passage": passage})
    return out


def parse_group(h):
    """(passage lines, [{stem, options, key, explanation}]) of one /exams/questions/ page."""
    L = text_of(h)
    qi = [i for i, x in enumerate(L) if re.match(r"^Question:\s*\d*$", x)]
    if not qi:
        return [], []
    start = next((i for i, x in enumerate(L[:qi[0]]) if x == "Comprehension"), None)
    passage = [x for x in L[start + 1:qi[0]] if x != "⟦img⟧"] if start is not None else []
    if passage and re.match(r"^(Read|Study|Directions|Answer)\b", passage[0]) and len(passage[0]) < 160:
        passage = passage[1:]
    items = []
    for a, i in enumerate(qi):
        seg = L[i + 1:(qi[a + 1] if a + 1 < len(qi) else len(L))]
        s = next((k for k, x in enumerate(seg) if x == "Show Solution"), None)
        up = next((k for k, x in enumerate(seg) if x.startswith("Updated On:")), None)
        if s is None or up is None:
            continue
        # the exam label ("CLAT UG - 2023" or just "CLAT") sits between the question and "Updated On:"; it ends the stem
        lab = next((k for k, x in enumerate(seg[:up]) if re.search(r" - (?:19|20)\d\d$", x)), None)
        if lab is None:
            lab = up - 1 if up and re.match(r"^(CLAT|AILET)[A-Za-z .()-]{0,30}$", seg[up - 1]) else up
        key = next((LET.index(m[1]) for x in seg if (m := re.match(r"^The Correct Option is ([A-E])$", x))), None)
        ex = []
        if "Solution and Explanation" in seg:
            for x in seg[seg.index("Solution and Explanation") + 1:]:
                if x.startswith("Download Solution") or x == "Was this answer helpful?":
                    break
                ex.append(x)
        hint = next((k for k, x in enumerate(seg) if x == "Show Hint"), None)  # newer pages: question, "Show Hint", hint text, exam label
        ap = next((k for k, x in enumerate(seg) if re.match(r"^Approach Solution - 1$", x)), None)
        if ap is not None and not ex:
            for x in seg[ap + 1:]:
                if x.startswith("Download Solution") or x == "Was this answer helpful?" or re.match(r"^Approach Solution - [2-9]$", x):
                    break
                ex.append(x)
        items.append({"stem": " ".join(seg[:hint if hint is not None and hint < lab else lab]).strip(), "options": [x for x in seg[up + 1:s] if x != "⟦img⟧"], "key": key, "explanation": " ".join(ex)})
    return passage, items


def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())[:80]


_PAGES = {}


def group_page(link):
    """(passage, items) of the solution page a question links to. Only the first question of a passage group has a live page (its id is the group's): a
    later question's own link is a 404, so the ids just before it are tried (same slug, id - 1, - 2 ...)."""
    m = re.search(r"([0-9a-f]{24})$", link)
    for k in range(0, 16 if m else 1):
        u = link if k == 0 else link[:m.start()] + format(int(m[1], 16) - k, "024x")
        if u not in _PAGES:
            h = get(u, tries=3 if k == 0 else 1)  # (the page itself is retried when the site throttles; a guessed sibling id is tried once)
            _PAGES[u] = parse_group(h) if h else ([], [])
            time.sleep(0.3)
        if _PAGES[u][1]:
            return _PAGES[u]
    return [], []


def build(key):
    exam, year, label, path = ARTICLES[key]
    h = get(BASE + path)
    qs = parse_article(h)
    tbl = []
    if not qs:
        tbl = parse_table(h)
    groups = {}
    for q in qs:
        if q["link"] and q["link"] not in groups:
            groups[q["link"]] = group_page(q["link"])
    used, out = {}, []
    okey = lambda opts: "|".join(norm(o) for o in opts)
    for q in qs:
        passage, items = groups.get(q["link"], ([], []))
        taken = used.setdefault(q["link"], set())
        hit = next((k for k, it in enumerate(items) if k not in taken and okey(it["options"]) == okey(q["options"])), None)
        if hit is None:  # options worded a little differently: same stem
            hit = next((k for k, it in enumerate(items) if k not in taken and norm(it["stem"]) == norm(q["stem"])), None)
        it = items[hit] if hit is not None else None
        if it:
            taken.add(hit)
        if len(q["options"]) < 2:  # the article gave the question only: wording and options come from its solution page
            if not it or len(it["options"]) < 2:
                continue
            q = dict(q, options=it["options"])
        k = q["key"] if q["key"] is not None else (it["key"] if it else None)
        conflict = None
        if it and q["key"] is not None and it["key"] is not None and it["key"] != q["key"]:
            # the paper article's "Correct Answer" follows the published key; the question page's own solution is sometimes wrong (CLAT PG 2022 Q2: Legal Positivism for
            # "content is fair and just"), so the article wins, its explanation is dropped and the paper builder flags the question for review
            conflict, it = [q["key"], it["key"]], dict(it, explanation="")
        out.append({"n": q["n"], "stem": it["stem"] if it else q["stem"], "options": q["options"], "site_answer": [k] if k is not None else [], "images": [],
                    "explanation": it["explanation"] if it else "", "passage": " ".join(passage) if it else "", "matched": bool(it),
                    **({"key_conflict": conflict} if conflict else {})})
    for q in tbl:
        out.append({"n": q["n"], "stem": q["stem"], "options": q["options"], "site_answer": [q["key"]] if q["key"] is not None else [], "images": [],
                    "explanation": q["expl"], "passage": " ".join(q["passage"]), "matched": True})
    d = OUT / exam
    d.mkdir(parents=True, exist_ok=True)
    doc = {"url": BASE + path, "title": f"{exam.upper()} {year} {label}", "course": "Collegedunia question paper", "fetched": time.strftime("%Y-%m-%d"),
           "exam": exam, "year": year, "label": label, "groups": len(groups), "questions": out}
    (d / f"{key}.json").write_text(json.dumps(doc, indent=1, ensure_ascii=False))
    keyed = sum(1 for x in out if x["site_answer"])
    print(key, len(out), "questions,", keyed, "keyed,", sum(1 for x in out if x.get("key_conflict")), "conflicts,", sum(1 for x in out if x["explanation"]), "explained,", sum(1 for x in out if x["passage"]), "with passage,", len(groups), "pages", flush=True)


if __name__ == "__main__":
    for k in sys.argv[1:] or ARTICLES:
        build(k)
