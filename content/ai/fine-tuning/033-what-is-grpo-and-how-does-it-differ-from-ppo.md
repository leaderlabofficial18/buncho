---
id: q68exhdnak
title: "What is GRPO, and how does it differ from PPO?"
---

- Group Relative Policy Optimization samples a group of responses for each prompt, scores them, and uses each response's reward relative to the group mean (often divided by the group standard deviation) as the advantage; no separate critic (value) model is needed.
- Example: rewards of 1, 0, 0, 1 have mean 0.5 and standard deviation 0.5, giving advantages of +1, -1, -1, +1.
- Savings: lower memory than PPO because there is no value network. Costs: several samples per prompt, and when all responses in a group score the same (all correct or all wrong) the learning signal vanishes.
- It keeps PPO-style clipping and usually a KL penalty to a reference model.
