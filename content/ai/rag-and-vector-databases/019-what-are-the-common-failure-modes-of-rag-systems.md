---
id: q7wqeh37kr
title: "What are the common failure modes of RAG systems?"
---

- Ingestion: bad parsing, lost tables, wrong chunk boundaries, missing or stale documents.
- Retrieval: relevant chunk not retrieved (vocabulary mismatch, poor embeddings, filters), or ranked too low, or irrelevant chunks dominate.
- Context: too many or conflicting chunks, truncated context, lost in the middle.
- Generation: ignoring context, hallucinating beyond it, wrong format, failing to say "I don't know".
- Diagnose by inspecting each stage on failing queries, and measure retrieval and generation separately.
