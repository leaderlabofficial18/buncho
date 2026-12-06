---
id: qp6pgyh4z7
title: "Should you start from a base model or an instruction-tuned (chat) model?"
---

- For most application tasks, start from the instruction-tuned variant: it already follows instructions, handles multi-turn chat formatting and carries the provider's safety tuning, so a small SFT set only has to teach your task.
- Start from a base model when you need full control over the output distribution or chat format, are doing heavy domain adaptation or research, or will run your own complete post-training pipeline.
- Always use the same chat template the model was trained with.
