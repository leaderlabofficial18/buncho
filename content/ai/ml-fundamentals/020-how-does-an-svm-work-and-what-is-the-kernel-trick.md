---
id: qux2ywi3y8
title: "How does an SVM work, and what is the kernel trick?"
---

- A support vector machine finds the hyperplane that separates classes with the maximum margin; only the points closest to the boundary (support vectors) define it.
- The soft-margin parameter C trades off a wide margin against misclassified training points.
- The kernel trick (for example RBF) computes similarities in a higher-dimensional space without explicitly mapping the data, allowing nonlinear boundaries.
- Needs scaling and becomes slow on very large datasets.
