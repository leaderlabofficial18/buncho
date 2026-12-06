---
id: qu35qerw87
title: "Can you use synthetic data for fine-tuning? What are the risks?"
---

- Yes: a stronger model can generate instructions and responses, rewrite or augment existing data, or create hard cases and preference pairs; it is common when labeled data is scarce.
- Risks: errors and hallucinations copied into training data, low diversity and style collapse, model-collapse effects when repeatedly training on model output, and licensing limits on using another provider's outputs.
- Mitigate with filtering (rule checks, LLM judges, deduplication, human review of a sample), mixing in real data, and always evaluating on real, human-verified test cases.
