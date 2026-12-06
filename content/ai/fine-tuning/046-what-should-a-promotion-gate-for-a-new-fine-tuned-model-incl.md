---
id: qmt5uwdhti
title: "What should a promotion gate for a new fine-tuned model include?"
---

- Minimum scores on the task test set and no significant drop on the regression and safety suites, with confidence intervals so noise is not mistaken for progress.
- Latency, cost and format checks (schema validity, stop behavior), plus a review of sampled outputs by humans.
- Full traceability: dataset version, code commit, hyperparameters and base model recorded in a registry, with a tested rollback path to the previous model.
