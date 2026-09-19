"""Draft questions from papers with no question numbers or option letters (e.g. TIFR 2022/2023):
stems start at the page's left margin, options are indented lines (pdftotext -layout keeps reading order).
Marked answers (red text / highlight) come from PyMuPDF and are matched to options by text.

python3 draft_indent.py paper.pdf > draft.json   ->  {n: {stem, options, marked: [indices], note}}
An indented line starting lowercase continues the previous option. Review every question (figure labels leak in).
"""
import json, re, subprocess, sys
import pymupdf

JUNK = re.compile(r"^(fi|fl|ff|ffi|ffl|\s)+$")
norm = lambda s: re.sub(r"[^a-z0-9]", "", s.lower())


def marked_texts(pdf):
    out = set()
    for page in pymupdf.open(pdf):
        hl = [a.rect for a in page.annots() if a.type[1] in ("Highlight", "Square")]
        hl += [d["rect"] for d in page.get_drawings() if d.get("fill") and d["fill"][0] > .8 and d["fill"][1] > .8 and d["fill"][2] < .5]
        for b in page.get_text("dict")["blocks"]:
            for l in b.get("lines", []):
                red = any(((s["color"] >> 16) & 255) > 150 and ((s["color"] >> 8) & 255) < 100 for s in l["spans"] if s["text"].strip())
                if red or any(pymupdf.Rect(l["bbox"]).intersects(r) for r in hl):
                    t = norm("".join(s["text"] for s in l["spans"]))
                    if len(t) > 0:
                        out.add(t)
    return out


def draft(pdf):
    pages = subprocess.run(["pdftotext", "-layout", pdf, "-"], capture_output=True, text=True).stdout.split("\f")
    marks = marked_texts(pdf)
    qs, cur = [], None
    for page in pages:
        lines = [l.rstrip() for l in page.splitlines() if l.strip() and not JUNK.match(l)]
        lines = [l for l in lines if not re.match(r"^\s*(GS\d{4}.*|[A-Z ]{4,}:?|Page \d+.*|\d+)\s*$", l)]
        if not lines:
            continue
        margin = min(len(l) - len(l.lstrip()) for l in lines)
        for l in lines:
            ind, t = len(l) - len(l.lstrip()) - margin, " ".join(l.split())
            if ind <= 1:
                if cur is None or cur["options"]:
                    cur = {"stem": t, "options": [], "marked": [], "note": ""}
                    qs.append(cur)
                else:
                    cur["stem"] += ("\n" if re.match(r"^(I|II|III|IV|V)\.", t) else " ") + t
            elif cur is None:
                continue
            elif "not been taken into account" in t or "was removed" in t:
                cur["note"] = t
            elif cur["options"] and t[:1].islower():
                cur["options"][-1] += " " + t
            else:
                cur["options"].append(t)
    for q in qs:  # an option is marked if any of its text lines is marked
        q["marked"] = [i for i, o in enumerate(q["options"]) if norm(o) and any(m and (m in norm(o) or norm(o) in m) and len(m) > 1 for m in marks)]
    return {i: q for i, q in enumerate(qs, 1)}


if __name__ == "__main__":
    json.dump(draft(sys.argv[1]), sys.stdout, indent=1, ensure_ascii=False)
