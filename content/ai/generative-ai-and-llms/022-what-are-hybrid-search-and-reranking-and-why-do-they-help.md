---
id: qjm8ei5yqu
title: "What are hybrid search and reranking, and why do they help?"
---

- Vector search captures meaning but can miss exact terms (names, IDs, error codes); keyword search (BM25) catches those.
- Hybrid search runs both and merges rankings, for example with reciprocal rank fusion.
- A reranker (cross-encoder) rescoring the top 20 to 50 candidates reads the query and each chunk together, boosting precision at the cost of extra latency.
- Together they usually give a large retrieval-quality gain for modest complexity.
