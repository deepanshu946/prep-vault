"""Text-only local LLM (Qwen3-VL-8B via mlx-vlm, no image). in.json: [{"key","prompt"}] -> out.json {key: {"text","sec"}}. Resumable."""
import json, sys, time
from pathlib import Path
from mlx_vlm import generate, load
from mlx_vlm.prompt_utils import apply_chat_template
src, dst = sys.argv[1], sys.argv[2]; model_id = sys.argv[3] if len(sys.argv) > 3 else "mlx-community/Qwen3-VL-8B-Instruct-4bit"
items = json.loads(Path(src).read_text()); out = json.loads(Path(dst).read_text()) if Path(dst).exists() else {}
model, proc = load(model_id)
for i, it in enumerate(items, 1):
    if it["key"] in out: continue
    t = time.time()
    prompt = apply_chat_template(proc, model.config, it["prompt"], num_images=0)
    res = generate(model, proc, prompt, None, max_tokens=it.get("max_tokens", 16), temperature=0.0, verbose=False)
    out[it["key"]] = {"text": getattr(res, "text", res).strip(), "sec": round(time.time() - t, 2)}
    Path(dst).write_text(json.dumps(out, ensure_ascii=False, indent=1)); print(f"{i}/{len(items)}", file=sys.stderr, flush=True)
