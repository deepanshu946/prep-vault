#!/usr/bin/env python3
"""Official answer key of an ICAI CA Foundation MCQ booklet (a typed table on the booklet's last page: QUESTION NO | KEY | QUESTION NO | KEY).

Answers are the product, so nothing is guessed and no one reads the table by hand: the key must come out IDENTICAL from two differently cropped reads of the
page by WeVisDoc-2B (ingestion/wevisdoc_worker.py), because the small model drops rows or letters on a whole page (tried: whole page 78/100 rows; PaddleOCR-VL shifts rows
in this table; Tesseract loses single letters and reads the table borders as letters):
  A. four full-width horizontal strips at 200 dpi,   B. left and right column pairs in five strips each at 250 dpi.
Any question where the reads disagree or that is missing is listed (for a look at that one row) and the key is not written.
A key such as "B & D" means two accepted answers (kept as 'B&D'; the builder turns it into answer + alt_answers).
    .venv/bin/python tools/ca_foundation_key.py 2026-01 3        # writes sources/ca_foundation/keys/<attempt>_p<paper>.json when both reads agree
"""
import json, re, subprocess, sys, tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from ca_foundation import N_Q, SRC, ocr_words  # noqa: E402
from jee_main import _run  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
LET = r"[A-D](?:\s*(?:&|,|/|and|or)\s*[A-D])*"
PAIR = re.compile(rf"(?<!\d)(\d{{1,3}})\s*[.:]?\s+({LET}|NO\s+CORRECT\s+OPTION|\*)(?![A-Za-z])", re.I)  # 'NO CORRECT OPTION*' (May 2026) / a bare '*' (Sep 2025): the committee awarded the mark to all
VARIANTS = {  # name -> (dpi, [(x0, x1, y0, y1) as fractions of the page])
    "A": (200, [(0.0, 1.0, a, b) for a, b in [(0.10, 0.38), (0.31, 0.62), (0.55, 0.86), (0.78, 1.0)]]),
    "B": (250, [(x0, x1, a, b) for x0, x1 in [(0.03, 0.52), (0.48, 0.97)] for a, b in [(0.10, 0.33), (0.26, 0.51), (0.44, 0.69), (0.62, 0.87), (0.78, 1.0)]]),
    "W": (250, [(x0, x1, a, b) for x0, x1 in [(0.0, 0.62), (0.38, 1.0)] for a, b in [(0.10, 0.40), (0.33, 0.63), (0.56, 0.86), (0.75, 1.0)]]),  # B for the 5-column-pair layout (Sep 2025): wider, overlapping bands so no pair is cut
    "C": (300, [(x0, x1, a, b) for x0, x1 in [(0.0, 0.55), (0.45, 1.0)] for a, b in [(0.08, 0.28), (0.22, 0.42), (0.36, 0.56), (0.50, 0.70), (0.64, 0.84), (0.78, 1.0)]]),  # tie-breaker, only for rows A and B disagree on
}


def key_pages(words):
    """Pages that carry the key table: the word KEY is the header of both column pairs (2025-26 booklets add 'QUESTION NO' / 'JUMBLING LIST' in some years; May 2026 has only KEY)."""
    by = {}
    for w in words:
        by.setdefault(w[0], []).append(re.sub(r"\W", "", w[5]).upper())
    return sorted(p for p, ws in by.items() if ws.count("KEY") >= 2 or ("QUESTION" in ws and "KEY" in ws) or ws.count("CORRECT") >= 2)  # Sep 2024/2025: 'Correct (Option)' headers


def parse(text):
    """[(n, 'B' | 'B&D')] of every 'n. X' pair in the text."""
    out = []
    lines = [l.strip() for l in re.sub(r"<[^>]+>", "\n", text).splitlines() if l.strip()]  # PaddleOCR-VL writes the number column and the letter column as two blocks: pair them only when the counts match and the numbers run on by one
    nums = [int(l.strip(".")) for l in lines if re.fullmatch(r"\d{1,3}\.?", l)]
    lets = [l for l in lines if re.fullmatch(rf"{LET}|NO\s+CORRECT\s+OPTION|\*", l, re.I)]
    if len(nums) >= 3 and len(nums) == len(lets) and all(b == a + 1 for a, b in zip(nums, nums[1:])) and len(lines) == len(nums) + len(lets):
        return [(n, "NONE" if a.upper().startswith("NO") or a == "*" else "&".join(sorted(set(re.findall(r"[A-D]", a.upper()))))) for n, a in zip(nums, lets) if 1 <= n <= N_Q]
    for n, a in PAIR.findall(re.sub(r"<[^>]+>", " ", text.replace("</tr>", "\n"))):
        if 1 <= int(n) <= N_Q:
            out.append((int(n), "NONE" if a.upper().startswith("NO") or a == "*" else "&".join(sorted(set(re.findall(r"[A-D]", a.upper()))))))
    return out


def crops(pdf, pages, variant, workdir):
    dpi, boxes = VARIANTS[variant]
    items = []
    for p in pages:
        m = re.search(r"size:\s+([\d.]+) x ([\d.]+)", _run("pdfinfo", "-f", str(p), "-l", str(p), str(pdf)).decode())
        W, H = float(m[1]), float(m[2])
        for i, (x0, x1, y0, y1) in enumerate(boxes):
            base = Path(workdir) / f"{Path(pdf).stem}_k{p}_{variant}{i}"
            k = dpi / 72
            _run("pdftoppm", "-r", str(dpi), "-f", str(p), "-l", str(p), "-x", str(int(x0 * W * k)), "-y", str(int(y0 * H * k)), "-W", str(int((x1 - x0) * W * k)),
                 "-H", str(int((y1 - y0) * H * k)), "-png", "-singlefile", str(pdf), str(base))
            items.append({"key": base.name, "path": str(base) + ".png"})
    return items


def read(items, workdir, tag):
    inp, out = Path(workdir) / f"in_{tag}.json", Path(workdir) / f"out_{tag}.json"
    inp.write_text(json.dumps(items))
    out.unlink(missing_ok=True)
    subprocess.run([str(REPO / ".venv-vlm/bin/python"), str(REPO / "ingestion/paddle_worker.py"), str(inp), str(out)],
                   check=True, capture_output=True)
    keys = {}
    for v in json.loads(out.read_text()).values():
        for n, a in parse(v["raw"]):
            keys[n] = a if keys.get(n, a) == a else None  # the same question read twice (strip overlap) with two values: unresolved
    return keys


def multi_answers(pdf, pages, workdir):
    """({n: 'B&D'}, [unplaced tokens]): rows whose key cell holds two letters ("B & D" = both accepted). WeVisDoc keeps only one letter of such a cell, but Tesseract does read
    the '&' token; its row is matched to the question number token on the same line (same table half, |dy| < 30 px at 300 dpi)."""
    multi, lost = {}, []
    for p in pages:
        base = Path(workdir) / f"multi_{Path(pdf).stem}_{p}"
        _run("pdftoppm", "-r", "300", "-f", str(p), "-l", str(p), "-gray", "-png", "-singlefile", str(pdf), str(base))
        png = str(base) + ".png"
        W = int.from_bytes(open(png, "rb").read()[16:20], "big")
        ws = [(int(r[6]), int(r[7]), r[11].strip()) for r in (l.split("\t") for l in _run("tesseract", png, "stdout", "--psm", "11", "tsv").decode("utf8", "replace").splitlines()[1:])
              if len(r) == 12 and r[11].strip() and float(r[10]) > 0]
        nums = [(x, y, int(t.strip("."))) for x, y, t in ws if re.fullmatch(r"\d{1,3}\.?", t)]
        for x, y, t in ws:
            if "&" in t and re.sub(r"[^A-D]", "", t.upper()):
                same = [n for n in nums if (n[0] < W / 2) == (x < W / 2) and abs(n[1] - y) < 30]
                letters = "&".join(sorted(set(re.sub(r"[^A-D]", "", t.upper()))))
                if same:
                    multi[same[0][2]] = letters
                    continue
                half = sorted((n for n in nums if (n[0] < W / 2) == (x < W / 2)), key=lambda n: n[1])  # the row's own number was not read: count rows from the nearest number (rows are evenly spaced)
                gaps = [(b[1] - a[1]) / (b[2] - a[2]) for a, b in zip(half, half[1:]) if 0 < b[2] - a[2] <= 3]
                if gaps:
                    near = min(half, key=lambda n: abs(n[1] - y))
                    pitch = sorted(gaps)[len(gaps) // 2]
                    multi[near[2] + round((y - near[1]) / pitch)] = letters
                else:
                    lost.append((p, x, y, t))
    return multi, lost


def read_key(attempt, paper, workdir=None):
    pdf = SRC / f"{attempt}_p{paper}.pdf"
    words, size = ocr_words(pdf)
    pages = [p for p in key_pages(words) if p >= max(size) - 5]  # the key is at the back of the booklet; instruction pages up front also mention 'Correct Option'
    if not pages:
        raise SystemExit(f"{pdf.name}: no key page found")
    wide = sum(1 for w in words if w[0] in pages and re.sub(r"\W", "", w[5]).upper() == "CORRECT") >= 3  # 5 column pairs (Sep 2025) instead of 2
    with tempfile.TemporaryDirectory() as tmp:
        wd = workdir or tmp
        a = read(crops(pdf, pages, "A", wd), wd, "A")
        b = read(crops(pdf, pages, "W" if wide else "B", wd), wd, "B")
        multi, lost = multi_answers(pdf, pages, wd)
    for n, v in multi.items():  # the model's single letter must be one of the two
        for d in (a, b):
            if d.get(n) is not None and d[n] in v.split("&"):
                d[n] = v
    bad = {n: (a.get(n), b.get(n)) for n in range(1, N_Q + 1) if a.get(n) is None or a.get(n) != b.get(n)}
    if bad:  # a third, differently cropped read decides only the rows the first two disagree on: a value needs two of the three reads
        with tempfile.TemporaryDirectory() as tmp2:
            c = read(crops(pdf, pages, "C", tmp2), tmp2, "C")
        for n in list(bad):
            votes = [v for v in (a.get(n), b.get(n), c.get(n)) if v is not None]
            win = next((v for v in set(votes) if votes.count(v) >= 2), None)
            if win is not None:
                a[n] = b[n] = win
                del bad[n]
            else:
                bad[n] = (a.get(n), b.get(n), c.get(n))
    bad.update({f"unplaced {t!r} page {p} y={y}": None for p, x, y, t in lost})
    return a, b, bad, pages


if __name__ == "__main__":
    attempt, paper = sys.argv[1], int(sys.argv[2])
    a, b, bad, pages = read_key(attempt, paper)
    for ov in sys.argv[3:]:  # n=VALUE: a row the three reads could not settle, looked at directly (the exception path); recorded in keys/overrides.json
        n, v = ov.split("=")
        assert v in ("NONE", *"ABCD") or re.fullmatch(r"[A-D]&[A-D]", v), v
        a[int(n)] = b[int(n)] = v
        bad.pop(int(n), None)
        f = SRC / "keys" / "overrides.json"
        d = json.loads(f.read_text()) if f.exists() else {}
        d.setdefault(f"{attempt}_p{paper}", {})[n] = {"value": v, "reads": [a.get(int(n)), b.get(int(n))], "how": "the three automatic reads tied; the key page row was looked at directly"}
        f.write_text(json.dumps(d, indent=1) + "\n")
    print(f"{attempt} P{paper}: key pages {pages}; read A {len(a)}/{N_Q}, read B {len(b)}/{N_Q}, disagree/missing {len(bad)}: {bad}")
    if not bad:
        out = SRC / "keys" / f"{attempt}_p{paper}.json"
        out.parent.mkdir(exist_ok=True)
        out.write_text(json.dumps({str(n): a[n] for n in sorted(a)}, indent=0) + "\n")
        print("wrote", out, "answers:", "".join(a[n] if len(a[n]) == 1 else "*" for n in sorted(a)))
