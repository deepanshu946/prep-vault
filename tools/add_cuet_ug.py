#!/usr/bin/env python3
"""Add CUET UG to content/taxonomy.json (idempotent) from the official NTA CUET (UG) 2026 syllabus.

sources/syllabus/cuet_ug/<code>.txt are `pdftotext -layout` copies of the NTA subject syllabi (cuet.nta.nic.in/cuetug-2026-syllabus/).
Each subject becomes a taxonomy subject `cu-<id>`; its units are the chapters, the bullets/sentences under a unit are its subtopics
(NTA's own wording, trimmed). Subjects whose PDF has no "Unit" headings use the explicit UNITS list below (still NTA's own headings).
    python3 tools/add_cuet_ug.py
"""
import json, re
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
SRC = REPO / "sources/syllabus/cuet_ug"
TAXO = REPO / "content/taxonomy.json"
# code -> (subject id, subject name)
SUBJECTS = {"322": ("cu-phy", "Physics"), "306": ("cu-chem", "Chemistry"), "319": ("cu-math", "Mathematics"),
            "304": ("cu-bio", "Biology"), "301": ("cu-acc", "Accountancy"), "305": ("cu-bst", "Business Studies"),
            "309": ("cu-econ", "Economics"), "314": ("cu-hist", "History"), "313": ("cu-geo", "Geography"),
            "323": ("cu-pols", "Political Science"), "324": ("cu-psy", "Psychology"), "326": ("cu-soc", "Sociology"),
            "308": ("cu-cs", "Computer Science"), "101": ("cu-eng", "English"), "501": ("cu-gt", "General Test"),
            "302": ("cu-agri", "Agriculture"), "315": ("cu-home", "Home Science")}
UNIT = re.compile(r"^\s*UNIT\s*[-–:]?\s*([IVXLC]+|\d+)\s*[:.\-–]?\s*(.+)$", re.I)
BULLET = re.compile(r"^\s*[●•➢▪o○◦\-–]\s+|^\s*\(?[ivx]+\)\s+|^\s*\d+\.\s+")
FOOT = re.compile(r"\d+\s*\|\s*P\s*a\s*g\s*e|^\s*Page\s*\d+", re.I)


def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:48].strip("-")


def head(s):
    """First clause of a bullet: NTA's own words up to the first : ; . or comma-list, at most 8 words."""
    if "¦" in s:  # short numbered item ('1. Relations and Functions'): the item itself is the subtopic
        s = s.split("¦")[0]
    s = re.sub(r"\s+", " ", s).strip(" -–•●:;.,")
    s = re.split(r"[:;.]|\s[-–]\s", s)[0]
    w = s.split()
    return " ".join(w[:8]).strip(" ,")


def units(text, numcolon=False):
    """[(unit title, [subtopic names])] from 'Unit N: Title' headings (CS: '1: Title'); prose units split on commas."""
    out, cur = [], None
    for ln in re.sub(r"[\uf000-\uf0ff]", "", text).splitlines():
        if FOOT.search(ln) or not ln.strip():
            continue
        m = UNIT.match(ln) or (re.match(r"^\s*(\d+)\s*:\s+(\S.+)$", ln) if numcolon else None)
        if m and len(m[2]) > 3:
            title = m[2].strip(" .:")
            title = re.sub(r"(?<=[A-Z])AND\b", " AND", title.replace("DIMENSIONALGEOMETRY", "DIMENSIONAL GEOMETRY")).title() if title.isupper() else title
            cur = [title, [], []]
            out.append(cur)
            continue
        if cur is None:
            continue
        if re.match(r"^\s*(Section\b|Unit\b)", ln, re.I) is None and BULLET.match(ln):
            b = BULLET.sub("", ln, count=1)
            cur[1].append(b.strip() + " ¦" if re.match(r"^\s*\d+\.\s", ln) and len(b.strip()) < 45 else b)
        elif cur[1] and not BULLET.match(ln) and ln.startswith("  "):
            cur[1][-1] += " " + ln.strip()  # wrapped bullet line
        else:
            cur[2].append(ln.strip())
    res = []
    for t, subs, prose in out:
        if not subs:  # prose unit: first distinct comma/semicolon phrases
            subs = [x for x in re.split(r"[,;]", " ".join(prose)) if len(x.strip()) >= 4][:14]
        res.append((t, subs))
    return res


# subjects without 'Unit N:' headings: explicit NTA headings
EXPLICIT = {
    "314": [(f"Theme {r}: {n}", [n]) for r, n in [
        ("I", "Harappan Civilisation and Archaeology"), ("II", "Political and Economic Systems in Early States: Inscriptional Evidences"),
        ("III", "Social Histories of Early Societies: Mahabharata"), ("IV", "History of Buddhism and Jainism: Cultural Developments"),
        ("V", "Medieval Society through Travellers Accounts"), ("VI", "Religious History: Bhakti-Sufi Traditions"),
        ("VII", "Vijayanagara Empire: Politics, Economy and Architecture"), ("VIII", "The Mughal Empire and Agrarian Society"),
        ("IX", "Colonialism and Rural Society: Evidence from Official Reports"), ("X", "Revolt of 1857: Patterns and Representations"),
        ("XI", "Mahatma Gandhi and National Movements"), ("XII", "The Making of the Constitution")]],
    "501": [("General Knowledge and Current Affairs", ["General Knowledge", "Current Affairs"]),
            ("General Mental Ability and Numerical Ability", ["General Mental Ability", "Numerical Ability"]),
            ("Quantitative Reasoning", ["Arithmetic", "Algebra", "Geometry", "Mensuration", "Statistics"]),
            ("Logical and Analytical Reasoning", ["Logical Reasoning", "Analytical Reasoning"]),
            ("General Science and Environment Literacy", ["General Science", "Environment Literacy"])],
    "101": [("Reading Comprehension", ["Factual passages", "Narrative passages", "Literary passages"]),
            ("Verbal Ability", ["Rearranging the parts", "Match the following", "Choosing the correct word", "Synonyms and antonyms"])],
}


def pols(text):
    """'N. Title: description' numbered course contents."""
    return [(m[2].strip(), [m[2].strip()]) for m in re.finditer(r"^\s*(\d+)\.\s+([^:\n]{4,70}):", text, re.M)]


def build():
    T = json.loads(TAXO.read_text())
    secs = []
    have = {s["id"]: s for s in T["subjects"]}
    for code, (sid, name) in SUBJECTS.items():
        text = (SRC / f"{code}.txt").read_text()
        us = EXPLICIT.get(code) or (pols(text) if code == "323" else units(text, code == "308"))
        if code in ("319", "308"):  # Section B1/B2 only (the domain syllabus proper; A1/A are the shared applied/general parts)
            pass
        chapters, seen = [], set()
        for title, subs in us:
            cid = slug(re.sub(r"^(Theme\s+[IVX]+:\s*)", "", title))
            if not cid or cid in seen:
                continue
            seen.add(cid)
            st, used = {}, set()
            for s in subs:
                h = head(s)
                k = slug(h)
                if len(h) >= 4 and k and k not in used:
                    used.add(k)
                    st[k] = h[:1].upper() + h[1:]
            chapters.append({"id": cid, "name": re.sub(r"\s+", " ", title).strip(), "exams": ["cuet_ug"], "subtopics": st or {"general": "General"}})
        sub = {"id": sid, "name": name, "chapters": chapters}
        if sid in have:
            have[sid].update(sub)
        else:
            T["subjects"].append(sub)
        secs.append({"id": sid.removeprefix("cu-"), "name": name, "chapters": [f"{sid}/{c['id']}" for c in chapters]})
        print(sid, len(chapters), sum(len(c["subtopics"]) for c in chapters))
    T["exams"]["cuet_ug"] = "CUET UG"
    T["exam_syllabus"]["cuet_ug"] = {"short": "CUET UG", "source": "NTA CUET (UG) 2026 subject syllabi, cuet.nta.nic.in/cuetug-2026-syllabus/ (units = chapters)", "sections": secs}
    TAXO.write_text(json.dumps(T, indent=1, ensure_ascii=False) + "\n")
    subjects_files()


def subjects_files():
    """sources/web/<site>/cuet_ug.subjects.json {page id: subject} for sites whose pages carry the subject in their breadcrumb (StudiesToday:
    'CUET › Chemistry'). Subjects NTA no longer lists (Entrepreneurship, Legal Studies) have no entry, so those pages are not published."""
    by_name = {name: sid for sid, name in SUBJECTS.values()}
    for site in ("studiestoday",):
        d = REPO / "sources/web" / site / "cuet_ug"
        out = {}
        for f in sorted(d.glob("*.json")) if d.exists() else []:
            sid = by_name.get(json.loads(f.read_text())["course"].rsplit("› ", 1)[-1])
            if sid:
                out[f.stem] = sid
        (REPO / "sources/web" / site / "cuet_ug.subjects.json").write_text(json.dumps(out))
        print(site, len(out), "pages mapped")


if __name__ == "__main__":
    build()
