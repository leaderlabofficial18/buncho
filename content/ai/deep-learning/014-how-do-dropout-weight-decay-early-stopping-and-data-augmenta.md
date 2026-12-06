---
id: q6m6b9b7h3
title: "How do dropout, weight decay, early stopping and data augmentation prevent overfitting?"
---

- Dropout randomly zeroes activations during training so the network cannot rely on single neurons; it is disabled at inference.
- Weight decay (L2) keeps weights small, which limits model complexity.
- Early stopping halts training when validation loss stops improving and restores the best checkpoint.
- Data augmentation creates varied training examples (flips, crops, noise, text perturbations), effectively enlarging the dataset.
- Also helpful: more data, smaller models, label smoothing, and transfer learning.
