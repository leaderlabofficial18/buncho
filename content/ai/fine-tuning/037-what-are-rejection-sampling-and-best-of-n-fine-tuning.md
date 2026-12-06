---
id: qtv335s9q7
title: "What are rejection sampling and best-of-n fine-tuning?"
---

- Sample several responses per prompt from the model, score them with a reward model or checker, keep the best (or those above a threshold), and fine-tune on them with plain SFT.
- It is simple, stable and often a strong baseline; it can be repeated in rounds as the model improves.
- Best-of-n can also be used at inference time, trading extra compute for quality.
