"""Figures in a question IMAGE (image-only sources, e.g. NTA scans) without any model.

1. Tesseract words (upscaled) = text; their boxes are masked out.
2. Remaining ink -> connected blobs on a small grid; nearby blobs merge (a figure's strokes and labels).
3. A blob is a figure if it is tall (>= FIG_H px) or does not sit on a text line (formulas are short and share a row with words).
4. Part: option rows from the left-edge option labels (NTA layout); a figure inside option band i -> "option i", else "stem".
5. Box = blob bounds + small pad, grown until no ink touches the border (never cut a drawing).

    .venv/bin/python -m ingestion.figfind      # score against the verified figure boxes of 2026 JEE papers
"""
import csv, json, subprocess, sys, tempfile
from pathlib import Path

import pymupdf

REPO = Path(__file__).resolve().parent.parent
CELL, FIG_H, INK = 4, 55, 150


def gray(png):
    src = pymupdf.Pixmap(str(png))
    g = pymupdf.Pixmap(pymupdf.csGRAY, src) if src.n > 1 else src
    if g.alpha:
        g = pymupdf.Pixmap(g, 0)
    return g.width, g.height, g.samples


def words(png, up=2):
    with tempfile.TemporaryDirectory() as t:
        big = Path(t) / "b.png"
        src = pymupdf.Pixmap(str(png))
        d = pymupdf.open(); pg = d.new_page(width=src.width, height=src.height); pg.insert_image(pg.rect, filename=str(png))
        pg.get_pixmap(matrix=pymupdf.Matrix(up, up)).save(big)
        out = subprocess.run(["tesseract", str(big), "-", "--psm", "3", "tsv"], capture_output=True, text=True, errors="replace").stdout
    ws = []
    for w in csv.DictReader(out.splitlines(), delimiter="\t", quoting=csv.QUOTE_NONE):
        t = (w.get("text") or "").strip()
        if w["level"] == "5" and t and float(w["conf"]) >= 50 and sum(c.isalnum() for c in t) >= 1:
            x, y, ww, hh = (int(w[c]) / up for c in ("left", "top", "width", "height"))
            ws.append((x, y, x + ww, y + hh, t))
    return ws


def option_bands(W, H, s, n=4):
    """NTA: option lines start at the left edge, further left than any stem line. -> [(y0, y1)] per option or []."""
    left = [next((x for x in range(W) if s[y * W + x] < 128), None) for y in range(H)]
    bands, y = [], 0
    while y < H:
        if left[y] is not None:
            y0 = y
            while y < H and left[y] is not None:
                y += 1
            bands.append((y0, y, min(left[k] for k in range(y0, y))))
        y += 1
    if not bands:
        return []
    L = min(b[2] for b in bands)
    lab = [b for b in bands if b[2] <= L + 2]
    if len(lab) < n or not any(b[2] >= L + 3 for b in bands if b[1] <= lab[-n][0]):
        return []
    opts = lab[-n:]
    return [(opts[i][0] - 3, opts[i + 1][0] - 3 if i + 1 < n else H) for i in range(n)]


def grow(W, H, s, b, step=2, limit=80):
    x0, y0, x1, y1 = b
    ink = lambda x, y: s[y * W + x] < INK
    for _ in range(limit // step):
        g = False
        if x0 > 0 and any(ink(x0, y) for y in range(y0, y1)): x0 -= step; g = True
        if x1 < W - 1 and any(ink(x1, y) for y in range(y0, y1)): x1 += step; g = True
        if y0 > 0 and any(ink(x, y0) for x in range(x0, x1)): y0 -= step; g = True
        if y1 < H - 1 and any(ink(x, y1) for x in range(x0, x1)): y1 += step; g = True
        if not g:
            break
    return [max(0, x0), max(0, y0), min(W, x1), min(H, y1)]


def find(png, n_opts=4, merge=20):
    W, H, s = gray(png)
    ws = words(png)
    GW, GH = W // CELL + 1, H // CELL + 1
    covered = [[False] * GW for _ in range(GH)]
    for x0, y0, x1, y1, _ in ws:
        for gy in range(int(y0) // CELL, int(y1) // CELL + 1):
            for gx in range(int(x0) // CELL, int(x1) // CELL + 1):
                if gy < GH and gx < GW:
                    covered[gy][gx] = True
    mask = [[False] * GW for _ in range(GH)]
    for y in range(H):
        row = y * W
        for x in range(0, W, 2):
            if s[row + x] < INK:
                mask[y // CELL][x // CELL] = True
    seen, blobs = set(), []
    for gy in range(GH):
        for gx in range(GW):
            if not mask[gy][gx] or covered[gy][gx] or (gy, gx) in seen:
                continue
            st, cells = [(gy, gx)], []
            seen.add((gy, gx))
            while st:
                y, x = st.pop(); cells.append((y, x))
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        ny, nx = y + dy, x + dx
                        if 0 <= ny < GH and 0 <= nx < GW and (ny, nx) not in seen and mask[ny][nx] and not covered[ny][nx]:
                            seen.add((ny, nx)); st.append((ny, nx))
            ys, xs = [c[0] for c in cells], [c[1] for c in cells]
            blobs.append([min(xs) * CELL, min(ys) * CELL, (max(xs) + 1) * CELL, (max(ys) + 1) * CELL])
    # merge blobs that are close (strokes + labels of one drawing)
    changed = True
    while changed:
        changed = False
        for i in range(len(blobs)):
            for j in range(i + 1, len(blobs)):
                a, b = blobs[i], blobs[j]
                if a[0] - merge <= b[2] and b[0] - merge <= a[2] and a[1] - merge <= b[3] and b[1] - merge <= a[3]:
                    blobs[i] = [min(a[0], b[0]), min(a[1], b[1]), max(a[2], b[2]), max(a[3], b[3])]
                    del blobs[j]; changed = True
                    break
            if changed:
                break
    # labels: short words (A, B, axis names, 30°) touching a tall blob belong to the drawing, not the question text
    for b in blobs:
        if b[3] - b[1] < FIG_H:
            continue
        for x0, y0, x1, y1, t in ws:
            # a word on a line of prose (a >= 5-letter word on the same line) is question text, never a figure label
            prose = any(len(w[4]) >= 5 and min(y1, w[3]) - max(y0, w[1]) > 0.5 * (y1 - y0) and abs(w[0] - x0) < 400 for w in ws)
            if len(t) <= 4 and not prose and b[0] - merge <= x1 and x0 - merge <= b[2] and b[1] - merge <= y1 and y0 - merge <= b[3]:
                b[:] = [min(b[0], int(x0)), min(b[1], int(y0)), max(b[2], int(x1) + 1), max(b[3], int(y1) + 1)]
    bands = option_bands(W, H, s, n_opts) if n_opts else []
    label_x = 45  # option label column (NTA): ink there is the "(1)" glyph, not a figure
    figs = []
    for b in blobs:
        w, h = b[2] - b[0], b[3] - b[1]
        on_text = any(min(b[3], y1) - max(b[1], y0) > 0.5 * (y1 - y0) for x0, y0, x1, y1, _ in ws)
        # a figure is tall; short ink next to text (formulas, fraction bars, option numbers) is not
        if w < 30 or h < 30 or b[2] <= label_x or (h < FIG_H and (on_text or w < 3 * h)):
            continue
        box = grow(W, H, s, [max(0, b[0] - 3), max(0, b[1] - 3), min(W, b[2] + 3), min(H, b[3] + 3)])
        cy = (box[1] + box[3]) / 2
        part = next((f"option {i + 1}" for i, (y0, y1) in enumerate(bands) if y0 <= cy < y1), "stem")
        figs.append({"part": part, "box": box})
    # one crop per option, and side-by-side drawings of the stem (panels A/B/C, reactant -> product) as one crop
    merged = []
    for f in sorted(figs, key=lambda f: (f["box"][1], f["box"][0])):
        m = next((g for g in merged if g["part"] == f["part"] and (f["part"] != "stem" or
                  min(g["box"][3], f["box"][3]) - max(g["box"][1], f["box"][1]) > 0.4 * min(g["box"][3] - g["box"][1], f["box"][3] - f["box"][1]))), None)
        if m:
            m["box"] = [min(m["box"][0], f["box"][0]), min(m["box"][1], f["box"][1]), max(m["box"][2], f["box"][2]), max(m["box"][3], f["box"][3])]
        else:
            merged.append(dict(f))
    return merged


def ink_kept(png, pred, gold):
    """Share of the ink inside the verified box that is also inside our box (1.0 = nothing of the figure is cut)."""
    W, H, s = gray(png)
    x0, y0, x1, y1 = [int(v) for v in gold]
    tot = kept = 0
    for y in range(max(0, y0), min(H, y1)):
        for x in range(max(0, x0), min(W, x1)):
            if s[y * W + x] < INK:
                tot += 1
                kept += pred[0] <= x < pred[2] and pred[1] <= y < pred[3]
    return kept / tot if tot else 1.0


def test_set(papers=("20260402s1", "20260402s2", "20260404s2", "20260405s1")):
    """Figure questions of fully verified JEE papers (tools/jee_text, Sonnet-checked boxes) as a benchmark."""
    tests = []
    for p in papers:
        for k, e in json.loads((REPO / "tools/jee_text/jee_main" / f"{p}.json").read_text()).items():
            if e.get("figs"):
                parts = []
                for i in range(1, len(e["figs"]) + 1):
                    w = [("stem" if j == 0 else f"option {j}") for j, t in enumerate([e["stem"]] + list(e.get("options") or [])) if f"{{fig{i}}}" in t]
                    parts.append(w[0] if w else "?")
                tests.append({"paper": p, "key": k, "figs": e["figs"], "parts": parts, "n_opts": len(e.get("options") or [])})
    return tests


def score():
    from ingestion.figpilot import cover, iou
    tests = test_set()
    tot = dict(gold=0, found=0, complete=0, tight=0, part=0, extra=0, q_ok=0)
    rows = []
    for t in tests:
        png = REPO / "content/img/jee_main" / t["paper"] / f"{t['key']}.png"
        pred = find(png, t["n_opts"])
        used, ok = set(), True
        for gb, gp in zip(t["figs"], t["parts"]):
            tot["gold"] += 1
            j = max(range(len(pred)), key=lambda i: iou(pred[i]["box"], gb), default=None)
            if j is None or j in used or iou(pred[j]["box"], gb) < 0.3:
                ok = False; rows.append({"q": f"{t['paper']}-{t['key']}", "gold": gb, "pred": None}); continue
            used.add(j); pb = pred[j]["box"]
            ik = ink_kept(png, pb, gb)
            f_, c, tg, pt = iou(pb, gb) >= 0.5, ik >= 0.99, iou(pb, gb) >= 0.7, pred[j]["part"] == gp
            tot["found"] += f_; tot["complete"] += c; tot["tight"] += tg and c; tot["part"] += pt
            ok &= f_ and c and pt
            rows.append({"q": f"{t['paper']}-{t['key']}", "gold": gb, "pred": pb, "iou": round(iou(pb, gb), 2), "ink_kept": round(ik, 3), "part": [pred[j]["part"], gp]})
        tot["extra"] += len(pred) - len(used)
        tot["q_ok"] += ok and len(pred) == len(t["figs"])
    print(json.dumps(tot), f"questions {len(tests)}")
    (REPO / "data/pilot/figfind_rows.json").write_text(json.dumps(rows, indent=1))


if __name__ == "__main__":
    score()
