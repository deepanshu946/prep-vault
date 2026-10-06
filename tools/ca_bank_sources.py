#!/usr/bin/env python3
"""CA Foundation question-bank sources that are official ICAI documents: Mock Test Papers (MTP, two series per attempt, 100 MCQ each, question PDF + answer PDF) and Revision
Test Papers (RTP, 30 MCQ per paper with the key at the end) for Paper 3 (Quantitative Aptitude) and Paper 4 (Business Economics). Links come from the public index pages
https://zeroinfy.in/pages/ca-foundation-subjectwise-mtp-by-icai and .../ca-foundation-(quantitative-aptitude|business-economics)-icai-rtp (which host the ICAI files).
    python3 tools/ca_bank_sources.py download      # -> sources/ca_foundation/bank/<id>_{q,a}.pdf (git-ignored)
"""
import subprocess, sys
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "sources" / "ca_foundation" / "bank"
S = "https://cdn.shopify.com/s/files/1/0023/3200/0311/files/"
# id -> {paper: (question file, answer file)}   (ids: mtp<yyyymm>s<series>, rtp<yyyymm>)
MTP = {
    "mtp202609s1": {3: ("MTP-sept-2026-QA-series-1.pdf", "MTP-sept-2026-QA-series-1-Answer-key.pdf"), 4: ("MTP-sept-2026-ECO-series-1.pdf", "MTP-sept-2026-ECO-series-1-solution.pdf")},
    "mtp202609s2": {3: ("MTP_Sept_2026_QA_Series_2.pdf", "MTP_Sept_2026_QA_Series_2_Answer.pdf"), 4: ("MTP__Economics_QUESTIONS__Series_2.pdf", "MTP_Economics__ANSWERS_Series_2.pdf")},
    "mtp202605s1": {3: ("MTP_May_2026_S1_F_QA_Q.pdf", "MTP_May_2026_S1_F_QA_Ans.pdf"), 4: ("MTP_May_2026_S1_F_Eco_Q.pdf", "MTP_May_2026_S1_F_Eco_Ans.pdf")},
    "mtp202605s2": {3: ("MTP_M-26_S2_Found_QA_Q.pdf", "MTP_M-26_S2_Found_QA_Ans.pdf"), 4: ("MTP_M-26_S2_Found_Eco_Q.pdf", "MTP_M-26_S2_Found_Eco_Ans.pdf")},
    "mtp202601s1": {3: ("QA-MTP-Q.pdf", "QA-MTP-A.pdf"), 4: ("Eco-MTP-Q.pdf", "Eco-MTP-A.pdf")},
    "mtp202601s2": {3: ("Quantitative-Aptitude-Series-2-Questions.pdf", "Quantitative-Aptitude-Series-2-Answers.pdf"), 4: ("Business-Economics-Series-2-Question.pdf", "Business-Economics-Series-2-Answers.pdf")},
    "mtp202509s1": {3: ("3-QA.pdf", "3-QA-ans.pdf"), 4: ("4-Busi-Eco.pdf", "4-Busi-Eco-ans.pdf")},
    "mtp202509s2": {3: ("3.-QA-Q_MTP_Sept_S2.pdf", "3.-QA-A_MTP_Sept_S2.pdf"), 4: ("4.-Eco-Q_MTP_Sept_S2.pdf", "4.-Eco-A_MTP_Sept_S2.pdf")},
    "mtp202505s1": {3: ("3-QA-2.pdf", "3-QA-ans-2.pdf"), 4: ("4-Busi-Eco-2.pdf", "4-Busi-Eco-ans-1.pdf")},
    "mtp202505s2": {3: ("3-QA-1_S2_May_25.pdf", "3-QA-ans-1_S2_May_25.pdf"), 4: ("4-Busi-Eco-1_S2_May_25.pdf", "4-Busi-eco-ans_S2_May_25.pdf")},
    "mtp202501s1": {3: ("3-QA-4.pdf", "3-QA-ans-4.pdf"), 4: ("4-Busi-Eco-3.pdf", "4-Busi-Eco-ans-2.pdf")},
    "mtp202501s2": {3: ("3-QA-3_MTP_jan_25_S2.pdf", "3-QA-ans-3_MTP_jan_25_S2.pdf"), 4: ("4-Busi-ECO_MTP_jan_25_S2.pdf", "4-Busi-ECO-ans_MTP_jan_25_S2.pdf")},
    "mtp202409s1": {3: ("3-QA-5.pdf", "3-QA-ans-5.pdf"), 4: ("4-Busi-Eco-5.pdf", "4-Busi-Eco-ans-4.pdf")},
    "mtp202409s2": {3: ("CA-Found-QA-Q_MTP-2-Sept-2024-Exam.pdf", "CA-Found-QA-A-MTP-2-Sept-2024-Exam.pdf"), 4: ("4-Busi-Eco-MTP-2-Sept-2024-Exam.pdf", "4-Busi-Eco-ans-MTP-2-Sept-2024-Exam.pdf")},
    "mtp202406s1": {3: ("3-QA-8.pdf", "3-QA-ans-8.pdf"), 4: ("4-Busi-Eco-8.pdf", "4-Busi-Eco-ans-7.pdf")},
    "mtp202406s2": {3: ("3-QA-MTP-2-June-2024-Exam.pdf", "3-QA-ans-MTP-2-June-2024-Exam.pdf"), 4: ("4-Busi-Eco-MTP-2-June-2024-Exam.pdf", "4-Busi-Eco-ans-MTP-2-June-2024-Exam.pdf")},
    "mtp202406s3": {3: ("3-QA-MTP-3-June-2024-Exam.pdf", "3-QA-ans-MTP-3-June-2024-Exam.pdf"), 4: ("4-Busi-Eco-MTP-3-June-2024-Exam.pdf", "4-Busi-Eco-ans-MTP-3-June-2024-Exam.pdf")},
}
ICAI = "https://resource.cdn.icai.org/"
RTP = {  # the answer key is on the last page of the same PDF
    "rtp202609": {3: ICAI + "92775bos-rtp-fnd-sep2026-p3.pdf", 4: ICAI + "92776bos-rtp-fnd-sep2026-p4.pdf"},
    "rtp202605": {3: ICAI + "91004bos-aps4251-fnd-p3.pdf", 4: ICAI + "91005bos-aps4251-fnd-p4.pdf"},
    "rtp202601": {3: ICAI + "88843bos-aps2791-p3.pdf", 4: ICAI + "88844bos-aps2791-p4.pdf"},
    "rtp202509": {3: ICAI + "86493bos-aps1065-rtp-fnd-sep2025-quantative-apti.pdf", 4: ICAI + "86494bos-aps1065-rtp-fnd-sep2025-bussiness-eco.pdf"},
    "rtp202505": {3: S + "F_QA_May_25_RTP.pdf", 4: S + "F_Eco_May_25_RTP.pdf"},
    "rtp202501": {3: S + "F_QA_Jan_25_RTP.pdf", 4: S + "F_Eco_Jan_25_RTP.pdf"},
    "rtp202409": {3: S + "F_QA_Sep_24_RTP.pdf", 4: S + "F_Eco_Sep_24_RTP.pdf"},
}


def jobs():
    """[(local name, url)] for every file."""
    for sid, papers in MTP.items():
        for p, (q, a) in papers.items():
            yield f"{sid}_p{p}_q.pdf", S + q
            yield f"{sid}_p{p}_a.pdf", S + a
    for sid, papers in RTP.items():
        for p, url in papers.items():
            yield f"{sid}_p{p}.pdf", url


def download():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, url in jobs():
        f = OUT / name
        if f.exists() and f.stat().st_size > 5000:
            continue
        subprocess.run(["curl", "-sL", "-A", "Mozilla/5.0", "--max-time", "120", "-o", str(f), url], check=False)
        ok = f.exists() and f.read_bytes()[:4] == b"%PDF"
        print(name, "ok" if ok else "FAILED", f.stat().st_size if f.exists() else 0)
        if not ok:
            f.unlink(missing_ok=True)


if __name__ == "__main__":
    if sys.argv[1:] == ["download"]:
        download()
