---
id: q8vkcth2e4
title: "Your model has high AUC-ROC but low precision. What is going on, and what do you do?"
---

- Likely cause: class imbalance, so a small false positive rate still means many false positives relative to true positives.
- Check PR-AUC and the precision-recall curve rather than ROC.
- Raise the decision threshold to trade recall for precision, and check calibration of predicted probabilities.
- Improve the model with better features, class weights or resampling, and confirm the production class balance matches validation.
