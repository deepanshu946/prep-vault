"""Figure pilot: can the local VLM find diagrams in a question image well enough for code checks to finish the job?

    .venv/bin/python -m ingestion.figpilot [--score]   (test set: figfind.test_set(), verified 2026 JEE figure boxes)
Result 2026-09-25: Qwen boxes are unusable (8/53 found; merges figures, cuts edges) -> figures come from figfind/PDF instead.
Qwen returns text with {figN} and a box per figure (Qwen3-VL grounding: coordinates on a 0-1000 scale of the image).
Scores per gold figure: found (IoU >= 0.5), complete (predicted box covers >= 97% of the gold box), right part.
fix_box(): grow any side whose border still has ink, so a figure is never cut; scored before and after.
"""
import json, subprocess, sys
from pathlib import Path

import pymupdf

REPO = Path(__file__).resolve().parent.parent
WORK = REPO / "data" / "pilot" / "figures"
RULES = """Transcribe this JEE exam question exactly (math in LaTeX $...$, no question number, no option labels "(1)".."(4)").
Any drawn figure (diagram, graph, circuit, drawn chemical structure, a picture used as an option) is NOT transcribed: write {fig1}, {fig2}...
where it appears (an option that is only a picture is just "{fig2}"). For every figure give its bounding box in this image as
[x1, y1, x2, y2] on a 0-1000 scale, the whole drawing with its labels, and which part it belongs to ("stem" or "option 1".."option 4").
Return only JSON: {"stem": "...", "options": ["..."], "figures": [{"id": 1, "part": "stem", "bbox_2d": [x1, y1, x2, y2]}]}"""


def size(png):
    pix = pymupdf.Pixmap(str(png))  # real pixels (page.rect is in points when the PNG carries DPI metadata)
    return pix.width, pix.height


def to_px(b, w, h):
    return [b[0] * w / 1000, b[1] * h / 1000, b[2] * w / 1000, b[3] * h / 1000]


def iou(a, b):
    ix = max(0, min(a[2], b[2]) - max(a[0], b[0])); iy = max(0, min(a[3], b[3]) - max(a[1], b[1]))
    inter = ix * iy
    ua = (a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - inter
    return inter / ua if ua > 0 else 0


def cover(pred, gold):
    ix = max(0, min(pred[2], gold[2]) - max(pred[0], gold[0])); iy = max(0, min(pred[3], gold[3]) - max(pred[1], gold[1]))
    return ix * iy / max(1, (gold[2] - gold[0]) * (gold[3] - gold[1]))


def fix_box(png, b, step=3, limit=60):
    """Grow each side while ink touches that border (never cut a drawing); limit px per side."""
    pix = pymupdf.Pixmap(pymupdf.csGRAY, pymupdf.Pixmap(str(png)))
    W, H, s = pix.width, pix.height, pix.samples
    ink = lambda x, y: 0 <= x < W and 0 <= y < H and s[int(y) * W + int(x)] < 140
    x0, y0, x1, y1 = [int(v) for v in b]
    for _ in range(limit // step):
        grew = False
        if x0 > 0 and any(ink(x0, y) for y in range(max(0, y0), min(H, y1))): x0 -= step; grew = True
        if x1 < W - 1 and any(ink(x1, y) for y in range(max(0, y0), min(H, y1))): x1 += step; grew = True
        if y0 > 0 and any(ink(x, y0) for x in range(max(0, x0), min(W, x1))): y0 -= step; grew = True
        if y1 < H - 1 and any(ink(x, y1) for x in range(max(0, x0), min(W, x1))): y1 += step; grew = True
        if not grew:
            break
    return [max(0, x0), max(0, y0), min(W, x1), min(H, y1)]


def main():
    from ingestion.figfind import test_set
    tests = test_set()[:29]
    WORK.mkdir(parents=True, exist_ok=True)
    items = [{"key": f"{t['paper']}-{t['key']}", "path": str(REPO / "content/img/jee_main" / t["paper"] / f"{t['key']}.png")} for t in tests]
    (WORK / "in.json").write_text(json.dumps(items))
    (WORK / "rules.json").write_text(json.dumps(RULES))
    if "--score" not in sys.argv:
        subprocess.run([str(REPO / ".venv-vlm/bin/python"), str(REPO / "ingestion/vlm_worker.py"), str(WORK / "in.json"), str(WORK / "qwen.json"),
                        "mlx-community/Qwen3-VL-8B-Instruct-4bit", str(WORK / "rules.json")], check=True)
    got = json.loads((WORK / "qwen.json").read_text())
    rows, tot = [], {"gold": 0, "found": 0, "complete": 0, "complete_fixed": 0, "part": 0, "extra": 0, "qs_all_ok": 0}
    for t, it in zip(tests, items):
        png = it["path"]; w, h = size(png)
        g = got.get(it["key"], {})
        preds = [(f.get("part", ""), to_px(f["bbox_2d"], w, h)) for f in g.get("figures") or [] if len(f.get("bbox_2d") or []) == 4]
        used, ok_all = set(), True
        for gb, gp in zip(t["figs"], t["parts"]):
            tot["gold"] += 1
            best = max(range(len(preds)), key=lambda i: iou(preds[i][1], gb), default=None)
            if best is None or iou(preds[best][1], gb) < 0.3 or best in used:
                ok_all = False; continue
            used.add(best)
            pp, pb = preds[best]
            fb = fix_box(png, pb)
            f_ = iou(pb, gb) >= 0.5; c = cover(pb, gb) >= 0.97; cf = cover(fb, gb) >= 0.97; pt = pp.strip().lower() == gp
            tot["found"] += f_; tot["complete"] += c; tot["complete_fixed"] += cf; tot["part"] += pt
            ok_all &= f_ and cf and pt
            rows.append({"q": it["key"], "gold": gb, "pred": [round(v) for v in pb], "fixed": fb, "iou": round(iou(pb, gb), 2), "cover_fixed": round(cover(fb, gb), 2), "part": [pp, gp]})
        tot["extra"] += len(preds) - len(used)
        tot["qs_all_ok"] += ok_all and len(preds) == len(t["figs"])
    print(json.dumps(tot)); print(f"questions: {len(tests)}")
    (WORK / "rows.json").write_text(json.dumps(rows, indent=1))


if __name__ == "__main__":
    main()
