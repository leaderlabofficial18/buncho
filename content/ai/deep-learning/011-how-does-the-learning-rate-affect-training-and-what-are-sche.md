---
id: q4nthisfw7
title: "How does the learning rate affect training, and what are schedules and warmup?"
---

- Too high: loss oscillates or diverges. Too low: slow progress or getting stuck.
- Schedules reduce the learning rate over time: step decay, cosine decay, or one-cycle.
- Warmup starts with a very small learning rate and ramps up over the first steps; it stabilizes training when Adam's moment estimates are still noisy and for large models like transformers.
- Finding a good value: run a learning-rate range test, then tune alongside batch size.
