---
id: qayeetc36b
title: "What is ColBERT, and what are multi-vector retrieval and late interaction?"
---

- Instead of one vector per document, ColBERT stores one vector per token; at query time each query token finds its best-matching document token, and the maximum similarities are summed (MaxSim).
- This gives much of a cross-encoder's fine-grained matching while still allowing precomputed document representations, so it is stronger than single-vector bi-encoders, especially for out-of-domain queries.
- Costs: much larger index (many vectors per document) and more complex serving; compressed variants and use as a reranker reduce that.
