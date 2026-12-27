#!/usr/bin/env python3
"""
Zero-token Layer-3 Pre-filter & Contact-Sheet Stitcher for PrepVault cheat sheets.

Takes rendered PNG pages (<out>/<name>-p-N.png) and:
  1. Runs a fast pixel-level pre-filter (near-blank pages, large empty bottom bands, edge-ink clipping).
  2. Stitches pages into compact labeled grid contact sheets (<out>/<name>-grid-K.jpg)
     so the Layer-3 visual verifier inspects 2-3 images instead of 10-14 full-page PNGs
     (saving ~70-85% of vision tokens while preserving full-page layout visibility).

Usage:
  /opt/anaconda3/bin/python3 tools/notes/make_contact_sheet.py --dir tools/notes/out --name gate_cs-cs-os
"""
import argparse
import glob
import math
import os
import re
import sys

from PIL import Image, ImageDraw, ImageOps
import numpy as np


def page_num(path: str) -> int:
    m = re.search(r"-p-(\d+)\.png$", os.path.basename(path))
    return int(m.group(1)) if m else 0


def analyze_page(img_path: str):
    """Return list of pixel-level warnings for a single rendered PDF page."""
    warns = []
    im = Image.open(img_path).convert("L")
    arr = np.asarray(im)
    h, w = arr.shape
    ink = arr < 245  # non-white pixels

    ink_ratio = float(ink.mean())
    if ink_ratio < 0.015:
        warns.append(f"near-blank page (ink={ink_ratio*100:.1f}%)")

    # Check bottom-band whitespace (skip page 1 cover? caller passes page index)
    bottom_start = int(h * 0.62)
    bottom_end = int(h * 0.92)  # stop before footer
    body_bottom_ink = float(ink[bottom_start:bottom_end, :].mean())
    if body_bottom_ink < 0.008 and ink_ratio >= 0.015:
        warns.append("large empty bottom band (62%-92% height has <0.8% ink)")

    # Check ink touching outer left/right/bottom 2px borders (skip top edge since sheets use a full-bleed topbar)
    border_px = int(ink[-2:, :].sum() + ink[:, :2].sum() + ink[:, -2:].sum())
    if border_px > max(40, int(0.03 * (w + 2 * h))):
        warns.append(f"ink touches left/right/bottom edge ({border_px} border px — check bleed/clipping)")

    return warns, ink_ratio


def stitch_grids(paths, out_dir, name, cols=2, rows=2, quality=82, max_tile_w=640):
    per_grid = cols * rows
    total_grids = math.ceil(len(paths) / per_grid)
    out_files = []
    pad = 14
    bg_color = (232, 236, 241)

    for g in range(total_grids):
        chunk = paths[g * per_grid : (g + 1) * per_grid]
        tiles = []
        for p in chunk:
            im = Image.open(p).convert("RGB")
            scale = min(1.0, max_tile_w / im.width)
            tw, th = int(im.width * scale), int(im.height * scale)
            if scale < 1.0:
                im = im.resize((tw, th), Image.Resampling.LANCZOS)
            im = ImageOps.expand(im, border=2, fill=(148, 163, 184))
            draw = ImageDraw.Draw(im)
            label = f"p.{page_num(p)}"
            # Clean top-left page badge
            draw.rectangle([4, 4, 54, 26], fill=(15, 23, 42))
            draw.text((12, 9), label, fill=(255, 255, 255))
            tiles.append(im)

        tile_w = max(t.width for t in tiles)
        tile_h = max(t.height for t in tiles)
        actual_rows = math.ceil(len(tiles) / cols)
        canvas = Image.new(
            "RGB",
            (cols * tile_w + (cols + 1) * pad, actual_rows * tile_h + (actual_rows + 1) * pad),
            bg_color,
        )
        for i, t in enumerate(tiles):
            r, c = divmod(i, cols)
            x = pad + c * (tile_w + pad)
            y = pad + r * (tile_h + pad)
            canvas.paste(t, (x, y))

        out_path = os.path.join(out_dir, f"{name}-grid-{g + 1}.jpg")
        canvas.save(out_path, "JPEG", quality=quality, optimize=True)
        out_files.append(out_path)

    return out_files


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--dir", required=True, help="Output directory containing <name>-p-N.png")
    ap.add_argument("--name", required=True, help="Sheet output base name")
    ap.add_argument("--cols", type=int, default=0, help="Grid columns (0=auto)")
    ap.add_argument("--rows", type=int, default=2, help="Grid rows")
    ap.add_argument("--quality", type=int, default=82, help="JPEG quality")
    args = ap.parse_args()

    pattern = os.path.join(args.dir, f"{args.name}-p-*.png")
    paths = sorted(glob.glob(pattern), key=page_num)
    if not paths:
        print(f"NO_PAGES: {pattern}", file=sys.stderr)
        sys.exit(1)

    # Auto layout: 2x2 for <=8 pages, 3x2 for 9+ pages
    cols = args.cols if args.cols > 0 else (3 if len(paths) >= 9 else 2)
    rows = args.rows

    # Remove stale grid files for this sheet
    for old in glob.glob(os.path.join(args.dir, f"{args.name}-grid-*.jpg")):
        os.remove(old)

    # Pixel pre-filter
    pixel_warns = []
    for p in paths:
        pn = page_num(p)
        warns, _ = analyze_page(p)
        for w in warns:
            # Skip bottom-band & edge-ink warnings on cover page (p.1) since covers use full-bleed banners
            if pn == 1 and ("bottom band" in w or "touches left/right/bottom" in w):
                continue
            pixel_warns.append(f"p{pn}: {w}")

    grids = stitch_grids(paths, args.dir, args.name, cols=cols, rows=rows, quality=args.quality)
    for w in pixel_warns:
        print(f"PIXEL_WARN {w}")
    print(f"GRIDS ({len(paths)} pages -> {len(grids)} sheet(s), {cols}x{rows}): " + " ".join(grids))


if __name__ == "__main__":
    main()
