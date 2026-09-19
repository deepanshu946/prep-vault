"""Which option lines of an old TIFR paper are marked in the text layer (non-black colour or bold)?
Usage: python3 tools/tifr_marks.py <year>   Uses `pdftohtml -xml` font info. Prints marked option lines per page."""
import re, subprocess, sys
from collections import Counter

y = sys.argv[1]
xml = subprocess.run(["pdftohtml", "-xml", "-i", "-stdout", "-nodrm", f"sources/papers/tifr_GS{y}_bio.pdf"], capture_output=True, text=True).stdout
fonts = {m[1]: (m[2], m[3]) for m in re.finditer(r'<fontspec id="(\d+)"[^>]*size="(\d+)"[^>]*color="(#\w+)"', xml)}
bold = {m[1] for m in re.finditer(r'<fontspec id="(\d+)"[^>]*family="([^"]*)"', xml) if re.search(r"bold", m[2], re.I)}
page, rows = 0, []
for line in xml.splitlines():
    if line.startswith("<page "):
        page = int(re.search(r'number="(\d+)"', line)[1])
    m = re.match(r'<text top="(\d+)" left="(\d+)".*?font="(\d+)">(.*)</text>', line)
    if m:
        txt = re.sub(r"<[^>]+>", "", m[4]).strip()
        if re.match(r"^[a-dA-D][.)]\s", txt) or re.match(r"^\(?[a-dA-D]\)", txt):
            rows.append((page, int(m[1]), txt[:60], fonts.get(m[3], ("", "#000000"))[1], m[3] in bold))
cols = Counter(r[3] for r in rows)
print(y, "option lines:", len(rows), "colours:", dict(cols), "bold:", sum(r[4] for r in rows))
marked = [r for r in rows if r[3] not in ("#000000", "#000") or r[4]]
print("marked:", len(marked))
for r in marked[:6]:
    print("  ", r)
