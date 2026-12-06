---
id: q4uuh89mxj
title: "What is reward hacking, and how do you detect and mitigate it?"
---

- Reward hacking is when the policy finds ways to score highly without doing the intended task: very long answers, flattery, formatting tricks, or exploiting bugs in a checker.
- Detect: watch for a growing gap between training reward and a held-out evaluation or human ratings, rising response length, KL spikes, odd repeated patterns, and falling business metrics such as escalations to humans.
- Mitigate: stronger or ensemble reward models, KL regularization, length normalization or penalties, deterministic checkers for hard constraints, adversarial examples added to reward-model training, and periodic human audits.
