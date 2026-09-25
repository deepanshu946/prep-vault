"""python -m ingestion <command>   (run with .venv/bin/python: needs PyMuPDF)

  ingest PATH... [--exam E --year Y --paper P --key KEY.pdf --url URL --license L --permission P --force]
         PATH = a PDF, a folder of PDFs (x_key.pdf pairs with x.pdf), content/ or a content JSON (legacy adapter)
  ingest DIR --adapter vlm --exam E --paper P [--readers qwen,gemini] [--option-labels 1234] [--key key.json]
         question images (one PNG per question) read by local Qwen3-VL / Gemini; see ingestion/adapters/vlm.py
  ingest --manifest jobs.json            [{"input": ..., "key": ..., "exam": ..., "year": ..., "url": ..., "license": ...}, ...]
  validate data/ingest/<job>/questions.json   re-run validation + scoring, print issue counts
  classify data/ingest/<job>/questions.json   (re)classify records that have no chapter
  review                                  write data/ingest/llm_queue.jsonl (all non-auto records), print summary
  review prep EXAM/PAPER                  PaddleOCR reads a paper's image-only questions for the review site (see ingestion/review.py)
  review finalize EXAM/PAPER              approved questions -> tools/jee_text + content, rejected -> data/review/rejects.jsonl
  review tag EXAM/PAPER                   chapter/subtopic tags: LLM + tagger agree -> auto, else tag_queue.jsonl (ingestion/tagger.py)
  review queue [N] | review tags FILE     questions waiting for a tag decision | store those decisions
  review resolve FILE.json                rejected questions transcribed by hand ({paper: {qNN: {stem, options, figs}}}) -> same checks + storage
  status                                  jobs, routes, duplicates
  bench [--only EXAM|EXAM-YEAR] [--ocr]   PDF adapter vs hand-verified content -> reports/ingest_bench.md
                                          (--ocr: ignore text layers and OCR every page, to measure OCR accuracy)
"""
import argparse, json, sys
from collections import Counter
from pathlib import Path

from . import pipeline as P


def main(argv=None):
    ap = argparse.ArgumentParser(prog="python -m ingestion", description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("cmd", choices=["ingest", "validate", "classify", "review", "status", "bench"])
    ap.add_argument("paths", nargs="*")
    for f in ("exam", "paper", "key", "url", "key-url", "license", "permission", "organization", "manifest", "only", "adapter", "readers", "option-labels"):
        ap.add_argument(f"--{f}")
    ap.add_argument("--year", type=int)
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--ocr", action="store_true", help="OCR every page even if it has a text layer (OCR benchmark)")
    a = ap.parse_args(argv)

    if a.cmd == "ingest":
        if a.manifest:
            jobs = json.loads(Path(a.manifest).read_text())
        else:
            meta = {k: v for k, v in {"exam": a.exam, "year": a.year, "paper": a.paper, "key": a.key, "url": a.url, "key_url": a.key_url,
                                      "license": a.license, "permission": a.permission, "organization": a.organization,
                                      "force_ocr": a.ocr or None, "adapter": a.adapter, "option_labels": a.option_labels,
                                      "readers": a.readers.split(",") if a.readers else None}.items() if v is not None}
            jobs = [{**meta, "input": p} for p in a.paths] if a.adapter == "vlm" else [{**meta, **j} for j in P.expand(a.paths)]
        tot = P.ingest(jobs, a.force)
        return 1 if tot["FAILED"] else 0
    if a.cmd in ("validate", "classify"):
        for p in map(Path, a.paths):
            recs = json.loads(p.read_text())
            if a.cmd == "classify":
                P.classify(recs)
            P.finish(recs, p.parent)
            P._write(p, recs)
            iss = Counter(i for r in recs for i in r["validation"]["issues"])
            print(p, dict(Counter(r["processing"]["route"] for r in recs)), dict(iss.most_common()))
        return 0
    if a.cmd == "review" and a.paths[:1] in (["prep"], ["finalize"], ["resolve"], ["tag"], ["queue"], ["tags"]):  # human review of PaddleOCR text + figures (ingestion/review.py)
        from . import review, tagger
        return 0 if getattr(tagger if a.paths[0] in ("tag", "queue", "tags") else review, a.paths[0])(*a.paths[1:]) is not False else 1
    if a.cmd == "review":
        rows = P.review_queue()
        print(f"{len(rows)} records need a look ({dict(Counter(r['route'] for r in rows))}) -> {P.DATA / 'llm_queue.jsonl'}")
        print("top issues:", dict(Counter(i for r in rows for i in r["issues"]).most_common(10)))
        return 0
    if a.cmd == "status":
        st = P.load_state()
        for jid, s in st.items():
            print(f"{jid:24} {s['status']:16} q={s.get('questions', 0):4} {s.get('routes', {})} {s.get('error') or ''}")
        d = P.duplicates()
        print(f"\n{len(st)} jobs; {len(d)} duplicate groups (same stem+options), e.g. {d[:3]}")
        return 0
    if a.cmd == "bench":
        from . import bench
        bench.run(a.only, ocr=a.ocr)
        return 0


if __name__ == "__main__":
    sys.exit(main())
