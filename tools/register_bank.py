#!/usr/bin/env python3
"""Register a bank source in content/sources.json.
Usage: python3 tools/register_bank.py <id> <kind> <builder> <file> <name> <paper_url> <license> [key_url]"""
import json, sys
from pathlib import Path

sid, kind, builder, file, name, url, lic = sys.argv[1:8]
p = Path(__file__).resolve().parent.parent / "content/sources.json"
s = json.loads(p.read_text())
e = s.get(sid, {"kind": kind, "name": name, "paper_url": url, "license": lic, "builder": builder, "files": [], "status": "live"})
if len(sys.argv) > 8:
    e["key_url"] = sys.argv[8]
if file not in e["files"]:
    e["files"].append(file)
s[sid] = e
p.write_text(json.dumps(s, indent=1, ensure_ascii=False) + "\n")
print(sid, e["files"])
