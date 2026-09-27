"""GATE papers (any single-core-subject paper: CS, EC, CE, DA, EE, ME) -> content/pyq/<exam>/<paper>.json
+ one cropped image per question.

Source: official GATE question paper + answer key PDFs (sources/<exam>/...). Options are lettered (A)-(D).
The official key already gives Section (GA vs the core subject) per question, Question Type (MCQ/MSQ/NAT)
and the answer itself - no subject-block guessing needed like JEE. Reuses tools/jee_main.py's PDF/PNG
plumbing (pdf_words, render_pages, content_bottom, crop_rows, write_png); standard library + poppler only.
"""
import json
import re
import subprocess
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from jee_main import PT, content_bottom, crop_rows, pdf_words, render_pages, write_png  # noqa: E402

REPO = Path(__file__).resolve().parent.parent
CONTENT = REPO / "content"
LETTERS = "ABCDEFGH"
KEY_ROW = re.compile(r"\s*(\d+)\s+(\d+)\s+(MCQ|MSQ|NAT)\s+(\S+)\s+(.+?)\s+(\d+(?:\.\d+)?)\s*$")


# ---------------------------------------------------------------- answer key
def read_key(pdf):
    """[{n, session, type, section, raw, marks}] from the official Q.No/Session/Type/Section/Key-Range/Marks table."""
    text = subprocess.run(["pdftotext", "-layout", str(pdf), "-"], capture_output=True, check=True).stdout.decode("utf8", "replace")
    rows = []
    for line in text.splitlines():
        m = KEY_ROW.match(line)
        if m:
            n, session, typ, section, raw, marks = m.groups()
            rows.append({"n": int(n), "session": int(session), "type": typ, "section": section, "raw": raw.strip(), "marks": float(marks)})
    if not rows:
        raise SystemExit(f"{pdf}: no answer key rows found (official Q.No/Session/Type/Section/Key/Marks table not matched)")
    return rows


def _one_answer(typ, raw):
    if typ == "MCQ":
        return LETTERS.index(raw.strip())
    if typ == "MSQ":
        return sorted(LETTERS.index(x.strip()) for x in re.split(r"[;,]", raw) if x.strip())
    if typ == "NAT":
        bounds = [float(x) for x in raw.split(" to ")]
        lo, hi = (bounds[0], bounds[0]) if len(bounds) == 1 else bounds
        return lo if lo == hi else {"min": lo, "max": hi}
    raise ValueError(f"unknown question type {typ!r}")


def parse_answer(typ, raw):
    """{"answer", "alt_answers", "dropped"}. MTA ('marks to all') = a dropped/bonus question, no valid key.
    Some years' keys give more than one accepted answer as "X or Y" (typically after a post-challenge fix)."""
    if raw.strip().upper().rstrip("*") == "MTA":
        return {"answer": None, "alt_answers": [], "dropped": True}
    parts = [p.strip() for p in re.split(r"\s+or\s+", raw, flags=re.I)]
    answers = [_one_answer(typ, p) for p in parts]
    return {"answer": answers[0], "alt_answers": answers[1:], "dropped": False}


# ---------------------------------------------------------------- question markers + section-header guards
def find_markers(words):
    """[(page, n, y_pt, x_pt)] for every real 'Q.N' question marker, in reading order. Excludes the
    'Q.n - Q.m Carry ONE/TWO marks Each' section-header lines (which also contain 'Q.n'/'Q.m' tokens)."""
    def same_line(pg, y):
        return [w[5] for w in words if w[0] == pg and abs(w[2] - y) < 2]
    cand = [(w[0], int(w[5][2:]), w[2], w[1]) for w in words if re.fullmatch(r"Q\.\d+", w[5])]
    # a stray "Q. 4" (space before the number) tokenizes as two words: merge "Q." + an adjacent bare number
    by_page = {}
    for w in words:
        by_page.setdefault(w[0], []).append(w)
    for pg, pw in by_page.items():
        for i, w in enumerate(pw):
            if w[5] == "Q." and i + 1 < len(pw) and re.fullmatch(r"\d+", pw[i + 1][5]) and abs(pw[i + 1][1] - w[3]) < 15 and abs(pw[i + 1][2] - w[2]) < 2:
                cand.append((pg, int(pw[i + 1][5]), w[2], w[1]))
    clean = [c for c in cand if not any(t.lower() == "carry" for t in same_line(c[0], c[2]))]
    clean.sort(key=lambda m: (m[0], m[2]))
    nums = [c[1] for c in clean]
    if nums != list(range(1, len(nums) + 1)):
        raise SystemExit(f"question markers not sequential 1..{len(nums)}: got {nums[:5]}..{nums[-5:]}")
    return clean


def header_ys(words):
    """{page: [y_pt, ...]} of every 'Carry ONE/TWO marks Each' section-header line's top y - these must
    never be swallowed into the previous question's crop when they land on the same page."""
    out = {}
    for w in words:
        if w[5].lower() == "carry":
            out.setdefault(w[0], []).append(w[2])
    return out


# ---------------------------------------------------------------- one paper
def build_paper(exam, subject, paper_slug, label, year, qp_pdf, key_pdf, meta_extra, session=None):
    """`session`: filter key rows to this Session number when qp_pdf/key_pdf hold more than one session's
    worth of questions merged into one file (e.g. a year that never split CS1/CS2 into separate PDFs)."""
    rows = [r for r in read_key(key_pdf) if session is None or r["session"] == session]
    key = {r["n"]: r for r in rows}
    words, size = pdf_words(qp_pdf)
    marks = find_markers(words)
    if sorted(key) != [m[1] for m in marks]:
        raise SystemExit(f"{paper_slug}: {len(marks)} question markers do not match {len(key)} key rows")
    hys = header_ys(words)
    last_q_page = marks[-1][0]
    # header height: derived from a plain continuation page (page 2), never page 1 (which carries extra
    # section-header text above Q.1 that would otherwise inflate this)
    ref_page = 2 if len(size) > 1 else 1
    running_head = max((w[4] for w in words if w[0] == ref_page and w[2] < 60), default=0)
    top_pt = running_head + 3
    footer = min((w[2] for w in words if w[2] > 790), default=size[1][1] + 2)
    limit_px = int((footer - 2) * PT)
    top_px = int(top_pt * PT)
    # ponytail: some years stamp a small colour logo just under the running title on every page; a mid-page
    # segment of a rare multi-page question could catch it in its top margin. Not handled (text-only guards
    # above cover the real defect - a section banner bleeding into the previous question); if the review
    # site ever shows a stray logo graphic in a crop, crop it out there rather than generalising this.
    with tempfile.TemporaryDirectory() as tmp:
        pages = render_pages(qp_pdf, range(1, last_q_page + 1), tmp)
    bottom = {p: content_bottom(pages[p], top_px, limit_px) for p in range(1, last_q_page + 1)}
    margin = min(m[3] for m in marks) - 6
    x0, x1 = int(margin * PT), int((size[1][0] - margin) * PT)
    pad = int(3 * PT)
    imgdir = CONTENT / "img" / exam / paper_slug
    for old in imgdir.glob("q*.png") if imgdir.exists() else []:
        old.unlink()
    out = []
    for i, (pg, n, y, _x) in enumerate(marks):
        nxt = marks[i + 1] if i + 1 < len(marks) else None
        y0 = int(y * PT) - pad
        # a section-header line landing between this question and the next marker, on this question's own
        # page, cuts the crop short (never bleeds "Q.n - Q.m Carry ... Each" into the previous question)
        hdr_cut = min((hy for hy in hys.get(pg, []) if hy > y and (nxt is None or nxt[0] != pg or hy < nxt[2])), default=None)
        if nxt is None:
            segs = [(pg, y0, int(hdr_cut * PT) - pad if hdr_cut else bottom[pg])]
        elif nxt[0] == pg:
            cut = hdr_cut if hdr_cut is not None else nxt[2]
            segs = [(pg, y0, int(cut * PT) - pad)]
        else:
            segs = [(pg, y0, int(hdr_cut * PT) - pad if hdr_cut else bottom[pg])]
            for mid in range(pg + 1, nxt[0]):
                segs.append((mid, top_px, bottom[mid]))
            nxt_y_px = int(nxt[2] * PT) - pad
            nxt_hdr = min((hy for hy in hys.get(nxt[0], []) if top_pt < hy < nxt[2]), default=None)
            seg_limit = int(nxt_hdr * PT) - pad if nxt_hdr is not None else nxt_y_px
            if seg_limit - top_px > 20:
                segs.append((nxt[0], top_px, seg_limit))
        rows_px = [r for p, a, b in segs for r in crop_rows(pages[p], a, b, x0, x1)]
        size_b = write_png(imgdir / f"q{n:02d}.png", rows_px, x1 - x0)
        if size_b > 300_000:
            raise SystemExit(f"{paper_slug} q{n}: image {size_b // 1000} KB (limit 300 KB)")
        r = key[n]
        typ = r["type"].lower()
        is_ga = r["section"].upper() == "GA"
        subj = "apt" if is_ga else subject
        chapter = f"gate_{subject}-unsorted"  # same placeholder id under both apt and the core subject (matches jee-unsorted's pattern)
        ans = parse_answer(r["type"], r["raw"])
        q = {"id": f"{exam}-{paper_slug}-q{n:02d}", "number": n, "section": r["section"], "subject": subj,
             "chapter": chapter, "subtopic": "all", "type": typ, "marks": r["marks"],
             "stem": f"![Q{n}](img/{exam}/{paper_slug}/q{n:02d}.png)", "images": [], "reviewed": False,
             "verification": "official_key", "answer": ans["answer"]}
        if ans["alt_answers"]:
            q["alt_answers"] = ans["alt_answers"]
        if ans["dropped"]:
            q["dropped"] = True
            q["flag"] = f"Key marked MTA (marks to all): {r['raw']!r}"
        if typ in ("mcq", "msq"):
            q["options"] = ["", "", "", ""]
        out.append(q)
    meta = {"source": f"{meta_extra['exam_name']} {year} · {label}", "exam": exam, "year": year, "paper": paper_slug,
            "label": label, "duration_min": 180, "total_marks": sum(q["marks"] for q in out), "interface": "gate",
            "option_labels": "ABCD", "practice": False, "negative_fraction": {"mcq": 1 / 3, "msq": 0, "nat": 0},
            **meta_extra}
    path = CONTENT / "pyq" / exam / f"{paper_slug}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({"meta": meta, "questions": out}, indent=1, ensure_ascii=False) + "\n")
    return paper_slug, path, len(out)


def register(exam, exam_name, year, slugs, builder, paper_url, key_url, license_):
    reg_path = CONTENT / "sources.json"
    reg = json.loads(reg_path.read_text())
    reg[f"{exam}_{year}"] = {"kind": "pyq", "exam": exam, "year": year, "name": f"{exam_name} {year}",
                              "paper_url": paper_url, "key_url": key_url, "license": license_, "builder": builder,
                              "files": [f"pyq/{exam}/{s}.json" for s in slugs], "status": "live"}
    reg_path.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    def demo():
        """Self-check: the key-row regex and answer parser against the fixed GATE key table shape."""
        line = "    19       3           MSQ          CS-1       A;C;D       1"
        m = KEY_ROW.match(line)
        assert m, "key row regex did not match a real key line"
        n, session, typ, section, raw, marks = m.groups()
        assert (n, session, typ, section, marks) == ("19", "3", "MSQ", "CS-1", "1")
        assert parse_answer("MCQ", "B") == {"answer": 1, "alt_answers": [], "dropped": False}
        assert parse_answer("MSQ", "A;C;D") == {"answer": [0, 2, 3], "alt_answers": [], "dropped": False}
        assert parse_answer("MSQ", "A,C,D") == {"answer": [0, 2, 3], "alt_answers": [], "dropped": False}
        assert parse_answer("NAT", "3 to 3") == {"answer": 3.0, "alt_answers": [], "dropped": False}
        assert parse_answer("NAT", "0.10 to 0.20") == {"answer": {"min": 0.10, "max": 0.20}, "alt_answers": [], "dropped": False}
        assert parse_answer("MCQ", "MTA") == {"answer": None, "alt_answers": [], "dropped": True}
        assert parse_answer("MSQ", "A, C, D or C, D") == {"answer": [0, 2, 3], "alt_answers": [[2, 3]], "dropped": False}
        print("gate_paper.py demo: ok")
    demo()
