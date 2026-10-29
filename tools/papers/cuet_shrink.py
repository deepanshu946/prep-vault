"""Bring every content/img/cuet_ug image under 200 KB (validate.py's limit): shrink the long side step by step with macOS sips."""
import subprocess
from pathlib import Path

LIMIT = 195_000
n = 0
for f in sorted((Path(__file__).resolve().parent.parent.parent / "content/img/cuet_ug").glob("*/*")):
    if f.stat().st_size <= LIMIT:
        continue
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(f)], capture_output=True, text=True).stdout
    w, h = [int(l.split(":")[1]) for l in out.splitlines()[-2:]]
    side = max(w, h)
    while f.stat().st_size > LIMIT and side > 300:
        side = int(side * 0.85)
        subprocess.run(["sips", "-Z", str(side), str(f)], capture_output=True)
    n += 1
    print(f.relative_to(f.parent.parent.parent.parent), f.stat().st_size // 1000, "KB", side)
print(n, "shrunk")
