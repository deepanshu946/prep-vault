"""Download the official IIT JAM papers and answer keys into sources/jam/<SUBJECT>/ and record them in manifest.jsonl.
Usage: python3 tools/jam_fetch_sources.py [PH CY ...]   (PDFs are git-ignored; the manifest is tracked; re-running skips existing files)
Papers: jam2026.iitb.ac.in archive (2012-2026). Keys: the organising IIT's site of that year (2016/2018 keys are appended to the archive paper)."""
import json, os, subprocess, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "sources", "jam")
BASE = "https://jam2026.iitb.ac.in/files/"
YEARS = {"PH": range(2012, 2026), "CY": range(2012, 2026), "MA": range(2012, 2026), "MS": range(2012, 2026),
         "GG": range(2012, 2026), "EN": range(2021, 2026)}  # BT is already on the site
MAN = os.path.join(ROOT, "manifest.jsonl")
WB = "http://web.archive.org/web/%sid_/"  # Wayback raw file
DRIVE = "https://drive.google.com/uc?export=download&id="
# JAM 2023 (IIT Guwahati) publishes Google-Drive links, page order BT CY EN GG MA MS PH; ids are (paper, key)
D23 = {"BT": ("1ajE91b-vsdSuCoqBcRnSmbv3ygRru7bZ", "1Rd8-Fss20wcCo3KRDFWXTUwj4JySCZYP"), "CY": ("1bnu2hgza8mZ396wKmK96PIXuZGpQqdWf", "1ZaKtCWDrmKROeeldjd5EVlTvbdlo5ATr"),
       "EN": ("1M3cHNFU6OU-wOv8qFGOtaQE_tuNZ3D_C", "1YSi-glVRtFqD82b0dbre8e358xawu0Zk"), "GG": ("13prQzjL0uFU2WBEfbCyIUc-X8hiA5uht", "1UKccDmK3GvxUrKfm38PVubDEko6kikuk"),
       "MA": ("1FhXyf0wsgGoZeTEZQf6ZHChB7OEWLrdi", "1SwGEKL2b7wTzThSYj6ch4CFdiRqawos_"), "MS": ("1nsyQ5L_B5CSQqIbPT30X1AEmUBOEJ39-", "1HfHE2jhJ5Yq4pq4tlLIvDjW4pTcsPMf7"),
       "PH": ("1NPms5_DYjVkTDyrQS_MFm4TOq87AEaQ_", "1YSnHtSh8wSU25FjZv0pXQFUMxnmM2SsQ")}


def key_url(c, y):
    if y == 2026: return BASE + f"{c}_AK.pdf", "jam2026.iitb.ac.in official final key"
    if y == 2025: return f"https://jam2025.iitd.ac.in/jam2025/{c}_FinalKey.pdf", "JAM 2025 official final key (jam2025.iitd.ac.in/masterqp.php)"
    if y == 2024: return WB % "2025" + f"https://jam.iitm.ac.in/jam24/syllabus/qp_download.php?name=Key{c}", "JAM 2024 official master key (IIT Madras), Wayback copy"
    if y == 2023: return DRIVE + D23[c][1], "JAM 2023 official key (IIT Guwahati page jam.iitg.ac.in/qp_ans_2023.html, Google Drive)"
    if y == 2022: return f"https://jam.iitr.ac.in/assets/AK2022/AnswerKey_{c}_JAM2022.pdf", "JAM 2022 official answer key (IIT Roorkee)"
    if y == 2021: return WB % "20220628071057" + f"https://jam.iisc.ac.in/uploads/userfiles/files/KEY{c}2021_17M.pdf", "JAM 2021 key of 17 Mar (IISc), Wayback copy"
    if y == 2020: return WB % "2021" + f"https://jam.iitk.ac.in/jampapers/2020/{c.lower()}_2020_key_final.pdf", "JAM 2020 final key (IIT Kanpur), Wayback copy"
    if y == 2019: return WB % "20190404071126" + f"http://jam.iitkgp.ac.in/jam2019/qp/{c}_key.pdf", "JAM 2019 final answer key (IIT Kharagpur), Wayback copy"
    return None, None


def fetch(url, dst):
    dst = os.path.join(ROOT, dst)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    is_pdf = lambda: os.path.exists(dst) and open(dst, "rb").read(5) == b"%PDF-"
    if not is_pdf():
        for wait in (0, 20, 60):  # Wayback rate-limits bursts
            subprocess.run(["sleep", str(wait)])
            subprocess.run(["curl", "-sL", "-m", "180", "-A", "Mozilla/5.0 Safari/605.1.15", "-o", dst, url])
            if is_pdf():
                break
        else:
            os.path.exists(dst) and os.remove(dst)
    return is_pdf()


if __name__ == "__main__":
    os.makedirs(ROOT, exist_ok=True)
    have = {json.loads(l)["file"] for l in open(MAN)} if os.path.exists(MAN) else set()
    man = open(MAN, "a")
    for c in (sys.argv[1:] or YEARS):
        jobs = [(BASE + f"{c}{y}.pdf", f"{c}/{c}{y}.pdf", "jam2026.iitb.ac.in official archive") for y in YEARS[c]]
        jobs += [(BASE + f"{c}_QP.pdf", f"{c}/{c}2026.pdf", "jam2026.iitb.ac.in official master paper")]
        for y in range(2019 if c != "EN" else 2021, 2027):
            u, note = key_url(c, y)
            if u: jobs.append((u, f"{c}/{c}{y}_key.pdf", note))
        jobs.append((BASE + f"syllabus_{c}.pdf", f"syllabus/{c}_syllabus_2026.pdf", "JAM 2026 official syllabus (jam2026.iitb.ac.in/Syllabus.html)"))
        jobs.append((BASE + "JAM2026_Admission_Brochure.pdf", "syllabus/JAM2026_Admission_Brochure.pdf", "JAM 2026 admission brochure (pattern, marking)"))
        for url, dst, note in jobs:
            ok = fetch(url, dst)
            print(dst, "OK" if ok else "BAD")
            if ok and dst not in have:
                man.write(json.dumps({"file": dst, "url": url, "official": True, "note": note}) + "\n")
