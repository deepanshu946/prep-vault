#!/usr/bin/env python3
"""Download the full year-wise question papers (with answer keys) that S. N. Bose Physics Learning Center links for CSIR NET PS, GATE PH, JEST and TIFR GS physics
into sources/papers/msc_physics/<exam>/<paper>.pdf, plus manifest.json (url per file). Used only to recover each question's ORIGINAL number (-> section and marks) and the
paper's question count; question text and keys still come from the HTML topic pages (tools/papers/physics_pyq.py). Usage: python3 tools/physics_papers_fetch.py"""
import json, re, sys, time, urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
OUT = REPO / "sources/papers/msc_physics"
PAGES = {"csir_net": "csir-net-question-papers", "gate_ph": "gate-question-papers", "jest": "jest-question-papers", "tifr_ph": "tifr-question-papers"}
MON = {"june": "jun", "december": "dec", "february": "feb", "september": "sep", "dec": "dec", "jun": "jun"}


def get(u):
    return urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=120).read()


def paper_id(exam, url):
    name = url.rsplit("/", 1)[-1]
    y = re.search(r"(20\d\d)", name)[1]
    if exam != "csir_net":
        return y
    m = re.search(r"(?i)(june|december|february|september|dec|jun)", name)
    return f"{y}{MON[m[1].lower()]}"


if __name__ == "__main__":
    man = {}
    for exam, page in PAGES.items():
        h = get(f"https://snboseplc.com/{page}/").decode("utf-8", "ignore")
        for u in sorted(set(re.findall(r'href="(https://snboseplc\.com/wp-content/uploads/[^"]+\.pdf)"', h))):
            pid = paper_id(exam, u)
            p = OUT / exam / f"{pid}.pdf"
            p.parent.mkdir(parents=True, exist_ok=True)
            if not p.exists():
                p.write_bytes(get(u))
                time.sleep(0.5)
            man[f"{exam}/{pid}"] = u
            print(exam, pid, p.stat().st_size, flush=True)
    (OUT / "manifest.json").write_text(json.dumps(man, indent=1))
