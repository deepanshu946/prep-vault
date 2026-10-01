#!/usr/bin/env python3
"""Map EduRev test ids to taxonomy subjects for multi-subject exams (no LLM): each subject group page of a course lists
every test under it. Usage: python3 tools/edurev_subjects.py <exam> <subject>=<topic-url> ...
Writes sources/web/edurev/<exam>.subjects.json = {test_id: subject}, read by webbank.py's subject_of()."""
import json, re, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
from edurev_discover import get

exam, out = sys.argv[1], {}
for arg in sys.argv[2:]:
    subj, url = arg.split("=", 1)
    for i in set(re.findall(r"/test/(\d+)", get(url))):
        out.setdefault(i, subj)
p = Path(__file__).resolve().parent.parent / f"sources/web/edurev/{exam}.subjects.json"
p.write_text(json.dumps(out, indent=0))
print(p, len(out))
