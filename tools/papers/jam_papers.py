"""IIT JAM PH/CY/MA/MS/GG/EN papers listed in PAPERS: built from sources/jam/ by tools/jam.py (resumable: papers already written are kept, unless --rebuild)
and registered in content/sources.json. Usage (.venv python): python3 tools/papers/jam_papers.py [--rebuild]"""
import json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import jam

PAPERS = {"jam_ph": [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026], "jam_cy": [2019, 2020, 2021, 2022, 2023, 2024, 2026], "jam_ma": [2021, 2022, 2023, 2024, 2025, 2026],
          "jam_ms": [2021, 2022, 2023, 2024, 2026], "jam_gg": [2021, 2022, 2023, 2024, 2025, 2026], "jam_en": [2021, 2022, 2023, 2024, 2025, 2026]}  # grows as papers are verified (see sources/jam/README.md)


def register(exam, year):
    reg_path = jam.CONTENT / "sources.json"
    reg = json.loads(reg_path.read_text())
    meta = json.loads((jam.CONTENT / "pyq" / exam / f"{year}.json").read_text())["meta"]
    reg[f"{exam}_{year}"] = {"kind": "pyq", "exam": exam, "year": year, "name": meta["source"], "paper_url": meta["source_url"], "key_url": meta["key_url"], "license": meta["license"],
                             "builder": "tools/papers/jam_papers.py", "files": [f"pyq/{exam}/{year}.json"], "status": "live"}
    reg_path.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")


if __name__ == "__main__":
    for exam, years in PAPERS.items():
        for year in years:
            if "--rebuild" in sys.argv or not (jam.CONTENT / "pyq" / exam / f"{year}.json").exists():
                print(exam, year, jam.build(exam, year)[0])
            register(exam, year)
