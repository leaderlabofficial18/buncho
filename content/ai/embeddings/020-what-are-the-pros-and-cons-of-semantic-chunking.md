---
id: q58dxusun7
title: "What are the pros and cons of semantic chunking?"
---

- Pros: chunks follow topic boundaries, so each embedding is more coherent and retrieval can improve on documents with long, flowing prose.
- Cons: it needs an embedding pass over every sentence at indexing time (cost and latency), produces variable and sometimes tiny or huge chunks, depends on a similarity threshold you must tune, and does not always beat a well-tuned recursive splitter on structured documents.
- Evaluate it against simpler baselines on your own data before adopting it.
