#!/usr/bin/env python3
"""Re-order the options of MCQs whose sources piled the key on one option (StudiesToday JEE sets, TIFR "option A for every question", ...).

A deterministic build step: the order of a question's options is a function of its id only (sha256 -> random.Random), so a rebuild gives
the same rows, the same published ids and no duplicates. Runs in build_all.py right after apply_verification.py (corrections, reviews
and blind checks all speak in the builder's option order, so they must be applied first).

Which sources: content/reshuffle.json {"files": [file], "groups": [{"file", "source"}]}, frozen from `--detect` (a skew test, see detect())
so that growing a source later cannot silently change rows that are already published. `source` = a row's source_url / source_label.
Per row, `shuffled` = the permutation as digits (new option i is old option perm[i], e.g. "2031"): it marks the row as done (a second run skips it) and lets anyone
rebuild the original order and key (`--check`). `shuffled` is not published (DROP_FIELDS in publish_supabase.py).

A question is left as it is when its position carries meaning (skip_reason): options pointing at each other ("Both A and B", "All of the
above"), labelled options, option pictures, a key that other fields restate by index (alt_answers, flag, blind_check ...), a solution that
names an option. MSQ, numeric and non-4-option... questions with other than a single int key are never touched.

Usage: python3 tools/reshuffle.py            apply (idempotent)
       python3 tools/reshuffle.py --detect   print skewed files / sources (add --write to freeze them into content/reshuffle.json)
       python3 tools/reshuffle.py --check [ref]  verify every shuffled row against the original order in git ref (default HEAD; origin/main once committed)
"""
import collections, hashlib, json, random, re, sys
from math import exp, lgamma, log
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / "content"
CONFIG = CONTENT / "reshuffle.json"

# Fields that restate the key (or its letter) by position: a row carrying one of them is left alone.
INDEXED = ("alt_answers", "official_answer", "corrected", "blind_check", "flag", "review", "explanation_answer")
OPT_REF = re.compile(
    r"^\s*(both|neither|either|only|all|none|any|each|one|more than|cannot|can't|data|information|insufficient|not enough|no one)\b"
    r"|\b(above|preceding|these|those|following|options?|choices?|answers?|statements?)\b"
    r"|\b(cannot|can not|can't) be (determined|said|found|answered|concluded)\b|\b(in)?sufficient\b|\bnone\b|\bneither\b|\bboth\b"
    r"|^\s*[\(\[]?[A-Da-d1-4ivxIVX]+[\)\]\.:]\s"                      # a label baked into the text: "(A) foo", "b) foo", "1. foo"
    r"|^\s*\(?[ivxIVX]+\)?(\s*(,|and|&|or)\s*\(?[ivxIVX]+\)?)*(\s+only)?\s*$"      # roman statement combos: "I and II only"
    r"|^\s*\(?[1-4a-dA-D]\)?(\s*(,|and|&|or)\s*\(?[1-4a-dA-D]\)?)+(\s+only)?\s*$",  # "1, 2 and 3", "(a) and (c)"
    re.I)
BARE_LABEL = re.compile(r"^\s*[\(\[]?(fig(ure)?\.?\s*)?[A-Da-d]\s*[\)\]]?\s*$", re.I)
PICTURE = re.compile(r"img/|\[\[|<img|!\[", re.I)
STEM_REF = re.compile(r"\b(options?|choices?|alternatives?)\b\s*\(?\s*[a-d1-4]\b|\bin the (given )?order of (the )?options\b|\b(a|b|c|d)\)\s.*\b(a|b|c|d)\)\s", re.I | re.S)
SOL_REF = re.compile(r"\b(option|choice|answer|ans|key|correct)s?\b\s*(is|are|:|-|=)?\s*[\(\[]?\s*[A-Da-d1-4]\s*[\)\]]?(?![\w.])|\([A-Da-d]\)|\b(options?|choices?)\b", re.I)


def skip_reason(q):
    """Why this question must keep its option order, or None when the shuffle is safe."""
    o, a = q.get("options"), q.get("answer")
    if q.get("shuffled"):
        return "done"
    if q.get("type") != "mcq" or not isinstance(o, list) or len(o) < 2 or type(a) is not int or not 0 <= a < len(o):
        return "not a single-key mcq"
    if q.get("dropped") or q.get("retired"):
        return "dropped"
    if not all(isinstance(x, str) and x.strip() for x in o) or len({x.strip() for x in o}) < len(o):
        return "empty or duplicate option"
    if any(q.get(k) not in (None, False, [], {}) for k in INDEXED):
        return "key restated by index"
    if any(PICTURE.search(x) for x in o):
        return "option picture"
    if any(BARE_LABEL.match(x) for x in o) or {x.strip() for x in o} == {"1", "2", "3", "4"}:
        return "options are labels of something in the stem"  # "A | B | C | D" naming the figures of the stem
    if any(OPT_REF.search(x) for x in o):
        return "options refer to each other"
    if STEM_REF.search(q.get("stem") or ""):
        return "stem names an option"
    if SOL_REF.search(q.get("solution") or ""):
        return "solution names an option"
    return None


def perm_of(qid, n):
    perm = list(range(n))
    random.Random(int(hashlib.sha256(f"reshuffle:{qid}".encode()).hexdigest(), 16)).shuffle(perm)
    return perm


def shuffle(q):
    """Reorder q['options'] and move the key with them. perm[i] = the old index now at position i."""
    assert len(q["options"]) <= 10
    perm = perm_of(q["id"], len(q["options"]))
    old_a, old_o = q["answer"], q["options"]
    q["options"] = [old_o[i] for i in perm]
    q["answer"] = perm.index(old_a)
    q["shuffled"] = "".join(map(str, perm))  # "2031": a string keeps the content file one line per row, not one per number
    assert q["options"][q["answer"]] == old_o[old_a]  # the key still points at the same text


def unit_key(f, q):
    return q.get("source_url") or q.get("source_label") or ""


def apply():
    cfg = json.loads(CONFIG.read_text())
    files = set(cfg["files"])
    groups = {(g["file"], g["source"]) for g in cfg["groups"]}
    done, skipped = 0, collections.Counter()
    for f in sorted({*files, *(g[0] for g in groups)}):
        p = CONTENT / f
        doc = json.loads(p.read_text())
        changed = False
        for q in doc["questions"]:
            if f not in files and (f, unit_key(f, q)) not in groups:
                continue
            r = skip_reason(q)
            if r:
                skipped[r] += 1
            else:
                shuffle(q)
                done += 1
                changed = True
        if changed:
            p.write_text(json.dumps(doc, indent=1, ensure_ascii=False))
    print(f"reshuffled {done} questions; left as they were: {dict(skipped)}")


# --- detection -------------------------------------------------------------------------------------------------------------------------
def p_top(n, k):
    """P(the most common of 4 equally likely options appears >= k times in n questions), union bound."""
    return min(1, 4 * sum(exp(lgamma(n + 1) - lgamma(i + 1) - lgamma(n - i + 1) + i * log(.25) + (n - i) * log(.75)) for i in range(k, n + 1)))


def odd(c):
    """A count of answers per option that no honest key gives: nearly all on one option (small set) or far above a quarter (big set)."""
    n, k = sum(c.values()), max(c.values())
    return (n >= 8 and k / n >= .7 and p_top(n, k) < 1e-4) or (n >= 50 and k / n >= .4 and p_top(n, k) < 1e-9)


def detect():
    files, groups = [], []
    for kind in ("pyq", "bank"):
        for p in sorted((CONTENT / kind).rglob("*.json")):
            doc = json.loads(p.read_text())
            if not isinstance(doc, dict) or "questions" not in doc:
                continue
            f = p.relative_to(CONTENT).as_posix()
            whole, parts = collections.Counter(), collections.defaultdict(collections.Counter)
            for q in doc["questions"]:
                o, a = q.get("options"), q.get("answer")
                if q.get("type") == "mcq" and isinstance(o, list) and len(o) == 4 and type(a) is int and not q.get("dropped"):
                    if q.get("shuffled"):  # judge the order the source had
                        a = int(q["shuffled"][a])
                    whole[a] += 1
                    parts[unit_key(f, q)][a] += 1
            if odd(whole):
                files.append(f)
            else:
                groups += [{"file": f, "source": s} for s, c in parts.items() if s and odd(c)]
    return {"files": files, "groups": groups}


def check(ref):
    """Every shuffled row: undo perm and compare with the row `ref` (a git ref) holds, when that copy is unshuffled."""
    import subprocess
    bad = n = 0
    for p in sorted(CONTENT.rglob("*.json")):
        if not p.is_relative_to(CONTENT / "pyq") and not p.is_relative_to(CONTENT / "bank"):
            continue
        doc = json.loads(p.read_text())
        rows = [q for q in doc.get("questions", []) if q.get("shuffled")]
        if not rows:
            continue
        rel = p.relative_to(CONTENT.parent).as_posix()
        head = subprocess.run(["git", "show", f"{ref}:{rel}"], capture_output=True, text=True, cwd=CONTENT.parent)
        old = {q["id"]: q for q in json.loads(head.stdout)["questions"]} if head.returncode == 0 else {}
        for q in rows:
            n += 1
            perm = [int(c) for c in q["shuffled"]]
            orig_opts = [None] * len(perm)
            for i, j in enumerate(perm):
                orig_opts[j] = q["options"][i]
            ok = sorted(perm) == list(range(len(perm))) and perm_of(q["id"], len(perm)) == perm
            o = old.get(q["id"])
            if o and not o.get("shuffled"):
                ok = ok and o["options"] == orig_opts and o["answer"] == perm[q["answer"]]
                ok = ok and all(o.get(k) == q.get(k) for k in o if k not in ("options", "answer", "shuffled"))
            if not ok:
                bad += 1
                print("MISMATCH", q["id"])
    print(f"checked {n} shuffled rows, {bad} mismatches")
    sys.exit(bool(bad))


if __name__ == "__main__":
    if "--detect" in sys.argv:
        found = detect()
        print(json.dumps(found, indent=1))
        if "--write" in sys.argv:
            CONFIG.write_text(json.dumps(found, indent=1) + "\n")
    elif "--check" in sys.argv:
        i = sys.argv.index("--check") + 1
        check(sys.argv[i] if i < len(sys.argv) else "HEAD")
    else:
        apply()
