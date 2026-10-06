#!/usr/bin/env python3
"""EduRev "MCQs: ..." documents of the CA Foundation notes (Q1: stem / (a)-(d) / Ans: (b) / Explanation) -> sources/web/edurev/ca_foundation/doc<id>.json, the schema
tools/webbank.py reads (same as tools/scrape_edurev.py's tests).
    python3 tools/ca_edurev_docs.py discover      # crawl the course pages -> sources/web/edurev/ca_foundation_docs.txt (doc id + slug)
    python3 tools/ca_edurev_docs.py scrape        # fetch every listed document
EduRev is rate limited (403 when hit fast): one request at a time with a pause and back-off, as in scrape_edurev.py.
"""
import html, json, re, sys, time, urllib.error, urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "sources/web/edurev/ca_foundation"
LIST = REPO / "sources/web/edurev/ca_foundation_docs.txt"
COURSES = ["15824_Business-Economics-for-CA-Foundation", "15857_Quantitative-Aptitude-for-CA-Foundation", "16687_Mock-Tests-Past-Year-Papers-for-CA-Foundation",
           "173965_3-Months-Preparation-for-CA-Foundation", "55440_Crash-Course-for-CA-Foundation"]
UA = {"User-Agent": "Mozilla/5.0"}


def get(url):
    for wait in (20, 40, 80, 160, None):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read().decode("utf-8", "ignore")
        except urllib.error.HTTPError as e:
            if e.code not in (403, 429) or wait is None:  # a 500 is the site's own broken page: skip it at once
                raise
            time.sleep(wait)


def discover():
    docs = {}
    for c in COURSES:
        h = get(f"https://edurev.in/courses/{c}")
        topics = sorted(set(re.findall(r'(/[a-z0-9-]+-exam/[a-z0-9-]+/topic/[a-z0-9-]+)', h)) | set(re.findall(r'(/chapter/\d+_[A-Za-z0-9-]+)', h, re.I)))
        pages = [h]
        for t in topics:
            try:
                pages.append(get("https://edurev.in" + t))
            except Exception as e:
                print("skip", t, e)
            time.sleep(0.3)
        for p in pages:
            for i, slug in re.findall(r'/t/(\d+)/([A-Za-z0-9_-]+)', p):
                docs.setdefault(i, slug)
        print(c, len(topics), "topics,", len(docs), "documents so far", flush=True)
    keep = {i: s for i, s in docs.items() if re.search(r"mcq|quiz|question|practice", s, re.I)}
    LIST.write_text("".join(f"{i} {s}\n" for i, s in sorted(keep.items(), key=lambda x: int(x[0]))))
    print(len(docs), "documents,", len(keep), "look like MCQ sets")


def text(h):
    h = re.sub(r"<sup[^>]*>(.*?)</sup>", lambda m: f"$^{{{re.sub(r'<[^>]+>', '', m[1])}}}$", h, flags=re.S)
    h = re.sub(r"<sub[^>]*>(.*?)</sub>", lambda m: f"$_{{{re.sub(r'<[^>]+>', '', m[1])}}}$", h, flags=re.S)
    h = re.sub(r"<br\s*/?>|</p>|</li>|</div>|</h\d>", "\n", h)
    return html.unescape(re.sub(r"<[^>]+>", "", h))


def parse(page):
    """-> (title, breadcrumb, [question rows]) for a document page."""
    title = (re.search(r"<h1[^>]*>(.*?)</h1>", page, re.S) or re.search(r"<title>(.*?)</title>", page, re.S))[1]
    title = re.sub(r"\s+", " ", text(title)).strip()
    crumbs = " › ".join(re.sub(r"\s+", " ", text(x)).strip() for x in re.findall(r'"name":\s*"([^"]+)"', page.split('"BreadcrumbList"', 1)[1][:1500])) if '"BreadcrumbList"' in page else ""
    body = re.sub(r"<script.*?</script>|<style.*?</style>", "", page, flags=re.S)
    body = re.sub(r"[ \t\xa0]+", " ", text(body))  # EduRev prints a question's lines without line breaks: "stem(a) x(b) y(c) z(d) wAns: (b)Explanation: ..."
    rows = []
    start = re.search(r"\bQ\s*1\s*[:.]", body)
    if not start:
        return title, crumbs, rows
    chunks = re.split(r"\bQ\s*(\d{1,3})\s*[:.]\s*", body[start.start():])
    for n, c in zip(chunks[1::2], chunks[2::2]):
        m = re.search(r"Ans(?:wer)?\s*[:.]?\s*\(?([a-dA-D])\)", c)
        if not m:
            continue
        head, expl = c[:m.start()], re.sub(r"^\s*Explanation\s*:?", "", c[m.end():].strip())
        expl = re.split(r"Join for Free|Download as PDF|FAQs on|The document .{0,120} is a part of", expl)[0].strip()
        marks = [(x.start(), x.end(), x[1]) for x in re.finditer(r"\(([a-d])\)", head)]
        chain = None
        for i in [j for j, x in enumerate(marks) if x[2] == "a"][::-1]:
            seq = [marks[i]] + [next((x for x in marks[i + 1:] if x[2] == L), None) for L in "bcd"]
            if None not in seq and all(seq[k][0] < seq[k + 1][0] for k in range(3)):
                chain = seq
                break
        if not chain:
            continue
        stem = head[:chain[0][0]].strip()
        ends = [x[0] for x in chain[1:]] + [len(head)]
        opts = [re.sub(r"\s+", " ", head[x[1]:e]).strip() for x, e in zip(chain, ends)]
        if not stem or not all(opts):
            continue
        rows.append({"n": int(n), "stem": re.sub(r"\s+", " ", stem), "options": opts, "site_answer": ["abcd".index(m[1].lower())], "images": [], "explanation": re.sub(r"\s+", " ", expl)[:600]})
    return title, crumbs, rows
    chunks = re.split(r"\n\s*Q\s*(\d{1,3})\s*[:.]\s*", body[start.start():])
    for n, c in zip(chunks[1::2], chunks[2::2]):
        m = re.search(r"\n\s*Ans(?:wer)?\s*[:.]?\s*\(?([a-dA-D])\)?", c)
        if not m:
            continue
        head, expl = c[:m.start()], c[m.end():]
        expl = re.split(r"\n\s*Q\s*\d{1,3}\s*[:.]|Join for Free|Download as PDF", re.sub(r"^\s*Explanation\s*:?", "", expl.strip()))[0].strip()
        parts = re.split(r"(?:^|\n)\s*\(([a-dA-D])\)\s*", head)
        if len(parts) < 9 or [p.lower() for p in parts[1::2][:4]] != list("abcd"):
            continue
        stem = parts[0].strip()
        opts = [re.sub(r"\s+", " ", o).strip() for o in parts[2::2][:4]]
        if not stem or not all(opts):
            continue
        rows.append({"n": int(n), "stem": re.sub(r"[ \t]*\n[ \t]*", "\n", stem).strip(), "options": opts, "site_answer": ["abcd".index(m[1].lower())], "images": [], "explanation": re.sub(r"\s+", " ", expl)[:600]})
    return title, crumbs, rows


def scrape():
    OUT.mkdir(parents=True, exist_ok=True)
    total = 0
    for line in LIST.read_text().splitlines():
        i, slug = line.split(" ", 1)
        f = OUT / f"doc{i}.json"
        if f.exists():
            continue
        try:
            page = get(f"https://edurev.in/t/{i}/{slug}")
        except Exception as e:
            print(i, "error", e)
            continue
        title, crumbs, rows = parse(page)
        ok = re.search(r"CA\s*Foundation", crumbs + " " + title, re.I) and rows
        print(i, "KEEP" if ok else "skip", len(rows), "|", title[:60], "|", crumbs[-70:], flush=True)
        if ok:
            f.write_text(json.dumps({"url": f"https://edurev.in/t/{i}/{slug}", "title": title, "course": crumbs, "fetched": time.strftime("%Y-%m-%d"), "questions": rows}, indent=1, ensure_ascii=False))
            total += len(rows)
        time.sleep(0.5)
    print("questions", total)


if __name__ == "__main__":
    {"discover": discover, "scrape": scrape}[sys.argv[1]]()
