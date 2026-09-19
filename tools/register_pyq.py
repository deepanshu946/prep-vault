"""Register a built PYQ paper in content/sources.json: python3 tools/register_pyq.py <exam> <year> <builder>. Idempotent."""
import json, sys
from pathlib import Path

root = Path(__file__).resolve().parent.parent
exam, year, builder = sys.argv[1], int(sys.argv[2]), sys.argv[3]
reg_path = root / "content/sources.json"
reg = json.loads(reg_path.read_text())
meta = json.loads((root / f"content/pyq/{exam}/{year}.json").read_text())["meta"]
reg[f"{exam}_{year}"] = {"kind": "pyq", "exam": exam, "year": year, "name": meta["source"], "paper_url": meta["source_url"],
                         "key_url": meta["key_url"], "license": meta["license"], "builder": builder,
                         "files": [f"pyq/{exam}/{year}.json"], "status": "live"}
reg_path.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")
print("registered", f"{exam}_{year}")
