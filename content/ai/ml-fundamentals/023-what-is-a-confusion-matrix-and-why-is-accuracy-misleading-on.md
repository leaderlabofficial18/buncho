---
id: qx6gequzx5
title: "What is a confusion matrix, and why is accuracy misleading on imbalanced data?"
---

- A confusion matrix counts true positives, false positives, true negatives and false negatives for each class.
- All other classification metrics are computed from it.
- With 1% positives, a model that always predicts negative scores 99% accuracy yet finds nothing, so look at precision, recall, F1, and PR-AUC instead.
