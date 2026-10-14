#!/usr/bin/env python3
"""Download the figures of scraped EduRev questions -> content/img/web_edurev/<test>/q<NN>s<i>.<ext> (stem) and q<NN><a-e>.<ext> (options).
Idempotent. Files over 200 KB (validator limit) are shrunk with macOS `sips`; if still too big they are removed and the question is skipped by the builder.
Usage: python3 tools/fetch_web_images.py [k/n] [exam] [site]   (k/n = shard k of n, run n in parallel; exam = only sources/web/<site>/<exam>; site defaults to all of IMG_SITES;
files land in content/img/web_<site>/<test or page>/)"""
import glob, json, subprocess, sys, time, urllib.request
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent


IMG_SITES = ("edurev", "examveda", "indiabix", "cracku", "testbook", "adda247", "smartkeeda")


def target(test, n, part, url, site="edurev"):
    ext = "." + url.rsplit(".", 1)[-1].split("?")[0].lower()
    return REPO / f"content/img/web_{site}" / test / f"q{n:02d}{part}{ext if ext in ('.jpg', '.jpeg', '.png', '.gif') else '.jpg'}"


def jobs(exam="*", sites=IMG_SITES):
    for site in sites:
        for f in sorted(glob.glob(str(REPO / "sources/web" / site / exam / "*.json"))):
            d, test = json.load(open(f)), Path(f).stem
            for q in d["questions"]:
                for i, u in enumerate(q.get("stem_imgs") or []):
                    yield target(test, q["n"], f"s{i}", u, site), u
                for i, u in enumerate(q.get("expl_imgs") or []):  # figures / equations inside the explanation
                    yield target(test, q["n"], f"x{i}", u, site), u
                for j, us in enumerate(q.get("opt_imgs") or []):
                    for i, u in enumerate(us):
                        yield target(test, q["n"], "abcde"[j] + (str(i) if i else ""), u, site), u


if __name__ == "__main__":
    got = big = 0
    k, n = (int(x) for x in (sys.argv[1] if len(sys.argv) > 1 else "0/1").split("/"))  # shard k of n (parallel runs)
    for i, (path, url) in enumerate(jobs(sys.argv[2] if len(sys.argv) > 2 else "*", (sys.argv[3],) if len(sys.argv) > 3 else IMG_SITES)):  # [site]: one site only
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
