---
id: qvadkbpcva
title: "What can embeddings not capture well?"
---

- Exact identifiers (order numbers, error codes, version strings), rare entities and spelling variants: dense vectors blur them, so add keyword or hybrid search.
- Negation and fine distinctions ("covered" versus "not covered"), numeric comparisons and precise dates, and relationships spread across many chunks.
- Queries needing reasoning over multiple documents; address these with query decomposition, reranking, structured filters and agentic retrieval.
