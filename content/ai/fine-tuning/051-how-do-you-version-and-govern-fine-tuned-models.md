---
id: q779tmy4ju
title: "How do you version and govern fine-tuned models?"
---

- Version everything that determines the model: base model checkpoint, dataset snapshot and its provenance, code commit, hyperparameters and random seeds, and evaluation results.
- Use a model registry with stages (candidate, staging, production), access controls and approval steps for promotion.
- Keep audit logs so you can answer which model produced a given output and which data it was trained on, and have a policy for retraining, deprecation and handling data deletion requests.
