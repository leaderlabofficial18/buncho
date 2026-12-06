---
id: qd5xm9bic2
title: "What chunk enhancement techniques exist, and what are their pros and cons?"
---

- Techniques: prepend titles or summaries to chunks, generate hypothetical questions each chunk answers and index those, extract keywords or entities, and store both a short summary and the full text.
- Pros: better matching between user questions and chunk content, more robust retrieval on vague chunks.
- Cons: extra LLM cost and latency at indexing time, more storage, risk of generated text introducing errors, and re-processing when documents change.
- Validate each technique against a baseline using retrieval metrics.
