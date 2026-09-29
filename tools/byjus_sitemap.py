#!/usr/bin/env python3
"""List every BYJU'S page that is (probably) a question page, grouped by section, from the public sitemaps.

    python3 tools/byjus_sitemap.py        ->  sources/web/byjus/urls.json {"<sitemap-name>/<first path segment>": [urls]} + a count table on stdout
A page is a candidate when its slug names MCQs / questions / practice / previous-year papers (the scraper decides by parsing).
"""
import collections, json, re, sys, urllib.request
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "sources/web/byjus"
UA = {"User-Agent": "Mozilla/5.0"}
CAND = re.compile(r"mcq|multiple-choice|question|practice|objective|quiz|previous-year|past-year|sample-paper|mock", re.I)


def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read().decode("utf8", "ignore")


def all_matching(word):
    """Every sitemap URL containing `word` in its path (any slug), grouped by sitemap: for "give me everything BYJU'S has for <exam>"."""
    idx = get("https://byjus.com/sitemap.xml")
    out = collections.defaultdict(list)
    for m in sorted(set(re.findall(r"<loc>(https://byjus\.com/sitemaps/[^<]+)</loc>", idx))):
        try:
            xml = get(m)
        except Exception:
            continue
        for u in re.findall(r"<loc>([^<]+)</loc>", xml):
            if word in u.replace("https://byjus.com/", "").lower():
                out[m.rsplit("/", 1)[1].replace("-sitemap.xml", "") + "/" + word].append(u)
    return out


def main():
    if len(sys.argv) > 1:  # python3 tools/byjus_sitemap.py neet  -> sources/web/byjus/urls_neet.json
        g = all_matching(sys.argv[1].lower())
        OUT.mkdir(parents=True, exist_ok=True)
        (OUT / f"urls_{sys.argv[1].lower()}.json").write_text(json.dumps(g, indent=0))
        for k, v in sorted(g.items(), key=lambda kv: -len(kv[1])):
            print(f"{len(v):6d}  {k}")
        return
    idx = get("https://byjus.com/sitemap.xml")
    maps = sorted(set(re.findall(r"<loc>(https://byjus\.com/sitemaps/[^<]+)</loc>", idx)))
    print(len(maps), "sitemaps", file=sys.stderr)
    groups = collections.defaultdict(list)
    for m in maps:
        name = m.rsplit("/", 1)[1].replace("-sitemap.xml", "")
        try:
            xml = get(m)
        except Exception as e:
            print("  fail", m, str(e)[:40], file=sys.stderr); continue
        locs = re.findall(r"<loc>([^<]+)</loc>", xml)
        for u in locs:
            path = u.replace("https://byjus.com/", "").strip("/")
            if CAND.search(path):
                groups[f"{name}/{path.split('/')[0]}"].append(u)
        print(f"  {name}: {len(locs)} urls", file=sys.stderr)
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "urls.json").write_text(json.dumps(groups, indent=0))
    for k, v in sorted(groups.items(), key=lambda kv: -len(kv[1])):
        print(f"{len(v):6d}  {k}")
    print(sum(len(v) for v in groups.values()), "candidate pages")


if __name__ == "__main__":
    main()
