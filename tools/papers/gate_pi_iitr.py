"""Build official GATE Production & Industrial Engineering (PI) PYQ papers from IITR/IITG PDFs.
Run: python3 tools/papers/gate_pi_iitr.py
"""
import json, re, sys
from pathlib import Path
import pymupdf

REPO = Path(__file__).resolve().parents[2]
sys.path[:0] = [str(REPO / "tools"), str(REPO / "tools" / "ingest")]
from paperlib import gate_key, draft_text, write_paper  # noqa: E402
from tag import Tagger  # noqa: E402

SRC = REPO / "sources" / "gate_pi"
IMG_ROOT = REPO / "content" / "img" / "gate_pi"

PAPERS = [
    (2022, "2022.pdf", "2022.pdf",
     "https://gate2025.iitr.ac.in/doc/download/2022/pi_2022.pdf",
     "https://gate2025.iitr.ac.in/doc/download/2022/pi_2022.pdf"),
    (2023, "2023.pdf", "2023_key.pdf",
     "https://gate2025.iitr.ac.in/doc/download/2023/pi_2023.pdf",
     "https://gate.iitk.ac.in/GATE2023/doc/papers/2023/ANS/PI_ANS_GATE2023.pdf"),
    (2024, "2024_qp.pdf", "2024_key.pdf",
     "https://gate2025.iitr.ac.in/doc/download/2024/PI24S1.pdf",
     "https://gate2025.iitr.ac.in/doc/download/2024/PIFinalAnswerKey.pdf"),
    (2025, "2025_qp.pdf", "2025_key.pdf",
     "https://gate2025.iitr.ac.in/doc/2025/2025_QP/PI.pdf",
     "https://gate2025.iitr.ac.in/doc/2025/2025_Key/PI_Keys.pdf"),
    (2026, "2026_qp.pdf", "2026_key.pdf",
     "https://gate2026.iitg.ac.in/doc/download/2026/QPs/PI.pdf",
     "https://gate2026.iitg.ac.in/doc/download/2026/Keys/PI_Keys.pdf"),
]

PUA = {
    "\uf020": " ", "\uf028": "(", "\uf029": ")", "\uf02b": "+", "\uf02d": "−",
    "\uf02f": "/", "\uf030": "0", "\uf031": "1", "\uf032": "2", "\uf033": "3",
    "\uf034": "4", "\uf035": "5", "\uf036": "6", "\uf037": "7", "\uf038": "8",
    "\uf039": "9", "\uf03d": "=", "\uf044": "Δ", "\uf061": "α", "\uf062": "β",
    "\uf067": "γ", "\uf064": "δ", "\uf06c": "λ", "\uf06d": "μ", "\uf070": "π",
    "\uf073": "σ", "\uf0ae": "→", "\uf0b0": "°", "\uf0b1": "±", "\uf0b4": "×",
}


def clean(s):
    for k, v in PUA.items():
        s = s.replace(k, v)
    s = re.sub(r"[\uf000-\uf8ff]", " ", s)
    s = re.sub(r"\s*Page \d+ of \d+\s*", " ", s)
    s = re.sub(r"\s*Organizing Institute:.*?(?=Q\.\d+|$)", " ", s)
    return re.sub(r"\s+", " ", s).strip()


def crop_question(doc, qnum, dst_path):
    """Find Q.<qnum> in PDF and render a tight crop (under 200 KB) covering the question & its diagram/options."""
    pats = [f"Q.{qnum}", f"Q. {qnum}"]
    for page in doc:
        hits = []
        for pat in pats:
            for r in page.search_for(pat):
                if r.x0 < 120:
                    hits.append(r)
        if not hits:
            continue
        y0 = max(25, hits[0].y0 - 8)
        # Find next question on the same page
        y1 = page.rect.height - 45
        for nxt in range(qnum + 1, qnum + 4):
            for npat in (f"Q.{nxt}", f"Q. {nxt}"):
                for nr in page.search_for(npat):
                    if nr.x0 < 120 and nr.y0 > hits[0].y0 + 20:
                        y1 = min(y1, nr.y0 - 6)
        clip = pymupdf.Rect(30, y0, page.rect.width - 30, max(y0 + 60, y1))
        pix = page.get_pixmap(dpi=130, clip=clip)
        dst_path.parent.mkdir(parents=True, exist_ok=True)
        pix.save(str(dst_path))
        if dst_path.stat().st_size > 195 * 1024:
            pix = page.get_pixmap(dpi=95, clip=clip)
            pix.save(str(dst_path))
        return True
    return False


def build_all():
    tg = Tagger("gate_pi")
    for yr, qp, kp, purl, kurl in PAPERS:
        pdf_q = SRC / qp
        pdf_k = SRC / kp
        key = gate_key(pdf_k, total=65)
        dr = draft_text(pdf_q)
        doc = pymupdf.open(str(pdf_q))
        img_dir = IMG_ROOT / str(yr)

        rows = []
        for n in range(1, 66):
            typ, sec, ans, marks = key[n]
            q = dr[n]
            stem = clean(q["stem"])
            opts = [clean(o) for o in q["options"]] if typ != "nat" else None
            need_img = (
                (typ != "nat" and (not opts or len(opts) != 4))
                or bool(re.search(r"\b(figure|diagram|graph|shown|following|below|table)\b", stem, re.I))
            )
            imgs = []
            if need_img:
                fn = f"q{n:02d}.png"
                if crop_question(doc, n, img_dir / fn):
                    imgs = [fn]
            if typ != "nat" and (not opts or len(opts) != 4):
                opts = ["(A)", "(B)", "(C)", "(D)"]

            hint = "apt" if sec == "GA" else "pi"
            tr = tg.tag(stem, opts or [], subject=hint)
            tag = tr.tag or (tr.top[0][0] if tr.top else f"{hint}/gate_pi-unsorted/general")
            if imgs:
                rows.append((n, tag, stem, opts, "", imgs))
            else:
                rows.append((n, tag, stem, opts, ""))

        meta = {
            "source": f"GATE {yr} Production and Industrial Engineering (PI)",
            "exam": "gate_pi",
            "year": yr,
            "duration_min": 180,
            "total_marks": 100,
            "source_url": purl,
            "key_url": kurl,
            "license": f"Official question paper and answer key (GATE {yr}), reproduced for education",
            "sections": [
                {"id": "GA", "name": "General Aptitude (GA)", "optional": False},
                {"id": "PI", "name": "Production & Industrial Engineering (PI)", "optional": False},
            ],
            "negative_fraction": {"mcq": 1 / 3, "msq": 0, "nat": 0},
            "msq_scoring": "all-or-nothing",
        }
        keys = {n: v[2] for n, v in key.items()}
        out = write_paper(
            "gate_pi", yr, meta, rows, keys,
            marks_of=lambda n: key[n][3],
            section_of=lambda n: key[n][1],
            type_of=lambda n: key[n][0],
            img=f"img/gate_pi/{yr}/",
            draft=dr,
        )
        print(f"Built {out} ({len(rows)} Qs)")


if __name__ == "__main__":
    build_all()
