#!/usr/bin/env python3
"""Fetch SuperKalam's UPSC Prelims past-year questions (static HTML + schema.org Quiz/Question JSON-LD; robots.txt allows everything and lists the sitemaps).
Sitemaps: /upsc-prelims/previous-year-question-paper/<year>/sitemap.xml (2011-2026): GS Paper I (100 questions) and CSAT (80) of every year, ~2,160 pages.
A page = one question: text (markdown, statements numbered), suggestedAnswer[] (options in order), acceptedAnswer (correct option + answerExplanation), topic + difficulty. The paper
(GS / CSAT) is in the page title ("| UPSC Prelims 2015 CSAT"). The site does not publish the question NUMBER, so questions keep the sitemap order. Figures (CSAT) are markdown images
on a CDN: downloaded to content/img/web_superkalam/<year>_<paper>/ and the stem keeps a relative `![](img/...)` link.

Usage: python3 tools/scrape_superkalam.py [years ...]      (resumable; default all years)
Writes sources/web/superkalam/pyq_upsc_cse/<year>_<gs|csat>.json = {url, title, course, year, paper, questions: [{n, stem, options, site_answer, images, explanation, topic, level, url}]}.
One request per 0.5 s.
"""
import html, json, re, sys, time, urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "sources/web/superkalam/pyq_upsc_cse"
IMG = REPO / "content/img/web_superkalam"
BASE = "https://superkalam.com/upsc-prelims/previous-year-question-paper"


def get(u, binary=False):
    for wait in (5, 20, 60, None):
        try:
            d = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read()
            return d if binary else d.decode("utf-8", "ignore")
        except Exception as e:
            if wait is None or "404" in str(e):
                return None
            time.sleep(wait)


def parse(u, h, year):
    """The page's __NEXT_DATA__ holds the whole question: text, options A-D (value, isCorrectOption, explanation), the PASSAGE of comprehension questions (the JSON-LD copy lacks it),
    paper type (GS / CSAT), topic and level. The JSON-LD acceptedAnswer explanation (one combined text) is preferred for the solution."""
    m = re.search(r'<script id="__NEXT_DATA__"[^>]*>(.*?)</script>', h, re.S)
    if not m:
        return None
    try:
        q = json.loads(m[1])["props"]["pageProps"]["question"]
    except Exception:
        return None
    opts = q.get("options") or {}
    keys = [k for k in "ABCDE" if k in opts]
    if len(keys) < 3 or sum(bool(opts[k].get("isCorrectOption")) for k in keys) != 1:
        return None
    paper = "csat" if str(q.get("prelims_paper_type", "")).upper() == "CSAT" else "gs"
    stem = q["question"].strip()
    if q.get("passage"):
        stem = q["passage"].strip() + "\n\n" + stem
    expl = ""
    for b in re.findall(r'<script type="application/ld\+json">(.*?)</script>', h, re.S):
        try:
            d = json.loads(b)
        except Exception:
            continue
        for x in d if isinstance(d, list) else [d]:
            part = x.get("hasPart") if isinstance(x, dict) else None
            if isinstance(part, dict):
                expl = ((part.get("acceptedAnswer") or {}).get("answerExplanation") or {}).get("text", "")
    if not expl:
        expl = "\n\n".join(f"{k}) {opts[k]['explanation']}" for k in keys if opts[k].get("explanation"))
    return paper, {"stem": stem, "options": [opts[k]["value"] for k in keys], "site_answer": [next(i for i, k in enumerate(keys) if opts[k].get("isCorrectOption"))], "explanation": expl,
                   "topic": "; ".join(q.get("topics") or []), "category": q.get("category", ""), "level": q.get("difficulty", ""), "url": u}


def localise(q, year, paper, n):
    """Markdown images -> downloaded files, stem/options keep `![](img/...)`; returns False if a figure could not be fetched (the question is then skipped, never half-published)."""
    out = []
    def fix(t):
        def sub(mo):
            url = mo[2]
            ext = url.rsplit(".", 1)[-1].split("?")[0].lower()
            ext = ext if ext in ("png", "jpg", "jpeg", "gif") else "png"
            p = IMG / f"{year}_{paper}" / f"q{n:02d}_{len(out)}.{ext}"
            if not p.exists():
                b = get(url, binary=True)
                if not b:
                    raise ValueError(url)
                p.parent.mkdir(parents=True, exist_ok=True)
                p.write_bytes(b)
            out.append(p.relative_to(REPO / "content").as_posix())
            return f"![]({out[-1]})"
        return re.sub(r"!\[([^\]]*)\]\((https?://[^)\s]+)\)", sub, t)
    try:
        q["stem"] = fix(q["stem"])
        q["options"] = [fix(o) for o in q["options"]]
    except ValueError:
        return False
    q["images"] = out
    return True


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    years = sys.argv[1:] or [re.search(r"/(\d{4})/sitemap", m)[1] for m in re.findall(r"<loc>([^<]+)</loc>", get(f"{BASE}/sitemap-index.xml"))]
    for year in years:
        urls = re.findall(r"<loc>([^<]+)</loc>", get(f"{BASE}/{year}/sitemap.xml") or "")
        papers, seen = {}, set()
        for f in OUT.glob(f"{year}_*.json"):
            d = json.loads(f.read_text())
            papers[d["paper"]] = d
            seen |= {q["url"] for q in d["questions"]}
        for i, u in enumerate(urls, 1):
            if u in seen:
                continue
            h = get(u)
            time.sleep(0.5)
            r = parse(u, h, year) if h else None
            if not r:
                print("skip", year, u[-60:], flush=True)
                continue
            paper, q = r
            d = papers.setdefault(paper, {"url": f"{BASE}/{year}/", "title": f"UPSC Civil Services Prelims {year}: {'General Studies Paper I' if paper == 'gs' else 'CSAT (General Studies Paper II)'}",
                                          "course": f"UPSC Prelims {year} {paper.upper()}", "year": int(year), "paper": paper, "fetched": time.strftime("%Y-%m-%d"), "questions": []})
            q["n"] = len(d["questions"]) + 1
            if not localise(q, year, paper, q["n"]):
                print("figure missing, skipped", u[-60:], flush=True)
                continue
            d["questions"].append(q)
            (OUT / f"{year}_{paper}.json").write_text(json.dumps(d, indent=1, ensure_ascii=False))
        print(year, {p: len(d["questions"]) for p, d in papers.items()}, flush=True)
