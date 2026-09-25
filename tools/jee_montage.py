"""Montage of question images for eyeballing: python3 tools/jee_montage.py out.png in1.png in2.png ... [--cols 2] [--half]
Reads/writes only the PNGs our tools write (8-bit RGB, filter 0). --half = nearest-neighbour 50% downscale."""
import re, struct, sys, zlib
from pathlib import Path

import jee_main as J


def read_png(path):
    d = Path(path).read_bytes()
    w, h = struct.unpack(">II", d[16:24])
    idat, i = b"", 8
    while i < len(d):
        n, t = struct.unpack(">I4s", d[i:i + 8])
        if t == b"IDAT":
            idat += d[i + 8:i + 8 + n]
        i += 12 + n
    raw = zlib.decompress(idat)
    return w, h, [raw[y * (w * 3 + 1) + 1:(y + 1) * (w * 3 + 1)] for y in range(h)]


def montage(out, paths, cols=2, half=False):
    cells = []
    for p in paths:
        w, h, rows = read_png(p)
        if half:
            rows = [b"".join(r[x * 3:x * 3 + 3] for x in range(0, w, 2)) for r in rows[::2]]
            w, h = len(rows[0]) // 3, len(rows)
        cells.append((w, h, rows))
    CW = max(c[0] for c in cells) + 6
    out_rows = []
    for r in range(0, len(cells), cols):
        grp = cells[r:r + cols]
        H = max(c[1] for c in grp) + 6
        for y in range(H):
            line = b""
            for w, h, rows in grp:
                line += (rows[y] if y < h else b"\xff" * w * 3).ljust(CW * 3, b"\xff")
            out_rows.append(line.ljust(CW * cols * 3, b"\xff")[:CW * cols * 3])
        out_rows.append(b"\x80" * (CW * cols * 3))
    return J.write_png(out, out_rows, CW * cols)


if __name__ == "__main__":
    a = sys.argv[1:]
    cols = int(a[a.index("--cols") + 1]) if "--cols" in a else 2
    half = "--half" in a
    files = [x for i, x in enumerate(a) if not x.startswith("--") and (i == 0 or a[i - 1] != "--cols")]
    print(montage(files[0], files[1:], cols, half), "bytes")
