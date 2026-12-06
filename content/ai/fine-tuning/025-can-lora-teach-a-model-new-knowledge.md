---
id: q8cvvn48rn
title: "Can LoRA teach a model new knowledge?"
---

- LoRA and SFT mainly shape behavior, style, format and skills; they can add some facts, but memorization is unreliable, hard to update, and can encourage confident hallucination about facts the model only half learned.
- For knowledge that is large or changing, use retrieval; use continued pretraining only when you need broad domain vocabulary and have a lot of data.
- Measure factual recall on held-out questions rather than assuming the model learned the content.
