---
id: qdwjqe5mcz
title: "How do you choose a vector database?"
---

- Consider scale (millions versus billions of vectors), latency targets, filtering and hybrid search support, multi-tenancy, update and delete behavior, operational burden (managed versus self-hosted), cost, and ecosystem integration.
- Options: purpose-built stores (Pinecone, Weaviate, Qdrant, Milvus), search engines with vector support (Elasticsearch or OpenSearch), vector extensions of databases you already run (pgvector), and libraries (FAISS, Chroma) for embedded or prototype use.
- For moderate scale where you already run PostgreSQL, pgvector avoids an extra system; choose specialized systems when you need very large scale, advanced filtering or high write throughput. Benchmark with your own vectors and filters.
