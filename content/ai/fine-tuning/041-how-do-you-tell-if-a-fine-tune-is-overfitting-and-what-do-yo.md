---
id: quwyzsxcgx
title: "How do you tell if a fine-tune is overfitting, and what do you do?"
---

- Training loss keeps falling while validation loss flattens or rises; outputs become repetitive, copy training examples, or fail on rephrased prompts.
- Stop earlier (pick the checkpoint with the best validation score), reduce epochs, lower the learning rate or LoRA rank, add dropout or weight decay, and increase data diversity.
- Evaluate with prompts phrased differently from the training set, not only the training distribution.
