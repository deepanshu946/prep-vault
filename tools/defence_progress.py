#!/usr/bin/env python3
"""One-line progress of tools/defence_run_all.py: finished stages, running processes (with run time) and IASbaba post count. Prints 'DONE' when the orchestrator finished."""
import glob, os, re, subprocess
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
LOGS = Path("/Users/HP/.claude/jobs/8210de5b/tmp/run")
out = [l for l in subprocess.run(["ps", "-eo", "etime,pcpu,command"], capture_output=True, text=True).stdout.split("\n") if "tools/" in l and "grep" not in l and "Python " in l]
run = []
for l in out:
    m = re.match(r"\s*(\S+)\s+(\S+)\s+.*?Python\s+(?:-\w+\s+)?(?:\S*/)?tools/(?:papers/)?(\S+)\s*(.*)", l)
    if m and "defence_progress" not in m[3] and "defence_run_all" not in m[3]:
        run.append(f"{m[3].replace('.py', '')} {m[4].split(' --')[0][:22]} {m[1]} cpu{m[2]}%")
done = sorted(p.stem for p in LOGS.glob("*.log") if re.search(r"exit|ALL DONE", "") or p.stat().st_size >= 0)
fin = []
log = Path("/private/tmp/claude-501/-Users-HP-Desktop-Question-bank/8210de5b-258b-4429-b44c-4fd2f547cca0/tasks/bd1fhmo7d.output")
txt = log.read_text() if log.exists() else ""
fin = re.findall(r"\]\s+(build_\w+|register|tests|labels_\w+): exit (\d+)", txt)
ias = len([p for p in glob.glob(str(REPO / "sources/web/iasbaba/upsc_cse/*.json")) if not os.path.basename(p).startswith("_")])
banks = {}
for p in ("afcat", "upsc_ese", "capf_ac", "uppsc_pcs", "cds", "nda", "upsc_cse"):
    banks[p] = len(glob.glob(str(REPO / f"content/bank/web_*/{p}_*.json")))
print(f"{'DONE' if 'ALL DONE' in txt else 'RUNNING'} | finished: {', '.join(f'{n}:{c}' for n, c in fin if n.startswith(('build', 'regi', 'tests')))} | iasbaba posts {ias} | running: {'; '.join(run) or 'none'}")
