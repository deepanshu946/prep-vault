"""Answer keys from a separate PDF (or the key pages of a paper).

1. Tables (PyMuPDF find_tables): a header row names the columns ("Q. No." / "Key", "Answer", "Key/Range"...);
   side-by-side column groups (Q.No Key Q.No Key) are paired left to right. Header-less continuation tables reuse it.
2. Fallback: "12. (B)", "Q12 - C", "12 A" pairs in the text, kept only while numbers increase.

load() -> {question_number: [entry, ...]} - a list because numbering can restart per section (GATE GA/XL-P...);
the n-th occurrence of a number in the paper takes the n-th entry. Entry: {raw, kind, value, alternatives, section, method}.
"""
import re

import pymupdf

QCOL = re.compile(r"^(q(uestion)?\.?\s*(no|num|number)\b\.?.*|q\.?|s\.?\s*no\.?)$", re.I)  # "Q. No.", "Question No.", "Q"; not "Question"
KCOL = re.compile(r"\b(keys?|answers?|ans|range)\b", re.I)  # "Key", "Key/Range (KY)", "Answer Key/Range", "Correct answer"
SCOL = re.compile(r"^section$", re.I)
DROP = re.compile(r"^(mta|marks to all|drop(ped)?|bonus|deleted|cancel(led)?)$", re.I)
NUM = r"[-−–]?\d+(?:\.\d+)?"


def parse_value(s):
    s = re.sub(r"\s+", " ", (s or "").replace("−", "-").replace("–", "-")).strip().strip("*").strip()
    if not s:
        return None
    if DROP.match(s):
        return {"kind": "dropped", "value": None, "alternatives": []}
    alts = [a.strip() for a in re.split(r"\s+or\s+|\s*/\s*(?=[A-Da-d]\b)", s, flags=re.I)]
    head = alts[0]
    rest = [parse_value(a) for a in alts[1:]]
    alt = [a["value"] for a in rest if a and a["kind"] != "dropped"]
    m = re.fullmatch(rf"({NUM})\s*(?:to|TO|:)\s*({NUM})", head)
    if m:
        lo, hi = float(m[1]), float(m[2])
        return {"kind": "number", "value": lo if lo == hi else {"min": min(lo, hi), "max": max(lo, hi)}, "alternatives": alt}
    if re.fullmatch(r"\(?[A-Ha-h]\)?(?:\s*[,;&]\s*\(?[A-Ha-h]\)?)*", head):
        letters = [c.upper() for c in re.findall(r"[A-Ha-h]", head)]
        return {"kind": "letters", "value": letters, "alternatives": alt}
    m = re.fullmatch(rf"\(?({NUM})\)?", head)
    if m:
        v = float(m[1])
        return {"kind": "number", "value": int(v) if v.is_integer() and "." not in m[1] else v, "alternatives": alt}
    return None


def _tables(doc):
    out, header = {}, None
    for page in doc:
        try:
            tables = page.find_tables().tables
        except Exception:
            tables = []
        for t in tables:
            rows = t.extract()
            start = 0
            for i, row in enumerate(rows[:4]):
                cells = [re.sub(r"\s+", " ", c or "").strip() for c in row]
                qs = [j for j, c in enumerate(cells) if QCOL.match(c)]
                ks = [j for j, c in enumerate(cells) if KCOL.search(c) and j not in qs and not re.search(r"type|id\b", c, re.I)]
                if qs and ks:
                    groups = []
                    for n, q in enumerate(qs):
                        nxt = qs[n + 1] if n + 1 < len(qs) else len(cells)
                        k = next((k for k in ks if q < k < nxt), None)
                        s = next((j for j, c in enumerate(cells) if SCOL.match(c) and q < j < nxt), None)
                        if k is not None:
                            groups.append((q, k, s))
                    header, start = (len(cells), groups), i + 1
                    break
            if header is None or len(rows[0]) != header[0]:
                continue
            for row in rows[start:]:
                for q, k, s in header[1]:
                    qn = re.fullmatch(r"\s*0*(\d{1,3})\s*", row[q] or "")
                    # value may sit in a merged neighbour cell when the header spans two columns
                    val = row[k] if row[k] not in (None, "") else next((row[j] for j in range(k + 1, min(k + 2, len(row))) if row[j]), None)
                    v = parse_value(val)
                    if qn and v:
                        typ = next((c.strip().lower() for c in row if c and c.strip().upper() in ("MCQ", "MSQ", "NAT")), None)
                        v.update(raw=val, section=(row[s] or "").strip() if s is not None else None, type=typ, method="table")
                        out.setdefault(int(qn[1]), []).append(v)
    return out


PAIR = re.compile(rf"(?:Q\.?\s*)?\b0*(\d{{1,3}})\s*[.):\-→]?\s*\(\s*([A-Da-d1-4](?:\s*,\s*[A-Da-d1-4])*)\s*\)|(?:Q\.?\s*)?\b0*(\d{{1,3}})\s*[.):\-→]\s*([A-Da-d](?:\s*,\s*[A-Da-d])*|{NUM}(?:\s*to\s*{NUM})?)\b")


def _text(doc):
    out, last = {}, 0
    for page in doc:
        for m in PAIR.finditer(page.get_text()):
            n = int(m[1] or m[3])
            raw = m[2] or m[4]
            v = parse_value(raw)
            if v is None or not (last < n <= last + 5 or n == 1):
                continue
            v.update(raw=raw, section=None, type=None, method="text")
            out.setdefault(n, []).append(v)
            last = n
    return out


def load(path):
    doc = pymupdf.open(path)
    t = _tables(doc)
    return t if len(t) >= 5 else _text(doc)


def lookup(key, n, occurrence=1):
    e = key.get(n) or []
    return e[occurrence - 1] if len(e) >= occurrence else None


def to_labels(entry, labels, typ):
    """Key entry -> (answer value in the question's option labels, confidence). 'DROPPED' for dropped questions."""
    conf = 1.0 if entry.get("method") == "table" else 0.9
    k, v = entry["kind"], entry["value"]
    if k == "dropped":
        return "DROPPED", conf
    if k == "letters":
        if not labels:
            return None, 0.3
        idx = [ord(c) - 65 for c in v]
        if max(idx) >= len(labels):
            return None, 0.3
        out = [labels[i] for i in idx]
        return (out if len(out) > 1 or typ == "msq" else out[0]), conf
    if k == "number":
        if labels and labels[0].isdigit() and isinstance(v, int) and 1 <= v <= len(labels):
            return str(v), conf * 0.95
        if typ in ("mcq", "msq") and labels:
            return None, 0.3  # a number for a question with lettered options: mismatch, don't guess
        return v, conf
    return None, 0.3
