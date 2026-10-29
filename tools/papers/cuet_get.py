"""python cuet_get.py <url> <name>  -> sources/cuet_work/dl3/<name>; prints size, pages, words on the first pages (is there a text layer?)."""
import subprocess
import sys
from pathlib import Path

import pymupdf

D = Path(__file__).resolve().parent.parent.parent / "sources/cuet_work/dl3"
D.mkdir(parents=True, exist_ok=True)
url, name = sys.argv[1:3]
f = D / name
subprocess.run(["curl", "-sL", "-m", "300", "-A", "Mozilla/5.0", url, "-o", str(f)])
try:
    d = pymupdf.open(f)
    print(name, f.stat().st_size, "pages", len(d), "words", sum(len(d[i].get_text("words")) for i in range(min(5, len(d)))))
    print(" ".join(d[0].get_text().split())[:400])
except Exception as e:
    print(name, f.stat().st_size, "ERR", e)
