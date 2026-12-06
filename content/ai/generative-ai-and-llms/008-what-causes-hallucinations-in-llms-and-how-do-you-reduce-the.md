---
id: qnvtumuzsp
title: "What causes hallucinations in LLMs, and how do you reduce them?"
---

- Causes: the model optimizes for plausible continuations rather than truth; gaps or errors in training data; outdated knowledge; ambiguous prompts; and pressure to answer rather than say "I don't know".
- Reduce: ground answers in retrieved sources (RAG) and require citations; lower temperature; instruct the model to admit uncertainty; use structured outputs and tools for facts and math.
- Verify: check claims against sources, run self-consistency or a separate verifier pass, and measure the unsupported-claim rate on a test set.
- Design the product so users can see sources and the system can refuse or escalate.
