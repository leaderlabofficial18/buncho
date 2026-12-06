---
id: q8f95xxyi5
title: "How do you evaluate a fine-tuned model?"
---

- Task metrics on a held-out test set that was never used for training or tuning: exact match, F1, pass rate, schema validity, or a rubric scored by an LLM judge and human reviewers.
- Compare against baselines: the base model with a good prompt, with and without retrieval, and the previous production version.
- Run a regression suite for general capabilities, instruction following, safety and refusals, and your critical edge cases.
- Pair offline evaluation with online checks (shadow traffic, canary, user feedback) before full rollout.
