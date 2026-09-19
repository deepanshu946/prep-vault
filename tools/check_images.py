"""Check question images: every referenced image exists, every image file is used, no blank/tiny crops,
and questions whose text points at a figure actually have one. Exit 1 on errors.

python3 tools/check_images.py            # all content
Figure-word hits without an image are listed as warnings (tables written as markdown are fine).
"""
import json, re, struct, sys, zlib
from pathlib import Path

CONTENT = Path(__file__).resolve().parent.parent / "content"
FIG = re.compile(r"(?i)\b(shown (below|above|here)|given below|figure|fig\.|graph|diagram|plot(ted|s)? below|structure[s]? (below|shown)|"
                 r"pedigree|circuit|phylogen\w* tree|following (reaction|spectrum|image|picture|profile|map))")
MD_IMG = re.compile(r"!\[[^\]]*\]\(([^)]+)\)")


def png_info(p):
    """(width, height, dark_pixel_count) for 8-bit non-interlaced PNGs; dark = any channel < 160."""
    b = p.read_bytes()
    if b[:8] != b"\x89PNG\r\n\x1a\n":
        return 0, 0, 0
    w, h, depth, ctype = struct.unpack(">IIBB", b[16:26])
    idat, i = b"", 8
    while i < len(b):
        n, typ = struct.unpack(">I4s", b[i:i + 8])
        if typ == b"IDAT":
            idat += b[i + 8:i + 8 + n]
        i += 12 + n
    bpp = {0: 1, 2: 3, 4: 2, 6: 4}.get(ctype)
    if depth != 8 or not bpp:  # palette/16-bit: skip the blank test
        return w, h, 10 ** 6
    raw, stride, prev, dark = zlib.decompress(idat), w * bpp, bytearray(w * bpp), 0
    for y in range(h):
        f, row = raw[y * (stride + 1)], bytearray(raw[y * (stride + 1) + 1:(y + 1) * (stride + 1)])
        for x in range(stride):
            a = row[x - bpp] if x >= bpp else 0
            c = prev[x - bpp] if x >= bpp else 0
            pr = a + prev[x] - c
            pred = [0, a, prev[x], (a + prev[x]) // 2,
                    a if abs(pr - a) <= abs(pr - prev[x]) and abs(pr - a) <= abs(pr - c) else prev[x] if abs(pr - prev[x]) <= abs(pr - c) else c][f]
            row[x] = (row[x] + pred) & 255
        chans = 3 if ctype in (2, 6) else 1
        dark += sum(1 for x in range(0, stride, bpp) if min(row[x:x + chans]) < 160)
        prev = row
    return w, h, dark


def main():
    errors, warns, used = [], [], set()
    for f in sorted(list(CONTENT.glob("pyq/*/*.json")) + list(CONTENT.glob("bank/**/*.json"))):
        for q in json.loads(f.read_text())["questions"]:
            refs = list(q.get("images", []))
            for text in [q.get("stem", "")] + [o for o in q.get("options", []) if isinstance(o, str)]:
                refs += MD_IMG.findall(text)
            for r in refs:
                p = CONTENT / r
                used.add(p.resolve())
                if not p.exists():
                    errors.append(f"{q['id']}: missing image {r}")
                    continue
                w, h, dark = png_info(p) if p.suffix == ".png" else (999, 999, 999)
                if dark < 30 or min(w, h) < 20:
                    errors.append(f"{q['id']}: image looks blank/tiny ({w}x{h}px, {dark} dark px) {r}")
            text = q.get("stem", "")
            if not refs and FIG.search(text) and "|---" not in text and not q.get("dropped"):
                warns.append(f"{q['id']}: mentions a figure ('{FIG.search(text)[0]}') but has no image")
    for p in sorted((CONTENT / "img").rglob("*")):
        if p.is_file() and p.suffix in (".png", ".jpg", ".jpeg", ".svg") and p.resolve() not in used:
            errors.append(f"unused image file {p.relative_to(CONTENT)}")
    for w in warns:
        print("warn:", w)
    for e in errors:
        print("ERROR:", e)
    print(f"{len(used)} images referenced, {len(errors)} errors, {len(warns)} warnings")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main())
