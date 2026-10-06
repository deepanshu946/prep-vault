"""Cut one full narration take into scenes -> public/vo/sNN.wav + public/vo/words.json.

Usage: .venv/bin/python split.py public/vo/gemini/take1.wav
Transcribes the take, aligns every script word (narration.txt) to it, and cuts each scene in the middle of the
pause before its first word. Prints how many script words were heard per scene, so a dropped or garbled line shows up.
"""
import json
import subprocess
import sys

from faster_whisper import WhisperModel

from words import ROOT, VO, align, duration, heard, norm


def main(take: str) -> None:
    lines = [ln.replace("|", " ").split() for ln in (ROOT / "narration.txt").read_text().splitlines() if ln.strip()]
    flat = [w for ln in lines for w in ln]
    total = duration(ROOT / take if not take.startswith("/") else take)
    model = WhisperModel("medium.en", device="cpu", compute_type="int8")
    got = heard(model, ROOT / take, " ".join(flat))
    words = align(flat, got, total)
    heard_set = [norm(g["w"]) for g in got]
    print("heard:", " ".join(g["w"] for g in got))

    # scene boundaries: cut halfway through the gap between scenes
    starts, i = [], 0
    for ln in lines:
        starts.append(i)
        i += len(ln)
    cuts = [0.0]
    for k in range(1, len(lines)):
        prev_end, nxt = words[starts[k] - 1]["e"], words[starts[k]]["s"]
        cuts.append(round((prev_end + nxt) / 2, 3))
    cuts.append(total)

    scenes = []
    for k, ln in enumerate(lines):
        a, b = cuts[k], cuts[k + 1]
        out = VO / f"s{k + 1:02d}.wav"
        # trim leading/trailing silence inside the cut so scene lead/tail in Video.tsx control the pacing
        first, last = words[starts[k]]["s"], words[starts[k] + len(ln) - 1]["e"]
        a2, b2 = max(a, first - 0.08), min(b, last + 0.25)
        subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(ROOT / take), "-ss", f"{a2:.3f}", "-to", f"{b2:.3f}", "-ar", "48000", "-ac", "1", "-af", "afade=t=in:d=0.02,areverse,afade=t=in:d=0.04,areverse", str(out)], check=True)
        sw = [{"w": w["w"], "s": round(w["s"] - a2, 3), "e": round(w["e"] - a2, 3)} for w in words[starts[k]:starts[k] + len(ln)]]
        hit = sum(1 for w in ln if norm(w) in heard_set)
        scenes.append({"id": out.stem, "audio": f"vo/{out.name}", "duration": duration(out), "words": sw})
        print(f"{out.stem} {a2:7.2f}-{b2:7.2f}  {duration(out):5.2f}s  heard {hit}/{len(ln)}  {' '.join(ln)[:70]}")
    (VO / "words.json").write_text(json.dumps({"scenes": scenes}, indent=1))


if __name__ == "__main__":
    main(sys.argv[1])
