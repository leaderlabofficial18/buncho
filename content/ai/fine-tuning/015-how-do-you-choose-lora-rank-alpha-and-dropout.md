---
id: qnxtbxvsua
title: "How do you choose LoRA rank, alpha and dropout?"
---

- Rank r sets adapter capacity: small ranks (8 to 16) suit style and format tasks; larger ranks (32 to 128) help with harder skills, at the cost of more parameters and overfitting risk. Beyond some rank extra capacity stops helping.
- Alpha is a scaling factor: dividing by r keeps the effective scale stable when you change rank. A common setting is alpha equal to r or twice r; sweep it with the learning rate.
- Dropout (for example 0.05) adds light regularization; skip it if your kernels or libraries require zero dropout.
- Tune rank and learning rate against validation metrics and a regression suite, not only training loss.
