#!/usr/bin/env python3
"""Held-out check of the chapter classifier the physics bank uses for UNLABELLED questions (mixed tests / mocks): trains the embedding classifier on 80% of the tagged
physics PYQs (content/pyq/{gate_ph,csir_net,jest,tifr_ph}), classifies the other 20% and prints chapter accuracy and coverage per margin threshold.
Used to set MIN_MARGIN in tools/papers/physics_bank_edurev.py.  Usage: python3 tools/physics_eval.py"""
import hashlib, json, re, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools"))
from embed_tag import classify  # noqa: E402

seen, rows = set(), []
for e in ("gate_ph", "csir_net", "jest", "tifr_ph"):
    for f in sorted((REPO / "content/pyq" / e).glob("*.json")):
        for q in json.loads(f.read_text())["questions"]:
            t = q["stem"] + "\n" + "\n".join(map(str, q.get("options") or []))
            k = re.sub(r"\W+", "", t.lower())[:200]
            if k in seen:
                continue
            seen.add(k)
            rows.append((q["id"], t, q["chapter"], q["subtopic"]))
test = [r for r in rows if int(hashlib.md5(r[0].encode()).hexdigest(), 16) % 5 == 0]
train = [r for r in rows if r not in test]
res = classify("gate_ph", [(i, "phy", t) for i, t, _, _ in test], extra_gold=[(t, "phy", c, s) for _, t, c, s in train], bootstrap=False)
print(len(train), "train", len(test), "held out")
for m in (0.0, 0.2, 0.3, 0.4, 0.5, 0.7, 1.0):
    kept = [(r, res.get(r[0], {})) for r in test if res.get(r[0], {}).get("margin", 0) >= m]
    ok = sum(x["chapter"] == r[2] for r, x in kept)
    print(f"margin >= {m:.1f}: coverage {len(kept) / len(test):.0%}, chapter accuracy {ok / max(1, len(kept)):.1%}")
