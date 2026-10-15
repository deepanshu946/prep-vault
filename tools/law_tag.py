#!/usr/bin/env python3
"""Tags for the law past papers: the embedding classifier (tools/embed_tag.py) trained on the tagged law bank (content/bank/web_edurev/clat_*.json, clat_pg_*.json).

The bank's tags come from the source's own course/topic labels and self-training (tools/webbank.py); a past-paper question is classified into the subjects its section
allows (UG sections name the subject; AILET Logical Reasoning also holds the legal-principle questions; CLAT PG / LL.M. questions can fall in any of the 13 LL.B. subjects).
Used by tools/papers/pyq_law.py; before the bank exists it falls back to the zero-shot Tagger.
    tag_items(exam, [(key, [allowed subjects], text)]) -> {key: ("subject/chapter/subtopic", margin)}
"""
import json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools")), sys.path.insert(0, str(REPO / "tools" / "ingest"))
from embed_tag import classify  # noqa: E402

_GOLD = []


def gold():
    """[(text, subject, chapter, subtopic)] from the tagged bank (confident or label-based tags only)."""
    if _GOLD:
        return _GOLD
    for f in sorted((REPO / "content/bank/web_edurev").glob("clat*.json")):
        for q in json.loads(f.read_text())["questions"]:
            if q.get("tag_margin", 9) >= 0.3 and len(q["stem"]) > 15:
                _GOLD.append((q["stem"] + "\n" + "\n".join(map(str, q.get("options") or [])), q["subject"], q["chapter"], q["subtopic"]))
    return _GOLD


def tag_items(exam, rows):
    g = gold()
    if not g:
        return {}
    out = {}
    have = {}
    for _, s, _, _ in g:
        have[s] = have.get(s, 0) + 1
    rows = [(k, [s for s in subs if have.get(s, 0) >= 100], t) for k, subs, t in rows]  # a subject with (almost) no tagged bank questions yet: zero-shot in the caller
    rows = [r for r in rows if r[1]]
    one = [(k, subs[0], t) for k, subs, t in rows if len(subs) == 1]
    many = [(k, subs, t) for k, subs, t in rows if len(subs) > 1]
    if many:  # which subject? (classifier over subjects, restricted to the allowed ones)
        r = classify(exam, [(k, "all", t) for k, _, t in many], extra_gold=[(t, "all", s, "x") for t, s, _, _ in g], bootstrap=False)
        for k, subs, t in many:
            guess = (r.get(k) or {}).get("chapter")
            one.append((k, guess if guess in subs else subs[0], t))
    r = classify(exam, one, extra_gold=g, bootstrap=False)
    for k, subj, t in one:
        x = r.get(k) or {}
        if x.get("chapter") and x.get("subtopic"):
            out[k] = (f"{subj}/{x['chapter']}/{x['subtopic']}", x.get("margin", 0))
    return out
