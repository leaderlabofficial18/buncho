---
id: qx3r3g26i7
title: "What is a vector database, and how does it differ from a traditional database?"
---

- A vector database stores high-dimensional embeddings alongside metadata and answers nearest-neighbor queries (find the k most similar vectors), using specialized indexes.
- Traditional databases index exact values and ranges (B-trees, hash indexes) and answer equality or range queries; those indexes do not help when you need similarity in hundreds of dimensions.
- Vector search is approximate by design, so the key trade-off is recall versus latency versus memory, and results are ranked by similarity rather than matched exactly.
- Many traditional systems now offer vector support (PostgreSQL with pgvector, Elasticsearch, OpenSearch), so the real question is dedicated versus integrated.
