#!/usr/bin/env python3
"""Curated GATE XL question bank: tools/papers/data/gate_xl_curated.json -> content/bank/original/gate_xl_curated.json."""
import json
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent.parent
DATA = REPO / "tools/papers/data/gate_xl_curated.json"
OUT = REPO / "content/bank/original/gate_xl_curated.json"


def main():
    qs = json.loads(DATA.read_text())
    doc = {
        "meta": {
            "kind": "original",
            "source": "Original GATE XL curated questions (authored & independently verified against GATE 2027 XL syllabus and PYQs)",
            "source_url": "n/a",
            "license": "Original content of this site",
            "notes": "Covers XL5 Food Technology, XL2.6 Plant Biotech, XL2.5 Bioinformatics, XL1.4/XL1.5 Signalling & Techniques, and XL0.4/XL0.7/XL0.10 Chemistry.",
        },
        "questions": qs,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(doc, indent=1, ensure_ascii=False))
    print(f"{OUT.relative_to(REPO)} {len(qs)}")


if __name__ == "__main__":
    main()
