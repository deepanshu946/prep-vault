#!/usr/bin/env python3
"""Download official TIFR GS Biology (JGEEBILS) papers 2010-2016 from tifr.res.in into sources/papers/ and report page count + text layer.
Usage: python3 tools/fetch_tifr_old.py"""
import subprocess, urllib.request
from pathlib import Path

D = Path(__file__).resolve().parent.parent / "sources/papers"
URL = "https://www.tifr.res.in/academics/docs/past_QP/"
NAME = {2010: "GS2010-QP-BIO.pdf", 2011: "GS2011_QP_Biology.pdf"}
for y in range(2010, 2017):
    f = D / f"tifr_GS{y}_bio.pdf"
    if not f.exists():
        f.write_bytes(urllib.request.urlopen(urllib.request.Request(URL + NAME.get(y, f"GS{y}_QP_BIO.pdf"), headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read())
    pages = next(l.split()[1] for l in subprocess.run(["pdfinfo", str(f)], capture_output=True, text=True).stdout.splitlines() if l.startswith("Pages"))
    chars = len(subprocess.run(["pdftotext", str(f), "-"], capture_output=True, text=True).stdout)
    print(y, f"{pages} pages", f"{chars} text chars", f"{f.stat().st_size // 1024} KB")
