"""Probe an old TIFR paper: python3 tools/tifr_probe.py <year> [restart]  -> parsed question count, option counts, answer-mark hints."""
import re, subprocess, sys
sys.path.insert(0, __import__("os").path.dirname(__file__))
from draft_text import draft

y, restart = int(sys.argv[1]), len(sys.argv) > 2
pdf = f"sources/papers/tifr_GS{y}_bio.pdf"
d = draft(pdf, restart=restart)
ns = sorted(d)
print(y, "parsed", len(ns), "questions", ns[:3], "...", ns[-3:], "| missing:", [n for n in range(1, 61) if n not in d][:20])
bad = [n for n in ns if len(d[n]["options"]) != 4]
print("questions without exactly 4 options:", bad[:30])
t = subprocess.run(["pdftotext", "-layout", pdf, "-"], capture_output=True, text=True).stdout
for pat in (r"\(ans[^)]*\)", r"[Aa]nswer\s*[:\-]", r"correct answer", r"removed|deleted|cancel"):
    m = re.findall(pat, t)
    print(f"  {pat!r}: {len(m)} {m[:4]}")
