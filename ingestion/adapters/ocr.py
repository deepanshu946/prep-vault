"""OCR for pages without a usable text layer (scans, photos, garbled fonts). Used by the PDF adapter per page, so a
mixed PDF (some pages native, some scanned) goes through one pipeline.

ocr_page(): render the page as displayed (rotation applied) -> Tesseract writes a PDF page with an invisible text layer
+ a TSV of word confidences in ONE pass -> the PDF adapter reads that page exactly like a native one (rows, grammar,
crops). Coordinates stay in the original page's points (render dpi is passed to Tesseract).

scan_figures(): on a scanned page every diagram is part of one big image, so figures are found from ink instead:
render small, blank out OCR'd words, and keep large connected blobs of remaining ink.
"""
import csv, shutil, subprocess, tempfile
from pathlib import Path

import pymupdf

DPI = 300
TESSDATA = next((p for p in ("/opt/homebrew/share/tessdata", "/usr/local/share/tessdata", "/usr/share/tesseract-ocr/5/tessdata") if Path(p).is_dir()), None)
ENGINE = shutil.which("tesseract")


def version():
    if not ENGINE:
        return None
    return subprocess.run([ENGINE, "--version"], capture_output=True, text=True).stdout.split("\n")[0]


# Tesseract script name -> language models to OCR with (script detected per page, so an English page never gets
# Hindi-model junk like "७" for "S", and a Hindi page is not read with the English model alone)
SCRIPT_LANGS = {"Latin": "eng", "Devanagari": "hin+eng", "Bengali": "ben+eng", "Tamil": "tam+eng", "Telugu": "tel+eng",
                "Kannada": "kan+eng", "Malayalam": "mal+eng", "Gujarati": "guj+eng", "Gurmukhi": "pan+eng", "Oriya": "ori+eng",
                "Arabic": "urd+eng"}


def detect_script(img, env):
    """Tesseract OSD on the page image -> script name (or None if OSD fails, e.g. too little text)."""
    r = subprocess.run([ENGINE, str(img), "-", "--psm", "0"], capture_output=True, text=True, env=env, timeout=120)
    for line in r.stdout.splitlines():
        if line.startswith("Script:"):
            return line.split(":", 1)[1].strip()
    return None


def ocr_page(page, lang=None):
    """-> (upright one-page pymupdf.Document with a text layer, [(x0, y0, x1, y1, conf, text)] words in points, lang used).
    lang None = detect the page's script and pick models (SCRIPT_LANGS)."""
    if not ENGINE:
        raise RuntimeError("tesseract not installed (brew install tesseract tesseract-lang)")
    pix = page.get_pixmap(dpi=DPI, colorspace=pymupdf.csGRAY)
    with tempfile.TemporaryDirectory() as tmp:
        img = Path(tmp) / "p.png"
        pix.save(img)
        base = Path(tmp) / "out"
        env = {"TESSDATA_PREFIX": TESSDATA} if TESSDATA else None
        if not lang:
            lang = SCRIPT_LANGS.get(detect_script(img, env), "eng+hin")
        subprocess.run([ENGINE, str(img), str(base), "-l", lang, "--dpi", str(DPI), "--psm", "3", "pdf", "tsv"],
                       capture_output=True, check=True, env=env, timeout=300)
        doc = pymupdf.open(base.with_suffix(".pdf"))
        doc = pymupdf.open("pdf", doc.tobytes())  # detach from the temp file
        k = 72 / DPI
        words = []
        with open(base.with_suffix(".tsv"), newline="", encoding="utf-8") as f:
            for w in csv.DictReader(f, delimiter="\t", quoting=csv.QUOTE_NONE):
                if w["level"] == "5" and (w.get("text") or "").strip() and float(w["conf"]) >= 0:
                    x, y, ww, hh = (int(w[c]) for c in ("left", "top", "width", "height"))
                    words.append((x * k, y * k, (x + ww) * k, (y + hh) * k, float(w["conf"]), w["text"]))
    # the text-layer PDF is sized in points of the rendered image: same as the original page's displayed size
    return doc, words, lang


def row_confidence(rows, words):
    """Mean Tesseract confidence (0-100) of the words inside each row -> row['ocr_conf']."""
    for r in rows:
        x0, y0, x1, y1 = r["bbox"]
        c = [w[4] for w in words if x0 - 2 <= (w[0] + w[2]) / 2 <= x1 + 2 and y0 - 2 <= (w[1] + w[3]) / 2 <= y1 + 2]
        r["ocr_conf"] = round(sum(c) / len(c), 1) if c else 0.0


def scan_figures(page, words, cell=6):
    """Ink blobs not covered by OCR words -> figure rects (points). cell: grid size in px at 72 dpi.
    ponytail: grid + flood fill in pure Python (~50 ms/page); swap for OpenCV connected components if it gets slow."""
    pix = page.get_pixmap(dpi=72, colorspace=pymupdf.csGRAY)
    w, h, s = pix.width, pix.height, pix.samples
    mask = [[False] * (w // cell + 1) for _ in range(h // cell + 1)]
    covered = [[False] * (w // cell + 1) for _ in range(h // cell + 1)]
    for x0, y0, x1, y1, conf, text in words:
        if conf > 30 and len(text.strip()) > 1:  # real words; 1-char/low-conf "words" are often bits of a diagram
            for gy in range(int(y0) // cell, int(y1) // cell + 1):
                for gx in range(int(x0) // cell, int(x1) // cell + 1):
                    if gy < len(covered) and gx < len(covered[0]):
                        covered[gy][gx] = True
    for y in range(0, h, 2):
        row = y * w
        for x in range(0, w, 2):
            if s[row + x] < 140:
                mask[y // cell][x // cell] = True
    GH, GW = len(mask), len(mask[0])
    seen, out = set(), []
    for gy in range(GH):
        for gx in range(GW):
            if not mask[gy][gx] or covered[gy][gx] or (gy, gx) in seen:
                continue
            stack, cells = [(gy, gx)], []
            seen.add((gy, gx))
            while stack:
                y, x = stack.pop()
                cells.append((y, x))
                for dy in (-1, 0, 1):
                    for dx in (-1, 0, 1):
                        ny, nx = y + dy, x + dx
                        if 0 <= ny < GH and 0 <= nx < GW and (ny, nx) not in seen and mask[ny][nx] and not covered[ny][nx]:
                            seen.add((ny, nx))
                            stack.append((ny, nx))
            ys, xs = [c[0] for c in cells], [c[1] for c in cells]
            r = pymupdf.Rect(min(xs) * cell, min(ys) * cell, (max(xs) + 1) * cell, (max(ys) + 1) * cell)
            # a figure: at least ~30x30 pt with some density, not a page-long rule/border
            if r.width >= 30 and r.height >= 30 and len(cells) >= 12 and r.width < w * 0.95 and r.height < h * 0.9:
                out.append(r)
    return out
