"""Pilot builds (one paper per format family) for the JEE 2015-2023 image papers; the full-year wrappers are tools/papers/jee_main_<year>.py.
Usage: python3 tools/papers/jee_main_pilot.py 2019-01-09:1 2020-01-07:1 ...   (registered for just these papers; a full-year build replaces the entry)"""
import collections, json, sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
import jee_main as J

by_year = collections.defaultdict(list)
for arg in sys.argv[1:]:
    by_year[int(arg[:4])].append(arg)
for year, args in by_year.items():
    slugs = []
    for arg in args:
        s, skipped = J.build_year(year, only={arg})
        slugs += s
        print(arg, "->", s, "skipped", skipped)
    if slugs:
        entries = [e for e in json.loads(J.MANIFEST.read_text())[str(year)] if f"{e['date']}:{e['shift']}" in args]
        lic = " ".join(J.LICENSE[x] for x in sorted({e.get("src", "mathongo") for e in entries}))
        J.register(year, slugs, f"tools/papers/jee_main_{year}.py", lic)
