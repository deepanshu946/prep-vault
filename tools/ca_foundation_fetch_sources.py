#!/usr/bin/env python3
"""Download the official ICAI CA Foundation MCQ booklets (Paper 3 Quantitative Aptitude, Paper 4 Business Economics) into sources/ca_foundation/.

Each PDF is a scan of the question booklet with the official answer key table on its LAST page (ICAI: "MCQ booklet with the respective answer key at the
end"). Listing pages: icai.org/post/exam-mcq-ques-and-key-jan2026-int-fnd, icai.org/post/24181 (May 2026), .../exam-mcq-ques-and-key-sep2025, -may2025,
.../mcq-questions-keys-jan2025fnd-inter-exams, .../mcq-questions-keys-sep2024fnd-inter-exams. Writes manifest.jsonl (file, url, official).
    python3 tools/ca_foundation_fetch_sources.py
"""
import json, subprocess
from pathlib import Path

DEST = Path(__file__).resolve().parent.parent / "sources" / "ca_foundation"
CDN = "https://resource.cdn.icai.org/"
FILES = {  # attempt -> (paper 3 file, paper 4 file)
    "2024-09": ("82631exam66744-mcq-fnd-sep24-p3.pdf", "82632exam66744-mcq-fnd-sep24-p4.pdf"),
    "2025-01": ("84743exam68250-fdn-p3.pdf", "84744exam68250-fdn-p4.pdf"),
    "2025-05": ("86874exam-mcq-fnd-may2025-kp3.pdf", "86875exam-mcq-fnd-may2025-kp4.pdf"),
    "2025-09": ("89251exam-aps3009-fnd-p3.pdf", "89252exam-aps3009-fnd-p4.pdf"),
    "2026-01": ("91185exam-aps4305-mcq-jan2026-fnd-p3.pdf", "91186exam-aps4305-mcq-jan2026-fnd-p4.pdf"),
    "2026-05": ("93045exam-may2026-mcq-keys-fnd-p3.pdf", "93046exam-may2026-mcq-keys-fnd-p4.pdf"),
}

if __name__ == "__main__":
    DEST.mkdir(parents=True, exist_ok=True)
    rows = []
    for attempt, (p3, p4) in FILES.items():
        for n, f in ((3, p3), (4, p4)):
            out = DEST / f"{attempt}_p{n}.pdf"
            if not out.exists():
                subprocess.run(["curl", "-sL", "-o", str(out), CDN + f], check=True)
            rows.append({"file": out.name, "url": CDN + f, "official": True, "note": f"ICAI MCQ booklet + key, {attempt} Paper {n}"})
    (DEST / "manifest.jsonl").write_text("".join(json.dumps(r) + "\n" for r in rows))
    print(len(rows), "files")
