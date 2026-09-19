"""Fuzzy-compare stored PYQ stems/options with the source PDF text layer; lists items that need a manual look.

Usage: python3 tools/check_transcription.py  (prints questions whose text doesn't closely match the PDF)
Math/figure questions rewritten in LaTeX are expected to show up here — they need eye-checking against the page image.
"""
import json, re, subprocess, unicodedata
from difflib import SequenceMatcher
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PDF = {("jam_bt", y): ROOT / f"sources/papers/jam_BT{y}.pdf" for y in (2023, 2024, 2025, 2026)}
PDF[("tifr", 2025)] = ROOT / "sources/papers/tifr_GS2025_bio.pdf"
norm = lambda s: re.sub(r"[^a-z0-9]", "", unicodedata.normalize("NFKC", s).lower())

for (exam, year), pdf in PDF.items():
    src = norm(subprocess.run(["pdftotext", str(pdf), "-"], capture_output=True, text=True).stdout)
    for q in json.loads((ROOT / f"content/pyq/{exam}/{year}.json").read_text())["questions"]:
        parts = [re.sub(r"!\[[^]]*\]\([^)]*\)|\$[^$]*\$|\|", " ", t) for t in [q["stem"]] + q.get("options", [])]
        bad = []
        for i, p in enumerate(parts):
            p = norm(p)
            if len(p) < 6:
                continue
            m = SequenceMatcher(None, p, src, autojunk=False).find_longest_match(0, len(p), 0, len(src))
            if m.size < 0.9 * len(p):  # longest verbatim run covers <90% of the text
                bad.append("stem" if i == 0 else f"opt{'ABCD'[i-1]}")
        if bad:
            print(f"{exam} {year} Q{q['number']:02d}: {', '.join(bad)}")
