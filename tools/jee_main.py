"""JEE Main shift papers -> content/pyq/jee_main/<paper>.json + one cropped image per question.

Source: MathonGo's PYQ archive (one PDF per shift, Q1..Qn at a fixed left margin, answer key printed on the last page).
The maths is typeset glyphs, so questions cannot be text-extracted: every question is a crop of the page. Standard library + poppler only.

Manifest tools/jee_main_sources.json: {"<year>": [{"date": "2024-01-27", "shift": 1, "code": "Qe0X"}, ...]}
(`code` = the links.mathongo.com short link). PDFs are cached in sources/papers/jee_main/ (git-ignored) and re-downloaded if missing.
Usage from a year wrapper (tools/papers/jee_main_<year>.py):  build_year(2024)
"""
import itertools, json, re, struct, subprocess, tempfile, time, urllib.error, urllib.request, zlib
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
CONTENT = REPO / "content"
CACHE = REPO / "sources/papers/jee_main"
MANIFEST = REPO / "tools/jee_main_sources.json"
HOLDS = REPO / "tools/jee_subject_holds.json"
DPI = 130
PT = DPI / 72
PAGE_URL = "https://www.mathongo.com/iit-jee/jee-main-previous-year-question-paper"
MONTH = {"Jan": "Jan", "Feb": "Feb", "Mar": "Mar", "Apr": "Apr", "May": "May", "Jun": "Jun", "Jul": "Jul", "Aug": "Aug", "Sep": "Sep"}
SUBJECTS = [("phy", "Physics"), ("chem", "Chemistry"), ("math", "Mathematics")]

# words that give a subject away; used only to tell which block of questions is which subject
KEYWORDS = {
    "phy": "velocity acceleration force mass charge electric magnetic current resistance voltage capacitor capacitance lens wavelength frequency photon nucleus "
           "spring pendulum temperature heat potential momentum angular rod block wire coil inductor refractive sound oscillation kg joule watt ohm gravitational "
           "satellite orbit projectile friction incline circuit battery flux dielectric diffraction interference radioactive decay ray mirror".split(),
    "chem": "mol molar molarity reaction compound ion acid base oxidation orbital hybridisation hybridization alkene alkyne benzene aldehyde ketone complex ligand "
            "electrolysis enthalpy equilibrium concentration solution naoh hcl product organic isomer ph catalyst bond molecule atomic amine alcohol ester "
            "polymer salt precipitate electrode gibbs entropy kj boiling solubility crystal".split(),
    "math": "matrix determinant probability integral differential equation function triangle circle ellipse parabola hyperbola vector sequence series limit "
            "sin cos tan roots polynomial coordinate plane locus tangent normal permutation combination binomial dice sets relation domain range derivative "
            "eccentricity focus vertices variance mean median".split(),
}


# ---------------------------------------------------------------- scheme
def scheme(year, n_mcq, n_nat):
    """(marks, negative for MCQ, negative for NAT, attempt limit for NAT or None) per the NTA information bulletin of that year."""
    if year <= 2019 and n_nat == 0:  # 90 MCQ (30 per subject), 360 marks: +4 / -1 (CBSE bulletins 2015-18, NTA 2019)
        return 4, 1, 0, None
    if year == 2020 and n_nat == 5:  # 20 MCQ + 5 numerical per subject, 300 marks; numerical: +4, no negative (NTA bulletin Jan 2020 and Sep 2020)
        return 4, 1, 0, None
    if year == 2021 and n_nat == 10:  # 20 MCQ + 10 numerical (attempt any 5), 300 marks; numerical: +4, no negative (NTA bulletin 2021)
        return 4, 1, 0, 5
    if year >= 2025 and n_nat == 5:  # 20 MCQ + 5 numerical, all compulsory, negative marking in both sections
        return 4, 1, 1, None
    if 2022 <= year <= 2024 and n_nat == 10:  # 20 MCQ + 10 numerical, attempt any 5
        return 4, 1, 1, 5
    raise SystemExit(f"no marking scheme known for {year} with {n_mcq} MCQ + {n_nat} NAT per subject: check the NTA bulletin and add it")


# ---------------------------------------------------------------- pdf reading
def _run(*cmd):
    return subprocess.run(cmd, capture_output=True, check=True).stdout


def pdf_words(pdf):
    """[(page_no, x0, y0, x1, y1, text)] in PDF points, plus {page_no: (w, h)}."""
    xml = _run("pdftotext", "-bbox", str(pdf), "-").decode("utf8", "replace")
    words, size = [], {}
    for pi, pg in enumerate(re.split(r"<page ", xml)[1:], 1):
        size[pi] = (float(re.search(r'width="([\d.]+)"', pg).group(1)), float(re.search(r'height="([\d.]+)"', pg).group(1)))
        for a, b, c, d, t in re.findall(r'<word xMin="([\d.]+)" yMin="([\d.]+)" xMax="([\d.]+)" yMax="([\d.]+)">([^<]*)</word>', pg):
            words.append((pi, float(a), float(b), float(c), float(d), t.replace("&amp;", "&").replace("&lt;", "<").replace("&gt;", ">")))
    return words, size


def read_key(pdf, n_pages):
    """{n: raw answer string} from the 'ANSWER KEYS' page(s)."""
    text = ""
    for p in range(1, n_pages + 1):
        t = _run("pdftotext", "-f", str(p), "-l", str(p), "-layout", str(pdf), "-").decode("utf8", "replace")
        if "ANSWER KEYS" in t or text:
            text += t
    body = text.split("ANSWER KEYS", 1)[-1]
    key = {int(n): v.strip() for n, v in re.findall(r"(\d+)\.\s*\(([^)]*)\)", body)}
    # a long value can wrap: "25.   26. (1)  27. (3) ..." then "(10553.14)" alone on the next line = the answer of Q25 (2020 Sep 4 S1)
    pending = None
    for line in body.split("\n"):
        m = re.fullmatch(r"\s*\(([^)]*)\)\s*", line)
        if m and pending is not None and pending not in key:
            key[pending] = m.group(1).strip()
            pending = None
            continue
        bare = re.findall(r"(?<!\d)(\d+)\.(?=\s{2,}\d+\.\s*\(|\s*$)", line)
        pending = int(bare[-1]) if bare else None
    if not key:
        raise SystemExit(f"{pdf}: no answer key found")
    return key


def render_pages(pdf, pages, tmp, dpi=DPI):
    """{page: (w_px, h_px, rgb bytes)} rendered at `dpi` (PPM is trivial to read and crop with the standard library)."""
    out = {}
    for p in pages:
        base = Path(tmp) / f"p{p}"
        _run("pdftoppm", "-r", str(dpi), "-f", str(p), "-l", str(p), "-singlefile", str(pdf), str(base))
        raw = base.with_suffix(".ppm").read_bytes()
        m = re.match(rb"P6\s+(\d+)\s+(\d+)\s+255\s", raw)
        w, h = int(m.group(1)), int(m.group(2))
        out[p] = (w, h, raw[m.end():])
    return out


def content_bottom(page, top_px, limit_px=None):
    """First row below the last row that has real ink (the faint watermark stays above the threshold); nothing below limit_px counts."""
    w, h, rgb = page
    for y in range(min(h, limit_px or h) - 1, top_px, -1):
        row = rgb[y * w * 3:(y + 1) * w * 3]
        if min(row) < 150:
            return y + 1
    return top_px


# ---------------------------------------------------------------- image assembly
def crop_rows(page, y0, y1, x0, x1):
    w, h, rgb = page
    y0, y1 = max(0, y0), min(h, y1)
    return [rgb[(y * w + x0) * 3:(y * w + x1) * 3] for y in range(y0, y1)]


LEVELS = 8  # per colour channel: keeps text and the watermark clean and makes the PNGs about 3x smaller
_POSTER = bytes(round(round(v * (LEVELS - 1) / 255) * 255 / (LEVELS - 1)) for v in range(256))


def write_png(path, rows, width):
    raw = bytearray()
    for r in rows:
        raw += b"\x00" + r.translate(_POSTER)
    def chunk(t, d):
        return struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
    png = b"\x89PNG\r\n\x1a\n" + chunk(b"IHDR", struct.pack(">IIBBBBB", width, len(rows), 8, 2, 0, 0, 0)) + chunk(b"IDAT", zlib.compress(bytes(raw), 9)) + chunk(b"IEND", b"")
    Path(path).parent.mkdir(parents=True, exist_ok=True)
    Path(path).write_bytes(png)
    return len(png)


# ---------------------------------------------------------------- one paper
def download(code, dest):
    """links.mathongo.com/<code> -> 301 to a Google Drive file -> PDF. Few threads and retries: the hosts refuse bursts."""
    class NoRedir(urllib.request.HTTPRedirectHandler):
        def redirect_request(self, *a, **k):
            return None
    for attempt in range(4):
        try:
            try:
                urllib.request.build_opener(NoRedir).open(urllib.request.Request(f"https://links.mathongo.com/{code}", headers={"User-Agent": "Mozilla/5.0"}), timeout=25)
            except urllib.error.HTTPError as e:
                loc = e.headers.get("Location", "")
            fid = re.search(r"(?:id=|/d/)([\w-]+)", loc).group(1)
            data = urllib.request.urlopen(urllib.request.Request(
                f"https://drive.usercontent.google.com/download?id={fid}&export=download&confirm=t", headers={"User-Agent": "Mozilla/5.0"}), timeout=90).read()
            if data[:4] != b"%PDF":
                raise ValueError("not a pdf")
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_bytes(data)
            return
        except Exception as e:  # noqa: BLE001
            print(f"  download {code}: {e}; retry")
            time.sleep(3 * (attempt + 1))
    raise SystemExit(f"could not download {code}")


def classify(texts):
    """Assign subjects to blocks of question texts (paper order) by keyword score; returns subject ids in block order."""
    score = [[sum(t.count(k) for k in KEYWORDS[s] for t in [txt]) for s, _ in SUBJECTS] for txt in texts]
    best = max(itertools.permutations(range(3)), key=lambda perm: sum(score[b][perm[b]] for b in range(3)))
    return [SUBJECTS[best[b]][0] for b in range(3)], score


class SubjectUnverified(Exception):
    """The subject blocks of a paper could not be established by every independent signal: the paper must not be written as finished."""


def structure(year, n_q):
    """(MCQs, numericals) per subject; the printed question count must be the one that year's bulletin prescribes."""
    per = n_q // 3
    if n_q % 3 == 0 and ((year <= 2019 and per == 30) or (year == 2020 and per == 25) or (2021 <= year <= 2024 and per == 30) or (year >= 2025 and per == 25)):
        return (per, 0) if year <= 2019 else (20, per - 20)
    raise SystemExit(f"{year}: {n_q} questions does not fit the bulletin structure (3 x 30 MCQ up to 2019, 3 x 25 in 2020, 3 x 30 in 2021-24, 3 x 25 from 2025)")


def _tokens(text):
    return [t[:-1] if t.endswith("s") and len(t) > 3 else t for t in re.findall(r"[a-z]+", text.lower())]


def _best(score):
    """(best permutation of subjects over the three blocks, its total, the runner-up total)."""
    tot = sorted(((sum(score[b][perm[b]] for b in range(3)), perm) for perm in itertools.permutations(range(3))), reverse=True)
    return tot[0][1], tot[0][0], tot[1][0]


def verify_subjects(slug, texts, blocks):
    """Subject of each block from three keyword signals that must all agree: (1) the substring classifier, (2) whole-word scores, (3) the per-question majority
    inside each block. MathonGo PDFs print no subject headers, so structure (block sizes) and the boundary images are checked separately.
    Returns (subject ids in block order, evidence); raises SubjectUnverified on any disagreement."""
    block_text = [" ".join(texts[a:a + nm + nn]) for a, nm, nn in blocks]
    det1, score1 = classify(block_text)
    kw = {s: {w[:-1] if w.endswith("s") and len(w) > 3 else w for w in KEYWORDS[s]} for s, _ in SUBJECTS}
    score2 = [[sum(1 for t in _tokens(bt) if t in kw[s]) for s, _ in SUBJECTS] for bt in block_text]
    perm2, top, second = _best(score2)
    det2 = [SUBJECTS[perm2[b]][0] for b in range(3)]
    det3, shares = [], []
    for a, nm, nn in blocks:
        votes = {s: 0 for s, _ in SUBJECTS}
        for t in texts[a:a + nm + nn]:
            sc = {s: sum(1 for x in _tokens(t) if x in kw[s]) for s, _ in SUBJECTS}
            m = max(sc.values())
            if m and list(sc.values()).count(m) == 1:
                votes[max(sc, key=sc.get)] += 1
        win = max(votes, key=votes.get)
        det3.append(win)
        shares.append({"votes": votes, "share": round(votes[win] / max(1, sum(votes.values())), 2)})
    ev = {"substring_classifier": det1, "word_classifier": det2, "per_question_majority": det3, "word_scores": score2, "majority_votes": shares, "margin": [top, second]}
    # per-question outliers: the block's subject has no keyword in the question while another subject has strong evidence (a misplaced question)
    sus = []
    for (a, nm, nn), subj_id in zip(blocks, det1):
        for j in range(nm + nn):
            sc = {sid: sum(1 for x in _tokens(texts[a + j]) if x in kw[sid]) for sid, _ in SUBJECTS}
            other = max((v, k) for k, v in sc.items() if k != subj_id)
            if (other[0] >= 2 and sc[subj_id] == 0) or (other[0] >= 4 and other[0] >= 3 * sc[subj_id]):
                sus.append({"q": a + j + 1, "block_subject": subj_id, "looks_like": other[1], "scores": sc})
    ev["suspect_questions"] = sus
    if not (det1 == det2 == det3) or len(set(det1)) != 3 or top < 1.3 * second or any(s["share"] < 0.5 for s in shares):
        raise SubjectUnverified(f"{slug}: subject signals disagree or are weak: {ev}")
    return det1, ev


def build_paper(year, date, shift, code, file=None):
    """`file`: PDF path relative to sources/jee/ (local mode: nothing is downloaded); otherwise the MathonGo short link `code` is fetched into the cache."""
    slug = f"{date.replace('-', '')}s{shift}"
    day = f"{int(date[8:])} {['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][int(date[5:7]) - 1]}"
    if int(year) <= 2018:  # 2015-2018: one paper per day, pen-and-paper ("Offline", file without "Online") or computer-based ("Online"); 2018-04-15 had two online shifts
        label = f"{day} · " + ("Online" if "Online" in (file or "") else "Offline") + (f" · Shift {shift}" if date == "2018-04-15" else "")
    else:
        label = f"{day} · Shift {shift}"
    pdf = REPO / "sources/jee" / file if file else CACHE / f"{slug}.pdf"
    if not pdf.exists():
        if file:
            raise SystemExit(f"{slug}: local source {pdf} is missing (python3 tools/jee_fetch_sources.py)")
        download(code, pdf)
    words, size = pdf_words(pdf)
    key = read_key(pdf, len(size))
    cand = [(w[0], int(w[5][1:].rstrip(".")), w[2], w[1]) for w in words if re.fullmatch(r"Q\d+\.?", w[5]) and 15 < w[1] < 130]  # (page, n, y, x)
    # the question numbers sit at one left margin (37pt in most PDFs, 78pt in some): keep the candidates at the most common x
    mode_x = max(set(round(c[3]) for c in cand), key=lambda x: sum(1 for c in cand if abs(c[3] - x) < 4), default=0)
    marks = [c for c in cand if abs(c[3] - mode_x) < 4]
    marks.sort(key=lambda m: (m[0], m[2]))  # by position: some PDFs list the words out of reading order
    nums = [m[1] for m in marks]
    if nums != list(range(1, len(nums) + 1)) or sorted(key) != nums:
        raise SystemExit(f"{slug}: question markers {nums[:3]}..{nums[-3:]} ({len(nums)}) do not match key ({len(key)})")
    last_q_page = marks[-1][0]
    first_marker_y = marks[0][2]
    head = max((w[4] for w in words if w[0] == 1 and w[2] < first_marker_y - 5), default=0)
    top_pt = head + 3  # header text bottom
    with tempfile.TemporaryDirectory() as tmp:
        pages = render_pages(pdf, range(1, len(size) + 1), tmp)
    # content bottom of each question page
    top_px = int(top_pt * PT)
    # some PDFs carry a promo line at the foot of every page (2024: "Join the Most Relevant Test Series...", y ~ 805pt); it must not enter a crop
    footer = min((w[2] for w in words if w[2] > 790), default=size[1][1] + 2)
    limit_px = int((footer - 2) * PT)
    bottom = {p: content_bottom(pages[p], top_px, limit_px) for p in range(1, last_q_page + 1)}
    # the key page follows the last question page; make sure Q_last does not run into it
    margin = min(m[3] for m in marks) - 6  # the question numbers sit at the left margin (it differs a little between PDFs)
    x0 = int(margin * PT)
    x1 = int((size[1][0] - margin) * PT)
    pad = int(3 * PT)
    imgdir = CONTENT / "img/jee_main" / slug
    for old in imgdir.glob("q*.png") if imgdir.exists() else []:
        old.unlink()
    qs, texts = [], []
    for i, (pg, n, y, _x) in enumerate(marks):
        nxt = marks[i + 1] if i + 1 < len(marks) else None
        segs = []  # (page, y0_px, y1_px)
        y0 = int(y * PT) - pad
        if nxt is None:
            segs = [(pg, y0, bottom[pg])]
        elif nxt[0] == pg:
            segs = [(pg, y0, int(nxt[2] * PT) - pad)]
        else:
            segs = [(pg, y0, bottom[pg])]
            for mid in range(pg + 1, nxt[0]):
                segs.append((mid, top_px, bottom[mid]))
            if nxt[2] - top_pt > 20:  # the next question starts well below the header, so this one continues on that page
                segs.append((nxt[0], top_px, int(nxt[2] * PT) - pad))
        rows = [r for p, a, b in segs for r in crop_rows(pages[p], a, b, x0, x1)]
        size_b = write_png(imgdir / f"q{n:02d}.png", rows, x1 - x0)
        if size_b > 200_000:
            raise SystemExit(f"{slug} q{n}: image {size_b // 1000} KB (limit 200 KB)")
        # words inside the question, for type detection and subject classification
        inq = [w[5] for w in words if any(w[0] == p and a <= w[2] * PT and w[4] * PT <= b + pad for p, a, b in segs)]
        texts.append(" ".join(inq).lower())
        qs.append({"n": n, "text": inq})
    # ---- types and sections
    def is_mcq(q):
        t = q["text"]
        return any(w.startswith("(1)") for w in t) and any(w.startswith("(4)") for w in t)
    # Every paper from 2020 on has 3 subjects x (20 MCQ, then the numericals). Structure comes from that and the question count;
    # the printed "(1)..(4)" options are only a cross-check (a numerical stem can contain such text), and an MCQ key must be 1-4.
    n_mcq, n_nat = structure(year, len(qs))
    per_subject = n_mcq + n_nat
    blocks = [(b * per_subject, n_mcq, n_nat) for b in range(3)]
    for a, nm, nn in blocks:
        for j in range(nm + nn):
            q = qs[a + j]
            if (j < nm) != is_mcq(q):
                print(f"  note {slug} q{a + j + 1}: options {'not found' if j < nm else 'text found'} in the question text; kept as {'MCQ' if j < nm else 'numerical'} by position")
            if j < nm and re.fullmatch(r"\d+", key[q["n"]]) and key[q["n"]] not in ("1", "2", "3", "4"):
                raise SystemExit(f"{slug} q{q['n']}: MCQ key '{key[q['n']]}' is not 1-4")
    subj, evidence = verify_subjects(slug, texts, blocks)
    holds = json.loads(HOLDS.read_text()) if HOLDS.exists() else {}  # papers held back after a look at their images (tools/jee_subject_holds.json)
    if slug in holds:
        raise SubjectUnverified(f"{slug}: held: {holds[slug]}")
    marks_, neg_m, neg_n, limit = scheme(year, n_mcq, n_nat)
    sections, out = [], []
    names = dict(SUBJECTS)
    for (a, nm, nn), s in zip(blocks, subj):
        sections.append({"id": f"{s}-a", "name": f"{names[s]} · Section A", "group": names[s], "type": "mcq"})
        if nn:
            sec_b = {"id": f"{s}-b", "name": f"{names[s]} · Section B", "group": names[s], "type": "nat"}
            if limit:
                sec_b["attempt_limit"] = limit
            sections.append(sec_b)
        for j in range(nm + nn):
            n = a + j + 1
            mcq = j < nm
            raw = key[n]
            q = {"id": f"jee_main-{slug}-q{n:02d}", "number": n, "section": f"{s}-{'a' if mcq else 'b'}", "subject": s, "chapter": "jee-unsorted", "subtopic": "all",
                 "type": "mcq" if mcq else "nat", "marks": marks_, "negative": neg_m if mcq else neg_n,
                 "stem": f"![Q{n}](img/jee_main/{slug}/q{n:02d}.png)", "images": [], "reviewed": False, "verification": "official_key"}
            if mcq:
                q["options"] = ["", "", "", ""]
            try:
                v = float(raw)
                if mcq and v not in (1, 2, 3, 4):
                    raise ValueError
                q["answer"] = int(v) - 1 if mcq else (int(v) if v == int(v) else v)
                q["verified"] = True
            except ValueError:
                q["answer"], q["dropped"], q["flag"] = None, True, f"Key printed as '{raw}': check against the NTA final key."
            out.append(q)
    meta = {"source": f"JEE Main {year} · {label}", "exam": "jee_main", "year": year, "paper": slug, "label": label, "date": date,
            "duration_min": 180, "total_marks": marks_ * 3 * (n_mcq + (limit or n_nat)), "interface": "jee", "option_labels": "1234", "practice": False,
            "source_url": f"https://links.mathongo.com/{code}", "key_url": PAGE_URL,
            "license": "Question paper: National Testing Agency (JEE Main). Copy of the shift paper from the MathonGo PYQ archive; answer key as printed there (not yet checked against the NTA final key).",
            "sections": sections, "negative_fraction": {}}
    path = CONTENT / "pyq/jee_main" / f"{slug}.json"
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps({"meta": meta, "questions": out}, indent=1, ensure_ascii=False))
    evidence["blocks"] = {s: [a + 1, a + nm + nn] for (a, nm, nn), s in zip(blocks, subj)}
    return slug, path, meta, evidence


def register(year, slugs, builder, license, paper_url=PAGE_URL, key_url=PAGE_URL):
    reg_path = CONTENT / "sources.json"
    reg = json.loads(reg_path.read_text())
    reg[f"jee_main_{year}"] = {"kind": "pyq", "exam": "jee_main", "year": year, "name": f"JEE Main {year} (all shifts)", "paper_url": paper_url, "key_url": key_url,
                               "license": license, "builder": builder, "files": [f"pyq/jee_main/{s}.json" for s in slugs], "status": "live"}
    reg_path.write_text(json.dumps(reg, indent=1, ensure_ascii=False) + "\n")


LICENSE = {"mathongo": "Question papers: National Testing Agency. Copies from the MathonGo PYQ archive; answer keys as printed there.",
           "nta": "Question papers and final answer keys: National Testing Agency (JEE Main). Questions cropped from the NTA PDFs.",
           "nta_response": "Question papers and final answer keys: National Testing Agency (JEE Main). Question images from NTA candidate response sheets (candidate details and responses not used)."}


EVIDENCE = REPO / "reports/jee_2015_2023_subjects.json"


def save_evidence(slug, ev):
    """paper -> subject block ranges and the signals behind them (audit trail; `null` = not verified)."""
    d = json.loads(EVIDENCE.read_text()) if EVIDENCE.exists() else {}
    d[slug] = ev
    EVIDENCE.parent.mkdir(exist_ok=True)
    EVIDENCE.write_text(json.dumps(dict(sorted(d.items())), indent=1, ensure_ascii=False) + "\n")


def build_year(year, only=None, resume=False):
    """Build every shift of a year listed in the manifest. An entry is a MathonGo shift ({date, shift, code[, file]}) or an NTA one ({date, shift, src: nta, url, key_url}).
    `file` (path under sources/jee/) = local mode: nothing is downloaded. resume=True keeps papers already written. A paper whose subjects cannot be verified is
    not written; its reason is recorded in the subject evidence file and returned in `skipped`."""
    import jee_nta
    shifts = json.loads(MANIFEST.read_text())[str(year)]
    slugs, srcs, skipped = [], set(), []
    for s in shifts:
        if only and f"{s['date']}:{s['shift']}" not in only:
            continue
        src = s.get("src", "mathongo")
        srcs.add(src)
        want = f"{s['date'].replace('-', '')}s{s['shift']}"
        if resume and (CONTENT / "pyq/jee_main" / f"{want}.json").exists():
            slugs.append(want)
            continue
        try:
            res = jee_nta.build_paper(year, s) if src in ("nta", "nta_response") else build_paper(year, s["date"], s["shift"], s["code"], s.get("file"))
        except (SubjectUnverified, SystemExit) as e:  # a paper that fails a check is not written; the reason is recorded and the batch goes on
            status = "subject_unverified" if isinstance(e, SubjectUnverified) else "build_failed"
            print(f"SKIPPED {want} ({status}): {e}")
            save_evidence(want, {"status": status, "reason": str(e)})
            skipped.append(want)
            continue
        slug, path, meta = res[:3]
        if len(res) > 3 and res[3]:
            save_evidence(slug, {"status": "ok", **res[3]})
        print(f"{slug}: {len(json.loads(path.read_text())['questions'])} questions")
        slugs.append(slug)
    if not only:
        lic = " ".join(LICENSE[x] for x in sorted(srcs))
        nta_only = srcs <= {"nta", "nta_response"}  # NTA-sourced years point at the NTA site, never at a candidate's response sheet
        register(year, slugs, f"tools/papers/jee_main_{year}.py", lic, *(["https://jeemain.nta.nic.in/"] * 2 if nta_only else []))
    return slugs, skipped
