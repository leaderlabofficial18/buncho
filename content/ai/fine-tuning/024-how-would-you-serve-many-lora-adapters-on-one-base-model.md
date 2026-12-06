---
id: qbndgcvsfs
title: "How would you serve many LoRA adapters on one base model?"
---

- Load the base model once and keep each adapter as a small set of low-rank weights, applying the right one per request; servers such as vLLM support multi-LoRA batching.
- Benefits: many tenants or tasks share the expensive base weights, and adapters are small to store and hot-swap.
- Considerations: adapter loading and caching (GPU memory for hot adapters), a small per-request overhead compared with a merged model, and routing requests to the correct adapter.
- If one adapter serves most traffic, merging it into the base gives the lowest latency.
