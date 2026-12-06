---
id: qqywc25m2t
title: "What is reranking, and why use a cross-encoder?"
---

- A reranker rescoring the top 20 to 100 candidates from first-stage retrieval reads the query and each candidate together, capturing fine-grained relevance that independent embeddings miss.
- Cross-encoders are much more accurate than bi-encoders but add latency (tens of milliseconds per document on CPU, less on GPU), so they only run on a small candidate set.
- Typical pipeline: retrieve 50 candidates with hybrid search, rerank, and pass the top 5 to 10 to the LLM. LLM-based rerankers are an option when quality matters more than latency and cost.
