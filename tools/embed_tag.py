"""Embedding-based chapter/subtopic classification for bank content, reusing the JEE ingestion engine's
tagger (ingestion/tag_worker.py: MiniLM embeddings + kNN + softmax, local CPU, no API/LLM cost per question).

Bootstraps its own "gold" training examples from tools/ingest/tag.py's zero-shot Tagger (keyword rules +
TF-IDF against the taxonomy) restricted to its confident output, so no exam needs pre-existing tagged data.
classify(exam, items) -> {key: {"chapter", "subtopic", "margin"}} for every item, whether or not the
zero-shot pass found anything - the embedding pass gets its own shot even at items zero-shot missed.

Usage: from embed_tag import classify
       classify("jam_ma", [(key, "math", stem + "\\n" + "\\n".join(options)), ...])
"""
import json
import subprocess
import sys
from pathlib import Path

REPO = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(REPO / "tools" / "ingest"))
from tag import Tagger  # noqa: E402


def _main_checkout():
    """.venv-vlm is gitignored and machine-local (see ingestion/HANDOFF.md) - a git worktree doesn't have its
    own copy, so if we're running from one, resolve the main checkout .git/worktrees/<name> points at."""
    if (REPO / ".venv-vlm").exists():
        return REPO
    git = REPO / ".git"
    if git.is_file():  # worktree marker: "gitdir: <main>/.git/worktrees/<name>"
        gitdir = Path(git.read_text().strip().removeprefix("gitdir: "))
        if gitdir.parent.name == "worktrees":
            return gitdir.parent.parent.parent
    return REPO


VLM_PY = _main_checkout() / ".venv-vlm" / "bin" / "python"


def classify(exam, items, work_dir=None, extra_gold=(), bootstrap=True):
    """items: [(key, subject, text)]. Returns {} if the embedding env isn't set up (caller falls back)."""
    if not VLM_PY.exists():
        return {}
    t = Tagger(exam)
    gold = []
    for _, subject, text in (items if bootstrap else ()):  # bootstrap=False: real labelled examples exist, don't dilute them with zero-shot guesses
        stem, _, opts = text.partition("\n")
        r = t.tag(stem, opts.split("\n") if opts else (), subject=subject)
        if r.tag and r.confident:
            s, c, sub = r.tag.split("/")
            gold.append([text, s, c, sub])
    gold += [list(g) for g in extra_gold]  # e.g. a sibling exam's human-tagged questions for the chapters both share
    work = Path(work_dir) if work_dir else REPO / "reports" / "embed_tag_work" / exam
    work.mkdir(parents=True, exist_ok=True)
    (work / "in.json").write_text(json.dumps({"exam": exam, "gold": gold,
                                               "items": [{"key": k, "subject": s, "text": t} for k, s, t in items]}))
    r = subprocess.run([str(VLM_PY), str(REPO / "ingestion" / "tag_worker.py"),
                         str(work / "in.json"), str(work / "out.json"), str(work / "cache.npz")],
                        capture_output=True, text=True)
    if r.returncode:
        print(f"embed_tag: worker failed ({r.stderr[-500:]}), falling back to zero-shot only", file=sys.stderr)
        return {}
    return json.loads((work / "out.json").read_text())
