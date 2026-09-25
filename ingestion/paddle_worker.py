"""PaddleOCR-VL reader - runs in .venv-vlm (mlx-vlm, Apple GPU), NOT the main venv:

    .venv-vlm/bin/python ingestion/paddle_worker.py in.json out.json [model]
in.json: [{"key": ..., "path": "question.png"}]  ->  out.json: {key: {"raw": "<text as read>", "sec": 1.6}}
The model loads once; questions run one at a time; out.json is rewritten after every question (resumable).
~2 s/question on an M4 (Qwen3-VL-8B: ~15 s). The raw text is turned into {stem, options} by gemini.paddle_entry.
"""
import json, sys, time
from pathlib import Path

from mlx_vlm import generate, load
from mlx_vlm.prompt_utils import apply_chat_template

MODEL = "PaddlePaddle/PaddleOCR-VL-1.6"


def main(src, dst, model_id=MODEL):
    items = json.loads(Path(src).read_text())
    out = json.loads(Path(dst).read_text()) if Path(dst).exists() else {}
    model, proc = load(model_id)
    for i, it in enumerate(items, 1):
        if it["key"] in out:
            continue
        t = time.time()
        prompt = apply_chat_template(proc, model.config, "OCR:", num_images=1)
        res = generate(model, proc, prompt, [it["path"]], max_tokens=1200, temperature=0.0, verbose=False)
        out[it["key"]] = {"raw": getattr(res, "text", res), "sec": round(time.time() - t, 1)}
        Path(dst).write_text(json.dumps(out, ensure_ascii=False, indent=1))
        print(f"{i}/{len(items)}", file=sys.stderr, flush=True)


if __name__ == "__main__":
    a = sys.argv[1:]
    main(a[0], a[1], a[2] if len(a) > 2 else MODEL)
