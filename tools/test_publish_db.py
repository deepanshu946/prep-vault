#!/usr/bin/env python3
"""Tests for incremental Turso publishing (no network, no secrets).
Run: python3 tools/test_publish_db.py
"""
import hashlib, json, os, sys
from pathlib import Path

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import publish_supabase as sb
import publish_db as pdb
import publish_exam_live_db as pel

# 1. Bank files keep existing seq unconditionally when rows are deleted or reordered
bank_old = {f"b{i}": i for i in range(1000)}
surviving = [{"id": f"b{i}", "file": "bank/web_edurev/gate_xl.json"} for i in range(0, 1000, 2)]  # 500 deleted
surviving.append({"id": "b_new", "file": "bank/web_edurev/gate_xl.json"})
sb.assign_seq(surviving, bank_old)
for r in surviving:
    if r["id"] != "b_new":
        assert r["seq"] == bank_old[r["id"]], f"bank seq changed for {r['id']}"
assert surviving[-1]["seq"] == 1000, f"expected new row seq=1000, got {surviving[-1]['seq']}"

# 2. Granular delta: changing only `free` or `marks` does NOT rewrite question_solutions or question_exams
def make_q(qid, marks=1, free=False, sol="Step 1"):
    doc = {"id": qid, "subject": "chem", "chapter": "c1", "type": "mcq", "marks": marks, "solution": sol}
    row = {
        "id": qid,
        "file": "bank/web_edurev/gate_xl.json",
        "seq": 42,
        "subject": "chem",
        "chapter": "c1",
        "exams": ["gate_xl"],
        "live": True,
        "free": free,
        "free_mock": False,
        "doc": doc,
    }
    row["hash"] = hashlib.md5(sb.canon({k: v for k, v in row.items() if k != "build"}).encode()).hexdigest()
    return row

q_orig = make_q("q1", marks=1, free=False, sol="Same solution")
sol_h, exam_h = pdb.row_hashes(q_orig)
have = {"q1": (q_orig["hash"], q_orig["seq"])}
cache = {"q1": {"hash": q_orig["hash"], "sol_hash": sol_h, "exam_hash": exam_h, "seq": 42}}

q_meta_only = make_q("q1", marks=2, free=True, sol="Same solution")
changed, delta, stale = pdb.compute_delta([q_meta_only], have, cache)
assert len(changed) == 1
sol_changed, exam_changed = delta["q1"]
assert not sol_changed, "solution did not change -> must not rewrite question_solutions"
assert not exam_changed, "exam/subject/chapter/seq did not change -> must not rewrite question_exams"
est = pdb.estimate_writes([], changed, delta, stale, [], have)
assert est["questions"] == 1 and est["question_solutions"] == 0 and est["question_exams"] == 0, est

# 3. Changing solution rewrites only question_solutions (not question_exams)
q_sol_only = make_q("q1", marks=1, free=False, sol="Updated solution")
changed, delta, _ = pdb.compute_delta([q_sol_only], have, cache)
assert delta["q1"] == (True, False), delta["q1"]

# 4. --only prefix scoping
assert pdb.parse_only_args(["--only", "pyq/gate_", "--only=bank/web_edurev/gate_"]) == ["pyq/gate_", "bank/web_edurev/gate_"]
assert pdb.matches_only("pyq/gate_xl/2022.json", ["pyq/gate_"])
assert not pdb.matches_only("pyq/jee_main/2024.json", ["pyq/gate_"])
clause, args = pdb._like_clause(["pyq/gate_", "bank/web_edurev/gate_"])
assert clause == "(file LIKE ? OR file LIKE ?)" and args == ("pyq/gate_%", "bank/web_edurev/gate_%")

# 5. publish_exam_live_db skips unchanged overlays
calls = []
orig_query, orig_tx = pel.db.query, pel.db.exec_tx
try:
    pel.db.need = lambda *a: None
    pel.db.query = lambda sql, args=(): [
        {"exam": "gate_xl", "doc": '{"cycle":"2027","events":[]}'},
        {"exam": "gate_cs", "doc": '{"cycle":"2026","events":[]}'},
    ]
    pel.db.exec_tx = lambda stmts: calls.append(stmts)
    pel.publish_db({
        "gate_xl": {"cycle": "2027", "events": []},          # unchanged
        "gate_cs": {"cycle": "2027", "events": ["new"]},     # changed
    })
    assert len(calls) == 1 and len(calls[0]) == 1, f"expected 1 upsert, got {calls}"
    assert calls[0][0][1][0] == "gate_cs"
finally:
    pel.db.query, pel.db.exec_tx = orig_query, orig_tx

print("OK: incremental Turso publish tests passed")
