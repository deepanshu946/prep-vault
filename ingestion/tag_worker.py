"""Embedding tagger - runs in .venv-vlm on the CPU (no GPU, no LLM, ~0.1 s/question):

    .venv-vlm/bin/python ingestion/tag_worker.py in.json out.json [cache.npz]
in.json: {"gold": [[text, subject, chapter, subtopic], ...], "items": [{"key", "subject", "text"}]}
out.json: {key: {"chapter", "subtopic", "margin", "top": [[chapter, score], ...]}}

Chapter score = kNN vote (MiniLM embeddings, K=10, sim^3) + softmax regression on the embeddings (trained on the gold, per subject)
              + 0.5 * TF-IDF/keyword tagger (tools/ingest/tag.py); restricted to the question's subject. margin = top score - second.
Subtopic = the nearest gold question inside the chosen chapter.
Leave-one-paper-out on 1,385 tagged JEE questions: 75.4 % chapters; margin >= 1.15 covers 49 % of questions at 96 % precision (see tagger.py).
"""
import hashlib, json, os, re, sys
from collections import defaultdict
from pathlib import Path

import mlx.core as mx
import numpy as np

mx.set_default_device(mx.cpu)  # leaves the GPU to the PaddleOCR conveyor
sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "tools" / "ingest"))
from mlx_embeddings import generate, load  # noqa: E402
from tag import Tagger  # noqa: E402

MODEL, K = os.environ.get("TAG_MODEL", "sentence-transformers/all-MiniLM-L6-v2"), 10  # TAG_MODEL: e.g. BAAI/bge-base-en-v1.5 (use a separate cache dir per model)
clean = lambda t: re.sub(r"\{fig\d+\}|!\[[^\]]*\]\([^)]*\)", "[figure]", t)[:1200]


def embed(texts, cache_path):
    cache = {}
    if cache_path and Path(cache_path).exists():
        z = np.load(cache_path, allow_pickle=False)
        cache = dict(zip(z["keys"].tolist(), z["vecs"]))
    keys = [hashlib.sha1(t.encode()).hexdigest() for t in texts]
    todo = [i for i, k in enumerate(keys) if k not in cache]
    if todo:
        model, tok = load(MODEL)
        for a in range(0, len(todo), 16):
            idx = todo[a:a + 16]
            v = np.array(generate(model, tok, texts=[texts[i] for i in idx]).text_embeds).astype("float32")
            v /= np.linalg.norm(v, axis=1, keepdims=True)
            for i, row in zip(idx, v):
                cache[keys[i]] = row
        if cache_path:
            np.savez(cache_path, keys=np.array(list(cache)), vecs=np.stack(list(cache.values())))
    return np.stack([cache[k] for k in keys])


def softmax(X, y, n, epochs=150, lr=1.0, l2=1e-3):
    W, Y = np.zeros((X.shape[1], n)), np.eye(n)[y]
    for _ in range(epochs):
        z = X @ W
        z -= z.max(1, keepdims=True)
        P = np.exp(z)
        P /= P.sum(1, keepdims=True)
        W -= lr * (X.T @ (P - Y) / len(X) * 20 + l2 * W)
    return W


def main(src, dst, cache=None):
    d = json.loads(Path(src).read_text())
    gold, items = d["gold"], d["items"]
    G = embed([clean(g[0]) for g in gold], cache)
    Q = embed([clean(i["text"]) for i in items], cache)
    gs = np.array([g[1] for g in gold]); gc = np.array([g[2] for g in gold]); gst = np.array([g[3] for g in gold])
    tg = Tagger(d.get("exam", "jee_main"))
    tg.add_examples([(clean(g[0]), f"{g[1]}/{g[2]}/{g[3]}") for g in gold])
    models = {}
    for s in set(gs):
        cs = sorted(set(gc[gs == s]))
        models[s] = (cs, softmax(G[gs == s], np.array([cs.index(c) for c in gc[gs == s]]), len(cs)))
    out = {}
    for it, q in zip(items, Q):
        s = it["subject"]
        if s not in models:  # no gold for this subject (NEET biology at the start): zero-shot syllabus scores only, margin forced to 0 -> Claude decides
            sc = tg.scores(clean(it["text"]), (), s)
            top = sorted(sc.items(), key=lambda kv: -kv[1])[:3]
            if not top:  # the zero-shot tagger knows no chapter of this subject: no tag (the caller falls back), instead of crashing the whole batch
                out[it["key"]] = {"chapter": None, "subtopic": None, "margin": 0.0, "top": []}
                continue
            out[it["key"]] = {"chapter": top[0][0].split("/")[1], "subtopic": top[0][0].split("/")[2], "margin": 0.0,
                              "top": [[t.split("/")[1], round(float(v), 3)] for t, v in top]}
            continue
        cs, W = models[s]
        m = gs == s
        sim = G[m] @ q
        vote = defaultdict(float)
        for j in np.argsort(-sim)[:K]:
            vote[gc[m][j]] += max(sim[j], 0) ** 3
        tot = sum(vote.values()) or 1
        z = q @ W
        z -= z.max()
        p = np.exp(z) / np.exp(z).sum()
        tf = defaultdict(float)
        for t, v in tg.scores(clean(it["text"]), (), s).items():
            c = t.split("/")[1]
            tf[c] = max(tf[c], v)
        tt = sum(max(v, 0) for v in tf.values()) or 1
        score = np.array([vote.get(c, 0) / tot + p[i] + 0.5 * max(tf.get(c, 0), 0) / tt for i, c in enumerate(cs)])
        order = np.argsort(-score)
        best = cs[order[0]]
        inch = np.where(m & (gc == best))[0]
        sub = gst[inch[np.argmax(G[inch] @ q)]] if len(inch) else None
        out[it["key"]] = {"chapter": best, "subtopic": sub, "margin": float(score[order[0]] - (score[order[1]] if len(order) > 1 else 0.0)),  # a subject with one gold chapter has no runner-up
                          "top": [[cs[i], round(float(score[i]), 3)] for i in order[:3]]}
    Path(dst).write_text(json.dumps(out))


if __name__ == "__main__":
    main(*sys.argv[1:4])
