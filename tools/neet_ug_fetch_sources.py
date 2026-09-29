"""Resolve + download NEET UG paper PDFs (Target Publications mirror of the NTA papers) into sources/neet_ug/.
Writes sources/neet_ug/manifest.jsonl; PDFs are git-ignored. Re-running skips files already present."""
import json, os, re, urllib.request

ROOT = os.path.join(os.path.dirname(__file__), "..", "sources", "neet_ug")
T = "https://targetpublications.org/download/"
PAGES = {  # key -> landing page (each embeds one cdn.targetpublications.org PDF)
    "2026": T + "neet-2026-question-paper", "2026_retest": T + "neet-2026-re-test-question-paper",
    "2025": T + "neet-2025-question-paper",
    "2024": T + "neet-ug-pcb-physics-chemistry-biology-05-may-2024-question-paper-download-in-pdf-format",
    "2023": T + "neet-07-may-2023", "2023_manipur": T + "neet-06-june-2023-manipur",
    "2022": T + "neet-2022-question-paper",
    "2021": "https://content.targetpublications.org/downloads/neet-ug/neet-2021-question-paper",
    "2020": T + "neet-2020-question-paper", "2019": T + "neet-2019", "2019_odisha": T + "neet-2019-odisha",
    "2018": T + "neet-2018", "2017": T + "neet-2017",
    "2016_p1": T + "neet-2016-phase-i", "2016_p2": T + "neet-2016-phase-ii",
    "2015": T + "aipmt-2015", "2015_retest": T + "aipmt-2015-re-test", "2014": T + "aipmt-2014",
}
UA = {"User-Agent": "Mozilla/5.0"}
get = lambda u: urllib.request.urlopen(urllib.request.Request(u, headers=UA), timeout=60).read()

os.makedirs(os.path.join(ROOT, "raw"), exist_ok=True)
man = []
for k, page in PAGES.items():
    m = re.search(r'https://cdn\.targetpublications\.org/[^"\' )<>]+\.pdf', get(page).decode("utf8", "ignore"))
    if not m:
        print("NO PDF", k); continue
    dest = os.path.join(ROOT, "raw", k + ".pdf")
    if not os.path.exists(dest):
        open(dest, "wb").write(get(m.group(0)))
    man.append({"file": f"raw/{k}.pdf", "url": m.group(0), "page": page, "official": False,
                "note": "Target Publications mirror of the NTA paper; verify from PDF header"})
    print(k, os.path.getsize(dest) // 1024, "kB")
open(os.path.join(ROOT, "manifest.jsonl"), "w").write("".join(json.dumps(d) + "\n" for d in man))
