#!/usr/bin/env python3
"""Checks for the LOCKED-BY-DEFAULT rules in publish_supabase.py. Run: python3 tools/test_publish_policy.py (no network, no secrets)."""
import os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import publish_supabase as p


def paper(exam, n, year=2020):
    return {"file": f"pyq/{exam}/{year + n}.json", "meta": {"exam": exam, "year": year + n}}


def q(i, file, exam, chapter="c1", live=True, exams=None):
    return {"id": f"{exam}-{i}", "file": file, "seq": i, "subject": "s", "chapter": chapter,
            "exams": [exam] if exams is None else exams, "live": live, "doc": {}}


def free_mock_files(n_papers):
    papers = [paper("x", i) for i in range(n_papers)]
    qs = [q(i, pp["file"], "x", chapter=f"c{i}") for i, pp in enumerate(papers)]
    p.free_flags(papers, qs)
    return {r["file"] for r in qs if r["free_mock"]}


# 1. an exam never gives away ALL its papers: 1 paper -> none free, 2 -> the older one, 3+ -> the two oldest
assert free_mock_files(1) == set(), "an exam with one paper must have no free mock"
assert free_mock_files(2) == {"pyq/x/2020.json"}, "two papers: only the older is free"
assert free_mock_files(3) == {"pyq/x/2020.json", "pyq/x/2021.json"}
assert len(free_mock_files(10)) == 2

# 2. a healthy exam passes the guard
papers = [paper("ok", i) for i in range(6)]
qs = [q(i * 10 + j, pp["file"], "ok", chapter=f"c{j % 3}") for i, pp in enumerate(papers) for j in range(10)]
p.free_flags(papers, qs)
assert p.policy_violations(qs) == [], p.policy_violations(qs)

# 3. a new exam whose few questions all land in the free preview is REFUSED (this is how a new exam could end up fully open)
tiny = [q(i, "bank/new.json", "new_exam", chapter=f"c{i}") for i in range(6)]  # 1 question per chapter -> all inside "first 2 per chapter"
p.free_flags([], tiny)
assert all(r["free"] for r in tiny)
v = p.policy_violations(tiny)
assert len(v) == 1 and "new_exam" in v[0] and "100%" in v[0], v
# ... unless the owner deliberately allows it
assert p.policy_violations(tiny, allow={"new_exam"}) == []

# 4. an untagged live question (belongs to no exam, so no purchase would ever unlock it) is REFUSED; a dropped untagged one is ignored
untagged = [q(1, "bank/x.json", "e", exams=[]), q(2, "bank/x.json", "e", exams=[], live=False)]
p.free_flags([], untagged)
v = p.policy_violations(untagged)
assert len(v) == 1 and "no exam tag" in v[0] and "e-1" in v[0] and "e-2" not in v[0], v

# 5. by default nothing is free: a row is locked unless a rule explicitly frees it (free/free_mock start False)
rows = [q(i, "bank/z.json", "z", chapter="only") for i in range(5)]
p.free_flags([], rows)
assert [r["free"] for r in rows] == [True, True, False, False, False], "only the first 2 per chapter are free; the rest stay locked"
assert not any(r["free_mock"] for r in rows)

# 6. stable seq: a new file sorted BEFORE published ones must not renumber them (that rewrote 230k rows once)
def rows(spec):  # spec: [(file, [ids])] in walk order
    return [{"id": i, "file": f} for f, ids in spec for i in ids]

def seqs(spec, have):
    r = rows(spec)
    p.assign_seq(r, have)
    return {x["id"]: x["seq"] for x in r}

old = {"a1": 0, "a2": 1, "b1": 2, "b2": 3}
s1 = seqs([("a", ["a1", "a2"]), ("b", ["b1", "b2"])], old)
assert s1 == old, "nothing changed -> every seq kept"
s2 = seqs([("0new", ["n1", "n2"]), ("a", ["a1", "a2"]), ("b", ["b1", "b2"])], old)
assert {k: s2[k] for k in old} == old and (s2["n1"], s2["n2"]) == (4, 5), "new file goes after the maximum, old rows untouched"
s3 = seqs([("a", ["a1", "a2", "a3"]), ("b", ["b1", "b2"])], old)
assert s3["a3"] == 4 and s3["a1"] == 0 and s3["b2"] == 3, "rows appended to a published file keep the old ones"
s4 = seqs([("a", ["a1", "x", "a2"]), ("b", ["b1", "b2"])], old)
assert s4["a1"] < s4["x"] < s4["a2"] and s4["b1"] == 2, "row inserted mid-file: only that file is renumbered, in order"
s5 = seqs([("a", ["a1", "b1"]), ("b", ["b2"])], old)  # a2 deleted, b1 moved into file a
assert s5["a1"] == 0 and s5["b1"] == 2 and s5["b2"] == 3, "deleted/moved rows leave the rest alone"
s6 = seqs([("a", ["a1", "a2"]), ("b", ["b1", "b2"])], {})
assert s6 == {"a1": 0, "a2": 1, "b1": 2, "b2": 3}, "offline: plain walk order"
r = rows([("a", ["a1", "a2"]), ("0new", ["n1"])]); p.assign_seq(r, {"a1": 0, "a2": 1})
assert [x["id"] for x in r] == ["a1", "a2", "n1"], "list is left in seq order (free_flags relies on it)"

print("OK: locked-by-default rules hold")
