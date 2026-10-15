#!/usr/bin/env python3
"""Scrape ChemContent's physics MCQ quizzes "for CSIR NET, GATE (and IIT JAM)" (Blogger pages, index:
https://www.chemcontent.com/p/physics-topic-wise-chapter-wise-mcq.html). Each quiz is ~20 questions: the question text and usually its options are an
image, the key is the page's own `correctAnswers = {q1: 'b', ...}`. Figures are downloaded to content/img/web_chemcontent/<page>/ and placed in the stem
as markdown; when the options exist only inside the image they become "(1)".."(4)" (the labels printed there).
Usage: python3 tools/scrape_chemcontent.py   -> sources/web/chemcontent/physics/<page>.json (tools/weblib.py schema)"""
import hashlib, html, json, re, sys, time, urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "sources/web/chemcontent/physics"
IMG = REPO / "content/img/web_chemcontent"
INDEX = "https://www.chemcontent.com/p/physics-topic-wise-chapter-wise-mcq.html"
UA = {"User-Agent": "Mozilla/5.0"}


def get(u, binary=False):
    b = urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()
    return b if binary else b.decode("utf-8", "ignore")


def txt(h):
    h = re.sub(r"<br\s*/?>|</p>|</div>", "\n", h)
    return re.sub(r"[ \t\xa0]+", " ", html.unescape(re.sub(r"<[^>]+>", "", h))).strip()


def image(u, page):
    ext = ".png" if ".png" in u.lower() else ".jpg"
    p = IMG / page / f"{hashlib.sha1(u.encode()).hexdigest()[:12]}{ext}"
    if not p.exists():
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_bytes(get(u, True))
        for px in (1100, 900, 700):
            if p.stat().st_size <= 190_000:
                break
            __import__("subprocess").run(["sips", "-Z", str(px), str(p)], capture_output=True)
    return f"img/web_chemcontent/{page}/{p.name}" if p.stat().st_size <= 200_000 else None


def scrape(url):
    h = get(url)
    title = html.unescape(re.search(r"<title>(.*?)</title>", h, re.S)[1]).split(" - ChemContent")[0].strip()
    key = dict(re.findall(r"q(\d+)\s*:\s*'([a-e])'", (re.search(r"correctAnswers\s*=\s*\{(.*?)\}", h, re.S) or [None, ""])[1]))
    page = url.rstrip("/").rsplit("/", 1)[-1].removesuffix(".html")[:60]
    qs = []
    for i, blk in enumerate(re.split(r'<div class="question">', h)[1:], 1):
        blk = blk.split('<div class="question">')[0]
        head, _, opts = blk.partition('<div class="options">')
        head = re.sub(r"<p><b>\s*Question\s*\d+\.\s*</b></p>", "", head)
        imgs = [image(u, page) for u in re.findall(r'<img[^>]*src="([^"]+)"', head)]
        if any(x is None for x in imgs):
            continue
        stem = txt(head) + "".join(f"\n\n![]({x})" for x in imgs)
        labels = [txt(x) for x in re.findall(r'<span class="checkmark">(.*?)</span>', opts, re.S)]
        values = re.findall(r'name="q\d+" type="radio" value="([a-e])"', opts)
        if len(labels) < 2 or len(labels) != len(values) or str(i) not in key:
            continue
        options = [f"({x})" if re.fullmatch(r"[1-4a-dA-D]", x) else x for x in labels]
        qs.append({"n": i, "stem": stem.strip(), "options": options, "site_answer": [values.index(key[str(i)])], "images": [], "explanation": ""})
    return {"url": url, "title": title, "course": "ChemContent · Physics topic-wise MCQ for CSIR NET, GATE and IIT JAM", "fetched": time.strftime("%Y-%m-%d"), "questions": qs}


if __name__ == "__main__":
    links = sorted(set(re.findall(r'href="(https://www\.chemcontent\.com/20\d\d/\d\d/[^"]+\.html)"', get(INDEX))))
    links = [u for u in links if re.search(r"mcq|practice-test", u) and re.search(r"physics|csir|gate|electro|thermo|quantum|nuclear|classical|mathematical|solid", u)
             and not re.search(r"chemistry|neet|class-1|notes|book|ncert|biology|acid|aromatic|heterocyclic|amino|surface|esr|group-theory", u)]
    OUT.mkdir(parents=True, exist_ok=True)
    for u in links:
        d = scrape(u)
        if d["questions"]:
            (OUT / f"{u.rsplit('/', 1)[-1].removesuffix('.html')[:80]}.json").write_text(json.dumps(d, indent=1, ensure_ascii=False))
        print(len(d["questions"]), "|", d["title"], flush=True)
        time.sleep(0.5)
