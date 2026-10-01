#!/usr/bin/env python3
"""Scrape StudiesToday chapter-wise MCQ pages ("Question : ... a) .. d) .. Answer : B") into sources/web/studiestoday/<exam>/<page-id>.json
(same schema as tools/scrape_edurev.py, so tools/webbank.py builds it unchanged).

Usage: python3 tools/scrape_studiestoday.py <exam> <index-url> [url-substring-filter]
e.g.   python3 tools/scrape_studiestoday.py cuet_ug https://www.studiestoday.com/cuet-mock-mcq-questions /mcq-
Only the pages the index links (and the filter keeps) are fetched. A question is kept only if it has a stem, 2-5 options and a lettered answer
that points at an existing option; anything else is dropped (never published half-parsed). Questions with images are kept with `images` set
but no downloaded copy, so the builder skips them.
"""
import gzip, json, re, sys, time, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from scrape_edurev import text  # sup/sub -> ^ _ , tags stripped

OUT = Path(__file__).resolve().parent.parent / "sources/web/studiestoday"
UA = {"User-Agent": "Mozilla/5.0", "Accept-Encoding": "identity"}


def get(url):
    for _ in range(3):
        try:
            b = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60).read()
            return (gzip.decompress(b) if b[:2] == b"\x1f\x8b" else b).decode("utf-8", "ignore")  # the server gzips even when told not to
        except Exception:
            time.sleep(2)
    return ""


def parse(h):
    """-> (title, breadcrumb, [question rows])"""
    title = text(re.search(r"<h1[^>]*>(.*?)</h1>", h, re.S)[1], tokens=False) if re.search(r"<h1", h) else ""
    crumb = re.search(r"Home\s*(?:»|&raquo;)\s*([^»]+?)\s*(?:»|&raquo;)\s*([^»]+?)\s*(?:»|&raquo;)", re.sub(r"<[^>]+>", " ", h))
    body = h[h.find("Question") - 200 if "Question" in h else 0:]
    parts = re.split(r"(?=Question\s*[:.]\s)", re.sub(r"<script.*?</script>|<style.*?</style>", " ", body, flags=re.S))
    rows = []
    for p in parts[1:]:
        imgs = re.findall(r"<img[^>]*src=[\"']([^\"']+)", p)
        t = text(p, tokens=False)
        m = re.search(r"Answer\s*:\s*\(?([A-Ea-e])\)?", t)
        if not m:
            continue
        t = t[:m.start()]
        t = re.sub(r"^\s*Question\s*[:.]\s*", "", t)
        opts = re.split(r"\n\s*\(?[a-eA-E][\).]\s+", "\n" + t.strip())
        if len(opts) < 3:  # one-line layout: "stem a.opt b.opt c.opt d.opt"
            m2 = re.match(r"^(.*?)\s\(?a[\).]\s*(.+?)\s\(?b[\).]\s*(.+?)\s\(?c[\).]\s*(.+?)\s\(?d[\).]\s*(.+?)(?:\s\(?e[\).]\s*(.+))?$", re.sub(r"\s+", " ", t.strip()), re.S)
            opts = [g for g in m2.groups() if g] if m2 else opts
        # first chunk = stem (+ any "(i) .. (ii) .." statements), the rest are the options a) b) c) d)
        head = re.sub(r"^\n", "", opts[0]).strip()
        options = [re.sub(r"\s+", " ", o).strip() for o in opts[1:]]
        key = "abcde".index(m[1].lower())
        if not head or not 2 <= len(options) <= 5 or key >= len(options) or any(not o for o in options):
            continue
        rows.append({"n": len(rows) + 1, "stem": re.sub(r"[ \t]+", " ", head), "options": options, "site_answer": [key], "images": imgs,
                     "explanation": ""})
    return title, (f"{crumb[1]} › {crumb[2]}" if crumb else ""), rows


def page(url):
    h = get(url)
    title, crumb, rows = parse(h)
    return url, title, crumb, rows


def main(exam, index, flt):
    links = sorted({"https://www.studiestoday.com" + l if l.startswith("/") else l
                    for l in re.findall(r'href=["\']?((?:https://www\.studiestoday\.com)?/[^"\' >]+\.html)', get(index))})
    links = [l for l in links if flt in l]
    print(len(links), "pages")
    (OUT / exam).mkdir(parents=True, exist_ok=True)
    tot = 0
    with ThreadPoolExecutor(4) as ex:
        for url, title, crumb, rows in ex.map(page, links):
            if not rows:
                print("empty", url)
                continue
            pid = re.search(r"-(\d+)\.html", url)[1]
            (OUT / exam / f"{pid}.json").write_text(json.dumps({"url": url, "title": title, "course": crumb, "fetched": time.strftime("%Y-%m-%d"),
                                                                 "questions": rows}, indent=1, ensure_ascii=False))
            tot += len(rows)
    print("questions", tot)


if __name__ == "__main__":
    main(sys.argv[1], sys.argv[2], sys.argv[3] if len(sys.argv) > 3 else "/mcq-")
