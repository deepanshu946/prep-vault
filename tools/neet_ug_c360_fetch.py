"""Download Careers360-hosted NEET PDFs (official NTA keys / papers) into sources/neet_ug/c360/ (git-ignored)."""
import os, urllib.request

ROOT = os.path.join(os.path.dirname(__file__), "..", "sources", "neet_ug", "c360")
B = "https://cache.careers360.mobi/media/private/ebooks/pdf/2025/"
FILES = {
    "2019_P1_paper": B + "Aug/21/P1-paper.pdf",
    "2019_P1_solution": B + "Aug/21/P1-solution.pdf",
    "2019_key_nta_all_codes": B + "Aug/21/final-neet-official-answer-key.pdf",
    "2019_G1_paper_odisha": B + "Aug/21/NEET-question-paper-code-G1-resonance.pdf",
    "2019_G1_solution_odisha": B + "Aug/21/G1-solution.pdf",
    "2021_M4N4O4P4_paper": B + "Sep/13/M4_N4_O4_P4_merged.pdf",
    "2024_reexam_key_nta": "https://exams.nta.ac.in/NEET/images/NEET_2024_RE_EXAM_KEY_30.06.2024.pdf",
    "2024_final_key_nta": "https://nta.ac.in/Download/Notice/Notice_20240726171027.pdf",
    "2026_retest_key_nta": "https://cdnbbsr.s3waas.gov.in/s37bc1ec1d9c3426357e69acd5bf320061/uploads/2026/07/20260716131467523.pdf",
    "2018_paper_key_aa_dd": "https://medicine.careers360.com/download/sample-papers/neet-2018-question-paper-answer-key-code-aa-bb-cc-dd",
}
os.makedirs(ROOT, exist_ok=True)
for name, u in FILES.items():
    dest = os.path.join(ROOT, name + ".pdf")
    try:
        if not os.path.exists(dest):
            b = urllib.request.urlopen(urllib.request.Request(u, headers={"User-Agent": "Mozilla/5.0"}), timeout=120).read()
            if not b.startswith(b"%PDF"):
                print(name, "NOT A PDF", len(b)); continue
            open(dest, "wb").write(b)
        print(name, os.path.getsize(dest) // 1024, "kB")
    except Exception as e:
        print(name, "FAIL", e)
