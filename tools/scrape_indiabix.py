#!/usr/bin/env python3
"""Fetch IndiaBIX topic pages (static HTML; the key is a hidden <input id="hdnAnswer_<id>" value="B">, the explanation is inline).

Usage: python3 tools/scrape_indiabix.py <exam> <category> ...      e.g. ssc_cgl aptitude verbal-ability
Walks every /<category>/<topic>/ link of the category page and its pagination (/<category>/<topic>/017002 ...), writes
sources/web/indiabix/<exam>/<category>__<topic>.json (schema of tools/scrape_edurev.py; n = the site's own question id).
IndiaBIX draws fractions as nested HTML tables (class ga-tbl-answer) and a few symbols as GIFs: tables become $\\frac{a}{b}$ and ( ) symbol images
become text; a question with any other symbol image, or a table that is not a plain fraction, is skipped rather than published garbled.
robots.txt allows everything. One request per 0.4 s.
"""
import html, json, re, sys, time, urllib.request
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from scrape_edurev import text  # noqa: E402

OUT = Path(__file__).resolve().parent.parent / "sources/web/indiabix"
BASE = "https://www.indiabix.com"
SYM = {"oparen": "(", "cparen": ")", "tfr": "∴", "obrace": "{", "cbrace": "}", "obracket": "[", "cbracket": "]", "degree": "°", "pi": "π", "sqrt": "√"}


class Bad(Exception):
    pass


def get(u):
    for wait in (5, 20, 60, None):
        try:
            return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read().decode("utf-8", "ignore")
        except Exception as e:
            if wait is None or "404" in str(e):
                return ""
            time.sleep(wait)


def fractions(h):
    """ga-tbl-answer tables -> text with $\\frac{a}{b}$; symbol gifs -> characters. Raises Bad for anything it cannot translate faithfully."""
    def tbl(m):
        t = m[0]
        rows = re.findall(r"<tr[^>]*class=\"(ga-tr-divident|ga-tr-divisor)\"[^>]*>(.*?)</tr>", t, re.S)
        if len(rows) != 2 or rows[0][0] != "ga-tr-divident":
            raise Bad("table")
        top = re.findall(r"<td[^>]*class=\"([^\"]*)\"[^>]*>(.*?)</td>", rows[0][1], re.S)
        bot = [c for _, c in re.findall(r"<td[^>]*class=\"([^\"]*)\"[^>]*>(.*?)</td>", rows[1][1], re.S)]
        out, k = [], 0
        for cls, c in top:
            if "ga-td-divident" in cls:
                if k >= len(bot):
                    raise Bad("table")
                out.append("$\\frac{%s}{%s}$" % (re.sub(r"<[^>]+>", "", fractions(c)).strip(), re.sub(r"<[^>]+>", "", fractions(bot[k])).strip()))
                k += 1
            else:
                out.append(fractions(c))
        if k != len(bot):
            raise Bad("table")
        return " ".join(out)
    h = re.sub(r"<table class=\"ga-tbl-answer\".*?</table>", tbl, h, flags=re.S)
    def img(m):
        mm = re.search(r"/sym-([a-z]+)", m[0])  # e.g. /_files/images/aptitude/1-sym-oparen-h1.gif
        if mm is None:
            return m[0]  # a real figure: kept as <img> for the caller
        for k, v in SYM.items():
            if mm[1].startswith(k):
                return v
        raise Bad("symbol " + mm[1])
    return re.sub(r"<img[^>]*>", img, h)


def parse(h):
    out = []
    for blk in re.split(r'<div class="bix-div-container">', h)[1:]:
        qid = re.search(r'id="hdnAnswer_(\d+)" value="([A-E])"', blk)
        qt = re.search(r'<div class="bix-td-qtxt[^"]*">(.*?)</div>\s*</div>', blk, re.S)
        opts = re.findall(r'id="tdOptionDt_[A-E]_\d+">\s*<div class="flex-wrap">(.*?)</div>\s*</div>\s*</div>', blk, re.S)
        ex = re.search(r'<div class="bix-ans-description[^"]*">(.*?)</div>\s*(?:<div class="mx-|<div class="row|</div>)', blk, re.S)
        if not (qid and qt and 2 <= len(opts) <= 5):
            continue
        try:
            stem_h, opts_h = fractions(qt[1]), [fractions(o) for o in opts]
            expl_h = re.sub(r"<img[^>]*>", "", fractions(ex[1])) if ex else ""
        except Bad:
            continue
        im = lambda s: [u if u.startswith("http") else BASE + u for u in re.findall(r"<img[^>]*src=[\"']([^\"']+)", s)]
        stem_imgs, opt_imgs = im(stem_h), [im(o) for o in opts_h]
        expl = re.sub(r"\s*Video Explanation:.*$", "", text(expl_h, tokens=False), flags=re.S).strip()
        if expl.startswith("No answer description"):
            expl = ""
        stem = re.sub(r"[ \t]*(?:\([A-E1-5]\)[ \t]*){3,}", " ", text(stem_h))  # figure questions: "(A) (B) (C) (D) (E) (1) (2)..." only labels the pictured answer figures
        out.append({"n": int(qid[1]), "stem": stem, "options": [text(o) for o in opts_h], "site_answer": ["ABCDE".index(qid[2])],
                    "images": stem_imgs + [u for us in opt_imgs for u in us], "stem_imgs": stem_imgs, "opt_imgs": opt_imgs, "explanation": expl})
    return out


def topic(exam, cat, tname):
    url = f"{BASE}/{cat}/{tname}/"
    f = OUT / exam / f"{cat}__{tname}.json"
    if f.exists():
        return
    seen, qs, nxt = set(), [], url
    for _ in range(300):
        h = get(nxt)
        new = [q for q in parse(h) if q["n"] not in seen]
        for q in new:
            seen.add(q["n"]); qs.append(q)
        cur = re.search(r'<li class="page-item active"[^>]*>\s*<span class="page-link">(\d+)</span>', h)
        pg = re.findall(r'class="page-link" href="(https://www\.indiabix\.com/%s/%s/\d{3}(\d{3}))"' % (cat, re.escape(tname)), h)
        nxt = next((u for u, p in pg if cur and int(p) == int(cur[1]) + 1), None)  # /<cat>/<topic>/<3-digit topic code><3-digit page>
        if not nxt or not new:
            break
        time.sleep(0.4)
    if qs:
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(json.dumps({"url": url, "title": tname.replace("-", " ").title(), "course": f"IndiaBIX › {cat} › {tname}", "fetched": time.strftime("%Y-%m-%d"), "questions": qs}, indent=1, ensure_ascii=False))
    print(cat, tname, len(qs), flush=True)


if __name__ == "__main__":
    exam = sys.argv[1]
    for cat in sys.argv[2:]:
        cat, _, only = cat.partition("/")  # "computer-science/computer-fundamentals" = just that topic
        h = get(f"{BASE}/{cat}/")
        tops = [only] if only else sorted(set(re.findall(r'href="(?:https://www\.indiabix\.com)?/%s/([a-z0-9-]+)/"' % cat, h)) - {"questions-and-answers", "gate-exam-questions", "upsc-civil-service-exam-questions", "exam-question-papers", "matching-questions"})
        print(cat, len(tops), "topics", flush=True)
        for t in tops:
            topic(exam, cat, t)
