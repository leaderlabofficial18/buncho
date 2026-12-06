---
id: q9x3cb2fh3
title: "When would you distill a model instead of fine-tuning it directly?"
---

- Fine-tuning adapts a model's behavior; distillation transfers a large teacher model's behavior into a smaller student, usually to cut latency and cost.
- A common recipe: use a strong model to generate (and filter) high-quality outputs for your task, then fine-tune a small model on them, evaluating the student on human-verified data.
- Choose distillation when inference cost or latency is the bottleneck and the teacher is already good enough at the task; check the teacher's license terms for training use.
