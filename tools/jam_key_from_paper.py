"""2016-2018 papers carry their answer key on the last page(s) of the paper PDF: cut those pages into <S><year>_key.pdf so tools/jam_key.read_key (strict, two extractions) reads them.
    .venv/bin/python tools/jam_key_from_paper.py [year ...]      (all five subjects; prints the result of the strict reader)
"""
import re, subprocess, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent))
import jam_key

SRC = Path(__file__).resolve().parent.parent / "sources/jam"
HEAD = re.compile(r"ANSWER KEY|Answer Key|Key\(s\)|Key/Range|KEY RANGE", re.I)


def cut(subj, year):
    pdf = SRC / subj / f"{subj}{year}.pdf"
    n = int(re.search(r"Pages:\s+(\d+)", subprocess.run(["pdfinfo", str(pdf)], capture_output=True, text=True).stdout)[1])
    first = n
    while first > 1 and HEAD.search(subprocess.run(["pdftotext", "-layout", "-f", str(first - 1), "-l", str(first - 1), str(pdf), "-"], capture_output=True, text=True).stdout):
        first -= 1  # the key may run over several pages (every one carries the header)
    if not HEAD.search(subprocess.run(["pdftotext", "-layout", "-f", str(first), "-l", str(first), str(pdf), "-"], capture_output=True, text=True).stdout):
        raise SystemExit(f"{subj}{year}: no key page at the end of the paper")
    out = SRC / subj / f"{subj}{year}_key.pdf"
    subprocess.run(["pdfseparate", "-f", str(first), "-l", str(n), str(pdf), f"/tmp/{subj}{year}_%d.pdf"], check=True)
    subprocess.run(["pdfunite", *[f"/tmp/{subj}{year}_{p}.pdf" for p in range(first, n + 1)], str(out)], check=True)
    return out, first, n


if __name__ == "__main__":
    for y in [int(a) for a in sys.argv[1:]] or [2016, 2017, 2018]:
        for s in ("PH", "CY", "MA", "MS", "GG"):
            try:
                out, a, b = cut(s, y)
                keys, alts, _ = jam_key.read_key(out)
                print(f"{s}{y}: pages {a}-{b}, {len(keys)} keys, alts {sorted(alts)}", flush=True)
            except BaseException as e:  # SystemExit / KeyError_ from the strict reader
                print(f"{s}{y}: FAILED {str(e)[:300]}", flush=True)
