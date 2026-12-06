---
id: q3icgrzqmz
title: "How do you tune hyperparameters?"
---

- Grid search tries every combination (expensive); random search often finds good settings faster; Bayesian optimization (for example Optuna) uses past trials to pick the next.
- Always evaluate with cross-validation or a separate validation set, never the test set.
- Tune the most influential parameters first (learning rate, depth, regularization strength) and use early stopping to cut bad runs.
- Log every experiment (parameters, data version, metrics) so results are reproducible.
