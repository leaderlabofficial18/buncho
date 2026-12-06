---
id: qsys69dq9u
title: "Why does chunking strategy matter so much in RAG?"
---

- The chunk is the unit of retrieval: if chunks are too large, each embedding blurs several topics and the prompt fills with noise; if too small, chunks lose context and the answer is split across pieces.
- Good chunks are self-contained enough to be understood alone and focused enough to match a specific question.
- Chunking determines recall, answer quality, latency and token cost, and it is often the cheapest place to gain retrieval quality.
