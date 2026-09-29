"""Print every PDF link on Aakash's NEET PYQ page (paper + Answers-and-Solutions per code, 2020-2025)."""
import re, urllib.request
h = urllib.request.urlopen(urllib.request.Request("https://www.aakash.ac.in/neet-previous-year-question-papers",
    headers={"User-Agent": "Mozilla/5.0"}), timeout=60).read().decode("utf8", "ignore")
for u in sorted(set(re.findall(r'https://[^"\' <>]+\.pdf', h))):
    print(u)
