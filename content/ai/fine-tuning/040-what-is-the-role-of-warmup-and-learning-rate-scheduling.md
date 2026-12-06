---
id: qeu9j88dcg
title: "What is the role of warmup and learning-rate scheduling?"
---

- Warmup ramps the learning rate up from near zero over the first steps, avoiding large destabilizing updates while optimizer statistics (such as Adam's moments) are still noisy.
- Decay (cosine or linear) lowers the rate later in training so the model settles into a good minimum instead of bouncing around.
- Too high a peak rate causes loss spikes and forgetting; too low wastes compute and underfits.
