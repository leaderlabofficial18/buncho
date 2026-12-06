---
id: q59jqwqkps
title: "What would you monitor in production for retrieval?"
---

- Zero-result and low-score queries (they reveal gaps in the knowledge base), distributions of top-1 similarity and reranker scores, and latency percentiles per stage.
- Quality signals: thumbs up or down, re-asked questions, citation clicks, escalations to humans, and periodic sampled review with LLM judges calibrated to human labels.
- Drift in query topics and languages, index freshness, ingestion failures, and the share of answers with sources.
