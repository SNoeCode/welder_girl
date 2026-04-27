---
title: WeldPro AI Welding Study Buddy
emoji: 🔥
colorFrom: orange
colorTo: yellow
sdk: gradio
sdk_version: 4.44.0
app_file: app.py
pinned: false
license: apache-2.0
tags:
  - welding
  - education
  - rag
  - sentence-transformers
  - faiss
  - tcat
  - vocational
---

# 🔥 WeldPro AI — Welding Study Buddy

**RAG-powered welding assistant built for TCAT Union County Welding Technology students.**

Ask questions about MIG, TIG, Stick, pipe welding, safety, metal types, math, and the full TCAT curriculum.

---

## How It Works

```
User question
     ↓
Sentence Transformer (all-MiniLM-L6-v2)
     ↓  encodes query into vector
FAISS Index (cosine similarity search)
     ↓  retrieves top-5 relevant chunks
Welding Knowledge Base (~30+ chunks)
     ↓  returns relevant text
Answer assembled and returned to user
```

This is a **RAG (Retrieval-Augmented Generation)** system. The knowledge base covers:

- 🛡️ Safety (PPE, ventilation, fire, electrical, gas cylinders)  
- ⚡ Processes (MIG/GMAW, Stick/SMAW, TIG/GTAW)  
- 📖 Terminology (joints, weld types, defects, HAZ)  
- 📐 Math (fillet throat, pipe circumference, metal weight)  
- 🏗️ Metals (steel grades, stainless, aluminum)  
- 🔧 Cutting (plasma, oxy-fuel)  
- 🏫 TCAT Curriculum (all 3 trimesters, certifications)

---

## REST API

The Space exposes endpoints the React PWA can call:

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Status + chunk count |
| POST | `/chat` | Send a question, get answer + sources |
| POST | `/search` | Raw semantic search |
| GET | `/quiz/random` | Random quiz question |

### Example `/chat` call from your React app:

```javascript
const res = await fetch("https://YOUR_HF_USERNAME-weldpro-ai.hf.space/chat", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ message: "What PPE do I need for MIG welding?" })
});
const data = await res.json();
console.log(data.answer);
```

---

## Local Development

```bash
git clone https://huggingface.co/spaces/YOUR_HF_USERNAME/weldpro-ai
cd weldpro-ai
pip install -r requirements.txt
python app.py
# → http://localhost:7860
```

---

## Expanding the Knowledge Base

Open `welding_knowledge.py` and add more chunks to `WELDING_DOCS`:

```python
{
    "id": "my_new_chunk",
    "category": "safety",           # safety | process | terminology | math | metals | pipe | tcat | cutting
    "type": "fact",                  # fact | procedure | definition | quiz
    "text": "Your welding knowledge here...",
}
```

For quiz questions, also include `question`, `choices`, and `answer` fields.

---

## License

Apache 2.0 — Free to use, modify, and distribute with attribution.

Built for Shanna Noe | TCAT Union County | Starting May 4th, 2026 🔥
