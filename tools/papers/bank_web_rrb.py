"""Question bank (web): Railway exams (RRB NTPC, Group D, ALP, JE, Technician, RPF Constable, RPF SI) from EduRev General Science, General Awareness, and Railway courses. Non-PYQ only. Bulk build: tools/webbank.py.
Each question's exam_tags = the Railway exams whose syllabus contains its tagged chapter (never unlocks SSC)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
from webbank import REPO, write  # noqa: E402

if (REPO / "sources/web/edurev/rrb_ntpc").exists():
    write("edurev", "rrb_ntpc")
