"""Question bank (web): civil-services / defence exams: UPSC CSE (pool "upsc_cse": UPSC-level GS + CSAT), UPPSC PCS, UPSC ESE (Stage-I Paper I + civil / mechanical / electrical / electronics),
CDS, NDA, CAPF (AC) Paper I, AFCAT (+ EKT). Sources: EduRev (exam courses and subject / book tests), Examveda, IndiaBIX, Anantam IAS. Non-PYQ only. Bulk build: tools/webbank.py.
Chapters from the source's own topic labels (tools/defence_labels.py) and the embedding classifier; no LLM, no generated solutions (the source's explanation is kept, as asked).
Each question's exam_tags = the exams of its chapter that share the pool's difficulty tier (tools/webbank.py DEFENCE_SHARE, chapters in tools/add_defence.py).
    python3 tools/papers/bank_web_defence.py [pool ...]
"""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from webbank import REPO, DEFENCE, write

pools = sys.argv[1:] or sorted(DEFENCE)
for exam in pools:
    for site in ("edurev", "examveda", "indiabix", "mcqmate", "anantam", "iasbaba"):
        if (REPO / "sources/web" / site / exam).exists():
            write(site, exam)
