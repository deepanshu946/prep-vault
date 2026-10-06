"""Word timings for the narration -> public/vo/words.json (the video keys every visual beat to these).

Usage: .venv/bin/python words.py
Reads public/vo/sNN.wav (one per scene) and narration.txt (the script, one line per scene).
whisper gives the timings; the words themselves come from the script, aligned onto those timings,
so captions are spelled exactly as written and cue words always match the script.
"""
import difflib
import json
import pathlib
import re
import subprocess

import numpy
from faster_whisper import WhisperModel

ROOT = pathlib.Path(__file__).parent
VO = ROOT / "public" / "vo"


def norm(w: str) -> str:
    return re.sub(r"[^a-z0-9]", "", w.lower())


def duration(p: pathlib.Path) -> float:
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)], capture_output=True, text=True, check=True)
    return round(float(out.stdout.strip()), 3)


def pcm16k(p: pathlib.Path) -> numpy.ndarray:
    # decode with ffmpeg ourselves: faster-whisper's bundled PyAV call breaks on newer PyAV
    raw = subprocess.run(["ffmpeg", "-v", "error", "-i", str(p), "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
    return numpy.frombuffer(raw, dtype=numpy.float32)


def heard(model: WhisperModel, wav: pathlib.Path, script: str) -> list[dict]:
    segs, _ = model.transcribe(pcm16k(wav), language="en", word_timestamps=True, initial_prompt=script, beam_size=5)
    out: list[dict] = []
    for seg in segs:
        for w in seg.words:
            txt = w.word.strip()
            # whisper splits "seventy -five -plus", "28 ,000": glue the pieces back on
            if out and (txt[:1] in "-,." and len(txt) > 1 or out[-1]["w"].endswith("-")):
                out[-1]["w"] += txt
                out[-1]["e"] = w.end
            else:
                out.append({"w": txt, "s": w.start, "e": w.end})
    return [p for w in out for p in unfuse(w)]


def unfuse(w: dict) -> list[dict]:
    """Voices run the brand together: 'prepvault' -> Prep + Vault, 'prepvault.online' -> prepvault + dot + online (time split evenly)."""
    n = norm(w["w"])
    parts = ["prepvault", "dot", "online"] if n == "prepvaultonline" else ["Prep", "Vault"] if n == "prepvault" else None
    if not parts:
        return [w]
    step = (w["e"] - w["s"]) / len(parts)
    return [{"w": p, "s": w["s"] + i * step, "e": w["s"] + (i + 1) * step} for i, p in enumerate(parts)]


def align(script_words: list[str], got: list[dict], dur: float) -> list[dict]:
    """Give every script word a time: matched words take whisper's; the rest are spread between their matched neighbours."""
    times: list[tuple[float, float] | None] = [None] * len(script_words)
    sm = difflib.SequenceMatcher(a=[norm(w) for w in script_words], b=[norm(g["w"]) for g in got], autojunk=False)
    for a, b, n in sm.get_matching_blocks():
        for k in range(n):
            times[a + k] = (got[b + k]["s"], got[b + k]["e"])
    i = 0
    while i < len(times):
        if times[i] is not None:
            i += 1
            continue
        j = i
        while j < len(times) and times[j] is None:
            j += 1
        lo = times[i - 1][1] if i > 0 else 0.0
        hi = times[j][0] if j < len(times) else dur
        step = (hi - lo) / (j - i)
        for k in range(i, j):
            times[k] = (lo + step * (k - i), lo + step * (k - i + 1))
        i = j
    return [{"w": w, "s": round(t[0], 3), "e": round(t[1], 3)} for w, t in zip(script_words, times)]


def main() -> None:
    lines = [ln.replace("|", " ").split() for ln in (ROOT / "narration.txt").read_text().splitlines() if ln.strip()]
    wavs = sorted(VO.glob("s[0-9][0-9].wav"))
    assert len(wavs) == len(lines), f"{len(wavs)} scene wavs but {len(lines)} script lines"
    model = WhisperModel("medium.en", device="cpu", compute_type="int8")
    scenes = []
    for wav, script_words in zip(wavs, lines):
        dur = duration(wav)
        got = heard(model, wav, " ".join(script_words))
        words = align(script_words, got, dur)
        matched = sum(1 for g in got if norm(g["w"]) in {norm(w) for w in script_words})
        scenes.append({"id": wav.stem, "audio": f"vo/{wav.name}", "duration": dur, "words": words})
        print(f"{wav.stem} {dur:6.2f}s  matched {matched}/{len(script_words)}  heard: {' '.join(g['w'] for g in got)}")
    (VO / "words.json").write_text(json.dumps({"scenes": scenes}, indent=1))


if __name__ == "__main__":
    main()
