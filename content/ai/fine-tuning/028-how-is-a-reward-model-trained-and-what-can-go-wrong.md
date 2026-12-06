---
id: qk87jbieg3
title: "How is a reward model trained, and what can go wrong?"
---

- It is usually the language model with a scalar output head, trained on preference pairs with a Bradley-Terry style loss: the probability that the chosen response beats the rejected one is the sigmoid of the difference of their scores.
- Problems: noisy or inconsistent labels, biases such as preferring longer or more confident answers, poor generalization outside the training distribution, and exploitation by the policy (reward hacking).
- Evaluate it on held-out preference pairs, check agreement across annotators, and refresh it as the policy changes.
