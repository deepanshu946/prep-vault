"""Local vision-model reader - runs in .venv-vlm (mlx-vlm, Apple GPU), NOT the main venv:

    .venv-vlm/bin/python ingestion/vlm_worker.py in.json out.json [model]
in.json: [{"key": ..., "path": "question.png"}]  ->  out.json: {key: {"stem", "options"}} (or {"error": raw text})
The model loads once; questions run one at a time. Results are written after every question (resumable).
"""
import json, re, sys
from pathlib import Path

from mlx_vlm import generate, load
from mlx_vlm.prompt_utils import apply_chat_template

MODEL = "mlx-community/Qwen3-VL-8B-Instruct-4bit"


def parse(text):
    m = re.search(r"\{.*\}", text, re.S)
    try:
        d = json.loads(m[0]) if m else None
        if not isinstance(d, dict):
            return {"error": text[:500]}
        return {"stem": d.get("stem", ""), "options": d.get("options") or [], **({"figures": d["figures"]} if "figures" in d else {})}
    except json.JSONDecodeError:
        return {"error": text[:500]}


def main(src, dst, model_id=MODEL, rules=""):
    items = json.loads(Path(src).read_text())
    out = json.loads(Path(dst).read_text()) if Path(dst).exists() else {}
    model, proc = load(model_id)
    for i, it in enumerate(items, 1):
        if it["key"] in out:
            continue
        tail = rules if "Return only JSON" in rules else rules + '\nReturn only JSON: {"stem": "...", "options": ["...", ...]}'
        prompt = apply_chat_template(proc, model.config, tail, num_images=1)
        res = generate(model, proc, prompt, [it["path"]], max_tokens=1200, temperature=0.0, verbose=False)
        out[it["key"]] = parse(getattr(res, "text", res))
        Path(dst).write_text(json.dumps(out, ensure_ascii=False, indent=1))
        print(f"{i}/{len(items)}", file=sys.stderr, flush=True)


if __name__ == "__main__":
    a = sys.argv[1:]
    main(a[0], a[1], a[2] if len(a) > 2 else MODEL, json.loads(Path(a[3]).read_text()) if len(a) > 3 else "")
