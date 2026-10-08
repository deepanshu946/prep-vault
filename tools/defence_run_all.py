#!/usr/bin/env python3
"""Unattended finish of the civil-services / defence bank, parallel where the work is independent (no LLM anywhere: HTTP + local keyword rules + local MiniLM embeddings):
  1. figures (Examveda / IndiaBIX) in 3 shards per pool, IASbaba in 4 shards            (network)
  2. labels                                                                             (seconds)
  3. bank builds, up to 4 pools at once (each pool has its own embedding work dir)       (CPU)
  4. UPSC CSE bank build as soon as IASbaba has finished
  5. register sources, rebuild tests, validate
Logs: $LOGS/*.log  (default /Users/HP/.claude/jobs/8210de5b/tmp/run). Usage: python3 tools/defence_run_all.py [--skip-iasbaba]
"""
import os, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
LOGS = Path(os.environ.get("LOGS", "/Users/HP/.claude/jobs/8210de5b/tmp/run"))
LOGS.mkdir(parents=True, exist_ok=True)
PY = sys.executable
T0 = time.time()


def log(msg):
    print(f"[{time.time() - T0:6.0f}s] {msg}", flush=True)


def run(name, *args):
    with open(LOGS / f"{name}.log", "w") as f:
        r = subprocess.run([PY, *args], cwd=REPO, stdout=f, stderr=subprocess.STDOUT)
    log(f"{name}: exit {r.returncode}")
    return r.returncode


def spawn(name, *args):
    return subprocess.Popen([PY, *args], cwd=REPO, stdout=open(LOGS / f"{name}.log", "w"), stderr=subprocess.STDOUT)


if __name__ == "__main__":
    shards = []
    if "--skip-iasbaba" not in sys.argv:
        shards = [spawn(f"iasbaba{k}", "tools/scrape_iasbaba.py", "upsc_cse", "--sitemap", f"--shard={k}/4") for k in range(4)]
        log("IASbaba: 4 shards started")
    # 1. figures
    jobs = [(f"img_{pool}_{site}_{k}", "tools/fetch_web_images.py", f"{k}/3", pool, site) for pool in ("afcat", "capf_ac", "cds", "upsc_ese") for site in ("examveda", "indiabix") for k in range(3)]
    with ThreadPoolExecutor(8) as ex:
        list(ex.map(lambda j: run(*j), jobs))
    log("figures done")
    # 2. labels (EduRev labels were written earlier; Examveda / IndiaBIX topic files are all scraped now)
    run("labels_edurev", "tools/defence_labels.py", "nda", "cds", "afcat", "capf_ac", "upsc_ese", "uppsc_pcs", "upsc_cse")
    run("labels_examveda", "tools/defence_labels.py", "--examveda", "afcat", "capf_ac", "cds", "upsc_ese")
    run("labels_indiabix", "tools/defence_labels.py", "--indiabix", "afcat", "capf_ac", "cds", "upsc_ese")
    # 3. builds: biggest first, 4 at a time
    pools = ["afcat", "upsc_ese", "capf_ac", "uppsc_pcs", "cds", "nda"]
    with ThreadPoolExecutor(4) as ex:
        futs = [ex.submit(run, f"build_{p}", "tools/papers/bank_web_defence.py", p) for p in pools]
        # 4. UPSC CSE waits for IASbaba
        for s in shards:
            s.wait()
        if shards:
            log("IASbaba done")
        run("labels_iasbaba", "tools/defence_labels.py", "--iasbaba", "upsc_cse")
        futs.append(ex.submit(run, "build_upsc_cse", "tools/papers/bank_web_defence.py", "upsc_cse"))
        for f in futs:
            f.result()
    log("builds done")
    # 5. wrap-up
    run("register", "tools/register_defence_sources.py")
    run("tests", "tools/build_tests.py")
    log("ALL DONE")
