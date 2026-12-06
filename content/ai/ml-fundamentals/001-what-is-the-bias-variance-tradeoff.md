---
id: q9tyycq7ug
title: "What is the bias-variance tradeoff?"
difficulty: EASY
---

- Bias is error from overly simple assumptions: the model misses real patterns (underfitting).
- Variance is error from sensitivity to the training data: the model fits noise (overfitting).
- Expected error = bias squared + variance + irreducible noise. Making a model more complex lowers bias but raises variance, and the reverse.
- Diagnose with learning curves: train and validation error both high means high bias; low train error with high validation error means high variance.
- Fix high bias: richer features, a more flexible model, less regularization. Fix high variance: more data, regularization, simpler model, bagging, early stopping.
