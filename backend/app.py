"""
WeldPro AI Backend — Hugging Face Spaces
=========================================
RAG-powered welding study assistant using Sentence Transformers + FAISS.
Exposes a Gradio UI + FastAPI REST endpoints for the React frontend.

License: Apache 2.0
Author:  Shanna Noe
"""

import json
import re
import os
import numpy as np
import gradio as gr
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel
from sentence_transformers import SentenceTransformer
import faiss

from welding_knowledge import WELDING_DOCS  # our knowledge base chunks

# ─────────────────────────────────────────────
#  1.  Load model + build FAISS index at startup
# ─────────────────────────────────────────────
MODEL_NAME = "sentence-transformers/all-MiniLM-L6-v2"
print(f"[WeldPro] Loading model: {MODEL_NAME}")
embedder = SentenceTransformer(MODEL_NAME)

print("[WeldPro] Building FAISS index…")
doc_texts   = [d["text"] for d in WELDING_DOCS]
doc_meta    = WELDING_DOCS                           # keep full metadata
embeddings  = embedder.encode(doc_texts, convert_to_numpy=True, show_progress_bar=True)
embeddings  = embeddings / np.linalg.norm(embeddings, axis=1, keepdims=True)  # normalise

dim   = embeddings.shape[1]
index = faiss.IndexFlatIP(dim)   # inner-product = cosine on normalised vecs
index.add(embeddings.astype("float32"))
print(f"[WeldPro] Index ready — {index.ntotal} chunks indexed.")


# ─────────────────────────────────────────────
#  2.  RAG retrieval helpers
# ─────────────────────────────────────────────
def retrieve(query: str, top_k: int = 5) -> list[dict]:
    """Return top_k most relevant knowledge chunks for a query."""
    q_vec = embedder.encode([query], convert_to_numpy=True)
    q_vec = q_vec / np.linalg.norm(q_vec, axis=1, keepdims=True)
    scores, idxs = index.search(q_vec.astype("float32"), top_k)
    results = []
    for score, idx in zip(scores[0], idxs[0]):
        if idx < 0:
            continue
        chunk = doc_meta[idx].copy()
        chunk["score"] = float(score)
        results.append(chunk)
    return results


def build_answer(query: str, chunks: list[dict]) -> str:
    """
    Simple extractive answer — combine relevant chunk text.
    (Swap this function for an LLM call if you upgrade to a generative model.)
    """
    if not chunks:
        return (
            "I don't have specific info on that yet — try rephrasing or "
            "check the AWS Welding Handbook for details."
        )

    # Deduplicate and assemble
    seen, parts = set(), []
    for c in chunks:
        key = c["text"][:80]
        if key not in seen:
            seen.add(key)
            parts.append(c["text"])

    answer = "\n\n".join(parts[:3])   # top 3 unique chunks
    return answer


def chat_response(query: str, history: list) -> tuple[list, str]:
    """Used by the Gradio chatbot interface."""
    chunks  = retrieve(query, top_k=5)
    answer  = build_answer(query, chunks)
    sources = list({c.get("category", "general") for c in chunks})
    footer  = f"\n\n📚 _Sources: {', '.join(sources)}_"
    history.append((query, answer + footer))
    return history, ""


# ─────────────────────────────────────────────
#  3.  FastAPI sub-app (called by React frontend)
# ─────────────────────────────────────────────
api = FastAPI(title="WeldPro API")

api.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],   # tighten to your Netlify domain in production
    allow_methods=["*"],
    allow_headers=["*"],
)


class ChatRequest(BaseModel):
    message: str
    history: list = []


class SearchRequest(BaseModel):
    query: str
    top_k: int = 5


@api.get("/health")
def health():
    return {"status": "ok", "chunks_indexed": index.ntotal}


@api.post("/chat")
def chat_endpoint(req: ChatRequest):
    chunks = retrieve(req.message, top_k=5)
    answer = build_answer(req.message, chunks)
    sources = list({c.get("category", "general") for c in chunks})
    return JSONResponse({
        "answer":  answer,
        "sources": sources,
        "chunks":  [{"text": c["text"][:200], "category": c.get("category")} for c in chunks],
    })


@api.post("/search")
def search_endpoint(req: SearchRequest):
    chunks = retrieve(req.query, top_k=req.top_k)
    return JSONResponse({"results": chunks})


@api.get("/quiz/random")
def random_quiz():
    """Return a random quiz question from the knowledge base."""
    import random
    questions = [d for d in WELDING_DOCS if d.get("type") == "quiz"]
    if not questions:
        return JSONResponse({"error": "No quiz questions found."}, status_code=404)
    q = random.choice(questions)
    return JSONResponse(q)


# ─────────────────────────────────────────────
#  4.  Gradio UI (shows in the Space preview)
# ─────────────────────────────────────────────
with gr.Blocks(
    theme=gr.themes.Base(primary_hue="orange"),
    title="WeldPro AI — Welding Study Buddy",
) as demo:
    gr.Markdown(
        """
        # 🔥 WeldPro AI — Welding Study Buddy
        ### Powered by Sentence Transformers + FAISS RAG
        Ask me anything about welding — safety, processes, terminology, math, and more.
        """
    )

    chatbot  = gr.Chatbot(height=420, label="Welder Buddy")
    msg_box  = gr.Textbox(placeholder="Ask about MIG, TIG, safety, terms…", label="Your question")
    send_btn = gr.Button("Ask ⚡", variant="primary")
    clear    = gr.Button("Clear")

    state = gr.State([])

    send_btn.click(chat_response, [msg_box, state], [chatbot, msg_box])
    msg_box.submit(chat_response, [msg_box, state], [chatbot, msg_box])
    clear.click(lambda: ([], []), outputs=[chatbot, state])

    gr.Markdown(
        """
        ---
        **Built for TCAT Union County — Welding Technology Program**  
        Apache 2.0 License | [GitHub](https://github.com/YOUR_GITHUB/weldpro-backend)
        """
    )


# ─────────────────────────────────────────────
#  5.  Mount FastAPI inside Gradio and launch
# ─────────────────────────────────────────────
app = gr.mount_gradio_app(api, demo, path="/")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=7860)
