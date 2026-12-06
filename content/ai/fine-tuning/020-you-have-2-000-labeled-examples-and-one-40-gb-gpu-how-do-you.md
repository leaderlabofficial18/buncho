---
id: q4ewjtsrhu
title: "You have 2,000 labeled examples and one 40 GB GPU. How do you fine-tune a 13B model?"
---

- Full fine-tuning is out: it would need well over 200 GB. Use QLoRA: the 4-bit base takes roughly 7 to 8 GB, leaving room for adapters, optimizer states and activations.
- Typical setup: rank 16 with alpha 32, adapters on all linear layers, learning rate around 2e-4, 2 to 3 epochs, a small micro-batch with gradient accumulation, gradient checkpointing, BF16 compute, and a max sequence length that covers your data.
- Hold out a validation split, evaluate against a strong prompting baseline, and check general-capability regressions.
- With only 2,000 examples, quality and overfitting control matter most; and say honestly if prompting plus retrieval would already be enough.
