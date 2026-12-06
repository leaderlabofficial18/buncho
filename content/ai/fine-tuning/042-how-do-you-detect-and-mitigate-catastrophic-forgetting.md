---
id: qienhrdi2m
title: "How do you detect and mitigate catastrophic forgetting?"
---

- Detect: evaluate on a broad general-capability suite (for example MMLU-style questions, instruction following, safety and multilingual checks) before and after tuning; a significant drop signals forgetting.
- Mitigate: use LoRA or other parameter-efficient methods that freeze base weights, a low learning rate and fewer epochs, replay (mix general instruction data into the fine-tuning set), regularization toward the base model, and smaller rank.
- Less forgetting is not none: LoRA at high rank or many epochs on a narrow dataset can still erode general abilities, so keep the regression suite in every release gate.
