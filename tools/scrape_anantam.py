#!/usr/bin/env python3
"""Fetch Anantam IAS MCQ pages (static HTML; robots.txt says `Content-Signal: ai-train=yes, search=yes, ai-input=yes`, so AI use of the content is explicitly allowed).

Page layout: <article data-aaq="mcq"> stem in .aaq-q__body (paragraphs + <ol> statements), options in li.aaq-mcq-single__option[data-correct="1"], explanation in
.aaq-mcq-single__expl, chips = subject / topic (/mcq-subject/<s>/, /mcq-topic/<t>/) and the exam year (/year-asked-in/<y>/) for past-year items.
Past-year questions (year chip or an upsc-prelims-<year> slug) are NOT stored here: this is the non-PYQ bank.

Usage: python3 tools/scrape_anantam.py <pool>            e.g. upsc_cse   (lists the mcq sitemaps, fetches every non-PYQ page; resumable)
       python3 tools/scrape_anantam.py <pool> --pyq      UPSC Prelims GS Paper I past-year papers, one file per year: sources/web/anantam/pyq_<pool>/<year>.json (2013-2026, 100 questions each)
Writes sources/web/anantam/<pool>/<subject>.json = {url, title, course, questions: [{n, stem, options, site_answer (0-based), images, explanation, topic}]} (schema of tools/scrape_edurev.py).
One request per 0.5 s.
"""
import html, json, re, sys, time, urllib.request
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from scrape_edurev import text  # noqa: E402

OUT = Path(__file__).resolve().parent.parent / "sources/web/anantam"
BASE = "https://anantamias.com"


def get(u):
    for wait in (5, 20, 60, None):
        try:
            return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read().decode("utf-8", "ignore")
        except Exception as e:
            if wait is None or "404" in str(e):
                return ""
            time.sleep(wait)


def urls():
    out = []
    for i in range(1, 30):
        x = get(f"{BASE}/mcq-sitemap{i}.xml")
        if not x:
            break
        out += re.findall(r"<loc>([^<]+)</loc>", x)
    return out


def body(h):
    """.aaq-q__body -> text with <ol> statements numbered (the JSON-LD copy loses the numbers, so the HTML is the source)."""
    m = re.search(r'<div class="aaq-q__body">(.*?)</div><ol class="aaq-mcq-single__options">', h, re.S)
    if not m:  # no stem container: the schema.org Question text, only when it is a plain one-paragraph question (its statement lists lose their numbers)
        ld = re.search(r'"@type":"Question".*?"text":"((?:[^"\\]|\\.)*)"', h, re.S)
        t = html.unescape(json.loads('"' + ld[1] + '"')).strip() if ld else ""
        return t if t and "\n\n\n" not in t else None
    b = m[1]
    b = re.sub(r"<ol[^>]*>(.*?)</ol>", lambda o: "".join(f"\n{n}. {text(li)}\n" for n, li in enumerate(re.findall(r"<li[^>]*>(.*?)</li>", o[1], re.S), 1)), b, flags=re.S)
    b = re.sub(r"<table.*?</table>", "", b, flags=re.S) if "<table" in b and "<td" not in b else b
    return re.sub(r"\n{3,}", "\n\n", text(b, tokens=False).replace("\r", "")).strip()


def statements(stem):
    """Older pages run numbered statements together on one line ("... if 1. Price of ... 2. Price of ..."): one per line, in sequence, and the closing question on its own line."""
    pos = 0
    for n in range(1, 10):
        m = re.compile(rf"(?<![\d.])\b{n}\.\s").search(stem, pos)
        if not m:
            break
        if m.start() and stem[m.start() - 1] == " ":
            stem = stem[:m.start() - 1] + "\n\n" + stem[m.start():]
            pos = m.end() + 1
        else:
            pos = m.end()
    return re.sub(r"\s+(Which of the (?:statements?|above)|Select the correct answer|How many of the)", r"\n\n\1", stem, count=1) if n > 2 else stem


def parse(u, h, pyq=False):
    chips = re.findall(r'class="aaq-chip[^"]*" href="([^"]+)">([^<]*)<', h)
    is_pyq = any("/year-asked-in/" in c[0] for c in chips) or bool(re.search(r"/mcq/upsc-prelims-\d", u))
    if pyq is not None and is_pyq != pyq:
        return None  # the other kind (pyq=None: take every page, whatever it is)
    stem = body(h)
    opts = re.findall(r'<li class="aaq-mcq-single__option" data-letter="[a-e]" data-correct="([01])">.*?<span class="aaq-mcq-single__option-text">(.*?)</span></li>', h, re.S)
    if not stem or len(opts) < 2 or sum(c == "1" for c, _ in opts) != 1:
        return None
    ex = re.search(r'<div class="aaq-mcq-single__expl"><h2>Explanation</h2><div>(.*?)</div></div>', h, re.S)
    subj = next((n for hr, n in chips if hr.startswith("/mcq-subject/")), "")
    topic = next((n for hr, n in chips if hr.startswith("/mcq-topic/")), "")
    imgs = re.findall(r"<img[^>]*src=[\"']([^\"']+)", h[h.find('data-aaq="mcq"'):h.find("aaq-mcq-single__actions")])
    exam_chip = next((n for hr, n in chips if "/year-asked-in/" in hr), "") or next((n for hr, n in chips if "/mcq-paper/" in hr), "")
    return subj, {"exam_chip": html.unescape(exam_chip), "stem": statements(html.unescape(stem)), "options": [text(o, tokens=False) for _, o in opts], "site_answer": [i for i, (c, _) in enumerate(opts) if c == "1"][:1], "images": imgs,
                  "stem_imgs": [], "opt_imgs": [[] for _ in opts], "explanation": text(ex[1], tokens=False) if ex else "", "topic": html.unescape(topic), "url": u}


def other_main(pool):
    """Every /mcq/ page that is not a standard upsc-prelims-<year> slug (state-PSC papers such as GPSC 2026, a few irregular UPSC / CSAT pages): sources/web/anantam/pyq_other_<pool>/<exam chip>.json."""
    d = OUT / f"pyq_other_{pool}"
    d.mkdir(parents=True, exist_ok=True)
    by = {}
    for u in [u for u in urls() if not re.search(r"/mcq/upsc-prelims-\d", u)]:
        h = get(u)
        r = parse(u, h, pyq=None) if h else None
        time.sleep(0.4)
        if not r:
            continue
        chip = r[1]["exam_chip"] or "unlabelled"
        f = by.setdefault(chip, {"url": f"{BASE}/mcq-paper/", "title": f"Anantam IAS · {chip}", "course": chip, "fetched": time.strftime("%Y-%m-%d"), "questions": []})
        f["questions"].append(dict(r[1], n=len(f["questions"]) + 1, subject=r[0]))
    for chip, f in by.items():
        (d / (re.sub(r"[^a-z0-9]+", "-", chip.lower()).strip("-") + ".json")).write_text(json.dumps(f, indent=1, ensure_ascii=False))
        print(chip, len(f["questions"]), flush=True)


def pyq_main(pool):
    """Past-year UPSC Prelims GS-I: /mcq/upsc-prelims-<year>-gs-question-<NNN>/ (2026: ...-gs1-q<NN>/). Question number = the slug's number (= the paper's number)."""
    d = OUT / f"pyq_{pool}"
    d.mkdir(parents=True, exist_ok=True)
    todo = [u for u in urls() if re.search(r"/mcq/upsc-prelims-(\d{4})-gs", u)]
    print(len(todo), "past-year pages", flush=True)
    for i, u in enumerate(todo, 1):
        m = re.search(r"/mcq/upsc-prelims-(\d{4})-gs1?-(?:question-)?q?(\d+)/?$", u)
        if not m:
            continue
        year, n = m[1], int(m[2])
        f = d / f"{year}.json"
        paper = json.loads(f.read_text()) if f.exists() else {"url": f"{BASE}/year-asked-in/{year}/", "title": f"UPSC Civil Services Prelims {year}: General Studies Paper I", "course": f"UPSC CSE Prelims {year} Paper I", "year": int(year), "fetched": time.strftime("%Y-%m-%d"), "questions": []}
        if any(q["n"] == n for q in paper["questions"]):
            continue
        h = get(u)
        r = parse(u, h, pyq=True) if h else None
        if r:
            paper["questions"].append(dict(r[1], n=n, subject=r[0]))
            paper["questions"].sort(key=lambda q: q["n"])
            f.write_text(json.dumps(paper, indent=1, ensure_ascii=False))
        else:
            print("skipped", u, flush=True)
        if i % 50 == 0:
            print(i, "/", len(todo), flush=True)
        time.sleep(0.5)


if __name__ == "__main__":
    pool = sys.argv[1]
    if "--other" in sys.argv:
        other_main(pool)
        sys.exit(0)
    if "--pyq" in sys.argv:
        pyq_main(pool)
        sys.exit(0)
    (OUT / pool).mkdir(parents=True, exist_ok=True)
    seen_f = OUT / pool / "_seen.json"
    seen = set(json.loads(seen_f.read_text())) if seen_f.exists() else set()
    by = {}
    for f in (OUT / pool).glob("*.json"):
        if not f.name.startswith("_"):
            d = json.loads(f.read_text())
            by[d["course"]] = d
    todo = [u for u in urls() if u not in seen and not re.search(r"/mcq/upsc-prelims-\d", u)]
    print(len(todo), "pages to fetch", flush=True)
    for i, u in enumerate(todo, 1):
        h = get(u)
        r = parse(u, h) if h else None
        seen.add(u)
        if r:
            subj, q = r
            d = by.setdefault(subj, {"url": f"{BASE}/mcq-subject/", "title": f"Anantam IAS · {subj}", "course": subj, "fetched": time.strftime("%Y-%m-%d"), "questions": []})
            q["n"] = len(d["questions"]) + 1
            d["questions"].append(q)
        if i % 25 == 0 or i == len(todo):
            seen_f.write_text(json.dumps(sorted(seen)))
            for subj, d in by.items():
                (OUT / pool / (re.sub(r"[^a-z0-9]+", "-", subj.lower()).strip("-") or "unsorted")).with_suffix(".json").write_text(json.dumps(d, indent=1, ensure_ascii=False))
            print(i, "/", len(todo), sum(len(d["questions"]) for d in by.values()), "kept", flush=True)
        time.sleep(0.5)
