"""Remove a page watermark from EVERY page of a PDF, exactly, with no model and no guessing (run with .venv-vlm/bin/python: needs numpy).

The watermark is stamped identically on every page; the page content only ever makes pixels DARKER than the watermark background. So the brightest typical value of a pixel
across all pages (90th percentile) is the watermark layer w. Ink drawn over that background is opaque, so   page / w   restores it exactly: watermark-only pixels become white,
black ink stays black, anti-aliased edges and thin lines come out right. Page-constant elements (running header, table borders at fixed x) vanish too, which is harmless.
    python tools/flatfield.py PDF DPI OUTDIR      -> OUTDIR/p<N>.ppm for every page (P6), same size as `pdftoppm -r DPI`
Not for scans (their pages are not pixel-aligned) and not for papers with fewer than 6 pages: exit code 2, nothing written.
"""
import re, subprocess, sys, tempfile
from pathlib import Path

import numpy as np


def read_ppm(path):
    raw = Path(path).read_bytes()
    m = re.match(rb"P6\s+(\d+)\s+(\d+)\s+255\s", raw)
    w, h = int(m[1]), int(m[2])
    return np.frombuffer(raw, np.uint8, offset=m.end()).reshape(h, w, 3)


def main(pdf, dpi, out):
    with tempfile.TemporaryDirectory() as tmp:
        subprocess.run(["pdftoppm", "-r", str(dpi), str(pdf), f"{tmp}/p"], check=True)
        files = sorted(Path(tmp).glob("p-*.ppm"), key=lambda f: int(re.search(r"-(\d+)\.ppm", f.name)[1]))
        if len(files) < 6:
            sys.exit(2)
        pages = [read_ppm(f) for f in files]
        if len({p.shape for p in pages}) != 1:
            sys.exit(2)
        stack = np.stack(pages)  # (pages, h, w, 3)
        k = int(0.9 * (len(pages) - 1))
        w = np.partition(stack, k, axis=0)[k].astype(np.float32)  # watermark layer
        w = np.maximum(w, 1.0)
        Path(out).mkdir(parents=True, exist_ok=True)
        for i, p in enumerate(pages, 1):
            c = np.clip(p.astype(np.float32) / w * 255.0, 0, 255).astype(np.uint8)
            (Path(out) / f"p{i}.ppm").write_bytes(b"P6\n%d %d\n255\n" % (c.shape[1], c.shape[0]) + c.tobytes())


if __name__ == "__main__":
    main(sys.argv[1], int(sys.argv[2]), sys.argv[3])
