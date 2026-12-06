---
id: qpj4n9fvnq
title: "Which vector database would you choose for a new RAG project?"
---

- Ask first: how many vectors, how often do they change, do you need heavy metadata filtering or hybrid search, do you already run PostgreSQL, and how much operations work can you take on?
- Prototype or under about 10,000 chunks: an in-memory array or a library is enough. Moderate scale with an existing Postgres: pgvector. Zero-ops preference: a managed service such as Pinecone. Self-host with strong filtering and control: Qdrant or Weaviate. Hundreds of millions to billions of vectors: Milvus or a custom FAISS or Vespa deployment. Already on Elasticsearch or OpenSearch: use its vector fields.
- The embedding model and chunking usually matter more to quality than the database brand; pick the boring option that fits the workload and avoid lock-in.
