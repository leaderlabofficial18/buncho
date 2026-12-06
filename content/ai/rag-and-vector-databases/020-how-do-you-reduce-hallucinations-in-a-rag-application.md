---
id: qjfddkxedk
title: "How do you reduce hallucinations in a RAG application?"
---

- Improve retrieval first (hybrid search, reranking, better chunks), because missing evidence is the main cause.
- Constrain generation: answer only from context, require citations, low temperature, and allow abstaining.
- Add checks: an answerability or faithfulness verification pass, similarity thresholds that trigger a fallback, and corrective retrieval when evidence looks weak.
- Measure the unsupported-claim rate on a test set and monitor it in production with sampled review.
