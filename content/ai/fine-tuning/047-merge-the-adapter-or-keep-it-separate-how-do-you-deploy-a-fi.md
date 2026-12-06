---
id: qbuzygc36v
title: "Merge the adapter or keep it separate? How do you deploy a fine-tuned model?"
---

- Merging LoRA into the base weights gives the lowest inference latency and a single deployable artifact; keeping adapters separate allows many tasks or tenants to share one base model and swap quickly.
- For serving, you can quantize the merged model (for example AWQ or GPTQ for GPU servers, GGUF for local runtimes) after confirming quality on your evaluation set.
- Roll out behind a feature flag or canary with monitoring of quality, latency and cost, and keep the previous version warm for rollback.
