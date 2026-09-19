#!/usr/bin/env python3
"""Preview crops in one PNG: python3 tools/cropsheet.py paper.pdf out.png name:page:x:y:w:h ...   (same specs as tools/crop.py, 150 dpi px; cols=3)."""
import os, re, struct, subprocess, sys, zlib
from pathlib import Path

pdf, out, specs = sys.argv[1], sys.argv[2], " ".join(sys.argv[3:]).split()
tmp = Path(os.environ.get("CLAUDE_JOB_DIR", "/tmp")) / "tmp"
cells = []
for sp in specs:
    _, p, x, y, w, h = sp.split(":")
    subprocess.run(["pdftoppm", "-r", "150", "-f", p, "-l", p, "-x", x, "-y", y, "-W", w, "-H", h, "-singlefile", pdf, str(tmp / "cr")], capture_output=True)
    d = (tmp / "cr.ppm").read_bytes()
    m = re.match(rb"P6\s+(\d+)\s+(\d+)\s+255\s", d)
    cw, ch, off = int(m[1]), int(m[2]), m.end()
    cells.append((cw, ch, d[off:]))
cols = 3
CW, CH = max(c[0] for c in cells), max(c[1] for c in cells)
rows = []
for r in range(0, len(cells), cols):
    row = cells[r:r + cols]
    for y in range(CH):
        line = b""
        for cw, ch, px in row:
            line += (px[y * cw * 3:(y + 1) * cw * 3] if y < ch else b"\xff" * cw * 3) + b"\xff" * (CW - cw) * 3 + b"\x80\x80\x80" * 3
        rows.append(line.ljust((CW + 3) * cols * 3, b"\xff"))
W = (CW + 3) * cols
raw = b"".join(b"\x00" + l for l in rows)
chunk = lambda t, b: struct.pack(">I", len(b)) + t + b + struct.pack(">I", zlib.crc32(t + b))
Path(out).write_bytes(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", W, len(rows), 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 6)) + chunk(b"IEND", b""))
print(out, W, "x", len(rows))
