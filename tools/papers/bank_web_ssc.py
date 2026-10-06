"""Question bank (web): SSC CGL / CHSL / CPO / GD / MTS (pool "ssc_cgl": reasoning, maths, English, GA, computer, statistics) and SSC JE (pool "ssc_je": + civil /
electrical / mechanical engineering). Sources: EduRev (SSC courses), Examveda (topic MCQs), IndiaBIX (topic MCQs). Non-PYQ only. Bulk build: tools/webbank.py.
Chapters from the source's own topic labels (tools/ssc_labels.py) and the embedding classifier; no LLM, no hand-written solutions (the source's explanation is kept).
Each question's exam_tags = the SSC exams whose syllabus has its chapter (tools/add_ssc.py), not the pool name."""
import sys; sys.path.insert(0, str(__import__("pathlib").Path(__file__).resolve().parent.parent))
from pathlib import Path
from webbank import REPO, write

for exam in ("ssc_cgl", "ssc_je"):
    for site in ("edurev", "examveda", "indiabix", "mcqmate"):
        if (REPO / "sources/web" / site / exam).exists():
            write(site, exam)
