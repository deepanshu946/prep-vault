#!/usr/bin/env python3
"""Scrape Examveda Economics, Statistics, Indian Economy, and Quantitative topics for IIT JAM Economics (EN).
Writes to sources/web/examveda/jam_en/<topic>.json (standard schema read by tools/webbank.py).
"""
import concurrent.futures as cf
import html
import json
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
from scrape_edurev import text

OUT = REPO / "sources/web/examveda/jam_en"
BASE = "https://www.examveda.com"
HEADERS = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"}


def get(url):
    for wait in (3, 10, 30, None):
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            return urllib.request.urlopen(req, timeout=30).read().decode("utf-8", "ignore")
        except urllib.error.HTTPError as e:
            if e.code == 404 or wait is None:
                return ""
            time.sleep(wait)
        except Exception:
            if wait is None:
                return ""
            time.sleep(wait)
    return ""


def math(t, display=False):
    t = re.sub(r"\\eqalign\{(.*?)\}\s*\$\$", lambda m: "\\begin{aligned}" + m[1].replace("\\cr", "\\\\") + "\\end{aligned}$$", t, flags=re.S)
    t = re.sub(r"\\\((.*?)\\\)", r"$\1$", t, flags=re.S)
    if display:
        return re.sub(r"\$\$(.*?)\$\$", lambda m: "\n$$\n" + m[1].strip() + "\n$$\n", t, flags=re.S).strip()
    return re.sub(r"\$\$(.*?)\$\$", lambda m: "$" + re.sub(r"\s+", " ", m[1]).strip() + "$", t, flags=re.S)


def parse(h):
    out = []
    for a in re.findall(r'<article\s+class="question-box".*?</article>', h, re.S):
        qid, ans = re.search(r'data-question-id="(\d+)"', a), re.search(r'data-correct-answer="(\d+)"', a)
        qt = re.search(r'<div class="question-text">(.*?)</div>\s*</div>', a, re.S)
        opts = re.findall(r'<span class="option-text">(.*?)</span>', a, re.S)
        sol = re.search(r'<div class="question-solution-body">(.*?)</div>\s*</div>', a, re.S)
        if not (qid and ans and qt and opts):
            continue
        im = lambda s: re.findall(r"<img[^>]*src=[\"']([^\"']+)", s)
        absu = lambda u: u if u.startswith("http") else BASE + u
        stem_imgs, opt_imgs = [absu(u) for u in im(qt[1])], [[absu(u) for u in im(o)] for o in opts]
        sol_html = re.sub(r"<img[^>]*>", "", sol[1]) if sol else ""
        out.append({
            "qid": int(qid[1]),
            "n": int(qid[1]),
            "stem": math(text(qt[1])),
            "options": [math(text(o)) for o in opts],
            "site_answer": [int(ans[1]) - 1],
            "images": stem_imgs + [u for us in opt_imgs for u in us],
            "stem_imgs": stem_imgs,
            "opt_imgs": opt_imgs,
            "explanation": math(text(sol_html, tokens=False), display=True)
        })
    return out


TOPICS = [
    {
        "slug": "commerce__economics",
        "url_base": f"{BASE}/commerce/practice-mcq-question-on-economics/",
        "title": "Economics (Micro & Macro)",
        "course": "Examveda › Commerce › Economics",
        "max_sections": 16,
    },
    {
        "slug": "commerce__business-statistics",
        "url_base": f"{BASE}/commerce/practice-mcq-question-on-business-statistics-and-research-methods/",
        "title": "Business Statistics and Research Methods",
        "course": "Examveda › Commerce › Business Statistics",
        "max_sections": 12,
    },
    {
        "slug": "commerce__banking-and-finance",
        "url_base": f"{BASE}/commerce/practice-mcq-question-on-banking-and-financial-institutions/",
        "title": "Banking and Financial Institutions",
        "course": "Examveda › Commerce › Banking and Financial Institutions",
        "max_sections": 11,
    },
    {
        "slug": "gk__indian-economy",
        "url_base": f"{BASE}/general-knowledge/practice-mcq-question-on-indian-economy/",
        "title": "Indian Economy",
        "course": "Examveda › General Knowledge › Indian Economy",
        "max_sections": 2,
    },
    {
        "slug": "commerce__business-finance",
        "url_base": f"{BASE}/commerce/practice-mcq-question-on-business-finance/",
        "title": "Business Finance & Macro Policy",
        "course": "Examveda › Commerce › Business Finance",
        "max_sections": 8,
    },
    {
        "slug": "arithmetic__probability",
        "url_base": f"{BASE}/arithmetic-ability/practice-mcq-question-on-probability/",
        "title": "Probability",
        "course": "Examveda › Arithmetic Ability › Probability",
        "max_sections": 1,
    },
    {
        "slug": "arithmetic__logarithm",
        "url_base": f"{BASE}/arithmetic-ability/practice-mcq-question-on-logarithm/",
        "title": "Logarithm",
        "course": "Examveda › Arithmetic Ability › Logarithm",
        "max_sections": 1,
    },
    {
        "slug": "arithmetic__algebra",
        "url_base": f"{BASE}/arithmetic-ability/practice-mcq-question-on-algebra/",
        "title": "Algebra",
        "course": "Examveda › Arithmetic Ability › Algebra",
        "max_sections": 1,
    },
]


def scrape_section(args):
    url_base, sec = args
    sec_qs = []
    seen = set()
    for p in range(1, 15):
        page_url = f"{url_base}?section={sec}&page={p}" if sec > 1 or p > 1 else url_base
        h = get(page_url)
        qs = parse(h)
        new_qs = [q for q in qs if q["qid"] not in seen]
        if not new_qs:
            break
        for q in new_qs:
            seen.add(q["qid"])
            sec_qs.append(q)
        time.sleep(0.1)
    return sec, sec_qs


def scrape_topic(topic):
    slug = topic["slug"]
    out_file = OUT / f"{slug}.json"
    if out_file.exists():
        try:
            d = json.loads(out_file.read_text())
            if len(d.get("questions", [])) >= 50:
                print(f"[SKIP] {slug} already has {len(d['questions'])} questions", flush=True)
                return len(d["questions"])
        except Exception:
            pass

    print(f"\n[START] Scraping {topic['title']} ({slug})...", flush=True)
    all_qs = []
    seen = set()

    args_list = [(topic["url_base"], sec) for sec in range(1, topic["max_sections"] + 1)]
    with cf.ThreadPoolExecutor(max_workers=4) as ex:
        results = list(ex.map(scrape_section, args_list))

    # Sort results by section number
    results.sort(key=lambda x: x[0])
    for sec, qs in results:
        new_qs = [q for q in qs if q["qid"] not in seen]
        for q in new_qs:
            seen.add(q["qid"])
            all_qs.append(q)
        print(f"  Sec {sec}/{topic['max_sections']}: +{len(new_qs)} qs (total so far: {len(all_qs)})", flush=True)

    out_file.parent.mkdir(parents=True, exist_ok=True)
    data = {
        "url": topic["url_base"],
        "title": topic["title"],
        "course": topic["course"],
        "fetched": time.strftime("%Y-%m-%d"),
        "questions": all_qs
    }
    out_file.write_text(json.dumps(data, indent=1, ensure_ascii=False))
    print(f"[DONE] {slug}: saved {len(all_qs)} questions to {out_file.relative_to(REPO)}", flush=True)
    return len(all_qs)


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    total = 0
    t0 = time.time()
    for topic in TOPICS:
        cnt = scrape_topic(topic)
        total += cnt
    print(f"\nTotal scraped: {total} questions in {time.time() - t0:.1f}s")


if __name__ == "__main__":
    main()
