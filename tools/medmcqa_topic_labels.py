#!/usr/bin/env python3
"""MedMCQA's own topic_name -> coarse NEET PG chapter, per question: sources/seed/neet_pg.topic.json {"medmcqa#<file>#<n>": "pg-<subject>/<chapter>"}.
Mapping table: sources/web/medmcqa/neet_pg.topics.json (hand-made; vague topics left out). The labels are weaker than the hand-checked seed
(sources/seed/neet_pg.json): tools/webbank.py uses them as classifier training examples, never as final tags. Also prints the agreement with the seed.
    pip install pyarrow   (not a repo dependency)
    python3 tools/medmcqa_topic_labels.py <train-00000-of-00001.parquet>
    python3 tools/add_neet_pg.py        # then: remaps these labels (and the seed / Haiku labels) onto the current merged chapters
"""
import collections, glob, json, sys
from pathlib import Path

import pyarrow.parquet as pq
from medmcqa_to_sources import SUBJECT

REPO = Path(__file__).resolve().parent.parent
TOPICS = json.loads((REPO / "sources/web/medmcqa/neet_pg.topics.json").read_text())

by = {r["id"]: r for r in pq.read_table(sys.argv[1]).to_pylist()}
out = {}
for f in sorted(glob.glob(str(REPO / "sources/web/medmcqa/neet_pg/mm*.json"))):
    name = Path(f).stem
    for q in json.loads(Path(f).read_text())["questions"]:
        r = by[q["src_id"]]
        ch = TOPICS.get(r["subject_name"], {}).get((r["topic_name"] or "").strip())
        if ch:
            out[f"medmcqa#{name}#{q['n']}"] = f"{SUBJECT[r['subject_name']]}/{ch}"  # first-level chapter id: tools/add_neet_pg.py remaps it to the current chapters
(REPO / "sources/seed/neet_pg.topic.json").write_text(json.dumps(out, indent=0, ensure_ascii=False) + "\n")
seed = json.loads((REPO / "sources/seed/neet_pg.json").read_text())
both = [k for k in out if k in seed]
print(f"{len(out)} topic labels; {len(both)} also hand-checked: chapter agrees {sum(out[k] == seed[k] for k in both) / max(1, len(both)):.1%}, "
      f"subject agrees {sum(out[k].split('/')[0] == seed[k].split('/')[0] for k in both) / max(1, len(both)):.1%}")
print(collections.Counter(v.split("/")[0] for v in out.values()).most_common())
