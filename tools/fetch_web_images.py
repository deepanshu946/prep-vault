#!/usr/bin/env python3
"""Download the figures of scraped EduRev questions -> content/img/web_edurev/<test>/q<NN>s<i>.<ext> (stem) and q<NN><a-e>.<ext> (options).
Idempotent. Files over 200 KB (validator limit) are shrunk with macOS `sips`; if still too big they are removed and the question is skipped by the builder.
Usage: python3 tools/fetch_web_images.py [k/n] [exam]   (k/n = shard k of n, run n in parallel; exam = only sources/web/edurev/<exam>)"""
import glob, json, subprocess, sys, time, urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent


def target(test, n, part, url):
    ext = "." + url.rsplit(".", 1)[-1].split("?")[0].lower()
    return REPO / "content/img/web_edurev" / test / f"q{n:02d}{part}{ext if ext in ('.jpg', '.jpeg', '.png', '.gif') else '.jpg'}"


def jobs(exam="*"):
    for f in sorted(glob.glob(str(REPO / "sources/web/edurev" / exam / "*.json"))):
        d, test = json.load(open(f)), Path(f).stem
        for q in d["questions"]:
            for i, u in enumerate(q.get("stem_imgs") or []):
                yield target(test, q["n"], f"s{i}", u), u
            for j, us in enumerate(q.get("opt_imgs") or []):
                for i, u in enumerate(us):
                    yield target(test, q["n"], "abcde"[j] + (str(i) if i else ""), u), u


if __name__ == "__main__":
    got = big = 0
    k, n = (int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else "0/1").split("/"))  # shard k of n (parallel runs)
    for i, (path, url) in enumerate(jobs(sys.argv[2] if len(sys.argv) > 2 else "*")):
        if i % n != k or path.exists():
            continue
        path.parent.mkdir(parents=True, exist_ok=True)
        try:
            path.write_bytes(urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"}), timeout=40).read())
        except Exception as e:
            print("fail", url, e); continue
        if path.stat().st_size > 200 * 1024:
            subprocess.run(["sips", "-Z", "900", str(path)], capture_output=True)
            if path.stat().st_size > 200 * 1024:
                path.unlink(); big += 1; continue
        got += 1
        time.sleep(0.1)
    print("downloaded", got, "too big", big)
