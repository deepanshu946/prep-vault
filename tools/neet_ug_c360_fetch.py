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
    "2020_key_nta": "https://nta.ac.in/Download/Notice/Notice_20201016104324.pdf",
    "2021_key_nta": "https://nta.ac.in/Download/Notice/Notice_20211101205130.pdf",
    "2022_key_cand_a": "https://nta.ac.in/Download/Notice/Notice_20220831191638.pdf",
    "2022_key_cand_b": "https://nta.ac.in/Download/Notice/Notice_20220916163026.pdf",
    "2023_key_nta": "https://www.nta.ac.in/Download/Notice/Notice_20230615172159.pdf",
    "2025_key_nta_prov": "https://cdnbbsr.s3waas.gov.in/s37bc1ec1d9c3426357e69acd5bf320061/uploads/2025/06/2025060369.pdf",
    "2018_aakash_AA": "https://www.aakash.ac.in/neet-answer-key-solution/neet-code-aa-solution.pdf",
    "2018_paper_AA": B + "Sep/13/E-1_set_AA.pdf",
    "2018_key_AA": B + "Sep/18/NEET-answer-key-2018-English-Code-AA_AJWeKFl.pdf",
    "2017_zollege": "https://static.zollege.in/public/image/aef340e7dc669a95e32eb65c5eaca6e4.pdf",
    "2016_p1_unacademy": "https://unacademy.com/content/wp-content/uploads/sites/2/2022/05/2016-NEET-Solutions-Phase-1-Code-A-P-W.pdf",
    "2016_paper_c360": B + "May/5/NEET_2016_QUESTION_PAPER.pdf",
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
