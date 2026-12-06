---
id: qd6jee4wad
title: "What is embedding drift, and how do you change embedding models without downtime?"
---

- Vectors from different models (or even different versions of one model) live in incompatible spaces and often have different dimensions, so you cannot mix them in one index or convert them.
- Safe migration: create a new versioned index, dual-write new documents to both indexes, backfill and re-embed the corpus in the background, evaluate the new index offline and on shadow traffic, then switch reads and keep the old index for rollback.
- Store the model name and version with every vector so mismatches are detectable.
