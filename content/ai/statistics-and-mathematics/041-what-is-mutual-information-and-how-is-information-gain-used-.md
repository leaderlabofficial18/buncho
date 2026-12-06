---
id: qr6fszezts
title: "What is mutual information, and how is information gain used in decision trees?"
---

- Mutual information measures how much knowing one variable reduces uncertainty about another: I(X; Y) = H(Y) - H(Y \| X); it is zero if they are independent and captures nonlinear dependence, unlike correlation.
- Information gain for a decision tree split is the entropy of the parent node minus the weighted entropy of its children; the tree picks the split with the highest gain (or lowest Gini impurity).
- It is also used for feature selection.
