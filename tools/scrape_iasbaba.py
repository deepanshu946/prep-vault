#!/usr/bin/env python3
"""Fetch IASbaba's UPSC Prelims static quizzes (static HTML, WP-Pro-Quiz markup; robots.txt blocks only admin/search paths).

A post = one quiz of 5-20 questions: <div class="wpProQuiz_question_text"> the stem, <li class="wpProQuiz_questionListItem"> options ("a) ..."), and
<div class="wpProQuiz_correct"> "Solution (b)" + the explanation. Past-year items (a year in brackets at the end of the stem, "PYQ" in the title) are NOT stored: non-PYQ bank only.
The subject comes from the post title (POLITY / ECONOMICS / HISTORY / GEOGRAPHY / ENVIRONMENT / SCIENCE ...).

Usage: python3 tools/scrape_iasbaba.py <pool> [archive ...]     default archives: iasbabas-daily-static-quiz (resumable)
Writes sources/web/iasbaba/<pool>/<post slug>.json (schema of tools/scrape_edurev.py, + topic). One request per 0.6 s.
"""
import html, json, re, sys, time, urllib.request
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from scrape_edurev import text  # noqa: E402

OUT = Path(__file__).resolve().parent.parent / "sources/web/iasbaba"
BASE = "https://iasbaba.com"
SUBJ = re.compile(r"\b(polity|economics?|economy|history|geography|environment|ecology|science|technology|art\s*&?\s*culture|culture|csat|current affairs|ir|international relations)\b", re.I)


def get(u):
    for wait in (5, 20, 60, None):
        try:
            return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read().decode("utf-8", "ignore")
        except Exception as e:
            if wait is None or "404" in str(e):
                return ""
            time.sleep(wait)


def posts(archive):
    out, page = [], 1
    while True:
        h = get(f"{BASE}/{archive}/page/{page}/") if page > 1 else get(f"{BASE}/{archive}/")
        links = re.findall(r'<h\d[^>]*class="[^"]*(?:entry-title|post-title)[^"]*"[^>]*>\s*<a href="(https://iasbaba\.com/\d{4}/[^"]+)"', h) or re.findall(r'href="(https://iasbaba\.com/\d{4}/\d{2}/[a-z0-9-]+/)"', h)
        new = [l for l in dict.fromkeys(links) if l not in out]
        if not h or not new:
            return out
        out += new
        page += 1
        time.sleep(0.6)


def parse(url, h):
    title = html.unescape(re.sub(r"<[^>]+>", "", (re.search(r"<title>(.*?)</title>", h, re.S) or [0, ""])[1])).split("|")[0].strip()
    if re.search(r"pyq", title + url, re.I):
        return None
    subj = (SUBJ.search(title) or [0, ""])[1]
    qs = []
    for blk in re.findall(r'<div class="wpProQuiz_question"[^>]*>(.*?)<div class="wpProQuiz_response"', h, re.S):
        pass
    for m in re.finditer(r'<div class="wpProQuiz_question_text">(.*?)</div>\s*<ul class="wpProQuiz_questionList".*?</ul>(.*?)<div class="wpProQuiz_response"[^>]*>(.*?)<div style="display: none;" class="wpProQuiz_incorrect"', h, re.S):
        stem_h, _, corr = m[1], m[2], m[3]
        lis = re.findall(r'<li class="wpProQuiz_questionListItem"[^>]*>(.*?)</li>', h[m.start():m.end() + 6000].split('class="wpProQuiz_response"')[0], re.S)
        if "<img" in stem_h or any("<img" in li for li in lis):
            continue
        stem_h = re.sub(r"<ol[^>]*>(.*?)</ol>", lambda o: "".join(f"<br>{n}. {text(li, tokens=False)}<br>" for n, li in enumerate(re.findall(r"<li[^>]*>(.*?)</li>", o[1], re.S), 1)), stem_h, flags=re.S)  # keep the statement numbers
        stem = re.sub(r"\n{3,}", "\n\n", text(stem_h, tokens=False)).strip()
        if re.search(r"\((19|20)\d\d\)\s*$", stem.split("\n")[0].strip()) or re.search(r"\b(UPSC|CSE|IAS|CAPF|CDS|NDA)\b.{0,12}\b(19|20)\d\d\b", stem[:120]):
            continue  # past-year item
        opts = [re.sub(r"^[a-e]\)\s*", "", text(li, tokens=False)).strip() for li in lis]
        a = re.search(r"Solution\s*\(([a-e])\)", corr, re.I)
        if len(opts) < 3 or not a or "abcde".index(a[1].lower()) >= len(opts):
            continue
        expl = re.sub(r"^\s*(?:Correct\s*)?(?:Solution\s*\([a-e]\)\s*)?", "", text(corr, tokens=False)).strip()
        qs.append({"n": len(qs) + 1, "stem": stem, "options": opts, "site_answer": ["abcde".index(a[1].lower())], "images": [], "stem_imgs": [], "opt_imgs": [[] for _ in opts], "explanation": expl, "topic": subj})
    return {"url": url, "title": title, "course": f"IASbaba · {title}", "fetched": time.strftime("%Y-%m-%d"), "questions": qs} if qs else None


if __name__ == "__main__":
    pool = sys.argv[1]
    archives = [a for a in sys.argv[2:] if not a.startswith("--")] or ["iasbabas-daily-static-quiz"]
    d = OUT / pool
    d.mkdir(parents=True, exist_ok=True)
    shard = next((a for a in sys.argv if a.startswith("--shard=")), "--shard=0/1")  # --shard=k/n: this process takes every n-th post (several can run side by side)
    sk, sn = map(int, shard.split("=")[1].split("/"))
    seen_f = d / f"_seen{sk}.json"
    done = {p.stem for p in d.glob("*.json") if not p.name.startswith("_")}
    for f in d.glob("_seen*.json"):
        done |= set(json.loads(f.read_text()))
    if "--sitemap" in sys.argv:  # every quiz-like post of the site's post sitemaps (English only: Hindi slugs are percent-encoded)
        maps = [m for m in re.findall(r"<loc>([^<]+)</loc>", get(f"{BASE}/sitemap_index.xml")) if "post-sitemap" in m]
        allu = [u for m in maps for u in re.findall(r"<loc>([^<]+)</loc>", get(m))]
        urls_all = [u for u in allu if re.search(r"quiz|rapid-revision|rare|prelims-test|test-series|mcq", u, re.I) and "%" not in u and not re.search(r"pyq", u, re.I)]
        archives = ["sitemap"]
    for arc in archives:
        urls = urls_all if arc == "sitemap" else posts(arc)
        print(arc, len(urls), "posts", flush=True)
        for i, u in enumerate(urls, 1):
            slug = u.rstrip("/").rsplit("/", 1)[1][:90]
            if slug in done or i % sn != sk:
                continue
            r = parse(u, get(u))
            time.sleep(0.6)
            done.add(slug)
            if r:
                (d / f"{slug}.json").write_text(json.dumps(r, indent=1, ensure_ascii=False))
            if i % 20 == 0:
                seen_f.write_text(json.dumps(sorted(done)))
                print(i, "/", len(urls), flush=True)
        seen_f.write_text(json.dumps(sorted(done)))
