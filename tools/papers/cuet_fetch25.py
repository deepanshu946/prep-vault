"""Download the Careers360-hosted CUET UG 2025 'answer key' PDFs of a few subjects to sources/cuet_work/dl25/ and print what each holds."""
import subprocess
import sys
from pathlib import Path

import pymupdf

D = Path(__file__).resolve().parent.parent.parent / "sources/cuet_work/dl25"
D.mkdir(parents=True, exist_ok=True)
for s in sys.argv[1:]:
    f = D / f"{s}.pdf"
    if not f.exists():
        subprocess.run(["curl", "-sL", "-m", "200", "-A", "Mozilla/5.0", f"https://cache.careers360.mobi/media/uploads/froala_editor/files/{s}.pdf", "-o", str(f)])
    try:
        d = pymupdf.open(f)
        print(s, f.stat().st_size, "pages", len(d), "words p1-2", sum(len(d[i].get_text("words")) for i in range(min(2, len(d)))), "|", " ".join(d[0].get_text().split())[:300])
    except Exception as e:
        print(s, "ERR", e)
