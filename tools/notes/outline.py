#!/usr/bin/env python3
"""Syllabus outline of one exam straight from content/taxonomy.json: sections > chapters > subtopics.
    python3 tools/notes/outline.py jee_main            # prints JSON
    python3 tools/notes/outline.py jee_main --md       # readable list
Used by the notes skills as the first step of research (what chapters exist, what the site already calls each subtopic)."""
import json, sys
from pathlib import Path

REPO = Path(__file__).resolve().parents[2]


def outline(exam):
    t = json.loads((REPO / "content/taxonomy.json").read_text())
    subj = {s["id"]: s for s in t["subjects"]}
    syl = t["exam_syllabus"][exam]
    out = {"exam": exam, "name": t["exams"].get(exam, exam), "source": syl.get("source"), "sections": []}
    for sec in syl["sections"]:
        chs = []
        for cid in sec["chapters"]:
            sid, ch = cid.split("/", 1)
            if ch.endswith("unsorted"):
                continue
            c = next(x for x in subj[sid]["chapters"] if x["id"] == ch)
            subs = [s["name"] if isinstance(s, dict) else s for s in c.get("subtopics", [])]
            chs.append({"subject": sid, "id": ch, "name": c["name"], "subtopics": subs})
        out["sections"].append({"id": sec["id"], "name": sec["name"], "chapters": chs})
    return out


if __name__ == "__main__":
    o = outline(sys.argv[1])
    if "--md" in sys.argv:
        print(f"# {o['name']}  ({o['source']})")
        for s in o["sections"]:
            print(f"\n## {s['name']} ({len(s['chapters'])} chapters)")
            for i, c in enumerate(s["chapters"], 1):
                print(f"{i}. {c['name']}  [{c['subject']}/{c['id']}]")
                for st in c["subtopics"]:
                    print(f"     - {st}")
    else:
        print(json.dumps(o, indent=1, ensure_ascii=False))
