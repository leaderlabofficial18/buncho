---
id: qhtam5csbc
title: "What is transfer learning, and what is the difference between feature extraction and fine-tuning?"
---

- Transfer learning reuses a model pretrained on a large dataset for a new task, saving data, time and compute.
- Feature extraction freezes the pretrained layers and trains only a new output head; it is safe with very small datasets.
- Fine-tuning also updates some or all pretrained layers with a small learning rate (often unfreezing gradually); it adapts better but can overfit small data or forget earlier knowledge.
- Choose based on dataset size and how similar the new domain is to the pretraining data.
