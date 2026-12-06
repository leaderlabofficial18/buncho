---
id: qgcsfmws47
title: "How does the learning rate affect training, and how do you tune it?"
---

- Too high: the loss oscillates or diverges. Too low: training is slow and can stall in a poor region.
- Use a learning-rate range test or grid search, then a schedule (step decay, cosine decay, warmup) to start higher and reduce over time.
- Optimizers such as momentum, RMSprop and Adam adapt the effective step size; AdamW decouples weight decay and is common for transformers.
- Larger batch sizes typically allow a larger learning rate.
