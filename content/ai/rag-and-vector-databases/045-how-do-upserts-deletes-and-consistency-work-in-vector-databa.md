---
id: qbnvqfzhbj
title: "How do upserts, deletes and consistency work in vector databases?"
---

- Writes go to a log or in-memory segment first, then are merged into the index in the background; many systems are eventually consistent, so a just-written vector may not appear in queries for a short window (and reads right after an upsert might miss it).
- Deletes are usually soft (tombstones or deletion markers) and reclaimed by background compaction; graph indexes like HNSW handle deletes awkwardly, so heavy churn needs periodic rebuilds or compaction.
- Design implications: do not assume read-your-writes, make ingestion idempotent (stable IDs, upserts), keep content hashes, and verify that deleted documents are really gone for compliance.
