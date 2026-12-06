---
id: q53m6pj2q9
title: "How do you handle API rate limits and cost, and what if your paid LLM quota runs out?"
---

- Prevention: token budgets per user and per feature, shorter prompts, cached responses, smaller models for simple tasks, and a cap on max output tokens.
- Handling limits: queue requests, retry on 429 with backoff and jitter (honor the retry-after header), and cap concurrency with a semaphore.
- Fallbacks: a multi-provider client that fails over to another provider or a smaller or self-hosted model, with normalized request and response formats.
- Degrade gracefully: serve cached or simpler answers, tell users about delays, and move non-urgent work to batch.
- Visibility: a cost dashboard per tenant and feature, with alerts at 50%, 80% and 100% of budget.
