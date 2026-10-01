#!/usr/bin/env python3
"""Checks for tools/build_tests.py on a made-up bank: python3 tools/test_build_tests.py (prints OK, or fails with an assert)."""
import copy, sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import build_tests as b

TAX = {"subjects": [{"id": "phy", "name": "Physics", "chapters": [{"id": f"c{i}", "name": f"Chapter {i}"} for i in range(8)]}]}
TPL = {"pattern": "paper", "duration_min": 60, "interface": None, "option_labels": None, "sections": [
    {"id": "A", "name": "Section A · MCQ", "group": None, "attempt_limit": None,
     "slots": [{"subject": "phy", "type": "mcq", "marks": 4, "negative": 1, "partial": False, "count": 30}]},
    {"id": "B", "name": "Section B · NAT", "group": None, "attempt_limit": 5,
     "slots": [{"subject": "phy", "type": "nat", "marks": 4, "negative": 0, "partial": False, "count": 10}]}]}


def bank(n_per_chapter, start=0):
    return [{"id": f"q{c}-{i}", "subject": "phy", "chapter": f"c{c}", "type": "mcq" if i % 5 else "nat"} for c in range(8) for i in range(start, start + n_per_chapter)]


def run(pool, existing=(), day="2026-10-01"):
    return b.generate("x", pool, TPL, TAX, list(existing), day)[0]


small, big = bank(60), bank(60) + bank(60, start=60)
t1 = run(small)
assert t1 == run(small), "same bank, same tests"
assert not b.check("x", t1, {q["id"] for q in small})
assert any(t["kind"] == "full" for t in t1) and any(t["kind"] == "topic" for t in t1)
assert all(t["n"] <= 40 for t in t1 if t["kind"] == "full"), "a full test has the template's size"

# growing the bank only appends: every old test comes back untouched, new tests come after them
t2 = run(big, t1, "2026-10-09")
assert len(t2) > len(t1) and t2[: len(t1)] == t1, "old tests are untouched"
assert all(t["added"] == "2026-10-09" for t in t2[len(t1):])
assert not b.check("x", t2, {q["id"] for q in big}), "no question used twice within a kind"
assert run(big, t2, "2026-10-20") == t2, "a re-run with the same bank adds nothing"

# a smaller bank never removes tests (the questions that left it are swapped or reported, the tests stay)
assert [t["id"] for t in run(small, t2)[: len(t2)]] == [t["id"] for t in t2]

# a question that leaves the bank is swapped for an unused one of the same chapter (topic) and recorded
topic = next(t for t in t2 if t["kind"] == "topic")
gone = topic["sections"][0]["qids"][0]
t3 = run([q for q in big if q["id"] != gone], t2, "2026-10-21")
same = next(t for t in t3 if t["id"] == topic["id"])
assert gone not in same["sections"][0]["qids"] and same["replaced"][0]["from"] == gone and same["sha"] != topic["sha"]

# a hand-edited test fails the check
bad = copy.deepcopy(t2)
bad[0]["sections"][0]["qids"].reverse()
assert any("hash mismatch" in p for p in b.check("x", bad))

# a tiny bank gets no full test, but a bigger-than-a-mini one gets mini mocks and mixed-topic tests
tiny = bank(5)
t4 = run(tiny)
assert not any(t["kind"] == "full" for t in t4)
assert sorted(b.apportion({"a": 1, "b": 1, "c": 1}, 10).values()) == [3, 3, 4]
assert sum(b.apportion({"a": 7, "b": 2, "c": 1}, 30).values()) == 30
print("OK")
