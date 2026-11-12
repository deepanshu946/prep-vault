"""Split a paper's pdftotext output into {number: {stem, options}} drafts (text-layer papers only).

Usage: python3 tools/draft_text.py paper.pdf [--first-page N] > draft.json
Recognises 'Q.12' / 'Q12.' / '12.' question markers and '(A)'/'A.'/'a.'/'(a)' option markers.
Page headers/footers repeated on every page are dropped. Math and figures still need manual fixes.
"""
import json, re, subprocess, sys, unicodedata
from collections import Counter


def draft(pdf, first_page=1, restart=False):
    """restart=True: numbering restarts at 1 in each section (e.g. TIFR 2020); numbers continue across sections."""
    text = subprocess.run(["pdftotext", "-layout", "-f", str(first_page), str(pdf), "-"], capture_output=True, text=True).stdout
    text = unicodedata.normalize("NFKC", text)
    for cut in ("Answer Keys", "GATE Previous Year", "GATE\nPrevious year", "GATE\nPrevious Year",
                "Q.No.\n\nType\n\nSection", "Q.No.  Type  Section", "Q.No. Type Section"):
        if cut in text:
            text = text.split(cut)[0]
    # GATE layout centres "Q.45" vertically in its row, so the stem's first line comes before the marker:
    # move a marker found inside a paragraph (block of non-blank lines) to the paragraph's first line.
    def lift(par):
        ls = par.split("\n")
        for i, l in enumerate(ls[1:], 1):
            m = re.match(r"^(\s*)(Q\.\s?\d{1,3})(\s+)", l)
            if m and not re.match(r"^\s*Q\.", ls[0]) and not re.match(r"\s*[–-]", l[m.end():]):  # not "Q.1 – Q.5 Carry…"
                ls[i] = m[1] + " " * len(m[2]) + m[3] + l[m.end():]
                ls[0] = m[2] + " " + ls[0].lstrip()
                break
        return "\n".join(ls)
    text = re.sub(r"(?<=\n\n)[^\n]+(?:\n[^\n]+)+", lambda p: lift(p[0]), text)
    pages = text.split("\f")
    lines_per_page = [[re.sub(r"\s+", " ", l).strip() for l in p.splitlines() if l.strip()] for p in pages]
    common = Counter(l for p in lines_per_page for l in set(p))
    boiler = {l for l, c in common.items() if c >= max(3, len(pages) // 2)}

    def is_junk(l):
        if l in boiler: return True
        if re.fullmatch(r"([A-Z]{2}|Page)?\s*\d+\s*(/|of)\s*\d+", l): return True
        if re.match(r"^Section [A-D]\s*:", l): return True
        if re.match(r"^Q\.\s*\d+\s*[–-]\s*Q\.\s*\d+\b", l): return True
        if re.match(r"^GATE\s+\d{4}\b", l): return True
        if re.match(r"^END OF THE QUESTION PAPER", l): return True
        if re.match(r"^https?://", l): return True
        if re.search(r"\bXL\s*\(?[P-U]\)?\s*\d+/\d+", l): return True
        if re.fullmatch(r"[A-Za-z ,&()/-]+\((XL-[P-U]|GA|XL)\)", l): return True
        if re.fullmatch(r"XL-[P-U]", l) or re.fullmatch(r"XL\([P-U]\)", l): return True
        if re.fullmatch(r"XE-[A-H]:\s*&.*", l): return True
        if re.match(r"^\s*Organizing Institute:.*$", l): return True
        return False

    lines = [l for p in lines_per_page for l in p if not is_junk(l)]
    lines = [re.sub(r"\s+[A-Z]{2} \d+\s*/\s*\d+$", "", l) for l in lines]
    joined = "\n".join(lines)
    # drop section headers like "SECTION – A MULTIPLE CHOICE QUESTIONS (MCQ)" and "Q. 1 – Q.10 carry one mark each."
    joined = re.sub(r"SECTION\s*[–—‐-]\s*[A-D][\s\S]{0,80}?\((?:MCQ|MSQ|NAT)\)", "\n", joined)
    joined = re.sub(r"Q\.\s*\d+\s*[–-]\s*Q\.\s*\d+\s*carry [a-z]+ marks? each\.?", "\n", joined)
    joined = re.sub(r"(?<=\S)\s+(?=Q\.\s?\d{1,3}\s)", "\n", joined)          # a question marker mid-line starts a new line
    joined = re.sub(r"\s+(?=\([B-D]\)\s)", "\n", joined)                     # inline options (A) x (B) y ...
    lines = [l.strip() for l in joined.split("\n") if l.strip()]
    q_style = any(re.match(r"^Q\.?\s*\d{1,2}\b", l) for l in lines)

    Q = re.compile(r"^(?:Q\.?\s*(\d{1,3})\.?|(\d{1,2})\.)\s*(.*)$") if not q_style else re.compile(r"^Q\.?\s*(\d{1,3})\.?()\s*(.*)$")
    OPT = re.compile(r"^\(?([A-Da-d])[\).]\s+(.*)$")
    out, cur, opt, base = {}, None, None, 0
    for l in lines:
        m = Q.match(l)
        if not m and q_style and cur and re.match(rf"^{cur + 1}\.\s", l):  # "100." with the "Q." missing (GATE 2025)
            m = re.match(r"^(\d{1,3})\.()\s*(.*)$", l)
        if m and not re.match(r"^Section|^Q\.\d+\s*[–-]\s*Q", l):
            n = int(m[1] or m[2])
            if restart and n == 1 and cur and cur - base >= 10:
                base = cur
            n += base
            if cur == 29 and n == 20:  # official misprint in GATE 2023 BT (Q.30 mislabeled as Q.20)
                n = 30
            if cur is None or n == cur + 1:
                cur, opt = n, None
                out[n] = {"stem": m[3], "options": []}
                continue
        if cur is None:
            continue
        m = OPT.match(l)
        if m and len(out[cur]["options"]) == "abcd".index(m[1].lower()):
            out[cur]["options"].append(m[2]); opt = True
            continue
        if opt:
            out[cur]["options"][-1] += " " + l
        else:
            out[cur]["stem"] += (" " if out[cur]["stem"] else "") + l
    head = r"^[–-]\s*Q\.\s*\d+\s*Carry \w+ marks? [Ee]ach\s*Q\.\s*\d+\s*"               # GATE 2023 "XL-P: Q.11 – Q.19 Carry…"
    tail = r"\s*(?:(?:[A-Z][A-Za-z ]*[–-]\s*[P-U]\s*\(Compulsory\)\s*)?XL-[P-U]:\s*|XL\([P-U]\)\s*\d+/\d+.*|XL-[P-U]\s*\d+/\d+.*|END OF THE QUESTION PAPER.*)$"
    for q in out.values():
        q["stem"] = re.sub(tail, "", re.sub(head, "", q["stem"]))
        if q["options"]:
            q["options"][-1] = re.sub(tail, "", q["options"][-1])
        q["stem"] = re.sub(r"[ \t]+", " ", q["stem"]).strip()
        q["options"] = [re.sub(r"\s+", " ", o).strip() for o in q["options"]]
    return out


if __name__ == "__main__":
    json.dump(draft(sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 1), sys.stdout, indent=1, ensure_ascii=False)
