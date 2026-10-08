#!/usr/bin/env python3
"""Delete UNTRACKED figures under content/img/ that no bank / past-paper question references (scraped for questions that the audit, the PYQ filter or the quality gates dropped).
Tracked images are never touched.  Usage: python3 tools/prune_unused_images.py [--dry-run]"""
import json, re, subprocess, sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
C = REPO / "content"
ref = set()
rx = re.compile(r"\(img/([^)\s]+)\)")
for f in list((C / "bank").rglob("*.json")) + list((C / "pyq").rglob("*.json")):
    for m in rx.finditer(f.read_text()):
        ref.add("img/" + m[1])
untracked = subprocess.run(["git", "ls-files", "-o", "--exclude-standard", "content/img"], cwd=REPO, capture_output=True, text=True).stdout.split("\n")
keep = drop = size = 0
for rel in filter(None, untracked):
    p = REPO / rel
    if rel.removeprefix("content/") in ref:
        keep += 1
        continue
    drop += 1
    size += p.stat().st_size
    if "--dry-run" not in sys.argv:
        p.unlink()
print(f"untracked figures: {keep} referenced (kept), {drop} unused ({size / 1e6:.0f} MB) {'would be ' if '--dry-run' in sys.argv else ''}removed")
