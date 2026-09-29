"""Download one code per year of Aakash's NEET paper+answer PDFs into sources/neet_ug/aakash/ (git-ignored).
Aakash keys are trusted by the user (2026-09-29); official NTA keys win where we have them."""
import os, re, urllib.parse, urllib.request

ROOT = os.path.join(os.path.dirname(__file__), "..", "sources", "neet_ug")
links = open(os.path.join(ROOT, "aakash_links.lst")).read().split()
WANT = {  # dest name -> regex on the URL (unique)
    "2020_E1_ans": r"Ans%26Solutions_NEET2020_%28Code-E1%29",
    "2022_Q1_qa": r"Code-Q1__Ques%20%26%20Ans_NEET-2022",
    "2023_E1_qa": r"Qs%26Ans_NEET-2023%20%28Code-E1%29_Final",
    "2024_T1_paper": r"Paper_20250124132822",
    "2024_T1_ans": r"Answers-and-Solutions_NEET-2024_Code-T1_FINAL",
    "2025_45_paper": r"Paper_20251004204701_227d5d1f",
    "2025_45_ans": r"Answers-and-Solutions_NEET-2025_Code-45-PCB",
}
os.makedirs(os.path.join(ROOT, "aakash"), exist_ok=True)
for name, rx in WANT.items():
    u = next(u for u in links if re.search(rx, u))
    dest = os.path.join(ROOT, "aakash", name + ".pdf")
    if not os.path.exists(dest):
        open(dest, "wb").write(urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=120).read())
    print(name, os.path.getsize(dest) // 1024, "kB", u)
