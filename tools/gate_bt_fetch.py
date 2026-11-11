#!/usr/bin/env python3
"""Fetch official GATE BT question papers and answer keys (2021-2026)."""
import os
import urllib.request
from pathlib import Path

BASE = "https://gate2027.iitm.ac.in/"
DEST = Path(__file__).resolve().parent.parent / "sources/gate_bt"

PAPERS = {
    2026: ("static/doc/download/2026/QPs/BT.pdf", "static/doc/download/2026/Keys/BT_Keys.pdf"),
    2025: ("static/doc/download/2025/BT2025.pdf", "static/doc/download/2025_Key/BT_Keys.pdf"),
    2024: ("static/doc/download/2024/BT24S5.pdf", "static/doc/download/2024/BTFinalAnswerKey.pdf"),
    2023: ("static/doc/download/2023/bt_2023.pdf", "static/doc/download/Answer_keys2023/BT_ANS_GATE2023.pdf"),
    2022: ("static/doc/download/2022/bt_2022.pdf", "static/doc/download/Answer_keys2022/bt_2022.pdf"),
    2021: ("static/doc/download/2021/bt_2021.pdf", "static/doc/download/Answer_keys2021/bt_2021.pdf"),
}


def download(rel_url, out_path):
    url = BASE + rel_url
    out_path.parent.mkdir(parents=True, exist_ok=True)
    if out_path.exists() and out_path.stat().st_size > 1000:
        print(f"Already exists: {out_path.name} ({out_path.stat().st_size} bytes)")
        return
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req) as resp, open(out_path, "wb") as f:
        data = resp.read()
        f.write(data)
    print(f"Downloaded: {out_path.name} ({len(data)} bytes) from {url}")


def main():
    for year, (qp_rel, key_rel) in sorted(PAPERS.items(), reverse=True):
        print(f"--- Year {year} ---")
        download(qp_rel, DEST / str(year) / f"BT_{year}.pdf")
        download(key_rel, DEST / str(year) / f"BT_{year}_key.pdf")


if __name__ == "__main__":
    main()
