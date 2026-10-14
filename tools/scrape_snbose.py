#!/usr/bin/env python3
"""Scrape S. N. Bose Physics Learning Center (snboseplc.com) topic pages: CSIR-NET / GATE / JEST / TIFR-GS physics PYQs with the official key.

Usage: python3 tools/scrape_snbose.py discover            # writes sources/web/snbose/_pages.json (hub -> sub pages)
       python3 tools/scrape_snbose.py fetch [slug ...]    # writes sources/web/snbose/<slug>.json (schema of tools/weblib.py)
Each question header reads "Q.No:3 CSIR Dec-2015": the exam and session are kept in q["exam"] / q["session"], so the same pages feed
the question bank (tools/papers/bank_web_snbose_*.py) and the year-wise papers (tools/papers/snbose_papers.py).
The page has no worked solutions (only a flip box with "Option N"), so `explanation` stays empty.
"""
import html, json, re, sys, time, urllib.request
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "sources/web/snbose"
BASE = "https://snboseplc.com/"
HUBS = ["quantum-mechanics-mcqs", "statistical-physics-mcqs", "electrodynamics-mcqs", "classical-mechanics-mcqs", "mathematical-physics-mcqs",
        "atomic-and-molecular-physics-mcqs", "nuclear-and-particle-physics", "condensed-matter-physics-mcqs", "electronics-mcqs", "miscellaneous-questions"]
HUB_TITLE = dict(zip(HUBS, ["Quantum Mechanics", "Statistical Physics", "Electrodynamics", "Classical Mechanics", "Mathematical Physics",
                            "Atomic & Molecular Physics", "Nuclear and Particle Physics", "Condensed Matter Physics", "Electronics", "Miscellaneous"]))


def get(url):
    for wait in (5, 20, 60, None):
        try:
            return urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=90).read().decode("utf-8", "ignore")
        except Exception as e:
            if wait is None:
                raise
            print("retry", url, e, file=sys.stderr)
            time.sleep(wait)


def discover():
    """Every page of page-sitemap.xml that is not an IIT-JAM page (JAM is a different exam); the fetch step keeps the ones with "Q.No" headers."""
    sm = get(BASE + "page-sitemap.xml")
    slugs = [m[1] for m in re.finditer(r"<loc>https://snboseplc\.com/([^<]+?)/?</loc>", sm)]
    keep = [s for s in slugs if "jam" not in s and "/" not in s and not re.search(r"video|resource|register|account|checkout|shop|dashboard|results|students", s)]
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "_pages.json").write_text(json.dumps({"sitemap": keep}, indent=1))
    print(len(slugs), "->", len(keep), file=sys.stderr)


def txt(s):
    return html.unescape(re.sub(r"\s+", " ", re.sub(r"<(?!img)[^>]+>", " ", s))).strip()


def parse(h):
    """-> [{n, exam, session, stem, options, images, stem_imgs, opt_imgs, key}]  (key: raw 'Option N' text)"""
    parts = re.split(r"<div class='wppb-builder-addon wppb-addon-\d+'[^>]*>", h)[1:]
    qs, cur = [], None
    for p in parts:
        m = re.search(r'wppb-addon-title">(.*?)</h3>', p, re.S)
        if m:
            head = txt(m[1])
            mm = re.match(r"Q\.?\s*No\s*:?\s*(\d+)\s*(.*)$", head, re.I)
            if mm:
                cur = {"n": int(mm[1]), "label": mm[2].strip(), "parts": [], "key": None}
                qs.append(cur)
            continue
        if cur is None:
            continue
        m = re.search(r'wppb-flip-back-title">(.*?)</h3>', p, re.S)
        if m:
            cur["key"] = txt(m[1])
            continue
        m = re.search(r'wppb-raw-html-content">(.*?)</div></div></div></div>', p, re.S)
        if m:
            cur["parts"].append(("t", m[1]))
            continue
        for src in re.findall(r'<img[^>]*?src="([^"]+)"', p):
            cur["parts"].append(("i", src))
    return qs


def build(q):
    stem, opts, simgs, oimgs, mode = [], [], [], [], "stem"
    for kind, v in q["parts"]:
        if kind == "t":
            t = html.unescape(re.sub(r"<br\s*/?>", "\n", v)).strip()
            m = re.match(r"\(?([1-9a-eA-E])\)\s*(.*)$", t, re.S)
            if m and (int(m[1]) if m[1].isdigit() else "abcde".index(m[1].lower()) + 1) == len(opts) + 1:
                opts.append(m[2].strip())
                oimgs.append([])
                mode = "opt"
            elif mode == "stem":
                stem.append(t)
            elif opts:
                opts[-1] += "\n" + t
        elif mode == "stem":
            simgs.append(v)
        elif opts:
            oimgs[-1].append(v)
    return "\n".join(stem).strip(), opts, simgs, oimgs


def parse_key(key, nopt):
    """'Option c' / 'Option a,c' / 'Option 2' -> site_answer (0-based list); 'Ans 6' / 'Ans 5.99-6.01' -> nat_answer / nat_range."""
    key = (key or "").strip()
    m = re.match(r"(?i)options?\b[\s:.-]*([a-e1-9](?:[\s,&_/-]*(?:and\s*)?[a-e1-9])*)\s*$", key)
    if m and nopt:
        idx = sorted({(int(c) if c.isdigit() else "abcde".index(c.lower()) + 1) - 1 for c in re.findall(r"[a-eA-E1-9]", re.sub(r"(?i)and", " ", m[1]))})
        if idx and idx[-1] < nopt:
            return {"site_answer": idx}
    m = re.match(r"(?i)ans(?:wer)?\.?[\s:]*\(?(-?\d+(?:\.\d+)?)\)?(?:\s*(?:-|to)\s*(-?\d+(?:\.\d+)?))?\s*$", key)
    if m and not nopt:
        a, b = float(m[1]), (float(m[2]) if m[2] else None)
        num = lambda v: int(v) if v == int(v) else v
        return {"nat_answer": num(a), **({"nat_range": [num(a), num(b)]} if b is not None else {})}
    return {}


def fetch(slug):
    h = get(f"{BASE}{slug}/")
    title = re.search(r"<title>(.*?)</title>", h, re.S)
    title = html.unescape(re.sub(r" - S\. N\. Bose.*", "", title[1])).strip() if title else slug
    out = []
    for q in parse(h):
        stem, opts, simgs, oimgs = build(q)
        mm = re.match(r"(CSIR|GATE|JEST|TIFR)[^\d]*?(.*)$", q["label"], re.I)
        key = q["key"]
        row = {"n": q["n"], "label": q["label"], "exam": (mm[1].upper() if mm else None), "session": (mm[2].strip() if mm else q["label"]),
               "stem": stem, "options": opts, "images": simgs + [i for o in oimgs for i in o], "stem_imgs": simgs, "opt_imgs": oimgs, "explanation": "",
               "key_raw": key}
        row.update(parse_key(key, len(opts)))
        out.append(row)
    return {"url": f"{BASE}{slug}/", "title": title, "course": "S. N. Bose Physics Learning Center", "fetched": time.strftime("%Y-%m-%d"), "questions": out}


if __name__ == "__main__":
    if sys.argv[1] == "discover":
        discover()
    else:
        OUT.mkdir(parents=True, exist_ok=True)
        slugs = sys.argv[2:] or sorted({s for v in json.loads((OUT / "_pages.json").read_text()).values() for s in v})
        for s in slugs:
            d = fetch(s)
            if d["questions"]:  # index / resource pages have no "Q.No" headers
                (OUT / f"{s}.json").write_text(json.dumps(d, indent=1, ensure_ascii=False))
            print(s, len(d["questions"]), flush=True)
            time.sleep(1)
