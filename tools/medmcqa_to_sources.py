#!/usr/bin/env python3
"""MedMCQA (Apache-2.0, HF openlifescienceai/medmcqa; AIIMS / NEET-PG style MCQs) -> sources/web/medmcqa/neet_pg/*.json (the schema tools/webbank.py reads).

The published data is corrupted: the two letters "rt" were deleted from every text field of ~91% of the records ("hypeension" for hypertension,
"ahritis", "aoic", "poal", "paial"). Corruption removes ALL "rt" in a record, so a record whose question+options still contain "rt" is intact;
only those are kept (verified: no record mixes clean markers like "hypertension" with corrupt ones like "hypeension"). Also kept: single-answer,
four non-empty options, answer index 0-3, not Dental (not NEET PG). Labels (subject_name/topic_name) are noisy and NOT used: tagging is ours.
    pip install pyarrow   (not a repo dependency)
    python3 tools/medmcqa_to_sources.py <train-00000-of-00001.parquet>
"""
import json, sys, time
from pathlib import Path

import pyarrow.parquet as pq

SUBJECT = {"Anatomy": "pg-anatomy", "Physiology": "pg-physiology", "Biochemistry": "pg-biochemistry", "Pathology": "pg-pathology",
           "Pharmacology": "pg-pharmacology", "Microbiology": "pg-microbiology", "Forensic Medicine": "pg-fmt", "Social & Preventive Medicine": "pg-psm",
           "Medicine": "pg-medicine", "Surgery": "pg-surgery", "Gynaecology & Obstetrics": "pg-obgyn", "Pediatrics": "pg-paediatrics",
           "Orthopaedics": "pg-orthopaedics", "ENT": "pg-ent", "Ophthalmology": "pg-ophthalmology", "Skin": "pg-dermatology",
           "Psychiatry": "pg-psychiatry", "Anaesthesia": "pg-anaesthesia", "Radiology": "pg-radiology"}  # MedMCQA's subject_name (a noisy hint)
OUT = Path(__file__).resolve().parent.parent / "sources/web/medmcqa/neet_pg"
URL = "https://huggingface.co/datasets/openlifescienceai/medmcqa"


def main(path):
    rows = pq.read_table(path).to_pylist()
    keep = []
    for x in rows:
        opts = [x["opa"], x["opb"], x["opc"], x["opd"]]
        qa = " ".join([x["question"]] + opts).lower()
        if (x["choice_type"] != "single" or x["subject_name"] == "Dental" or any(not (o or "").strip() for o in opts)
                or x["cop"] not in (0, 1, 2, 3) or "rt" not in qa or len(x["question"].strip()) < 15):
            continue
        keep.append(x)
    keep.sort(key=lambda x: x["id"])
    OUT.mkdir(parents=True, exist_ok=True)
    for f in OUT.glob("*.json"):
        f.unlink()
    hint = {}
    for k in range(0, len(keep), 100):
        qs = [{"n": i + 1, "stem": x["question"].strip(), "options": [o.strip() for o in (x["opa"], x["opb"], x["opc"], x["opd"])],
               "site_answer": [x["cop"]], "images": [], "explanation": (x["exp"] or "").strip(), "src_id": x["id"]}
              for i, x in enumerate(keep[k:k + 100])]
        for i, x in enumerate(keep[k:k + 100]):
            hint[f"mm{k // 100:03d}#{i + 1}"] = SUBJECT.get(x["subject_name"], "?")  # "?" (Unknown subject) is predicted, not trusted
        (OUT / f"mm{k // 100:03d}.json").write_text(json.dumps({"url": URL, "title": "MedMCQA practice set", "course": "MedMCQA",
                                                                  "fetched": time.strftime("%Y-%m-%d"), "questions": qs}, ensure_ascii=False))
    (OUT.parent / "neet_pg.subjects.json").write_text(json.dumps(hint))
    print(len(rows), "records ->", len(keep), "intact single-answer questions")


if __name__ == "__main__":
    main(sys.argv[1])
