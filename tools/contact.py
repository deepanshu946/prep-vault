#!/usr/bin/env python3
"""Contact sheet of PDF pages in one PNG (no image libraries needed).
Usage: python3 tools/contact.py paper.pdf out.png "3,4,5,6" [dpi=60] [cols=2]"""
import os, re, struct, subprocess, sys, zlib
from pathlib import Path

pdf, out, pages = sys.argv[1], sys.argv[2], [int(p) for p in sys.argv[3].split(",")]
dpi, cols = (int(sys.argv[4]) if len(sys.argv) > 4 else 60), (int(sys.argv[5]) if len(sys.argv) > 5 else 2)
tmp = Path(os.environ.get("CLAUDE_JOB_DIR", "/tmp")) / "tmp"
imgs = []
for p in pages:
    subprocess.run(["pdftoppm", "-r", str(dpi), "-f", str(p), "-l", str(p), "-singlefile", pdf, str(tmp / "cs")], capture_output=True)
    d = (tmp / "cs.ppm").read_bytes()
    h = re.match(rb"P6\s+(\d+)\s+(\d+)\s+255\s", d)
    w_, h_, off = int(h[1]), int(h[2]), h.end()
    imgs.append((w_, h_, [d[off + y * w_ * 3: off + (y + 1) * w_ * 3] for y in range(h_)]))
W, H = max(i[0] for i in imgs), max(i[1] for i in imgs)
rows_n = (len(imgs) + cols - 1) // cols
CW = (W + 2) * min(cols, len(imgs))
canvas = []
for r in range(rows_n):
    for y in range(H):
        line = b""
        for w_, h_, rows in imgs[r * cols:(r + 1) * cols]:
            line += (rows[y] if y < h_ else b"\xff" * w_ * 3) + b"\xff" * (W - w_) * 3 + b"\x80\x80\x80" * 2
        canvas.append(line.ljust(CW * 3, b"\xff")[:CW * 3])
raw = b"".join(b"\x00" + l[:CW * 3] for l in canvas)
chunk = lambda t, b: struct.pack(">I", len(b)) + t + b + struct.pack(">I", zlib.crc32(t + b))
Path(out).write_bytes(b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", CW, len(canvas), 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(raw, 6)) + chunk(b"IEND", b""))
print(out, CW, "x", len(canvas))
