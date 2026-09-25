"""Re-download any missing PDF listed in sources/jee/manifest.jsonl (PDFs are git-ignored)."""
import json, os, subprocess
ROOT = os.path.join(os.path.dirname(__file__), "..", "sources", "jee")
for line in open(os.path.join(ROOT, "manifest.jsonl")):
    d = json.loads(line)
    dest = os.path.join(ROOT, d["file"])
    if os.path.exists(dest):
        continue
    os.makedirs(os.path.dirname(dest), exist_ok=True)
    # ponytail: Wayback-only files need the fetched_from URL; multi-file (2021 adv key) must be merged by hand
    url = d.get("fetched_from", d["url"])
    subprocess.run(["curl", "-sL", "-A", "Mozilla/5.0 Safari/605.1.15", "-o", dest, url], check=True)
    print("fetched", d["file"])
