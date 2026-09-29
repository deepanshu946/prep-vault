#!/usr/bin/env python3
"""Fetch BYJU'S NEET "MCQs on <topic>" pages (static HTML: `<p><strong>N. question</strong></p><p>(a) ..</p>.. <strong>Answer: (d)</strong>`).

Usage: python3 tools/scrape_byjus.py            hubs -> every /neet/*mcq* link -> sources/web/byjus/neet_ug/<slug>.json
Raw record format = tools/scrape_edurev.py's (n, stem, options, site_answer [0-based], images) plus `subject` (phy/chem/bio) from the HUB the
link was found on: the hub decides the subject, never the question text. Pages with < 3 parsed questions are dropped.
"""
import html, json, re, sys, time, urllib.request
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "sources/web/byjus/neet_ug"
UA = {"User-Agent": "Mozilla/5.0"}
HUBS = {"bio": ["https://byjus.com/neet/neet-biology-mcq/", "https://byjus.com/neet/biology-mcq/", "https://byjus.com/neet/neet-mcq/"],
        "phy": ["https://byjus.com/neet/neet-physics-mcq/", "https://byjus.com/neet/physics-mcq/", "https://byjus.com/neet/neet-mcq/"],
        "chem": ["https://byjus.com/neet/neet-chemistry-mcq/", "https://byjus.com/neet/chemistry-mcq/", "https://byjus.com/neet/neet-mcq/"]}
LINK = re.compile(r'href="(https://byjus\.com/neet/[a-z0-9-]*mcq[a-z0-9-]*/)"')


def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=40).read().decode("utf8", "ignore")


def text(h):
    h = re.sub(r"<sup>(.*?)</sup>", r"^\1", h, flags=re.S)
    h = re.sub(r"<sub>(.*?)</sub>", r"_\1", h, flags=re.S)
    h = re.sub(r"<br\s*/?>", "\n", h)
    return re.sub(r"[ \t\xa0]+", " ", html.unescape(re.sub(r"<[^>]+>", "", h))).strip()


def parse(page):
    body = page[page.find("<article"):page.find("</article>")] if "<article" in page else page
    qs = []
    for m in re.finditer(r"<p>\s*<strong>\s*(\d{1,3})\s*[.)]\s*(.*?)</strong>\s*</p>(.*?)(?=<p>\s*<strong>\s*\d{1,3}\s*[.)]|\Z)", body, re.S):
        n, stem, rest = int(m[1]), text(m[2]), m[3]
        opts = [text(o) for o in re.findall(r"<p>\s*\(([a-d])\)\s*(.*?)</p>", rest, re.S) and [x[1] for x in re.findall(r"<p>\s*\(([a-d])\)\s*(.*?)</p>", rest, re.S)]]
        a = re.search(r"Answer\s*:?\s*\(?\s*([a-d])\s*\)?", re.sub(r"<[^>]+>", "", rest), re.I)
        if len(opts) == 4 and a and stem:
            imgs = re.findall(r"<img[^>]*src=[\"']([^\"']+)", m[0])
            qs.append({"n": n, "stem": stem, "options": opts, "site_answer": ["abcd".index(a[1].lower())], "images": imgs, "stem_imgs": [], "opt_imgs": [], "explanation": ""})
    return qs


def main():
    found = {}  # url -> subject (first hub that lists it wins; the subject-specific hubs come first)
    for subj, hubs in HUBS.items():
        for hub in hubs[:-1]:
            try:
                for u in dict.fromkeys(LINK.findall(get(hub))):
                    found.setdefault(u, subj)
            except Exception as e:
                print("hub", hub, "error", str(e)[:50], file=sys.stderr)
    print(len(found), "candidate pages", {s: sum(1 for v in found.values() if v == s) for s in HUBS}, file=sys.stderr)
    OUT.mkdir(parents=True, exist_ok=True)
    kept = 0
    for i, (u, subj) in enumerate(found.items(), 1):
        slug = u.rstrip("/").rsplit("/", 1)[1]
        p = OUT / f"{slug}.json"
        if p.exists():
            continue
        try:
            pg = get(u)
        except Exception as e:
            print(i, slug, "error", str(e)[:40], file=sys.stderr); continue
        qs = parse(pg)
        t = re.search(r"<title>(.*?)</title>", pg, re.S)
        if len(qs) >= 3:
            kept += 1
            p.write_text(json.dumps({"url": u, "title": text(t[1]) if t else slug, "course": f"NEET {subj} MCQ (BYJU'S)", "subject": subj,
                                     "fetched": time.strftime("%Y-%m-%d"), "questions": qs}, indent=1, ensure_ascii=False))
        print(f"[{i}/{len(found)}] {slug} {subj} {len(qs)}", file=sys.stderr)
        time.sleep(0.4)
    print("kept", kept, file=sys.stderr)


if __name__ == "__main__":
    main()
