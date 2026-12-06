---
id: qx7ddd73jh
title: "How do you scale an LLM app from 3 testers to 10 requests per second in production?"
---

- Load test with realistic prompts and output lengths; measure p95 latency, error rate, and tokens per second before launch.
- Check provider limits (requests and tokens per minute); request a higher quota or add a second provider.
- Add resilience: timeouts, retries with exponential backoff and jitter, a circuit breaker, and a fallback model.
- Add caching (exact-match and semantic cache for repeated questions) and trim prompts.
- Release gradually: staging, then a canary or percentage rollout behind a feature flag, with a fast rollback path.
- Monitor from day one: latency, errors, token cost, sampled quality checks, and alerts on thresholds.
- Run the evaluation set against the production configuration before and after release.
