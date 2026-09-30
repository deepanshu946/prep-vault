#!/usr/bin/env python3
"""Scrape every BYJU'S question page listed by tools/byjus_sitemap.py (sources/web/byjus/urls.json).

    python3 tools/scrape_byjus_all.py [group-substring ...]     e.g. neet jee  (default: all groups)
Writes sources/web/byjus/all/<group>/<slug>.json = {url, title, course, group, fetched, questions:[{n, stem, options, site_answer [0-based], images}]}
(same raw record shape as tools/scrape_edurev.py). A page is kept when it parses >= 3 questions of the form
`N. question` / four options `(a)..(d)` or `a.`.. / `Answer: (x)`; pages with fewer are remembered in sources/web/byjus/all/_skipped.txt.
6 threads, 0.25 s pause each. Resumable (existing files and skipped pages are not fetched again). Progress: sources/web/byjus/all/_progress.json.
"""
import concurrent.futures as cf, gzip, html, json, os, re, sys, threading, time, urllib.request
from pathlib import Path

BASE = Path(__file__).resolve().parent.parent / "sources/web/byjus"
OUT = BASE / "all"
UA = {"User-Agent": "Mozilla/5.0"}
lock = threading.Lock()


CACHE = Path(os.environ["BYJUS_CACHE"]) if os.environ.get("BYJUS_CACHE") else None  # optional raw-html cache (re-parse without re-fetching)


def get(u):
    c = CACHE / (re.sub(r"\W+", "_", u)[-180:] + ".html.gz") if CACHE else None
    if c and c.exists():
        return gzip.decompress(c.read_bytes()).decode("utf8", "ignore")
    h = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read().decode("utf8", "ignore")
    if c:
        c.parent.mkdir(parents=True, exist_ok=True)
        c.write_bytes(gzip.compress(h.encode()))
    return h


def to_lines(h):
    h = re.sub(r"(?s)<(script|style|noscript|nav|footer|header)[^>]*>.*?</\1>", " ", h)
    a, b = h.find("<article"), h.rfind("</article>")
    if a >= 0 and b > a:
        h = h[a:b]
    h = re.sub(r"<sup>(.*?)</sup>", r"^\1", h, flags=re.S)
    h = re.sub(r"<sub>(.*?)</sub>", r"_\1", h, flags=re.S)
    h = re.sub(r"<img[^>]*>", " [img] ", h)
    h = re.sub(r"<li[^>]*>\s*(?=<strong|<b>)", "\n§ ", h)  # bold list item = an unnumbered question stem (numbering lives in the <ol>)
    h = re.sub(r"<br\s*/?>|</p>|</li>|</div>|</tr>|</h\d>|</td>", "\n", h)
    t = html.unescape(re.sub(r"<[^>]+>", "", h)).replace("\xa0", " ")
    return [re.sub(r"[ \t]+", " ", l).strip() for l in t.splitlines() if l.strip()]


QRE = re.compile(r"^(?:Q(?:uestion)?\.?\s*)?(\d{1,3})\s*[.):]\s*(.*)$|^§\s*(.+)$", re.I)
ORE = re.compile(r"^\(?([a-dA-D])\s*[.)]\s*(.+)$")
ARE = re.compile(r"^(?:Correct\s+)?(?:Answer|Ans|Sol|Solution)\b\s*[:.\-]?\s*(?:Option\s*)?(?:\(([a-dA-D])\)|([a-dA-D])(?=\s*(?:[).:]|$)))", re.I)
IMPL = [re.compile(p, re.I) for p in (r"\b(?:option|choice)\s*\(?([a-d])\)?\s*(?:is|are)\s*(?:the\s*)?(?:correct|right|answer)", r"\b(?:correct|right)\s*(?:option|answer|choice)\s*(?:is|:)\s*(?:option\s*)?\(?([a-d])\b", r"\banswer\s*(?:is|:)\s*(?:option\s*)?\(([a-d])\)")]


def _answer(lines, j):
    """Key after the option run ending at lines[:j]: explicit `Answer: (b)` first, else an unambiguous 'option (d) is the answer' in the solution text."""
    for k in range(j, min(j + 4, len(lines))):
        a = ARE.match(lines[k])
        if a:
            return "abcd".index((a[1] or a[2]).lower()), k + 1
        if QRE.match(lines[k]) and not ORE.match(lines[k]):
            break
    hit, k = set(), j
    while k < len(lines) and k < j + 60 and not (QRE.match(lines[k]) and not ORE.match(lines[k])):
        if ORE.match(lines[k]) and ORE.match(lines[k])[1].lower() == "a":
            break
        for rx in IMPL:
            hit |= {"abcd".index(x.lower()) for x in rx.findall(lines[k])}
        k += 1
    return (hit.pop(), k) if len(hit) == 1 else (None, j)


def parse(lines):
    qs, i = [], 0
    while i < len(lines):
        m = QRE.match(lines[i])
        if not m or ORE.match(lines[i]):
            i += 1
            continue
        stem = [x for x in (m[2] or m[3],) if x]
        j = i + 1
        while j < len(lines) and not ORE.match(lines[j]) and not QRE.match(lines[j]) and not ARE.match(lines[j]) and len(stem) < 8:
            stem.append(lines[j]); j += 1
        opts, want = [], "abcd"
        while j < len(lines) and len(opts) < 4:
            o = ORE.match(lines[j])
            if not o or o[1].lower() != want[len(opts)]:
                break
            opts.append(o[2]); j += 1
        ans = None
        if len(opts) == 4:
            ans, j = _answer(lines, j)
        if len(opts) == 4 and ans is not None:
            qs.append({"n": int(m[1]) if m[1] else len(qs) + 1, "stem": " ".join(stem).strip(), "options": opts, "site_answer": [ans], "images": [], "stem_imgs": [], "opt_imgs": [], "explanation": ""})
            i = j
        else:
            i += 1
    return qs


def one(u, group):
    slug = u.rstrip("/").rsplit("/", 1)[-1] or "index"
    p = OUT / group.replace("/", "__") / f"{slug}.json"
    if p.exists():
        return group, 0, "have"
    try:
        pg = get(u)
    except Exception as e:
        return group, 0, "err " + str(e)[:30]
    qs = parse(to_lines(pg))
    t = re.search(r"<title>(.*?)</title>", pg, re.S)
    time.sleep(0.25)
    if len(qs) >= 3:
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps({"url": u, "title": (lambda x: slug.replace("-", " ") if x.startswith("e Learning") else x)(html.unescape(t[1]).strip() if t else slug), "course": group, "group": group, "fetched": time.strftime("%Y-%m-%d"), "questions": qs}, indent=0, ensure_ascii=False))
        return group, len(qs), "ok"
    with lock, (OUT / "_skipped.txt").open("a") as f:
        f.write(u + "\n")
    return group, 0, "few"


def main():
    src = next((a[5:] for a in sys.argv[1:] if a.startswith("file:")), None)  # file:<json> = {"group": [urls]} instead of the default urls.json
    urls = json.loads(Path(src).read_text() if src else (BASE / "urls.json").read_text())
    want = [a for a in sys.argv[1:] if not a.startswith("file:")]
    OUT.mkdir(parents=True, exist_ok=True)
    skipped = set((OUT / "_skipped.txt").read_text().split()) if (OUT / "_skipped.txt").exists() else set()
    jobs = [(u, g) for g, us in urls.items() if not want or any(w in g for w in want) for u in us if u not in skipped]
    print(len(jobs), "pages to fetch", file=sys.stderr)
    stats, done = {}, 0
    with cf.ThreadPoolExecutor(6) as ex:
        for g, n, st in ex.map(lambda j: one(*j), jobs):
            s = stats.setdefault(g, {"pages": 0, "questions": 0, "few": 0, "err": 0})
            s["pages"] += st == "ok"; s["questions"] += n; s["few"] += st == "few"; s["err"] += st.startswith("err")
            done += 1
            if done % 100 == 0:
                (OUT / "_progress.json").write_text(json.dumps({"done": done, "of": len(jobs), "stats": stats}, indent=0))
                print(done, "/", len(jobs), file=sys.stderr)
    (OUT / "_progress.json").write_text(json.dumps({"done": done, "of": len(jobs), "stats": stats}, indent=0))
    print("finished", sum(s["questions"] for s in stats.values()), "questions", file=sys.stderr)


if __name__ == "__main__":
    main()
