---
id: qv3x3kaef9
title: "Training loss goes down but validation loss goes up. What do you do?"
---

- This is overfitting: add regularization (dropout, weight decay), augmentation, more data, early stopping, or reduce model capacity.
- Also check for a train-validation mismatch (different preprocessing, distribution shift, leakage in the opposite direction) and a validation set that is too small.
- Confirm with learning curves, then apply one fix at a time and re-measure.
