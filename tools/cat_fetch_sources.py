"""Download the CAT candidate response sheets (sources/cat/raw/*.pdf, git-ignored) and write sources/cat/manifest.jsonl.
Real papers only: these are IIM/TCS-iON response sheets shared by candidates. The header page holds a candidate's identity:
never read, crop or publish it, and never use the chosen option/given answer (only `Possible Answer` of TITA items is official)."""
import json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "sources" / "cat"
C360 = "https://cache.careers360.mobi/media/"
CD = "https://static.collegedekho.com/media/uploads/2023/09/26/"
# id -> (url, date, slot, questions, note)
SHEETS = {
    "2024s1": (C360 + "private/ebooks/pdf/2024/Nov/28/cdn.digialm.com__per_g06_pub_32842_touchstone_AssessmentQ_xclc88K.pdf?utm_source=careers360", "2024-11-24", 1, 68, ""),
    "2024s2": (C360 + "private/ebooks/pdf/2024/Nov/28/slot_2_response_sheet_watermark.pdf?utm_source=careers360", "2024-11-24", 2, 68, ""),
    "2024s3": (C360 + "uploads/froala_editor/files/CAT-answer-key-2024-slot-3.pdf?utm_source=careers360", "2024-11-24", 3, 68, ""),
    "2022s1": (C360 + "uploads/froala_editor/files/CAT-Slot-1-Answer-Key-Response-Sheet_BR7VVUb.pdf", "2022-11-27", 1, 66, "also static.collegedekho.com/media/uploads/2023/11/23/cat-2022-slot-1-answer-key.pdf"),
    "2022s3": (C360 + "uploads/froala_editor/files/CAT-Slot-3-Answer-Key-Response-Sheet.pdf", "2022-11-27", 3, 66, ""),
    "2021s1": (C360 + "uploads/froala_editor/files/CAT%202021%20Shift%201%20Answer%20Key.pdf", "2021-11-28", 1, 66, "slot number from file name, verify against content"),
    "2021s2": (C360 + "uploads/froala_editor/files/CAT%20Shift%202.pdf", "2021-11-28", 2, 66, "slot number from file name, verify against content"),
    "2021s3": (C360 + "uploads/froala_editor/files/CAT-Slot-3-Answer-Key_Wbqvee5.pdf", "2021-11-28", 3, 66, "slot number from file name, verify against content"),
    "2020s2": (C360 + "uploads/froala_editor/files/cat-answer-key-2020%20(1)%20(1).pdf", "2020-11-29", 2, 76, "header says Shift 2"),
    "2020s3": (C360 + "uploads/froala_editor/files/CAT-2020-Answer-Key-for-Slot-3.pdf", "2020-11-29", 3, 76, "slot number from file name, verify against content"),
    "2019s2": (CD + "cat-2019-question-paper.pdf", "2019-11-24", 2, 100, "2:30 PM sheet; 200 question ids listed, see README"),
    "2018s1": (CD + "cat-2018-question-paper.pdf", "2018-11-25", 1, 100, "9:00 AM sheet; 200 question ids listed, see README"),
}


def main():
    (ROOT / "raw").mkdir(parents=True, exist_ok=True)
    rows = []
    for k, (url, date, slot, nq, note) in SHEETS.items():
        f = ROOT / "raw" / f"{k}.pdf"
        if not f.exists():
            subprocess.run(["curl", "-sL", "-m", "180", "-A", "Mozilla/5.0 (Macintosh) Safari/605.1.15", "-o", str(f), url], check=True)
        ok = f.stat().st_size > 50_000
        rows.append({"file": f"raw/{k}.pdf", "url": url, "official": False, "kind": "response_sheet", "date": date, "slot": slot, "questions": nq, "note": note})
        print(k, f.stat().st_size // 1000, "kB", "ok" if ok else "FAILED", file=sys.stderr)
    (ROOT / "manifest.jsonl").write_text("".join(json.dumps(r) + "\n" for r in rows))


if __name__ == "__main__":
    main()
