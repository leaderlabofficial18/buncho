---
id: q7wekim8kh
title: "How do you measure whether an ANN index is accurate enough?"
---

- Compute recall@k against exact (brute-force) search: for a sample of real queries, the share of the true top-k neighbors that the approximate index returns.
- Plot recall against latency as you vary search parameters (efSearch or nprobe), and pick the cheapest setting that meets your recall target.
- Remember that ANN recall is different from retrieval relevance: an index can have 99% recall against exact search and still return irrelevant chunks if the embeddings or chunking are poor.
