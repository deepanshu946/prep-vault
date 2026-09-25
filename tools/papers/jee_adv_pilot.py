"""Pilot builds of JEE Advanced 2015-2023 papers: python3 tools/papers/jee_adv_pilot.py 2017:1 2018:1 ...  (registered for just these papers; the full-year build replaces the entry)"""
import collections, sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
import jee_adv as A
import jee_main as J

by_year = collections.defaultdict(list)
for arg in sys.argv[1:]:
    y, p = arg.split(":")
    by_year[int(y)].append(int(p))
for year, papers in by_year.items():
    slugs, skipped = A.build_year(year, only=set(papers))
    print(year, "->", slugs, "skipped", skipped)
    if slugs:
        reg_path = J.CONTENT / "sources.json"
        reg = __import__("json").loads(reg_path.read_text())
        reg[f"jee_adv_{year}"] = {"kind": "pyq", "exam": "jee_adv", "year": year, "name": f"JEE Advanced {year} (Paper 1 and 2)", "paper_url": "https://jeeadv.ac.in/archive.html",
                                  "key_url": "https://jeeadv.ac.in/archive.html", "license": f"Official question papers and final answer keys of JEE (Advanced) {year}.",
                                  "builder": f"tools/papers/jee_adv_{year}.py", "files": [f"pyq/jee_adv/{s}.json" for s in slugs], "status": "live"}
        reg_path.write_text(__import__("json").dumps(reg, indent=1, ensure_ascii=False) + "\n")
