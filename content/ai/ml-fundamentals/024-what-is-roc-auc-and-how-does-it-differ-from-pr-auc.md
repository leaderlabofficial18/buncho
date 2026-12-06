---
id: qu8pdgr264
title: "What is ROC-AUC, and how does it differ from PR-AUC?"
---

- The ROC curve plots true positive rate against false positive rate across thresholds; AUC is the probability that a random positive is ranked above a random negative (0.5 is random, 1.0 is perfect).
- It is threshold-independent, but on heavily imbalanced data it can look optimistic because the false positive rate is diluted by the huge number of negatives.
- PR-AUC (precision-recall curve) focuses on the positive class and is more informative when positives are rare.
