---
id: qw3864xtx2
title: "How do you prepare a high-quality fine-tuning dataset?"
---

- Gather real or realistic prompts that match production inputs, and write or select correct, consistent target responses (domain experts for specialized tasks).
- Clean and normalize: remove duplicates and near-duplicates, broken or truncated examples, wrong labels, and boilerplate; filter by length and quality heuristics.
- Cover edge cases, refusals and diverse phrasings; balance the mix of tasks so one type does not dominate.
- Version the dataset with its provenance, so any model can be traced back to the exact data it was trained on.
