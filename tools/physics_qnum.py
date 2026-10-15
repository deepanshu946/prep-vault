#!/usr/bin/env python3
"""Recover each compiled physics PYQ's ORIGINAL question number from the full paper (sources/papers/msc_physics/<exam>/<paper>.pdf, text layer, no OCR):
the question's own words are searched in the paper text and the nearest question-number marker before them is taken. The number fixes the section and marks
(official scheme per exam, tools/papers/physics_pyq.py). Usage: python3 tools/physics_qnum.py <exam> <paper>  (prints the match report)."""
import html, json, re, subprocess, sys
from functools import lru_cache
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
PAPERS = REPO / "sources/papers/msc_physics"
WATERMARK = re.compile(r"S\. ?N\. ?Bose Physics Learning Cent(re|er)|Website: ?https?://snboseplc\.com/?|Email: ?\S+|Mobile No: ?\d+", re.I)


def words(t):
    t = re.sub(r"!\[[^\]]*\]\([^)]*\)|\$[^$]*\$", " ", t)  # figures and math are typeset differently in the PDF: match on prose only
    return re.findall(r"[a-z]{3,}", t.lower())


def lines(f):
    """Text lines in reading order: per page, left column top-to-bottom then right column (two-column papers), from pdftotext -bbox-layout."""
    x = subprocess.run(["pdftotext", "-bbox-layout", str(f), "-"], capture_output=True, text=True).stdout
    out = []
    for pg in re.findall(r"<page width=\"([\d.]+)\"[^>]*>(.*?)</page>", x, re.S):
        mid = float(pg[0]) / 2
        rows = []
        for ln in re.finditer(r'<line xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)"[^>]*>(.*?)</line>', pg[1], re.S):
            x0, y0, x1 = float(ln[1]), float(ln[2]), float(ln[3])
            t = " ".join(re.findall(r">([^<]*)</word>", ln[4]))
            col = 0 if x0 < mid - 5 else 1
            rows.append((col, y0, x0, t))
        # the left margin of each column = the most common line start (rounded): question numbers sit on it, options and sub-lists are indented
        left = {}
        for c in (0, 1):
            xs = [round(r[2]) for r in rows if r[0] == c and re.match(r"\s*\d{1,3}\s*[.)]\s", r[3])]
            sup = [x for x in xs if sum(abs(x - y) <= 2 for y in xs) >= 2]  # a margin is shared by several question numbers; a stray number line is not
            left[c] = min(sup) if sup else (min(xs) if xs else None)
        out += [(r[3], left[r[0]] is not None and -3 < r[2] - left[r[0]] < 8) for r in sorted(rows)]  # right-aligned numbers: '10.' starts ~5 pt left of '9.'; options sit >= 12 pt in
    return out


HEADER = re.compile(r"carr(y|ies)|section|part\s*[abc]\b|marks? each|general aptitude", re.I)


@lru_cache(None)
def paper(exam, pid):
    """-> (word list of the paper, [(word index, global question number)], numbering segments) ; numbers restart after a section header (GATE GA 1-10 then
    physics 1-55; TIFR section A then B) and are made global by adding the previous segments' sizes."""
    f = PAPERS / exam / f"{pid}.pdf"
    if not f.exists():
        return None
    toks, marks, expect, offset, recent_header, segs, heads = [], [], 1, 0, 99, [0], []
    for line, at_margin in lines(f):
        line = WATERMARK.sub(" ", html.unescape(line))
        if re.search(r"(?i)answer\s*key|^\s*key\s*$", line) and marks:
            break
        m = re.match(r"\s*(?:Q\.?\s*)?(\d{1,3})\s*[.)]\s+\S", line)
        if m and at_margin:
            n = int(m[1])
            if expect <= n <= expect + 2:  # a marker the text layer lost (merged into a header line) may be skipped
                expect = n
                marks.append((len(toks), offset + n)); expect += 1; segs[-1] = n
            elif n == 1 and expect > 5 and recent_header <= 4:
                offset += expect - 1; expect = 2; segs.append(1)
                marks.append((len(toks), offset + 1))
        recent_header = 0 if HEADER.search(line) else recent_header + 1
        h = head_kind(line)
        if h:
            heads.append((len(toks), h))
        toks += re.findall(r"[a-z]{3,}", line.lower())
    return toks, marks, segs, heads


def head_kind(line):
    """'part:A' / 'part:B' ... for a section header line, 'marks:1' / 'marks:2' for GATE's 'Q. a - Q. b carry one/two mark(s)', else None."""
    l = line.strip()
    m = re.search(r"(?i)carr(?:y|ies)\s+(one|two)\s+marks?", l)
    if m and re.match(r"(?i)\s*Q\.?\s*\d", l):
        return f"marks:{1 if m[1].lower() == 'one' else 2}"
    m = re.match(r"(?i)\s*(?:section\s*:?\s*)?part[\s-]*([abc])\b", l) or re.match(r"(?i)\s*section\s+([abc])\b", l)
    if m and len(l) < 60:
        return f"part:{m[1].upper()}"
    return None


def place(exam, pid, stem):
    """place_k with 6-word windows, then 5 and 4 for short stems (still unique in the paper)."""
    for k in (6, 5, 4):
        r = place_k(exam, pid, stem, k)
        if r:
            return r
    return None


def place_k(exam, pid, stem, k):
    """-> {"pos": token index in the paper, "num": original number or None, "part": 'A'/'B'/'C' or None, "marks": 1/2 (GATE headers) or None}, or None when the
    question's words are not found exactly once in the paper."""
    p = paper(exam, pid)
    if not p:
        return None
    toks, marks, _, heads = p
    w = words(stem)
    if len(w) < k:
        return None
    text = " " + " ".join(toks) + " "
    for i in range(0, len(w) - k + 1):
        win = " " + " ".join(w[i:i + k]) + " "
        hits = [m.start() for m in re.finditer(re.escape(win), text)]
        if len(hits) == 1:
            pos = max(0, text[:hits[0]].count(" ") - i)
            prev = [n for at, n in marks if at <= pos + 1]
            part = [h[5:] for at, h in heads if at <= pos + 1 and h.startswith("part:")]
            mk = [int(h[6:]) for at, h in heads if at <= pos + 1 and h.startswith("marks:")]
            return {"pos": pos, "num": prev[-1] if prev else None, "part": part[-1] if part else None, "marks": mk[-1] if mk else None}
    return None


def locate(exam, pid, stem, k=6):
    """Original number of the question whose prose is `stem`, or None. Uses the rarest k-word window that occurs exactly once in the paper."""
    p = paper(exam, pid)
    if not p:
        return None
    toks, marks, _, _ = p
    w = words(stem)
    if len(w) < k:
        return None
    text = " " + " ".join(toks) + " "
    for i in range(0, len(w) - k + 1):
        win = " " + " ".join(w[i:i + k]) + " "
        hits = [m.start() for m in re.finditer(re.escape(win), text)]
        if len(hits) == 1:
            pos = text[:hits[0]].count(" ") - i  # token index of the stem's start (approx.)
            prev = [n for at, n in marks if at <= pos + 1]
            return prev[-1] if prev else None
    return None


if __name__ == "__main__":
    if len(sys.argv) < 3:
        for f in sorted((REPO / "content/pyq").glob("*/*.json")):
            e = f.parent.name
            if e in ("gate_ph", "csir_net", "jest", "tifr_ph") and paper(e, f.stem):
                qs = json.loads(f.read_text())["questions"]
                nums = [locate(e, f.stem, q["stem"]) for q in qs]
                ok = [n for n in nums if n]
                print(f"{e:9} {f.stem:14} located {len(ok):3}/{len(qs):3}  dup {len(ok) - len(set(ok)):2}  segments {paper(e, f.stem)[2]}")
        sys.exit()
    exam, pid = sys.argv[1], sys.argv[2]
    d = json.loads((REPO / f"content/pyq/{exam}/{pid}.json").read_text())
    got = [(q["id"], locate(exam, pid, q["stem"])) for q in d["questions"]]
    nums = [n for _, n in got if n]
    print(f"{exam} {pid}: {len(nums)}/{len(got)} located; duplicates: {sorted({n for n in nums if nums.count(n) > 1})}; segments {paper(exam, pid)[2]}")
    for i, n in got:
        print(i, n)
