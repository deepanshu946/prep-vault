"""Keeps the review site fed: PaddleOCR reads every image-only JEE paper, one after another, in date order.

    nohup .venv/bin/python -m ingestion.conveyor [--exam jee_main] > data/review/conveyor.log 2>&1 &        # read papers
    nohup .venv/bin/python -m ingestion.conveyor --tag > data/review/tagger.log 2>&1 &                        # tag finalized papers

A paper shows up in the review site (tools/figmark.py --root data/review) as soon as its read finishes (~3 min for 90 questions).
Papers already finalized have no image-only questions left and are skipped; a paper already prepared is not read again.
"""
import argparse, json, sys, time, traceback

from . import review


def papers(exam):
    for f in sorted((review.CONTENT / "pyq" / exam).glob("*.json")):
        if review.todo(json.loads(f.read_text())):
            yield f"{exam}/{f.stem}"


def tag_loop(exam):
    """Tags every paper that has stored-but-untagged questions (after a Finalize on the site); waits when there is nothing to do."""
    from . import tagger
    while True:
        busy = False
        for f in sorted((review.J.TEXT / exam).glob("*.json")):
            if any(not e.get("chapter") for e in json.loads(f.read_text()).values()):
                pid = f"{exam}/{f.stem}"
                try:
                    r = tagger.tag(pid)
                    busy = busy or bool(r["auto"] or r["queued"])
                    if r["auto"] or r["queued"]:
                        print(f"[{time.strftime('%H:%M:%S')}] tagged {pid}: {r}", flush=True)
                except Exception:
                    print(f"[{time.strftime('%H:%M:%S')}] TAG FAILED {pid}\n{traceback.format_exc()}", flush=True)
        if not busy:
            time.sleep(30)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--exam", default="jee_main")
    ap.add_argument("--tag", action="store_true", help="run the tagging loop instead of reading papers")
    a = ap.parse_args()
    if a.tag:
        return tag_loop(a.exam)
    for pid in papers(a.exam):
        exam, paper, d = review._split(pid)
        if (d / "results.json").exists():
            continue
        t = time.time()
        try:
            review.prep(pid)
            print(f"[{time.strftime('%H:%M:%S')}] prepared {pid} in {time.time() - t:.0f}s", flush=True)
        except Exception:
            print(f"[{time.strftime('%H:%M:%S')}] FAILED {pid}\n{traceback.format_exc()}", flush=True)
    print(f"[{time.strftime('%H:%M:%S')}] every paper is prepared", flush=True)


if __name__ == "__main__":
    sys.exit(main())
