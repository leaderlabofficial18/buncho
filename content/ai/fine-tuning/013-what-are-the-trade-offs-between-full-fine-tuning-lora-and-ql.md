---
id: qyibgx9ciw
title: "What are the trade-offs between full fine-tuning, LoRA and QLoRA?"
---

- Full fine-tuning updates every weight: highest capacity and best for large domain shifts, but needs the most GPU memory, produces a full-size checkpoint per task, and forgets more.
- LoRA trains small low-rank matrices (often 0.1% to 2% of parameters): far less memory, small swappable adapters, less forgetting, and quality close to full fine-tuning for most tasks.
- QLoRA does LoRA on a 4-bit quantized frozen base: lowest memory (fits large models on one GPU) at the cost of slower training steps and a small possible quality drop, so watch evaluation regressions.
- Choose by budget, model size and how far the target behavior is from the base model.
