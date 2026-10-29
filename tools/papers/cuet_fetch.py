"""Download the CUET UG paper PDFs listed in sources/cuet_work/urls.json (Careers360 index of NTA files + 2026 mirrors) to sources/cuet_work/dl/."""
import json, subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

DL = Path(__file__).resolve().parent.parent.parent / "sources/cuet_work/dl"
DL.mkdir(parents=True, exist_ok=True)


def name(u):
    return u.replace("https://cache.careers360.mobi/media/private/ebooks/pdf/2026/Sep/9/", "c26_").replace("https://nta.ac.in/Download/ExamPaper/", "nta_")


def get(u):
    f = DL / name(u)
    if not f.exists() or f.stat().st_size < 1000:
        subprocess.run(["curl", "-sL", "-m", "300", "-A", "Mozilla/5.0", u, "-o", str(f)])
    return f.name, f.stat().st_size if f.exists() else 0


if __name__ == "__main__":
    urls = json.loads((DL.parent / "urls.json").read_text())
    with ThreadPoolExecutor(4) as ex:
        for n, s in ex.map(get, urls):
            print(n, s)
