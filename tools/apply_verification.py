"""Write verification status into content files.

Rules (user-approved scope: blind re-check of flagged + keyless questions):
- PYQ / NPTEL questions with a source key and no flag  -> verification "official_key", verified true.
- Keyless (MedMCQA, original) questions: blind solver agrees -> "blind_agree", verified true;
  disagrees -> "disputed", verified false, flag added with the solver's reasoning.
- Any question carrying a flag stays verified false until a human clears the flag.
- Human decisions from the admin review page (content/reviews.json, {qid: {status?, answer?, stem?, options?, note, by, date}}):
  stem/options = text fix; status "dropped" = not scored; status "approved" = key checked by a human, flag cleared
  (ignored if the answer has changed since the approval, so a rebuild can't hide a new disagreement).
Usage: python3 tools/apply_verification.py   (reads tools/verification/*.json, content/corrections.json, content/reviews.json)
Run after (re)building any paper.
"""
import json, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "content"
BLIND = Path(__file__).resolve().parent / "verification"
solved = {}
for f in sorted(BLIND.glob("*.json")) if len(sys.argv) < 2 else [Path(sys.argv[1])]:
    solved.update(json.loads(f.read_text()))
REVIEWS = json.loads((ROOT / "reviews.json").read_text()) if (ROOT / "reviews.json").exists() else {}
CORR = {k: v for k, v in json.loads((ROOT / "corrections.json").read_text()).items() if not k.startswith("_")}
LETTER = lambda a: ", ".join("ABCD"[i] for i in a) if isinstance(a, list) else "ABCD"[a] if isinstance(a, int) else (f"{a['min']}–{a['max']}" if isinstance(a, dict) else str(a))


def same(ours, theirs, typ):
    if typ in ("mcq", "msq"):
        return ours == theirs
    lo, hi = (ours["min"], ours["max"]) if isinstance(ours, dict) else (ours, ours)
    if isinstance(theirs, dict):
        return theirs["min"] <= hi and lo <= theirs["max"]
    tol = max(1e-9, 0.01 * abs(hi))
    return lo - tol <= theirs <= hi + tol


counts = {}
for f in sorted(ROOT.glob("*/**/*.json")):
    doc = json.loads(f.read_text())
    if "meta" not in doc or "questions" not in doc:  # content/exams/*.json (exam info catalog) are not question files
        continue
    keyless = any(s in doc["meta"]["source"] for s in ("MedMCQA", "Original"))
    for q in doc["questions"]:
        r = REVIEWS.get(q["id"], {})
        q.update({k: r[k] for k in ("stem", "options") if k in r})
        if r.get("status") == "dropped" and not q.get("dropped"):
            q["dropped"], q["flag"] = True, f"Not scored (dropped after review): {r.get('note', '')}"
        c = CORR.get(q["id"])
        if q.get("dropped") and c:  # dropped from the official key (NTA gave marks to all): the answer is worked out here
            if c.get("undrop"):  # a correct option exists: score it
                q.update({"dropped": False, "answer": c["answer"], "corrected": True, "solution": c.get("solution", c["reason"]),
                          "flag": f"The NTA dropped this question from its final key. Answer worked out here: {c['reason']}",
                          "verification": "corrected", "verified": True})
                counts["corrected"] = counts.get("corrected", 0) + 1
            else:  # no correct option (or the question is incomplete): stays unscored, with the working shown
                q["solution"] = c["reason"]
                q["flag"] = f"The NTA dropped this question from its final key (marks given to all). Worked out here: {c['reason']}"
            continue
        if q.get("dropped"):
            continue
        if c:  # rule (b): correct answer shown, official key preserved and mentioned
            q.setdefault("official_answer", q["answer"])
            q["answer"], q["corrected"] = c["answer"], True
            q["solution"] = c.get("solution", c["reason"])  # solution must explain the answer we show
            q.pop("alt_answers", None)
            q["flag"] = f"Official key: {LETTER(q['official_answer'])}. Corrected here: {c['reason']}"
        v = solved.get(q["id"])
        if v:
            answers = [q["answer"]] + q.get("alt_answers", [])
            agree = any(same(a, v["answer"], q["type"]) for a in answers)
            q["blind_check"] = {"answer": v["answer"], "agree": agree, "confidence": v.get("confidence"), "note": v.get("issue") or v.get("reasoning", "")}
            if not agree and not q.get("flag"):
                q["flag"] = f"Independent re-solve disagrees (gave {json.dumps(v['answer'])}): {v.get('reasoning', '')}"
        if r.get("status") == "approved" and r.get("answer") == q["answer"] and not q.get("corrected"):
            q.pop("flag", None)
            q["review"] = {k: r[k] for k in ("note", "by", "date") if k in r}
            status = "reviewed"
        elif q.get("corrected"):
            status = "corrected"
        elif q.get("flag"):
            status = "disputed" if q.get("blind_check", {}).get("agree") is False else "flagged"
        elif keyless:
            status = "blind_agree" if v and q["blind_check"]["agree"] else "unverified"
        else:
            status = "official_key"
        q["verification"], q["verified"] = status, status in ("official_key", "blind_agree", "corrected", "reviewed")
        counts[status] = counts.get(status, 0) + 1
    f.write_text(json.dumps(doc, indent=1, ensure_ascii=False))
print(counts)
