---
id: q2f3nhpirm
title: "How does gradient boosting work, and which XGBoost hyperparameters matter most?"
---

- It builds shallow trees one after another; each new tree is fit to the residual errors (the negative gradient of the loss) of the current ensemble, and its output is added with a small learning rate.
- Key hyperparameters: learning rate (eta), number of trees, max depth, min child weight, subsample and colsample ratios, and L1/L2 regularization terms.
- Lower learning rate with more trees generalizes better; use early stopping on a validation set to choose the number of trees.
- Modern libraries (XGBoost, LightGBM, CatBoost) add regularization, handle missing values, and train fast on tabular data.
