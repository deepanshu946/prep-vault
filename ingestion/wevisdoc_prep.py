"""One-off: make MLX copies of tencent/WeVisDoc-2B in data/models/ (git-ignored). Run in .venv-vlm:

    .venv-vlm/bin/python ingestion/wevisdoc_prep.py [bits ...]      # default: 16 8 4
The checkpoint ships a redundant lm_head.weight (tie_word_embeddings=true, tensor identical to embed_tokens); mlx-vlm rejects it, so the
bf16 copy is the same weights without it, and the quantised copies are made from that.
"""
import glob, shutil, subprocess, sys
from pathlib import Path

import mlx.core as mx
from huggingface_hub import snapshot_download

OUT = Path(__file__).resolve().parent.parent / "data" / "models"


def main(bits):
    src = Path(snapshot_download("tencent/WeVisDoc-2B"))
    base = OUT / "wevisdoc-2b-bf16"
    if not (base / "model.safetensors").exists():
        base.mkdir(parents=True, exist_ok=True)
        for f in src.iterdir():
            if f.is_file() and f.name != "model.safetensors":
                shutil.copy(f, base / f.name)
        w = mx.load(str(src / "model.safetensors"))
        assert mx.array_equal(w["lm_head.weight"], w["model.language_model.embed_tokens.weight"]).item()
        del w["lm_head.weight"]
        mx.save_safetensors(str(base / "model.safetensors"), w, metadata={"format": "mlx"})
    for b in bits:
        if b == 16:
            continue
        dst = OUT / f"wevisdoc-2b-{b}bit"
        if not dst.exists():
            subprocess.run([sys.executable, "-m", "mlx_vlm.convert", "--hf-path", str(base), "--mlx-path", str(dst), "-q", "--q-bits", str(b)], check=True)


if __name__ == "__main__":
    main([int(a) for a in sys.argv[1:]] or [16, 8, 4])
