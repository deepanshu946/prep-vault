#!/usr/bin/env python3
"""Print tools/defence_progress.py every 5 minutes; exit when the orchestrator is done and no bank builder is running."""
import subprocess, sys, time

while True:
    out = subprocess.run([sys.executable, "tools/defence_progress.py"], capture_output=True, text=True).stdout.strip()
    print(out, flush=True)
    ps = subprocess.run(["ps", "-eo", "command"], capture_output=True, text=True).stdout
    builders = sum(1 for l in ps.split("\n") if "bank_web_defence" in l and "grep" not in l and "defence_watch" not in l)
    if out.startswith("DONE") and builders == 0:
        print("ALL BUILDS FINISHED", flush=True)
        break
    time.sleep(300)
