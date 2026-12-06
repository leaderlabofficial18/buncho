---
id: qcpm397gsu
title: "How do you detect and reduce hallucinations?"
---

- Reduce: ground answers in retrieved context, instruct the model to say "I don't know", lower the temperature, require citations, and constrain output with schemas.
- Fix retrieval first, since many hallucinations come from missing or wrong context.
- Detect: a faithfulness check (is each claim supported by the retrieved text), self-consistency across samples, and confidence thresholds on retrieval scores.
- Handle: refuse or hand off when unsupported, and show sources so users can verify.
- Measure on a labeled set and track the unsupported-claim rate over time.
