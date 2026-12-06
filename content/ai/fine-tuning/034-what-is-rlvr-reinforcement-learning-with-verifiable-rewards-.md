---
id: qpveh5i52p
title: "What is RLVR (reinforcement learning with verifiable rewards), and when should you use it instead of a learned reward model?"
---

- RLVR uses a programmatic checker as the reward: unit tests for code, exact-answer matching for math, format and constraint validators.
- Use it whenever correctness can be checked automatically: it is cheap, objective, and removes the reward-model failure mode where the policy exploits the scorer.
- Use learned reward models or preference tuning for subjective qualities (helpfulness, tone, safety), and combine both when a task has verifiable and subjective parts.
