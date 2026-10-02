"""Download the CAT candidate response sheets (sources/cat/raw/*.pdf, git-ignored) and write sources/cat/manifest.jsonl (one row per PAPER).
Real papers only: these are IIM/TCS-iON response sheets shared by candidates. The header page holds a candidate's identity:
never read, crop or publish it, and never use the chosen option/given answer (only `Possible Answer` of TITA items and the green tick of MCQs are official).
A file can hold several sheets (2018 and 2019: both slots): `time` picks the sheet by the "Test Time" printed on its first page."""
import json, subprocess, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent / "sources" / "cat"
C360 = "https://cache.careers360.mobi/media/"
CD = "https://static.collegedekho.com/media/uploads/2023/09/26/"
# file -> url
FILES = {
    "2024s1": C360 + "private/ebooks/pdf/2024/Nov/28/cdn.digialm.com__per_g06_pub_32842_touchstone_AssessmentQ_xclc88K.pdf?utm_source=careers360",
    "2024s2": C360 + "private/ebooks/pdf/2024/Nov/28/slot_2_response_sheet_watermark.pdf?utm_source=careers360",
    "2024s3": C360 + "uploads/froala_editor/files/CAT-answer-key-2024-slot-3.pdf?utm_source=careers360",
    "2022s1": C360 + "uploads/froala_editor/files/CAT-Slot-1-Answer-Key-Response-Sheet_BR7VVUb.pdf",
    "2022s3": C360 + "uploads/froala_editor/files/CAT-Slot-3-Answer-Key-Response-Sheet.pdf",
    "2021s1": C360 + "uploads/froala_editor/files/CAT%202021%20Shift%201%20Answer%20Key.pdf",
    "2021s2": C360 + "uploads/froala_editor/files/CAT%20Shift%202.pdf",
    "2021s3": C360 + "uploads/froala_editor/files/CAT-Slot-3-Answer-Key_Wbqvee5.pdf",
    "2020s2": C360 + "uploads/froala_editor/files/cat-answer-key-2020%20(1)%20(1).pdf",
    "2020s3": C360 + "uploads/froala_editor/files/CAT-2020-Answer-Key-for-Slot-3.pdf",
    "2019": CD + "cat-2019-question-paper.pdf",
    "2018": CD + "cat-2018-question-paper.pdf",
}
# paper id, file, date, slot, questions, time printed on the sheet (None: the file holds one sheet), note
PAPERS = [
    ("2024s1", "2024s1", "2024-11-24", 1, 68, None, ""),
    ("2024s2", "2024s2", "2024-11-24", 2, 68, None, ""),
    ("2024s3", "2024s3", "2024-11-24", 3, 68, None, ""),
    ("2022s1", "2022s1", "2022-11-27", 1, 66, None, "also static.collegedekho.com/media/uploads/2023/11/23/cat-2022-slot-1-answer-key.pdf"),
    ("2022s3", "2022s3", "2022-11-27", 3, 66, None, "pages are images with an OCR layer: needs its own reader"),
    ("2021s1", "2021s1", "2021-11-28", 1, 66, None, "slot number from the file name, verify against the content"),
    ("2021s2", "2021s2", "2021-11-28", 2, 66, None, "slot number from the file name, verify against the content"),
    ("2021s3", "2021s3", "2021-11-28", 3, 66, None, "slot number from the file name, verify against the content"),
    ("2020s2", "2020s2", "2020-11-29", 2, 76, None, "header says Shift 2"),
    ("2020s3", "2020s3", "2020-11-29", 3, 76, None, "slot number from the file name, verify against the content"),
    ("2019s1", "2019", "2019-11-24", 1, 100, "9:00 AM", "second sheet of the file"),
    ("2019s2", "2019", "2019-11-24", 2, 100, "2:30 PM", "first sheet of the file"),
    ("2018s1", "2018", "2018-11-25", 1, 100, "9:00 AM", "no ticks and no possible answers in this sheet: no official key"),
    ("2018s2", "2018", "2018-11-25", 2, 100, "2:30 PM", "second sheet of the file; same format as slot 1"),
]


# papers that are NOT built, and why (tools/cat.py refuses them)
HOLD = {
    "2021s2": "the sheet is a locally saved HTML page whose images did not load (broken-image icons instead of formulas, tables, options): look for another copy of 2021 slot 2",
    "2021s3": "DUPLICATE of 2021s1: all 66 official question ids are shared (the file name said slot 3, the paper is slot 1); no second real 2021 sheet found",
    "2022s3": "pages are images with an OCR layer: tools/cat.py now reads it (pixel-based options), but the paper is not finished (figure boxes for its DILR sets, tags, explanations, key check: only 12 of its 66 answers could be matched to Hitbullseye); remove this hold when it is",
    "2018s1": "no ticks and no possible answers in the sheet: there is no official key to build from (Hitbullseye's key cannot be checked against anything official)",
    "2018s2": "no official key (as 2018s1) and the sheet is incomplete (86 of 100 questions found)",
}


# Hitbullseye "Actual CAT" papers and answer keys: NOT official (their own copies of the papers; the key is their answer table), used only as an independent
# cross-check of the official keys printed in the response sheets (tools/cat_crosscheck.py). 2020 and earlier: one file = paper + key.
HB = "https://mba.hitbullseye.com/pdf/"
HB_FILES = {}
for y, n in {2024: 3, 2022: 3, 2021: 3, 2020: 3, 2019: 2, 2018: 2}.items():
    for s in range(1, n + 1):
        r = "I" * s if s < 4 else "IV"
        HB_FILES[f"{y}s{s}"] = (f"Actual-CAT-{y}-Slot-{r}.pdf", f"Actual-CAT-{y}-Slot-{r}-(Answer-Keys).pdf" if y >= 2021 else None)


def fetch_hb():
    from urllib.parse import quote
    (ROOT / "hb").mkdir(parents=True, exist_ok=True)
    for k, (paper, key) in HB_FILES.items():
        for name, suffix in ((paper, "paper"), (key, "key")):
            if not name:
                continue
            f = ROOT / "hb" / f"{k}_{suffix}.pdf"
            if not f.exists():
                subprocess.run(["curl", "-sL", "-m", "180", "-A", "Mozilla/5.0 (Macintosh) Safari/605.1.15", "-o", str(f), HB + quote(name)], check=True)
            print("hb", k, suffix, f.stat().st_size // 1000, "kB", file=sys.stderr)


def main():
    (ROOT / "raw").mkdir(parents=True, exist_ok=True)
    if "--hb" in sys.argv:
        return fetch_hb()
    for k, url in FILES.items():
        f = ROOT / "raw" / f"{k}.pdf"
        if not f.exists():
            subprocess.run(["curl", "-sL", "-m", "180", "-A", "Mozilla/5.0 (Macintosh) Safari/605.1.15", "-o", str(f), url], check=True)
        print(k, f.stat().st_size // 1000, "kB", "ok" if f.stat().st_size > 50_000 else "FAILED", file=sys.stderr)
    rows = [{"id": pid, "file": f"raw/{f}.pdf", "url": FILES[f], "official": False, "kind": "response_sheet", "date": date, "slot": slot, "questions": nq, "time": t, "note": note, **({"hold": HOLD[pid]} if pid in HOLD else {})}
            for pid, f, date, slot, nq, t, note in PAPERS]
    (ROOT / "manifest.jsonl").write_text("".join(json.dumps(r) + "\n" for r in rows))


if __name__ == "__main__":
    main()
