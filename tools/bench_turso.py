#!/usr/bin/env python3
"""Benchmark live Turso query latency across all hot query shapes (median of 5 runs)."""
import json, statistics, sys, time, zlib
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
import turso_http as db

RUNS = 5


def bench(label, fn):
    # warm-up once (TLS / DNS), then measure RUNS times
    rows = fn()
    times = []
    for _ in range(RUNS):
        t0 = time.perf_counter()
        rows = fn()
        times.append((time.perf_counter() - t0) * 1000)
    med = statistics.median(times)
    pmin = min(times)
    print(f"{label:<46} {len(rows):>5} rows | median {med:>6.1f} ms | min {pmin:>6.1f} ms")


def main():
    db.load_env()
    db.need("TURSO_DATABASE_URL", "TURSO_AUTH_TOKEN")

    top = db.query(
        "SELECT subject, chapter, COUNT(*) AS n, MAX(seq) AS max_seq "
        "FROM questions WHERE live = 1 GROUP BY subject, chapter ORDER BY n DESC LIMIT 1"
    )[0]
    subj, chap, n_rows, max_seq = top["subject"], top["chapter"], top["n"], top["max_seq"]
    deep_seq = int(max_seq * 0.95)

    sample = db.query(
        "SELECT file, subtopic, exams FROM questions WHERE live = 1 AND subject = ? AND chapter = ? AND subtopic != '' LIMIT 1",
        (subj, chap),
    )[0]
    exam0 = json.loads(sample["exams"])[0]
    sub0 = sample["subtopic"]
    file0 = sample["file"]

    print(f"Target chapter: {subj}/{chap} ({n_rows:,} live questions), exam={exam0}, subtopic={sub0}, paper={file0}\n")

    bench(
        "1. Chapter first screen (50 slim)",
        lambda: db.query(
            "SELECT seq, list_doc, exams, free, free_mock FROM questions "
            "WHERE live = 1 AND subject = ? AND chapter = ? AND seq > -1 ORDER BY seq LIMIT 50",
            (subj, chap),
        ),
    )
    bench(
        "2. Chapter 95% deep page (50 slim)",
        lambda: db.query(
            "SELECT seq, list_doc, exams, free, free_mock FROM questions "
            "WHERE live = 1 AND subject = ? AND chapter = ? AND seq > ? ORDER BY seq LIMIT 50",
            (subj, chap, deep_seq),
        ),
    )
    bench(
        "3. Chapter + exam filter (question_exams)",
        lambda: db.query(
            "SELECT q.seq, q.list_doc, q.exams, q.free, q.free_mock "
            "FROM question_exams qe JOIN questions q ON q.id = qe.question_id "
            "WHERE qe.exam = ? AND qe.subject = ? AND qe.chapter = ? AND qe.seq > -1 ORDER BY qe.seq LIMIT 50",
            (exam0, subj, chap),
        ),
    )
    bench(
        "4. Chapter + subtopic filter (50 slim)",
        lambda: db.query(
            "SELECT seq, list_doc, exams, free, free_mock FROM questions "
            "WHERE live = 1 AND subject = ? AND chapter = ? AND subtopic = ? AND seq > -1 ORDER BY seq LIMIT 50",
            (subj, chap, sub0),
        ),
    )
    bench(
        "5. Signed-in 1-RTT pipeline (3 queries)",
        lambda: db.pipeline([
            ("SELECT ends_at FROM trials WHERE uid = ?", ("bench_uid",)),
            ("SELECT exam FROM entitlements WHERE uid = ?", ("bench_uid",)),
            (
                "SELECT seq, list_doc, exams, free, free_mock FROM questions "
                "WHERE live = 1 AND subject = ? AND chapter = ? AND seq > -1 ORDER BY seq LIMIT 50",
                (subj, chap),
            ),
        ])[2]["rows"],
    )
    bench(
        "6. Full paper mock + zlib solutions",
        lambda: [
            zlib.decompress(r["solution"]) if r["solution"] else None
            for r in db.query(
                "SELECT q.seq, q.list_doc, s.solution FROM questions q "
                "LEFT JOIN question_solutions s ON s.id = q.id WHERE q.file = ? ORDER BY q.seq",
                (file0,),
            )
        ],
    )
    bench(
        "7. All papers metadata (edge-cached 1h)",
        lambda: db.query("SELECT file, meta FROM papers ORDER BY file"),
    )


if __name__ == "__main__":
    main()
