#!/usr/bin/env python3
"""Resolve a git merge conflict in content/sources.json by keeping the union of both sides (ours wins on a shared id).
Usage during a conflicted merge: python3 tools/merge_sources.py"""
import json, subprocess

show = lambda stage: json.loads(subprocess.run(["git", "show", f":{stage}:content/sources.json"], capture_output=True, text=True, check=True).stdout)
ours, theirs = show(2), show(3)
merged = {**theirs, **ours}
open("content/sources.json", "w").write(json.dumps(merged, indent=1, ensure_ascii=False) + "\n")
print(len(ours), "ours +", len(theirs), "theirs ->", len(merged))
