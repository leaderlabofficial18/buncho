---
id: qmdhqu39uh
title: "Which hyperparameters matter most in fine-tuning, and what are typical values?"
---

- Learning rate is the most sensitive: roughly 1e-5 to 5e-5 for full fine-tuning, and 1e-4 to 2e-4 for LoRA or QLoRA (adapters tolerate higher rates).
- Epochs: usually 1 to 3; more epochs on small data quickly lead to memorization.
- Effective batch size (micro-batch times accumulation times GPUs), warmup (a few percent of steps), a cosine or linear decay schedule, weight decay, and for LoRA the rank, alpha and target modules.
- Tune on validation metrics, change one thing at a time, and fix random seeds so runs are comparable.
