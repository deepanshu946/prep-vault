#!/usr/bin/env python3
"""Fix the type and answer of the 2023 shifts whose MathonGo PDF prints the questions in a candidate's order while its key is in the NTA master order.

tools/jee_main.py types a question by position (20 MCQ then 10 numerical per subject) and reads the answer by printed number; for these shifts both
are wrong. tools/jee_main_keyfix.json holds, per shift, the true type and answer of every printed question
  {"<slug>": {"q01": {"type": "mcq", "answer": "3"}, "q04": {"type": "nat", "answer": "40"}, ...}}   (mcq: printed option 1-4, nat: the number)
recovered from the NTA response sheet + NTA final key by Question ID (tools/jee_transcribe/shuffle_fix.py, held/README.md).
Run by build_all.py right after the builders and before jee_text.py apply. Idempotent.
"""
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
FIX = json.loads((REPO / "tools/jee_main_keyfix.json").read_text()) if (REPO / "tools/jee_main_keyfix.json").exists() else {}
n_fixed = 0
# Shifts with the same shuffled order but no recovered key yet: kept off the site (draft) instead of showing another question's answer.
# Remove a slug from HOLD once its entry in jee_main_keyfix.json exists (8 Apr 2023 S1 needs a usable NTA response sheet, see held/README.md).
HOLD = {"20230408s1"}
for slug in HOLD - set(FIX):
    f = REPO / "content/pyq/jee_main" / f"{slug}.json"
    if f.exists():
        doc = json.loads(f.read_text())
        doc["meta"].update({"draft": True, "draft_reason": "Printed question order differs from the answer-key order and the true answers are not recovered yet."})
        f.write_text(json.dumps(doc, indent=1, ensure_ascii=False))
for slug, qs in FIX.items():
    if slug.startswith("_"):
        continue
    f = REPO / "content/pyq/jee_main" / f"{slug}.json"
    if not f.exists():
        continue
    doc = json.loads(f.read_text())
    rows = doc["questions"]
    neg = {t: next((q["negative"] for q in rows if q["type"] == t), 0) for t in ("mcq", "nat")}
    # the builder's own negative marking per type (an mcq/nat row that was typed by position); fall back to the usual -1 / 0
    neg["mcq"] = neg["mcq"] or 1
    for q in rows:
        k = f"q{q['number']:02d}"
        fx = qs.get(k)
        if not fx:
            continue
        mcq = fx["type"] == "mcq"
        if fx.get("dropped"):  # the answer could not be recovered: typed as printed, left unscored instead of keeping a wrong answer
            q.update({"type": fx["type"], "section": f"{q['subject']}-{'a' if mcq else 'b'}", "negative": neg["mcq"] if mcq else 0,
                      "dropped": True, "answer": None, "verified": False,
                      "flag": "Answer not yet recovered for this question (the source PDF's key is in a different order): not scored."})
            if mcq:
                q["options"] = q["options"] if isinstance(q.get("options"), list) and len(q["options"]) == 4 else ["", "", "", ""]
            else:
                q.pop("options", None)
            n_fixed += 1
            continue
        q["type"] = fx["type"]
        q["section"] = f"{q['subject']}-{'a' if mcq else 'b'}"
        q["negative"] = neg["mcq"] if mcq else 0
        if mcq:
            if not (isinstance(q.get("options"), list) and len(q["options"]) == 4):
                q["options"] = ["", "", "", ""]
            q["answer"] = int(fx["answer"]) - 1
        else:
            q.pop("options", None)
            v = float(fx["answer"])
            q["answer"] = int(v) if v == int(v) else v
        q["verified"] = True
        q.pop("dropped", None)
        q.pop("flag", None)
        n_fixed += 1
    f.write_text(json.dumps(doc, indent=1, ensure_ascii=False))
print(f"jee_main_order_fix: {n_fixed} questions of {len([s for s in FIX if not s.startswith('_')])} shifts")
