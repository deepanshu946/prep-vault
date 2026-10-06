#!/usr/bin/env python3
"""Fetch Examveda topic MCQ pages (static HTML: <article class="question-box" data-correct-answer="1..4">, solution inline).

Usage: python3 tools/scrape_examveda.py <exam> <category-page-slug> ...      e.g. ssc_cgl mcq-question-on-arithmetic-ability
Discovers every /<cat>/practice-mcq-question-on-<topic>/ link of the category page, walks ?page=N until a page adds nothing, writes
sources/web/examveda/<exam>/<cat>__<topic>.json = {url, title, course, questions: [{n, stem, options, site_answer (0-based), images, stem_imgs, opt_imgs, explanation}]}
(same schema as tools/scrape_edurev.py, so tools/webbank.py reads it). The topic page itself is the source's chapter label (see tools/ssc_labels.py).
robots.txt allows everything but /admin/ etc.; one request per 0.4 s.
"""
import html, json, re, sys, time, urllib.request
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from scrape_edurev import text  # noqa: E402  (HTML -> text with ⟦i⟧ image tokens, sub/sup -> LaTeX)

OUT = Path(__file__).resolve().parent.parent / "sources/web/examveda"
BASE = "https://www.examveda.com"


def get(u):
    for wait in (5, 20, 60, None):
        try:
            return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read().decode("utf-8", "ignore")
        except Exception as e:
            if wait is None or "404" in str(e):
                return ""
            time.sleep(wait)


def stem_of(tpath):
    """/arithmetic-ability/practice-mcq-question-on-problems-on-ages/ -> problems-on-ages (the whole slug after the marker, not after the last 'on-')."""
    return re.sub(r"[^a-z0-9.-]+", "-", tpath.rstrip("/").split("practice-mcq-question-on-")[-1]).strip("-")


def math(t, display=False):
    """Examveda writes MathJax ($$..$$ , \\(..\\) , \\eqalign). The site renders only $..$ and fenced $$ blocks, and KaTeX has no \\eqalign."""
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
        out.append({"qid": int(qid[1]), "stem": math(text(qt[1])), "options": [math(text(o)) for o in opts], "site_answer": [int(ans[1]) - 1],
                    "images": stem_imgs + [u for us in opt_imgs for u in us], "stem_imgs": stem_imgs, "opt_imgs": opt_imgs,
                    "explanation": math(text(sol_html, tokens=False), display=True)})
    return out


def topic(exam, cat, tpath, tname):
    url = BASE + tpath
    seen, qs = set(), []
    for page in range(1, 400):
        h = get(url if page == 1 else f"{url}?page={page}")
        new = [q for q in parse(h) if q["qid"] not in seen]
        if not new:
            break
        for q in new:
            seen.add(q["qid"])
            q["n"] = q["qid"]  # the site's own question id: stable across re-scrapes (bank ids are permanent)
            qs.append(q)
        time.sleep(0.4)
    if qs:
        f = OUT / exam / f"{cat}__{stem_of(tpath)}.json"
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(json.dumps({"url": url, "title": tname, "course": f"Examveda › {cat} › {tname}", "fetched": time.strftime("%Y-%m-%d"), "questions": qs}, indent=1, ensure_ascii=False))
    print(cat, tname, len(qs), flush=True)


if __name__ == "__main__":
    exam = sys.argv[1]
    for page in sys.argv[2:]:
        page, _, only = page.partition("=")  # "mcq-question-on-management=management-accounting,managerial-economics" = just those topics
        only = set(only.split(",")) - {""}
        h = get(f"{BASE}/{page}/")
        links = sorted(set(re.findall(r'href="(?:https://www\.examveda\.com)?(/([a-z0-9-]+)/practice-mcq-question-on-[^"/]+/)"', h)))
        print(page, len(links), "topics", flush=True)
        own = page.removeprefix("mcq-question-on-")
        for tpath, cat in links:
            if cat != own or (only and stem_of(tpath) not in only):  # the site nav lists a few topics of other categories on every page
                continue
            name = html.unescape(tpath.rstrip("/").split("practice-mcq-question-on-")[-1].replace("-", " ")).title()
            if (OUT / exam / f"{cat}__{stem_of(tpath)}.json").exists():
                continue  # resume
            topic(exam, cat, tpath, name)
