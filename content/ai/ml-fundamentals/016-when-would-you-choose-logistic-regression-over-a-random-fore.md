---
id: q959wyhbgi
title: "When would you choose logistic regression over a random forest?"
---

- When you need interpretability, calibrated probabilities, or a fast and simple baseline.
- When data is limited or the relationship is roughly linear; a forest can overfit small datasets.
- When features are high-dimensional and sparse (for example text with TF-IDF).
- Choose a forest or boosting when there are nonlinear interactions and enough data, and always compare both on cross-validated metrics.
