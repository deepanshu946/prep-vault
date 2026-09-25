"""PaddleOCR-VL reader - runs in .venv-vlm (mlx-vlm, Apple GPU), NOT the main venv:

    .venv-vlm/bin/python ingestion/paddle_worker.py in.json out.json [model]
in.json: [{"key": ..., "path": "question.png"}]  ->  out.json: {key: {"raw": "<text as read>", "sec": 1.6}}
The model loads once; questions run one at a time; out.json is rewritten after every question (resumable).
~2 s/question on an M4 (Qwen3-VL-8B: ~15 s). The raw text is turned into {stem, options} by gemini.paddle_entry.
A loop over a picture is cut (ingestion/paddle_clean.py) and marked "looped": true.
"""
import json, sys, time
from pathlib import Path

from mlx_vlm import load, stream_generate
from mlx_vlm.prompt_utils import apply_chat_template

from paddle_clean import cut_loops, loop_at  # same folder (the script's directory is on sys.path)

MODEL = "PaddlePaddle/PaddleOCR-VL-1.6"


def token_loop(toks):
    """The last 4 * L tokens are one block of L tokens, four times (L = 2..60)."""
    tail = toks[-240:]
    return any(len(tail) >= 4 * n and tail[-n:] == tail[-2 * n:-n] == tail[-3 * n:-2 * n] == tail[-4 * n:-3 * n] for n in range(2, 61))


def main(src, dst, model_id=MODEL):
    items = json.loads(Path(src).read_text())
    out = json.loads(Path(dst).read_text()) if Path(dst).exists() else {}
    model, proc = load(model_id)
    tokenizer = getattr(proc, "tokenizer", proc)
    for i, it in enumerate(items, 1):
        if it["key"] in out:
            continue
        t = time.time()
        prompt = apply_chat_template(proc, model.config, "OCR:", num_images=1)
        text, toks, skip = "", [], 0
        for chunk in stream_generate(model, proc, prompt, [it["path"]], max_tokens=1200, temperature=0.0):  # same decoding as before ...
            text += chunk.text
            toks.append(chunk.token)
            if len(toks) % 8 == 0 and len(toks) >= skip and token_loop(toks):  # ... but a figure/table the model starts repeating ends here, not after 1200 tokens
                text = tokenizer.decode(toks)  # the streamed text lags behind the tokens at line breaks
                if loop_at(text) is not None:
                    break
                skip = len(toks) + 64  # a repeat the text rules accept as normal (matrix rows ...): keep reading
        text, looped = cut_loops(text)
        out[it["key"]] = {"raw": text, "sec": round(time.time() - t, 1), **({"looped": True} if looped else {})}
        Path(dst).write_text(json.dumps(out, ensure_ascii=False, indent=1))
        print(f"{i}/{len(items)}", file=sys.stderr, flush=True)


if __name__ == "__main__":
    a = sys.argv[1:]
    main(a[0], a[1], a[2] if len(a) > 2 else MODEL)
