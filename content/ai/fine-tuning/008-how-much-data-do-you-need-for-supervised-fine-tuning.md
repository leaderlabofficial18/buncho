---
id: q8qnnp2ydu
title: "How much data do you need for supervised fine-tuning?"
---

- Quality and diversity beat quantity: a few hundred to a few thousand clean, representative examples often suffice for style, format and narrow tasks; complex skills or new domains need more.
- The effective approach is to start small, train, inspect failures, and add targeted data where the model is weak, rather than collecting a huge noisy set.
- Plot performance against dataset size (a learning curve); if it plateaus, more of the same data will not help.
