---
id: qfm3ej4vux
title: "How does a decision tree work, and how do you stop it from overfitting?"
---

- It repeatedly splits the data on the feature and threshold that best separates the target, using Gini impurity or entropy (information gain) for classification and variance reduction for regression.
- Easy to interpret and needs no scaling, but a deep tree memorizes the training data (high variance).
- Control with max depth, minimum samples per leaf or split, pruning, or by moving to an ensemble.
