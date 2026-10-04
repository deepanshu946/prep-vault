"""WeVisDoc-2B reader (Tencent, Qwen3-VL-2B fine-tune) - runs in .venv-vlm (mlx-vlm, Apple GPU), same contract as paddle_worker.py:

    .venv-vlm/bin/python ingestion/wevisdoc_worker.py in.json out.json [model]
in.json: [{"key": ..., "path": "question.png"}]  ->  out.json: {key: {"raw": "<markdown as read>", "sec": 1.6}}
The model's own system prompt (wevisdoc/prompts.py, Tencent) is used verbatim. It writes math as \\( \\) / \\[ \\] and tables as HTML and ignores figures:
ingestion/wevisdoc_clean.py turns that into the site's format. Resumable (out.json is rewritten after every item).
"""
import json, sys, time
from pathlib import Path

from mlx_vlm import load, stream_generate

from paddle_clean import cut_loops, loop_at  # same folder (the script's directory is on sys.path)
from paddle_worker import token_loop

MODEL = "tencent/WeVisDoc-2B"
SYSTEM = r"""You are an AI assistant specialized in converting PDF images to Markdown format. Please follow these instructions for the conversion:

1. Text Processing:
- Accurately recognize all text content in the PDF image without guessing or inferring.
- Convert the recognized text into Markdown format.
- Maintain the original document structure, including headings, paragraphs, lists, etc.

2. Mathematical Formula Processing:
- Convert all mathematical formulas to LaTeX format.
- Enclose inline formulas with \( \). For example: This is an inline formula \( E = mc^2 \)
- Enclose block formulas with \[ \]. For example: \[ \frac{-b \pm \sqrt{b^2 - 4ac}}{2a} \]

3. Table Processing:
- Convert tables to HTML format.
- Wrap the entire table with <table> and </table>.

4. Figure Handling:
- Ignore figures content in the PDF image. Do not attempt to describe or convert images.

5. Output Format:
- Ensure the output Markdown document has a clear structure with appropriate line breaks between elements.
- For complex layouts, try to maintain the original document's structure and format as closely as possible.

Please strictly follow these guidelines to ensure accuracy and consistency in the conversion. Your task is to accurately convert the content of the PDF image into Markdown format without adding any extra explanations or comments.
"""
USER = "Convert this document image to Markdown."


def main(src, dst, model_id=MODEL):
    items = json.loads(Path(src).read_text())
    out = json.loads(Path(dst).read_text()) if Path(dst).exists() else {}
    # the checkpoint ships a redundant lm_head.weight (tie_word_embeddings=true, tensor identical to embed_tokens, checked): not strict
    model, proc = load(model_id, strict=False)
    tokenizer = getattr(proc, "tokenizer", proc)
    prompt = proc.apply_chat_template(
        [{"role": "system", "content": [{"type": "text", "text": SYSTEM}]},
         {"role": "user", "content": [{"type": "image"}, {"type": "text", "text": USER}]}],
        add_generation_prompt=True, tokenize=False)
    for i, it in enumerate(items, 1):
        if it["key"] in out:
            continue
        t = time.time()
        text, toks, skip = "", [], 0
        for chunk in stream_generate(model, proc, prompt, [it["path"]], max_tokens=1200, temperature=0.0):
            text += chunk.text
            toks.append(chunk.token)
            if len(toks) % 8 == 0 and len(toks) >= skip and token_loop(toks):
                text = tokenizer.decode(toks)
                if loop_at(text) is not None:
                    break
                skip = len(toks) + 64
        text, looped = cut_loops(text)
        out[it["key"]] = {"raw": text, "sec": round(time.time() - t, 1), **({"looped": True} if looped else {})}
        Path(dst).write_text(json.dumps(out, ensure_ascii=False, indent=1))
        print(f"{i}/{len(items)}", file=sys.stderr, flush=True)


if __name__ == "__main__":
    a = sys.argv[1:]
    main(a[0], a[1], a[2] if len(a) > 2 else MODEL)
