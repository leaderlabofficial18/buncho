---
id: qsm3n8ifuz
title: "How do you split data and prevent contamination between training and evaluation sets?"
---

- Hold out a validation set for tuning and early stopping, and a separate test set touched only for final reporting.
- Deduplicate across splits (exact and near-duplicate matching), because paraphrased copies of test items in training inflate scores.
- Split by group when examples are related (same document, user or conversation), and by time when the data is time-ordered.
- Check that public benchmarks you report on are not in your training data.
