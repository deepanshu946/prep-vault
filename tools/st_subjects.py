#!/usr/bin/env python3
"""Subject map for StudiesToday pages whose breadcrumb names the subject ('JEE › Physics'): writes sources/web/studiestoday/<exam>.subjects.json
{page id: subject}. Usage: python3 tools/st_subjects.py <exam> Physics=phy Chemistry=chem Mathematics=math
(CUET UG has its own: tools/add_cuet_ug.py.) Follow with tools/title_labels.py studiestoday <exam> for chapter labels."""
import json, sys
from pathlib import Path

d = Path(__file__).resolve().parent.parent / "sources/web/studiestoday"
exam, by = sys.argv[1], dict(a.split("=", 1) for a in sys.argv[2:])
out = {}
for f in sorted((d / exam).glob("*.json")):
    sid = by.get(json.loads(f.read_text())["course"].rsplit("› ", 1)[-1].strip())  # last breadcrumb segment
    if sid:
        out[f.stem] = sid
(d / f"{exam}.subjects.json").write_text(json.dumps(out))
print(len(out), "pages mapped")
