---
id: qctaaadkw5
title: "What other parameter-efficient fine-tuning methods exist?"
---

- Adapters: small bottleneck layers inserted inside each transformer block.
- Prefix tuning and prompt tuning: learn continuous virtual tokens prepended to the input or hidden states; very few parameters but usually weaker on harder tasks.
- IA3: learned scaling vectors on activations. DoRA: separates weight magnitude and direction for better quality than plain LoRA at similar cost.
- LoRA remains the default because it is simple, flexible, mergeable and widely supported.
