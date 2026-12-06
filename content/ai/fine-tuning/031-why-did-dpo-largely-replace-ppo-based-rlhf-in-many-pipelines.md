---
id: qp2t238ntr
title: "Why did DPO largely replace PPO-based RLHF in many pipelines, and when is PPO still better?"
---

- DPO is simpler (a supervised-style loss), cheaper (no reward model, critic, or sampling loop), and more stable to tune.
- It is limited by the offline preference data you have: it cannot explore new outputs, can be sensitive to noisy pairs and length bias, and may degrade the likelihood of both chosen and rejected responses.
- Online RL methods (PPO, GRPO) can still win when you have a strong reward signal and want the model to improve on its own samples, for example in math and code with verifiable rewards.
