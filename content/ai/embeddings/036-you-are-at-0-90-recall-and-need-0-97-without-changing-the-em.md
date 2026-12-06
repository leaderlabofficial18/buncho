---
id: qy7zhj62tp
title: "You are at 0.90 recall and need 0.97 without changing the embedding model. What do you change?"
---

- Raise the query-time search effort: efSearch for HNSW or nprobe for IVF, at the cost of higher latency and CPU.
- Rebuild with higher M and efConstruction (HNSW) or more cells and better training (IVF), at the cost of memory and build time.
- Use less aggressive compression, or keep quantized vectors for search and rerank the top candidates using full-precision vectors.
- Retrieve more candidates (a larger k) and rerank with a cross-encoder, or add hybrid search; measure recall against exact search on a held-out query set after each change.
