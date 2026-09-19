#!/usr/bin/env python3
"""Fetch an EasyBiologyClass mock test (WordPress 'Quiz and Survey Master') and its site answer key.

Usage: python3 tools/scrape_ebc.py <exam> <url> [<url> ...]
Writes sources/web/ebc/<exam>/<slug>.json = {url, title, label, questions: [{n, stem, options, site_answer, images}]}.
The key comes from submitting the quiz blank (exactly what the SUBMIT button does); the result page lists
'Correct Answer' per question. Raw site data only: our builders re-solve every item before it is used.
"""
import html, http.cookiejar, json, re, sys, time, urllib.parse, urllib.request
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "sources/web/ebc"


def text(h):
    h = re.sub(r"<(sup)>(.*?)</\1>", lambda m: "^" + m[2], h, flags=re.S)
    h = re.sub(r"<(sub)>(.*?)</\1>", lambda m: "_" + m[2], h, flags=re.S)
    h = re.sub(r"<br\s*/?>|</p>", "\n", h)
    return re.sub(r"[ \t]+", " ", html.unescape(re.sub(r"<[^>]+>", "", h))).strip()


def scrape(url):
    op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(http.cookiejar.CookieJar()))
    op.addheaders = [("User-Agent", "Mozilla/5.0")]
    page = op.open(url, timeout=60).read().decode()
    form = page[page.find('<form name="quizForm'):]
    form = form[:form.find("</form>")]
    fields = {}
    for m in re.finditer(r"<input[^>]*>", form):
        n, v = re.search(r"name=[\"']([^\"']+)", m[0]), re.search(r"value=[\"']([^\"']*)", m[0])
        if n:
            fields[n[1]] = "" if "radio" in m[0] or "checkbox" in m[0] else (v[1] if v else "")
    qs = []
    for i, part in enumerate(re.split(r"<div[^>]*class=['\"][^'\"]*quiz_section[^'\"]*question-section-id-\d+", form)[1:], 1):
        stem_h = re.search(r"class=['\"]mlw_qmn_question\s*['\"]\s*>(.*?)</div>\s*<fieldset", part, re.S)
        stem_h = stem_h[1] if stem_h else ""
        opts = [text(o) for o in re.findall(r"<label[^>]*qmn-multiple-choice-input[^>]*>(.*?)</label>|<label[^>]*for=[\"']question\d+_\d+[\"'][^>]*>(.*?)</label>", part, re.S) for o in o if o]
        imgs = re.findall(r"<img[^>]*(?:data-src|src)=[\"']([^\"']+)", stem_h)
        qs.append({"n": i, "stem": text(stem_h), "options": opts, "images": imgs})
    time.sleep(1)
    res = op.open(url, urllib.parse.urlencode(fields).encode(), timeout=60).read().decode()
    res_t = text(re.sub(r"<script.*?</script>|<style.*?</style>", "", res, flags=re.S))
    keys = re.findall(r"Correct Answer:\s*\n?(.*?)\n", res_t + "\n")
    title = text(re.search(r"<h1[^>]*>(.*?)</h1>", page, re.S)[1])
    label = re.search(r"This Mock Test is for the preparation of\s*(.*?)\s*Examination", text(page), re.S)
    for q, k in zip(qs, keys):
        q["site_answer"] = k.strip()
    return {"url": url, "title": title, "label": label[1].strip() if label else None, "fetched": time.strftime("%Y-%m-%d"),
            "n_keys": len(keys), "questions": qs}


if __name__ == "__main__":
    exam = sys.argv[1]
    for url in sys.argv[2:]:
        d = scrape(url)
        slug = url.rstrip("/").rsplit("/", 1)[1]
        p = OUT / exam / f"{slug}.json"
        p.parent.mkdir(parents=True, exist_ok=True)
        p.write_text(json.dumps(d, indent=1, ensure_ascii=False))
        print(f"{p.name}: {len(d['questions'])} qs, {d['n_keys']} keys, label={d['label']!r}")
