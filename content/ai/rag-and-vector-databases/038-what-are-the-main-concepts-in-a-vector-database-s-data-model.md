---
id: qdz84v5n4r
title: "What are the main concepts in a vector database's data model?"
---

- A collection (or index or namespace) holds records; each record has an ID, a vector, and a payload of metadata (such as text, source, tenant and timestamps).
- The collection is configured with the vector dimension, a distance metric (cosine, dot product or Euclidean) that must match the embedding model, and an index type with its parameters.
- Operations: upsert (insert or update by ID), delete, query by vector with optional metadata filters, and fetch by ID; many systems also support hybrid (keyword plus vector) queries and batch operations.
