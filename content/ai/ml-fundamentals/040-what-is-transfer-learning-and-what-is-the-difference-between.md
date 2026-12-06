---
id: q9wpbweyx4
title: "What is transfer learning, and what is the difference between fine-tuning and feature extraction?"
---

- Transfer learning reuses a model pretrained on a large dataset for a new task, which needs far less data and compute than training from scratch.
- Feature extraction freezes the pretrained layers and trains only a new head on top.
- Fine-tuning also updates some or all pretrained weights, usually with a small learning rate; it adapts better but risks overfitting on small data and costs more.
- For large language models, parameter-efficient methods such as LoRA update small added matrices instead of all weights.
